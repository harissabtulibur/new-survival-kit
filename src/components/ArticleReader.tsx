import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Camera,
  CheckCircle2,
  Download,
  Edit3,
  ExternalLink,
  FolderTree,
  Globe,
  ImageOff,
  Link2,
  Printer,
  Search,
  ShieldAlert,
  Sparkles,
  Wifi,
} from 'lucide-react';
import {
  CATEGORIES,
  isSvgPlateRelevant,
  isTechnicalDiagramRelevant,
} from '../data/categories';
import { compileArticleContent, resolveArticleTypeForContent } from '../services/articleEngine';
import {
  getArticleByIdAny,
  getCategoryByIdAny,
  getChildArticlesForId,
  getCombinedCatalog,
} from '../services/catalogRegistry';
import {
  buildArticleImageSearchKeyword,
  buildGoogleImagesSearchUrl,
  buildRelevantImageFilename,
  searchOnlineImagesForArticle,
  triggerWebpFileDownload,
  WebImageCandidate,
} from '../services/imageService';
import { getRelatedRecommendations } from '../services/searchEngine';
import {
  findWikiSegments,
  getBacklinksForArticle,
  getOutgoingLinksForArticle,
} from '../services/wikiLinker';
import {
  AppSettings,
  ArticleCatalogItem,
  ArticleSectionContent,
  VerificationStatus,
  WikiSpeciesMeta,
} from '../types/survival';
import { TechnicalDiagram } from './TechnicalDiagram';

interface WikiLinkedTextProps {
  text: string;
  currentArticleId: string;
  customLinks?: { anchorText: string; targetArticleId: string }[];
  onSelectArticle: (id: string, openInNewTab?: boolean) => void;
  defaultOpenNewTab?: boolean;
  maxLinks?: number;
}

const WikiLinkedText: React.FC<WikiLinkedTextProps> = ({
  text,
  currentArticleId,
  customLinks,
  onSelectArticle,
  defaultOpenNewTab = false,
  maxLinks = 5,
}) => {
  const segments = useMemo(
    () => findWikiSegments(text, currentArticleId, maxLinks, customLinks),
    [text, currentArticleId, maxLinks, customLinks]
  );

  return (
    <>
      {segments.map((seg, idx) =>
        seg.type === 'text' ? (
          <React.Fragment key={idx}>{seg.text}</React.Fragment>
        ) : (
          <button
            key={idx}
            type="button"
            onClick={(e) => {
              const newTab = defaultOpenNewTab || e.ctrlKey || e.metaKey || e.shiftKey;
              onSelectArticle(seg.articleId, newTab);
            }}
            onAuxClick={(e) => {
              if (e.button === 1) {
                e.preventDefault();
                onSelectArticle(seg.articleId, true);
              }
            }}
            title={`Buka artikel #${seg.articleId}: ${seg.title} (${seg.categoryName}) · Ctrl/Shift+Klik untuk tab baru`}
            className="inline text-left font-medium text-emerald-800 dark:text-emerald-400 underline decoration-dotted decoration-emerald-600/70 dark:decoration-emerald-400/70 underline-offset-4 hover:decoration-solid hover:text-emerald-950 dark:hover:text-emerald-300 transition-colors cursor-pointer"
          >
            {seg.text}
          </button>
        )
      )}
    </>
  );
};

interface ArticleReaderProps {
  catalogItem: ArticleCatalogItem;
  content?: ArticleSectionContent;
  effectiveStatus: VerificationStatus;
  settings: AppSettings;
  onBack: () => void;
  onSelectArticle: (id: string, openInNewTab?: boolean) => void;
  onSelectCategory: (categoryId: number) => void;
  onEditArticle: () => void;
  onGenerateSingle: (item: ArticleCatalogItem) => Promise<void>;
  onGenerateBatch: (batchNumber: number) => Promise<void>;
  onOpenBrowserUrl?: (url: string) => void;
  onToggleAppMode?: (mode: 'online' | 'offline') => void;
  onQuickAttachImage?: (
    articleId: string,
    payload: {
      imageUrl: string;
      sourceUrl: string;
      title: string;
      sourceName: string;
      alsoDownloadFile?: boolean;
    }
  ) => Promise<{ ok: boolean; message: string; filename?: string }>;
  onQuickSearchBrowserImages?: (article: ArticleCatalogItem, query: string) => void;
}

const STATUS_DISPLAY: Record<VerificationStatus, string> = {
  NOT_CHECKED: 'Belum Diperiksa (NOT_CHECKED)',
  CHECKING: 'Sedang Diperiksa',
  VERIFIED: 'Terverifikasi (VERIFIED)',
  NEEDS_CORRECTION: 'Perlu Koreksi',
  NEEDS_SOURCE: 'Perlu Sumber',
  IMAGE_MISMATCH: 'Gambar Tidak Cocok',
  IMAGE_MISSING: 'Foto Objek Belum Tersedia (IMAGE_MISSING)',
  BROKEN_LINK: 'Tautan Rusak',
  DUPLICATE: 'Duplikat',
  INCOMPLETE: 'Belum Lengkap',
  REJECTED: 'Ditolak',
};

function getKingdomLabel(kingdom: WikiSpeciesMeta['kingdom']): string {
  switch (kingdom) {
    case 'Plantae':
      return 'Botani Nusantara';
    case 'Animalia':
      return 'Zoologi Nusantara';
    case 'Fungi':
      return 'Mikologi Nusantara';
    case 'Protista':
      return 'Protista & Alga';
    case 'Bacteria':
      return 'Mikrobiologi';
  }
}

export const ArticleReader: React.FC<ArticleReaderProps> = ({
  catalogItem,
  content,
  effectiveStatus,
  settings,
  onBack,
  onSelectArticle,
  onSelectCategory,
  onEditArticle,
  onOpenBrowserUrl,
  onToggleAppMode,
  onQuickAttachImage,
  onQuickSearchBrowserImages,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [svgFailed, setSvgFailed] = useState(false);
  const [showImageFinder, setShowImageFinder] = useState(false);
  const [isSearchingImages, setIsSearchingImages] = useState(false);
  const [imageCandidates, setImageCandidates] = useState<WebImageCandidate[]>([]);
  const [attachingImageUrl, setAttachingImageUrl] = useState<string | null>(null);
  const [directImageUrl, setDirectImageUrl] = useState('');
  const [imageFinderFeedback, setImageFinderFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    setImgFailed(false);
    setSvgFailed(false);
    setShowImageFinder(false);
    setImageCandidates([]);
    setImageFinderFeedback(null);
    setDirectImageUrl('');
  }, [catalogItem.id, catalogItem.localImage, catalogItem.photoImage, catalogItem.svgImage, content?.photo?.imagePath]);

  // Compile structured offline content lazily in memory when not cached in IndexedDB
  // so every article opens immediately with dynamic sections at low RAM cost.
  const effectiveContent = useMemo(
    () => content ?? compileArticleContent(catalogItem, 'offline-engine', { skipHtmlBody: true }),
    [content, catalogItem]
  );

  const resolvedTypeMeta = useMemo(
    () => resolveArticleTypeForContent(effectiveContent, catalogItem),
    [effectiveContent, catalogItem]
  );
  const articleType = resolvedTypeMeta.articleType;
  const isProceduralArticle = articleType === 'HOW_TO' || articleType === 'WHAT_IF';
  const showSafetySection =
    resolvedTypeMeta.includeSafetySection && effectiveContent.risksAndSafety.warnings.length > 0;
  const showIndonesiaSection =
    resolvedTypeMeta.includeIndonesiaTips && effectiveContent.indonesiaTips.length > 0;

  const combinedCatalog = useMemo(() => getCombinedCatalog(), []);
  const category =
    getCategoryByIdAny(effectiveContent.categoryId ?? catalogItem.categoryId) ?? CATEGORIES[0];
  const related = useMemo(() => getRelatedRecommendations(catalogItem, 5), [catalogItem]);
  const outgoingLinks = useMemo(
    () => getOutgoingLinksForArticle(catalogItem.id, effectiveContent.customLinks),
    [catalogItem.id, effectiveContent.customLinks]
  );
  const backlinks = useMemo(() => getBacklinksForArticle(catalogItem.id, 10), [catalogItem.id]);

  const parentArticleId = effectiveContent.parentArticleId ?? catalogItem.parentArticleId;
  const parentArticle = useMemo(
    () => (parentArticleId ? getArticleByIdAny(parentArticleId) : undefined),
    [parentArticleId]
  );
  const childArticles = useMemo(
    () => getChildArticlesForId(catalogItem.id, effectiveContent.childArticleIds ?? catalogItem.childArticleIds),
    [catalogItem.id, catalogItem.childArticleIds, effectiveContent.childArticleIds]
  );

  const dataYear = effectiveContent.dataYear ?? catalogItem.dataYear;
  const articleKind = effectiveContent.articleKind ?? catalogItem.articleKind;
  const externalLinks = effectiveContent.externalLinks ?? [];
  const conceptDefinition = effectiveContent.conceptDefinition ?? catalogItem.conceptDefinition;
  const domainFacts = effectiveContent.domainFacts ?? catalogItem.domainFacts;

  const wiki = effectiveContent.wikiMeta ?? catalogItem.wikiMeta;
  const photoPath = effectiveContent.photo?.imagePath ?? (content ? undefined : catalogItem.photoImage);
  const photoOrigin = effectiveContent.photo?.origin ?? catalogItem.photoOrigin;
  const photoSource = effectiveContent.photo?.source ?? catalogItem.photoSource;
  const imageRecord = effectiveContent.imageRecord ?? catalogItem.imageRecord;
  const svgPlatePath = effectiveContent.svgPlatePath ?? catalogItem.svgImage;
  const articleDisplayTitle = effectiveContent.title ?? catalogItem.title;
  const relevantFilename = useMemo(
    () => buildRelevantImageFilename(catalogItem.id, articleDisplayTitle, wiki?.latinName),
    [catalogItem.id, articleDisplayTitle, wiki?.latinName]
  );
  const showSvgPlate = isSvgPlateRelevant(category, articleDisplayTitle, wiki, svgPlatePath);
  const diagramTypeToRender = effectiveContent.illustration?.diagramType ?? catalogItem.diagramType;
  const showTechnicalDiagram = isTechnicalDiagramRelevant(
    diagramTypeToRender,
    category,
    articleDisplayTitle,
    wiki
  );
  const isAiImage =
    imageRecord?.imageType === 'AI_GENERATED' ||
    effectiveContent.photo?.imageType === 'AI_GENERATED' ||
    photoOrigin === 'Generate AI';
  const defaultNewTab = settings.linkBehavior === 'new-tab';

  const imageSearchQuery = useMemo(
    () => buildArticleImageSearchKeyword(articleDisplayTitle),
    [articleDisplayTitle]
  );

  const prevId =
    catalogItem.numericId > 1
      ? String(catalogItem.numericId - 1).padStart(4, '0')
      : null;
  const nextId =
    catalogItem.numericId < combinedCatalog.length
      ? String(catalogItem.numericId + 1).padStart(4, '0')
      : null;
  const prevArticle = prevId ? getArticleByIdAny(prevId) : undefined;
  const nextArticle = nextId ? getArticleByIdAny(nextId) : undefined;

  const handleFindOnlineImages = async (autoEnableOnline = false) => {
    if (settings.appMode === 'offline') {
      if (autoEnableOnline && onToggleAppMode) {
        onToggleAppMode('online');
      } else {
        setShowImageFinder(true);
        return;
      }
    }
    setShowImageFinder(true);
    setIsSearchingImages(true);
    setImageFinderFeedback(null);
    try {
      const hits = await searchOnlineImagesForArticle(imageSearchQuery, 6);
      setImageCandidates(hits);
      if (hits.length === 0) {
        setImageFinderFeedback({
          ok: false,
          text: 'Tidak ditemukan gambar otomatis untuk judul ini. Gunakan tombol Browser Web atau tempel URL gambar langsung.',
        });
      }
    } finally {
      setIsSearchingImages(false);
    }
  };

  const handleAttachCandidate = async (candidate: {
    imageUrl: string;
    sourceUrl: string;
    title: string;
    sourceName: string;
  }) => {
    if (!onQuickAttachImage) return;
    setAttachingImageUrl(candidate.imageUrl);
    setImageFinderFeedback(null);
    try {
      const res = await onQuickAttachImage(catalogItem.id, {
        ...candidate,
        alsoDownloadFile: false,
      });
      setImageFinderFeedback({ ok: res.ok, text: res.message });
      if (res.ok) {
        setImgFailed(false);
        setShowImageFinder(false);
      }
    } finally {
      setAttachingImageUrl(null);
    }
  };

  const handleAttachDirectUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = directImageUrl.trim();
    if (!clean || !onQuickAttachImage) return;
    await handleAttachCandidate({
      imageUrl: clean,
      sourceUrl: clean,
      title: articleDisplayTitle,
      sourceName: (() => {
        try {
          return new URL(clean).hostname;
        } catch {
          return 'Sumber Web';
        }
      })(),
    });
  };

  const tocSections = [
    { id: 'tujuan', label: wiki ? '01. Ringkasan & Tujuan' : '01. Tujuan' },
    ...(isProceduralArticle && effectiveContent.toolsAndMaterials.length > 0
      ? [{ id: 'peralatan', label: '02. Peralatan & Bahan' }]
      : []),
    { id: 'dasar', label: wiki ? '03. Deskripsi & Ekologi' : '03. Penjelasan Dasar' },
    ...(isProceduralArticle && effectiveContent.executionSteps.length > 0
      ? [
          {
            id: 'langkah',
            label:
              articleType === 'WHAT_IF'
                ? '04. Langkah Penanganan Darurat'
                : '04. Langkah Pelaksanaan',
          },
        ]
      : []),
    ...(isProceduralArticle && effectiveContent.alternativeMethods.length > 0
      ? [{ id: 'alternatif', label: '05. Metode Alternatif' }]
      : []),
    ...(isProceduralArticle && effectiveContent.realWorldExamples.length > 0
      ? [{ id: 'contoh', label: '06. Contoh Nyata' }]
      : []),
    ...(effectiveContent.mistakesToAvoid.length > 0
      ? [{ id: 'kesalahan', label: '07. Kesalahan Dihindari' }]
      : []),
    ...(showSafetySection ? [{ id: 'keselamatan', label: '08. Risiko & Keselamatan' }] : []),
    ...(showIndonesiaSection ? [{ id: 'indonesia', label: '09. Tips Kondisi Indonesia' }] : []),
    ...(showTechnicalDiagram ? [{ id: 'ilustrasi', label: 'Diagram Konsep Offline' }] : []),
    ...(settings.showReferences ? [{ id: 'referensi', label: '10. Sumber Referensi' }] : []),
    ...(settings.showRelatedAndBacklinks
      ? [{ id: 'terkait', label: '11. Terkait & Backlinks' }]
      : []),
  ];

  // Dynamic styling derived from user Settings
  const containerWidthClass =
    settings.articleWidth === 'full'
      ? 'max-w-none'
      : settings.articleWidth === 'wide'
        ? 'max-w-7xl'
        : 'max-w-6xl';
  const fontSizeClass =
    settings.fontSize === 'sm' ? 'text-sm' : settings.fontSize === 'lg' ? 'text-lg' : 'text-[15px] sm:text-base';
  const fontFamilyClass =
    settings.fontFamily === 'sans-clean'
      ? 'font-sans'
      : settings.fontFamily === 'editorial'
        ? 'font-serif'
        : '';
  const spacingClass =
    settings.paragraphSpacing === 'compact'
      ? 'space-y-2.5'
      : settings.paragraphSpacing === 'relaxed'
        ? 'space-y-6'
        : 'space-y-4';
  const imageHeightClass =
    settings.imageSize === 'compact'
      ? 'h-44'
      : settings.imageSize === 'large'
        ? 'h-80'
        : 'h-56';

  return (
    <div className={`${containerWidthClass} mx-auto px-3 sm:px-6 py-4 sm:py-8`}>
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-4 pb-4 sm:pb-6 border-b border-stone-200 dark:border-stone-800">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-100/70 dark:bg-stone-900 text-stone-800 dark:text-stone-200 hover:bg-stone-200/70 dark:hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </button>
          <button
            type="button"
            onClick={() => onSelectCategory(category.id)}
            className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 hover:text-emerald-800 dark:hover:text-emerald-400 transition-colors underline-offset-4 hover:underline truncate max-w-[180px] sm:max-w-[280px]"
          >
            {category.id}. {category.name}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onEditArticle}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg bg-emerald-900 dark:bg-emerald-600 text-white hover:bg-emerald-800 dark:hover:bg-emerald-500 transition-colors whitespace-nowrap shrink-0"
          >
            <Edit3 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            Edit Artikel
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="hidden sm:inline-flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-900 transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-4 h-4" />
            Cetak Panduan
          </button>
        </div>
      </div>

      {/* Mobile Portrait Section Jumper */}
      <div className="lg:hidden mt-3 mb-1">
        <select
          aria-label="Lompat ke bagian artikel"
          defaultValue=""
          onChange={(e) => {
            const targetId = e.target.value;
            if (!targetId) return;
            const el = document.getElementById(targetId);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            e.target.value = '';
          }}
          className="w-full px-3 py-2 text-xs font-medium rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-200"
        >
          <option value="" disabled>
            Lompat ke Bagian Artikel...
          </option>
          {tocSections.map((sec) => (
            <option key={sec.id} value={sec.id}>
              {sec.label}
            </option>
          ))}
        </select>
      </div>

      {/* Main Reading Canvas */}
      <div className={`grid grid-cols-1 ${settings.readingMode || !settings.showMetadataPanel ? '' : 'lg:grid-cols-12'} gap-8 lg:gap-10 pt-4 sm:pt-8 items-start`}>
        <article className={`${settings.readingMode || !settings.showMetadataPanel ? 'max-w-3xl mx-auto w-full' : 'lg:col-span-8 max-w-prose'} ${fontFamilyClass}`}>
          {/* Unboxed Metadata Line */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-stone-500 dark:text-stone-400 mb-3 tabular-nums">
            <span>Artikel #{catalogItem.id}</span>
            <span aria-hidden="true">·</span>
            <span>{category.name}</span>
            <span aria-hidden="true">·</span>
            <span>Versi {content?.version ?? 1}</span>
            <span aria-hidden="true">·</span>
            <span className="text-emerald-800 dark:text-emerald-400 font-semibold">
              {articleType.replace('_', ' ')}
            </span>
            {articleKind && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-800 dark:text-emerald-400">
                  {articleKind === 'general'
                    ? 'Artikel Umum'
                    : articleKind === 'specific'
                      ? 'Artikel Khusus'
                      : articleKind}
                </span>
              </>
            )}
            {dataYear && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  Tahun Data: {dataYear}
                </span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span
              className={
                effectiveStatus === 'VERIFIED'
                  ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                  : effectiveStatus === 'IMAGE_MISSING' || effectiveStatus === 'NEEDS_SOURCE'
                    ? 'text-amber-700 dark:text-amber-400 font-semibold'
                    : ''
              }
            >
              {STATUS_DISPLAY[effectiveStatus]}
            </span>
          </div>

          <h1
            className="text-3xl sm:text-4xl font-serif font-semibold text-stone-900 dark:text-stone-50 leading-tight mb-4"
            style={{ textWrap: 'balance' }}
          >
            {content?.title ?? catalogItem.title}
          </h1>

          {(parentArticle || childArticles.length > 0) && (
            <div className="mb-5 p-3.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/80 dark:bg-stone-900/50 text-xs space-y-2">
              <div className="font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 flex items-center gap-1.5">
                <FolderTree className="w-3.5 h-3.5 text-emerald-800 dark:text-emerald-400" />
                Hierarki Artikel (Umum &amp; Khusus)
              </div>
              {parentArticle && (
                <div>
                  <span className="text-stone-500">Artikel Induk (Umum): </span>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(parentArticle.id, defaultNewTab)}
                    className="font-medium text-emerald-800 dark:text-emerald-400 hover:underline"
                  >
                    #{parentArticle.id} {parentArticle.title}
                  </button>
                </div>
              )}
              {childArticles.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-stone-500">Artikel Turunan ({childArticles.length}):</span>
                  {childArticles.slice(0, 8).map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => onSelectArticle(ch.id, defaultNewTab)}
                      className="px-2 py-0.5 rounded border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-emerald-800 dark:text-emerald-400 hover:border-emerald-700"
                    >
                      #{ch.id} {ch.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <p className={`text-stone-700 dark:text-stone-300 leading-relaxed mb-6 ${fontSizeClass}`}>
            <WikiLinkedText
              text={content?.shortDescription ?? catalogItem.summary}
              currentArticleId={catalogItem.id}
              customLinks={content?.customLinks}
              onSelectArticle={onSelectArticle}
              defaultOpenNewTab={defaultNewTab}
              maxLinks={3}
            />
          </p>

          {conceptDefinition && (
            <section
              aria-label="Definisi Konsep"
              className="mb-6 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/80 dark:bg-stone-900/50 p-4 sm:p-5 space-y-1.5"
            >
              <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
                Definisi &amp; Penjelasan Inti
              </div>
              <p className={`text-stone-800 dark:text-stone-200 leading-relaxed ${fontSizeClass}`}>
                <WikiLinkedText
                  text={conceptDefinition}
                  currentArticleId={catalogItem.id}
                  customLinks={content?.customLinks}
                  onSelectArticle={onSelectArticle}
                  defaultOpenNewTab={defaultNewTab}
                  maxLinks={4}
                />
              </p>
            </section>
          )}

          {!wiki && domainFacts && domainFacts.length > 0 && !content && (
            <div className="mb-6 overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950">
              <div className="px-4 py-2.5 bg-stone-100/80 dark:bg-stone-900 text-sm font-serif font-semibold text-stone-900 dark:text-stone-100 border-b border-stone-200 dark:border-stone-800">
                Ringkasan Fakta &amp; Parameter
              </div>
              <dl className="divide-y divide-stone-200/70 dark:divide-stone-800/70 text-xs sm:text-sm">
                {domainFacts.map((fact, idx) => (
                  <div key={idx} className="px-4 py-2 grid grid-cols-3 gap-3">
                    <dt className="font-medium text-stone-500 dark:text-stone-400">{fact.label}</dt>
                    <dd className="col-span-2 text-stone-900 dark:text-stone-100">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Wikipedia-Style Infobox for Flora, Fauna, Fungi & Microorganism Species */}
          {wiki && (
            <aside className="mb-8 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-900/90 overflow-hidden shadow-xs">
              <div className="px-5 py-3.5 bg-emerald-900/10 dark:bg-emerald-950/60 border-b border-stone-200 dark:border-stone-800 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
                    Ensiklopedia {getKingdomLabel(wiki.kingdom)}
                  </div>
                  <h2 className="text-lg sm:text-xl font-serif font-semibold text-stone-900 dark:text-stone-50">
                    {wiki.commonName}
                  </h2>
                  <p className="text-sm italic text-stone-600 dark:text-stone-400 font-serif">
                    {wiki.latinName}
                  </p>
                </div>
                {settings.showImages && photoPath ? (
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${
                      !isAiImage
                        ? 'bg-emerald-900 text-white dark:bg-emerald-600'
                        : 'bg-amber-800 text-white dark:bg-amber-700'
                    }`}
                  >
                    {!isAiImage ? <Camera className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
                    {isAiImage ? 'Ilustrasi AI' : 'Gambar Asli'}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
                    <ImageOff className="w-3.5 h-3.5" />
                    IMAGE_MISSING
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12">
                {settings.showImages && (
                  <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-950 flex items-center justify-center">
                    {photoPath && !imgFailed ? (
                      <img
                        src={photoPath}
                        alt={wiki.commonName}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => setImgFailed(true)}
                        className={`w-full ${imageHeightClass} md:h-full object-cover`}
                      />
                    ) : (
                      <div className="p-4 sm:p-5 text-center space-y-2.5">
                        <ImageOff className="w-8 h-8 text-stone-400 mx-auto" />
                        <div className="text-xs font-mono font-semibold text-stone-700 dark:text-stone-300">
                          IMAGE_MISSING
                        </div>
                        <p className="text-[11px] text-stone-500 dark:text-stone-400 leading-relaxed">
                          Foto dokumentasi asli <em>{wiki.latinName}</em> belum tersedia. Unduh otomatis dengan nama file relevan: <code className="font-mono">{relevantFilename}</code>.
                        </p>
                        <div className="flex flex-wrap justify-center gap-1.5 pt-1">
                          {onQuickAttachImage && (
                            <button
                              type="button"
                              onClick={() => handleFindOnlineImages(true)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium bg-emerald-900 dark:bg-emerald-600 text-white hover:bg-emerald-800"
                            >
                              <Download className="w-3.5 h-3.5" />
                              {settings.appMode === 'offline'
                                ? 'Aktifkan Online & Cari Foto'
                                : 'Cari & Pasang Foto (1 Klik)'}
                            </button>
                          )}
                          {(onQuickSearchBrowserImages || onOpenBrowserUrl) && (
                            <button
                              type="button"
                              onClick={() =>
                                onQuickSearchBrowserImages
                                  ? onQuickSearchBrowserImages(catalogItem, imageSearchQuery)
                                  : onOpenBrowserUrl?.(buildGoogleImagesSearchUrl(imageSearchQuery))
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-200 hover:bg-stone-100"
                            >
                              <Globe className="w-3 h-3" />
                              Browser Gambar
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}
                <div className={settings.showImages ? 'md:col-span-7 p-4' : 'md:col-span-12 p-4'}>
                  <dl className="divide-y divide-stone-200/80 dark:divide-stone-800 text-xs sm:text-sm">
                    <div className="py-1.5 grid grid-cols-3 gap-2">
                      <dt className="font-medium text-stone-500 dark:text-stone-400">Kerajaan</dt>
                      <dd className="col-span-2 text-stone-900 dark:text-stone-100">{wiki.kingdom}</dd>
                    </div>
                    <div className="py-1.5 grid grid-cols-3 gap-2">
                      <dt className="font-medium text-stone-500 dark:text-stone-400">Divisi / Filum</dt>
                      <dd className="col-span-2 text-stone-900 dark:text-stone-100">{wiki.divisionOrPhylum}</dd>
                    </div>
                    <div className="py-1.5 grid grid-cols-3 gap-2">
                      <dt className="font-medium text-stone-500 dark:text-stone-400">Kelas / Ordo</dt>
                      <dd className="col-span-2 text-stone-900 dark:text-stone-100">
                        {wiki.className} · {wiki.order}
                      </dd>
                    </div>
                    <div className="py-1.5 grid grid-cols-3 gap-2">
                      <dt className="font-medium text-stone-500 dark:text-stone-400">Famili · Genus</dt>
                      <dd className="col-span-2 text-stone-900 dark:text-stone-100">
                        {wiki.family} · <em>{wiki.genus}</em>
                      </dd>
                    </div>
                    <div className="py-1.5 grid grid-cols-3 gap-2">
                      <dt className="font-medium text-stone-500 dark:text-stone-400">Habitat</dt>
                      <dd className="col-span-2 text-stone-900 dark:text-stone-100">{wiki.habitat}</dd>
                    </div>
                    <div className="py-1.5 grid grid-cols-3 gap-2">
                      <dt className="font-medium text-stone-500 dark:text-stone-400">Sebaran</dt>
                      <dd className="col-span-2 text-stone-900 dark:text-stone-100">{wiki.distribution}</dd>
                    </div>
                    <div className="py-1.5 grid grid-cols-3 gap-2">
                      <dt className="font-medium text-stone-500 dark:text-stone-400">Ciri Utama</dt>
                      <dd className="col-span-2 text-stone-900 dark:text-stone-100">{wiki.identifyingTraits}</dd>
                    </div>
                    <div className="pt-1.5 grid grid-cols-3 gap-2">
                      <dt className="font-medium text-stone-500 dark:text-stone-400">Konservasi</dt>
                      <dd className="col-span-2 font-medium text-emerald-900 dark:text-emerald-400">
                        {wiki.conservationStatus}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
              {(settings.showImageSource || settings.showImageLicense || (photoPath && !imgFailed)) && (
                <div className="px-4 py-2 text-[11px] text-stone-500 dark:text-stone-400 border-t border-stone-200 dark:border-stone-800 bg-stone-100/70 dark:bg-stone-950/60 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    {photoPath && photoSource ? (
                      <>
                        {settings.showImageSource && (
                          <span>
                            Sumber Visual: {photoSource} · Pembuat: {imageRecord?.creator ?? 'Tim OSI'}
                          </span>
                        )}
                        {settings.showImageLicense && (
                          <span> · Lisensi: {imageRecord?.license ?? 'CC0 1.0 Public Domain'}</span>
                        )}
                      </>
                    ) : (
                      <span>
                        Status Metadata Visual: IMAGE_MISSING — Membutuhkan foto spesies terverifikasi.
                      </span>
                    )}
                  </div>
                  {photoPath && !imgFailed && (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => triggerWebpFileDownload(photoPath, relevantFilename)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-200 hover:border-emerald-700"
                      >
                        <Download className="w-3 h-3" />
                        Unduh {relevantFilename}
                      </button>
                      {onQuickAttachImage && (
                        <button
                          type="button"
                          onClick={() => handleFindOnlineImages(true)}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded border border-emerald-700/40 text-emerald-800 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40"
                        >
                          <Search className="w-3 h-3" />
                          Ganti Foto
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}
            </aside>
          )}

          {/* Media Documentation for non-wiki & relevant SVG diagram */}
          {settings.showImages && (!wiki || (showSvgPlate && !svgFailed)) && (
            <div className={`mb-6 grid gap-4 ${photoPath && showSvgPlate && !wiki ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
              {!wiki && (
                <figure>
                  <div className="overflow-hidden rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900 aspect-[16/9] relative">
                    {photoPath && !imgFailed ? (
                      <img
                        src={photoPath}
                        alt={articleDisplayTitle}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => setImgFailed(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-4 sm:p-5 text-center bg-stone-100 dark:bg-stone-900">
                        <ImageOff className="w-7 h-7 sm:w-8 sm:h-8 text-stone-400 mb-1.5" />
                        <p className="text-xs font-mono font-semibold text-stone-700 dark:text-stone-300">
                          Status Visual: IMAGE_MISSING
                        </p>
                        <p className="text-[11px] sm:text-xs text-stone-500 mt-1 max-w-sm">
                          Klik di bawah untuk mengunduh foto otomatis dengan nama <code className="font-mono">{relevantFilename}</code> langsung ke artikel.
                        </p>
                        <div className="flex flex-wrap justify-center gap-2 mt-3">
                          {onQuickAttachImage && (
                            <button
                              type="button"
                              onClick={() => handleFindOnlineImages(true)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-900 dark:bg-emerald-600 text-white hover:bg-emerald-800"
                            >
                              <Download className="w-3.5 h-3.5" />
                              {settings.appMode === 'offline'
                                ? 'Aktifkan Online & Cari Foto'
                                : 'Cari & Pasang Foto (1 Klik)'}
                            </button>
                          )}
                          {(onQuickSearchBrowserImages || onOpenBrowserUrl) && (
                            <button
                              type="button"
                              onClick={() =>
                                onQuickSearchBrowserImages
                                  ? onQuickSearchBrowserImages(catalogItem, imageSearchQuery)
                                  : onOpenBrowserUrl?.(buildGoogleImagesSearchUrl(imageSearchQuery))
                              }
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 text-stone-800 dark:text-stone-200 hover:bg-stone-200/70"
                            >
                              <Globe className="w-3.5 h-3.5" />
                              Browser Gambar
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                    {photoPath && photoOrigin && (
                      <span
                        className={`absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium shadow-xs ${
                          !isAiImage ? 'bg-emerald-900/95 text-white' : 'bg-amber-800/95 text-white'
                        }`}
                      >
                        {!isAiImage ? <Camera className="w-3 h-3" /> : <Sparkles className="w-3 h-3" />}
                        {isAiImage ? 'Ilustrasi AI' : 'Gambar Asli'}
                      </span>
                    )}
                  </div>
                  {(settings.showImageSource || settings.showImageLicense || (photoPath && !imgFailed)) && (
                    <figcaption className="mt-2 text-xs text-stone-500 dark:text-stone-400 flex flex-wrap items-center justify-between gap-2">
                      <span>
                        {photoPath && photoSource
                          ? `Sumber: ${photoSource} · Pembuat: ${imageRecord?.creator ?? 'Tim OSI'}${settings.showImageLicense ? ` · Lisensi: ${imageRecord?.license ?? 'CC0 1.0'}` : ''}`
                          : 'Status Foto Objek: IMAGE_MISSING (Menunggu dokumentasi foto terverifikasi)'}
                      </span>
                      {photoPath && !imgFailed && (
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => triggerWebpFileDownload(photoPath, relevantFilename)}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-200 hover:border-emerald-700"
                          >
                            <Download className="w-3 h-3" />
                            Unduh .webp
                          </button>
                          {onQuickAttachImage && (
                            <button
                              type="button"
                              onClick={() => handleFindOnlineImages(true)}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded border border-emerald-700/40 text-emerald-800 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40"
                            >
                              <Search className="w-3 h-3" />
                              Ganti Foto
                            </button>
                          )}
                        </div>
                      )}
                    </figcaption>
                  )}
                </figure>
              )}

              {/* SVG Plate only shown when genuinely relevant to the article title & survival domain */}
              {showSvgPlate && svgPlatePath && !svgFailed && (
                <figure>
                  <div className="overflow-hidden rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900 aspect-[16/9] relative">
                    <img
                      src={svgPlatePath}
                      alt={`Diagram Skematis ${category.name}`}
                      loading="lazy"
                      decoding="async"
                      onError={() => setSvgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium bg-stone-900/85 text-stone-100">
                      Diagram Skematis Kategori (Bukan Foto Spesies)
                    </span>
                  </div>
                  {settings.showImageSource && (
                    <figcaption className="mt-2 text-xs text-stone-500 dark:text-stone-400">
                      Pelat Vektor SVG: {category.imageSource}
                      {settings.showImageLicense ? ` · Lisensi: ${category.imageLicense}` : ''}
                    </figcaption>
                  )}
                </figure>
              )}
            </div>
          )}

          {/* Inline 1-Click Image Finder & Downloader Drawer inside ArticleReader */}
          {showImageFinder && onQuickAttachImage && (
            <section
              aria-label="Pengunduh Foto Artikel 1 Klik"
              className="mb-8 rounded-xl border border-emerald-700/40 bg-emerald-50/50 dark:bg-emerald-950/25 p-4 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-emerald-950 dark:text-emerald-200">
                    Pasang Foto Otomatis — <code className="font-mono text-xs">{relevantFilename}</code>
                  </h3>
                  <p className="text-xs text-stone-600 dark:text-stone-400">
                    Klik sekali pada gambar di bawah untuk mengunduh, mengompres ke WebP, dan langsung menyimpannya ke artikel ini.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowImageFinder(false)}
                  className="text-xs px-2.5 py-1 rounded-md border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300"
                >
                  Tutup
                </button>
              </div>

              {settings.appMode === 'offline' && (
                <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-amber-900 dark:text-amber-200">
                    Mode OFFLINE aktif — aktifkan Mode Online agar bisa mengunduh gambar.
                  </span>
                  {onToggleAppMode && (
                    <button
                      type="button"
                      onClick={() => handleFindOnlineImages(true)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-900 text-white font-medium"
                    >
                      <Wifi className="w-3.5 h-3.5" />
                      Aktifkan Online Sekarang
                    </button>
                  )}
                </div>
              )}

              {imageFinderFeedback && (
                <div
                  className={`p-2.5 rounded-lg text-xs border ${
                    imageFinderFeedback.ok
                      ? 'border-emerald-600/40 bg-emerald-100/70 dark:bg-emerald-900/40 text-emerald-950 dark:text-emerald-200'
                      : 'border-rose-500/40 bg-rose-100/70 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
                  }`}
                >
                  {imageFinderFeedback.text}
                </div>
              )}

              <form onSubmit={handleAttachDirectUrl} className="flex flex-wrap gap-2">
                <input
                  type="url"
                  value={directImageUrl}
                  onChange={(e) => setDirectImageUrl(e.target.value)}
                  placeholder="Atau tempel URL gambar langsung https://..."
                  className="flex-1 min-w-[200px] px-3 py-2 text-xs font-mono rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100"
                />
                <button
                  type="submit"
                  disabled={!directImageUrl.trim() || Boolean(attachingImageUrl)}
                  className="px-3 py-2 text-xs font-medium rounded-lg bg-emerald-900 dark:bg-emerald-600 text-white disabled:opacity-40"
                >
                  Unduh URL &amp; Pasang
                </button>
              </form>

              {isSearchingImages ? (
                <div className="py-6 text-center text-xs text-stone-500">
                  Mencari gambar relevan untuk &ldquo;{imageSearchQuery}&rdquo;...
                </div>
              ) : imageCandidates.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {imageCandidates.map((cand) => {
                    const isBusy = attachingImageUrl === cand.imageUrl;
                    return (
                      <div
                        key={cand.imageUrl}
                        className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 overflow-hidden flex flex-col"
                      >
                        <img
                          src={`/api/browser-proxy?url=${encodeURIComponent(cand.imageUrl)}`}
                          alt={cand.title}
                          loading="lazy"
                          className="w-full h-28 object-cover bg-stone-100 dark:bg-stone-900"
                        />
                        <div className="p-2 flex-1 flex flex-col gap-1">
                          <div className="text-[11px] font-medium text-stone-900 dark:text-stone-100 line-clamp-2">
                            {cand.title}
                          </div>
                          <div className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400">
                            {cand.sourceName}
                          </div>
                          <button
                            type="button"
                            disabled={Boolean(attachingImageUrl)}
                            onClick={() => handleAttachCandidate(cand)}
                            className="mt-auto w-full inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md bg-emerald-900 dark:bg-emerald-600 text-white text-[11px] font-medium hover:bg-emerald-800 disabled:opacity-50"
                          >
                            <Download className="w-3 h-3" />
                            {isBusy ? 'Menyimpan...' : 'Unduh & Pasang'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : null}
            </section>
          )}

          {effectiveContent && (
            <div className={`space-y-8 text-stone-800 dark:text-stone-200 leading-relaxed ${fontSizeClass}`}>
              {effectiveContent.whatIfExceptionFlag && effectiveContent.whatIfExceptionNote && (
                <section
                  aria-label="Catatan Tinjauan Klasifikasi Kategori 1-30"
                  className="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/90 dark:bg-stone-900/60 p-4 text-xs text-stone-700 dark:text-stone-300"
                >
                  {effectiveContent.whatIfExceptionNote}
                </section>
              )}

              {showSafetySection && effectiveContent.risksAndSafety.level !== 'Rendah' && (
                <section
                  id="peringatan-awal"
                  className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/90 dark:bg-amber-950/40 p-5"
                >
                  <div className="flex items-start gap-3">
                    <ShieldAlert className="w-5 h-5 text-amber-800 dark:text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <h2 className="text-sm font-semibold text-amber-950 dark:text-amber-200">
                        Peringatan Keselamatan Penting (Tingkat Risiko: {effectiveContent.risksAndSafety.level})
                      </h2>
                      <p className="text-sm text-amber-900 dark:text-amber-300 mt-1">
                        {effectiveContent.risksAndSafety.warnings[0]}
                      </p>
                    </div>
                  </div>
                </section>
              )}

              <section id="tujuan" className="pt-2 border-t border-stone-200 dark:border-stone-800">
                <h2 className="text-xl font-serif font-semibold text-stone-900 dark:text-stone-50 mb-3">
                  {wiki ? '01. Ringkasan Spesies & Tujuan Kajian' : '01. Tujuan'}
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  {effectiveContent.learningObjectives.map((obj, idx) => (
                    <li key={idx}>
                      <WikiLinkedText
                        text={obj}
                        currentArticleId={catalogItem.id}
                        customLinks={effectiveContent.customLinks}
                        onSelectArticle={onSelectArticle}
                        defaultOpenNewTab={defaultNewTab}
                        maxLinks={3}
                      />
                    </li>
                  ))}
                </ul>
              </section>

              {isProceduralArticle && effectiveContent.toolsAndMaterials.length > 0 && (
                <section id="peralatan" className="pt-4 border-t border-stone-200 dark:border-stone-800">
                  <h2 className="text-xl font-serif font-semibold text-stone-900 dark:text-stone-50 mb-3">
                    02. Daftar Peralatan dan Bahan yang Dibutuhkan
                  </h2>
                  <ul className="list-disc pl-5 space-y-2">
                    {effectiveContent.toolsAndMaterials.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </section>
              )}

              <section id="dasar" className="pt-4 border-t border-stone-200 dark:border-stone-800">
                <h2 className="text-xl font-serif font-semibold text-stone-900 dark:text-stone-50 mb-3">
                  {articleType === 'WHO_IS'
                    ? '03. Biografi, Sejarah, Temuan & Warisan'
                    : effectiveContent.entitySubtype === 'country'
                      ? '03. Profil Negara, Sejarah & Geografi'
                      : effectiveContent.entitySubtype === 'glossary-term'
                        ? '03. Penjelasan Istilah & Konteks Penggunaan'
                        : wiki
                          ? '03. Deskripsi Ilmiah, Sejarah, Morfologi & Ekologi'
                          : '03. Penjelasan Dasar'}
                </h2>
                <div className={spacingClass}>
                  {effectiveContent.basicExplanation.map((para, idx) => (
                    <p key={idx}>
                      <WikiLinkedText
                        text={para}
                        currentArticleId={catalogItem.id}
                        customLinks={effectiveContent.customLinks}
                        onSelectArticle={onSelectArticle}
                        defaultOpenNewTab={defaultNewTab}
                        maxLinks={5}
                      />
                    </p>
                  ))}
                </div>
              </section>

              {/* Structured Tables */}
              {effectiveContent.tables && effectiveContent.tables.length > 0 && (
                <section className="pt-4 border-t border-stone-200 dark:border-stone-800 space-y-4">
                  {effectiveContent.tables.map((tbl, idx) => (
                    <div key={idx} className="overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
                      <div className="px-4 py-2.5 bg-stone-100/80 dark:bg-stone-900 text-sm font-serif font-semibold text-stone-900 dark:text-stone-100 border-b border-stone-200 dark:border-stone-800">
                        {tbl.title}
                      </div>
                      <table className="w-full text-left text-xs sm:text-sm border-collapse">
                        <thead>
                          <tr className="bg-stone-50 dark:bg-stone-900/50 text-stone-600 dark:text-stone-400">
                            {tbl.headers.map((h, hi) => (
                              <th key={hi} className="px-4 py-2 font-medium border-b border-stone-200 dark:border-stone-800">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-200/70 dark:divide-stone-800/70">
                          {tbl.rows.map((row, ri) => (
                            <tr key={ri}>
                              {row.map((cell, ci) => (
                                <td key={ci} className="px-4 py-2 text-stone-800 dark:text-stone-200">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ))}
                </section>
              )}

              {isProceduralArticle && effectiveContent.executionSteps.length > 0 && (
                <section id="langkah" className="pt-4 border-t border-stone-200 dark:border-stone-800">
                  <h2 className="text-xl font-serif font-semibold text-stone-900 dark:text-stone-50 mb-4">
                    {articleType === 'WHAT_IF'
                      ? '04. Langkah Penanganan Darurat'
                      : '04. Langkah-Langkah Pelaksanaan'}
                  </h2>
                  <ol className="space-y-4">
                    {effectiveContent.executionSteps.map((step) => (
                      <li
                        key={step.stepNumber}
                        className="rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-900/50 p-4"
                      >
                        <div className="text-xs font-mono text-emerald-800 dark:text-emerald-400 mb-1 tabular-nums">
                          Langkah {String(step.stepNumber).padStart(2, '0')}
                        </div>
                        <h3 className="text-base font-semibold text-stone-900 dark:text-stone-100 mb-1">
                          {step.heading}
                        </h3>
                        <p className="text-sm sm:text-[15px] text-stone-700 dark:text-stone-300">
                          <WikiLinkedText
                            text={step.detail}
                            currentArticleId={catalogItem.id}
                            customLinks={effectiveContent.customLinks}
                            onSelectArticle={onSelectArticle}
                            defaultOpenNewTab={defaultNewTab}
                            maxLinks={3}
                          />
                        </p>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {isProceduralArticle && effectiveContent.alternativeMethods.length > 0 && (
                <section id="alternatif" className="pt-4 border-t border-stone-200 dark:border-stone-800">
                  <h2 className="text-xl font-serif font-semibold text-stone-900 dark:text-stone-50 mb-3">
                    05. Teknik dan Metode Alternatif
                  </h2>
                  <ul className="list-disc pl-5 space-y-2">
                    {effectiveContent.alternativeMethods.map((m, idx) => (
                      <li key={idx}>
                        <WikiLinkedText
                          text={m}
                          currentArticleId={catalogItem.id}
                          customLinks={effectiveContent.customLinks}
                          onSelectArticle={onSelectArticle}
                          defaultOpenNewTab={defaultNewTab}
                          maxLinks={3}
                        />
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {isProceduralArticle && effectiveContent.realWorldExamples.length > 0 && (
                <section id="contoh" className="pt-4 border-t border-stone-200 dark:border-stone-800">
                  <h2 className="text-xl font-serif font-semibold text-stone-900 dark:text-stone-50 mb-3">
                    06. Contoh Penerapan di Kehidupan Nyata
                  </h2>
                  <ul className="list-disc pl-5 space-y-2">
                    {effectiveContent.realWorldExamples.map((ex, idx) => (
                      <li key={idx}>
                        <WikiLinkedText
                          text={ex}
                          currentArticleId={catalogItem.id}
                          customLinks={effectiveContent.customLinks}
                          onSelectArticle={onSelectArticle}
                          defaultOpenNewTab={defaultNewTab}
                          maxLinks={3}
                        />
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {effectiveContent.mistakesToAvoid.length > 0 && (
                <section id="kesalahan" className="pt-4 border-t border-stone-200 dark:border-stone-800">
                  <h2 className="text-xl font-serif font-semibold text-stone-900 dark:text-stone-50 mb-3">
                    07. Kesalahan yang Harus Dihindari
                  </h2>
                  <ul className="list-disc pl-5 space-y-2">
                    {effectiveContent.mistakesToAvoid.map((m, idx) => (
                      <li key={idx}>{m}</li>
                    ))}
                  </ul>
                </section>
              )}

              {showSafetySection && (
                <section
                  id="keselamatan"
                  className="rounded-xl border border-rose-200 dark:border-rose-900/70 bg-rose-50/70 dark:bg-rose-950/30 p-5"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle className="w-5 h-5 text-rose-700 dark:text-rose-400" />
                    <h2 className="text-lg font-serif font-semibold text-rose-950 dark:text-rose-200">
                      08. Risiko dan Tindakan Keselamatan
                    </h2>
                  </div>
                  <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[15px] text-rose-950 dark:text-rose-200 mb-3">
                    {effectiveContent.risksAndSafety.warnings.map((w, idx) => (
                      <li key={idx}>{w}</li>
                    ))}
                  </ul>
                  {effectiveContent.risksAndSafety.emergencyAction && (
                    <p className="text-sm font-medium text-rose-950 dark:text-rose-100 pt-3 border-t border-rose-200 dark:border-rose-900/60">
                      Tindakan Darurat: {effectiveContent.risksAndSafety.emergencyAction}
                    </p>
                  )}
                </section>
              )}

              {showIndonesiaSection && (
                <section id="indonesia" className="pt-4 border-t border-stone-200 dark:border-stone-800">
                  <h2 className="text-xl font-serif font-semibold text-stone-900 dark:text-stone-50 mb-3">
                    09. Tips untuk Kondisi Indonesia &amp; Daerah Tropis
                  </h2>
                  <ul className="list-disc pl-5 space-y-2">
                    {effectiveContent.indonesiaTips.map((tip, idx) => (
                      <li key={idx}>
                        <WikiLinkedText
                          text={tip}
                          currentArticleId={catalogItem.id}
                          customLinks={effectiveContent.customLinks}
                          onSelectArticle={onSelectArticle}
                          defaultOpenNewTab={defaultNewTab}
                          maxLinks={3}
                        />
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {showTechnicalDiagram && (
                <section id="ilustrasi" className="pt-4 border-t border-stone-200 dark:border-stone-800">
                  <h2 className="text-xl font-serif font-semibold text-stone-900 dark:text-stone-50 mb-3">
                    Diagram Konsep Offline
                  </h2>
                  <TechnicalDiagram
                    type={effectiveContent.illustration.diagramType}
                    title={effectiveContent.title}
                  />
                </section>
              )}

              {settings.showReferences && (
                <section id="referensi" className="pt-4 border-t border-stone-200 dark:border-stone-800">
                  <h2 className="text-xl font-serif font-semibold text-stone-900 dark:text-stone-50 mb-3">
                    10. Sumber Referensi Terpercaya
                  </h2>
                  <ul className="space-y-3 text-sm">
                    {effectiveContent.references.map((ref, idx) => (
                      <li
                        key={idx}
                        className="pb-3 border-b border-stone-200/70 dark:border-stone-800/70 last:border-b-0"
                      >
                        <div className="font-semibold text-stone-900 dark:text-stone-100">
                          {ref.organization} — {ref.title}
                        </div>
                        <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                          Akses/Lisensi: {ref.licenseOrAccess}
                          {ref.accessedAt ? ` · Diakses: ${ref.accessedAt}` : ''}
                        </div>
                        <p className="text-stone-600 dark:text-stone-300 mt-1">{ref.note}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {externalLinks.length > 0 && (
                <section id="tautan-eksternal" className="pt-4 border-t border-stone-200 dark:border-stone-800 space-y-2">
                  <h2 className="text-xl font-serif font-semibold text-stone-900 dark:text-stone-50">
                    Tautan Referensi Eksternal ({externalLinks.length})
                  </h2>
                  {settings.appMode === 'offline' && (
                    <p className="text-xs text-amber-800 dark:text-amber-300">
                      Mode OFFLINE aktif — tautan web eksternal hanya dibuka apabila Anda mengaktifkan Mode ONLINE.
                    </p>
                  )}
                  <ul className="space-y-2 text-sm">
                    {externalLinks.map((lnk, idx) => (
                      <li key={idx} className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-900/40">
                        <div>
                          <div className="font-medium text-stone-900 dark:text-stone-100">{lnk.label}</div>
                          <div className="text-xs font-mono text-stone-500 truncate max-w-md">{lnk.url}</div>
                        </div>
                        {onOpenBrowserUrl ? (
                          <button
                            type="button"
                            onClick={() => onOpenBrowserUrl(lnk.url)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded border border-emerald-700 text-emerald-800 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30"
                          >
                            <Globe className="w-3.5 h-3.5" />
                            Buka di Browser
                          </button>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}

          {/* 11. Artikel Terkait & Backlinks */}
          {settings.showRelatedAndBacklinks && (
            <section id="terkait" className="mt-10 pt-6 border-t border-stone-200 dark:border-stone-800 space-y-6">
              <div>
                <h2 className="text-xl font-serif font-semibold text-stone-900 dark:text-stone-50 mb-4">
                  11. Terkait &amp; Backlinks
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {related.map((rel) => (
                    <div
                      key={rel.id}
                      className="p-4 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-900/50 hover:border-emerald-700 dark:hover:border-emerald-500 transition-colors flex items-start justify-between gap-2"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectArticle(rel.id, defaultNewTab)}
                        className="text-left flex-1 min-w-0"
                      >
                        <div className="text-xs font-mono text-stone-500 dark:text-stone-400 mb-1 tabular-nums">
                          #{rel.id} · {rel.categoryName}
                        </div>
                        <div className="text-sm font-semibold text-stone-900 dark:text-stone-100 line-clamp-2">
                          {rel.title}
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectArticle(rel.id, true)}
                        title="Buka di tab baru"
                        className="p-1.5 text-stone-400 hover:text-emerald-800 dark:hover:text-emerald-400 shrink-0"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Outgoing Links + Backlinks Verification */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-900/40 space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 flex items-center gap-1.5">
                    <Link2 className="w-3.5 h-3.5" />
                    Tautan Keluar Terverifikasi ({outgoingLinks.length})
                  </div>
                  {outgoingLinks.length === 0 ? (
                    <p className="text-xs text-stone-500">Tidak ada tautan internal otomatis pada ringkasan.</p>
                  ) : (
                    <ul className="space-y-1.5 text-xs">
                      {outgoingLinks.map((lnk) => {
                        const t = getArticleByIdAny(lnk.targetArticleId);
                        return (
                          <li key={lnk.linkId} className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => onSelectArticle(lnk.targetArticleId, defaultNewTab)}
                              className="text-left text-emerald-800 dark:text-emerald-400 hover:underline truncate"
                            >
                              &ldquo;{lnk.anchorText}&rdquo; &rarr; #{lnk.targetArticleId} {t?.title}
                            </button>
                            <button
                              type="button"
                              onClick={() => onSelectArticle(lnk.targetArticleId, true)}
                              title="Buka di tab baru"
                              className="text-stone-400 hover:text-emerald-700 shrink-0"
                            >
                              <ExternalLink className="w-3 h-3" />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>

                <div className="p-4 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-900/40 space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    Backlinks dari Artikel Lain ({backlinks.length})
                  </div>
                  {backlinks.length === 0 ? (
                    <p className="text-xs text-stone-500">Belum ada artikel lain yang menaut ke entri ini pada ringkasan.</p>
                  ) : (
                    <ul className="space-y-1.5 text-xs">
                      {backlinks.map((bl) => {
                        const s = getArticleByIdAny(bl.sourceArticleId);
                        return (
                          <li key={bl.linkId} className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => onSelectArticle(bl.sourceArticleId, defaultNewTab)}
                              className="text-left text-emerald-800 dark:text-emerald-400 hover:underline truncate"
                            >
                              #{bl.sourceArticleId} {s?.title}
                            </button>
                            <button
                              type="button"
                              onClick={() => onSelectArticle(bl.sourceArticleId, true)}
                              title="Buka di tab baru"
                              className="text-stone-400 hover:text-emerald-700 shrink-0"
                            >
                              <ExternalLink className="w-3 h-3" />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* Bottom Prev/Next Article Navigation */}
          <nav
            aria-label="Navigasi Artikel"
            className="mt-10 pt-6 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between gap-4"
          >
            {prevId && prevArticle ? (
              <button
                type="button"
                onClick={() => onSelectArticle(prevId, false)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-900 text-stone-800 dark:text-stone-200 transition-colors max-w-[48%] truncate"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span className="truncate">
                  #{prevId} {prevArticle.title}
                </span>
              </button>
            ) : (
              <span />
            )}

            {nextId && nextArticle && (
              <button
                type="button"
                onClick={() => onSelectArticle(nextId, false)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-900 text-stone-800 dark:text-stone-200 transition-colors max-w-[48%] truncate"
              >
                <span className="truncate">
                  #{nextId} {nextArticle.title}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            )}
          </nav>
        </article>

        {/* Right Sticky Margin Rail */}
        {!settings.readingMode && settings.showMetadataPanel && (
          <aside className="lg:col-span-4 lg:sticky lg:top-6 space-y-6">
            <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/80 dark:bg-stone-900/60 p-5">
              <h3 className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3">
                Informasi &amp; Verifikasi Artikel
              </h3>
              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between gap-4 pb-2 border-b border-stone-200/80 dark:border-stone-800">
                  <dt className="text-stone-500 dark:text-stone-400">Nomor ID</dt>
                  <dd className="font-mono font-semibold tabular-nums text-stone-900 dark:text-stone-100">
                    {catalogItem.id} / {combinedCatalog.length}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 pb-2 border-b border-stone-200/80 dark:border-stone-800">
                  <dt className="text-stone-500 dark:text-stone-400">Klasifikasi</dt>
                  <dd className="font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-400">
                    {articleType}
                    {effectiveContent.whatIfExceptionFlag ? ' (Pengecualian K1-30)' : ''}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 pb-2 border-b border-stone-200/80 dark:border-stone-800">
                  <dt className="text-stone-500 dark:text-stone-400">Versi / Sumber</dt>
                  <dd className="font-mono text-xs text-stone-900 dark:text-stone-100">
                    v{effectiveContent.version ?? 1} · {content ? effectiveContent.editSource : 'ON_DEMAND'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 pb-2 border-b border-stone-200/80 dark:border-stone-800">
                  <dt className="text-stone-500 dark:text-stone-400">Status Audit</dt>
                  <dd className="font-medium flex items-center gap-1.5 text-xs text-stone-900 dark:text-stone-100 text-right">
                    {effectiveStatus === 'VERIFIED' ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                        <span>Terverifikasi</span>
                      </>
                    ) : (
                      <span>{STATUS_DISPLAY[effectiveStatus]}</span>
                    )}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 pb-2 border-b border-stone-200/80 dark:border-stone-800">
                  <dt className="text-stone-500 dark:text-stone-400">Status Foto</dt>
                  <dd className="font-mono text-xs text-stone-900 dark:text-stone-100">
                    {photoPath ? (isAiImage ? 'AI_GENERATED' : 'ORIGINAL_PHOTO') : 'IMAGE_MISSING'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-stone-500 dark:text-stone-400">Nama File Foto</dt>
                  <dd className="font-mono text-[11px] truncate max-w-[180px] text-stone-900 dark:text-stone-100" title={relevantFilename}>
                    {relevantFilename}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="hidden lg:block rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/80 dark:bg-stone-900/60 p-5">
              <h3 className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3">
                Daftar Isi Artikel
              </h3>
              <nav className="space-y-1.5">
                {tocSections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="block text-sm text-stone-600 dark:text-stone-300 hover:text-emerald-800 dark:hover:text-emerald-400 py-0.5 transition-colors"
                  >
                    {sec.label}
                  </a>
                ))}
              </nav>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};

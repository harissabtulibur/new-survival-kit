import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  Globe,
  History,
  ImageOff,
  Link2,
  Plus,
  RotateCcw,
  Save,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { rebuildArticleHtml, resolveArticleTypeForContent } from '../services/articleEngine';
import {
  getArticleByIdAny,
  getCategoryByIdAny,
  getCombinedCatalog,
  getCombinedCategories,
} from '../services/catalogRegistry';
import {
  buildGoogleImagesSearchUrl,
  buildRelevantImageFilename,
  buildStoredImageAsset,
  buildWikimediaCommonsSearchUrl,
  compressFileToWebpWithThumbnail,
  downloadAndCompressImageUrl,
} from '../services/imageService';
import {
  ArticleCatalogItem,
  ArticleRevision,
  ArticleSectionContent,
  ArticleTableData,
  DetailedImageType,
  ImageMetadataRecord,
  KnowledgeArticleType,
  ReferenceSource,
  RiskLevel,
  StoredImageAsset,
} from '../types/survival';

interface ArticleEditorProps {
  catalogItem: ArticleCatalogItem;
  content: ArticleSectionContent;
  revisions: ArticleRevision[];
  autosaveDrafts: boolean;
  appMode: 'online' | 'offline';
  storedImages: StoredImageAsset[];
  onSaveStoredImage: (
    asset: StoredImageAsset,
    articleId: string
  ) => Promise<{ asset: StoredImageAsset; deduplicated: boolean }>;
  onOpenBrowserUrl: (url: string) => void;
  onDirtyChange: (isDirty: boolean) => void;
  onCancel: () => void;
  onSaveRevision: (
    updated: ArticleSectionContent,
    changeSummary: string,
    changeType: ArticleRevision['changeType']
  ) => Promise<void>;
  onRestoreRevision: (revision: ArticleRevision) => Promise<void>;
}

const DRAFT_KEY_PREFIX = 'osi_editor_draft_v2_';

const IMAGE_TYPES: { value: DetailedImageType; label: string }[] = [
  { value: 'ORIGINAL_PHOTO', label: 'Foto Asli (ORIGINAL_PHOTO)' },
  { value: 'HISTORICAL_PHOTO', label: 'Foto Arsip Historis' },
  { value: 'SCIENTIFIC_IMAGE', label: 'Gambar Ilmiah / Spesimen' },
  { value: 'OFFICIAL_MAP', label: 'Peta Resmi' },
  { value: 'OFFICIAL_FLAG', label: 'Bendera / Lambang Resmi' },
  { value: 'DIAGRAM', label: 'Diagram Teknis / Skematis' },
  { value: 'ILLUSTRATION', label: 'Ilustrasi Manual' },
  { value: 'AI_GENERATED', label: 'Ilustrasi AI (AI_GENERATED)' },
];

async function compressImageFileToWebpDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1024;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/webp', 0.82));
      };
      img.onerror = () => reject(new Error('Gagal memproses berkas gambar'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('Gagal membaca berkas'));
    reader.readAsDataURL(file);
  });
}

export const ArticleEditor: React.FC<ArticleEditorProps> = ({
  catalogItem,
  content,
  revisions,
  autosaveDrafts,
  appMode,
  storedImages,
  onSaveStoredImage,
  onOpenBrowserUrl,
  onDirtyChange,
  onCancel,
  onSaveRevision,
  onRestoreRevision,
}) => {
  const draftKey = `${DRAFT_KEY_PREFIX}${catalogItem.id}`;

  const initialResolved = useMemo(
    () => resolveArticleTypeForContent(content, catalogItem),
    [content, catalogItem]
  );

  const [title, setTitle] = useState(content.title);
  const [categoryId, setCategoryId] = useState(content.categoryId ?? catalogItem.categoryId);
  const [articleType, setArticleType] = useState<KnowledgeArticleType>(initialResolved.articleType);
  const [includeSafetySection, setIncludeSafetySection] = useState<boolean>(
    initialResolved.includeSafetySection
  );
  const [includeIndonesiaTips, setIncludeIndonesiaTips] = useState<boolean>(
    initialResolved.includeIndonesiaTips
  );
  const [articleKind, setArticleKind] = useState<
    NonNullable<ArticleSectionContent['articleKind']> | ''
  >(content.articleKind ?? catalogItem.articleKind ?? '');
  const [parentArticleId, setParentArticleId] = useState(
    content.parentArticleId ?? catalogItem.parentArticleId ?? ''
  );
  const [dataYear, setDataYear] = useState(content.dataYear ?? catalogItem.dataYear ?? '');
  const [shortDescription, setShortDescription] = useState(content.shortDescription);
  const [tagsText, setTagsText] = useState((content.tags ?? catalogItem.keywords).join(', '));
  const [riskLevel, setRiskLevel] = useState<RiskLevel>(content.risksAndSafety.level);
  const [learningObjectives, setLearningObjectives] = useState<string[]>(content.learningObjectives);
  const [toolsAndMaterials, setToolsAndMaterials] = useState<string[]>(content.toolsAndMaterials);
  const [basicExplanation, setBasicExplanation] = useState<string[]>(content.basicExplanation);
  const [executionSteps, setExecutionSteps] = useState(content.executionSteps);
  const [mistakesToAvoid, setMistakesToAvoid] = useState<string[]>(content.mistakesToAvoid);
  const [emergencyAction, setEmergencyAction] = useState(content.risksAndSafety.emergencyAction);
  const [tables, setTables] = useState<ArticleTableData[]>(content.tables ?? []);
  const [references, setReferences] = useState<ReferenceSource[]>(content.references);
  const [customLinks, setCustomLinks] = useState<{ anchorText: string; targetArticleId: string }[]>(
    content.customLinks ?? []
  );
  const [externalLinks, setExternalLinks] = useState<
    { label: string; url: string; note?: string }[]
  >(content.externalLinks ?? []);

  // Image metadata state
  const [hasPhoto, setHasPhoto] = useState(Boolean(content.photo?.imagePath));
  const [photoPath, setPhotoPath] = useState(content.photo?.imagePath ?? '');
  const [photoThumbnail, setPhotoThumbnail] = useState(content.photo?.thumbnailDataUrl ?? '');
  const [photoHash, setPhotoHash] = useState(content.photo?.imageHash ?? '');
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [isDownloadingImage, setIsDownloadingImage] = useState(false);
  const [downloadFallbackUrl, setDownloadFallbackUrl] = useState<string | null>(null);
  const [imageType, setImageType] = useState<DetailedImageType>(
    content.imageRecord?.imageType ??
      content.photo?.imageType ??
      (content.photo?.origin === 'Generate AI' ? 'AI_GENERATED' : 'ORIGINAL_PHOTO')
  );
  const [photoCaption, setPhotoCaption] = useState(
    content.imageRecord?.caption ?? content.photo?.caption ?? ''
  );
  const [objectDepicted, setObjectDepicted] = useState(
    content.imageRecord?.objectDepicted ?? catalogItem.wikiMeta?.commonName ?? catalogItem.title
  );
  const [photoSourceName, setPhotoSourceName] = useState(
    content.imageRecord?.sourceName ?? content.photo?.source ?? ''
  );
  const [photoCreator, setPhotoCreator] = useState(
    content.imageRecord?.creator ?? content.photo?.creator ?? 'Dokumentasi Pengguna Lokal'
  );
  const [photoLicense, setPhotoLicense] = useState(
    content.imageRecord?.license ?? content.photo?.license ?? 'CC0 1.0 Public Domain'
  );
  const [photoPageUrl, setPhotoPageUrl] = useState(
    content.imageRecord?.sourcePageUrl ?? content.photo?.sourcePageUrl ?? ''
  );

  const [changeSummary, setChangeSummary] = useState('');
  const [previewMode, setPreviewMode] = useState(false);
  const [showRevisionsPanel, setShowRevisionsPanel] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [draftRestoredNotice, setDraftRestoredNotice] = useState(false);
  const [isDirty, setIsDirty] = useState(false);

  // Link picker state
  const [newAnchorText, setNewAnchorText] = useState('');
  const [linkSearchQuery, setLinkSearchQuery] = useState('');
  const [selectedTargetId, setSelectedTargetId] = useState('');
  const [newExtLabel, setNewExtLabel] = useState('');
  const [newExtUrl, setNewExtUrl] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load localStorage autosaved draft on mount if newer
  useEffect(() => {
    try {
      const raw = localStorage.getItem(draftKey);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed?.articleId === catalogItem.id && typeof parsed.title === 'string') {
        setTitle(parsed.title);
        if (typeof parsed.categoryId === 'number') setCategoryId(parsed.categoryId);
        if (
          parsed.articleType === 'HOW_TO' ||
          parsed.articleType === 'WHAT_IF' ||
          parsed.articleType === 'WHAT_IS' ||
          parsed.articleType === 'WHO_IS'
        ) {
          setArticleType(parsed.articleType);
        }
        if (typeof parsed.includeSafetySection === 'boolean') {
          setIncludeSafetySection(parsed.includeSafetySection);
        }
        if (typeof parsed.includeIndonesiaTips === 'boolean') {
          setIncludeIndonesiaTips(parsed.includeIndonesiaTips);
        }
        if (typeof parsed.shortDescription === 'string') setShortDescription(parsed.shortDescription);
        if (typeof parsed.tagsText === 'string') setTagsText(parsed.tagsText);
        if (Array.isArray(parsed.basicExplanation)) setBasicExplanation(parsed.basicExplanation);
        if (Array.isArray(parsed.learningObjectives)) setLearningObjectives(parsed.learningObjectives);
        if (Array.isArray(parsed.toolsAndMaterials)) setToolsAndMaterials(parsed.toolsAndMaterials);
        if (Array.isArray(parsed.executionSteps)) setExecutionSteps(parsed.executionSteps);
        if (Array.isArray(parsed.mistakesToAvoid)) setMistakesToAvoid(parsed.mistakesToAvoid);
        if (typeof parsed.emergencyAction === 'string') setEmergencyAction(parsed.emergencyAction);
        if (Array.isArray(parsed.tables)) setTables(parsed.tables);
        if (Array.isArray(parsed.references)) setReferences(parsed.references);
        if (Array.isArray(parsed.customLinks)) setCustomLinks(parsed.customLinks);
        setDraftRestoredNotice(true);
        setIsDirty(true);
        onDirtyChange(true);
      }
    } catch {
      // ignore draft parse errors
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [catalogItem.id]);

  // Autosave draft periodically when dirty
  useEffect(() => {
    if (!autosaveDrafts || !isDirty) return;
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(
          draftKey,
          JSON.stringify({
            articleId: catalogItem.id,
            savedAt: new Date().toISOString(),
            title,
            categoryId,
            articleType,
            includeSafetySection,
            includeIndonesiaTips,
            shortDescription,
            tagsText,
            learningObjectives,
            toolsAndMaterials,
            basicExplanation,
            executionSteps,
            mistakesToAvoid,
            emergencyAction,
            tables,
            references,
            customLinks,
          })
        );
      } catch {
        // ignore quota errors
      }
    }, 600);
    return () => clearTimeout(timer);
  }, [
    autosaveDrafts,
    isDirty,
    draftKey,
    catalogItem.id,
    title,
    categoryId,
    articleType,
    includeSafetySection,
    includeIndonesiaTips,
    shortDescription,
    tagsText,
    learningObjectives,
    toolsAndMaterials,
    basicExplanation,
    executionSteps,
    mistakesToAvoid,
    emergencyAction,
    tables,
    references,
    customLinks,
  ]);

  const markDirty = () => {
    if (!isDirty) {
      setIsDirty(true);
      onDirtyChange(true);
    }
  };

  const combinedCatalog = useMemo(() => getCombinedCatalog(), []);
  const combinedCategories = useMemo(() => getCombinedCategories(), []);
  const parentLookup = useMemo(
    () => (parentArticleId.trim() ? getArticleByIdAny(parentArticleId.trim()) : undefined),
    [parentArticleId]
  );

  const linkTargetCandidates = useMemo(() => {
    const q = linkSearchQuery.trim().toLowerCase();
    if (!q) return combinedCatalog.slice(0, 10);
    return combinedCatalog
      .filter(
        (a) =>
          a.id !== catalogItem.id &&
          (a.id.includes(q) ||
            a.title.toLowerCase().includes(q) ||
            (a.wikiMeta?.latinName.toLowerCase().includes(q) ?? false))
      )
      .slice(0, 12);
  }, [linkSearchQuery, catalogItem.id, combinedCatalog]);

  const handleImageFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const pair = await compressFileToWebpWithThumbnail(file);
      const relevantFilename = buildRelevantImageFilename(
        catalogItem.id,
        title || catalogItem.title,
        catalogItem.wikiMeta?.latinName
      );
      const asset = buildStoredImageAsset({
        pair,
        filename: relevantFilename,
        articleId: catalogItem.id,
        sourceName: photoSourceName || 'Unggahan Lokal Pengguna',
        sourceUrl: photoPageUrl,
        license: photoLicense || 'CC0 1.0 Public Domain',
        creator: photoCreator || 'Dokumentasi Pengguna Lokal',
        imageType,
      });
      const { asset: saved, deduplicated } = await onSaveStoredImage(asset, catalogItem.id);
      setHasPhoto(true);
      setPhotoPath(saved.dataUrl);
      setPhotoThumbnail(saved.thumbnailDataUrl);
      setPhotoHash(saved.hash);
      setDownloadFallbackUrl(null);
      if (!photoSourceName) setPhotoSourceName('Unggahan Lokal Pengguna');
      markDirty();
      setStatusMessage(
        deduplicated
          ? `Gambar "${file.name}" identik (SHA-256 ${saved.hash.slice(0, 10)}...) dengan aset tersimpan — tautan deduplikasi dipakai tanpa menambah ukuran file.`
          : `Gambar "${file.name}" dikompres ke WebP (${(saved.byteSize / 1024).toFixed(1)} KB + thumbnail) & siap disimpan.`
      );
    } catch {
      setStatusMessage('Gagal memproses file gambar.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleDownloadImageFromUrl = async () => {
    const url = imageUrlInput.trim();
    if (!url) {
      setStatusMessage('Masukkan URL langsung file gambar (http:// atau https://).');
      return;
    }
    setIsDownloadingImage(true);
    setDownloadFallbackUrl(null);
    try {
      const res = await downloadAndCompressImageUrl(url, appMode);
      if (!res.ok) {
        setDownloadFallbackUrl(url);
        setStatusMessage(res.reason);
        return;
      }
      const hostname = (() => {
        try {
          return new URL(url).hostname;
        } catch {
          return 'Sumber Web';
        }
      })();
      const relevantFilename = buildRelevantImageFilename(
        catalogItem.id,
        title || catalogItem.title,
        catalogItem.wikiMeta?.latinName
      );
      const asset = buildStoredImageAsset({
        pair: res.result,
        filename: relevantFilename,
        articleId: catalogItem.id,
        sourceName: photoSourceName || hostname,
        sourceUrl: url,
        license: photoLicense || 'Perlu Verifikasi Lisensi',
        creator: photoCreator || '-',
        imageType,
      });
      const { asset: saved, deduplicated } = await onSaveStoredImage(asset, catalogItem.id);
      setHasPhoto(true);
      setPhotoPath(saved.dataUrl);
      setPhotoThumbnail(saved.thumbnailDataUrl);
      setPhotoHash(saved.hash);
      if (!photoSourceName) setPhotoSourceName(hostname);
      if (!photoPageUrl) setPhotoPageUrl(url);
      markDirty();
      setStatusMessage(
        deduplicated
          ? `Gambar dari URL cocok dengan hash SHA-256 yang sudah ada (${saved.hash.slice(0, 10)}...) — deduplikasi aktif!`
          : `Gambar berhasil diunduh & dikompres ke WebP offline (${(saved.byteSize / 1024).toFixed(1)} KB).`
      );
    } finally {
      setIsDownloadingImage(false);
    }
  };

  const handleClearPhoto = () => {
    setHasPhoto(false);
    setPhotoPath('');
    setPhotoThumbnail('');
    setPhotoHash('');
    markDirty();
    setStatusMessage('Foto dihapus. Status gambar akan dicatat sebagai IMAGE_MISSING.');
  };

  const handleAddCustomLink = () => {
    const anchor = newAnchorText.trim();
    const target = getArticleByIdAny(selectedTargetId);
    if (!anchor || !target) {
      setStatusMessage('Isi kata jangkar dan pilih artikel tujuan yang valid.');
      return;
    }
    setCustomLinks((prev) => [...prev, { anchorText: anchor, targetArticleId: target.id }]);
    setNewAnchorText('');
    setSelectedTargetId('');
    setLinkSearchQuery('');
    markDirty();
  };

  const handleAddExternalLink = () => {
    const label = newExtLabel.trim();
    const url = newExtUrl.trim();
    if (!label || !/^https?:\/\//i.test(url)) {
      setStatusMessage('Isi label dan URL eksternal yang sah (diawali http:// atau https://).');
      return;
    }
    setExternalLinks((prev) => [...prev, { label, url }]);
    setNewExtLabel('');
    setNewExtUrl('');
    markDirty();
  };

  const buildUpdatedArticleObject = (): ArticleSectionContent => {
    const selectedCat = getCategoryByIdAny(categoryId) ?? CATEGORIES[0];
    const cleanTags = tagsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const originLabel = imageType === 'AI_GENERATED' ? 'Generate AI' : 'Gambar Asli';
    const nextPhoto =
      hasPhoto && photoPath
        ? {
            imagePath: photoPath,
            origin: originLabel as 'Gambar Asli' | 'Generate AI',
            source: photoSourceName || 'Sumber Dokumentasi Lokal',
            license: photoLicense || 'CC0 1.0 Public Domain',
            caption: photoCaption || title,
            imageType,
            creator: photoCreator || '-',
            sourcePageUrl: photoPageUrl,
            verificationStatus: 'NEEDS_CORRECTION' as const,
            imageHash: photoHash || undefined,
            thumbnailDataUrl: photoThumbnail || undefined,
          }
        : undefined;

    const relevantFilename = buildRelevantImageFilename(
      catalogItem.id,
      title || catalogItem.title,
      catalogItem.wikiMeta?.latinName
    );
    const nextImageRecord: ImageMetadataRecord = nextPhoto
      ? {
          imageId: content.imageRecord?.imageId ?? `img-${catalogItem.id}-manual`,
          articleId: catalogItem.id,
          filename: photoPath.startsWith('data:')
            ? relevantFilename
            : photoPath.split('/').pop() ?? '',
          objectDepicted: objectDepicted || title,
          caption: photoCaption || title,
          sourceName: photoSourceName || 'Sumber Dokumentasi Lokal',
          sourcePageUrl: photoPageUrl,
          sourceFileUrl: photoPath.startsWith('data:') ? 'embedded-webp' : photoPath,
          creator: photoCreator || '-',
          license: photoLicense || 'CC0 1.0 Public Domain',
          accessedAt: new Date().toISOString().slice(0, 10),
          imageType,
          verificationStatus: 'NEEDS_CORRECTION',
          usageNote: 'Diedit secara manual melalui Editor Artikel OSI.',
        }
      : {
          imageId: `img-${catalogItem.id}-missing`,
          articleId: catalogItem.id,
          filename: content.svgPlatePath?.split('/').pop() ?? '',
          objectDepicted: objectDepicted || title,
          caption: 'Foto objek spesifik belum tersedia (IMAGE_MISSING)',
          sourceName: 'Belum Ada Foto Terverifikasi',
          sourcePageUrl: '',
          sourceFileUrl: '',
          creator: '-',
          license: '-',
          accessedAt: new Date().toISOString().slice(0, 10),
          imageType: content.svgPlatePath ? 'DIAGRAM' : 'UNKNOWN',
          verificationStatus: 'IMAGE_MISSING',
          usageNote: 'Foto dilepas atau belum tersedia; menunggu unggahan foto valid.',
        };

    const nextVersion = (content.version ?? 1) + 1;
    const isProc = articleType === 'HOW_TO' || articleType === 'WHAT_IF';
    const effSafety = isProc ? includeSafetySection : includeSafetySection;
    const effIndo = isProc ? includeIndonesiaTips : includeIndonesiaTips;
    const baseUpdated: ArticleSectionContent = {
      ...content,
      title: title.trim() || content.title,
      categoryId: selectedCat.id,
      categoryName: selectedCat.name,
      categorySlug: selectedCat.slug,
      articleType,
      includeSafetySection: effSafety,
      includeIndonesiaTips: effIndo,
      visibleSectionIds: undefined,
      articleKind: articleKind || undefined,
      parentArticleId: parentArticleId.trim() || undefined,
      dataYear: dataYear.trim() || undefined,
      shortDescription: shortDescription.trim() || content.shortDescription,
      tags: cleanTags,
      learningObjectives: learningObjectives.filter((x) => x.trim().length > 0),
      toolsAndMaterials: toolsAndMaterials.filter((x) => x.trim().length > 0),
      basicExplanation: basicExplanation.filter((x) => x.trim().length > 0),
      executionSteps: executionSteps.map((s, idx) => ({
        stepNumber: idx + 1,
        heading: s.heading.trim() || `Langkah ${idx + 1}`,
        detail: s.detail.trim(),
      })),
      mistakesToAvoid: mistakesToAvoid.filter((x) => x.trim().length > 0),
      risksAndSafety: {
        level: riskLevel,
        warnings: content.risksAndSafety.warnings,
        emergencyAction: emergencyAction.trim() || content.risksAndSafety.emergencyAction,
      },
      tables,
      references: references.filter((r) => r.title.trim().length > 0 || r.organization.trim().length > 0),
      customLinks,
      externalLinks,
      photo: nextPhoto,
      imageRecord: nextImageRecord,
      version: nextVersion,
      updatedAt: new Date().toISOString(),
      editSource: 'MANUAL_EDIT',
      generationMode: 'manual-edit',
      verificationStatus: nextPhoto ? 'NEEDS_CORRECTION' : 'IMAGE_MISSING',
    };

    return rebuildArticleHtml(baseUpdated, catalogItem);
  };

  const handleSave = async () => {
    if (!title.trim()) {
      setStatusMessage('Judul artikel tidak boleh kosong.');
      return;
    }
    setIsSaving(true);
    try {
      const updated = buildUpdatedArticleObject();
      await onSaveRevision(
        updated,
        changeSummary.trim() || 'Pembaruan konten/visual manual melalui Editor Artikel',
        !hasPhoto && content.photo ? 'IMAGE_FIX' : 'MANUAL_EDIT'
      );
      try {
        localStorage.removeItem(draftKey);
      } catch {
        // ignore
      }
      setIsDirty(false);
      onDirtyChange(false);
      setDraftRestoredNotice(false);
      setStatusMessage(`Revisi baru v${updated.version} berhasil disimpan.`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDiscardDraft = () => {
    try {
      localStorage.removeItem(draftKey);
    } catch {
      // ignore
    }
    setIsDirty(false);
    onDirtyChange(false);
    onCancel();
  };

  const previewArticle = useMemo(() => {
    if (!previewMode) return null;
    return buildUpdatedArticleObject();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [previewMode]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Top Sticky Editor Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-200 dark:border-stone-800">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900 text-stone-800 dark:text-stone-200 hover:bg-stone-200 dark:hover:bg-stone-800"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Artikel
          </button>
          <div>
            <div className="text-xs font-mono text-stone-500 dark:text-stone-400">
              Editor Artikel #{catalogItem.id} · v{content.version ?? 1} &rarr; v{(content.version ?? 1) + 1}
              {isDirty && (
                <span className="ml-2 text-amber-700 dark:text-amber-400 font-semibold">
                  (Draf Belum Disimpan)
                </span>
              )}
            </div>
            <h1 className="text-lg font-serif font-semibold text-stone-900 dark:text-stone-50 truncate max-w-md">
              {title}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowRevisionsPanel((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-900"
          >
            <History className="w-4 h-4" />
            Riwayat Revisi ({revisions.length})
          </button>

          <button
            type="button"
            onClick={() => setPreviewMode((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-900"
          >
            <Eye className="w-4 h-4" />
            {previewMode ? 'Kembali Edit' : 'Pratinjau'}
          </button>

          <button
            type="button"
            disabled={isSaving}
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-emerald-900 dark:bg-emerald-600 text-white hover:bg-emerald-800 dark:hover:bg-emerald-500 disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {isSaving ? 'Menyimpan...' : 'Simpan sebagai Revisi Baru'}
          </button>
        </div>
      </div>

      {draftRestoredNotice && (
        <div className="p-3.5 rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-xs sm:text-sm text-amber-950 dark:text-amber-200 flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            Draf tersimpan otomatis dari sesi sebelumnya telah dipulihkan.
          </span>
          <button
            type="button"
            onClick={handleDiscardDraft}
            className="underline font-medium hover:text-rose-700 dark:hover:text-rose-300"
          >
            Buang Draf &amp; Batal
          </button>
        </div>
      )}

      {statusMessage && (
        <div className="p-3.5 rounded-lg border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/30 text-xs sm:text-sm text-emerald-950 dark:text-emerald-200 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Revisions Drawer */}
      {showRevisionsPanel && (
        <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900/70 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              Riwayat Revisi Artikel #{catalogItem.id}
            </h2>
            <button
              type="button"
              onClick={() => setShowRevisionsPanel(false)}
              className="text-xs text-stone-500 hover:text-stone-900 dark:hover:text-stone-100"
            >
              Tutup
            </button>
          </div>
          {revisions.length === 0 ? (
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Belum ada revisi manual yang tercatat. Saat Anda menyimpan perubahan, snapshot versi lama &amp; baru akan disimpan di sini.
            </p>
          ) : (
            <div className="space-y-2 max-h-72 overflow-y-auto">
              {revisions.map((rev) => (
                <div
                  key={rev.revisionId}
                  className="p-3 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 flex flex-wrap items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <div className="font-mono font-semibold text-stone-900 dark:text-stone-100">
                      v{rev.oldVersion} &rarr; v{rev.newVersion} · {rev.changeType} ({rev.source})
                    </div>
                    <div className="text-stone-600 dark:text-stone-400 mt-0.5">
                      {rev.changeSummary} · {new Date(rev.timestamp).toLocaleString('id-ID')}
                    </div>
                  </div>
                  {rev.snapshot && (
                    <button
                      type="button"
                      onClick={() => onRestoreRevision(rev)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-emerald-700 text-emerald-800 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 font-medium"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Pulihkan Versi v{rev.newVersion}
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {previewMode && previewArticle ? (
        <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-6 sm:p-8 space-y-6">
          <div className="text-xs font-mono uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
            Pratinjau Revisi v{previewArticle.version} · Status: {previewArticle.verificationStatus}
          </div>
          <h2 className="text-3xl font-serif font-semibold text-stone-900 dark:text-stone-50">
            {previewArticle.title}
          </h2>
          <p className="text-stone-700 dark:text-stone-300 leading-relaxed">
            {previewArticle.shortDescription}
          </p>
          {previewArticle.photo ? (
            <figure className="max-w-lg">
              <img
                src={previewArticle.photo.imagePath}
                alt={previewArticle.title}
                loading="lazy"
                decoding="async"
                className="rounded-xl border border-stone-200 dark:border-stone-800 w-full max-h-72 object-cover"
              />
              <figcaption className="text-xs text-stone-500 mt-1.5">
                [{previewArticle.photo.imageType}] {previewArticle.photo.caption} · {previewArticle.photo.source} ({previewArticle.photo.license})
              </figcaption>
            </figure>
          ) : (
            <div className="p-4 rounded-lg border border-dashed border-amber-400 dark:border-amber-700 text-xs text-amber-800 dark:text-amber-300">
              Status Gambar: IMAGE_MISSING — Foto objek spesifik belum terpasang.
            </div>
          )}
          <div className="space-y-3">
            <h3 className="text-lg font-serif font-semibold">Penjelasan Dasar</h3>
            {previewArticle.basicExplanation.map((p, i) => (
              <p key={i} className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                {p}
              </p>
            ))}
          </div>
          {(previewArticle.tables ?? []).map((tbl, idx) => (
            <div key={idx} className="overflow-x-auto">
              <h4 className="text-sm font-semibold mb-2">{tbl.title}</h4>
              <table className="w-full text-xs border border-stone-200 dark:border-stone-800">
                <thead>
                  <tr className="bg-stone-100 dark:bg-stone-900">
                    {tbl.headers.map((h, hi) => (
                      <th key={hi} className="p-2 text-left border-b border-stone-200 dark:border-stone-800">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tbl.rows.map((r, ri) => (
                    <tr key={ri} className="border-t border-stone-200 dark:border-stone-800">
                      {r.map((c, ci) => (
                        <td key={ci} className="p-2">
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Left Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Core Metadata */}
            <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-5 space-y-4">
              <h2 className="text-base font-serif font-semibold text-stone-900 dark:text-stone-100">
                Identitas &amp; Ringkasan Artikel
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1">
                    Judul Artikel
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      markDirty();
                    }}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1">
                      Kategori ({combinedCategories.length} Kategori)
                    </label>
                    <select
                      value={categoryId}
                      onChange={(e) => {
                        setCategoryId(Number(e.target.value));
                        markDirty();
                      }}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100"
                    >
                      {combinedCategories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.id}. {c.name} ({c.group})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1">
                      Tingkat Risiko
                    </label>
                    <select
                      value={riskLevel}
                      onChange={(e) => {
                        setRiskLevel(e.target.value as RiskLevel);
                        markDirty();
                      }}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100"
                    >
                      <option value="Rendah">Rendah</option>
                      <option value="Sedang">Sedang</option>
                      <option value="Tinggi">Tinggi</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1">
                      Jenis Hierarki Artikel
                    </label>
                    <select
                      value={articleKind}
                      onChange={(e) => {
                        setArticleKind(
                          e.target.value as NonNullable<ArticleSectionContent['articleKind']> | ''
                        );
                        markDirty();
                      }}
                      className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100"
                    >
                      <option value="">Standar Ensiklopedia</option>
                      <option value="general">Artikel Umum (Induk)</option>
                      <option value="specific">Artikel Khusus (Turunan)</option>
                      <option value="list">Daftar / Direktori</option>
                      <option value="history">Sejarah / Kronologi</option>
                      <option value="location">Lokasi / Geografi</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1">
                      ID Artikel Induk (opsional)
                    </label>
                    <input
                      type="text"
                      placeholder="mis. 0001"
                      value={parentArticleId}
                      onChange={(e) => {
                        setParentArticleId(e.target.value);
                        markDirty();
                      }}
                      className="w-full px-3 py-2 text-xs sm:text-sm font-mono rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100"
                    />
                    {parentLookup && (
                      <p className="text-[11px] text-emerald-700 dark:text-emerald-400 truncate mt-0.5">
                        Induk: {parentLookup.title}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1">
                      Tahun Data / Periode
                    </label>
                    <input
                      type="text"
                      placeholder="mis. 2026"
                      value={dataYear}
                      onChange={(e) => {
                        setDataYear(e.target.value);
                        markDirty();
                      }}
                      className="w-full px-3 py-2 text-xs sm:text-sm font-mono rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1">
                      Klasifikasi Pengetahuan Artikel
                    </label>
                    <select
                      value={articleType}
                      onChange={(e) => {
                        const nextType = e.target.value as KnowledgeArticleType;
                        setArticleType(nextType);
                        if (nextType === 'HOW_TO' || nextType === 'WHAT_IF') {
                          setIncludeSafetySection(true);
                          setIncludeIndonesiaTips(true);
                        }
                        markDirty();
                      }}
                      className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100"
                    >
                      <option value="HOW_TO">HOW TO (Panduan Bertahap)</option>
                      <option value="WHAT_IF">WHAT IF (Penanganan Situasi / Darurat)</option>
                      <option value="WHAT_IS">WHAT IS (Ensiklopedia Objek / Konsep / Wilayah / Spesies)</option>
                      <option value="WHO_IS">WHO IS (Profil Tokoh / Ilmuwan / Pemimpin)</option>
                    </select>
                  </div>

                  <div className="flex flex-col justify-center gap-1.5 text-xs pt-2 sm:pt-4">
                    <label className="inline-flex items-center gap-2 cursor-pointer text-stone-700 dark:text-stone-300">
                      <input
                        type="checkbox"
                        checked={includeSafetySection}
                        onChange={(e) => {
                          setIncludeSafetySection(e.target.checked);
                          markDirty();
                        }}
                        className="rounded border-stone-300 text-emerald-800"
                      />
                      <span>Tampilkan Bagian 8 (Risiko &amp; Keselamatan)</span>
                    </label>
                    <label className="inline-flex items-center gap-2 cursor-pointer text-stone-700 dark:text-stone-300">
                      <input
                        type="checkbox"
                        checked={includeIndonesiaTips}
                        onChange={(e) => {
                          setIncludeIndonesiaTips(e.target.checked);
                          markDirty();
                        }}
                        className="rounded border-stone-300 text-emerald-800"
                      />
                      <span>Tampilkan Bagian 9 (Tips Kondisi Indonesia)</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1">
                    Ringkasan Pembuka
                  </label>
                  <textarea
                    rows={3}
                    value={shortDescription}
                    onChange={(e) => {
                      setShortDescription(e.target.value);
                      markDirty();
                    }}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1">
                    Tag / Kata Kunci (pisahkan dengan koma)
                  </label>
                  <input
                    type="text"
                    value={tagsText}
                    onChange={(e) => {
                      setTagsText(e.target.value);
                      markDirty();
                    }}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100"
                  />
                </div>
              </div>
            </section>

            {/* Paragraphs Editor */}
            <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-serif font-semibold text-stone-900 dark:text-stone-100">
                  Paragraf Penjelasan Dasar
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setBasicExplanation((prev) => [...prev, '']);
                    markDirty();
                  }}
                  className="inline-flex items-center gap-1 text-xs font-medium text-emerald-800 dark:text-emerald-400 hover:underline"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Tambah Paragraf
                </button>
              </div>
              <div className="space-y-3">
                {basicExplanation.map((para, idx) => (
                  <div key={idx} className="flex gap-2 items-start">
                    <textarea
                      rows={3}
                      value={para}
                      onChange={(e) => {
                        const next = [...basicExplanation];
                        next[idx] = e.target.value;
                        setBasicExplanation(next);
                        markDirty();
                      }}
                      className="flex-1 px-3 py-2 text-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100"
                    />
                    {basicExplanation.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          setBasicExplanation(basicExplanation.filter((_, i) => i !== idx));
                          markDirty();
                        }}
                        aria-label="Hapus paragraf"
                        className="p-2 text-stone-400 hover:text-rose-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Execution Steps Editor */}
            <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-serif font-semibold text-stone-900 dark:text-stone-100">
                  Subbab &amp; Langkah Pelaksanaan
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setExecutionSteps((prev) => [
                      ...prev,
                      { stepNumber: prev.length + 1, heading: 'Langkah Baru', detail: '' },
                    ]);
                    markDirty();
                  }}
                  className="inline-flex items-center gap-1 text-xs font-medium text-emerald-800 dark:text-emerald-400 hover:underline"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Tambah Langkah
                </button>
              </div>
              {(articleType === 'WHAT_IS' || articleType === 'WHO_IS') && (
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  Pada format ensiklopedia {articleType.replace('_', ' ')}, Bagian 2 &amp; Bagian 4–6 otomatis disembunyikan agar fokus pada tujuan, penjelasan mendalam, kesalahan umum, dan referensi.
                </p>
              )}
              <div className="space-y-3">
                {executionSteps.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-900/50 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={step.heading}
                        onChange={(e) => {
                          const next = [...executionSteps];
                          next[idx] = { ...next[idx], heading: e.target.value };
                          setExecutionSteps(next);
                          markDirty();
                        }}
                        className="flex-1 px-2.5 py-1.5 text-sm font-medium rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950"
                      />
                      {executionSteps.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            setExecutionSteps(executionSteps.filter((_, i) => i !== idx));
                            markDirty();
                          }}
                          className="p-1.5 text-stone-400 hover:text-rose-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <textarea
                      rows={2}
                      value={step.detail}
                      onChange={(e) => {
                        const next = [...executionSteps];
                        next[idx] = { ...next[idx], detail: e.target.value };
                        setExecutionSteps(next);
                        markDirty();
                      }}
                      className="w-full px-2.5 py-1.5 text-sm rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Tables Editor */}
            <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-serif font-semibold text-stone-900 dark:text-stone-100">
                  Tabel Data Artikel ({tables.length})
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setTables((prev) => [
                      ...prev,
                      {
                        title: 'Tabel Referensi Tambahan',
                        headers: ['Parameter', 'Keterangan'],
                        rows: [['Item 1', 'Nilai 1']],
                      },
                    ]);
                    markDirty();
                  }}
                  className="inline-flex items-center gap-1 text-xs font-medium text-emerald-800 dark:text-emerald-400 hover:underline"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Tambah Tabel
                </button>
              </div>
              {tables.map((tbl, tIdx) => (
                <div
                  key={tIdx}
                  className="p-3.5 rounded-lg border border-stone-200 dark:border-stone-800 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={tbl.title}
                      onChange={(e) => {
                        const next = [...tables];
                        next[tIdx] = { ...tbl, title: e.target.value };
                        setTables(next);
                        markDirty();
                      }}
                      className="flex-1 px-2.5 py-1.5 text-sm font-medium rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setTables(tables.filter((_, i) => i !== tIdx));
                        markDirty();
                      }}
                      className="p-1.5 text-stone-400 hover:text-rose-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="space-y-1.5">
                    {tbl.rows.map((row, rIdx) => (
                      <div key={rIdx} className="grid grid-cols-12 gap-2 items-center">
                        <input
                          type="text"
                          value={row[0] ?? ''}
                          onChange={(e) => {
                            const next = [...tables];
                            const nextRows = [...tbl.rows];
                            nextRows[rIdx] = [e.target.value, row[1] ?? ''];
                            next[tIdx] = { ...tbl, rows: nextRows };
                            setTables(next);
                            markDirty();
                          }}
                          className="col-span-5 px-2 py-1 text-xs rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                        />
                        <input
                          type="text"
                          value={row[1] ?? ''}
                          onChange={(e) => {
                            const next = [...tables];
                            const nextRows = [...tbl.rows];
                            nextRows[rIdx] = [row[0] ?? '', e.target.value];
                            next[tIdx] = { ...tbl, rows: nextRows };
                            setTables(next);
                            markDirty();
                          }}
                          className="col-span-6 px-2 py-1 text-xs rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const next = [...tables];
                            next[tIdx] = {
                              ...tbl,
                              rows: tbl.rows.filter((_, i) => i !== rIdx),
                            };
                            setTables(next);
                            markDirty();
                          }}
                          className="col-span-1 p-1 text-stone-400 hover:text-rose-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const next = [...tables];
                      next[tIdx] = { ...tbl, rows: [...tbl.rows, ['Parameter Baru', '-']] };
                      setTables(next);
                      markDirty();
                    }}
                    className="text-xs text-emerald-800 dark:text-emerald-400 hover:underline"
                  >
                    + Tambah Baris
                  </button>
                </div>
              ))}
            </section>

            {/* Safety & References Editor */}
            <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-5 space-y-4">
              <h2 className="text-base font-serif font-semibold text-stone-900 dark:text-stone-100">
                Tindakan Darurat &amp; Referensi ({references.length})
              </h2>
              <div>
                <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1">
                  Tindakan Darurat
                </label>
                <textarea
                  rows={2}
                  value={emergencyAction}
                  onChange={(e) => {
                    setEmergencyAction(e.target.value);
                    markDirty();
                  }}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                />
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-stone-600 dark:text-stone-400">
                    Daftar Sumber Referensi
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setReferences((prev) => [
                        ...prev,
                        {
                          title: 'Sumber Referensi Baru',
                          organization: 'Lembaga / Penulis',
                          licenseOrAccess: 'Akses Terbuka',
                          note: '',
                          accessedAt: new Date().toISOString().slice(0, 10),
                        },
                      ]);
                      markDirty();
                    }}
                    className="inline-flex items-center gap-1 text-xs font-medium text-emerald-800 dark:text-emerald-400 hover:underline"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Tambah Referensi
                  </button>
                </div>
                {references.map((ref, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg border border-stone-200 dark:border-stone-800 space-y-2 text-xs"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Organisasi / Penerbit"
                        value={ref.organization}
                        onChange={(e) => {
                          const next = [...references];
                          next[idx] = { ...ref, organization: e.target.value };
                          setReferences(next);
                          markDirty();
                        }}
                        className="px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                      />
                      <input
                        type="text"
                        placeholder="Judul Dokumen / Pedoman"
                        value={ref.title}
                        onChange={(e) => {
                          const next = [...references];
                          next[idx] = { ...ref, title: e.target.value };
                          setReferences(next);
                          markDirty();
                        }}
                        className="px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Lisensi / Akses"
                        value={ref.licenseOrAccess}
                        onChange={(e) => {
                          const next = [...references];
                          next[idx] = { ...ref, licenseOrAccess: e.target.value };
                          setReferences(next);
                          markDirty();
                        }}
                        className="px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                      />
                      <input
                        type="text"
                        placeholder="URL / Catatan Arsip"
                        value={ref.url ?? ref.note}
                        onChange={(e) => {
                          const next = [...references];
                          next[idx] = { ...ref, note: e.target.value };
                          setReferences(next);
                          markDirty();
                        }}
                        className="px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Visual Verification, Custom Hyperlinks, & Revision Commit */}
          <div className="lg:col-span-4 space-y-6">
            {/* Image & Metadata Verification Panel */}
            <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-5 space-y-4">
              <h2 className="text-base font-serif font-semibold text-stone-900 dark:text-stone-100">
                Gambar &amp; Metadata Visual
              </h2>

              {hasPhoto && photoPath ? (
                <div className="space-y-2">
                  <img
                    src={photoPath}
                    alt={objectDepicted}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-44 object-cover rounded-lg border border-stone-200 dark:border-stone-800"
                  />
                  <button
                    type="button"
                    onClick={handleClearPhoto}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                  >
                    <ImageOff className="w-3.5 h-3.5" />
                    Lepas Gambar (Set IMAGE_MISSING)
                  </button>
                </div>
              ) : (
                <div className="p-4 rounded-lg border border-dashed border-amber-400 dark:border-amber-700 bg-amber-50/40 dark:bg-amber-950/20 text-xs text-amber-900 dark:text-amber-300 space-y-2">
                  <div className="font-semibold">Status Visual: IMAGE_MISSING</div>
                  <p>
                    Tidak ada foto objek spesifik yang terpasang. Unggah foto lokal terverifikasi (terkompresi otomatis ke WebP) jika tersedia.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onOpenBrowserUrl(
                      buildGoogleImagesSearchUrl(
                        catalogItem.wikiMeta
                          ? `${catalogItem.wikiMeta.commonName} ${catalogItem.wikiMeta.latinName}`
                          : title
                      )
                    )
                  }
                  className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-medium rounded-lg bg-emerald-900 dark:bg-emerald-600 text-white hover:bg-emerald-800"
                >
                  <Search className="w-3.5 h-3.5" />
                  Cari di Google
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenBrowserUrl(
                      buildWikimediaCommonsSearchUrl(
                        catalogItem.wikiMeta
                          ? `${catalogItem.wikiMeta.commonName} ${catalogItem.wikiMeta.latinName}`
                          : title
                      )
                    )
                  }
                  className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-900"
                >
                  <Globe className="w-3.5 h-3.5" />
                  Wikimedia
                </button>
              </div>

              <div className="p-3 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-900/50 space-y-2 text-xs">
                <label className="block font-medium text-stone-700 dark:text-stone-300">
                  Unduh &amp; Kompres WebP dari URL Gambar Langsung
                </label>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={imageUrlInput}
                    onChange={(e) => setImageUrlInput(e.target.value)}
                    placeholder="https://upload.wikimedia.org/.../foto.jpg"
                    className="flex-1 min-w-0 px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 font-mono"
                  />
                  <button
                    type="button"
                    disabled={isDownloadingImage}
                    onClick={() => void handleDownloadImageFromUrl()}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 font-medium shrink-0 disabled:opacity-50"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {isDownloadingImage ? '...' : 'Unduh'}
                  </button>
                </div>
                {appMode === 'offline' && (
                  <p className="text-[11px] text-amber-700 dark:text-amber-400">
                    Mode OFFLINE aktif. Aktifkan Mode ONLINE di bar tab atas untuk mengunduh URL gambar.
                  </p>
                )}
                {downloadFallbackUrl && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <a
                      href={downloadFallbackUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] text-emerald-800 dark:text-emerald-400 underline"
                    >
                      <ExternalLink className="w-3 h-3" />
                      Buka Halaman Sumber (Simpan Manual lalu Unggah)
                    </a>
                  </div>
                )}
              </div>

              {storedImages.length > 0 && (
                <div className="text-xs space-y-1">
                  <label className="block text-stone-500 dark:text-stone-400">
                    Pilih dari Galeri Gambar Deduplikasi ({storedImages.length} aset)
                  </label>
                  <select
                    value={photoHash}
                    onChange={(e) => {
                      const picked = storedImages.find((img) => img.hash === e.target.value);
                      if (!picked) return;
                      setHasPhoto(true);
                      setPhotoPath(picked.dataUrl);
                      setPhotoThumbnail(picked.thumbnailDataUrl);
                      setPhotoHash(picked.hash);
                      setPhotoSourceName(picked.sourceName);
                      setPhotoCreator(picked.creator);
                      setPhotoLicense(picked.license);
                      setPhotoPageUrl(picked.sourceUrl);
                      setImageType(picked.imageType);
                      markDirty();
                      setStatusMessage(
                        `Menggunakan ulang aset terdeduplikasi (${picked.filename}) tanpa menambah ukuran storage.`
                      );
                    }}
                    className="w-full px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                  >
                    <option value="">-- Gunakan aset lokal tersimpan --</option>
                    {storedImages.map((img) => (
                      <option key={img.hash} value={img.hash}>
                        {img.filename} ({(img.byteSize / 1024).toFixed(0)} KB · {img.linkedArticleIds.length} artikel)
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-900"
              >
                <Upload className="w-3.5 h-3.5" />
                Unggah Foto Lokal (Otomatis WebP + SHA-256)
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageFileUpload}
                className="hidden"
              />

              <div className="space-y-2.5 text-xs">
                <div>
                  <label className="block text-stone-500 dark:text-stone-400 mb-1">
                    Tipe Gambar
                  </label>
                  <select
                    value={imageType}
                    onChange={(e) => {
                      setImageType(e.target.value as DetailedImageType);
                      markDirty();
                    }}
                    className="w-full px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                  >
                    {IMAGE_TYPES.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-stone-500 dark:text-stone-400 mb-1">
                    Objek Tergambar
                  </label>
                  <input
                    type="text"
                    value={objectDepicted}
                    onChange={(e) => {
                      setObjectDepicted(e.target.value);
                      markDirty();
                    }}
                    className="w-full px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                  />
                </div>

                <div>
                  <label className="block text-stone-500 dark:text-stone-400 mb-1">
                    Caption Gambar
                  </label>
                  <input
                    type="text"
                    value={photoCaption}
                    onChange={(e) => {
                      setPhotoCaption(e.target.value);
                      markDirty();
                    }}
                    className="w-full px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                  />
                </div>

                <div>
                  <label className="block text-stone-500 dark:text-stone-400 mb-1">
                    Sumber / Koleksi
                  </label>
                  <input
                    type="text"
                    value={photoSourceName}
                    onChange={(e) => {
                      setPhotoSourceName(e.target.value);
                      markDirty();
                    }}
                    className="w-full px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-stone-500 dark:text-stone-400 mb-1">
                      Pembuat
                    </label>
                    <input
                      type="text"
                      value={photoCreator}
                      onChange={(e) => {
                        setPhotoCreator(e.target.value);
                        markDirty();
                      }}
                      className="w-full px-2 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-500 dark:text-stone-400 mb-1">
                      Lisensi
                    </label>
                    <input
                      type="text"
                      value={photoLicense}
                      onChange={(e) => {
                        setPhotoLicense(e.target.value);
                        markDirty();
                      }}
                      className="w-full px-2 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-stone-500 dark:text-stone-400 mb-1">
                    URL Sumber / Berkas Asli (opsional)
                  </label>
                  <input
                    type="text"
                    value={photoPageUrl}
                    onChange={(e) => {
                      setPhotoPageUrl(e.target.value);
                      markDirty();
                    }}
                    className="w-full px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                  />
                </div>
              </div>
            </section>

            {/* Custom Verified Internal Hyperlinks */}
            <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-5 space-y-3">
              <h2 className="text-base font-serif font-semibold text-stone-900 dark:text-stone-100 flex items-center gap-2">
                <Link2 className="w-4 h-4 text-emerald-800 dark:text-emerald-400" />
                Tautan Internal Kustom ({customLinks.length})
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Hubungkan frasa pada teks artikel ini ke artikel terverifikasi lain (mencegah tautan rusak).
              </p>

              <div className="space-y-2 text-xs">
                <input
                  type="text"
                  placeholder="Frasa jangkar dalam teks (mis. oralit)"
                  value={newAnchorText}
                  onChange={(e) => setNewAnchorText(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                />
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-2" />
                  <input
                    type="text"
                    placeholder="Cari artikel tujuan (ID / judul)..."
                    value={linkSearchQuery}
                    onChange={(e) => setLinkSearchQuery(e.target.value)}
                    className="w-full pl-8 pr-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                  />
                </div>
                <select
                  value={selectedTargetId}
                  onChange={(e) => setSelectedTargetId(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                >
                  <option value="">-- Pilih artikel tujuan --</option>
                  {linkTargetCandidates.map((cand) => (
                    <option key={cand.id} value={cand.id}>
                      #{cand.id} {cand.title}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleAddCustomLink}
                  className="w-full py-1.5 rounded-lg bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 font-medium"
                >
                  + Tambahkan Tautan Terverifikasi
                </button>
              </div>

              {customLinks.length > 0 && (
                <ul className="divide-y divide-stone-100 dark:divide-stone-900 text-xs pt-2">
                  {customLinks.map((cl, idx) => {
                    const t = getArticleByIdAny(cl.targetArticleId);
                    return (
                      <li key={idx} className="py-1.5 flex items-center justify-between gap-2">
                        <span className="truncate">
                          &ldquo;{cl.anchorText}&rdquo; &rarr; #{cl.targetArticleId} {t?.title ?? '(Target hilang)'}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setCustomLinks(customLinks.filter((_, i) => i !== idx));
                            markDirty();
                          }}
                          className="text-stone-400 hover:text-rose-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}

              <div className="pt-3 border-t border-stone-200 dark:border-stone-800 space-y-2 text-xs">
                <div className="font-semibold text-stone-800 dark:text-stone-200 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-emerald-800 dark:text-emerald-400" />
                  Tautan Referensi Eksternal ({externalLinks.length})
                </div>
                <input
                  type="text"
                  placeholder="Label tautan (mis. Wikipedia / BMKG)"
                  value={newExtLabel}
                  onChange={(e) => setNewExtLabel(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                />
                <input
                  type="text"
                  placeholder="https://..."
                  value={newExtUrl}
                  onChange={(e) => setNewExtUrl(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 font-mono"
                />
                <button
                  type="button"
                  onClick={handleAddExternalLink}
                  className="w-full py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-900 font-medium"
                >
                  + Tambahkan Tautan Eksternal
                </button>
                {externalLinks.length > 0 && (
                  <ul className="divide-y divide-stone-100 dark:divide-stone-900 pt-1">
                    {externalLinks.map((el, idx) => (
                      <li key={idx} className="py-1 flex items-center justify-between gap-2">
                        <span className="truncate">{el.label}</span>
                        <button
                          type="button"
                          onClick={() => {
                            setExternalLinks(externalLinks.filter((_, i) => i !== idx));
                            markDirty();
                          }}
                          className="text-stone-400 hover:text-rose-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>

            {/* Revision Commit Summary */}
            <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-5 space-y-3">
              <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                Catatan Perubahan Revisi
              </h2>
              <textarea
                rows={2}
                placeholder="Ringkas perbaikan yang dilakukan (mis. perbaiki gambar, tambah referensi resmi, tambah tabel)..."
                value={changeSummary}
                onChange={(e) => setChangeSummary(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
              />
              <button
                type="button"
                disabled={isSaving}
                onClick={handleSave}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-emerald-900 dark:bg-emerald-600 text-white hover:bg-emerald-800"
              >
                <Save className="w-4 h-4" />
                Simpan sebagai Revisi Baru (v{(content.version ?? 1) + 1})
              </button>
            </section>
          </div>
        </div>
      )}
    </div>
  );
};

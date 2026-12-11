import React, { useDeferredValue, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Archive,
  CheckCircle2,
  Database,
  Download,
  Edit3,
  Eye,
  FilePlus2,
  FlaskConical,
  FolderTree,
  HardDrive,
  Pause,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { CATEGORY_STATS } from '../data/catalog';
import {
  ALL_NORMALIZED_DOMAINS,
  CANONICAL_NORMALIZED_TAXONOMY,
  CATEGORY_OVERLAPS,
  findSimilarCategory,
} from '../data/categoryNormalizer';
import { validateArticleContent } from '../services/articleEngine';
import {
  buildAuditQueueItems,
  computeProjectAuditSummary,
  getCatalogDuplicateGroups,
} from '../services/auditEngine';
import {
  getCombinedCatalog,
  getCombinedCategories,
  getNextCustomCategoryId,
  slugifyText,
} from '../services/catalogRegistry';
import {
  downloadBlob,
  exportBackupJson,
  exportFullDatabaseBundleJson,
  exportStandaloneOfflineZip,
} from '../services/exporter';
import { generateFullCategoryInventoryReport } from '../services/classificationAudit';
import {
  buildFullBackupBundle,
  calculateStorageReport,
  getAllGeneratedArticles,
  validateDatabaseBackupBundle,
} from '../services/storage';
import { runAutomatedVerificationSuite } from '../services/testRunner';
import {
  ArticleAuditRecord,
  ArticleCatalogItem,
  ArticleRevision,
  ArticleSectionContent,
  AuditLogEntry,
  BatchCheckpoint,
  CustomCategoryRecord,
  DatabaseBackupBundle,
  StoredImageAsset,
  VerificationStatus,
  VerificationTestResult,
} from '../types/survival';

interface ManagementConsoleProps {
  generatedArticles: Map<string, ArticleSectionContent>;
  persistedArticleIds?: Set<string>;
  persistedArticleBytes?: number;
  auditRecords: Map<string, ArticleAuditRecord>;
  revisions: ArticleRevision[];
  auditLogs: AuditLogEntry[];
  checkpoint: BatchCheckpoint;
  customCatalog: ArticleCatalogItem[];
  customCategories: CustomCategoryRecord[];
  storedImages: StoredImageAsset[];
  storageWarningThresholdPct: number;
  isBatchRunning: boolean;
  onRunNextBatch: () => Promise<void>;
  onRunBatchNumber: (batchNum: number) => Promise<void>;
  onRunAllBatches: () => Promise<void>;
  onPauseBatch: () => void;
  onResetLibrary: () => Promise<void>;
  onRestoreFullBundle: (bundle: DatabaseBackupBundle) => Promise<void>;
  onCreateCustomArticle: (input: {
    title: string;
    categoryId: number;
    summary: string;
    articleKind?: ArticleCatalogItem['articleKind'];
    parentArticleId?: string;
    dataYear?: string;
    referenceTitle?: string;
    referenceOrg?: string;
    basicParagraph?: string;
  }) => Promise<string>;
  onSaveCustomCategory: (cat: CustomCategoryRecord) => Promise<void>;
  onDeleteCustomCategory: (id: number) => Promise<void>;
  onOpenArticle: (id: string, openInNewTab?: boolean) => void;
  onEditArticle: (id: string) => void;
  onSetAuditStatus: (id: string, status: VerificationStatus, note?: string) => Promise<void>;
  onReauditArticle: (id: string) => Promise<void>;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024)
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(3)} GB`;
}

export const ManagementConsole: React.FC<ManagementConsoleProps> = ({
  generatedArticles,
  persistedArticleIds,
  persistedArticleBytes,
  auditRecords,
  revisions,
  auditLogs,
  checkpoint,
  customCatalog,
  customCategories,
  storedImages,
  storageWarningThresholdPct,
  isBatchRunning,
  onRunNextBatch,
  onRunBatchNumber,
  onRunAllBatches,
  onPauseBatch,
  onResetLibrary,
  onRestoreFullBundle,
  onCreateCustomArticle,
  onSaveCustomCategory,
  onDeleteCustomCategory,
  onOpenArticle,
  onEditArticle,
  onSetAuditStatus,
  onReauditArticle,
}) => {
  const [zipProgress, setZipProgress] = useState<{ pct: number; msg: string } | null>(null);
  const [validationSummary, setValidationSummary] = useState<{
    checked: number;
    passed: number;
    failedIds: string[];
  } | null>(null);
  const [importMessage, setImportMessage] = useState<string | null>(null);
  const [qcFilter, setQcFilter] = useState<
    VerificationStatus | 'ALL' | 'DUPLICATE_LATIN' | 'MANUAL_EDIT'
  >('IMAGE_MISSING');
  const [qcSearch, setQcSearch] = useState('');
  const [showOverlaps, setShowOverlaps] = useState(false);
  const [showDuplicates, setShowDuplicates] = useState(false);

  // Taxonomy & Category Manager state
  const [showTaxonomyExplorer, setShowTaxonomyExplorer] = useState(false);
  const [showAddCategoryForm, setShowAddCategoryForm] = useState(false);
  const [catName, setCatName] = useState('');
  const [catDomain, setCatDomain] = useState<string>(ALL_NORMALIZED_DOMAINS[1] ?? 'Sains & Teknologi');
  const [catDesc, setCatDesc] = useState('');
  const [catAliasesText, setCatAliasesText] = useState('');
  const [catFeedback, setCatFeedback] = useState<string | null>(null);

  // New Article Creator state
  const [showNewArticleForm, setShowNewArticleForm] = useState(false);
  const [newArtTitle, setNewArtTitle] = useState('');
  const [newArtCatId, setNewArtCatId] = useState<number>(1);
  const [newArtKind, setNewArtKind] = useState<ArticleCatalogItem['articleKind']>('general');
  const [newArtParentId, setNewArtParentId] = useState('');
  const [newArtYear, setNewArtYear] = useState('');
  const [newArtSummary, setNewArtSummary] = useState('');
  const [newArtRefOrg, setNewArtRefOrg] = useState('');
  const [newArtRefTitle, setNewArtRefTitle] = useState('');
  const [newArtParagraph, setNewArtParagraph] = useState('');
  const [newArtFeedback, setNewArtFeedback] = useState<string | null>(null);

  // Verification Suite Runner state
  const [testResults, setTestResults] = useState<VerificationTestResult[] | null>(null);
  const [isRunningTests, setIsRunningTests] = useState(false);

  // Full Category & Knowledge Classification Inventory Report state
  const [invSearch, setInvSearch] = useState('');
  const [invGroupFilter, setInvGroupFilter] = useState<'ALL' | 'CAT_1_30' | 'AFTER_30' | 'HAS_EXCEPTIONS' | 'MIXED_TYPES'>('ALL');
  const [invPage, setInvPage] = useState(1);
  const [showCat1To30Exceptions, setShowCat1To30Exceptions] = useState(false);
  const [batchMapPage, setBatchMapPage] = useState(1);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const combinedCatalog = getCombinedCatalog();
  const combinedCategories = getCombinedCategories();

  const inventoryReport = useMemo(
    () => generateFullCategoryInventoryReport(combinedCategories, combinedCatalog),
    [combinedCategories, combinedCatalog]
  );

  const deferredInvSearch = useDeferredValue(invSearch);
  const filteredInventoryRows = useMemo(() => {
    const q = deferredInvSearch.trim().toLowerCase();
    return inventoryReport.categories.filter((row) => {
      if (invGroupFilter === 'CAT_1_30' && !row.isCat1To30HowToGroup) return false;
      if (invGroupFilter === 'AFTER_30' && row.isCat1To30HowToGroup) return false;
      if (invGroupFilter === 'HAS_EXCEPTIONS' && row.cat1To30WhatIfExceptionIds.length === 0) return false;
      if (invGroupFilter === 'MIXED_TYPES' && row.presentTypes.length <= 1) return false;
      if (!q) return true;
      return (
        String(row.categoryId).includes(q) ||
        row.categoryName.toLowerCase().includes(q) ||
        row.group.toLowerCase().includes(q)
      );
    });
  }, [inventoryReport, invGroupFilter, deferredInvSearch]);

  const INV_PAGE_SIZE = 40;
  const invTotalPages = Math.max(1, Math.ceil(filteredInventoryRows.length / INV_PAGE_SIZE));
  const safeInvPage = Math.min(invPage, invTotalPages);
  const pagedInventoryRows = filteredInventoryRows.slice(
    (safeInvPage - 1) * INV_PAGE_SIZE,
    safeInvPage * INV_PAGE_SIZE
  );

  const BATCH_MAP_PAGE_SIZE = 120;
  const batchMapTotalPages = Math.max(1, Math.ceil(combinedCategories.length / BATCH_MAP_PAGE_SIZE));
  const safeBatchMapPage = Math.min(batchMapPage, batchMapTotalPages);
  const pagedBatchCategories = combinedCategories.slice(
    (safeBatchMapPage - 1) * BATCH_MAP_PAGE_SIZE,
    safeBatchMapPage * BATCH_MAP_PAGE_SIZE
  );

  const categoryConflict = useMemo(
    () => (catName.trim().length >= 3 ? findSimilarCategory(catName, customCategories) : null),
    [catName, customCategories]
  );

  const storage = useMemo(
    () =>
      calculateStorageReport(
        generatedArticles,
        storedImages,
        customCatalog,
        revisions,
        auditRecords.size,
        persistedArticleIds?.size,
        persistedArticleBytes
      ),
    [
      generatedArticles,
      storedImages,
      customCatalog,
      revisions,
      auditRecords.size,
      persistedArticleIds,
      persistedArticleBytes,
    ]
  );

  const auditSummary = useMemo(
    () =>
      computeProjectAuditSummary(
        generatedArticles,
        auditRecords,
        revisions.length,
        persistedArticleIds
      ),
    [generatedArticles, auditRecords, revisions.length, persistedArticleIds]
  );

  const deferredQcSearch = useDeferredValue(qcSearch);
  const qcItems = useMemo(
    () =>
      buildAuditQueueItems(
        generatedArticles,
        auditRecords,
        qcFilter,
        deferredQcSearch,
        60,
        persistedArticleIds
      ),
    [generatedArticles, auditRecords, qcFilter, deferredQcSearch, persistedArticleIds]
  );

  const duplicateGroups = useMemo(() => getCatalogDuplicateGroups().groups, []);

  const completedCount = persistedArticleIds
    ? Math.max(persistedArticleIds.size, generatedArticles.size)
    : generatedArticles.size;
  const remainingCount = Math.max(0, combinedCatalog.length - completedCount);
  const pctComplete =
    combinedCatalog.length > 0 ? Math.round((completedCount / combinedCatalog.length) * 100) : 0;
  const remainingBatchesCount = combinedCategories.filter((cat) => {
    const items =
      CATEGORY_STATS.get(cat.id)?.items ??
      combinedCatalog.filter((it) => it.categoryId === cat.id);
    return items.some((it) => !generatedArticles.has(it.id) && !persistedArticleIds?.has(it.id));
  }).length;

  const resolveFullArticlesMap = async (): Promise<Map<string, ArticleSectionContent>> => {
    if (!persistedArticleIds || persistedArticleIds.size <= generatedArticles.size) {
      return generatedArticles;
    }
    const dbAll = await getAllGeneratedArticles();
    return dbAll.size >= generatedArticles.size ? dbAll : generatedArticles;
  };

  const handleValidateAll = async () => {
    const sourceMap = await resolveFullArticlesMap();
    let passed = 0;
    const failedIds: string[] = [];
    for (const art of sourceMap.values()) {
      const res = validateArticleContent(art);
      if (res.isValid) passed++;
      else failedIds.push(art.id);
    }
    setValidationSummary({
      checked: sourceMap.size,
      passed,
      failedIds,
    });
  };

  const handleRunVerificationTests = async () => {
    setIsRunningTests(true);
    try {
      const res = await runAutomatedVerificationSuite({
        generatedArticles,
        checkpoint,
        customCatalog,
        customCategories,
        revisions,
        auditRecords,
        storedImages,
      });
      setTestResults(res);
    } finally {
      setIsRunningTests(false);
    }
  };

  const handleSaveCategorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = catName.trim();
    if (!cleaned) {
      setCatFeedback('Nama kategori tidak boleh kosong.');
      return;
    }
    if (categoryConflict) {
      setCatFeedback(
        `Ditolak: "${cleaned}" terlalu mirip atau sinonim dengan kategori #${categoryConflict.id} "${categoryConflict.name}" (${categoryConflict.reason}). Gunakan kategori yang ada atau ubah menjadi subtopik.`
      );
      return;
    }
    const nextId = getNextCustomCategoryId(customCategories);
    const now = new Date().toISOString();
    const newCat: CustomCategoryRecord = {
      id: nextId,
      name: cleaned,
      slug: slugifyText(cleaned) || `kategori-${nextId}`,
      domain: catDomain,
      description: catDesc.trim() || `Kategori pengetahuan khusus untuk topik ${cleaned}.`,
      aliases: catAliasesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      createdAt: now,
      updatedAt: now,
    };
    await onSaveCustomCategory(newCat);
    setCatName('');
    setCatDesc('');
    setCatAliasesText('');
    setCatFeedback(`Kategori #${nextId} "${cleaned}" berhasil ditambahkan.`);
  };

  const handleCreateArticleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newArtTitle.trim() || !newArtSummary.trim()) {
      setNewArtFeedback('Judul dan ringkasan artikel wajib diisi.');
      return;
    }
    const createdId = await onCreateCustomArticle({
      title: newArtTitle.trim(),
      categoryId: newArtCatId,
      summary: newArtSummary.trim(),
      articleKind: newArtKind,
      parentArticleId: newArtParentId.trim() || undefined,
      dataYear: newArtYear.trim() || undefined,
      referenceOrg: newArtRefOrg.trim() || undefined,
      referenceTitle: newArtRefTitle.trim() || undefined,
      basicParagraph: newArtParagraph.trim() || undefined,
    });
    setNewArtTitle('');
    setNewArtSummary('');
    setNewArtParentId('');
    setNewArtYear('');
    setNewArtRefOrg('');
    setNewArtRefTitle('');
    setNewArtParagraph('');
    setNewArtFeedback(`Artikel baru #${createdId} berhasil dibuat, divalidasi, dan diindeks offline.`);
  };

  const handleExportZip = async () => {
    setZipProgress({ pct: 0, msg: 'Memulai pengemasan offline...' });
    try {
      const fullMap = await resolveFullArticlesMap();
      await exportStandaloneOfflineZip(
        fullMap,
        checkpoint,
        (pct, msg) => setZipProgress({ pct, msg })
      );
    } finally {
      setTimeout(() => setZipProgress(null), 2000);
    }
  };

  const handleExportFullBundle = async () => {
    const fullMap = await resolveFullArticlesMap();
    const bundle = buildFullBackupBundle({
      articles: fullMap,
      checkpoint,
      customCatalog,
      customCategories,
      revisions,
      auditRecords,
      storedImages,
    });
    exportFullDatabaseBundleJson(bundle);
  };

  const handleExportCheckpoint = async () => {
    const fullMap = await resolveFullArticlesMap();
    exportBackupJson(fullMap, checkpoint);
  };

  const handleExportInventoryJson = () => {
    downloadBlob(
      new Blob([JSON.stringify(inventoryReport, null, 2)], { type: 'application/json' }),
      `osi-inventaris-${inventoryReport.totalCategories}-kategori-${inventoryReport.totalArticles}-artikel.json`
    );
  };

  const handleExportInventoryCsv = () => {
    const header =
      'Nomor_Kategori,Nama_Kategori,Kelompok,Status_K1_30,Jumlah_Artikel,Tipe_Artikel,HOW_TO,WHAT_IF,WHAT_IS,WHO_IS,Pengecualian_WHAT_IF_K1_30,Perlu_Diperbaiki,Perlu_Klasifikasi_Ulang\n';
    const body = inventoryReport.categories
      .map((r) =>
        [
          r.categoryId,
          `"${r.categoryName.replace(/"/g, '""')}"`,
          `"${r.group.replace(/"/g, '""')}"`,
          r.isCat1To30HowToGroup ? 'HOW_TO_GROUP_1_30' : 'SETELAH_30',
          r.articleCount,
          `"${r.presentTypes.join('; ')}"`,
          r.countsByType.HOW_TO,
          r.countsByType.WHAT_IF,
          r.countsByType.WHAT_IS,
          r.countsByType.WHO_IS,
          r.cat1To30WhatIfExceptionIds.length,
          r.needsImprovementCount,
          r.needsReclassificationCount,
        ].join(',')
      )
      .join('\n');
    downloadBlob(
      new Blob(['\uFEFF' + header + body], { type: 'text/csv;charset=utf-8;' }),
      `osi-inventaris-${inventoryReport.totalCategories}-kategori.csv`
    );
  };

  const handleFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const check = validateDatabaseBackupBundle(parsed);
      if (!check.valid || !check.bundle) {
        setImportMessage(`Impor ditolak (database aman tidak diubah): ${check.reason}`);
        return;
      }
      await onRestoreFullBundle(check.bundle);
      setImportMessage(
        `Berhasil memulihkan ${check.stats?.articlesCount ?? 0} artikel, ${check.stats?.customCategoriesCount ?? 0} kategori kustom, ${check.stats?.revisionsCount ?? 0} revisi, & ${check.stats?.imagesCount ?? 0} gambar terdeduplikasi.`
      );
    } catch {
      setImportMessage('Gagal membaca berkas JSON cadangan (format JSON rusak). Database lokal tidak diubah.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="pb-6 border-b border-stone-200 dark:border-stone-800">
        <p className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
          Audit Nyata Database, Quality Control Visual &amp; Ekspor Offline
        </p>
        <h1 className="text-2xl sm:text-3xl font-serif font-semibold text-stone-900 dark:text-stone-50">
          Pusat Pengelolaan, Audit Kualitas &amp; Arsip Offline
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
          Angka audit dihitung langsung dari isi database lokal tanpa angka buatan. Perbaiki artikel langsung melalui Editor, tandai status verifikasi, kelola batch, dan ekspor arsip statis offline.
        </p>
      </div>

      {/* Real Database Audit Summary (20-Point Transparent Metrics) */}
      <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-serif font-semibold text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-800 dark:text-emerald-400" />
              Laporan Audit Database Nyata ({auditSummary.totalArticles.toLocaleString('id-ID')} Artikel)
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
              Pemeriksaan otomatis atas status gambar, kecocokan objek visual, tautan internal, duplikasi nama ilmiah, dan tumpang tindih kategori.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShowOverlaps((v) => !v)}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-900"
            >
              Tumpang Tindih Kategori ({auditSummary.redundantCategoryCount})
            </button>
            <button
              type="button"
              onClick={() => setShowDuplicates((v) => !v)}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-900"
            >
              Grup Duplikat Ilmiah ({auditSummary.duplicateGroupsCount})
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
          <div className="p-3.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-900/50">
            <div className="text-stone-500 dark:text-stone-400">Siap Offline</div>
            <div className="text-xl font-mono font-semibold mt-1 tabular-nums text-stone-900 dark:text-stone-100">
              {auditSummary.readyOfflineCount.toLocaleString('id-ID')}
            </div>
            <div className="text-[11px] text-stone-500 mt-0.5">
              Belum kompilasi: {auditSummary.incompleteArticles}
            </div>
          </div>

          <div className="p-3.5 rounded-lg border border-emerald-200 dark:border-emerald-900 bg-emerald-50/50 dark:bg-emerald-950/30">
            <div className="text-emerald-800 dark:text-emerald-300">Terverifikasi (VERIFIED)</div>
            <div className="text-xl font-mono font-semibold mt-1 tabular-nums text-emerald-900 dark:text-emerald-200">
              {auditSummary.verifiedArticles.toLocaleString('id-ID')}
            </div>
            <div className="text-[11px] text-emerald-700 dark:text-emerald-400 mt-0.5">
              Belum diperiksa: {auditSummary.notCheckedArticles.toLocaleString('id-ID')}
            </div>
          </div>

          <div className="p-3.5 rounded-lg border border-amber-200 dark:border-amber-900 bg-amber-50/50 dark:bg-amber-950/30">
            <div className="text-amber-800 dark:text-amber-300">IMAGE_MISSING</div>
            <div className="text-xl font-mono font-semibold mt-1 tabular-nums text-amber-900 dark:text-amber-200">
              {auditSummary.imageMissingCount.toLocaleString('id-ID')}
            </div>
            <div className="text-[11px] text-amber-700 dark:text-amber-400 mt-0.5">
              Mismatch: {auditSummary.imageMismatchCount} · Foto Valid: {auditSummary.verifiedImagesCount}
            </div>
          </div>

          <div className="p-3.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-900/50">
            <div className="text-stone-500 dark:text-stone-400">Asal Visual Valid</div>
            <div className="text-xl font-mono font-semibold mt-1 tabular-nums text-stone-900 dark:text-stone-100">
              {auditSummary.originalPhotosCount} Asli · {auditSummary.aiImagesCount} AI
            </div>
            <div className="text-[11px] text-stone-500 mt-0.5">
              Tautan kurasi: {auditSummary.curatedLinksValidCount}/{auditSummary.curatedLinksTotalCount} valid
            </div>
          </div>

          <div className="p-3.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-900/50">
            <div className="text-stone-500 dark:text-stone-400">Duplikat &amp; Revisi</div>
            <div className="text-xl font-mono font-semibold mt-1 tabular-nums text-stone-900 dark:text-stone-100">
              {auditSummary.duplicateArticleCount} Entri
            </div>
            <div className="text-[11px] text-stone-500 mt-0.5">
              Edit Manual: {auditSummary.manualEditsCount} · Revisi: {auditSummary.revisionsCount}
            </div>
          </div>
        </div>

        {/* Category Overlap Explorer */}
        {showOverlaps && (
          <div className="p-4 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900/70 space-y-2 max-h-60 overflow-y-auto">
            <div className="text-xs font-semibold text-stone-900 dark:text-stone-100">
              Daftar Tumpang Tindih Kategori Terdeteksi ({CATEGORY_OVERLAPS.length} Pasang)
            </div>
            {CATEGORY_OVERLAPS.slice(0, 40).map((ov) => (
              <div key={ov.id} className="text-xs border-t border-stone-200 dark:border-stone-800 pt-2">
                <span className="font-mono font-semibold">
                  Kategori #{ov.categoryIds.join(' & #')}
                </span>{' '}
                — {ov.reason}. <span className="text-stone-500">{ov.recommendation}</span>
              </div>
            ))}
          </div>
        )}

        {/* Duplicate Species Explorer */}
        {showDuplicates && (
          <div className="p-4 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900/70 space-y-2 max-h-60 overflow-y-auto">
            <div className="text-xs font-semibold text-stone-900 dark:text-stone-100">
              Grup Nama Ilmiah / Judul Ganda ({duplicateGroups.length} Grup)
            </div>
            {duplicateGroups.slice(0, 40).map((grp) => (
              <div key={grp.key} className="text-xs border-t border-stone-200 dark:border-stone-800 pt-2">
                <span className="font-mono italic font-semibold">{grp.key}</span>:{' '}
                {grp.items.map((x) => `#${x.id} ${x.title} (Kat ${x.categoryId})`).join(' · ')}
              </div>
            ))}
          </div>
        )}

        {/* Quality Control Worklist */}
        <div className="pt-4 border-t border-stone-200 dark:border-stone-800 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              Antrean Audit &amp; Quality Control Artikel (Maks 60 per tampilan)
            </h3>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-2" />
                <input
                  type="text"
                  value={qcSearch}
                  onChange={(e) => setQcSearch(e.target.value)}
                  placeholder="Filter ID / judul / nama Latin..."
                  className="pl-8 pr-3 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                />
              </div>
              <select
                value={qcFilter}
                onChange={(e) =>
                  setQcFilter(
                    e.target.value as VerificationStatus | 'ALL' | 'DUPLICATE_LATIN' | 'MANUAL_EDIT'
                  )
                }
                aria-label="Filter status QC"
                className="px-2.5 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
              >
                <option value="IMAGE_MISSING">Foto Belum Ada (IMAGE_MISSING)</option>
                <option value="NOT_CHECKED">Belum Diperiksa (NOT_CHECKED)</option>
                <option value="NEEDS_CORRECTION">Perlu Koreksi</option>
                <option value="NEEDS_SOURCE">Perlu Sumber</option>
                <option value="BROKEN_LINK">Tautan Rusak</option>
                <option value="DUPLICATE_LATIN">Duplikat Nama Latin</option>
                <option value="MANUAL_EDIT">Hasil Edit Manual</option>
                <option value="VERIFIED">Terverifikasi (VERIFIED)</option>
                <option value="ALL">Semua Artikel</option>
              </select>
            </div>
          </div>

          {/* Mobile Portrait QC Cards */}
          <div className="md:hidden space-y-2.5">
            {qcItems.map((row) => (
              <div
                key={`mob-${row.catalogItem.id}`}
                className="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-900/50 p-3.5 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-stone-500">
                      #{row.catalogItem.id} · {row.catalogItem.categoryName} · v{row.content?.version ?? 1}
                    </div>
                    <div className="text-sm font-semibold text-stone-900 dark:text-stone-100 leading-snug mt-0.5">
                      {row.content?.title ?? row.catalogItem.title}
                    </div>
                  </div>
                  <span
                    className={`shrink-0 text-[10px] font-mono px-2 py-0.5 rounded border ${
                      row.effectiveStatus === 'VERIFIED'
                        ? 'border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 font-semibold'
                        : row.effectiveStatus === 'IMAGE_MISSING' || row.effectiveStatus === 'NEEDS_SOURCE'
                          ? 'border-amber-300 dark:border-amber-800 text-amber-700 dark:text-amber-400'
                          : 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300'
                    }`}
                  >
                    {row.effectiveStatus}
                  </span>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-400">
                  Foto: <span className="font-mono">{row.imageStatus}</span> ·{' '}
                  {row.issues.length > 0 ? row.issues[0] : 'Siap terindeks'}
                </p>
                <div className="grid grid-cols-2 gap-1.5 text-xs">
                  <button
                    type="button"
                    onClick={() => onEditArticle(row.catalogItem.id)}
                    className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-lg bg-emerald-900 text-white hover:bg-emerald-800 font-medium"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Perbaiki
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenArticle(row.catalogItem.id, true)}
                    className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Lihat Artikel
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onSetAuditStatus(
                        row.catalogItem.id,
                        'VERIFIED',
                        'Ditandai terverifikasi oleh pemeriksa lokal'
                      )
                    }
                    className="px-2.5 py-1.5 rounded-lg border border-emerald-700 text-emerald-800 dark:text-emerald-400 text-[11px]"
                  >
                    Tandai Terverifikasi
                  </button>
                  <button
                    type="button"
                    onClick={() => onReauditArticle(row.catalogItem.id)}
                    className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 text-[11px]"
                  >
                    <RefreshCw className="w-3 h-3" />
                    Periksa Ulang
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop QC Table */}
          <div className="hidden md:block overflow-x-auto rounded-lg border border-stone-200 dark:border-stone-800">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-stone-50 dark:bg-stone-900 text-stone-500 dark:text-stone-400 font-mono">
                  <th className="p-2.5">ID</th>
                  <th className="p-2.5">Artikel &amp; Kategori</th>
                  <th className="p-2.5">Status</th>
                  <th className="p-2.5">Temuan Audit</th>
                  <th className="p-2.5 text-right">Aksi QC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200/70 dark:divide-stone-800/70">
                {qcItems.map((row) => (
                  <tr key={row.catalogItem.id} className="hover:bg-stone-50/70 dark:hover:bg-stone-900/40">
                    <td className="p-2.5 font-mono text-stone-500 align-top">
                      #{row.catalogItem.id}
                    </td>
                    <td className="p-2.5 align-top max-w-xs">
                      <div className="font-semibold text-stone-900 dark:text-stone-100">
                        {row.content?.title ?? row.catalogItem.title}
                      </div>
                      <div className="text-[11px] text-stone-500">
                        {row.catalogItem.categoryName} · v{row.content?.version ?? 1}
                      </div>
                    </td>
                    <td className="p-2.5 font-mono align-top whitespace-nowrap">
                      <span
                        className={
                          row.effectiveStatus === 'VERIFIED'
                            ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                            : row.effectiveStatus === 'IMAGE_MISSING' || row.effectiveStatus === 'NEEDS_SOURCE'
                              ? 'text-amber-700 dark:text-amber-400'
                              : 'text-stone-700 dark:text-stone-300'
                        }
                      >
                        {row.effectiveStatus}
                      </span>
                      <div className="text-[10px] text-stone-400">
                        Foto: {row.imageStatus}
                      </div>
                    </td>
                    <td className="p-2.5 text-stone-600 dark:text-stone-400 align-top max-w-xs">
                      {row.issues.length > 0 ? row.issues[0] : 'Siap terindeks'}
                    </td>
                    <td className="p-2.5 text-right align-top">
                      <div className="flex flex-wrap justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => onReauditArticle(row.catalogItem.id)}
                          title="Periksa Ulang"
                          className="inline-flex items-center gap-1 px-2 py-1 rounded border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800"
                        >
                          <RefreshCw className="w-3 h-3" />
                          Periksa Ulang
                        </button>
                        <button
                          type="button"
                          onClick={() => onEditArticle(row.catalogItem.id)}
                          title="Perbaiki di Editor"
                          className="inline-flex items-center gap-1 px-2 py-1 rounded bg-emerald-900 text-white hover:bg-emerald-800"
                        >
                          <Edit3 className="w-3 h-3" />
                          Perbaiki
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onSetAuditStatus(
                              row.catalogItem.id,
                              'VERIFIED',
                              'Ditandai terverifikasi oleh pemeriksa lokal'
                            )
                          }
                          className="px-2 py-1 rounded border border-emerald-700 text-emerald-800 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30"
                        >
                          Tandai Terverifikasi
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onSetAuditStatus(
                              row.catalogItem.id,
                              'NEEDS_SOURCE',
                              'Membutuhkan verifikasi sumber foto/referensi tambahan'
                            )
                          }
                          className="px-2 py-1 rounded border border-amber-600 text-amber-800 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/30"
                        >
                          Perlu Sumber
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onSetAuditStatus(
                              row.catalogItem.id,
                              'DUPLICATE',
                              'Ditandai sebagai entri duplikat/tumpang tindih'
                            )
                          }
                          className="px-2 py-1 rounded border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800"
                        >
                          Duplikat
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenArticle(row.catalogItem.id, true)}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800"
                        >
                          <Eye className="w-3 h-3" />
                          Lihat Artikel
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Complete Category & Knowledge Classification Inventory Report */}
      <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-serif font-semibold text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <FolderTree className="w-5 h-5 text-emerald-800 dark:text-emerald-400" />
              Inventarisasi {inventoryReport.totalCategories} Kategori &amp; Klasifikasi {inventoryReport.totalArticles.toLocaleString('id-ID')} Artikel
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
              Kategori 1–30 ({inventoryReport.cat1To30Count} kategori) dipertahankan sebagai kelompok HOW TO; {inventoryReport.afterCat30Count} kategori setelah nomor 30 diaudit penuh berdasarkan isi (HOW TO, WHAT IF, WHAT IS, WHO IS).
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShowCat1To30Exceptions((v) => !v)}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200"
            >
              Pengecualian WHAT IF K1–30 ({inventoryReport.cat1To30WhatIfExceptions.length})
            </button>
            <button
              type="button"
              onClick={handleExportInventoryCsv}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-900"
            >
              <Download className="w-3.5 h-3.5" />
              CSV
            </button>
            <button
              type="button"
              onClick={handleExportInventoryJson}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-900"
            >
              <Download className="w-3.5 h-3.5" />
              JSON
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
          <div className="p-3 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-900/50">
            <div className="text-stone-500 dark:text-stone-400">HOW TO</div>
            <div className="text-lg font-mono font-semibold mt-0.5 tabular-nums text-stone-900 dark:text-stone-100">
              {inventoryReport.countsByType.HOW_TO.toLocaleString('id-ID')}
            </div>
          </div>
          <div className="p-3 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-900/50">
            <div className="text-stone-500 dark:text-stone-400">WHAT IF</div>
            <div className="text-lg font-mono font-semibold mt-0.5 tabular-nums text-stone-900 dark:text-stone-100">
              {inventoryReport.countsByType.WHAT_IF.toLocaleString('id-ID')}
            </div>
          </div>
          <div className="p-3 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-900/50">
            <div className="text-stone-500 dark:text-stone-400">WHAT IS</div>
            <div className="text-lg font-mono font-semibold mt-0.5 tabular-nums text-stone-900 dark:text-stone-100">
              {inventoryReport.countsByType.WHAT_IS.toLocaleString('id-ID')}
            </div>
          </div>
          <div className="p-3 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-900/50">
            <div className="text-stone-500 dark:text-stone-400">WHO IS</div>
            <div className="text-lg font-mono font-semibold mt-0.5 tabular-nums text-stone-900 dark:text-stone-100">
              {inventoryReport.countsByType.WHO_IS.toLocaleString('id-ID')}
            </div>
          </div>
          <div className="p-3 rounded-lg border border-amber-200 dark:border-amber-900 bg-amber-50/50 dark:bg-amber-950/30">
            <div className="text-amber-800 dark:text-amber-300">Perlu Diperbaiki</div>
            <div className="text-lg font-mono font-semibold mt-0.5 tabular-nums text-amber-900 dark:text-amber-200">
              {inventoryReport.totalNeedsImprovement.toLocaleString('id-ID')}
            </div>
          </div>
          <div className="p-3 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-900/50">
            <div className="text-stone-500 dark:text-stone-400">Perlu Klasifikasi Ulang</div>
            <div className="text-lg font-mono font-semibold mt-0.5 tabular-nums text-stone-900 dark:text-stone-100">
              {inventoryReport.totalNeedsReclassification.toLocaleString('id-ID')}
            </div>
          </div>
        </div>

        {showCat1To30Exceptions && (
          <div className="p-4 rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/30 space-y-2 max-h-64 overflow-y-auto text-xs">
            <div className="font-semibold text-amber-950 dark:text-amber-200">
              Daftar Pengecualian WHAT IF dalam Kelompok Kategori 1–30 HOW TO ({inventoryReport.cat1To30WhatIfExceptions.length} Artikel — Kategori Induk Dipertahankan)
            </div>
            {inventoryReport.cat1To30WhatIfExceptions.map((ex) => (
              <div
                key={ex.articleId}
                className="pt-2 border-t border-amber-200/80 dark:border-amber-800/60 flex flex-wrap items-center justify-between gap-2"
              >
                <div className="min-w-0 flex-1">
                  <span className="font-mono font-semibold">#{ex.articleId}</span> ·{' '}
                  <strong>{ex.title}</strong>{' '}
                  <span className="text-stone-600 dark:text-stone-400">
                    (Kat {ex.categoryId}: {ex.categoryName})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenArticle(ex.articleId, true)}
                  className="px-2.5 py-1 rounded border border-amber-700 text-amber-900 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-amber-900/40 shrink-0"
                >
                  Tinjau
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-200 dark:border-stone-800 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-2" />
              <input
                type="text"
                value={invSearch}
                onChange={(e) => {
                  setInvSearch(e.target.value);
                  setInvPage(1);
                }}
                placeholder="Cari nomor atau nama kategori..."
                className="pl-8 pr-3 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
              />
            </div>
            <select
              value={invGroupFilter}
              onChange={(e) => {
                setInvGroupFilter(e.target.value as typeof invGroupFilter);
                setInvPage(1);
              }}
              aria-label="Filter kelompok inventaris kategori"
              className="px-2.5 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
            >
              <option value="ALL">Semua {inventoryReport.totalCategories} Kategori</option>
              <option value="CAT_1_30">Kategori 1–30 (Kelompok HOW TO)</option>
              <option value="AFTER_30">Kategori Setelah #30 ({inventoryReport.afterCat30Count})</option>
              <option value="HAS_EXCEPTIONS">Ada Pengecualian WHAT IF K1–30</option>
              <option value="MIXED_TYPES">Kategori Campuran (&gt;1 Tipe Artikel)</option>
            </select>
          </div>
          <span className="font-mono text-stone-500 tabular-nums">
            Menampilkan {pagedInventoryRows.length} dari {filteredInventoryRows.length} kategori (Hal {safeInvPage}/{invTotalPages})
          </span>
        </div>

        <div className="overflow-x-auto rounded-lg border border-stone-200 dark:border-stone-800">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-stone-50 dark:bg-stone-900 text-stone-500 dark:text-stone-400 font-mono">
                <th className="p-2.5">No</th>
                <th className="p-2.5">Nama Kategori &amp; Kelompok</th>
                <th className="p-2.5 text-right">Artikel</th>
                <th className="p-2.5">Tipe</th>
                <th className="p-2.5 text-right">HOW TO</th>
                <th className="p-2.5 text-right">WHAT IF</th>
                <th className="p-2.5 text-right">WHAT IS</th>
                <th className="p-2.5 text-right">WHO IS</th>
                <th className="p-2.5 text-right">Perbaikan</th>
                <th className="p-2.5 text-right">Klasifikasi Ulang</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200/70 dark:divide-stone-800/70">
              {pagedInventoryRows.map((row) => (
                <tr key={row.categoryId} className="hover:bg-stone-50/70 dark:hover:bg-stone-900/40">
                  <td className="p-2.5 font-mono tabular-nums text-stone-500">
                    #{row.categoryId}
                  </td>
                  <td className="p-2.5">
                    <div className="font-semibold text-stone-900 dark:text-stone-100">
                      {row.categoryName}
                    </div>
                    <div className="text-[11px] text-stone-500">
                      {row.group}
                      {row.isCat1To30HowToGroup ? ' · Kelompok HOW TO (1–30)' : ''}
                      {row.cat1To30WhatIfExceptionIds.length > 0
                        ? ` · Pengecualian WHAT IF: #${row.cat1To30WhatIfExceptionIds.join(', #')}`
                        : ''}
                    </div>
                  </td>
                  <td className="p-2.5 text-right font-mono tabular-nums">{row.articleCount}</td>
                  <td className="p-2.5 font-mono text-[11px]">{row.presentTypes.join(', ')}</td>
                  <td className="p-2.5 text-right font-mono tabular-nums">{row.countsByType.HOW_TO}</td>
                  <td className="p-2.5 text-right font-mono tabular-nums">{row.countsByType.WHAT_IF}</td>
                  <td className="p-2.5 text-right font-mono tabular-nums">{row.countsByType.WHAT_IS}</td>
                  <td className="p-2.5 text-right font-mono tabular-nums">{row.countsByType.WHO_IS}</td>
                  <td className="p-2.5 text-right font-mono tabular-nums">{row.needsImprovementCount}</td>
                  <td className="p-2.5 text-right font-mono tabular-nums">{row.needsReclassificationCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {invTotalPages > 1 && (
          <div className="flex items-center justify-between text-xs pt-1">
            <button
              type="button"
              disabled={safeInvPage <= 1}
              onClick={() => setInvPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 disabled:opacity-40"
            >
              Sebelumnya
            </button>
            <span className="font-mono text-stone-500 tabular-nums">
              Halaman {safeInvPage} dari {invTotalPages}
            </span>
            <button
              type="button"
              disabled={safeInvPage >= invTotalPages}
              onClick={() => setInvPage((p) => Math.min(invTotalPages, p + 1))}
              className="px-3 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 disabled:opacity-40"
            >
              Berikutnya
            </button>
          </div>
        )}
      </section>

      {/* Audit Activity Logs */}
      {auditLogs.length > 0 && (
        <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-5 space-y-2">
          <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-emerald-800 dark:text-emerald-400" />
            Log Aktivitas Audit &amp; Revisi Terbaru ({auditLogs.length})
          </h2>
          <div className="max-h-40 overflow-y-auto divide-y divide-stone-100 dark:divide-stone-900 text-xs">
            {auditLogs.slice(0, 15).map((log) => (
              <div key={log.logId} className="py-1.5 flex items-center justify-between gap-2">
                <span>
                  <strong className="font-mono">[{log.objectType}:{log.objectId}]</strong>{' '}
                  {log.action} — <span className="text-stone-500">{log.result}</span>
                </span>
                <span className="font-mono text-[11px] text-stone-400 shrink-0">
                  {new Date(log.timestamp).toLocaleTimeString('id-ID')}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Category Manager & New Article Creator (Dynamic Growth Toward 100k Verifiable Entries) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-serif font-semibold text-stone-900 dark:text-stone-100 flex items-center gap-2">
                <FolderTree className="w-5 h-5 text-emerald-800 dark:text-emerald-400" />
                Pengelola Kategori &amp; Taksonomi 40 Bidang
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                {combinedCategories.length} kategori aktif ({customCategories.length} kustom) · Tanpa kategori kelompok buatan A–F / 1–40.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setShowTaxonomyExplorer((v) => !v)}
                className="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-900"
              >
                {showTaxonomyExplorer ? 'Tutup Taksonomi 40 Bidang' : 'Lihat 40 Bidang'}
              </button>
              <button
                type="button"
                onClick={() => setShowAddCategoryForm((v) => !v)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg bg-emerald-900 dark:bg-emerald-600 text-white"
              >
                <Plus className="w-3.5 h-3.5" />
                Kategori Baru
              </button>
            </div>
          </div>

          {showAddCategoryForm && (
            <form
              onSubmit={(e) => void handleSaveCategorySubmit(e)}
              className="p-4 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-900/50 space-y-3 text-xs"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-stone-600 dark:text-stone-400 mb-1">Nama Kategori Baru</label>
                  <input
                    type="text"
                    value={catName}
                    onChange={(e) => setCatName(e.target.value)}
                    placeholder="mis. Sejarah Kerajaan Nusantara"
                    className="w-full px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                  />
                </div>
                <div>
                  <label className="block text-stone-600 dark:text-stone-400 mb-1">Kelompok Bidang (Tanpa A–F)</label>
                  <select
                    value={catDomain}
                    onChange={(e) => setCatDomain(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                  >
                    {ALL_NORMALIZED_DOMAINS.filter((d) => d !== 'Semua').map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              {categoryConflict && (
                <div className="p-2.5 rounded border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200">
                  Pencegahan Duplikat: Mirip dengan kategori #{categoryConflict.id} &ldquo;{categoryConflict.name}&rdquo; ({categoryConflict.reason}).
                </div>
              )}
              <input
                type="text"
                value={catDesc}
                onChange={(e) => setCatDesc(e.target.value)}
                placeholder="Deskripsi singkat cakupan kategori..."
                className="w-full px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
              />
              <input
                type="text"
                value={catAliasesText}
                onChange={(e) => setCatAliasesText(e.target.value)}
                placeholder="Sinonim / alias pencarian (pisahkan dengan koma)"
                className="w-full px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
              />
              <button
                type="submit"
                disabled={Boolean(categoryConflict)}
                className="px-3.5 py-1.5 rounded bg-emerald-900 text-white font-medium disabled:opacity-40"
              >
                Simpan Kategori Tervalidasi
              </button>
              {catFeedback && <p className="text-emerald-800 dark:text-emerald-400">{catFeedback}</p>}
            </form>
          )}

          {customCategories.length > 0 && (
            <div className="space-y-1.5 max-h-40 overflow-y-auto text-xs">
              <div className="font-mono text-[11px] text-stone-500">Kategori Kustom Tersimpan ({customCategories.length}):</div>
              {customCategories.map((cc) => (
                <div
                  key={cc.id}
                  className="p-2 rounded border border-stone-200 dark:border-stone-800 flex items-center justify-between gap-2"
                >
                  <span className="truncate">
                    <strong>#{cc.id} {cc.name}</strong> ({cc.domain})
                  </span>
                  <button
                    type="button"
                    onClick={() => void onDeleteCustomCategory(cc.id)}
                    className="text-stone-400 hover:text-rose-600 shrink-0"
                    title="Hapus kategori kustom"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {showTaxonomyExplorer && (
            <div className="max-h-60 overflow-y-auto divide-y divide-stone-200 dark:divide-stone-800 text-xs border border-stone-200 dark:border-stone-800 rounded-lg p-3 bg-stone-50/70 dark:bg-stone-900/40">
              {CANONICAL_NORMALIZED_TAXONOMY.map((t) => (
                <div key={t.canonicalName} className="py-2">
                  <div className="font-semibold text-stone-900 dark:text-stone-100">
                    {t.canonicalName} <span className="font-mono text-[11px] text-emerald-800 dark:text-emerald-400">({t.domain})</span>
                  </div>
                  <div className="text-stone-600 dark:text-stone-400 mt-0.5">
                    Subkategori: {t.subcategories.join(', ')}
                  </div>
                  {t.existingCategoryIds.length > 0 && (
                    <div className="text-[11px] font-mono text-stone-500 mt-0.5">
                      ID Kategori Terpetakan: #{t.existingCategoryIds.join(', #')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-serif font-semibold text-stone-900 dark:text-stone-100 flex items-center gap-2">
                <FilePlus2 className="w-5 h-5 text-emerald-800 dark:text-emerald-400" />
                Buat Artikel Baru (Umum / Khusus)
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                Tambahkan entri nyata baru beserta sumber referensi &amp; hierarki induk-anak ({customCatalog.length} entri kustom).
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowNewArticleForm((v) => !v)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg bg-emerald-900 dark:bg-emerald-600 text-white"
            >
              <Plus className="w-3.5 h-3.5" />
              {showNewArticleForm ? 'Tutup Formulir' : 'Buat Artikel Baru'}
            </button>
          </div>

          {showNewArticleForm ? (
            <form onSubmit={(e) => void handleCreateArticleSubmit(e)} className="space-y-2.5 text-xs">
              <input
                type="text"
                value={newArtTitle}
                onChange={(e) => setNewArtTitle(e.target.value)}
                placeholder="Judul artikel faktual baru..."
                className="w-full px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <select
                  value={newArtCatId}
                  onChange={(e) => setNewArtCatId(Number(e.target.value))}
                  className="px-2 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                >
                  {combinedCategories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.id}. {c.name}
                    </option>
                  ))}
                </select>
                <select
                  value={newArtKind}
                  onChange={(e) => setNewArtKind(e.target.value as ArticleCatalogItem['articleKind'])}
                  className="px-2 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                >
                  <option value="general">Artikel Umum</option>
                  <option value="specific">Artikel Khusus</option>
                  <option value="list">Daftar</option>
                  <option value="history">Sejarah</option>
                  <option value="location">Lokasi</option>
                </select>
                <input
                  type="text"
                  value={newArtYear}
                  onChange={(e) => setNewArtYear(e.target.value)}
                  placeholder="Tahun data (opsional)"
                  className="px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 font-mono"
                />
              </div>
              <input
                type="text"
                value={newArtParentId}
                onChange={(e) => setNewArtParentId(e.target.value)}
                placeholder="ID Artikel Induk jika Artikel Khusus (opsional, mis. 0001)"
                className="w-full px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 font-mono"
              />
              <textarea
                rows={2}
                value={newArtSummary}
                onChange={(e) => setNewArtSummary(e.target.value)}
                placeholder="Ringkasan faktual pembuka artikel..."
                className="w-full px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
              />
              <textarea
                rows={2}
                value={newArtParagraph}
                onChange={(e) => setNewArtParagraph(e.target.value)}
                placeholder="Penjelasan dasar terverifikasi (opsional, melengkapi template)..."
                className="w-full px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={newArtRefOrg}
                  onChange={(e) => setNewArtRefOrg(e.target.value)}
                  placeholder="Sumber / Lembaga (mis. LIPI / Wikipedia)"
                  className="px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                />
                <input
                  type="text"
                  value={newArtRefTitle}
                  onChange={(e) => setNewArtRefTitle(e.target.value)}
                  placeholder="Judul dokumen referensi"
                  className="px-2.5 py-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-1.5 rounded bg-emerald-900 text-white font-medium"
              >
                Simpan &amp; Indeks Artikel Baru
              </button>
              {newArtFeedback && (
                <p className="text-emerald-800 dark:text-emerald-400">{newArtFeedback}</p>
              )}
            </form>
          ) : (
            <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
              Pertumbuhan ensiklopedia menuju 100.000 entri dilakukan hanya berdasarkan objek nyata, sumber referensi yang dapat ditelusuri, dan tanpa duplikasi atau pengisian paksa.
            </p>
          )}
        </section>
      </div>

      {/* Automated Runtime Verification Suite (Honest PASS / FAIL / NOT_TESTED) */}
      <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-serif font-semibold text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <FlaskConical className="w-5 h-5 text-emerald-800 dark:text-emerald-400" />
              Simulasi &amp; Uji Verifikasi Sistem (PASS / FAIL / NOT_TESTED)
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
              Menguji taksonomi 40 bidang, deteksi kategori duplikat, integritas tautan, pencarian fuzzy, kompilator HTML, SHA-256 gambar, mode offline, dan validasi backup.
            </p>
          </div>
          <button
            type="button"
            disabled={isRunningTests}
            onClick={() => void handleRunVerificationTests()}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-lg bg-emerald-900 dark:bg-emerald-600 text-white hover:bg-emerald-800 disabled:opacity-50"
          >
            <Play className="w-4 h-4" />
            {isRunningTests ? 'Menguji...' : 'Jalankan Uji Verifikasi'}
          </button>
        </div>

        {testResults && (
          <>
            <div className="md:hidden space-y-2">
              {testResults.map((tr) => (
                <div
                  key={`mob-${tr.id}`}
                  className="rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-900/50 p-3 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-stone-500">{tr.group}</span>
                    <span
                      className={`font-mono font-semibold ${
                        tr.status === 'PASS'
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : tr.status === 'FAIL'
                            ? 'text-rose-700 dark:text-rose-400'
                            : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      {tr.status}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-stone-900 dark:text-stone-100">
                    {tr.name}
                  </div>
                  <div className="text-[11px] text-stone-600 dark:text-stone-400 leading-relaxed">
                    {tr.detail}
                  </div>
                </div>
              ))}
            </div>
            <div className="hidden md:block overflow-x-auto rounded-lg border border-stone-200 dark:border-stone-800">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-stone-50 dark:bg-stone-900 text-stone-500 font-mono">
                    <th className="p-2.5">Kelompok</th>
                    <th className="p-2.5">Pengujian</th>
                    <th className="p-2.5">Status</th>
                    <th className="p-2.5">Hasil Nyata</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200/70 dark:divide-stone-800/70">
                  {testResults.map((tr) => (
                    <tr key={tr.id}>
                      <td className="p-2.5 font-mono text-stone-500 whitespace-nowrap">{tr.group}</td>
                      <td className="p-2.5 font-medium text-stone-900 dark:text-stone-100">{tr.name}</td>
                      <td className="p-2.5 font-mono font-semibold whitespace-nowrap">
                        <span
                          className={
                            tr.status === 'PASS'
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : tr.status === 'FAIL'
                                ? 'text-rose-700 dark:text-rose-400'
                                : 'text-amber-700 dark:text-amber-400'
                          }
                        >
                          {tr.status}
                        </span>
                      </td>
                      <td className="p-2.5 text-stone-600 dark:text-stone-400">{tr.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>

      {/* Batch Progress Runner */}
      <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-serif font-semibold text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <Database className="w-5 h-5 text-emerald-800 dark:text-emerald-400" />
              Generator Artikel Bertahap ({combinedCategories.length} Batch)
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-400 mt-0.5">
              Status: {completedCount.toLocaleString('id-ID')} / {combinedCatalog.length.toLocaleString('id-ID')} ({pctComplete}%) · Kategori lengkap: {checkpoint.completedCategoryIds.length} / {combinedCategories.length}
            </p>
          </div>
        </div>

        <div className="w-full h-3 rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
          <div
            className="h-full bg-emerald-800 dark:bg-emerald-500 transition-all duration-300"
            style={{ width: `${pctComplete}%` }}
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={isBatchRunning || remainingCount === 0}
            onClick={onRunNextBatch}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-emerald-900 dark:bg-emerald-600 text-white hover:bg-emerald-800 disabled:opacity-45 whitespace-nowrap"
          >
            <Play className="w-4 h-4" />
            Jalankan 1 Batch Berikutnya
          </button>

          {!isBatchRunning ? (
            <button
              type="button"
              disabled={remainingCount === 0}
              onClick={onRunAllBatches}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-100 dark:bg-stone-900 text-stone-900 dark:text-stone-100 disabled:opacity-45 whitespace-nowrap"
            >
              <Play className="w-4 h-4" />
              Lanjutkan Semua Sisa Batch ({remainingBatchesCount})
            </button>
          ) : (
            <button
              type="button"
              onClick={onPauseBatch}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-amber-700 text-white hover:bg-amber-600 whitespace-nowrap"
            >
              <Pause className="w-4 h-4" />
              Jeda &amp; Simpan Checkpoint
            </button>
          )}

          <button
            type="button"
            disabled={isBatchRunning}
            onClick={() => void handleValidateAll()}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-900 disabled:opacity-45 whitespace-nowrap"
          >
            <ShieldCheck className="w-4 h-4" />
            Validasi Struktur ({completedCount})
          </button>
        </div>

        {validationSummary && (
          <div className="p-4 rounded-lg border border-emerald-200 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/30 text-sm text-emerald-950 dark:text-emerald-200 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>
              Hasil Validasi Struktur HTML: <strong>{validationSummary.passed}</strong> dari{' '}
              <strong>{validationSummary.checked}</strong> artikel lolos. Gagal: {validationSummary.failedIds.length}.
            </span>
          </div>
        )}

        <div className="pt-4 border-t border-stone-200 dark:border-stone-800 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Peta Status {combinedCategories.length} Batch / Kategori (Hal {safeBatchMapPage}/{batchMapTotalPages})
            </h3>
            {batchMapTotalPages > 1 && (
              <div className="flex items-center gap-1.5 text-xs">
                <button
                  type="button"
                  disabled={safeBatchMapPage <= 1}
                  onClick={() => setBatchMapPage((p) => Math.max(1, p - 1))}
                  className="px-2.5 py-1 rounded border border-stone-300 dark:border-stone-700 disabled:opacity-40"
                >
                  &larr;
                </button>
                <button
                  type="button"
                  disabled={safeBatchMapPage >= batchMapTotalPages}
                  onClick={() => setBatchMapPage((p) => Math.min(batchMapTotalPages, p + 1))}
                  className="px-2.5 py-1 rounded border border-stone-300 dark:border-stone-700 disabled:opacity-40"
                >
                  &rarr;
                </button>
              </div>
            )}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2 max-h-72 overflow-y-auto">
            {pagedBatchCategories.map((cat) => {
              const catItems =
                CATEGORY_STATS.get(cat.id)?.items ??
                combinedCatalog.filter((it) => it.categoryId === cat.id);
              const totalInBatch = catItems.length || 1;
              let doneInBatch = 0;
              for (const item of catItems) {
                if (generatedArticles.has(item.id) || persistedArticleIds?.has(item.id)) doneInBatch++;
              }
              const isComplete = catItems.length > 0 && doneInBatch >= totalInBatch;
              return (
                <button
                  key={cat.id}
                  type="button"
                  disabled={isBatchRunning || isComplete}
                  onClick={() => onRunBatchNumber(cat.id)}
                  title={`Batch ${cat.id}: ${cat.name} (${doneInBatch}/${catItems.length})`}
                  className={`p-2 rounded-lg border text-left transition-colors ${
                    isComplete
                      ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-200'
                      : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 hover:border-stone-400 dark:hover:border-stone-600 text-stone-700 dark:text-stone-300'
                  }`}
                >
                  <div className="text-[11px] font-mono tabular-nums font-semibold">
                    B{String(cat.id).padStart(2, '0')} · {doneInBatch}/{catItems.length}
                  </div>
                  <div className="text-[11px] truncate mt-0.5">{cat.name}</div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Two-Column: Storage Capacity Report + Export/Import Offline Archive */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-6 space-y-4">
          <h2 className="text-lg font-serif font-semibold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <HardDrive className="w-5 h-5 text-emerald-800 dark:text-emerald-400" />
            Laporan Kapasitas Penyimpanan (Batas Maks 8 GB)
          </h2>
          {storage.percentUsed >= storageWarningThresholdPct && (
            <div className="p-3 rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Penggunaan mencapai {storage.percentUsed.toFixed(2)}% (ambang {storageWarningThresholdPct}%).</span>
            </div>
          )}
          <dl className="space-y-2 text-xs sm:text-sm pt-1">
            <div className="flex justify-between py-1.5 border-b border-stone-200/80 dark:border-stone-800">
              <dt className="text-stone-500 dark:text-stone-400">
                Artikel HTML ({storage.articleCountGenerated} file)
              </dt>
              <dd className="font-mono tabular-nums font-medium">{formatBytes(storage.articlesHtmlBytes)}</dd>
            </div>
            <div className="flex justify-between py-1.5 border-b border-stone-200/80 dark:border-stone-800">
              <dt className="text-stone-500 dark:text-stone-400">
                Indeks Katalog &amp; Pencarian ({combinedCatalog.length.toLocaleString('id-ID')} entri)
              </dt>
              <dd className="font-mono tabular-nums font-medium">
                {formatBytes(storage.catalogJsonBytes + storage.searchIndexBytes)}
              </dd>
            </div>
            <div className="flex justify-between py-1.5 border-b border-stone-200/80 dark:border-stone-800">
              <dt className="text-stone-500 dark:text-stone-400">Gambar Lokal &amp; Diagram SVG</dt>
              <dd className="font-mono tabular-nums font-medium">{formatBytes(storage.localImagesBytes)}</dd>
            </div>
            <div className="flex justify-between py-1.5 border-b border-stone-200/80 dark:border-stone-800">
              <dt className="text-stone-500 dark:text-stone-400">
                Galeri WebP Tersimpan ({storedImages.length} aset + Thumbnail)
              </dt>
              <dd className="font-mono tabular-nums font-medium">
                {formatBytes(storage.storedImagesBytes + storage.thumbnailsBytes)}
              </dd>
            </div>
            <div className="flex justify-between py-1.5 border-b border-stone-200/80 dark:border-stone-800">
              <dt className="text-stone-500 dark:text-stone-400">Metadata Revisi &amp; Audit</dt>
              <dd className="font-mono tabular-nums font-medium">{formatBytes(storage.metadataBytes)}</dd>
            </div>
            <div className="flex justify-between py-1.5 border-b border-stone-200/80 dark:border-stone-800">
              <dt className="text-emerald-700 dark:text-emerald-400">Penghematan Deduplikasi SHA-256</dt>
              <dd className="font-mono tabular-nums font-medium text-emerald-700 dark:text-emerald-400">
                -{formatBytes(storage.duplicateImagesSavedBytes)}
              </dd>
            </div>
            <div className="flex justify-between py-1.5 border-b border-stone-200/80 dark:border-stone-800">
              <dt className="font-semibold text-stone-900 dark:text-stone-100">Total Terpakai Saat Ini</dt>
              <dd className="font-mono tabular-nums font-semibold text-emerald-800 dark:text-emerald-400">
                {formatBytes(storage.totalBytes)} ({storage.percentUsed.toFixed(4)}% dari 8 GB)
              </dd>
            </div>
            <div className="flex justify-between py-1.5">
              <dt className="text-stone-500 dark:text-stone-400">Proyeksi Ukuran Penuh</dt>
              <dd className="font-mono tabular-nums font-medium">
                ~{formatBytes(storage.estimatedFullBytes)} (&lt; 8 GB)
              </dd>
            </div>
          </dl>
        </section>

        <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-6 space-y-4">
          <h2 className="text-lg font-serif font-semibold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <Archive className="w-5 h-5 text-emerald-800 dark:text-emerald-400" />
            Ekspor Paket Offline &amp; Cadangan Database (Schema v3)
          </h2>

          <div className="space-y-3 pt-2">
            <button
              type="button"
              disabled={zipProgress !== null}
              onClick={handleExportZip}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium rounded-lg bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 hover:bg-stone-800 dark:hover:bg-stone-200 disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              {zipProgress
                ? `${zipProgress.msg} (${zipProgress.pct}%)`
                : `Unduh Paket HTML Offline Lengkap (.zip · ${completedCount} Artikel)`}
            </button>

              <button
                type="button"
                onClick={() => void handleExportFullBundle()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-emerald-900 dark:bg-emerald-600 text-white hover:bg-emerald-800"
              >
                <Download className="w-4 h-4" />
                Ekspor Bundel Lengkap DB + Kategori + Revisi + Gambar (.json)
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => void handleExportCheckpoint()}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-900"
                >
                  <Download className="w-4 h-4" />
                  Ekspor Checkpoint Ringkas
                </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-900"
              >
                <Upload className="w-4 h-4" />
                Impor &amp; Pulihkan Cadangan JSON
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleFileImport}
                className="hidden"
              />
            </div>

            {importMessage && (
              <p className="text-xs text-emerald-800 dark:text-emerald-400 pt-1">
                {importMessage}
              </p>
            )}

            <div className="pt-4 mt-4 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between gap-4">
              <span className="text-xs text-stone-500 dark:text-stone-400">
                Atur ulang ke kondisi awal (Batch 1)
              </span>
              <button
                type="button"
                disabled={isBatchRunning}
                onClick={onResetLibrary}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-rose-300 dark:border-rose-900 text-rose-800 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40 disabled:opacity-45"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset ke Batch 1
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

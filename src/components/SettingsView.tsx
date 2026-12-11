import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Database,
  Download,
  Globe,
  HardDrive,
  Monitor,
  Palette,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldCheck,
  Smartphone,
  Trash2,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { APP_INFO } from '../config/appInfo';
import { SearchScope } from '../services/searchEngine';
import { calculateStorageReport, DEFAULT_APP_SETTINGS } from '../services/storage';
import {
  AppSettings,
  ArticleCatalogItem,
  ArticleRevision,
  ArticleSectionContent,
  StoredImageAsset,
} from '../types/survival';

interface SettingsViewProps {
  settings: AppSettings;
  onUpdateSettings: (next: AppSettings) => void;
  generatedArticles: Map<string, ArticleSectionContent>;
  persistedArticleCount?: number;
  persistedArticleBytes?: number;
  storedImages?: StoredImageAsset[];
  customCatalog?: ArticleCatalogItem[];
  revisions?: ArticleRevision[];
  auditRecordsCount?: number;
  isInstallable: boolean;
  isInstalled: boolean;
  onInstallPwa: () => Promise<boolean>;
  onOpenManageTab: () => void;
  onRunQuickIntegrityCheck: () => void;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(3)} GB`;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  onUpdateSettings,
  generatedArticles,
  persistedArticleCount,
  persistedArticleBytes,
  storedImages = [],
  customCatalog = [],
  revisions = [],
  auditRecordsCount = 0,
  isInstallable,
  isInstalled,
  onInstallPwa,
  onOpenManageTab,
  onRunQuickIntegrityCheck,
}) => {
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [draftVersion, setDraftVersion] = useState(0);
  const [newBmTitle, setNewBmTitle] = useState('');
  const [newBmUrl, setNewBmUrl] = useState('');
  const [showBookmarksList, setShowBookmarksList] = useState(false);

  const storage = useMemo(
    () =>
      calculateStorageReport(
        generatedArticles,
        storedImages,
        customCatalog,
        revisions,
        auditRecordsCount,
        persistedArticleCount,
        persistedArticleBytes
      ),
    [
      generatedArticles,
      storedImages,
      customCatalog,
      revisions,
      auditRecordsCount,
      persistedArticleCount,
      persistedArticleBytes,
    ]
  );

  const savedDraftKeys = useMemo(() => {
    void draftVersion;
    const keys: { key: string; articleId: string; title: string; savedAt: string }[] = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith('osi_editor_draft_v2_')) {
          const raw = localStorage.getItem(k);
          if (raw) {
            const parsed = JSON.parse(raw);
            keys.push({
              key: k,
              articleId: parsed.articleId ?? k.replace('osi_editor_draft_v2_', ''),
              title: parsed.title ?? 'Draf Artikel',
              savedAt: parsed.savedAt ?? '',
            });
          }
        }
      }
    } catch {
      // ignore
    }
    return keys;
  }, [draftVersion]);

  const patch = <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    onUpdateSettings({ ...settings, [key]: value });
    setSavedNotice('Pengaturan disimpan secara otomatis.');
  };

  const handleClearDraft = (key: string) => {
    try {
      localStorage.removeItem(key);
      setDraftVersion((v) => v + 1);
      setSavedNotice('Draf lokal dihapus.');
    } catch {
      // ignore
    }
  };

  const handleResetDefaults = () => {
    onUpdateSettings({ ...DEFAULT_APP_SETTINGS });
    setSavedNotice('Seluruh pengaturan dikembalikan ke standar awal.');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-stone-200 dark:border-stone-800">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
            Konfigurasi Aplikasi, Tampilan, Tab, Editor &amp; Penyimpanan Lokal
          </p>
          <h1 className="text-2xl sm:text-3xl font-serif font-semibold text-stone-900 dark:text-stone-50">
            Settings &amp; Preferensi Ensiklopedia
          </h1>
        </div>

        <button
          type="button"
          onClick={handleResetDefaults}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-900"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset ke Standar
        </button>
      </div>

      {savedNotice && (
        <div className="p-3 rounded-lg border border-emerald-200 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/30 text-xs text-emerald-900 dark:text-emerald-300 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{savedNotice}</span>
        </div>
      )}

      {/* 1. Tampilan & Tipografi */}
      <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-6 space-y-4">
        <h2 className="text-lg font-serif font-semibold flex items-center gap-2 text-stone-900 dark:text-stone-100">
          <Palette className="w-5 h-5 text-emerald-800 dark:text-emerald-400" />
          1. Tampilan, Tema &amp; Tipografi Baca
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
          <div>
            <label className="block text-xs text-stone-500 dark:text-stone-400 mb-1">Tema Warna</label>
            <select
              value={settings.theme}
              onChange={(e) => patch('theme', e.target.value as AppSettings['theme'])}
              className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
            >
              <option value="light">Terang (Kertas Arsip)</option>
              <option value="dark">Gelap (Malam)</option>
              <option value="system">Ikuti Sistem Perangkat</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-stone-500 dark:text-stone-400 mb-1">Ukuran Font Artikel</label>
            <select
              value={settings.fontSize}
              onChange={(e) => patch('fontSize', e.target.value as AppSettings['fontSize'])}
              className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
            >
              <option value="sm">Kecil (Ringkas)</option>
              <option value="md">Sedang (Standar)</option>
              <option value="lg">Besar (Nyaman Baca)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-stone-500 dark:text-stone-400 mb-1">Jenis Font Baca</label>
            <select
              value={settings.fontFamily}
              onChange={(e) => patch('fontFamily', e.target.value as AppSettings['fontFamily'])}
              className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
            >
              <option value="serif-body">Judul Serif + Isi Sans</option>
              <option value="sans-clean">Sans-Serif Bersih</option>
              <option value="editorial">Editorial Klasik (Serif Penuh)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-stone-500 dark:text-stone-400 mb-1">Spasi Paragraf</label>
            <select
              value={settings.paragraphSpacing}
              onChange={(e) => patch('paragraphSpacing', e.target.value as AppSettings['paragraphSpacing'])}
              className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
            >
              <option value="compact">Rapat</option>
              <option value="normal">Normal</option>
              <option value="relaxed">Lega</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-stone-500 dark:text-stone-400 mb-1">Lebar Konten Artikel</label>
            <select
              value={settings.articleWidth}
              onChange={(e) => patch('articleWidth', e.target.value as AppSettings['articleWidth'])}
              className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
            >
              <option value="standard">Standar (Fokus 65ch)</option>
              <option value="wide">Lebar</option>
              <option value="full">Penuh Layar</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-stone-500 dark:text-stone-400 mb-1">Ukuran Gambar Infobox</label>
            <select
              value={settings.imageSize}
              onChange={(e) => patch('imageSize', e.target.value as AppSettings['imageSize'])}
              className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
            >
              <option value="compact">Ringkas</option>
              <option value="medium">Sedang</option>
              <option value="large">Besar</option>
            </select>
          </div>
        </div>
      </section>

      {/* 2. Tab Browser & Artikel/Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-6 space-y-4">
          <h2 className="text-lg font-serif font-semibold text-stone-900 dark:text-stone-100">
            2. Perilaku Tab Browser Horizontal
          </h2>
          <div className="space-y-3 text-sm">
            <div>
              <label className="block text-xs text-stone-500 dark:text-stone-400 mb-1">
                Batas Maksimal Tab Terbuka ({settings.maxTabs} tab)
              </label>
              <input
                type="range"
                min={4}
                max={20}
                value={settings.maxTabs}
                onChange={(e) => patch('maxTabs', Number(e.target.value))}
                className="w-full accent-emerald-800"
              />
            </div>

            <div>
              <label className="block text-xs text-stone-500 dark:text-stone-400 mb-1">
                Perilaku Klik Tautan Internal Wikipedia
              </label>
              <select
                value={settings.linkBehavior}
                onChange={(e) => patch('linkBehavior', e.target.value as AppSettings['linkBehavior'])}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
              >
                <option value="active-tab">Buka di Tab Aktif (Ctrl/Shift+Klik untuk Tab Baru)</option>
                <option value="new-tab">Selalu Buka di Tab Baru</option>
              </select>
            </div>

            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.restoreTabsOnStartup}
                onChange={(e) => patch('restoreTabsOnStartup', e.target.checked)}
                className="rounded border-stone-300 text-emerald-800"
              />
              <span className="text-xs sm:text-sm">Pulihkan daftar tab terakhir saat aplikasi dibuka ulang</span>
            </label>

            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.confirmTabCloseWithDraft}
                onChange={(e) => patch('confirmTabCloseWithDraft', e.target.checked)}
                className="rounded border-stone-300 text-emerald-800"
              />
              <span className="text-xs sm:text-sm">Konfirmasi saat menutup tab dengan draf editan belum disimpan</span>
            </label>
          </div>
        </section>

        <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-6 space-y-4">
          <h2 className="text-lg font-serif font-semibold text-stone-900 dark:text-stone-100">
            3. Tampilan Artikel, Editor &amp; Gambar
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
            {[
              ['showImages', 'Tampilkan gambar & diagram'] as const,
              ['showImageSource', 'Tampilkan sumber & pembuat visual'] as const,
              ['showImageLicense', 'Tampilkan lisensi gambar'] as const,
              ['showReferences', 'Tampilkan bagian referensi'] as const,
              ['showRelatedAndBacklinks', 'Tampilkan artikel terkait & backlinks'] as const,
              ['showMetadataPanel', 'Tampilkan panel metadata & daftar isi'] as const,
              ['readingMode', 'Mode Baca Fokus (sembunyikan panel samping)'] as const,
              ['autosaveDrafts', 'Simpan otomatis draf editor artikel'] as const,
              ['confirmUnsavedLeave', 'Konfirmasi saat keluar dengan draf editan'] as const,
            ].map(([key, label]) => (
              <label key={key} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(settings[key])}
                  onChange={(e) => patch(key, e.target.checked)}
                  className="rounded border-stone-300 text-emerald-800"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </section>
      </div>

      {/* 4. Pencarian & Draf Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-6 space-y-4">
          <h2 className="text-lg font-serif font-semibold flex items-center gap-2 text-stone-900 dark:text-stone-100">
            <Search className="w-5 h-5 text-emerald-800 dark:text-emerald-400" />
            4. Mesin Pencari Offline
          </h2>
          <div className="space-y-3 text-sm">
            <div>
              <label className="block text-xs text-stone-500 dark:text-stone-400 mb-1">Cakupan Pencarian Bawaan</label>
              <select
                value={settings.defaultSearchScope}
                onChange={(e) => patch('defaultSearchScope', e.target.value as SearchScope)}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
              >
                <option value="all">Semua Artikel (Seluruh Katalog)</option>
                <option value="universal">Ensiklopedia Umum (40 Bidang)</option>
                <option value="wiki-flora">Wikipedia Flora</option>
                <option value="wiki-fauna">Wikipedia Fauna &amp; Zoologi</option>
                <option value="survival">Panduan Survival &amp; Teknis</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-stone-500 dark:text-stone-400 mb-1">
                Batas Hasil Pencarian ({settings.searchResultLimit} entri)
              </label>
              <input
                type="range"
                min={40}
                max={300}
                step={20}
                value={settings.searchResultLimit}
                onChange={(e) => patch('searchResultLimit', Number(e.target.value))}
                className="w-full accent-emerald-800"
              />
            </div>
            <label className="flex items-center gap-2 cursor-pointer text-xs sm:text-sm">
              <input
                type="checkbox"
                checked={settings.fuzzySearchEnabled}
                onChange={(e) => patch('fuzzySearchEnabled', e.target.checked)}
                className="rounded border-stone-300 text-emerald-800"
              />
              <span>Aktifkan pencarian toleran salah ketik (fuzzy search)</span>
            </label>
          </div>
        </section>

        <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-6 space-y-3">
          <h2 className="text-lg font-serif font-semibold text-stone-900 dark:text-stone-100">
            5. Manajemen Draf Editor Tersimpan ({savedDraftKeys.length})
          </h2>
          {savedDraftKeys.length === 0 ? (
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Tidak ada draf editan yang tertunda. Semua perubahan artikel yang disimpan menjadi revisi permanen otomatis membersihkan drafnya.
            </p>
          ) : (
            <ul className="divide-y divide-stone-100 dark:divide-stone-900 text-xs max-h-40 overflow-y-auto">
              {savedDraftKeys.map((d) => (
                <li key={d.key} className="py-2 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-medium truncate">
                      #{d.articleId} {d.title}
                    </div>
                    {d.savedAt && (
                      <div className="text-stone-400">
                        Disimpan otomatis: {new Date(d.savedAt).toLocaleString('id-ID')}
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleClearDraft(d.key)}
                    className="p-1.5 text-stone-400 hover:text-rose-600 shrink-0"
                    title="Hapus draf ini"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* 6. Database, Windows & Android Storage (Moved cleanly inside Settings) */}
      <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-serif font-semibold flex items-center gap-2 text-stone-900 dark:text-stone-100">
            <Database className="w-5 h-5 text-emerald-800 dark:text-emerald-400" />
            6. Integritas Database, Penyimpanan Windows &amp; Android (Batas 8 GB)
          </h2>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onRunQuickIntegrityCheck}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-900"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
              Audit Cepat Database
            </button>
            <button
              type="button"
              onClick={onOpenManageTab}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-emerald-900 dark:bg-emerald-600 text-white"
            >
              Buka Console Pengelolaan &amp; Ekspor
            </button>
          </div>
        </div>

        <div className="p-4 rounded-lg bg-stone-50 dark:bg-stone-900/60 border border-stone-200/80 dark:border-stone-800 space-y-3">
          <div className="flex flex-wrap justify-between gap-2 text-xs font-mono">
            <span className="flex items-center gap-1.5">
              <HardDrive className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              Terpakai Lokal: {formatBytes(storage.totalBytes)} dari 8 GB ({storage.percentUsed.toFixed(4)}%)
            </span>
            <span>Proyeksi Penuh: ~{formatBytes(storage.estimatedFullBytes)}</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
            <div
              className={`h-full ${
                storage.percentUsed >= settings.storageWarningThresholdPct
                  ? 'bg-amber-600'
                  : 'bg-emerald-800 dark:bg-emerald-500'
              }`}
              style={{ width: `${Math.min(100, Math.max(1, storage.percentUsed))}%` }}
            />
          </div>
          {storage.percentUsed >= settings.storageWarningThresholdPct && (
            <div className="flex items-center gap-2 text-xs text-amber-800 dark:text-amber-300">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>
                Peringatan Kapasitas: Penggunaan melampaui ambang batas {settings.storageWarningThresholdPct}% dari kuota 8 GB.
              </span>
            </div>
          )}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 pt-1 text-[11px] font-mono text-stone-600 dark:text-stone-400">
            <div>Artikel HTML: {formatBytes(storage.articlesHtmlBytes)}</div>
            <div>Gambar Lokal/SVG: {formatBytes(storage.localImagesBytes)}</div>
            <div>Galeri WebP + Thumb: {formatBytes(storage.storedImagesBytes + storage.thumbnailsBytes)}</div>
            <div>Indeks &amp; Metadata: {formatBytes(storage.searchIndexBytes + storage.metadataBytes)}</div>
            <div className="text-emerald-700 dark:text-emerald-400">
              Hemat Deduplikasi: {formatBytes(storage.duplicateImagesSavedBytes)}
            </div>
          </div>
          <div className="pt-1">
            <label className="block text-xs text-stone-500 dark:text-stone-400 mb-1">
              Ambang Peringatan Kapasitas 8 GB ({settings.storageWarningThresholdPct}%)
            </label>
            <input
              type="range"
              min={50}
              max={98}
              value={settings.storageWarningThresholdPct}
              onChange={(e) => patch('storageWarningThresholdPct', Number(e.target.value))}
              className="w-full max-w-xs accent-emerald-800"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-xl border border-stone-200 dark:border-stone-800 space-y-2.5">
            <div className="font-semibold flex items-center gap-2 text-stone-900 dark:text-stone-100">
              <Monitor className="w-4 h-4 text-emerald-800 dark:text-emerald-400" />
              Konfigurasi Desktop Windows (.exe / SSD Eksternal)
            </div>
            <label className="block text-xs text-stone-500 dark:text-stone-400">
              Jalur Direktori Penyimpanan Lokal / SSD Eksternal
            </label>
            <input
              type="text"
              value={settings.externalStoragePath}
              onChange={(e) => patch('externalStoragePath', e.target.value)}
              className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
            />
            <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
              Aplikasi Windows dibangun via <code>electron/</code> (NSIS + Portable). GUID &amp; AppId tetap (<code>{APP_INFO.appId}</code>) memastikan pembaruan menimpa versi lama tanpa menghapus data.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-stone-200 dark:border-stone-800 space-y-2.5">
            <div className="font-semibold flex items-center gap-2 text-stone-900 dark:text-stone-100">
              <Smartphone className="w-4 h-4 text-emerald-800 dark:text-emerald-400" />
              Konfigurasi Android APK &amp; Storage Access Framework (SAF)
            </div>
            <label className="block text-xs text-stone-500 dark:text-stone-400">
              URI Direktori SAF / Kartu SD Android
            </label>
            <input
              type="text"
              value={settings.androidSafUri}
              onChange={(e) => patch('androidSafUri', e.target.value)}
              className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span className="text-xs font-mono text-stone-500">
                v{APP_INFO.version} (versionCode {APP_INFO.buildNumber}) · {APP_INFO.author}
              </span>
              {isInstallable && !isInstalled && (
                <button
                  type="button"
                  onClick={() => void onInstallPwa()}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded bg-emerald-900 dark:bg-emerald-600 text-white"
                >
                  <Download className="w-3.5 h-3.5" />
                  Pasang PWA
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Mode Online / Offline & Browser Web */}
      <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-serif font-semibold flex items-center gap-2 text-stone-900 dark:text-stone-100">
            <Globe className="w-5 h-5 text-emerald-800 dark:text-emerald-400" />
            7. Mode Online / Offline &amp; Konfigurasi Browser Web
          </h2>
          <button
            type="button"
            onClick={() => patch('appMode', settings.appMode === 'online' ? 'offline' : 'online')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold border ${
              settings.appMode === 'online'
                ? 'border-emerald-700 bg-emerald-900 text-white dark:bg-emerald-600'
                : 'border-amber-600/60 bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300'
            }`}
          >
            {settings.appMode === 'online' ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
            Mode Saat Ini: {settings.appMode.toUpperCase()}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="space-y-2">
            <label className="block text-xs text-stone-500 dark:text-stone-400">
              URL Halaman Awal Browser Web (saat Mode ONLINE)
            </label>
            <input
              type="text"
              value={settings.browserHomeUrl}
              onChange={(e) => patch('browserHomeUrl', e.target.value)}
              className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
            />
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Saat Mode OFFLINE aktif, seluruh permintaan ke browser web &amp; pengunduh URL gambar diblokir sepenuhnya.
            </p>
          </div>

          <div className="space-y-2">
            <button
              type="button"
              onClick={() => setShowBookmarksList((v) => !v)}
              aria-expanded={showBookmarksList}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900/60 text-xs font-medium text-stone-700 dark:text-stone-300 hover:border-emerald-700"
            >
              <span>Kelola Bookmark Browser ({settings.browserBookmarks.length})</span>
              {showBookmarksList ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
            {showBookmarksList && (
              <div className="space-y-2 pt-1">
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    placeholder="Nama situs"
                    value={newBmTitle}
                    onChange={(e) => setNewBmTitle(e.target.value)}
                    className="w-1/3 px-2.5 py-1.5 text-xs rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                  />
                  <input
                    type="text"
                    placeholder="https://..."
                    value={newBmUrl}
                    onChange={(e) => setNewBmUrl(e.target.value)}
                    className="flex-1 px-2.5 py-1.5 text-xs font-mono rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newBmTitle.trim() || !/^https?:\/\//i.test(newBmUrl.trim())) return;
                      patch('browserBookmarks', [
                        ...settings.browserBookmarks,
                        { title: newBmTitle.trim(), url: newBmUrl.trim() },
                      ]);
                      setNewBmTitle('');
                      setNewBmUrl('');
                    }}
                    className="px-2.5 py-1.5 text-xs rounded bg-emerald-900 text-white"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <ul className="divide-y divide-stone-100 dark:divide-stone-900 max-h-28 overflow-y-auto text-xs">
                  {settings.browserBookmarks.map((bm) => (
                    <li key={bm.url} className="py-1 flex items-center justify-between gap-2">
                      <span className="truncate">
                        {bm.title} <span className="font-mono text-stone-400">({bm.url})</span>
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          patch(
                            'browserBookmarks',
                            settings.browserBookmarks.filter((b) => b.url !== bm.url)
                          )
                        }
                        className="text-stone-400 hover:text-rose-600 shrink-0"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 8. Versi Aplikasi, Skema Database & Riwayat Perubahan */}
      <section className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-6 space-y-3">
        <h2 className="text-lg font-serif font-semibold flex items-center gap-2 text-stone-900 dark:text-stone-100">
          <RefreshCw className="w-5 h-5 text-emerald-800 dark:text-emerald-400" />
          8. Versi Aplikasi, Skema Database &amp; Riwayat Rilis
        </h2>
        <div className="flex flex-wrap gap-3 text-xs font-mono text-stone-600 dark:text-stone-400">
          <span>App: v{APP_INFO.version} (Build {APP_INFO.buildNumber})</span>
          <span>·</span>
          <span>DB Schema: v{APP_INFO.dbSchemaVersion ?? 3}</span>
          <span>·</span>
          <span>Category Schema: v{APP_INFO.categorySchemaVersion ?? 2}</span>
        </div>
        <div className="space-y-2 pt-2">
          {APP_INFO.changelog.slice(0, 3).map((ch) => (
            <div
              key={`${ch.version}-${ch.buildNumber}`}
              className="p-3 rounded-lg bg-stone-50 dark:bg-stone-900/60 border border-stone-200/70 dark:border-stone-800 text-xs"
            >
              <div className="font-mono font-semibold text-emerald-800 dark:text-emerald-400">
                v{ch.version} (Build {ch.buildNumber}) · {ch.date}
              </div>
              <ul className="list-disc pl-4 mt-1 space-y-0.5 text-stone-600 dark:text-stone-300">
                {ch.notes.map((n, i) => (
                  <li key={i}>{n}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

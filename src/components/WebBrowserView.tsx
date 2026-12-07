import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  Globe,
  History,
  Home,
  Image as ImageIcon,
  Lock,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import {
  buildRelevantImageFilename,
  downloadAndCompressImageUrl,
  searchOnlineImagesForArticle,
  triggerWebpFileDownload,
  WebImageCandidate,
} from '../services/imageService';
import { AppSettings } from '../types/survival';

export interface BrowserTargetArticle {
  id: string;
  title: string;
  latinName?: string;
}

export interface BrowserAttachImagePayload {
  imageUrl: string;
  sourceUrl: string;
  title: string;
  sourceName: string;
  alsoDownloadFile?: boolean;
}

interface WebBrowserViewProps {
  currentUrl: string;
  settings: AppSettings;
  isDeviceOnline: boolean;
  targetArticle?: BrowserTargetArticle | null;
  onNavigateUrl: (url: string) => void;
  onToggleAppMode: (mode: 'online' | 'offline') => void;
  onToggleBookmark: (title: string, url: string) => void;
  onSearchGoogleImages: (query: string) => void;
  onAttachDownloadedImage?: (
    articleId: string,
    payload: BrowserAttachImagePayload
  ) => Promise<{ ok: boolean; message: string; filename?: string }>;
  onClearTargetArticle?: () => void;
  onBackToTargetArticle?: (articleId: string) => void;
}

function normalizeInputToUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return 'https://www.google.com';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(trimmed)}`;
}

function getHostname(url: string): string {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return '';
  }
}

function extractGoogleSearchIntent(url: string): { isGoogleSearch: boolean; query: string; isImages: boolean } {
  try {
    const parsed = new URL(url);
    const isGoogleHost = /(^|\.)google\.(com|co\.id)$/i.test(parsed.hostname);
    const q = parsed.searchParams.get('q')?.trim() || '';
    const isImages =
      parsed.pathname.startsWith('/imghp') ||
      parsed.searchParams.get('tbm') === 'isch' ||
      parsed.searchParams.get('udm') === '2';
    return {
      isGoogleSearch: isGoogleHost && Boolean(q),
      query: q,
      isImages,
    };
  } catch {
    return { isGoogleSearch: false, query: '', isImages: false };
  }
}

export const WebBrowserView: React.FC<WebBrowserViewProps> = ({
  currentUrl,
  settings,
  isDeviceOnline,
  targetArticle,
  onNavigateUrl,
  onToggleAppMode,
  onToggleBookmark,
  onSearchGoogleImages,
  onAttachDownloadedImage,
  onClearTargetArticle,
  onBackToTargetArticle,
}) => {
  const [urlInput, setUrlInput] = useState(currentUrl || settings.browserHomeUrl);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [isLoadingFrame, setIsLoadingFrame] = useState(false);
  const [historyList, setHistoryList] = useState<{ url: string; at: string }[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [proxyMode, setProxyMode] = useState<'proxy' | 'direct'>('proxy');
  const [proxyAvailable, setProxyAvailable] = useState<boolean>(true);
  const [showBookmarksBar, setShowBookmarksBar] = useState<boolean>(false);

  // Native CORS-free gallery/search mode (eliminates ERR_BLOCKED_BY_RESPONSE reliably everywhere)
  const [viewMode, setViewMode] = useState<'gallery' | 'iframe'>('iframe');
  const [galleryQuery, setGalleryQuery] = useState('');
  const [galleryLoading, setGalleryLoading] = useState(false);
  const [galleryHits, setGalleryHits] = useState<WebImageCandidate[]>([]);
  const [attachingUrl, setAttachingUrl] = useState<string | null>(null);
  const [statusFeedback, setStatusFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const effectiveUrl = currentUrl || settings.browserHomeUrl;
  const hostname = getHostname(effectiveUrl);

  const isBookmarked = useMemo(
    () => settings.browserBookmarks.some((b) => b.url === effectiveUrl),
    [settings.browserBookmarks, effectiveUrl]
  );

  // Check if local proxy (/api/health on Express or Android MainActivity.java) is active
  useEffect(() => {
    if (settings.appMode !== 'online') return;
    let cancelled = false;
    fetch('/api/health')
      .then((res) => {
        const ct = res.headers.get('content-type') || '';
        return res.ok && ct.includes('application/json') ? res.json() : null;
      })
      .then((data) => {
        if (!cancelled) {
          setProxyAvailable(Boolean(data && data.proxy));
        }
      })
      .catch(() => {
        if (!cancelled) setProxyAvailable(false);
      });
    return () => {
      cancelled = true;
    };
  }, [settings.appMode]);

  // Listen for navigation & 1-click image attach requests sent from proxied iframe
  useEffect(() => {
    const onMessage = async (ev: MessageEvent) => {
      if (settings.appMode !== 'online') return;
      const payload = ev.data as {
        type?: unknown;
        url?: unknown;
        imageUrl?: unknown;
        sourceUrl?: unknown;
        title?: unknown;
        source?: unknown;
      } | null;
      if (!payload || typeof payload !== 'object') return;

      if (payload.type === 'OSI_BROWSER_NAV' && typeof payload.url === 'string') {
        try {
          const parsed = new URL(payload.url);
          if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
            onNavigateUrl(parsed.toString());
          }
        } catch {
          // ignore invalid URLs
        }
        return;
      }

      if (payload.type === 'OSI_SAVE_IMAGE_TO_ARTICLE' && typeof payload.imageUrl === 'string') {
        const imgUrl = payload.imageUrl;
        const srcUrl = typeof payload.sourceUrl === 'string' ? payload.sourceUrl : effectiveUrl;
        const imgTitle = typeof payload.title === 'string' ? payload.title : 'Gambar Web';
        const imgSource = typeof payload.source === 'string' ? payload.source : 'Web';

        if (targetArticle && onAttachDownloadedImage) {
          setAttachingUrl(imgUrl);
          try {
            const res = await onAttachDownloadedImage(targetArticle.id, {
              imageUrl: imgUrl,
              sourceUrl: srcUrl,
              title: imgTitle,
              sourceName: imgSource,
            });
            setStatusFeedback({ ok: res.ok, text: res.message });
          } finally {
            setAttachingUrl(null);
          }
        } else {
          // Fallback when no article target is selected: compress & save relevant .webp file directly
          setAttachingUrl(imgUrl);
          try {
            const res = await downloadAndCompressImageUrl(imgUrl, settings.appMode);
            if (res.ok) {
              const fn = buildRelevantImageFilename('web', imgTitle);
              triggerWebpFileDownload(res.result.dataUrl, fn);
              setStatusFeedback({
                ok: true,
                text: `Gambar dikompres & diunduh sebagai "${fn}". Buka artikel terlebih dahulu agar langsung terpasang otomatis.`,
              });
            } else {
              setStatusFeedback({ ok: false, text: res.reason });
            }
          } finally {
            setAttachingUrl(null);
          }
        }
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [settings.appMode, onNavigateUrl, targetArticle, onAttachDownloadedImage, effectiveUrl]);

  // Sync URL input, history, and automatic Image Gallery search when navigating to Google Images
  useEffect(() => {
    setUrlInput(effectiveUrl);
    if (settings.appMode === 'online' && effectiveUrl) {
      setHistoryList((prev) =>
        [
          { url: effectiveUrl, at: new Date().toISOString() },
          ...prev.filter((h) => h.url !== effectiveUrl),
        ].slice(0, 20)
      );

      const intent = extractGoogleSearchIntent(effectiveUrl);
      if (intent.isImages && intent.query) {
        setViewMode('gallery');
        setGalleryQuery(intent.query);
        setIsLoadingFrame(false);
        return;
      }
      setViewMode('iframe');
      setIsLoadingFrame(true);
    } else {
      setIsLoadingFrame(false);
    }
  }, [effectiveUrl, settings.appMode]);

  // Auto-run CORS-free Wikimedia/Wikipedia image search whenever galleryQuery updates in online mode
  useEffect(() => {
    if (settings.appMode !== 'online' || !isDeviceOnline || viewMode !== 'gallery' || !galleryQuery.trim()) {
      return;
    }
    let cancelled = false;
    setGalleryLoading(true);
    searchOnlineImagesForArticle(galleryQuery, 12)
      .then((hits) => {
        if (!cancelled) setGalleryHits(hits);
      })
      .catch(() => {
        if (!cancelled) setGalleryHits([]);
      })
      .finally(() => {
        if (!cancelled) setGalleryLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [galleryQuery, viewMode, settings.appMode, isDeviceOnline]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = normalizeInputToUrl(urlInput);
    onNavigateUrl(target);
  };

  const handleOneClickGalleryAttach = async (hit: WebImageCandidate, alsoDownloadFile = false) => {
    setAttachingUrl(hit.imageUrl);
    setStatusFeedback(null);
    try {
      if (targetArticle && onAttachDownloadedImage) {
        const res = await onAttachDownloadedImage(targetArticle.id, {
          imageUrl: hit.imageUrl,
          sourceUrl: hit.sourceUrl,
          title: hit.title,
          sourceName: hit.sourceName,
          alsoDownloadFile,
        });
        setStatusFeedback({ ok: res.ok, text: res.message });
      } else {
        const dl = await downloadAndCompressImageUrl(hit.imageUrl, settings.appMode);
        if (dl.ok) {
          const filename = buildRelevantImageFilename('galeri', hit.title);
          triggerWebpFileDownload(dl.result.dataUrl, filename);
          setStatusFeedback({
            ok: true,
            text: `Berhasil diunduh sebagai "${filename}" (${(dl.result.byteSize / 1024).toFixed(1)} KB). Pilih artikel untuk memasang otomatis.`,
          });
        } else {
          setStatusFeedback({ ok: false, text: dl.reason });
        }
      }
    } finally {
      setAttachingUrl(null);
    }
  };

  const useProxy = proxyMode === 'proxy' && proxyAvailable;
  const iframeSrc = useProxy
    ? `/api/browser-proxy?url=${encodeURIComponent(effectiveUrl)}`
    : effectiveUrl;

  return (
    <div className="max-w-7xl mx-auto px-2.5 sm:px-6 py-3 sm:py-4 space-y-2.5 flex flex-col min-h-[76vh]">
      {/* Target Article Sticky Banner (when opened from an article to attach an image in 1 click) */}
      {targetArticle && (
        <div className="rounded-xl border border-emerald-700/40 bg-emerald-50/90 dark:bg-emerald-950/50 px-3 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <Sparkles className="w-4 h-4 text-emerald-800 dark:text-emerald-400 shrink-0" />
            <div className="min-w-0">
              <div className="font-semibold text-emerald-950 dark:text-emerald-200 truncate">
                Mode Pasang Foto Otomatis: #{targetArticle.id} {targetArticle.title}
              </div>
              <div className="text-[11px] text-emerald-800 dark:text-emerald-400">
                Klik <strong>&ldquo;Unduh &amp; Pasang&rdquo;</strong> pada gambar mana saja — nama file disesuaikan otomatis &amp; langsung tersimpan di artikel.
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {onBackToTargetArticle && (
              <button
                type="button"
                onClick={() => onBackToTargetArticle(targetArticle.id)}
                className="px-2.5 py-1.5 rounded-lg bg-emerald-900 dark:bg-emerald-600 text-white font-medium hover:bg-emerald-800"
              >
                Kembali ke Artikel
              </button>
            )}
            {onClearTargetArticle && (
              <button
                type="button"
                onClick={onClearTargetArticle}
                aria-label="Lepas target artikel"
                className="p-1.5 rounded-lg border border-emerald-700/30 text-emerald-900 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {statusFeedback && (
        <div
          className={`rounded-xl border px-3 py-2 text-xs flex items-center justify-between gap-2 ${
            statusFeedback.ok
              ? 'border-emerald-600/40 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
              : 'border-rose-500/40 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {statusFeedback.text}
          </span>
          {targetArticle && statusFeedback.ok && onBackToTargetArticle && (
            <button
              type="button"
              onClick={() => onBackToTargetArticle(targetArticle.id)}
              className="px-2.5 py-1 rounded-md bg-emerald-900 text-white font-medium shrink-0"
            >
              Lihat Artikel
            </button>
          )}
        </div>
      )}

      {/* Always-accessible Portrait-Friendly Browser Search & URL Toolbar */}
      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-2.5 sm:p-3 space-y-2 shadow-xs">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => onNavigateUrl(settings.browserHomeUrl)}
            title="Beranda Browser"
            className="p-2 rounded-lg border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-900 min-h-[38px]"
          >
            <Home className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              if (settings.appMode === 'online') {
                if (viewMode === 'gallery') {
                  setGalleryQuery((q) => q.trim());
                  setReloadNonce((n) => n + 1);
                } else {
                  setIsLoadingFrame(true);
                  setReloadNonce((n) => n + 1);
                }
              }
            }}
            disabled={settings.appMode === 'offline'}
            title="Muat Ulang Halaman"
            className="p-2 rounded-lg border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-900 disabled:opacity-40 min-h-[38px]"
          >
            <RefreshCw className={`w-4 h-4 ${isLoadingFrame || galleryLoading ? 'animate-spin' : ''}`} />
          </button>

          <form onSubmit={handleSubmit} className="flex-1 min-w-[180px] flex items-center gap-1.5">
            <div className="relative flex-1">
              <Lock className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                onFocus={(e) => e.target.select()}
                placeholder="Ketik kata kunci gambar atau URL https://..."
                className="w-full pl-8 pr-2.5 py-2 text-xs sm:text-sm font-mono rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-stone-100 min-h-[38px]"
              />
            </div>
            <button
              type="submit"
              className="px-3 py-2 min-h-[38px] text-xs sm:text-sm font-medium rounded-lg bg-emerald-900 dark:bg-emerald-600 text-white hover:bg-emerald-800 shrink-0"
            >
              Cari
            </button>
          </form>

          <button
            type="button"
            onClick={() => onToggleBookmark(hostname || 'Situs Web', effectiveUrl)}
            title={isBookmarked ? 'Hapus dari Bookmark' : 'Simpan ke Bookmark'}
            className="p-2 rounded-lg border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-900 min-h-[38px]"
          >
            {isBookmarked ? (
              <BookmarkCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            ) : (
              <Bookmark className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowHistory((v) => !v)}
            title="Riwayat Browsing"
            className="p-2 rounded-lg border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-900 min-h-[38px]"
          >
            <History className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Tabs & Secondary Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-stone-100 dark:border-stone-900 text-xs">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                const seed =
                  galleryQuery.trim() ||
                  targetArticle?.title ||
                  extractGoogleSearchIntent(effectiveUrl).query ||
                  'Flora Fauna Indonesia';
                setGalleryQuery(seed);
                setViewMode('gallery');
              }}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-medium border transition-colors ${
                viewMode === 'gallery'
                  ? 'border-emerald-700 bg-emerald-900 text-white dark:bg-emerald-600'
                  : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 text-stone-700 dark:text-stone-300'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              Galeri Gambar 1-Klik
            </button>
            <button
              type="button"
              onClick={() => setViewMode('iframe')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-medium border transition-colors ${
                viewMode === 'iframe'
                  ? 'border-emerald-700 bg-emerald-900 text-white dark:bg-emerald-600'
                  : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 text-stone-700 dark:text-stone-300'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              Halaman Web
            </button>

            <button
              type="button"
              onClick={() => setShowBookmarksBar((v) => !v)}
              aria-expanded={showBookmarksBar}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-mono text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-900"
            >
              {showBookmarksBar ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              Bookmark ({settings.browserBookmarks.length})
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            {proxyAvailable && (
              <button
                type="button"
                onClick={() => setProxyMode((m) => (m === 'proxy' ? 'direct' : 'proxy'))}
                title="Beralih antara Proxy Anti-Blokir dan Direct Iframe"
                className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-md border shrink-0 ${
                  useProxy
                    ? 'border-emerald-700/60 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-300'
                    : 'border-stone-300 dark:border-stone-700 text-stone-600 dark:text-stone-400'
                }`}
              >
                <ShieldCheck className="w-3 h-3" />
                {useProxy ? 'Proxy Aktif' : 'Direct'}
              </button>
            )}

            <a
              href={effectiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-md border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-900 shrink-0 ${
                settings.appMode === 'offline' ? 'pointer-events-none opacity-40' : ''
              }`}
            >
              <ExternalLink className="w-3 h-3" />
              <span className="hidden sm:inline">Tab Eksternal</span>
            </a>
          </div>
        </div>

        {/* Collapsible Bookmarks Block */}
        {showBookmarksBar && (
          <div className="pt-2 border-t border-stone-100 dark:border-stone-900 flex flex-wrap items-center gap-1.5 text-xs">
            {settings.browserBookmarks.map((bm) => (
              <button
                key={bm.url}
                type="button"
                onClick={() => onNavigateUrl(bm.url)}
                className={`px-2.5 py-1 rounded-md border transition-colors ${
                  effectiveUrl === bm.url
                    ? 'border-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-300 font-medium'
                    : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 text-stone-700 dark:text-stone-300 hover:border-emerald-700'
                }`}
              >
                {bm.title}
              </button>
            ))}
            <button
              type="button"
              onClick={() => onSearchGoogleImages(targetArticle?.title || 'Flora Fauna Indonesia')}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 text-emerald-800 dark:text-emerald-400 hover:border-emerald-700"
            >
              <Search className="w-3 h-3" />
              Cari Gambar
            </button>
          </div>
        )}

        {showHistory && (
          <div className="pt-2 border-t border-stone-100 dark:border-stone-900 text-xs space-y-1 max-h-36 overflow-y-auto">
            <div className="font-mono text-[11px] text-stone-400">Riwayat Browsing Sesi Ini:</div>
            {historyList.length === 0 ? (
              <p className="text-stone-500">Belum ada halaman dikunjungi.</p>
            ) : (
              historyList.map((h) => (
                <button
                  key={`${h.url}-${h.at}`}
                  type="button"
                  onClick={() => onNavigateUrl(h.url)}
                  className="block w-full text-left truncate text-emerald-800 dark:text-emerald-400 hover:underline py-0.5 font-mono"
                >
                  {h.url}
                </button>
              ))
            )}
          </div>
        )}
      </div>

      {/* Main Viewport Area */}
      {settings.appMode === 'offline' ? (
        <div className="flex-1 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/20 p-6 sm:p-8 flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300 flex items-center justify-center">
            <WifiOff className="w-7 h-7" />
          </div>
          <div className="max-w-lg space-y-2">
            <h2 className="text-xl font-serif font-semibold text-stone-900 dark:text-stone-100">
              Mode OFFLINE Aktif
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
              Aktifkan Mode ONLINE untuk mencari web dan mengunduh gambar langsung ke artikel ensiklopedia.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onToggleAppMode('online')}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-emerald-900 dark:bg-emerald-600 text-white hover:bg-emerald-800"
          >
            <Wifi className="w-4 h-4" />
            Aktifkan Mode ONLINE
          </button>
        </div>
      ) : !isDeviceOnline ? (
        <div className="flex-1 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-6 sm:p-8 flex flex-col items-center justify-center text-center space-y-3">
          <WifiOff className="w-10 h-10 text-stone-400" />
          <h2 className="text-lg font-serif font-semibold">Perangkat Tidak Terhubung ke Internet</h2>
          <p className="text-sm text-stone-500 max-w-md">
            Periksa koneksi Wi-Fi / data seluler Anda, atau kembali ke Mode Offline untuk membaca seluruh ensiklopedia lokal.
          </p>
        </div>
      ) : viewMode === 'gallery' ? (
        <div className="flex-1 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-3 sm:p-5 space-y-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (galleryQuery.trim()) {
                setGalleryQuery(galleryQuery.trim());
              }
            }}
            className="flex items-center gap-2"
          >
            <Search className="w-4 h-4 text-stone-400 shrink-0" />
            <input
              type="text"
              value={galleryQuery}
              onChange={(e) => setGalleryQuery(e.target.value)}
              placeholder="Cari foto flora, fauna, alat survival..."
              className="flex-1 px-3 py-2 text-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-stone-100"
            />
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium rounded-lg bg-emerald-900 dark:bg-emerald-600 text-white hover:bg-emerald-800 shrink-0"
            >
              Cari Foto
            </button>
          </form>

          {galleryLoading ? (
            <div className="py-12 text-center text-sm text-stone-500">
              Mengambil foto relevan dari Wikipedia &amp; Wikimedia Commons...
            </div>
          ) : galleryHits.length === 0 ? (
            <div className="py-10 text-center space-y-3 text-sm text-stone-500">
              <p>Belum ada hasil gambar ditemukan untuk &ldquo;{galleryQuery}&rdquo;.</p>
              <button
                type="button"
                onClick={() => setViewMode('iframe')}
                className="px-3.5 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 text-xs font-medium"
              >
                Buka via Halaman Web Proxy
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {galleryHits.map((hit) => {
                const isBusy = attachingUrl === hit.imageUrl;
                return (
                  <div
                    key={hit.imageUrl}
                    className="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900/40 overflow-hidden flex flex-col"
                  >
                    <div className="aspect-[4/3] bg-stone-200 dark:bg-stone-900 overflow-hidden">
                      <img
                        src={useProxy ? `/api/browser-proxy?url=${encodeURIComponent(hit.imageUrl)}` : hit.imageUrl}
                        alt={hit.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-2.5 flex-1 flex flex-col gap-1.5">
                      <div className="text-xs font-semibold text-stone-900 dark:text-stone-100 line-clamp-2 leading-snug">
                        {hit.title}
                      </div>
                      <div className="text-[10px] font-mono text-emerald-800 dark:text-emerald-400">
                        {hit.sourceName}
                      </div>
                      <div className="mt-auto pt-1.5 flex flex-col gap-1">
                        <button
                          type="button"
                          disabled={Boolean(attachingUrl)}
                          onClick={() => handleOneClickGalleryAttach(hit, false)}
                          className="w-full inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-lg text-xs font-medium bg-emerald-900 dark:bg-emerald-600 text-white hover:bg-emerald-800 disabled:opacity-50"
                        >
                          <Download className="w-3.5 h-3.5" />
                          {isBusy ? 'Menyimpan...' : targetArticle ? 'Unduh & Pasang' : 'Unduh WebP'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setViewMode('iframe');
                            onNavigateUrl(hit.sourceUrl);
                          }}
                          className="w-full px-2 py-1 rounded-md text-[11px] border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800"
                        >
                          Buka Sumber
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="flex-1 flex flex-col rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 overflow-hidden">
          {isLoadingFrame && (
            <div className="px-3 py-1.5 text-[11px] font-mono bg-stone-100 dark:bg-stone-900 text-stone-600 dark:text-stone-400 border-b border-stone-200 dark:border-stone-800 flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 animate-pulse text-emerald-700 shrink-0" />
              <span className="truncate">
                Memuat{useProxy ? ' via proxy' : ''}: {effectiveUrl}
              </span>
            </div>
          )}

          <iframe
            key={`${iframeSrc}-${reloadNonce}`}
            src={iframeSrc}
            title={`Browser Web: ${effectiveUrl}`}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            referrerPolicy="no-referrer"
            onLoad={() => setIsLoadingFrame(false)}
            className="w-full flex-1 min-h-[60vh] bg-white"
          />

          <div className="px-3 py-2 text-[11px] text-stone-500 dark:text-stone-400 bg-stone-50 dark:bg-stone-900/60 border-t border-stone-200 dark:border-stone-800 flex flex-wrap items-center justify-between gap-2">
            <span>
              {useProxy
                ? 'Proxy Internal Aktif (Web & Android) — bebas ERR_BLOCKED_BY_RESPONSE.'
                : 'Mode Direct Iframe — gunakan Galeri Gambar 1-Klik jika situs membatasi penyematan.'}
            </span>
            <span className="font-mono">Mode: ONLINE</span>
          </div>
        </div>
      )}
    </div>
  );
};

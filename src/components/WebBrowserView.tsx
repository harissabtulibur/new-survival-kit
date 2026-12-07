import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Globe,
  History,
  Home,
  Lock,
  RefreshCw,
  Search,
  ShieldCheck,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { AppSettings } from '../types/survival';

interface WebBrowserViewProps {
  currentUrl: string;
  settings: AppSettings;
  isDeviceOnline: boolean;
  onNavigateUrl: (url: string) => void;
  onToggleAppMode: (mode: 'online' | 'offline') => void;
  onToggleBookmark: (title: string, url: string) => void;
  onSearchGoogleImages: (query: string) => void;
}

function normalizeInputToUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return 'https://www.google.com';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return `https://www.google.com/search?q=${encodeURIComponent(trimmed)}`;
}

function getHostname(url: string): string {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return '';
  }
}

export const WebBrowserView: React.FC<WebBrowserViewProps> = ({
  currentUrl,
  settings,
  isDeviceOnline,
  onNavigateUrl,
  onToggleAppMode,
  onToggleBookmark,
  onSearchGoogleImages,
}) => {
  const [urlInput, setUrlInput] = useState(currentUrl || settings.browserHomeUrl);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [isLoadingFrame, setIsLoadingFrame] = useState(false);
  const [historyList, setHistoryList] = useState<{ url: string; at: string }[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [proxyMode, setProxyMode] = useState<'proxy' | 'direct'>('proxy');
  const [proxyAvailable, setProxyAvailable] = useState<boolean>(true);
  const [showToolbarBlock, setShowToolbarBlock] = useState<boolean>(false);
  const [showBookmarksBar, setShowBookmarksBar] = useState<boolean>(false);

  const effectiveUrl = currentUrl || settings.browserHomeUrl;
  const hostname = getHostname(effectiveUrl);

  const isBookmarked = useMemo(
    () => settings.browserBookmarks.some((b) => b.url === effectiveUrl),
    [settings.browserBookmarks, effectiveUrl]
  );

  // Check if local Express proxy route is running (never ping when offline)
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

  // Listen for navigation requests sent from proxied iframe links & forms
  useEffect(() => {
    const onMessage = (ev: MessageEvent) => {
      if (settings.appMode !== 'online') return;
      const payload = ev.data as { type?: unknown; url?: unknown } | null;
      if (!payload || payload.type !== 'OSI_BROWSER_NAV' || typeof payload.url !== 'string') {
        return;
      }
      try {
        const parsed = new URL(payload.url);
        if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
          onNavigateUrl(parsed.toString());
        }
      } catch {
        // ignore invalid URLs
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [settings.appMode, onNavigateUrl]);

  useEffect(() => {
    setUrlInput(effectiveUrl);
    if (settings.appMode === 'online' && effectiveUrl) {
      setIsLoadingFrame(true);
      setHistoryList((prev) =>
        [
          { url: effectiveUrl, at: new Date().toISOString() },
          ...prev.filter((h) => h.url !== effectiveUrl),
        ].slice(0, 20)
      );
    } else {
      setIsLoadingFrame(false);
    }
  }, [effectiveUrl, settings.appMode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = normalizeInputToUrl(urlInput);
    onNavigateUrl(target);
  };

  const useProxy = proxyMode === 'proxy' && proxyAvailable;
  const iframeSrc = useProxy
    ? `/api/browser-proxy?url=${encodeURIComponent(effectiveUrl)}`
    : effectiveUrl;

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4 space-y-3 flex flex-col min-h-[78vh]">
      {/* Slim toggle bar so toolbar & bookmarks stay hidden by default during online browsing */}
      <div className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-white/80 dark:bg-stone-950/80 text-xs">
        <button
          type="button"
          onClick={() => setShowToolbarBlock((v) => !v)}
          aria-expanded={showToolbarBlock}
          className="inline-flex items-center gap-1.5 font-medium text-stone-700 dark:text-stone-300 hover:text-emerald-800 dark:hover:text-emerald-400"
        >
          {showToolbarBlock ? (
            <ChevronUp className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
          <span>
            {showToolbarBlock
              ? 'Sembunyikan Bilah URL & Bookmark'
              : `Tampilkan Bilah URL & Bookmark (${settings.browserBookmarks.length})`}
          </span>
        </button>

        <span className="font-mono text-[11px] text-stone-500 dark:text-stone-400 truncate max-w-[55%]">
          {hostname || effectiveUrl}
        </span>
      </div>

      {/* Browser Navigation Toolbar (Hidden/Collapsed by Default) */}
      {showToolbarBlock && (
        <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-3 space-y-2.5 shadow-xs">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigateUrl(settings.browserHomeUrl)}
              title="Beranda Browser"
              className="p-2 rounded-lg border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-900"
            >
              <Home className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (settings.appMode === 'online') {
                  setIsLoadingFrame(true);
                  setReloadNonce((n) => n + 1);
                }
              }}
              disabled={settings.appMode === 'offline'}
              title="Muat Ulang Halaman"
              className="p-2 rounded-lg border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-900 disabled:opacity-40"
            >
              <RefreshCw className={`w-4 h-4 ${isLoadingFrame ? 'animate-spin' : ''}`} />
            </button>

            <form onSubmit={handleSubmit} className="flex-1 min-w-[220px] flex items-center gap-2">
              <div className="relative flex-1">
                <Lock className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="Masukkan URL https://... atau kata kunci pencarian Google/Web"
                  className="w-full pl-8 pr-3 py-1.5 text-xs sm:text-sm font-mono rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-stone-100"
                />
              </div>
              <button
                type="submit"
                className="px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg bg-emerald-900 dark:bg-emerald-600 text-white hover:bg-emerald-800 shrink-0"
              >
                Buka
              </button>
            </form>

            <button
              type="button"
              onClick={() => onToggleBookmark(hostname || 'Situs Web', effectiveUrl)}
              title={isBookmarked ? 'Hapus dari Bookmark' : 'Simpan ke Bookmark'}
              className="p-2 rounded-lg border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-900"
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
              title="Riwayat Browsing Sesi Ini"
              className="p-2 rounded-lg border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-900"
            >
              <History className="w-4 h-4" />
            </button>

            {proxyAvailable && (
              <button
                type="button"
                onClick={() => setProxyMode((m) => (m === 'proxy' ? 'direct' : 'proxy'))}
                title="Beralih antara Proxy Anti-Blokir dan Direct Iframe"
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border shrink-0 ${
                  useProxy
                    ? 'border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-300'
                    : 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                {useProxy ? 'Proxy Aktif' : 'Direct'}
              </button>
            )}

            <a
              href={effectiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-900 shrink-0 ${
                settings.appMode === 'offline' ? 'pointer-events-none opacity-40' : ''
              }`}
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Tab Eksternal
            </a>
          </div>

          {/* Collapsible Bookmarks Block */}
          <div className="pt-1.5 border-t border-stone-100 dark:border-stone-900 text-xs">
            <button
              type="button"
              onClick={() => setShowBookmarksBar((v) => !v)}
              aria-expanded={showBookmarksBar}
              className="inline-flex items-center gap-1.5 text-[11px] font-mono text-stone-600 dark:text-stone-400 hover:text-emerald-800 dark:hover:text-emerald-400"
            >
              {showBookmarksBar ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
              <span>Bookmark Cepat ({settings.browserBookmarks.length})</span>
            </button>

            {showBookmarksBar && (
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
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
                  onClick={() => onSearchGoogleImages('Flora Fauna Indonesia')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 text-emerald-800 dark:text-emerald-400 hover:border-emerald-700"
                >
                  <Search className="w-3 h-3" />
                  Google Images
                </button>
              </div>
            )}
          </div>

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
      )}

      {/* Main Viewport Area */}
      {settings.appMode === 'offline' ? (
        <div className="flex-1 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/20 p-8 flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300 flex items-center justify-center">
            <WifiOff className="w-7 h-7" />
          </div>
          <div className="max-w-lg space-y-2">
            <h2 className="text-xl font-serif font-semibold text-stone-900 dark:text-stone-100">
              Mode OFFLINE Aktif — Akses Internet Diblokir
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
              Aplikasi saat ini berjalan dalam mode offline ketat sehingga tidak mengirim permintaan ke situs web eksternal (<code>{effectiveUrl}</code>). Seluruh artikel, pencarian, dan gambar lokal ensiklopedia tetap tersedia penuh tanpa internet.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onToggleAppMode('online')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-emerald-900 dark:bg-emerald-600 text-white hover:bg-emerald-800"
            >
              <Wifi className="w-4 h-4" />
              Aktifkan Mode ONLINE untuk Browsing Web
            </button>
          </div>
        </div>
      ) : !isDeviceOnline ? (
        <div className="flex-1 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-8 flex flex-col items-center justify-center text-center space-y-3">
          <WifiOff className="w-10 h-10 text-stone-400" />
          <h2 className="text-lg font-serif font-semibold">Perangkat Tidak Terhubung ke Internet</h2>
          <p className="text-sm text-stone-500 max-w-md">
            Mode aplikasi sudah Online, tetapi jaringan Wi-Fi / data perangkat terdeteksi terputus. Periksa koneksi internet Anda atau beralih ke Mode Offline untuk membaca database lokal.
          </p>
        </div>
      ) : (
        <div className="flex-1 flex flex-col rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 overflow-hidden">
          {isLoadingFrame && (
            <div className="px-4 py-1.5 text-[11px] font-mono bg-stone-100 dark:bg-stone-900 text-stone-600 dark:text-stone-400 border-b border-stone-200 dark:border-stone-800 flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 animate-pulse text-emerald-700" />
              Memuat halaman{useProxy ? ' via proxy browser' : ''}: {effectiveUrl} ...
            </div>
          )}

          <iframe
            key={`${iframeSrc}-${reloadNonce}`}
            src={iframeSrc}
            title={`Browser Web: ${effectiveUrl}`}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            referrerPolicy="no-referrer"
            onLoad={() => setIsLoadingFrame(false)}
            className="w-full flex-1 min-h-[64vh] bg-white"
          />

          <div className="px-4 py-2 text-[11px] text-stone-500 dark:text-stone-400 bg-stone-50 dark:bg-stone-900/60 border-t border-stone-200 dark:border-stone-800 flex flex-wrap items-center justify-between gap-2">
            <span>
              {useProxy
                ? 'Proxy Web Server aktif — mendukung Google, DuckDuckGo, Wikipedia, dan situs dengan header X-Frame-Options/CSP.'
                : 'Mode Direct Iframe aktif — gunakan Proxy Aktif atau Tab Eksternal jika situs menolak penyematan.'}
            </span>
            <span className="font-mono">Mode: ONLINE</span>
          </div>
        </div>
      )}
    </div>
  );
};

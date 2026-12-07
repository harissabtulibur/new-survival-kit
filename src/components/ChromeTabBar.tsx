import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  FolderTree,
  Globe,
  Home,
  Info,
  Plus,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import { ActiveView, BrowserTab } from '../types/survival';

interface ChromeTabBarProps {
  tabs: BrowserTab[];
  activeTabId: string;
  maxTabs: number;
  onSelectTab: (tabId: string) => void;
  onCloseTab: (tabId: string) => void;
  onNewTab: () => void;
  onNewBrowserTab: () => void;
  onBack: () => void;
  onForward: () => void;
  onRefresh: () => void;
  onGoHome: () => void;
  canGoBack: boolean;
  canGoForward: boolean;
  addressLabel: string;
  onAddressSubmit: (rawInput: string) => void;
  readingMode: boolean;
  onToggleReadingMode: () => void;
  appMode: 'online' | 'offline';
  onToggleAppMode: () => void;
}

function getTabIcon(view: ActiveView) {
  switch (view) {
    case 'home':
      return <Home className="w-3.5 h-3.5 shrink-0" />;
    case 'intro':
      return <Compass className="w-3.5 h-3.5 shrink-0" />;
    case 'categories':
    case 'category-detail':
      return <FolderTree className="w-3.5 h-3.5 shrink-0" />;
    case 'search':
      return <Search className="w-3.5 h-3.5 shrink-0" />;
    case 'article':
    case 'editor':
      return <BookOpen className="w-3.5 h-3.5 shrink-0" />;
    case 'browser':
      return <Globe className="w-3.5 h-3.5 shrink-0" />;
    case 'manage':
      return <ShieldCheck className="w-3.5 h-3.5 shrink-0" />;
    case 'settings':
      return <Settings className="w-3.5 h-3.5 shrink-0" />;
    case 'about':
      return <Info className="w-3.5 h-3.5 shrink-0" />;
    default:
      return <BookOpen className="w-3.5 h-3.5 shrink-0" />;
  }
}

export const ChromeTabBar: React.FC<ChromeTabBarProps> = ({
  tabs,
  activeTabId,
  maxTabs,
  onSelectTab,
  onCloseTab,
  onNewTab,
  onNewBrowserTab,
  onBack,
  onForward,
  onRefresh,
  onGoHome,
  canGoBack,
  canGoForward,
  addressLabel,
  onAddressSubmit,
  readingMode,
  onToggleReadingMode,
  appMode,
  onToggleAppMode,
}) => {
  const [omniboxValue, setOmniboxValue] = useState(addressLabel);

  useEffect(() => {
    setOmniboxValue(addressLabel);
  }, [addressLabel]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!omniboxValue.trim()) return;
    onAddressSubmit(omniboxValue.trim());
  };

  return (
    <div className="sticky top-0 z-30 border-b border-stone-200 dark:border-stone-800 bg-stone-200/85 dark:bg-stone-950/95 backdrop-blur-sm">
      {/* Row 1: Chrome-style Horizontal Tab Strip */}
      <div className="flex items-end gap-1 px-2 sm:px-3 pt-1.5 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const isActive = tab.tabId === activeTabId;
          return (
            <div
              key={tab.tabId}
              className={`group flex items-center gap-1.5 sm:gap-2 min-w-[108px] sm:min-w-[130px] max-w-[175px] sm:max-w-[220px] pl-2.5 sm:pl-3 pr-1.5 py-1.5 min-h-[34px] rounded-t-lg text-xs transition-colors cursor-pointer select-none shrink-0 border-t border-x ${
                isActive
                  ? 'bg-[#FBF9F5] dark:bg-[#0F1412] border-stone-300 dark:border-stone-700 text-stone-900 dark:text-stone-100 font-medium shadow-xs'
                  : 'bg-stone-100/70 dark:bg-stone-900/70 border-transparent text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-900'
              }`}
              onClick={() => onSelectTab(tab.tabId)}
              onAuxClick={(e) => {
                if (e.button === 1 && tabs.length > 1) {
                  e.preventDefault();
                  onCloseTab(tab.tabId);
                }
              }}
              title={tab.title}
            >
              <span className="text-emerald-800 dark:text-emerald-400">
                {getTabIcon(tab.view)}
              </span>
              <span className="truncate flex-1">{tab.title}</span>
              {tab.hasUnsavedDraft && (
                <span
                  title="Ada draf belum disimpan"
                  className="w-2 h-2 rounded-full bg-amber-500 shrink-0"
                />
              )}
              {tabs.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onCloseTab(tab.tabId);
                  }}
                  aria-label={`Tutup tab ${tab.title}`}
                  className="p-1 rounded hover:bg-stone-300/70 dark:hover:bg-stone-700 text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 shrink-0"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          );
        })}

        <button
          type="button"
          onClick={onNewTab}
          disabled={tabs.length >= maxTabs}
          title={
            tabs.length >= maxTabs
              ? `Batas maksimum ${maxTabs} tab tercapai (ubah di Settings)`
              : 'Buka Tab Ensiklopedia Baru (+)'
          }
          aria-label="Tab Baru"
          className="mb-1 ml-0.5 p-2 rounded-lg text-stone-600 dark:text-stone-400 hover:bg-stone-300/60 dark:hover:bg-stone-800 disabled:opacity-35 shrink-0"
        >
          <Plus className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onNewBrowserTab}
          disabled={tabs.length >= maxTabs}
          title="Buka Tab Browser Web Baru"
          className="mb-1 px-2 py-1.5 rounded-lg text-[11px] font-medium inline-flex items-center gap-1 text-stone-700 dark:text-stone-300 hover:bg-stone-300/60 dark:hover:bg-stone-800 disabled:opacity-35 shrink-0"
        >
          <Globe className="w-3.5 h-3.5 text-emerald-800 dark:text-emerald-400" />
          <span className="hidden sm:inline">+ Web</span>
        </button>
      </div>

      {/* Row 2: Browser Controls + Editable Omnibox + Online/Offline Switch */}
      <div className="bg-[#FBF9F5] dark:bg-[#0F1412] px-2 sm:px-3 py-1.5 flex items-center gap-1.5 sm:gap-2 border-t border-stone-200/70 dark:border-stone-800/70">
        <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
          <button
            type="button"
            disabled={!canGoBack}
            onClick={onBack}
            title="Kembali (Riwayat Tab)"
            aria-label="Kembali"
            className="p-2 sm:p-1.5 rounded-md text-stone-700 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800 disabled:opacity-30 min-h-[36px] min-w-[36px] sm:min-h-0 sm:min-w-0 flex items-center justify-center"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={!canGoForward}
            onClick={onForward}
            title="Maju (Riwayat Tab)"
            aria-label="Maju"
            className="hidden sm:flex p-1.5 rounded-md text-stone-700 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800 disabled:opacity-30 items-center justify-center"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onRefresh}
            title="Muat ulang tampilan tab"
            aria-label="Muat ulang"
            className="hidden sm:flex p-1.5 rounded-md text-stone-700 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800 items-center justify-center"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onGoHome}
            title="Beranda Pencarian"
            aria-label="Beranda"
            className="p-2 sm:p-1.5 rounded-md text-stone-700 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800 min-h-[36px] min-w-[36px] sm:min-h-0 sm:min-w-0 flex items-center justify-center"
          >
            <Home className="w-4 h-4" />
          </button>
        </div>

        {/* Editable Omnibox (Local OSI search or https:// web URL) */}
        <form onSubmit={handleSubmit} className="flex-1 min-w-0">
          <input
            type="text"
            value={omniboxValue}
            onChange={(e) => setOmniboxValue(e.target.value)}
            onFocus={(e) => e.target.select()}
            aria-label="Bilah alamat browser dan pencarian"
            title="Ketik URL https://... untuk browsing (Mode Online) atau kata kunci untuk mencari artikel offline"
            className="w-full px-3 py-1.5 sm:py-1 min-h-[36px] sm:min-h-0 rounded-full bg-stone-100 dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 text-xs font-mono text-stone-700 dark:text-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-700/40"
          />
        </form>

        {/* Explicit User-Controlled ONLINE / OFFLINE Switch */}
        <button
          type="button"
          onClick={onToggleAppMode}
          role="switch"
          aria-checked={appMode === 'online'}
          title={
            appMode === 'online'
              ? 'Mode Aplikasi: ONLINE (Browser Web & Pengunduh Gambar Aktif). Klik untuk beralih ke OFFLINE ketat.'
              : 'Mode Aplikasi: OFFLINE Ketat (Internet diblokir). Klik untuk mengaktifkan Mode ONLINE.'
          }
          className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 py-1.5 sm:py-1 min-h-[36px] sm:min-h-0 rounded-md text-[11px] sm:text-xs font-mono font-semibold border transition-colors shrink-0 ${
            appMode === 'online'
              ? 'border-emerald-700 bg-emerald-900 text-white dark:bg-emerald-600'
              : 'border-amber-600/60 bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300'
          }`}
        >
          {appMode === 'online' ? (
            <>
              <Wifi className="w-3.5 h-3.5" />
              <span>ONLINE</span>
            </>
          ) : (
            <>
              <WifiOff className="w-3.5 h-3.5" />
              <span>OFFLINE</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onToggleReadingMode}
          title="Aktifkan/nonaktifkan Mode Baca Fokus"
          className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors shrink-0 ${
            readingMode
              ? 'border-emerald-700 bg-emerald-900 text-white dark:bg-emerald-600'
              : 'border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-900'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Mode Baca</span>
        </button>
      </div>
    </div>
  );
};

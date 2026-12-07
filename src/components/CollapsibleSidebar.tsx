import React from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  FolderTree,
  Globe,
  Info,
  ListChecks,
  Menu,
  Moon,
  Search,
  Settings,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import { ActiveView } from '../types/survival';

interface CollapsibleSidebarProps {
  activeView: ActiveView;
  collapsed: boolean;
  mobileOpen: boolean;
  isDark: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  onOpenMobile: () => void;
  onNavigate: (view: ActiveView) => void;
  onAutoHide?: () => void;
  onToggleTheme: () => void;
}

const SIDEBAR_ITEMS: {
  id: ActiveView;
  label: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'intro', label: 'Intro', icon: Compass },
  { id: 'categories', label: 'Kategori', icon: FolderTree },
  { id: 'search', label: 'Pencarian', icon: Search },
  { id: 'directory', label: 'Direktori', icon: ListChecks },
  { id: 'browser', label: 'Browser Web', icon: Globe },
  { id: 'manage', label: 'Pengelolaan', icon: ShieldCheck },
  { id: 'about', label: 'Tentang', icon: Info },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const CollapsibleSidebar: React.FC<CollapsibleSidebarProps> = ({
  activeView,
  collapsed,
  mobileOpen,
  isDark,
  onToggleCollapse,
  onCloseMobile,
  onOpenMobile,
  onNavigate,
  onAutoHide,
  onToggleTheme,
}) => {
  const isViewMatch = (itemId: ActiveView) =>
    activeView === itemId || (itemId === 'categories' && activeView === 'category-detail');

  const handleSelectNav = (targetView: ActiveView) => {
    onNavigate(targetView);
    onAutoHide?.();
    onCloseMobile();
  };

  const renderNavContent = (isCompact: boolean) => (
    <div className="flex flex-col h-full">
      {/* Brand + Collapse Header */}
      <div className="h-14 px-3 flex items-center justify-between border-b border-stone-200 dark:border-stone-800 shrink-0">
        {!isCompact && (
          <button
            type="button"
            onClick={() => handleSelectNav('home')}
            className="flex items-center gap-2 min-w-0 text-left"
          >
            <span className="w-7 h-7 rounded-lg bg-emerald-900 dark:bg-emerald-700 text-white flex items-center justify-center shrink-0">
              <BookOpen className="w-3.5 h-3.5" />
            </span>
            <span className="font-serif font-bold text-xs tracking-tight text-stone-900 dark:text-stone-100 truncate">
              OSI ENSIKLOPEDIA
            </span>
          </button>
        )}

        <button
          type="button"
          onClick={mobileOpen ? onCloseMobile : onToggleCollapse}
          title={isCompact ? 'Perluas Sidebar' : 'Ciutkan Sidebar'}
          aria-label={isCompact ? 'Perluas Sidebar' : 'Ciutkan Sidebar'}
          className="p-1.5 rounded-lg text-stone-600 dark:text-stone-400 hover:bg-stone-200/70 dark:hover:bg-stone-800 mx-auto"
        >
          {mobileOpen ? (
            <X className="w-4 h-4" />
          ) : isCompact ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Home Shortcut */}
      <div className="px-2 pt-3 pb-1">
        <button
          type="button"
          onClick={() => handleSelectNav('home')}
          title="Beranda Pencarian"
          className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-sm transition-colors ${
            activeView === 'home'
              ? 'bg-emerald-900 text-white dark:bg-emerald-700 font-medium'
              : 'text-stone-700 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800/80'
          }`}
        >
          <Search className="w-4 h-4 shrink-0" />
          {!isCompact && <span className="truncate">Beranda</span>}
        </button>
      </div>

      {/* 7 Clean Main Menus */}
      <nav aria-label="Menu Utama Sidebar" className="flex-1 px-2 py-2 space-y-1 overflow-y-auto">
        {SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isViewMatch(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectNav(item.id)}
              title={item.label}
              className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-sm transition-colors ${
                active
                  ? 'bg-emerald-900/10 dark:bg-emerald-500/15 text-emerald-900 dark:text-emerald-300 font-semibold border border-emerald-700/30 dark:border-emerald-500/30'
                  : 'text-stone-700 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800/80 border border-transparent'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {!isCompact && <span className="truncate">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Bottom Quick Theme Toggle */}
      <div className="p-2 border-t border-stone-200 dark:border-stone-800 shrink-0">
        <button
          type="button"
          onClick={onToggleTheme}
          title={isDark ? 'Mode Terang' : 'Mode Gelap'}
          className="w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-xs font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800/80"
        >
          {isDark ? (
            <Sun className="w-4 h-4 text-amber-400 shrink-0" />
          ) : (
            <Moon className="w-4 h-4 shrink-0" />
          )}
          {!isCompact && <span>{isDark ? 'Mode Terang' : 'Mode Gelap'}</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Portrait Bottom Navigation Bar (replaces overlapping floating button) */}
      <nav
        aria-label="Navigasi Bawah Ponsel"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-stone-200 dark:border-stone-800 bg-[#FBF9F5]/95 dark:bg-stone-950/95 backdrop-blur-md px-1 pt-1 pb-[max(0.35rem,env(safe-area-inset-bottom))] grid grid-cols-5 gap-0.5 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]"
      >
        {(
          [
            { id: 'home', label: 'Beranda', icon: Search },
            { id: 'categories', label: 'Kategori', icon: FolderTree },
            { id: 'search', label: 'Cari', icon: BookOpen },
            { id: 'browser', label: 'Web', icon: Globe },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const isActive =
            tab.id === 'categories'
              ? activeView === 'categories' || activeView === 'category-detail'
              : activeView === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelectNav(tab.id)}
              className={`flex flex-col items-center justify-center gap-0.5 min-h-[48px] rounded-xl text-[11px] font-medium transition-colors ${
                isActive
                  ? 'text-emerald-900 dark:text-emerald-300 bg-emerald-900/10 dark:bg-emerald-500/15 font-semibold'
                  : 'text-stone-600 dark:text-stone-400 active:bg-stone-200/70 dark:active:bg-stone-800'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate max-w-full px-1">{tab.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={onOpenMobile}
          aria-label="Buka Menu Lainnya"
          className={`flex flex-col items-center justify-center gap-0.5 min-h-[48px] rounded-xl text-[11px] font-medium transition-colors ${
            mobileOpen
              ? 'text-emerald-900 dark:text-emerald-300 bg-emerald-900/10 dark:bg-emerald-500/15 font-semibold'
              : 'text-stone-600 dark:text-stone-400 active:bg-stone-200/70 dark:active:bg-stone-800'
          }`}
        >
          <Menu className="w-4 h-4 shrink-0" />
          <span>Menu</span>
        </button>
      </nav>

      {/* Desktop Left Collapsible Rail */}
      <aside
        className={`hidden md:flex flex-col shrink-0 border-r border-stone-200 dark:border-stone-800 bg-stone-100/80 dark:bg-stone-950 transition-all duration-200 ${
          collapsed ? 'w-[56px]' : 'w-[224px]'
        }`}
      >
        {renderNavContent(collapsed)}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-64 max-w-[80vw] bg-[#FBF9F5] dark:bg-stone-950 border-r border-stone-200 dark:border-stone-800 h-full">
            {renderNavContent(false)}
          </aside>
        </div>
      )}
    </>
  );
};

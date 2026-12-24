import React, { useState, useRef, useEffect } from 'react';
import { Menu, Moon, Sun, Globe, PanelLeft, PanelRight, Check, Search, ChevronRight, ChevronLeft } from 'lucide-react';
import { AppView, Direction, LanguageCode } from '../types/encyclopedia';
import { LANGUAGES, UIStrings } from '../data/i18n';

interface HeaderProps {
  lang: LanguageCode;
  dir: Direction;
  theme: 'light' | 'dark';
  activeView: AppView;
  strings: UIStrings;
  canGoBack?: boolean;
  canGoForward?: boolean;
  onGoBack?: () => void;
  onGoForward?: () => void;
  onSelectView: (view: AppView) => void;
  onSelectLang: (lang: LanguageCode) => void;
  onToggleTheme: () => void;
  onTogglePrimaryDrawer: () => void;
  onToggleSecondaryDrawer: () => void;
  onOpenSearch?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  dir,
  theme,
  activeView,
  strings,
  canGoBack = false,
  canGoForward = false,
  onGoBack,
  onGoForward,
  onSelectView,
  onSelectLang,
  onToggleTheme,
  onTogglePrimaryDrawer,
  onToggleSecondaryDrawer,
  onOpenSearch,
}) => {
  const isAr = lang === 'ar';
  const [langOpen, setLangOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const navItems: { id: AppView; label: string }[] = [
    { id: 'landing', label: strings.nav.landing },
    { id: 'foundation', label: strings.nav.foundation },
    { id: 'volumes', label: strings.nav.volumes },
    { id: 'scholars', label: strings.nav.scholars },
    { id: 'references', label: strings.nav.references },
    { id: 'methodology', label: strings.nav.methodology },
  ];

  const currentLangObj = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];
  const BackIcon = dir === 'rtl' ? ChevronRight : ChevronLeft;
  const ForwardIcon = dir === 'rtl' ? ChevronLeft : ChevronRight;

  return (
    <header className="fixed top-0 inset-x-0 z-40 h-16 bg-paper/95 backdrop-blur-md border-b border-line transition-colors">
      <div className="h-full max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 flex items-center justify-between gap-2 sm:gap-4">
        {/* Zone 1: Index Toggle + Brand + Quiet History Back/Forward */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onTogglePrimaryDrawer}
            aria-label={strings.actions.openMenu}
            title={strings.actions.openMenu}
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-md text-ink-muted hover:text-ink hover:bg-olive-tint transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => onSelectView('landing')}
            className="font-editorial text-xl sm:text-2xl font-bold tracking-tight text-forest whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive rounded-sm px-1"
          >
            {strings.brand}
          </button>

          {(canGoBack || canGoForward) && onGoBack && onGoForward && (
            <div className="flex items-center gap-0.5 ps-1.5 sm:ps-2 ms-0.5 sm:ms-1 border-s border-line">
              <button
                type="button"
                disabled={!canGoBack}
                onClick={onGoBack}
                aria-label={isAr ? 'الرجوع للخطوة السابقة' : 'Back'}
                title={isAr ? 'السابق' : 'Back'}
                className="w-7 h-7 flex items-center justify-center rounded text-ink-muted hover:text-forest hover:bg-surface disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              >
                <BackIcon className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={!canGoForward}
                onClick={onGoForward}
                aria-label={isAr ? 'التقدم للخطوة التالية' : 'Forward'}
                title={isAr ? 'التالي' : 'Forward'}
                className="hidden sm:flex w-7 h-7 items-center justify-center rounded text-ink-muted hover:text-forest hover:bg-surface disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              >
                <ForwardIcon className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Zone 2: Clean Single-Line Navigation */}
        <nav
          aria-label={isAr ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-ink-muted"
        >
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive rounded-sm ${
                  isActive ? 'text-forest font-semibold' : 'hover:text-ink'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-1 inset-x-0 h-px bg-forest" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Search, Language Switcher, Theme & Tools Drawer */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {onOpenSearch && (
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={isAr ? 'بحث في الموسوعة' : 'Search encyclopedia'}
              title={isAr ? 'بحث في الموسوعة' : 'Search encyclopedia'}
              className="h-9 px-2.5 sm:px-3 flex items-center gap-1.5 rounded-md border border-line text-xs font-medium text-ink-muted hover:text-forest hover:bg-surface transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive"
            >
              <Search className="w-3.5 h-3.5 text-olive" />
              <span className="hidden xl:inline">{isAr ? 'بحث' : 'Search'}</span>
            </button>
          )}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setLangOpen((o) => !o)}
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              className="h-9 px-2.5 sm:px-3 flex items-center gap-1.5 rounded-md border border-line text-xs font-medium text-ink hover:bg-surface transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive"
            >
              <Globe className="w-3.5 h-3.5 text-olive" />
              <span className="hidden sm:inline">{currentLangObj.nativeName}</span>
              <span className="sm:hidden">{isAr ? 'ع' : currentLangObj.code.toUpperCase()}</span>
            </button>

            {langOpen && (
              <div
                role="listbox"
                aria-label={isAr ? 'اختيار اللغة' : 'Language selector'}
                className={`absolute top-11 ${
                  dir === 'rtl' ? 'left-0' : 'right-0'
                } w-52 bg-paper border border-line-strong rounded-md shadow-lg py-1.5 z-50`}
              >
                {LANGUAGES.map((l) => {
                  const selected = l.code === lang;
                  return (
                    <button
                      key={l.code}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        onSelectLang(l.code);
                        setLangOpen(false);
                      }}
                      className={`w-full px-3.5 py-2 flex items-center justify-between text-sm transition-colors cursor-pointer ${
                        selected
                          ? 'bg-olive-tint text-forest font-semibold'
                          : 'text-ink hover:bg-surface'
                      }`}
                    >
                      <span>{l.nativeName}</span>
                      {selected && <Check className="w-3.5 h-3.5 text-forest" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? strings.actions.themeLight : strings.actions.themeDark}
            title={theme === 'dark' ? strings.actions.themeLight : strings.actions.themeDark}
            className="w-9 h-9 flex items-center justify-center rounded-md border border-line text-ink-muted hover:text-ink hover:bg-surface transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onToggleSecondaryDrawer}
            aria-label={strings.sidebar.toolsTitle}
            title={strings.sidebar.toolsTitle}
            className="w-9 h-9 flex items-center justify-center rounded-md border border-line text-ink-muted hover:text-ink hover:bg-surface transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive"
          >
            {dir === 'rtl' ? <PanelLeft className="w-4 h-4" /> : <PanelRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};

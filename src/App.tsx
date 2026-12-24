/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { AppView, InternalLinkTarget, LanguageCode } from './types/encyclopedia';
import { LANGUAGES, UI_STRINGS } from './data/i18n';
import { Header } from './components/Header';
import { PrimarySidebar, SecondaryDrawer } from './components/Sidebars';
import { LandingView } from './components/LandingView';
import { FoundationView } from './components/FoundationView';
import { VolumesExplorer } from './components/VolumesExplorer';
import { ReferencesView } from './components/ReferencesView';
import { MethodologyView } from './components/MethodologyView';
import { ArticleReader } from './components/ArticleReader';
import { ScholarsView } from './components/ScholarsView';
import { ZahedBookReader } from './components/ZahedBookReader';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import {
  getBookmarks,
  READER_STORAGE_EVENT,
  recordLastArticleRead,
  toggleBookmark as toggleStoredBookmark,
} from './utils/readerStorage';
import { ARTICLE_BY_ID } from './data/volumes';

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem('zahed_lang') as LanguageCode | null;
      return saved && LANGUAGES.some((l) => l.code === saved) ? saved : 'ar';
    } catch {
      return 'ar';
    }
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      return localStorage.getItem('zahed_theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [activeView, setActiveView] = useState<AppView>('landing');
  const [selectedVolumeId, setSelectedVolumeId] = useState<string | null>(null);
  const [selectedScholarId, setSelectedScholarId] = useState<string | null>(null);
  const [selectedWorkId, setSelectedWorkId] = useState<string | null>(null);
  const [focusedRefId, setFocusedRefId] = useState<string | null>(null);
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);
  const [primaryOpen, setPrimaryOpen] = useState(false);
  const [secondaryOpen, setSecondaryOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bookReaderState, setBookReaderState] = useState<{ volumeId: string; articleId?: string | null } | null>(null);

  const [bookmarks, setBookmarks] = useState<string[]>(() => getBookmarks());
  const [lastReadId, setLastReadId] = useState<string | null>(() => {
    try {
      return localStorage.getItem('zahed_last_read');
    } catch {
      return null;
    }
  });

  const langObj = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];
  const dir = langObj.dir;
  const strings = UI_STRINGS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      localStorage.setItem('zahed_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang, dir]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('zahed_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const syncBookmarks = () => setBookmarks(getBookmarks());
    window.addEventListener(READER_STORAGE_EVENT, syncBookmarks);
    window.addEventListener('storage', syncBookmarks);
    return () => {
      window.removeEventListener(READER_STORAGE_EVENT, syncBookmarks);
      window.removeEventListener('storage', syncBookmarks);
    };
  }, []);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        !searchOpen &&
        !bookReaderState &&
        (e.target as HTMLElement)?.tagName !== 'INPUT' &&
        (e.target as HTMLElement)?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, [searchOpen, bookReaderState]);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectView = (view: AppView) => {
    setActiveArticleId(null);
    setActiveView(view);
    if (view !== 'volumes') {
      setSelectedVolumeId(null);
    }
    if (view !== 'scholars') {
      setSelectedScholarId(null);
      setSelectedWorkId(null);
    }
    if (view !== 'references') {
      setFocusedRefId(null);
    }
    scrollTop();
  };

  const handleOpenReference = (refId?: string) => {
    setActiveArticleId(null);
    setBookReaderState(null);
    setFocusedRefId(refId || null);
    setActiveView('references');
    if (!refId) scrollTop();
  };

  const handleJumpToVolume = (volumeId: string) => {
    setActiveArticleId(null);
    setSelectedVolumeId(volumeId);
    setActiveView('volumes');
    scrollTop();
  };

  const handleOpenScholar = (scholarId: string) => {
    setActiveArticleId(null);
    setSelectedWorkId(null);
    setSelectedScholarId(scholarId);
    setActiveView('scholars');
    scrollTop();
  };

  const handleOpenWork = (workId: string) => {
    setActiveArticleId(null);
    setSelectedWorkId(workId);
    setActiveView('scholars');
    scrollTop();
  };

  const handleOpenArticle = (articleId: string) => {
    setActiveArticleId(articleId);
    setActiveView('volumes');
    setLastReadId(articleId);
    recordLastArticleRead(articleId, ARTICLE_BY_ID[articleId]?.volumeId);
    scrollTop();
  };

  const handleToggleBookmark = (bookmarkId: string) => {
    const next = toggleStoredBookmark(bookmarkId);
    setBookmarks(next);
  };

  const handleOpenBookReader = (volumeId: string, articleId?: string | null) => {
    setBookReaderState({ volumeId, articleId: articleId || null });
  };

  const handleInternalNavigate = (target: InternalLinkTarget) => {
    setBookReaderState(null);
    if (target.type === 'article' && target.articleId) {
      handleOpenArticle(target.articleId);
    } else if (target.type === 'book_page' && target.volumeId) {
      setBookReaderState({ volumeId: target.volumeId, articleId: target.articleId || null });
    } else if (target.type === 'work' && target.workId) {
      handleOpenWork(target.workId);
    } else if (target.type === 'scholar' && target.scholarId) {
      handleOpenScholar(target.scholarId);
    } else if (target.type === 'reference') {
      handleOpenReference(target.referenceId || target.id);
    } else if (target.type === 'volume' && target.volumeId) {
      handleJumpToVolume(target.volumeId);
    } else if (target.type === 'book' && target.volumeId) {
      handleJumpToVolume(target.volumeId);
    }
  };

  // Pin primary index sidebar on desktop for internal archive/reading views; slide over on landing page
  const desktopPinned = activeView !== 'landing' || activeArticleId !== null;
  const mainPadClass = desktopPinned
    ? dir === 'rtl'
      ? 'lg:pr-80'
      : 'lg:pl-80'
    : '';

  return (
    <div className="min-h-screen bg-canvas text-ink transition-colors flex flex-col">
      <Header
        lang={lang}
        dir={dir}
        theme={theme}
        activeView={activeView}
        strings={strings}
        onSelectView={handleSelectView}
        onSelectLang={(nextLang) => setLang(nextLang)}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onTogglePrimaryDrawer={() => setPrimaryOpen((o) => !o)}
        onToggleSecondaryDrawer={() => setSecondaryOpen((o) => !o)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <PrimarySidebar
        open={primaryOpen}
        desktopPinned={desktopPinned}
        dir={dir}
        lang={lang}
        activeView={activeView}
        selectedVolumeId={selectedVolumeId}
        bookmarks={bookmarks}
        lastReadId={lastReadId}
        strings={strings}
        onClose={() => setPrimaryOpen(false)}
        onSelectView={handleSelectView}
        onJumpToVolume={handleJumpToVolume}
        onOpenArticle={handleOpenArticle}
        onOpenWork={handleOpenWork}
        onOpenBookReader={(volId, artId) => handleOpenBookReader(volId, artId)}
      />

      <SecondaryDrawer
        open={secondaryOpen}
        dir={dir}
        lang={lang}
        strings={strings}
        onClose={() => setSecondaryOpen(false)}
        onSelectView={handleSelectView}
      />

      <main className={`flex-1 pt-16 transition-[padding] duration-200 ${mainPadClass}`}>
        {/* Subtle honest localization notice for the 7 non-AR/EN UI languages */}
        {langObj.contentNote && (
          <div className="bg-surface border-b border-line px-4 sm:px-6 py-2.5 text-center text-xs text-ink-muted">
            {langObj.contentNote}
          </div>
        )}

        {activeArticleId ? (
          <ArticleReader
            articleId={activeArticleId}
            lang={lang}
            dir={dir}
            strings={strings}
            bookmarks={bookmarks}
            isBookmarked={bookmarks.includes(activeArticleId)}
            onToggleBookmark={handleToggleBookmark}
            onBack={() => setActiveArticleId(null)}
            onOpenArticle={handleOpenArticle}
            onJumpToVolume={handleJumpToVolume}
            onOpenScholar={handleOpenScholar}
            onOpenWork={handleOpenWork}
            onOpenBookReader={(volId, artId) => handleOpenBookReader(volId, artId)}
            onOpenReference={(refId) => handleOpenReference(refId)}
          />
        ) : activeView === 'landing' ? (
          <LandingView
            lang={lang}
            dir={dir}
            strings={strings}
            onSelectView={handleSelectView}
            onJumpToVolume={handleJumpToVolume}
            onOpenArticle={handleOpenArticle}
            onOpenBookReader={(volId, artId) => handleOpenBookReader(volId, artId)}
          />
        ) : activeView === 'foundation' ? (
          <FoundationView
            lang={lang}
            strings={strings}
            onOpenArticle={handleOpenArticle}
          />
        ) : activeView === 'volumes' ? (
          <VolumesExplorer
            lang={lang}
            dir={dir}
            strings={strings}
            selectedVolumeId={selectedVolumeId}
            bookmarks={bookmarks}
            onSelectVolume={setSelectedVolumeId}
            onOpenArticle={handleOpenArticle}
            onOpenBookReader={(volId, artId) => handleOpenBookReader(volId, artId)}
          />
        ) : activeView === 'scholars' ? (
          <ScholarsView
            lang={lang}
            dir={dir}
            strings={strings}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
            initialScholarId={selectedScholarId}
            initialWorkId={selectedWorkId}
            onClearInitialWork={() => setSelectedWorkId(null)}
            onJumpToVolume={handleJumpToVolume}
            onOpenArticle={handleOpenArticle}
            onOpenReferences={(refId) => handleOpenReference(refId)}
          />
        ) : activeView === 'references' ? (
          <ReferencesView
            lang={lang}
            strings={strings}
            focusRefId={focusedRefId}
            onJumpToVolume={handleJumpToVolume}
            onOpenScholar={handleOpenScholar}
          />
        ) : (
          <MethodologyView
            lang={lang}
            strings={strings}
            onOpenArticle={handleOpenArticle}
          />
        )}

        {/* Quiet Editorial Footer */}
        <footer className="mt-12 border-t border-line bg-paper">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="font-editorial text-lg font-bold text-forest">
                {strings.misc.footerCopyright}
              </div>
              <p className="text-xs text-ink-subtle">{strings.misc.footerNote}</p>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs text-ink-muted">
              <button
                type="button"
                onClick={() => handleSelectView('landing')}
                className="hover:text-forest transition-colors cursor-pointer"
              >
                {strings.nav.landing}
              </button>
              <button
                type="button"
                onClick={() => handleSelectView('foundation')}
                className="hover:text-forest transition-colors cursor-pointer"
              >
                {strings.nav.foundation}
              </button>
              <button
                type="button"
                onClick={() => handleSelectView('volumes')}
                className="hover:text-forest transition-colors cursor-pointer"
              >
                {strings.nav.volumes}
              </button>
              <button
                type="button"
                onClick={() => handleSelectView('scholars')}
                className="hover:text-forest transition-colors cursor-pointer"
              >
                {strings.nav.scholars}
              </button>
              <button
                type="button"
                onClick={() => handleSelectView('references')}
                className="hover:text-forest transition-colors cursor-pointer"
              >
                {strings.nav.references}
              </button>
              <button
                type="button"
                onClick={() => handleSelectView('methodology')}
                className="hover:text-forest transition-colors cursor-pointer"
              >
                {strings.nav.methodology}
              </button>
            </div>
          </div>
        </footer>
      </main>

      <GlobalSearchModal
        open={searchOpen}
        lang={lang}
        dir={dir}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleInternalNavigate}
      />

      {bookReaderState && (
        <ZahedBookReader
          volumeId={bookReaderState.volumeId}
          initialArticleId={bookReaderState.articleId}
          lang={lang}
          dir={dir}
          bookmarks={bookmarks}
          onToggleBookmark={handleToggleBookmark}
          onClose={() => setBookReaderState(null)}
          onChangeVolume={(nextVolId, targetArtId) =>
            setBookReaderState({ volumeId: nextVolId, articleId: targetArtId || null })
          }
          onOpenScholar={(schId) => {
            setBookReaderState(null);
            handleOpenScholar(schId);
          }}
          onOpenWork={(wId) => {
            setBookReaderState(null);
            handleOpenWork(wId);
          }}
          onOpenReference={(refId) => {
            handleOpenReference(refId);
          }}
        />
      )}
    </div>
  );
}

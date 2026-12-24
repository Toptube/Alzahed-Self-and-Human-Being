/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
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
import { WORK_BY_ID } from './data/scholars';
import { forceScrollTop } from './utils/scrollHelpers';

export interface ReadingWorkState {
  workId: string;
  chapterIdx?: number;
  pageIdx?: number;
  resume?: boolean;
}

interface NavSnapshot {
  activeView: AppView;
  selectedVolumeId: string | null;
  selectedBookId: string | null;
  selectedScholarId: string | null;
  selectedWorkId: string | null;
  readingWorkState: ReadingWorkState | null;
  focusedRefId: string | null;
  activeArticleId: string | null;
  bookReaderState: { volumeId: string; articleId?: string | null } | null;
}

const INITIAL_NAV: NavSnapshot = {
  activeView: 'landing',
  selectedVolumeId: null,
  selectedBookId: null,
  selectedScholarId: null,
  selectedWorkId: null,
  readingWorkState: null,
  focusedRefId: null,
  activeArticleId: null,
  bookReaderState: null,
};

function snapshotsEqual(a: NavSnapshot, b: NavSnapshot): boolean {
  return (
    a.activeView === b.activeView &&
    a.selectedVolumeId === b.selectedVolumeId &&
    a.selectedBookId === b.selectedBookId &&
    a.selectedScholarId === b.selectedScholarId &&
    a.selectedWorkId === b.selectedWorkId &&
    (a.readingWorkState?.workId ?? null) === (b.readingWorkState?.workId ?? null) &&
    (a.readingWorkState?.chapterIdx ?? null) === (b.readingWorkState?.chapterIdx ?? null) &&
    (a.readingWorkState?.pageIdx ?? null) === (b.readingWorkState?.pageIdx ?? null) &&
    (a.readingWorkState?.resume ?? false) === (b.readingWorkState?.resume ?? false) &&
    a.focusedRefId === b.focusedRefId &&
    a.activeArticleId === b.activeArticleId &&
    (a.bookReaderState?.volumeId ?? null) === (b.bookReaderState?.volumeId ?? null) &&
    (a.bookReaderState?.articleId ?? null) === (b.bookReaderState?.articleId ?? null)
  );
}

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

  const [nav, setNav] = useState<NavSnapshot>(INITIAL_NAV);
  const [historyStack, setHistoryStack] = useState<NavSnapshot[]>([INITIAL_NAV]);
  const [historyIdx, setHistoryIdx] = useState<number>(0);
  const historyIdxRef = useRef(0);
  historyIdxRef.current = historyIdx;
  const ignoreNextPopRef = useRef(false);

  const [primaryOpen, setPrimaryOpen] = useState(false);
  const [secondaryOpen, setSecondaryOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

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

  const scrollTopImmediate = useCallback(() => {
    forceScrollTop();
  }, []);

  /**
   * Push a clean single-view navigation snapshot synchronized with browser history
   * so Back/Forward moves step-by-step inside the encyclopedia instead of leaving the page.
   */
  const navigateTo = useCallback(
    (next: NavSnapshot, opts?: { skipScroll?: boolean; replace?: boolean }) => {
      setPrimaryOpen(false);
      setSecondaryOpen(false);

      setNav((curr) => {
        if (snapshotsEqual(curr, next)) return curr;
        return next;
      });

      setHistoryStack((prev) => {
        const currentIdx = historyIdxRef.current;
        const currSnap = prev[currentIdx];
        if (currSnap && snapshotsEqual(currSnap, next)) return prev;

        if (opts?.replace) {
          const copy = [...prev];
          copy[currentIdx] = next;
          try {
            window.history.replaceState({ zahedIdx: currentIdx, zahedSnap: next }, '');
          } catch {
            // ignore history API restrictions
          }
          return copy;
        }

        const nextStack = [...prev.slice(0, currentIdx + 1), next];
        const nextIdx = nextStack.length - 1;
        historyIdxRef.current = nextIdx;
        setHistoryIdx(nextIdx);
        try {
          window.history.pushState({ zahedIdx: nextIdx, zahedSnap: next }, '');
        } catch {
          // ignore history API restrictions
        }
        return nextStack;
      });

      if (!opts?.skipScroll) {
        scrollTopImmediate();
      }
    },
    [scrollTopImmediate]
  );

  // Initialize browser history entry once & handle browser/mobile Back/Forward
  useEffect(() => {
    try {
      window.history.replaceState({ zahedIdx: 0, zahedSnap: INITIAL_NAV }, '');
    } catch {
      // ignore
    }
    const onPopState = (e: PopStateEvent) => {
      const state = e.state as { zahedIdx?: number; zahedSnap?: NavSnapshot } | null;
      if (!state?.zahedSnap) return;
      const idx = typeof state.zahedIdx === 'number' ? state.zahedIdx : 0;
      if (ignoreNextPopRef.current) {
        ignoreNextPopRef.current = false;
        if (idx === historyIdxRef.current) return;
      }
      setNav(state.zahedSnap);
      setHistoryIdx(idx);
      historyIdxRef.current = idx;
      setPrimaryOpen(false);
      setSecondaryOpen(false);
      scrollTopImmediate();
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [scrollTopImmediate]);

  const canGoBack = historyIdx > 0;
  const canGoForward = historyIdx < historyStack.length - 1;

  const handleGoBack = useCallback(() => {
    if (historyIdxRef.current <= 0) return;
    const targetIdx = historyIdxRef.current - 1;
    const target = historyStack[targetIdx];
    if (!target) return;
    historyIdxRef.current = targetIdx;
    setHistoryIdx(targetIdx);
    setNav(target);
    setPrimaryOpen(false);
    setSecondaryOpen(false);
    scrollTopImmediate();
    try {
      ignoreNextPopRef.current = true;
      window.history.back();
    } catch {
      ignoreNextPopRef.current = false;
    }
  }, [historyStack, scrollTopImmediate]);

  const handleGoForward = useCallback(() => {
    if (historyIdxRef.current >= historyStack.length - 1) return;
    const targetIdx = historyIdxRef.current + 1;
    const target = historyStack[targetIdx];
    if (!target) return;
    historyIdxRef.current = targetIdx;
    setHistoryIdx(targetIdx);
    setNav(target);
    setPrimaryOpen(false);
    setSecondaryOpen(false);
    scrollTopImmediate();
    try {
      ignoreNextPopRef.current = true;
      window.history.forward();
    } catch {
      ignoreNextPopRef.current = false;
    }
  }, [historyStack, scrollTopImmediate]);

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
        !nav.bookReaderState &&
        (e.target as HTMLElement)?.tagName !== 'INPUT' &&
        (e.target as HTMLElement)?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, [searchOpen, nav.bookReaderState]);

  const handleSelectView = (view: AppView) => {
    navigateTo({
      activeView: view,
      selectedVolumeId: null,
      selectedBookId: null,
      selectedScholarId: null,
      selectedWorkId: null,
      readingWorkState: null,
      focusedRefId: null,
      activeArticleId: null,
      bookReaderState: null,
    });
  };

  const handleOpenReference = (refId?: string) => {
    navigateTo(
      {
        activeView: 'references',
        selectedVolumeId: null,
        selectedBookId: null,
        selectedScholarId: null,
        selectedWorkId: null,
        readingWorkState: null,
        focusedRefId: refId || null,
        activeArticleId: null,
        bookReaderState: null,
      },
      { skipScroll: Boolean(refId) }
    );
  };

  const handleJumpToVolume = (volumeId: string, bookId?: string | null) => {
    navigateTo({
      activeView: 'volumes',
      selectedVolumeId: volumeId,
      selectedBookId: bookId || null,
      selectedScholarId: null,
      selectedWorkId: null,
      readingWorkState: null,
      focusedRefId: null,
      activeArticleId: null,
      bookReaderState: null,
    });
  };

  const handleOpenScholarLibrary = useCallback(() => {
    navigateTo({
      activeView: 'scholars',
      selectedVolumeId: null,
      selectedBookId: null,
      selectedScholarId: null,
      selectedWorkId: null,
      readingWorkState: null,
      focusedRefId: null,
      activeArticleId: null,
      bookReaderState: null,
    });
  }, [navigateTo]);

  const handleOpenScholar = useCallback(
    (scholarId: string) => {
      navigateTo({
        activeView: 'scholars',
        selectedVolumeId: null,
        selectedBookId: null,
        selectedScholarId: scholarId,
        selectedWorkId: null,
        readingWorkState: null,
        focusedRefId: null,
        activeArticleId: null,
        bookReaderState: null,
      });
    },
    [navigateTo]
  );

  const handleOpenWork = useCallback(
    (workId: string) => {
      const work = WORK_BY_ID[workId];
      navigateTo({
        activeView: 'scholars',
        selectedVolumeId: null,
        selectedBookId: null,
        selectedScholarId: work?.scholarId || null,
        selectedWorkId: workId,
        readingWorkState: null,
        focusedRefId: null,
        activeArticleId: null,
        bookReaderState: null,
      });
    },
    [navigateTo]
  );

  const handleReadWork = useCallback(
    (workId: string, opts?: { chapterIdx?: number; pageIdx?: number; resume?: boolean }) => {
      const work = WORK_BY_ID[workId];
      navigateTo({
        activeView: 'scholars',
        selectedVolumeId: null,
        selectedBookId: null,
        selectedScholarId: work?.scholarId || null,
        selectedWorkId: workId,
        readingWorkState: {
          workId,
          chapterIdx: opts?.chapterIdx,
          pageIdx: opts?.pageIdx,
          resume: opts?.resume,
        },
        focusedRefId: null,
        activeArticleId: null,
        bookReaderState: null,
      });
    },
    [navigateTo]
  );

  const handleOpenArticle = (articleId: string) => {
    setLastReadId(articleId);
    const art = ARTICLE_BY_ID[articleId];
    recordLastArticleRead(articleId, art?.volumeId);
    navigateTo({
      activeView: 'volumes',
      selectedVolumeId: art?.volumeId || nav.selectedVolumeId,
      selectedBookId: art?.bookId || null,
      selectedScholarId: null,
      selectedWorkId: null,
      readingWorkState: null,
      focusedRefId: null,
      activeArticleId: articleId,
      bookReaderState: null,
    });
  };

  const handleToggleBookmark = (bookmarkId: string) => {
    const next = toggleStoredBookmark(bookmarkId);
    setBookmarks(next);
  };

  const handleOpenBookReader = (volumeId: string, articleId?: string | null) => {
    navigateTo(
      {
        ...nav,
        bookReaderState: { volumeId, articleId: articleId || null },
      },
      { skipScroll: true }
    );
  };

  const handleCloseBookReader = () => {
    navigateTo(
      {
        ...nav,
        bookReaderState: null,
      },
      { skipScroll: true }
    );
  };

  const handleInternalNavigate = (target: InternalLinkTarget) => {
    if (target.type === 'article' && target.articleId) {
      handleOpenArticle(target.articleId);
    } else if (target.type === 'book_page' && target.volumeId) {
      handleOpenBookReader(target.volumeId, target.articleId || null);
    } else if (target.type === 'work' && target.workId) {
      handleOpenWork(target.workId);
    } else if (target.type === 'scholar' && target.scholarId) {
      handleOpenScholar(target.scholarId);
    } else if (target.type === 'reference') {
      handleOpenReference(target.referenceId || target.id);
    } else if (target.type === 'volume' && target.volumeId) {
      handleJumpToVolume(target.volumeId);
    } else if (target.type === 'book' && target.volumeId) {
      handleJumpToVolume(target.volumeId, target.bookId || target.id);
    }
  };

  const handleSelectVolume = useCallback(
    (volId: string | null) => {
      navigateTo({
        ...nav,
        activeView: 'volumes',
        activeArticleId: null,
        selectedVolumeId: volId,
        selectedBookId: null,
      });
    },
    [nav, navigateTo]
  );

  // Pin primary index sidebar on desktop for internal archive/reading views; slide over on landing page
  const desktopPinned = nav.activeView !== 'landing' || nav.activeArticleId !== null;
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
        activeView={nav.activeView}
        strings={strings}
        canGoBack={canGoBack}
        canGoForward={canGoForward}
        onGoBack={handleGoBack}
        onGoForward={handleGoForward}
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
        activeView={nav.activeView}
        selectedVolumeId={nav.selectedVolumeId}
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
        {/* Subtle localization notice for the 7 non-AR/EN UI languages */}
        {langObj.contentNote && (
          <div className="bg-surface border-b border-line px-4 sm:px-6 py-2.5 text-center text-xs text-ink-muted">
            {langObj.contentNote}
          </div>
        )}

        {nav.activeArticleId ? (
          <ArticleReader
            articleId={nav.activeArticleId}
            lang={lang}
            dir={dir}
            strings={strings}
            bookmarks={bookmarks}
            isBookmarked={bookmarks.includes(nav.activeArticleId)}
            onToggleBookmark={handleToggleBookmark}
            onBack={() =>
              navigateTo({
                activeView: 'volumes',
                selectedVolumeId: ARTICLE_BY_ID[nav.activeArticleId!]?.volumeId || nav.selectedVolumeId,
                selectedBookId: ARTICLE_BY_ID[nav.activeArticleId!]?.bookId || null,
                selectedScholarId: null,
                selectedWorkId: null,
                readingWorkState: null,
                focusedRefId: null,
                activeArticleId: null,
                bookReaderState: null,
              })
            }
            onOpenArticle={handleOpenArticle}
            onJumpToVolume={handleJumpToVolume}
            onOpenScholar={handleOpenScholar}
            onOpenWork={handleOpenWork}
            onOpenBookReader={(volId, artId) => handleOpenBookReader(volId, artId)}
            onOpenReference={(refId) => handleOpenReference(refId)}
          />
        ) : nav.activeView === 'landing' ? (
          <LandingView
            lang={lang}
            dir={dir}
            strings={strings}
            lastReadId={lastReadId}
            onSelectView={handleSelectView}
            onJumpToVolume={handleJumpToVolume}
            onOpenArticle={handleOpenArticle}
            onOpenBookReader={(volId, artId) => handleOpenBookReader(volId, artId)}
          />
        ) : nav.activeView === 'foundation' ? (
          <FoundationView
            lang={lang}
            strings={strings}
            onOpenArticle={handleOpenArticle}
          />
        ) : nav.activeView === 'volumes' ? (
          <VolumesExplorer
            lang={lang}
            dir={dir}
            strings={strings}
            selectedVolumeId={nav.selectedVolumeId}
            selectedBookId={nav.selectedBookId}
            bookmarks={bookmarks}
            onSelectVolume={handleSelectVolume}
            onOpenArticle={handleOpenArticle}
            onOpenBookReader={(volId, artId) => handleOpenBookReader(volId, artId)}
          />
        ) : nav.activeView === 'scholars' ? (
          <ScholarsView
            lang={lang}
            dir={dir}
            strings={strings}
            bookmarks={bookmarks}
            selectedScholarId={nav.selectedScholarId}
            selectedWorkId={nav.selectedWorkId}
            readingWorkState={nav.readingWorkState}
            onToggleBookmark={handleToggleBookmark}
            onBackToLibrary={handleOpenScholarLibrary}
            onOpenScholar={handleOpenScholar}
            onOpenWork={handleOpenWork}
            onReadWork={handleReadWork}
            onJumpToVolume={handleJumpToVolume}
            onOpenArticle={handleOpenArticle}
            onOpenReferences={(refId) => handleOpenReference(refId)}
          />
        ) : nav.activeView === 'references' ? (
          <ReferencesView
            lang={lang}
            strings={strings}
            focusRefId={nav.focusedRefId}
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

      {nav.bookReaderState && (
        <ZahedBookReader
          volumeId={nav.bookReaderState.volumeId}
          initialArticleId={nav.bookReaderState.articleId}
          lang={lang}
          dir={dir}
          bookmarks={bookmarks}
          onToggleBookmark={handleToggleBookmark}
          onClose={handleCloseBookReader}
          onChangeVolume={(nextVolId, targetArtId) =>
            navigateTo({
              ...nav,
              bookReaderState: { volumeId: nextVolId, articleId: targetArtId || null },
            })
          }
          onOpenScholar={(schId) => handleOpenScholar(schId)}
          onOpenWork={(wId) => handleOpenWork(wId)}
          onOpenReference={(refId) => handleOpenReference(refId)}
        />
      )}
    </div>
  );
}

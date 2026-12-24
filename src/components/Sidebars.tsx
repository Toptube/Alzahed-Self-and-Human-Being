import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Bookmark, Download, BookOpen, History, ChevronDown, Library } from 'lucide-react';
import { AppView, Direction, LanguageCode, ScholarCategory, SourceClass } from '../types/encyclopedia';
import { UIStrings } from '../data/i18n';
import { ARTICLE_BY_ID, ENCYCLOPEDIA_STATS, VOLUMES, exportTaxonomySchemaJson } from '../data/volumes';
import { SCHOLARS_DB, SCHOLAR_WORKS_DB, WORK_BY_ID } from '../data/scholars';
import { extractWorkIdFromBookmark, isWorkBookmarkId } from '../utils/readerStorage';
import { useBodyScrollLock } from '../utils/scrollHelpers';
import {
  cleanVolumeTitle,
  formatCompactFraction,
  formatNumber,
  formatScholarCategoryLabel,
  formatSourceClassLabel,
  formatVolumeLabel,
} from '../utils/editorialPresenter';

interface PrimarySidebarProps {
  open: boolean;
  desktopPinned: boolean;
  dir: Direction;
  lang: LanguageCode;
  activeView: AppView;
  selectedVolumeId: string | null;
  bookmarks: string[];
  lastReadId: string | null;
  strings: UIStrings;
  onClose: () => void;
  onSelectView: (view: AppView) => void;
  onJumpToVolume: (volumeId: string) => void;
  onOpenArticle: (articleId: string) => void;
  onOpenWork?: (workId: string) => void;
  onOpenBookReader?: (volumeId: string, articleId?: string) => void;
}

export const PrimarySidebar: React.FC<PrimarySidebarProps> = ({
  open,
  desktopPinned,
  dir,
  lang,
  activeView,
  selectedVolumeId,
  bookmarks,
  lastReadId,
  strings,
  onClose,
  onSelectView,
  onJumpToVolume,
  onOpenArticle,
  onOpenWork,
  onOpenBookReader,
}) => {
  const isAr = lang === 'ar';
  const [openScholarCat, setOpenScholarCat] = useState<ScholarCategory | null>(null);
  const [openVolAccordion, setOpenVolAccordion] = useState<string | null>(selectedVolumeId || 'M01');
  const sidePosition = dir === 'rtl' ? 'right-0 border-l' : 'left-0 border-r';
  const closedTransform = dir === 'rtl' ? 'translate-x-full' : '-translate-x-full';

  const navItems: { id: AppView; label: string }[] = [
    { id: 'landing', label: strings.nav.landing },
    { id: 'foundation', label: strings.nav.foundation },
    { id: 'volumes', label: strings.nav.volumes },
    { id: 'scholars', label: strings.nav.scholars },
    { id: 'references', label: strings.nav.references },
    { id: 'methodology', label: strings.nav.methodology },
  ];

  const lastReadArticle = lastReadId ? ARTICLE_BY_ID[lastReadId] : null;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useBodyScrollLock(open);

  const drawerContent = (
    <>
      {open && (
        <div
          className={`fixed inset-0 h-[100dvh] z-50 bg-black/40 backdrop-blur-[1px] ${
            desktopPinned ? 'lg:hidden' : ''
          }`}
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label={strings.sidebar.indexTitle}
        dir={dir}
        className={`fixed top-0 h-[100dvh] ${
          desktopPinned ? 'lg:top-16 lg:h-[calc(100dvh-4rem)] lg:z-30' : 'lg:top-16 lg:h-[calc(100dvh-4rem)]'
        } ${sidePosition} z-[60] w-80 max-w-[88vw] bg-surface border-line flex flex-col shadow-2xl lg:shadow-none transition-transform duration-200 ease-out ${
          open ? 'translate-x-0' : `${closedTransform} ${desktopPinned ? 'lg:translate-x-0' : ''}`
        }`}
      >
        <div className="px-5 py-4 border-b border-line flex items-center justify-between gap-2 shrink-0">
          <div className="min-w-0">
            <h2 className="font-editorial text-lg font-bold text-forest leading-tight">
              {strings.sidebar.indexTitle}
            </h2>
            <p className="text-[11px] text-ink-subtle mt-1">
              {isAr
                ? `${formatNumber(ENCYCLOPEDIA_STATS.volumes, 'ar')} مجلدات · ${formatNumber(ENCYCLOPEDIA_STATS.books, 'ar')} كتابًا · ${formatNumber(ENCYCLOPEDIA_STATS.articles, 'ar')} مدخلًا`
                : `${ENCYCLOPEDIA_STATS.volumes} volumes · ${ENCYCLOPEDIA_STATS.books} books · ${ENCYCLOPEDIA_STATS.articles} entries`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={strings.actions.closeMenu}
            className="w-8 h-8 flex items-center justify-center rounded-md text-ink-muted hover:text-ink hover:bg-paper transition-colors lg:hidden cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 space-y-6">
          {/* Mobile Navigation Links */}
          <div className="lg:hidden space-y-1 border-b border-line pb-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectView(item.id);
                  onClose();
                }}
                className={`w-full px-3 py-2 rounded-md text-sm text-start transition-colors cursor-pointer ${
                  activeView === item.id
                    ? 'bg-olive-tint text-forest font-semibold'
                    : 'text-ink-muted hover:text-ink hover:bg-paper'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Resume Last Read — Human Title Only */}
          {lastReadArticle && (
            <div className="border-b border-line pb-4">
              <div className="flex items-center gap-1.5 text-xs font-medium text-ink-subtle mb-2">
                <History className="w-3.5 h-3.5 text-olive" />
                <span>{strings.sidebar.recentReading}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onOpenArticle(lastReadArticle.id);
                  onClose();
                }}
                className="w-full p-3 rounded-md bg-paper border border-line hover:border-olive text-start transition-colors cursor-pointer space-y-1"
              >
                <div className="text-[11px] text-olive">
                  {formatVolumeLabel(lastReadArticle.volumeId, lang)}
                </div>
                <div className="text-sm font-medium text-ink line-clamp-2 leading-snug">
                  {isAr ? lastReadArticle.titleAr : lastReadArticle.titleEn}
                </div>
              </button>
            </div>
          )}

          {/* Ten Volumes Hierarchy — Clean Single-Open Accordion */}
          <div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-ink-subtle mb-2.5 px-1">
              <BookOpen className="w-3.5 h-3.5 text-olive" />
              <span>{isAr ? 'مجلدات الموسوعة العشرة' : 'The Ten Volumes'}</span>
            </div>
            <div className="space-y-1">
              {VOLUMES.map((vol) => {
                const count = vol.books.reduce((acc, b) => acc + b.articles.length, 0);
                const authored = vol.books.reduce(
                  (acc, b) => acc + b.articles.filter((a) => a.hasFullSample).length,
                  0
                );
                const active = activeView === 'volumes' && selectedVolumeId === vol.id;
                const expanded = openVolAccordion === vol.id;
                const cleanTitle = cleanVolumeTitle(isAr ? vol.titleAr : vol.titleEn, vol.id, lang);
                const volLabel = formatVolumeLabel(vol.id, lang);

                return (
                  <div key={vol.id} className="rounded-md border border-transparent hover:border-line/70 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenVolAccordion((prev) => (prev === vol.id ? null : vol.id))}
                      aria-expanded={expanded}
                      className={`w-full px-2.5 py-2.5 flex items-center justify-between gap-2 text-start transition-colors cursor-pointer ${
                        active
                          ? 'bg-olive-tint text-forest font-semibold'
                          : 'text-ink-muted hover:text-ink hover:bg-paper/80'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] text-olive font-medium">{volLabel}</div>
                        <div className="text-xs leading-snug text-ink line-clamp-1 mt-0.5">{cleanTitle}</div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {authored > 0 && (
                          <span className="text-[10px] text-forest font-medium whitespace-nowrap">
                            {formatCompactFraction(authored, count, lang)}
                          </span>
                        )}
                        <ChevronDown
                          className={`w-3.5 h-3.5 text-ink-subtle transition-transform ${
                            expanded ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                    </button>

                    {expanded && (
                      <div className="px-2.5 pb-2.5 pt-1.5 bg-paper/70 border-t border-line/60 space-y-2">
                        <div className="flex items-center gap-1.5">
                          {onOpenBookReader && (
                            <button
                              type="button"
                              onClick={() => {
                                onOpenBookReader(vol.id);
                                onClose();
                              }}
                              className="flex-1 py-1.5 px-2 rounded bg-forest text-accent-fg text-[11px] font-medium hover:opacity-90 cursor-pointer"
                            >
                              {isAr ? 'قراءة ككتاب' : 'Read Book'}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              onJumpToVolume(vol.id);
                              onClose();
                            }}
                            className="flex-1 py-1.5 px-2 rounded border border-line bg-paper text-[11px] text-ink hover:border-forest cursor-pointer"
                          >
                            {isAr ? 'تصفّح الفهرس' : 'Browse Index'}
                          </button>
                        </div>

                        {/* Books nested inside the expanded volume */}
                        <ul className="space-y-0.5 border-s border-line ps-2.5">
                          {vol.books.map((book) => {
                            const firstArt = book.articles[0];
                            return (
                              <li key={book.id}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (firstArt) onOpenArticle(firstArt.id);
                                    else onJumpToVolume(vol.id);
                                    onClose();
                                  }}
                                  className="w-full py-1 px-1.5 rounded text-start text-[11px] text-ink-muted hover:text-forest hover:bg-surface transition-colors line-clamp-1 cursor-pointer"
                                >
                                  {isAr ? book.titleAr : book.titleEn}
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Standalone Scholar Library — Independent browsing path */}
          <div className="border-t border-line pt-4">
            <div className="flex items-center justify-between px-1 mb-2.5">
              <button
                type="button"
                onClick={() => {
                  onSelectView('scholars');
                  onClose();
                }}
                className="flex items-center gap-1.5 text-xs font-semibold text-forest hover:underline cursor-pointer"
              >
                <Library className="w-3.5 h-3.5" />
                <span>{isAr ? 'مكتبة كبار العلماء' : 'Scholar Library'}</span>
              </button>
              <span className="text-[10px] text-olive">
                {formatNumber(ENCYCLOPEDIA_STATS.scholarWorksCount, lang)}{' '}
                {isAr ? 'مصنفًا' : 'works'}
              </span>
            </div>

            <div className="space-y-1">
              {(
                [
                  'classical_islamic',
                  'modern_psychology',
                  'contemporary_research',
                  'institutional',
                ] as ScholarCategory[]
              ).map((cat) => {
                const isOpen = openScholarCat === cat;
                const grpScholars = SCHOLARS_DB.filter((s) => s.category === cat);
                const grpWorks = SCHOLAR_WORKS_DB.filter((w) =>
                  grpScholars.some((s) => s.id === w.scholarId)
                );
                return (
                  <div key={cat} className="rounded-md border border-line/70 overflow-hidden bg-paper/40">
                    <button
                      type="button"
                      onClick={() => setOpenScholarCat((prev) => (prev === cat ? null : cat))}
                      aria-expanded={isOpen}
                      className={`w-full px-2.5 py-2 flex items-center justify-between gap-2 text-start text-xs cursor-pointer ${
                        isOpen ? 'bg-olive-tint text-forest font-semibold' : 'text-ink-muted hover:text-ink hover:bg-paper'
                      }`}
                    >
                      <span className="truncate">{formatScholarCategoryLabel(cat, lang)}</span>
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="text-[10px] text-ink-subtle">
                          {formatNumber(grpWorks.length, lang)}
                        </span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 text-ink-subtle transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                    </button>
                    {isOpen && (
                      <div className="border-t border-line/60 bg-paper p-1.5 space-y-0.5 max-h-56 overflow-y-auto overscroll-contain">
                        {grpWorks.map((w) => {
                          const sch = grpScholars.find((s) => s.id === w.scholarId);
                          return (
                            <button
                              key={w.id}
                              type="button"
                              onClick={() => {
                                if (onOpenWork) onOpenWork(w.id);
                                else onSelectView('scholars');
                                onClose();
                              }}
                              className="w-full px-2 py-1.5 rounded text-start hover:bg-surface cursor-pointer"
                            >
                              <div className="text-[11px] font-medium text-ink line-clamp-1">
                                {isAr ? w.titleAr : w.titleEn}
                              </div>
                              <div className="text-[10px] text-ink-subtle line-clamp-1">
                                {isAr ? sch?.nameAr : sch?.nameEn}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Saved Bookmarks — Human Titles Only */}
          <div className="border-t border-line pt-4">
            <div className="flex items-center gap-1.5 text-xs font-medium text-ink-subtle mb-2.5 px-1">
              <Bookmark className="w-3.5 h-3.5 text-olive" />
              <span>{strings.sidebar.bookmarks}</span>
              <span>({formatNumber(bookmarks.length, lang)})</span>
            </div>
            {bookmarks.length === 0 ? (
              <p className="text-xs text-ink-subtle px-1 leading-relaxed">
                {strings.sidebar.noBookmarks}
              </p>
            ) : (
              <div className="space-y-1.5">
                {bookmarks.map((id) => {
                  if (isWorkBookmarkId(id)) {
                    const wid = extractWorkIdFromBookmark(id);
                    const work = WORK_BY_ID[wid];
                    if (!work) return null;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => {
                          onOpenWork?.(wid);
                          onClose();
                        }}
                        className="w-full px-2.5 py-2 rounded-md bg-paper/70 hover:bg-paper border border-transparent hover:border-line text-start transition-colors cursor-pointer"
                      >
                        <div className="text-[10px] text-olive">
                          {isAr ? 'مكتبة العلماء' : 'Scholar Library'}
                        </div>
                        <div className="text-xs text-ink line-clamp-1 mt-0.5">
                          {isAr ? work.titleAr : work.titleEn}
                        </div>
                      </button>
                    );
                  }
                  const art = ARTICLE_BY_ID[id];
                  if (!art) return null;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        onOpenArticle(id);
                        onClose();
                      }}
                      className="w-full px-2.5 py-2 rounded-md bg-paper/70 hover:bg-paper border border-transparent hover:border-line text-start transition-colors cursor-pointer"
                    >
                      <div className="text-[10px] text-olive">
                        {formatVolumeLabel(art.volumeId, lang)}
                      </div>
                      <div className="text-xs text-ink line-clamp-1 mt-0.5">
                        {isAr ? art.titleAr : art.titleEn}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );

  if (!mounted || typeof document === 'undefined') return null;
  return createPortal(drawerContent, document.body);
};

interface SecondaryDrawerProps {
  open: boolean;
  dir: Direction;
  lang: LanguageCode;
  strings: UIStrings;
  onClose: () => void;
  onSelectView: (view: AppView) => void;
}

export const SecondaryDrawer: React.FC<SecondaryDrawerProps> = ({
  open,
  dir,
  lang,
  strings,
  onClose,
  onSelectView,
}) => {
  const isAr = lang === 'ar';
  const sidePosition = dir === 'rtl' ? 'left-0 border-r' : 'right-0 border-l';
  const closedTransform = dir === 'rtl' ? '-translate-x-full' : 'translate-x-full';

  const sourceClasses: SourceClass[] = ['Q', 'S', 'T', 'P', 'E', 'I'];

  const handleDownloadJson = () => {
    const json = exportTaxonomySchemaJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'zahed-human-psychology-archive.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useBodyScrollLock(open);

  const secondaryContent = (
    <>
      {open && (
        <div
          className="fixed inset-0 h-[100dvh] z-50 bg-black/40 backdrop-blur-[1px]"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label={strings.sidebar.toolsTitle}
        dir={dir}
        className={`fixed top-0 h-[100dvh] lg:top-16 lg:h-[calc(100dvh-4rem)] ${sidePosition} z-[60] w-80 max-w-[88vw] bg-paper border-line flex flex-col shadow-2xl transition-transform duration-200 ease-out ${
          open ? 'translate-x-0' : closedTransform
        }`}
      >
        <div className="px-5 py-4 border-b border-line flex items-center justify-between shrink-0">
          <h2 className="font-editorial text-lg font-bold text-forest">
            {strings.sidebar.toolsTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={strings.actions.closeMenu}
            className="w-8 h-8 flex items-center justify-center rounded-md text-ink-muted hover:text-ink hover:bg-surface transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 space-y-6">
          {/* Source Families — Natural Human Names Only (No Single-Letter Codes) */}
          <div className="pb-5 border-b border-line">
            <h3 className="text-sm font-semibold text-ink mb-3 font-sans">
              {isAr ? 'مراتب المصادر في الموسوعة' : 'Source Categories'}
            </h3>
            <ul className="space-y-2 text-xs text-ink-muted">
              {sourceClasses.map((cls) => (
                <li key={cls} className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-olive shrink-0" aria-hidden="true" />
                  <span>{formatSourceClassLabel(cls, lang)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Sections */}
          <div className="pb-5 border-b border-line space-y-2">
            <h3 className="text-sm font-semibold text-ink mb-2 font-sans">
              {isAr ? 'أقسام الموسوعة' : 'Sections'}
            </h3>
            {(['foundation', 'volumes', 'scholars', 'references', 'methodology'] as AppView[]).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => {
                  onSelectView(v);
                  onClose();
                }}
                className="w-full text-start text-xs text-ink-muted hover:text-forest py-1.5 transition-colors cursor-pointer"
              >
                {strings.nav[v]}
              </button>
            ))}
          </div>

          {/* Quiet Backup/Archive Download for Researchers */}
          <div className="pb-5 border-b border-line">
            <p className="text-xs font-medium text-ink mb-2">
              {isAr ? 'أرشيف احتياطي للباحثين' : 'Research Archive Backup'}
            </p>
            <p className="text-[11px] text-ink-subtle leading-relaxed mb-3">
              {isAr
                ? 'يمكنك تنزيل نسخة أرشيفية كاملة من بنية الموسوعة ومقالاتها ومراجعها للاحتفاظ بها أو نقلها للعمل البحثي.'
                : 'Download a complete archival backup of the encyclopedia structure, articles, and bibliography.'}
            </p>
            <button
              type="button"
              onClick={handleDownloadJson}
              className="w-full py-2 px-3.5 rounded-md border border-line-strong text-ink text-xs font-medium flex items-center justify-center gap-2 hover:bg-surface transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-olive" />
              <span>{isAr ? 'تنزيل النسخة الأرشيفية' : 'Download Archive'}</span>
            </button>
          </div>

          <p className="text-[11px] text-ink-subtle leading-relaxed">
            {strings.misc.aiDisclaimer}
          </p>
        </div>
      </aside>
    </>
  );

  if (!mounted || typeof document === 'undefined') return null;
  return createPortal(secondaryContent, document.body);
};

import React, { useState } from 'react';
import { X, Bookmark, Download, BookOpen, History, ChevronDown, Library } from 'lucide-react';
import { AppView, Direction, LanguageCode, ScholarCategory, SourceClass } from '../types/encyclopedia';
import { UIStrings } from '../data/i18n';
import { ARTICLE_BY_ID, ENCYCLOPEDIA_STATS, VOLUMES, exportTaxonomySchemaJson } from '../data/volumes';
import { SCHOLARS_DB, SCHOLAR_WORKS_DB, WORK_BY_ID } from '../data/scholars';
import { extractWorkIdFromBookmark, isWorkBookmarkId } from '../utils/readerStorage';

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
  // Single-open accordion: opening one scholar category closes any previously opened group.
  const [openScholarCat, setOpenScholarCat] = useState<ScholarCategory | null>(null);
  // Single-open accordion for volume quick actions.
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

  return (
    <>
      {/* Backdrop on mobile or when floating over content */}
      {open && (
        <div
          className={`fixed inset-0 z-40 bg-black/35 backdrop-blur-[1px] ${
            desktopPinned ? 'lg:hidden' : ''
          }`}
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label={strings.sidebar.indexTitle}
        className={`fixed top-16 bottom-0 ${sidePosition} z-50 w-80 max-w-[88vw] bg-surface border-line flex flex-col transition-transform duration-200 ease-out ${
          open ? 'translate-x-0' : `${closedTransform} ${desktopPinned ? 'lg:translate-x-0' : ''}`
        }`}
      >
        <div className="px-5 py-4 border-b border-line flex items-center justify-between">
          <div>
            <h2 className="font-editorial text-lg font-bold text-forest leading-tight">
              {strings.sidebar.indexTitle}
            </h2>
            <p className="text-xs text-ink-subtle mt-0.5">{strings.parentEncyclopedia}</p>
            <p className="text-[11px] text-olive mt-1 tabular-nums">
              {isAr
                ? `${ENCYCLOPEDIA_STATS.volumes} مجلدات · ${ENCYCLOPEDIA_STATS.parts} بابًا · ${ENCYCLOPEDIA_STATS.books} كتابًا · ${ENCYCLOPEDIA_STATS.articles} صفحة`
                : `${ENCYCLOPEDIA_STATS.volumes} vols · ${ENCYCLOPEDIA_STATS.parts} parts · ${ENCYCLOPEDIA_STATS.books} books · ${ENCYCLOPEDIA_STATS.articles} entries`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={strings.actions.closeMenu}
            className="w-8 h-8 flex items-center justify-center rounded-md text-ink-muted hover:text-ink hover:bg-paper transition-colors lg:hidden cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
          {/* Mobile View Links */}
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

          {/* Resume Last Read */}
          {lastReadArticle && (
            <div className="border-b border-line pb-4">
              <div className="flex items-center gap-1.5 text-xs font-medium text-ink-subtle mb-2">
                <History className="w-3.5 h-3.5" />
                <span>{strings.sidebar.recentReading}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onOpenArticle(lastReadArticle.id);
                  onClose();
                }}
                className="w-full p-3 rounded-md bg-paper border border-line hover:border-olive text-start transition-colors cursor-pointer"
              >
                <div className="font-id text-[11px] text-olive mb-1">{lastReadArticle.id}</div>
                <div className="text-sm font-medium text-ink line-clamp-2">
                  {isAr ? lastReadArticle.titleAr : lastReadArticle.titleEn}
                </div>
              </button>
            </div>
          )}

          {/* Quick Jump to 10 Volumes (Single-Open Accordion + E-Book Reader) */}
          <div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-ink-subtle mb-2.5 px-1">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{strings.sidebar.quickJump}</span>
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
                const cleanTitle = isAr
                  ? vol.titleAr.replace(/^المجلد [^:]+:\s*/, '')
                  : vol.titleEn.replace(/^Volume [^:]+:\s*/, '');
                return (
                  <div key={vol.id} className="rounded-md border border-transparent hover:border-line/70 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenVolAccordion((prev) => (prev === vol.id ? null : vol.id))}
                      className={`w-full px-2.5 py-2 flex items-center justify-between gap-2 text-start transition-colors cursor-pointer ${
                        active
                          ? 'bg-olive-tint text-forest font-semibold'
                          : 'text-ink-muted hover:text-ink hover:bg-paper/80'
                      }`}
                    >
                      <div className="min-w-0 flex items-center gap-2">
                        <span className="font-id text-[11px] text-olive shrink-0">{vol.id}</span>
                        <span className="text-xs leading-snug truncate">{cleanTitle}</span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[10px] tabular-nums text-ink-subtle">
                          {authored}/{count}
                        </span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 text-ink-subtle transition-transform ${
                            expanded ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                    </button>
                    {expanded && (
                      <div className="px-2.5 pb-2 pt-1 bg-paper/60 flex items-center gap-1.5">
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
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Standalone «مكتبة كبار العلماء» — Single-Open Accordion (Zero External Redirects) */}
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
              <span className="text-[10px] tabular-nums text-olive">
                {ENCYCLOPEDIA_STATS.scholarWorksCount}/{ENCYCLOPEDIA_STATS.scholarWorksCount}
              </span>
            </div>

            <div className="space-y-1">
              {(
                [
                  { id: 'classical_islamic', ar: 'علماء التراث الإسلامي', en: 'Classical Islamic Scholars' },
                  { id: 'modern_psychology', ar: 'رواد علم النفس الحديث', en: 'Modern Psychology Pioneers' },
                  { id: 'contemporary_research', ar: 'الأبحاث والتكامل المعاصر', en: 'Contemporary Research' },
                  { id: 'institutional', ar: 'المؤسسات والأدلة العالمية', en: 'Global Institutions' },
                ] as const
              ).map((grp) => {
                const isOpen = openScholarCat === grp.id;
                const grpScholars = SCHOLARS_DB.filter((s) => s.category === grp.id);
                const grpWorks = SCHOLAR_WORKS_DB.filter((w) =>
                  grpScholars.some((s) => s.id === w.scholarId)
                );
                return (
                  <div key={grp.id} className="rounded-md border border-line/70 overflow-hidden bg-paper/40">
                    <button
                      type="button"
                      onClick={() => setOpenScholarCat((prev) => (prev === grp.id ? null : grp.id))}
                      className={`w-full px-2.5 py-2 flex items-center justify-between gap-2 text-start text-xs cursor-pointer ${
                        isOpen ? 'bg-olive-tint text-forest font-semibold' : 'text-ink-muted hover:text-ink hover:bg-paper'
                      }`}
                    >
                      <span className="truncate">{isAr ? grp.ar : grp.en}</span>
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="text-[10px] tabular-nums text-ink-subtle">{grpWorks.length}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 text-ink-subtle transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                    </button>
                    {isOpen && (
                      <div className="border-t border-line/60 bg-paper p-1.5 space-y-0.5 max-h-56 overflow-y-auto">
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

          {/* Saved Bookmarks */}
          <div className="border-t border-line pt-4">
            <div className="flex items-center gap-1.5 text-xs font-medium text-ink-subtle mb-2.5 px-1">
              <Bookmark className="w-3.5 h-3.5" />
              <span>{strings.sidebar.bookmarks}</span>
              <span className="tabular-nums">({bookmarks.length})</span>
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
                        <div className="font-id text-[10px] text-olive">
                          {isAr ? `مكتبة العلماء · ${work.id}` : `Library · ${work.id}`}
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
                      <div className="font-id text-[10px] text-olive">{art.id}</div>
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
  // Opposite side of the primary sidebar! In Arabic RTL, slides out from the LEFT!
  const sidePosition = dir === 'rtl' ? 'left-0 border-r' : 'right-0 border-l';
  const closedTransform = dir === 'rtl' ? '-translate-x-full' : 'translate-x-full';

  const sourceClasses: SourceClass[] = ['Q', 'S', 'T', 'P', 'E', 'I'];

  const handleDownloadJson = () => {
    const json = exportTaxonomySchemaJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'zahed-human-psychology-taxonomy-v8.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/35 backdrop-blur-[1px]"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label={strings.sidebar.toolsTitle}
        className={`fixed top-16 bottom-0 ${sidePosition} z-50 w-80 max-w-[88vw] bg-paper border-line flex flex-col transition-transform duration-200 ease-out ${
          open ? 'translate-x-0' : closedTransform
        }`}
      >
        <div className="px-5 py-4 border-b border-line flex items-center justify-between">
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

        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {/* Export Portable Schema */}
          <div className="pb-5 border-b border-line">
            <p className="text-xs font-medium text-ink-subtle mb-2">
              {strings.sidebar.exportNote}
            </p>
            <p className="text-xs text-ink-muted leading-relaxed mb-3">
              {isAr
                ? `يمكنك تصدير شجرة المجلدات (${ENCYCLOPEDIA_STATS.volumes}) والكتب (${ENCYCLOPEDIA_STATS.books}) والصفحات (${ENCYCLOPEDIA_STATS.articles}) ومكتبة العلماء (${ENCYCLOPEDIA_STATS.scholarsCount}) والمقالات المنشورة داخليًا (${ENCYCLOPEDIA_STATS.internalPublishedArticles}) والكلمات العربية (${ENCYCLOPEDIA_STATS.totalWordsAr.toLocaleString()}) وجميع كتب القارئ الداخلي (${ENCYCLOPEDIA_STATS.editorialStudyBooksCount}) بصيغة JSON (v8) للدمج في المشروع الأم.`
                : `Download the full ${ENCYCLOPEDIA_STATS.volumes}-volume taxonomy (${ENCYCLOPEDIA_STATS.books} books, ${ENCYCLOPEDIA_STATS.articles} entries, ${ENCYCLOPEDIA_STATS.scholarsCount} scholars, ${ENCYCLOPEDIA_STATS.internalPublishedArticles} internally published, ${ENCYCLOPEDIA_STATS.totalWordsAr.toLocaleString()} Arabic words, ${ENCYCLOPEDIA_STATS.editorialStudyBooksCount} reader studies) as JSON (v8).`}
            </p>
            <button
              type="button"
              onClick={handleDownloadJson}
              className="w-full py-2.5 px-4 rounded-md bg-forest text-accent-fg text-xs font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{strings.actions.exportSchema}</span>
            </button>
          </div>

          {/* Source Class Legend */}
          <div className="pb-5 border-b border-line">
            <h3 className="text-sm font-semibold text-ink mb-3 font-sans">
              {strings.sidebar.sourceLegend}
            </h3>
            <dl className="space-y-2.5">
              {sourceClasses.map((cls) => (
                <div key={cls} className="flex items-start gap-3 text-xs">
                  <dt className="font-id font-medium text-forest w-5 shrink-0">{cls}</dt>
                  <dd className="text-ink-muted">{strings.sourceLabels[cls]}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Quick Charter Shortcuts */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => {
                onSelectView('foundation');
                onClose();
              }}
              className="w-full text-start text-xs text-ink-muted hover:text-forest py-1.5 transition-colors cursor-pointer"
            >
              {strings.nav.foundation}
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectView('methodology');
                onClose();
              }}
              className="w-full text-start text-xs text-ink-muted hover:text-forest py-1.5 transition-colors cursor-pointer"
            >
              {strings.nav.methodology}
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectView('scholars');
                onClose();
              }}
              className="w-full text-start text-xs text-ink-muted hover:text-forest py-1.5 transition-colors cursor-pointer"
            >
              {strings.nav.scholars}
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectView('references');
                onClose();
              }}
              className="w-full text-start text-xs text-ink-muted hover:text-forest py-1.5 transition-colors cursor-pointer"
            >
              {strings.nav.references}
            </button>
          </div>

          <p className="text-[11px] text-ink-subtle leading-relaxed border-t border-line pt-4">
            {strings.misc.aiDisclaimer}
          </p>
        </div>
      </aside>
    </>
  );
};

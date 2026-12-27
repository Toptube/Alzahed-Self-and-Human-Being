import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, Bookmark, BookOpen, ChevronDown, NotebookPen, ShieldAlert } from 'lucide-react';
import { Direction, LanguageCode } from '../types/encyclopedia';
import { UIStrings } from '../data/i18n';
import { ALL_ARTICLES, ARTICLE_BY_ID, BOOK_BY_ID, VOLUME_BY_ID } from '../data/volumes';
import { SAMPLE_ARTICLES } from '../data/articles';
import { REFERENCES_DB } from '../data/references';
import { ARTICLE_TEMPLATE_15 } from '../data/foundation';
import { ETHICAL_BINDING_BY_ARTICLE, ETHICAL_NODE_BY_ID } from '../data/ethicalCompass';
import { SCHOLARS_BY_REF_ID, WORK_BY_ID } from '../data/scholars';
import { INTERNAL_BOOK_BY_WORK_ID } from '../data/internalBooks';
import { INTERNAL_AUDIT_BY_ARTICLE_ID } from '../data/internalPublicationLog';
import { getHighlightsForTarget, getNotesForTarget, READER_STORAGE_EVENT } from '../utils/readerStorage';
import {
  cleanVolumeTitle,
  formatEditorialDate,
  formatNumber,
  formatPaginationText,
  formatReferenceLine,
  formatReferenceShortTitle,
  formatSourceClassLabel,
  formatVolumeLabel,
  sanitizeEditorialHeading,
  sanitizeProseForReader,
} from '../utils/editorialPresenter';
import { UnifiedNotesDrawer } from './UnifiedNotesDrawer';
import { useBodyScrollLock } from '../utils/scrollHelpers';
import { shouldShowClinicalSafetyBanner } from '../utils/safetyPolicy';

interface ArticleReaderProps {
  articleId: string;
  lang: LanguageCode;
  dir: Direction;
  strings: UIStrings;
  bookmarks: string[];
  isBookmarked: boolean;
  onToggleBookmark: (articleId: string) => void;
  onBack: () => void;
  onOpenArticle: (articleId: string) => void;
  onJumpToVolume: (volumeId: string) => void;
  onOpenScholar?: (scholarId: string) => void;
  onOpenWork?: (workId: string) => void;
  onOpenBookReader?: (volumeId: string, articleId?: string | null) => void;
  onOpenReference?: (refId: string) => void;
}

export const ArticleReader: React.FC<ArticleReaderProps> = ({
  articleId,
  lang,
  dir,
  strings,
  bookmarks,
  isBookmarked,
  onToggleBookmark,
  onBack,
  onOpenArticle,
  onJumpToVolume,
  onOpenScholar,
  onOpenWork,
  onOpenBookReader,
  onOpenReference,
}) => {
  const isAr = lang === 'ar';
  const [auditOpen, setAuditOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [noteCount, setNoteCount] = useState(0);
  const [mounted, setMounted] = useState(false);
  const article = ARTICLE_BY_ID[articleId];

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!notesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNotesOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [notesOpen]);

  useBodyScrollLock(notesOpen);

  useEffect(() => {
    setAuditOpen(false);
    const sync = () => {
      setNoteCount(
        getNotesForTarget('article', articleId).length +
          getHighlightsForTarget('article', articleId).length
      );
    };
    sync();
    window.addEventListener(READER_STORAGE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(READER_STORAGE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, [articleId]);

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 text-center space-y-4">
        <p className="text-ink-muted">{strings.misc.emptySearch}</p>
        <button
          type="button"
          onClick={onBack}
          className="py-2 px-4 rounded-md border border-line text-sm text-forest cursor-pointer"
        >
          {strings.actions.backToIndex}
        </button>
      </div>
    );
  }

  const volume = VOLUME_BY_ID[article.volumeId];
  const book = BOOK_BY_ID[article.bookId];
  const fullContent = SAMPLE_ARTICLES[article.id];
  const internalAudit = INTERNAL_AUDIT_BY_ARTICLE_ID[article.id];
  const showClinicalSafety = shouldShowClinicalSafetyBanner(article.id, Boolean(fullContent));
  const linkedWorks = (fullContent?.linkedWorkIds || [])
    .map((wid) => WORK_BY_ID[wid])
    .filter((w): w is NonNullable<typeof w> => Boolean(w));

  const volumeArticles = volume.books.flatMap((b) => b.articles);
  const volPageIdx = volumeArticles.findIndex((a) => a.id === article.id);

  const currentIdx = ALL_ARTICLES.findIndex((a) => a.id === article.id);
  const prevArticle = currentIdx > 0 ? ALL_ARTICLES[currentIdx - 1] : null;
  const nextArticle = currentIdx < ALL_ARTICLES.length - 1 ? ALL_ARTICLES[currentIdx + 1] : null;

  const relatedArticles = article.relatedIds
    .map((id) => ARTICLE_BY_ID[id])
    .filter(Boolean);

  const combinedRefIds = Array.from(
    new Set([...(fullContent?.refIds || []), ...(article.referenceIds || [])])
  );
  const refs = combinedRefIds
    .map((rid) => REFERENCES_DB.find((r) => r.id === rid))
    .filter((r): r is NonNullable<typeof r> => !!r);

  const BackArrow = dir === 'rtl' ? ArrowRight : ArrowLeft;
  const PrevArrow = dir === 'rtl' ? ArrowRight : ArrowLeft;
  const NextArrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const volumeLabel = formatVolumeLabel(volume.id, lang);
  const volShortTitle = cleanVolumeTitle(isAr ? volume.titleAr : volume.titleEn, volume.id, lang);

  return (
    <div className="zahed-enter max-w-[820px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Clean Human Breadcrumb & Reading Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-line mb-9">
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-ink-muted min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1 text-forest font-medium hover:underline underline-offset-4 cursor-pointer shrink-0"
          >
            <BackArrow className="w-3.5 h-3.5" />
            <span>{strings.actions.backToIndex}</span>
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => onJumpToVolume(volume.id)}
            className="hover:text-forest cursor-pointer truncate"
          >
            {volumeLabel}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-ink-subtle truncate">{isAr ? book.titleAr : book.titleEn}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onOpenBookReader && (
            <button
              type="button"
              onClick={() => onOpenBookReader(volume.id, article.id)}
              className="h-9 px-3 rounded-md border border-forest/30 bg-olive-tint/60 text-forest hover:border-forest text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{isAr ? 'وضع الكتاب' : 'Book Mode'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setNotesOpen(true)}
            className="h-9 px-3 rounded-md border border-line text-xs text-ink-muted hover:text-ink hover:bg-surface inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <NotebookPen className="w-3.5 h-3.5 text-olive" />
            <span>{isAr ? 'ملاحظاتي' : 'Notes'}</span>
            {noteCount > 0 && <span className="text-[11px]">{formatNumber(noteCount, lang)}</span>}
          </button>
          <button
            type="button"
            onClick={() => onToggleBookmark(article.id)}
            className={`h-9 px-3 rounded-md border text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              isBookmarked
                ? 'border-forest bg-olive-tint text-forest'
                : 'border-line text-ink-muted hover:text-ink hover:bg-surface'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-forest' : ''}`} />
            <span className="hidden sm:inline">
              {isBookmarked ? strings.actions.bookmarked : strings.actions.bookmark}
            </span>
          </button>
        </div>
      </div>

      {/* Article Header — Pure Book-Page Dignity */}
      <header className="mb-10 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-olive">
          <span>
            {volumeLabel}: {volShortTitle}
            {article.partTitleAr && ` · ${isAr ? article.partTitleAr : article.partTitleEn}`}
          </span>
          {volPageIdx >= 0 && (
            <span dir={dir} className="text-ink-subtle">
              <bdi>{formatPaginationText(volPageIdx + 1, volumeArticles.length, lang)}</bdi>
            </span>
          )}
        </div>

        <h1 className="font-editorial text-3xl sm:text-4xl md:text-[2.8rem] font-bold text-forest leading-[1.24]">
          {isAr ? article.titleAr : article.titleEn}
        </h1>

        <p className="text-base sm:text-lg text-ink-muted leading-[1.9] max-w-[66ch]">
          {sanitizeProseForReader(isAr ? article.summaryAr : article.summaryEn, lang)}
        </p>

        {article.chapterTitleAr && (
          <p className="text-xs text-ink-subtle pt-1">
            {isAr ? book.titleAr : book.titleEn} ·{' '}
            {sanitizeEditorialHeading(
              isAr ? article.chapterTitleAr : article.chapterTitleEn || '',
              lang
            )}
          </p>
        )}
      </header>

      {/* Calm Clinical Safety Notice — strictly for readable high_sensitivity entries */}
      {showClinicalSafety && (
        <aside
          role="note"
          aria-label={strings.misc.clinicalSafetyTitle}
          data-clinical-safety-banner="high_sensitivity"
          dir={dir}
          className="mb-8 p-4 sm:p-5 rounded-md bg-olive-tint border border-forest/20 border-s-4 border-s-forest text-start"
        >
          <div className="flex items-start gap-3">
            <ShieldAlert
              className="w-5 h-5 text-forest shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-1 min-w-0">
              <p className="text-sm font-semibold text-forest leading-snug">
                {strings.misc.clinicalSafetyTitle}
              </p>
              <p className="text-[0.92rem] text-ink-muted leading-[1.85]">
                {strings.misc.clinicalSafetyBody}
              </p>
            </div>
          </div>
        </aside>
      )}

      {/* Main Article Prose OR Clean Planned Topic Card */}
      {fullContent ? (
        <article className="space-y-10">
          {fullContent.sections.map((sec) => {
            const cleanHeading = sanitizeEditorialHeading(
              isAr ? sec.headingAr : sec.headingEn,
              lang
            );
            const cleanBody = sanitizeProseForReader(
              isAr ? sec.bodyAr : sec.bodyEn,
              lang
            );
            const rawBullets = isAr ? sec.bulletsAr : sec.bulletsEn;
            const cleanBullets = rawBullets
              ? rawBullets.map((b) => sanitizeProseForReader(b, lang))
              : null;

            return (
              <section key={sec.key} className="space-y-4 pb-8 border-b border-line">
                <div className="space-y-1">
                  <h2 className="font-editorial text-2xl sm:text-[1.75rem] font-bold text-ink leading-snug">
                    {cleanHeading}
                  </h2>
                  {sec.epistemicTag && (
                    <p className="text-[11px] text-olive">
                      {formatSourceClassLabel(sec.epistemicTag, lang)}
                    </p>
                  )}
                </div>
                <p className="text-[1.06rem] text-ink leading-[2.0] max-w-[66ch]">
                  {cleanBody}
                </p>
                {cleanBullets && cleanBullets.length > 0 && (
                  <ul className="space-y-2.5 ps-6 list-disc marker:text-olive pt-1 max-w-[66ch]">
                    {cleanBullets.map((b, i) => (
                      <li key={i} className="text-[1rem] text-ink-muted leading-[1.9]">
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
                {sec.citationIds && sec.citationIds.length > 0 && (
                  <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-ink-subtle">
                    <span className="font-medium text-ink-muted">{isAr ? 'مصادر هذا المبحث:' : 'Sources:'}</span>
                    {sec.citationIds.map((rid) => {
                      const refObj = REFERENCES_DB.find((r) => r.id === rid);
                      if (!refObj) return null;
                      return (
                        <button
                          key={rid}
                          type="button"
                          onClick={() => onOpenReference?.(rid)}
                          className="text-olive hover:text-forest hover:underline underline-offset-4 transition-colors cursor-pointer text-start"
                        >
                          {formatReferenceShortTitle(rid, lang)}
                        </button>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}

          {/* Common Misconceptions */}
          {(isAr ? fullContent.misconceptionsAr : fullContent.misconceptionsEn).length > 0 && (
            <section className="space-y-3 pb-8 border-b border-line">
              <h2 className="font-editorial text-2xl font-bold text-forest">
                {strings.misc.commonMistakes}
              </h2>
              <ul className="space-y-2.5 ps-6 list-disc marker:text-olive max-w-[66ch]">
                {(isAr ? fullContent.misconceptionsAr : fullContent.misconceptionsEn).map((m, i) => (
                  <li key={i} className="text-[0.98rem] text-ink-muted leading-[1.88]">
                    {sanitizeProseForReader(m, lang)}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* FAQs */}
          {(isAr ? fullContent.faqsAr : fullContent.faqsEn).length > 0 && (
            <section className="space-y-4 pb-8 border-b border-line">
              <h2 className="font-editorial text-2xl font-bold text-forest">
                {strings.misc.faqHeading}
              </h2>
              <div className="space-y-3.5 max-w-[66ch]">
                {(isAr ? fullContent.faqsAr : fullContent.faqsEn).map((f, i) => (
                  <div key={i} className="p-5 rounded-md bg-paper border border-line space-y-2">
                    <h3 className="font-semibold text-sm text-forest">
                      {sanitizeProseForReader(f.q, lang)}
                    </h3>
                    <p className="text-sm text-ink-muted leading-[1.88]">
                      {sanitizeProseForReader(f.a, lang)}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </article>
      ) : (
        <div className="space-y-6">
          <div className="p-6 sm:p-8 rounded-md bg-paper border border-line space-y-5">
            <div>
              <h2 className="font-editorial text-xl font-bold text-forest mb-2">
                {isAr ? 'نطاق هذا الموضوع في الموسوعة' : 'Topic Scope'}
              </h2>
              <p className="text-sm text-ink-muted leading-[1.9]">
                {sanitizeProseForReader(isAr ? article.summaryAr : article.summaryEn, lang)}
              </p>
            </div>

            {article.sourceClasses.length > 0 && (
              <div className="text-xs text-ink-subtle">
                <span className="font-medium text-ink-muted">
                  {isAr ? 'مجالات المصادر المرتقبة: ' : 'Expected source fields: '}
                </span>
                {article.sourceClasses
                  .map((c) => formatSourceClassLabel(c, lang))
                  .join(' · ')}
              </div>
            )}

            <div className="pt-4 border-t border-line">
              <h3 className="text-sm font-semibold text-ink mb-3">
                {isAr ? 'المحاور المقررة عند تحرير هذا الموضوع' : 'Planned Structure for Writing'}
              </h3>
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-ink-muted">
                {ARTICLE_TEMPLATE_15.map((el) => (
                  <li key={el.num} className="flex items-baseline gap-2">
                    <span className="text-olive w-5 shrink-0">{formatNumber(el.num, lang)}.</span>
                    <span>{isAr ? el.ar : el.en}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <p className="text-xs text-ink-subtle leading-relaxed">
            {isAr
              ? 'هذا العنوان مدرج حاليًا ضمن خريطة الموسوعة ولم يُكتَب متنه الكامل بعد.'
              : 'This topic is currently part of the encyclopedia outline and has not yet been written.'}
          </p>
        </div>
      )}

      {/* Ethical & Human Compass — Clean Human Titles Only */}
      {(() => {
        const binding = ETHICAL_BINDING_BY_ARTICLE[article.id];
        if (!binding) return null;
        const groups = [
          { label: isAr ? 'معاني الزهد الإيجابي' : 'Positive Restraint (Zuhd)', ids: article.zuhdPrinciples || [] },
          { label: isAr ? 'أخلاق الفروسية والنبل' : 'Noble Character', ids: article.ethicalDimensions || [] },
          { label: isAr ? 'الرحمة والمواساة' : 'Compassion', ids: article.compassionPrinciples || [] },
          { label: isAr ? 'كرامة الإنسان' : 'Human Dignity', ids: article.humanDignityLinks || [] },
        ].filter((g) => g.ids.length > 0);
        if (groups.length === 0) return null;

        return (
          <section className="mt-10 pt-8 border-t border-line space-y-4">
            <div className="space-y-1">
              <h2 className="font-editorial text-xl font-bold text-forest">
                {isAr ? 'الأبعاد الأخلاقية والإنسانية' : 'Ethical & Human Dimensions'}
              </h2>
              <p className="text-xs text-ink-subtle leading-relaxed">
                {sanitizeProseForReader(isAr ? binding.rationaleAr : binding.rationaleEn, lang)}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {groups.map((g) => (
                <div key={g.label} className="p-4 rounded-md bg-paper border border-line space-y-2">
                  <div className="text-xs font-medium text-olive">{g.label}</div>
                  <ul className="space-y-1.5 text-xs text-ink list-disc ps-4 marker:text-olive/70">
                    {g.ids.map((id) => {
                      const node = ETHICAL_NODE_BY_ID[id];
                      if (!node) return null;
                      return (
                        <li key={id}>
                          {isAr ? node.titleAr : node.titleEn}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        );
      })()}

      {/* Linked Scholar Library Works — Zero Raw IDs */}
      {linkedWorks.length > 0 && (
        <section className="mt-10 pt-8 border-t border-line space-y-3">
          <h2 className="font-editorial text-xl font-bold text-forest flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-olive" />
            <span>
              {isAr ? 'مؤلفات مرتبطة في مكتبة كبار العلماء' : 'Related Works in Scholar Library'}
            </span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {linkedWorks.map((w) => {
              const hasReader = Boolean(INTERNAL_BOOK_BY_WORK_ID[w.id]);
              return (
                <div
                  key={w.id}
                  className="p-4 rounded-md bg-paper border border-line flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-ink truncate">
                      {isAr ? w.titleAr : w.titleEn}
                    </div>
                  </div>
                  {hasReader && onOpenWork ? (
                    <button
                      type="button"
                      onClick={() => onOpenWork(w.id)}
                      className="px-3 py-1.5 rounded bg-olive-tint border border-forest/30 hover:border-forest text-[11px] font-medium text-forest shrink-0 cursor-pointer"
                    >
                      {isAr ? 'اقرأ الدراسة' : 'Read Study'}
                    </button>
                  ) : onOpenScholar ? (
                    <button
                      type="button"
                      onClick={() => onOpenScholar(w.scholarId)}
                      className="px-3 py-1.5 rounded bg-surface border border-line text-[11px] text-ink-muted hover:text-forest shrink-0 cursor-pointer"
                    >
                      {isAr ? 'المؤلف' : 'Author'}
                    </button>
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Human-Readable References Footnotes */}
      {refs.length > 0 && (
        <section className="mt-10 pt-8 border-t border-line space-y-3">
          <h2 className="font-editorial text-xl font-bold text-forest">
            {strings.misc.referencesHeading}
          </h2>
          <ol className="space-y-3 text-sm">
            {refs.map((r, idx) => {
              const formatted = formatReferenceLine(r, lang);
              return (
                <li key={r.id} className="flex flex-wrap items-baseline gap-2 leading-relaxed">
                  <span className="text-xs text-olive font-medium shrink-0">
                    [{formatNumber(idx + 1, lang)}]
                  </span>
                  {onOpenReference ? (
                    <button
                      type="button"
                      onClick={() => onOpenReference(r.id)}
                      className="font-medium text-forest hover:underline underline-offset-4 cursor-pointer text-start"
                    >
                      {formatted.title}
                    </button>
                  ) : (
                    <span className="font-medium text-ink">{formatted.title}</span>
                  )}
                  <span className="text-ink-subtle text-xs">
                    — {formatted.author} · {formatted.classLabel}
                  </span>
                  {onOpenScholar &&
                    (SCHOLARS_BY_REF_ID[r.id] || []).map((sch) => (
                      <button
                        key={sch.id}
                        type="button"
                        onClick={() => onOpenScholar(sch.id)}
                        className="text-[11px] text-olive hover:text-forest hover:underline underline-offset-4 cursor-pointer"
                      >
                        ({isAr ? sch.nameAr : sch.nameEn})
                      </button>
                    ))}
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {/* Related Topics — Human Titles Only */}
      {relatedArticles.length > 0 && (
        <section className="mt-10 pt-8 border-t border-line">
          <h2 className="font-editorial text-xl font-bold text-forest mb-4">
            {strings.misc.relatedTopics}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {relatedArticles.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onOpenArticle(rel.id)}
                className="p-4 rounded-md bg-paper border border-line hover:border-olive text-start transition-colors cursor-pointer"
              >
                <div className="text-sm font-medium text-ink">
                  {isAr ? rel.titleAr : rel.titleEn}
                </div>
                <div className="text-[11px] text-olive mt-1">
                  {formatVolumeLabel(rel.volumeId, lang)}
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Subtle Collapsed Documentation & Review Note at the BOTTOM */}
      {fullContent && (
        <section className="mt-10 pt-6 border-t border-line">
          <button
            type="button"
            onClick={() => setAuditOpen((o) => !o)}
            className="w-full flex items-center justify-between gap-2 text-xs text-ink-subtle hover:text-ink py-2 cursor-pointer"
          >
            <span>
              {isAr ? 'بطاقة التوثيق والمراجعة العلمية' : 'Documentation & Review Note'}
              {(fullContent.internalPublishedAt || fullContent.lastRevisedAt) && (
                <span className="ms-2">
                  · {formatEditorialDate(fullContent.internalPublishedAt || fullContent.lastRevisedAt, lang)}
                </span>
              )}
            </span>
            <ChevronDown className={`w-4 h-4 transition-transform ${auditOpen ? 'rotate-180' : ''}`} />
          </button>

          {auditOpen && (
            <div className="mt-2 p-4 rounded-md bg-surface/70 border border-line space-y-2.5 text-xs text-ink-muted leading-relaxed">
              <p>
                {isAr
                  ? 'أُعدّ هذا المدخل تحريريًا ومُورِس عليه تدقيق داخلي أولي، ولم تبدأ بعد المراجعة البشرية من متخصص شرعي أو نفسي معتمد.'
                  : 'This entry has undergone initial editorial review and awaits formal review by qualified Islamic and psychological specialists.'}
              </p>
              {(isAr ? fullContent.secondReviewSummaryAr : fullContent.secondReviewSummaryEn) && (
                <p>
                  {sanitizeProseForReader(
                    (isAr ? fullContent.secondReviewSummaryAr : fullContent.secondReviewSummaryEn) || '',
                    lang
                  )}
                </p>
              )}
              {(isAr
                ? fullContent.openVerificationItemsAr || internalAudit?.openVerificationItemsAr
                : fullContent.openVerificationItemsEn || internalAudit?.openVerificationItemsEn
              )?.length ? (
                <ul className="list-disc ps-5 space-y-1 text-ink-subtle">
                  {(isAr
                    ? fullContent.openVerificationItemsAr || internalAudit?.openVerificationItemsAr || []
                    : fullContent.openVerificationItemsEn || internalAudit?.openVerificationItemsEn || []
                  ).map((item, i) => (
                    <li key={i}>{sanitizeProseForReader(item, lang)}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          )}
        </section>
      )}

      <p className="mt-6 text-xs text-ink-subtle leading-relaxed">
        {strings.misc.aiDisclaimer}
      </p>

      {/* Previous / Next Entry Navigation */}
      <nav
        aria-label={isAr ? 'التنقل بين المقالات' : 'Entry navigation'}
        className="mt-8 pt-6 border-t border-line grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        {prevArticle ? (
          <button
            type="button"
            onClick={() => onOpenArticle(prevArticle.id)}
            className="p-4 rounded-md border border-line hover:border-olive text-start transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-1.5 text-xs text-ink-subtle mb-1">
              <PrevArrow className="w-3.5 h-3.5" />
              <span>{strings.actions.previous}</span>
            </div>
            <div className="text-sm font-medium text-ink line-clamp-1">
              {isAr ? prevArticle.titleAr : prevArticle.titleEn}
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextArticle && (
          <button
            type="button"
            onClick={() => onOpenArticle(nextArticle.id)}
            className="p-4 rounded-md border border-line hover:border-olive text-end transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-end gap-1.5 text-xs text-ink-subtle mb-1">
              <span>{strings.actions.next}</span>
              <NextArrow className="w-3.5 h-3.5" />
            </div>
            <div className="text-sm font-medium text-ink line-clamp-1">
              {isAr ? nextArticle.titleAr : nextArticle.titleEn}
            </div>
          </button>
        )}
      </nav>

      {notesOpen &&
        mounted &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            dir={dir}
            className="fixed inset-0 h-[100dvh] z-[75] flex justify-end bg-black/35 backdrop-blur-[1px]"
            onClick={() => setNotesOpen(false)}
          >
            <div onClick={(e) => e.stopPropagation()} className="h-[100dvh] flex">
              <UnifiedNotesDrawer
                open={notesOpen}
                lang={lang}
                targetType="article"
                targetId={article.id}
                targetTitle={isAr ? article.titleAr : article.titleEn}
                volumeId={volume.id}
                locationLabel={volPageIdx >= 0 ? formatPaginationText(volPageIdx + 1, volumeArticles.length, lang) : volumeLabel}
                bookmarks={bookmarks}
                onClose={() => setNotesOpen(false)}
                onJumpToArticle={(aid) => {
                  setNotesOpen(false);
                  if (aid !== article.id) onOpenArticle(aid);
                }}
                onJumpToWork={(wid) => {
                  setNotesOpen(false);
                  onOpenWork?.(wid);
                }}
              />
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

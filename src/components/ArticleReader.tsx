import React, { useEffect, useState } from 'react';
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
import { UnifiedNotesDrawer } from './UnifiedNotesDrawer';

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
  const article = ARTICLE_BY_ID[articleId];

  useEffect(() => {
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
  const isInternallyPublished =
    article.status === 'published' || fullContent?.publicationStatus === 'published';
  const linkedWorks = (fullContent?.linkedWorkIds || [])
    .map((wid) => WORK_BY_ID[wid])
    .filter((w): w is NonNullable<typeof w> => Boolean(w));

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

  const roleLabels = isAr
    ? { foundational: 'صفحة تأسيسية', applied: 'صفحة تطبيقية', reference: 'صفحة مرجعية', index: 'صفحة فهرسية' }
    : { foundational: 'Foundational', applied: 'Applied', reference: 'Reference', index: 'Index' };

  const reviewLabels = isAr
    ? {
        not_started: 'لم تبدأ المراجعة',
        pending_sharia: 'بانتظار المراجعة الشرعية',
        pending_scientific: 'بانتظار المراجعة العلمية',
        pending_linguistic: 'بانتظار المراجعة اللغوية',
        reviewed: 'تمت المراجعة',
        approved: 'معتمد',
      }
    : {
        not_started: 'Review not started',
        pending_sharia: 'Pending Sharia review',
        pending_scientific: 'Pending scientific review',
        pending_linguistic: 'Pending linguistic review',
        reviewed: 'Reviewed',
        approved: 'Approved',
      };

  const verificationLabels = isAr
    ? {
        structural_only: 'هيكل تعريفي فقط',
        source_pending: 'مصادر أولية بانتظار توثيق الطبعات',
        partially_verified: 'تحقق جزئي',
        verified: 'موثق',
      }
    : {
        structural_only: 'Structural blueprint only',
        source_pending: 'Sources awaiting edition audit',
        partially_verified: 'Partially verified',
        verified: 'Verified',
      };

  const BackArrow = dir === 'rtl' ? ArrowRight : ArrowLeft;
  const PrevArrow = dir === 'rtl' ? ArrowRight : ArrowLeft;
  const NextArrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <div className="zahed-enter max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Top Breadcrumb & Bookmark Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-line mb-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-forest font-medium hover:underline underline-offset-4 cursor-pointer"
          >
            <BackArrow className="w-3.5 h-3.5" />
            <span>{strings.actions.backToIndex}</span>
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => onJumpToVolume(volume.id)}
            className="hover:text-forest cursor-pointer"
          >
            {volume.id}
          </button>
          {article.partCode && (
            <>
              <span aria-hidden="true">/</span>
              <span className="text-ink-subtle">{article.partCode}</span>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span className="text-ink-subtle">{book.id}</span>
          <span aria-hidden="true">/</span>
          <span className="text-ink-subtle">{article.chapterCode}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onOpenBookReader && (
            <button
              type="button"
              onClick={() => onOpenBookReader(volume.id, article.id)}
              className="h-9 px-3.5 rounded-md border border-forest/30 bg-olive-tint/60 text-forest hover:border-forest text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{isAr ? 'اقرأ داخل كتاب المجلد' : 'Read in Volume Book'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setNotesOpen(true)}
            className="h-9 px-3 rounded-md border border-line text-xs text-ink-muted hover:text-ink hover:bg-surface inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <NotebookPen className="w-3.5 h-3.5 text-olive" />
            <span>{isAr ? 'ملاحظاتي' : 'Notes'}</span>
            <span className="tabular-nums text-[11px]">{noteCount}</span>
          </button>
          <button
            type="button"
            onClick={() => onToggleBookmark(article.id)}
            className={`h-9 px-3.5 rounded-md border text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              isBookmarked
                ? 'border-forest bg-olive-tint text-forest'
                : 'border-line text-ink-muted hover:text-ink hover:bg-surface'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-forest' : ''}`} />
            <span>{isBookmarked ? strings.actions.bookmarked : strings.actions.bookmark}</span>
          </button>
        </div>
      </div>

      {/* Article Header — Scholarly Title First, ID Quietly Subordinated */}
      <header className="mb-10 space-y-3">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-ink-subtle">
          <span className={isInternallyPublished ? 'font-semibold text-forest' : 'font-medium text-olive'}>
            {isInternallyPublished
              ? isAr
                ? 'منشور داخليًا (دورة 16 خطوة + مراجعة داخلية ثانية)'
                : 'Internally Published (16-step + 2nd internal pass)'
              : fullContent
                ? strings.misc.sampleArticleLabel
                : strings.misc.blueprintLabel}
          </span>
          {article.role && (
            <>
              <span aria-hidden="true">·</span>
              <span>{roleLabels[article.role]}</span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span>{strings.statusLabels[article.status]}</span>
          {(fullContent?.internalPublishedAt || fullContent?.lastRevisedAt) && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-id">
                {fullContent.internalPublishedAt || fullContent.lastRevisedAt}
              </span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span>{strings.misc.readingModeNote}</span>
        </div>

        <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-forest leading-[1.2]">
          {isAr ? article.titleAr : article.titleEn}
        </h1>

        <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-prose">
          {isAr ? article.summaryAr : article.summaryEn}
        </p>

        <div className="pt-2 text-xs text-ink-subtle space-y-1">
          <div>
            {isAr ? volume.titleAr : volume.titleEn}
            {article.partTitleAr && (
              <>
                <span className="mx-1.5" aria-hidden="true">·</span>
                {isAr ? article.partTitleAr : article.partTitleEn}
              </>
            )}
          </div>
          <div>
            {isAr ? book.titleAr : book.titleEn}
            <span className="mx-1.5" aria-hidden="true">·</span>
            {isAr ? article.chapterTitleAr : article.chapterTitleEn}
          </div>
        </div>
      </header>

      {/* Main Article Body OR Blueprint Scaffold */}
      {fullContent ? (
        <article className="space-y-10">
          <div className="p-4 rounded-md bg-surface/65 border border-line space-y-2.5 text-xs text-ink-muted leading-relaxed">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-forest font-medium">
                <ShieldAlert className="w-3.5 h-3.5 text-olive shrink-0" />
                <span>
                  {isInternallyPublished
                    ? isAr
                      ? 'منشور تحريريًا داخل التطبيق — المراجعة البشرية المتخصصة لم تبدأ بعد'
                      : 'Internal Editorial Publication — Human Specialist Review Not Started'
                    : isAr
                      ? 'مسودة أولية — بانتظار المراجعة التحريرية والبشرية'
                      : 'Draft — Awaiting Editorial & Human Review'}
                </span>
              </div>
              {(fullContent.secondReviewSummaryAr || internalAudit) && (
                <button
                  type="button"
                  onClick={() => setAuditOpen((o) => !o)}
                  className="inline-flex items-center gap-1 text-forest hover:underline underline-offset-4 cursor-pointer"
                >
                  <span>{isAr ? 'سجل المراجعة الداخلية' : 'Internal Review Log'}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${auditOpen ? 'rotate-180' : ''}`}
                  />
                </button>
              )}
            </div>

            {(isAr ? fullContent.editorialNoteAr : fullContent.editorialNoteEn) && (
              <p>
                <strong className="text-ink">
                  {isAr ? 'حالة التحرير والتوثيق: ' : 'Editorial & Citation Status: '}
                </strong>
                {isAr ? fullContent.editorialNoteAr : fullContent.editorialNoteEn}
              </p>
            )}
            {(isAr ? fullContent.reviewNoteAr : fullContent.reviewNoteEn) && (
              <p className="text-ink-subtle">
                <strong className="text-ink-muted">
                  {isAr ? 'حالة المراجعة البشرية: ' : 'Human Review Status: '}
                </strong>
                {isAr ? fullContent.reviewNoteAr : fullContent.reviewNoteEn}
              </p>
            )}

            {auditOpen && (fullContent.secondReviewSummaryAr || internalAudit) && (
              <div className="pt-3 mt-2 border-t border-line space-y-2.5">
                {(isAr ? fullContent.secondReviewSummaryAr : fullContent.secondReviewSummaryEn) && (
                  <p className="text-ink">
                    <strong className="text-forest">
                      {isAr ? 'ملخص المراجعة الداخلية الثانية: ' : '2nd Internal Review: '}
                    </strong>
                    {isAr ? fullContent.secondReviewSummaryAr : fullContent.secondReviewSummaryEn}
                  </p>
                )}
                {internalAudit && (
                  <div className="text-[11px] text-ink-subtle">
                    {isAr
                      ? `خطوات دورة التأليف والمراجعة الداخلية المكتملة: ${internalAudit.cycleStepsCompleted}/16 · تاريخ الدورة: ${internalAudit.cycleCompletedAt} · المراجعة البشرية المتخصصة: غير مكتملة (لم تبدأ)`
                      : `Internal cycle steps completed: ${internalAudit.cycleStepsCompleted}/16 · Date: ${internalAudit.cycleCompletedAt} · Human specialist review: false`}
                  </div>
                )}
                {(isAr
                  ? fullContent.secondReviewFixesAr || internalAudit?.fixesMadeAr
                  : fullContent.secondReviewFixesEn || internalAudit?.fixesMadeEn
                )?.length ? (
                  <div>
                    <div className="font-medium text-ink mb-1">
                      {isAr ? 'تصحيحات نُفِّذت في المراجعة الثانية:' : 'Fixes in 2nd Internal Pass:'}
                    </div>
                    <ul className="list-disc ps-5 space-y-1">
                      {(isAr
                        ? fullContent.secondReviewFixesAr || internalAudit?.fixesMadeAr || []
                        : fullContent.secondReviewFixesEn || internalAudit?.fixesMadeEn || []
                      ).map((fix, i) => (
                        <li key={i}>{fix}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {(isAr
                  ? fullContent.openVerificationItemsAr || internalAudit?.openVerificationItemsAr
                  : fullContent.openVerificationItemsEn || internalAudit?.openVerificationItemsEn
                )?.length ? (
                  <div>
                    <div className="font-medium text-olive mb-1">
                      {isAr
                        ? 'بنود تحقق ومراجعة بشرية مفتوحة (بشفافية):'
                        : 'Open Verification / Human Review Items:'}
                    </div>
                    <ul className="list-disc ps-5 space-y-1 text-ink-subtle">
                      {(isAr
                        ? fullContent.openVerificationItemsAr || internalAudit?.openVerificationItemsAr || []
                        : fullContent.openVerificationItemsEn || internalAudit?.openVerificationItemsEn || []
                      ).map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            )}
          </div>

          {fullContent.sections.map((sec) => (
            <section key={sec.key} className="space-y-3.5 pb-8 border-b border-line">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink">
                  {isAr ? sec.headingAr : sec.headingEn}
                </h2>
                {sec.epistemicTag && (
                  <span className="text-[11px] text-ink-subtle font-id shrink-0">
                    {sec.epistemicTag} · {strings.sourceLabels[sec.epistemicTag]}
                  </span>
                )}
              </div>
              <p className="text-[1.04rem] text-ink leading-[1.95] max-w-prose">
                {isAr ? sec.bodyAr : sec.bodyEn}
              </p>
              {(isAr ? sec.bulletsAr : sec.bulletsEn) && (
                <ul className="space-y-2.5 ps-6 list-disc marker:text-olive pt-1 max-w-prose">
                  {(isAr ? sec.bulletsAr! : sec.bulletsEn!).map((b, i) => (
                    <li key={i} className="text-[0.98rem] text-ink-muted leading-[1.85]">
                      {b}
                    </li>
                  ))}
                </ul>
              )}
              {sec.citationIds && sec.citationIds.length > 0 && (
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {sec.citationIds.map((rid) => {
                    const refObj = REFERENCES_DB.find((r) => r.id === rid);
                    return (
                      <button
                        key={rid}
                        type="button"
                        onClick={() => onOpenReference?.(rid)}
                        title={refObj ? (isAr ? refObj.titleAr : refObj.titleEn) : rid}
                        className="font-id text-[11px] px-2 py-0.5 rounded border border-line bg-surface hover:border-forest text-olive hover:text-forest transition-colors cursor-pointer"
                      >
                        {rid}
                      </button>
                    );
                  })}
                </div>
              )}
            </section>
          ))}

          {/* Common Misconceptions */}
          <section className="space-y-3 pb-8 border-b border-line">
            <h2 className="font-editorial text-2xl font-bold text-forest">
              {strings.misc.commonMistakes}
            </h2>
            <ul className="space-y-2.5 ps-6 list-disc marker:text-olive max-w-prose">
              {(isAr ? fullContent.misconceptionsAr : fullContent.misconceptionsEn).map((m, i) => (
                <li key={i} className="text-sm text-ink-muted leading-[1.8]">
                  {m}
                </li>
              ))}
            </ul>
          </section>

          {/* FAQs */}
          <section className="space-y-4 pb-8 border-b border-line">
            <h2 className="font-editorial text-2xl font-bold text-forest">
              {strings.misc.faqHeading}
            </h2>
            <div className="space-y-4 max-w-prose">
              {(isAr ? fullContent.faqsAr : fullContent.faqsEn).map((f, i) => (
                <div key={i} className="p-5 rounded-md bg-paper border border-line">
                  <h3 className="font-semibold text-sm text-ink mb-2">{f.q}</h3>
                  <p className="text-sm text-ink-muted leading-[1.8]">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        </article>
      ) : (
        <div className="space-y-8">
          <div className="p-6 sm:p-8 rounded-md bg-paper border border-line space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm pb-5 border-b border-line">
              <div>
                <div className="text-xs text-ink-subtle mb-1">
                  {isAr ? 'المعرف التنظيمي الثابت' : 'Immutable Internal ID'}
                </div>
                <div className="font-id text-forest font-medium">{article.id}</div>
              </div>
              <div>
                <div className="text-xs text-ink-subtle mb-1">
                  {isAr ? 'حالة التحرير' : 'Editorial Status'}
                </div>
                <div className="text-ink font-medium">{strings.statusLabels[article.status]}</div>
              </div>
              <div>
                <div className="text-xs text-ink-subtle mb-1">
                  {isAr ? 'حالة المراجعة المتخصصة' : 'Specialist Review Status'}
                </div>
                <div className="text-ink">
                  {reviewLabels[article.reviewStatus || 'not_started']}
                </div>
              </div>
              <div>
                <div className="text-xs text-ink-subtle mb-1">
                  {isAr ? 'حالة التحقق من البيانات' : 'Verification Status'}
                </div>
                <div className="text-ink">
                  {verificationLabels[article.verificationStatus || 'structural_only']}
                </div>
              </div>
              <div>
                <div className="text-xs text-ink-subtle mb-1">
                  {isAr ? 'تصنيفات المصادر المخططة' : 'Planned Source Classes'}
                </div>
                <div className="text-ink">
                  {article.sourceClasses
                    .map((c) => `${c} (${strings.sourceLabels[c]})`)
                    .join(' · ')}
                </div>
              </div>
              <div>
                <div className="text-xs text-ink-subtle mb-1">
                  {isAr ? 'الإصدار وتاريخ الإنشاء والتحديث' : 'Version & Dates'}
                </div>
                <div className="font-id text-ink-muted text-xs">
                  v{article.version} · {article.createdAt || article.updatedAt}
                </div>
              </div>
            </div>

            {article.needsExpansion && (
              <div className="p-4 rounded-md bg-surface/75 border border-line text-xs text-ink-muted leading-relaxed">
                <strong className="text-forest">
                  {isAr ? 'ملاحظة هيكلية: ' : 'Structural Note: '}
                </strong>
                {isAr
                  ? 'صُنفت هذه الصفحة ضمن الموضوعات الكبرى المرشحة للتفكيك إلى عدة صفحات فرعية متخصصة قبل بدء التحرير الكامل، دون حذف المعرف الأصلي.'
                  : 'This topic is flagged for sub-article splitting prior to Phase 3 drafting while keeping its immutable parent ID intact.'}
              </div>
            )}

            <div>
              <h2 className="font-editorial text-xl font-bold text-forest mb-2">
                {isAr ? 'وظيفة الصفحة في الهيكل الموسوعي' : 'Page Scope in the Encyclopedia'}
              </h2>
              <p className="text-sm text-ink-muted leading-[1.85]">
                {isAr ? article.summaryAr : article.summaryEn}
              </p>
            </div>

            {(isAr ? article.keywordsAr : article.keywordsEn)?.length ? (
              <div className="text-xs text-ink-subtle">
                <span className="font-medium text-ink-muted">
                  {isAr ? 'الكلمات المفتاحية: ' : 'Keywords: '}
                </span>
                {(isAr ? article.keywordsAr : article.keywordsEn)!.join(' · ')}
              </div>
            ) : null}

            <div className="pt-4 border-t border-line">
              <h3 className="text-sm font-semibold text-ink mb-3">
                {isAr
                  ? 'خريطة التأليف المقررة عند بدء التحرير (القالب القياسي)'
                  : 'Standard Authoring Scaffold for Phase 3 Drafting'}
              </h3>
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-ink-muted">
                {ARTICLE_TEMPLATE_15.map((el) => (
                  <li key={el.num} className="flex items-baseline gap-2">
                    <span className="font-id text-olive w-5 shrink-0">
                      {String(el.num).padStart(2, '0')}
                    </span>
                    <span>{isAr ? el.ar : el.en}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <p className="text-xs text-ink-subtle leading-relaxed">
            {isAr
              ? 'هذه الصفحة ضمن الخريطة الهيكلية المعتمدة ولم يبدأ تحريرها الكامل بعد. التزامًا بالأمانة العلمية لا تُعد البطاقة التعريفية محتوى مؤلفًا ولا معتمدًا.'
              : 'This entry is a structural blueprint card and has not yet been drafted or approved.'}
          </p>
        </div>
      )}

      {/* Ethical & Human Compass (shown only when genuinely bound) */}
      {(() => {
        const binding = ETHICAL_BINDING_BY_ARTICLE[article.id];
        if (!binding) return null;
        const groups = [
          { label: isAr ? 'فلسفة الزهد' : 'Zuhd Principles', ids: article.zuhdPrinciples || [] },
          { label: isAr ? 'أخلاق الفارس' : 'Knightly Ethics', ids: article.ethicalDimensions || [] },
          { label: isAr ? 'الرحمة' : 'Compassion', ids: article.compassionPrinciples || [] },
          { label: isAr ? 'كرامة الإنسان' : 'Human Dignity', ids: article.humanDignityLinks || [] },
        ].filter((g) => g.ids.length > 0);
        if (groups.length === 0) return null;

        return (
          <section className="mt-10 pt-8 border-t border-line space-y-4">
            <div className="space-y-1">
              <h2 className="font-editorial text-xl font-bold text-forest">
                {isAr ? 'البوصلة الإنسانية والأخلاقية المرتبطة' : 'Linked Ethical & Human Compass'}
              </h2>
              <p className="text-xs text-ink-subtle leading-relaxed">
                {isAr ? binding.rationaleAr : binding.rationaleEn}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {groups.map((g) => (
                <div key={g.label} className="p-4 rounded-md bg-paper border border-line space-y-2">
                  <div className="text-xs font-medium text-olive">{g.label}</div>
                  <ul className="space-y-1.5 text-xs text-ink-muted">
                    {g.ids.map((id) => {
                      const node = ETHICAL_NODE_BY_ID[id];
                      return (
                        <li key={id} className="flex items-baseline gap-2">
                          <span className="font-id text-[10px] text-olive shrink-0">{id}</span>
                          <span className="text-ink">
                            {node ? (isAr ? node.titleAr : node.titleEn) : id}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
            {article.ethicalApplications && article.ethicalApplications.length > 0 && (
              <p className="text-xs text-ink-muted">
                <strong className="text-ink">{isAr ? 'التطبيق المقصود: ' : 'Focus: '}</strong>
                {article.ethicalApplications.join(' · ')}
              </p>
            )}
          </section>
        );
      })()}

      {/* Linked Scholar Library Works */}
      {linkedWorks.length > 0 && (
        <section className="mt-10 pt-8 border-t border-line space-y-3">
          <h2 className="font-editorial text-xl font-bold text-forest flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-olive" />
            <span>
              {isAr ? 'المؤلفات المرتبطة في مكتبة كبار العلماء' : 'Linked Works in Scholar Library'}
            </span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {linkedWorks.map((w) => {
              const hasReader = Boolean(INTERNAL_BOOK_BY_WORK_ID[w.id]);
              return (
                <div
                  key={w.id}
                  className="p-3.5 rounded-md bg-paper border border-line flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="font-id text-[10px] text-olive">
                      {w.id} · {w.refId}
                    </div>
                    <div className="text-xs font-semibold text-ink truncate">
                      {isAr ? w.titleAr : w.titleEn}
                    </div>
                  </div>
                  {hasReader && onOpenWork ? (
                    <button
                      type="button"
                      onClick={() => onOpenWork(w.id)}
                      className="px-2.5 py-1.5 rounded bg-olive-tint border border-forest/30 hover:border-forest text-[11px] font-medium text-forest shrink-0 cursor-pointer"
                    >
                      {isAr ? 'اقرأ الدراسة' : 'Open Study'}
                    </button>
                  ) : onOpenScholar ? (
                    <button
                      type="button"
                      onClick={() => onOpenScholar(w.scholarId)}
                      className="px-2.5 py-1.5 rounded bg-surface border border-line text-[11px] text-ink-muted hover:text-forest shrink-0 cursor-pointer"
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

      {/* Approved / Linked References */}
      {refs.length > 0 && (
        <section className="mt-10 pt-8 border-t border-line space-y-3">
          <h2 className="font-editorial text-xl font-bold text-forest">
            {strings.misc.referencesHeading}
          </h2>
          <ol className="space-y-2.5 text-sm">
            {refs.map((r) => {
              const refStatusText =
                r.verificationStatus === 'verified'
                  ? (isAr ? 'موثق' : 'Verified')
                  : r.verificationStatus === 'partially_verified'
                    ? (isAr ? 'تحقق جزئي' : 'Partially verified')
                    : (isAr ? 'يحتاج إلى تحقق' : 'Needs verification');
              return (
                <li key={r.id} className="flex flex-wrap items-baseline gap-2">
                  {onOpenReference ? (
                    <button
                      type="button"
                      onClick={() => onOpenReference(r.id)}
                      className="font-id text-xs text-olive hover:text-forest hover:underline underline-offset-4 cursor-pointer"
                    >
                      {r.id}
                    </button>
                  ) : (
                    <span className="font-id text-xs text-olive">{r.id}</span>
                  )}
                  <span className="font-medium text-ink">
                    {isAr ? r.titleAr : r.titleEn}
                  </span>
                  <span className="text-ink-subtle text-xs">
                    — {isAr ? r.authorAr : r.authorEn} ({r.effectiveSourceClass || r.sourceClass}
                    {r.isInternalDocument ? (isAr ? ' · وثيقة داخلية' : ' · internal') : ''} · {refStatusText})
                  </span>
                  {onOpenScholar &&
                    (SCHOLARS_BY_REF_ID[r.id] || []).map((sch) => (
                      <button
                        key={sch.id}
                        type="button"
                        onClick={() => onOpenScholar(sch.id)}
                        className="text-[11px] text-forest hover:underline underline-offset-4 cursor-pointer"
                      >
                        [{isAr ? `ترجمة: ${sch.nameAr}` : `Profile: ${sch.nameEn}`}]
                      </button>
                    ))}
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {/* Related Cross-References */}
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
                <div className="text-sm font-medium text-ink mb-1">
                  {isAr ? rel.titleAr : rel.titleEn}
                </div>
                <div className="font-id text-[11px] text-olive">{rel.id}</div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Methodological Disclaimer */}
      <p className="mt-10 pt-6 border-t border-line text-xs text-ink-subtle leading-relaxed">
        {strings.misc.aiDisclaimer}
      </p>

      {/* Previous / Next Entry Navigation */}
      <nav
        aria-label="Entry navigation"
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
            <div className="font-id text-[10px] text-olive mt-0.5">{prevArticle.id}</div>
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
            <div className="font-id text-[10px] text-olive mt-0.5">{nextArticle.id}</div>
          </button>
        )}
      </nav>

      {notesOpen && (
        <div className="fixed inset-0 z-40 flex justify-end bg-black/25" onClick={() => setNotesOpen(false)}>
          <div onClick={(e) => e.stopPropagation()} className="h-full flex">
            <UnifiedNotesDrawer
              open={notesOpen}
              lang={lang}
              targetType="article"
              targetId={article.id}
              targetTitle={isAr ? article.titleAr : article.titleEn}
              volumeId={volume.id}
              locationLabel={article.id}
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
        </div>
      )}
    </div>
  );
};

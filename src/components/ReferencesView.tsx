import React, { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { LanguageCode, SourceClass } from '../types/encyclopedia';
import { UIStrings } from '../data/i18n';
import { getEffectiveSourceClass, getReferenceCopyrightStatus, REFERENCES_DB } from '../data/references';
import { SCHOLARS_BY_REF_ID } from '../data/scholars';
import {
  formatNumber,
  formatSourceClassLabel,
  formatVolumeLabel,
  sanitizeProseForReader,
} from '../utils/editorialPresenter';

interface ReferencesViewProps {
  lang: LanguageCode;
  strings: UIStrings;
  focusRefId?: string | null;
  onJumpToVolume: (volumeId: string) => void;
  onOpenScholar?: (scholarId: string) => void;
}

export const ReferencesView: React.FC<ReferencesViewProps> = ({
  lang,
  strings,
  focusRefId,
  onJumpToVolume,
  onOpenScholar,
}) => {
  const isAr = lang === 'ar';
  const [selectedClass, setSelectedClass] = useState<'all' | SourceClass>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!focusRefId) return;
    setSelectedClass('all');
    setQuery('');
    const t = setTimeout(() => {
      const el = document.getElementById(`ref-${focusRefId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
    return () => clearTimeout(t);
  }, [focusRefId]);

  const classes: ('all' | SourceClass)[] = ['all', 'Q', 'S', 'T', 'P', 'E', 'I'];

  const verificationLabel = (status: string) => {
    if (isAr) {
      if (status === 'verified') return 'موثق البيانات';
      if (status === 'partially_verified') return 'تحقق جزئي — الصفحات قيد المطابقة';
      if (status === 'invalid') return 'مرجع مستبعد';
      return 'قيد المراجعة الببليوغرافية';
    }
    if (status === 'verified') return 'Verified';
    if (status === 'partially_verified') return 'Partially Verified (Pagination Pending)';
    if (status === 'invalid') return 'Excluded';
    return 'Under Review';
  };

  const verificationTone = (status: string) => {
    if (status === 'verified') return 'text-forest font-medium';
    if (status === 'partially_verified') return 'text-olive font-medium';
    return 'text-ink-subtle';
  };

  const categoryLabel = (cat?: string) => {
    if (!cat) return '';
    const ar: Record<string, string> = {
      quran_text: 'النص القرآني',
      sunnah_collection: 'ديوان حديث أصلي',
      hadith_commentary: 'شرح حديثي',
      tafsir_heritage: 'تفسير كلاسيكي',
      usul_al_fiqh: 'أصول فقه ومقاصد',
      arabic_lexicon: 'معجم لغوي عربي',
      classical_heritage: 'تراث إسلامي كلاسيكي',
      academic_peer_reviewed: 'مرجع أكاديمي محكم',
      academic_clinical: 'مرجع سريري وتصنيفي',
      general_scientific: 'دليل علمي دولي',
      internal_editorial: 'وثيقة منهجية داخلية',
    };
    const en: Record<string, string> = {
      quran_text: 'Quranic Text',
      sunnah_collection: 'Canonical Hadith Collection',
      hadith_commentary: 'Hadith Commentary',
      tafsir_heritage: 'Classical Tafsir Heritage',
      usul_al_fiqh: 'Usul al-Fiqh',
      arabic_lexicon: 'Arabic Lexicon',
      classical_heritage: 'Classical Heritage',
      academic_peer_reviewed: 'Peer-Reviewed Academic Reference',
      academic_clinical: 'Clinical Reference',
      general_scientific: 'International Scientific Guideline',
      internal_editorial: 'Internal Methodological Charter',
    };
    return isAr ? ar[cat] || '' : en[cat] || '';
  };

  const externalCount = useMemo(() => REFERENCES_DB.filter((r) => !r.isInternalDocument).length, []);
  const verifiedCount = useMemo(() => REFERENCES_DB.filter((r) => r.verificationStatus === 'verified').length, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return REFERENCES_DB.filter((ref) => {
      const effectiveCls = getEffectiveSourceClass(ref);
      if (selectedClass !== 'all' && effectiveCls !== selectedClass) return false;
      if (!q) return true;
      return (
        ref.titleAr.toLowerCase().includes(q) ||
        ref.titleEn.toLowerCase().includes(q) ||
        ref.authorAr.toLowerCase().includes(q) ||
        ref.authorEn.toLowerCase().includes(q) ||
        ref.disciplineAr.toLowerCase().includes(q) ||
        ref.disciplineEn.toLowerCase().includes(q) ||
        (ref.publisherVerified || '').toLowerCase().includes(q) ||
        (ref.editorOrInvestigator || '').toLowerCase().includes(q)
      );
    });
  }, [selectedClass, query]);

  return (
    <div className="zahed-enter max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-10">
      <header className="pb-8 border-b border-line space-y-4">
        <p className="text-xs font-medium text-olive">
          {isAr ? 'الببليوغرافيا والمصادر المعتمدة' : 'Approved Bibliography & Sources'}
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-forest leading-tight">
          {isAr ? 'المراجع والمصادر' : strings.nav.references}
        </h1>
        <p className="text-base text-ink-muted leading-relaxed max-w-2xl">
          {isAr
            ? 'قائمة المصادر الشرعية والتراثية والعلمية والتربوية التي تستند إليها الموسوعة، مع الفصل الواضح بين النص الشرعي والفهم التراثي والدراسة الحديثة.'
            : 'The Quranic, Prophetic, classical heritage, psychological, and educational sources grounding the encyclopedia—keeping scripture distinct from interpretation and modern research.'}
        </p>
        <div className="pt-1 flex flex-wrap gap-x-6 gap-y-2 text-xs text-ink-subtle">
          <span className="text-ink font-medium">
            {isAr
              ? `إجمالي المصادر العلمية والتراثية: ${formatNumber(externalCount, 'ar')}`
              : `External sources: ${externalCount}`}
          </span>
          <span className="text-forest font-medium">
            {isAr
              ? `موثّق البيانات: ${formatNumber(verifiedCount, 'ar')}`
              : `Verified metadata: ${verifiedCount}`}
          </span>
        </div>
      </header>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
        <div
          role="tablist"
          aria-label={isAr ? 'تصفية حسب نوع المصدر' : 'Filter by source category'}
          className="flex flex-wrap items-center gap-1 p-1 bg-surface border border-line rounded-md"
        >
          {classes.map((cls) => {
            const active = selectedClass === cls;
            return (
              <button
                key={cls}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedClass(cls)}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-paper text-forest font-semibold shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {cls === 'all' ? strings.misc.allClasses : formatSourceClassLabel(cls, lang)}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-ink-subtle absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isAr ? 'ابحث باسم الكتاب أو المؤلف...' : 'Search title or author...'}
            aria-label={isAr ? 'البحث في المراجع' : 'Search references'}
            className="w-full h-10 ps-9 pe-9 rounded-md bg-paper border border-line text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-olive"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={strings.actions.clearSearch}
              className="absolute top-1/2 -translate-y-1/2 end-2.5 text-ink-subtle hover:text-ink cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="text-xs text-ink-subtle">
        {isAr
          ? `عرض ${formatNumber(filtered.length, 'ar')} من ${formatNumber(REFERENCES_DB.length, 'ar')} مرجعًا`
          : `Showing ${filtered.length} of ${REFERENCES_DB.length} references`}
      </div>

      {filtered.length === 0 ? (
        <div className="p-10 text-center bg-paper border border-line rounded-md text-sm text-ink-muted">
          {strings.misc.emptySearch}
        </div>
      ) : (
        <div className="border-t border-line divide-y divide-line">
          {filtered.map((ref) => {
            const isFocused = focusRefId === ref.id;
            const effectiveCls = getEffectiveSourceClass(ref);
            const cr = getReferenceCopyrightStatus(ref);
            return (
              <article
                key={ref.id}
                id={`ref-${ref.id}`}
                className={`py-6 grid grid-cols-1 md:grid-cols-12 gap-4 transition-colors ${
                  isFocused ? 'bg-olive-tint/50 px-3 -mx-3 rounded-md ring-1 ring-forest/30' : ''
                }`}
              >
                <div className="md:col-span-3 space-y-1">
                  <div className="text-xs font-medium text-forest">
                    {formatSourceClassLabel(effectiveCls, lang)}
                  </div>
                  {ref.sourceCategory && (
                    <div className="text-[11px] text-ink-subtle">{categoryLabel(ref.sourceCategory)}</div>
                  )}
                  <div className={`text-xs pt-1 ${verificationTone(ref.verificationStatus)}`}>
                    {verificationLabel(ref.verificationStatus)}
                  </div>
                  <div className="text-[11px] text-ink-subtle pt-0.5">
                    {isAr
                      ? cr === 'public_domain'
                        ? 'ملكية عامة / تراث مفتوح'
                        : cr === 'open_license'
                          ? 'ترخيص مفتوح'
                          : cr === 'authorized_permission'
                            ? 'مصرح به بإذن'
                            : 'محمي بحقوق النشر'
                      : cr === 'public_domain'
                        ? 'Public domain'
                        : cr === 'open_license'
                          ? 'Open license'
                          : cr === 'authorized_permission'
                            ? 'Authorized permission'
                            : 'Copyright protected'}
                  </div>
                </div>

                <div className="md:col-span-9 space-y-2">
                  <h2 className="font-editorial text-xl font-bold text-ink">
                    {isAr ? ref.titleAr : ref.titleEn}
                  </h2>
                  <p className="text-sm text-ink-muted">
                    <span>{sanitizeProseForReader(isAr ? ref.authorAr : ref.authorEn, lang)}</span>
                    <span className="mx-2 text-ink-subtle" aria-hidden="true">·</span>
                    <span>{isAr ? ref.disciplineAr : ref.disciplineEn}</span>
                  </p>
                  {(ref.publisherVerified || ref.editorOrInvestigator || ref.editionVerified || ref.yearVerified || ref.volumesCount) && (
                    <div className="text-xs text-ink-muted bg-surface/50 border border-line rounded px-3 py-2 space-y-1">
                      {ref.publisherVerified && (
                        <div><strong className="text-ink">{isAr ? 'الناشر: ' : 'Publisher: '}</strong>{ref.publisherVerified}</div>
                      )}
                      {ref.editorOrInvestigator && (
                        <div><strong className="text-ink">{isAr ? 'التحقيق / العناية: ' : 'Editor: '}</strong>{ref.editorOrInvestigator}</div>
                      )}
                      {ref.editionVerified && (
                        <div><strong className="text-ink">{isAr ? 'الطبعة: ' : 'Edition: '}</strong>{sanitizeProseForReader(ref.editionVerified, lang)}</div>
                      )}
                      {(ref.yearVerified || ref.volumesCount) && (
                        <div>
                          {ref.yearVerified && (
                            <span><strong className="text-ink">{isAr ? 'السنة: ' : 'Year: '}</strong>{formatNumber(ref.yearVerified, lang)}</span>
                          )}
                          {ref.yearVerified && ref.volumesCount && <span className="mx-2 text-ink-subtle">·</span>}
                          {ref.volumesCount && (
                            <span><strong className="text-ink">{isAr ? 'الأجزاء: ' : 'Volumes: '}</strong>{formatNumber(ref.volumesCount, lang)}</span>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                  <p className="text-xs text-ink-subtle leading-relaxed">
                    {sanitizeProseForReader(isAr ? ref.publisherNoteAr : ref.publisherNoteEn, lang)}
                  </p>
                  <div className="pt-1 flex flex-wrap items-center gap-3 text-xs text-olive">
                    {onOpenScholar &&
                      (SCHOLARS_BY_REF_ID[ref.id] || []).map((sch) => (
                        <button
                          key={sch.id}
                          type="button"
                          onClick={() => onOpenScholar(sch.id)}
                          className="font-medium text-forest hover:underline underline-offset-4 cursor-pointer"
                        >
                          {isAr ? `ترجمة المؤلف: ${sch.nameAr}` : `Author: ${sch.nameEn}`}
                        </button>
                      ))}
                    {ref.relatedVolumeIds.map((vid) => (
                      <button
                        key={vid}
                        type="button"
                        onClick={() => onJumpToVolume(vid)}
                        className="hover:underline underline-offset-4 cursor-pointer"
                      >
                        {formatVolumeLabel(vid, lang)}
                      </button>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

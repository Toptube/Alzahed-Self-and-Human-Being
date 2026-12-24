import React, { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { LanguageCode, SourceClass } from '../types/encyclopedia';
import { UIStrings } from '../data/i18n';
import { getEffectiveSourceClass, getReferenceCopyrightStatus, REFERENCES_DB } from '../data/references';
import { SCHOLARS_BY_REF_ID } from '../data/scholars';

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
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'verified' | 'partially_verified' | 'needs_verification'>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!focusRefId) return;
    setSelectedClass('all');
    setSelectedStatus('all');
    setQuery('');
    const t = setTimeout(() => {
      const el = document.getElementById(`ref-${focusRefId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
    return () => clearTimeout(t);
  }, [focusRefId]);

  const classes: ('all' | SourceClass)[] = ['all', 'Q', 'S', 'T', 'P', 'E', 'I'];

  const statusCounts = useMemo(() => ({
    verified: REFERENCES_DB.filter((r) => r.verificationStatus === 'verified').length,
    partially_verified: REFERENCES_DB.filter((r) => r.verificationStatus === 'partially_verified').length,
    needs_verification: REFERENCES_DB.filter(
      (r) => r.verificationStatus === 'needs_verification' || r.verificationStatus === 'edition_pending'
    ).length,
    invalid: REFERENCES_DB.filter((r) => r.verificationStatus === 'invalid').length,
  }), []);

  const verificationLabel = (status: string) => {
    if (isAr) {
      if (status === 'verified') return 'تم التحقق من بياناته';
      if (status === 'partially_verified') return 'تحقق جزئي (الصفحات قيد المطابقة)';
      if (status === 'invalid') return 'غير صالح / خطأ مثبت';
      return 'يحتاج إلى تحقق';
    }
    if (status === 'verified') return 'Verified';
    if (status === 'partially_verified') return 'Partially Verified (Pagination Pending)';
    if (status === 'invalid') return 'Invalid';
    return 'Needs Verification';
  };

  const verificationTone = (status: string) => {
    if (status === 'verified') return 'text-forest font-medium';
    if (status === 'partially_verified') return 'text-olive font-medium';
    return 'text-ink-subtle';
  };

  const categoryLabel = (cat?: string) => {
    if (!cat) return '';
    const ar: Record<string, string> = {
      quran_text: 'نص قرآني معصوم',
      sunnah_collection: 'ديوان حديث أصلي',
      hadith_commentary: 'شرح حديثي',
      tafsir_heritage: 'تفسير وتراث كلاسيكي (ليس نصًا قرآنيًا)',
      usul_al_fiqh: 'أصول فقه ومقاصد',
      arabic_lexicon: 'معجم لغوي عربي',
      classical_heritage: 'تراث إسلامي كلاسيكي',
      academic_peer_reviewed: 'مرجع أكاديمي محكم',
      academic_clinical: 'مرجع سريري/تصنيفي معتمد',
      general_scientific: 'دليل علمي دولي',
      internal_editorial: 'وثيقة تحريرية داخلية (ليست مرجعًا خارجيًا)',
    };
    const en: Record<string, string> = {
      quran_text: 'Quranic Text',
      sunnah_collection: 'Canonical Hadith Collection',
      hadith_commentary: 'Hadith Commentary',
      tafsir_heritage: 'Classical Tafsir Heritage (not Quran text)',
      usul_al_fiqh: 'Usul al-Fiqh',
      arabic_lexicon: 'Arabic Lexicon',
      classical_heritage: 'Classical Heritage',
      academic_peer_reviewed: 'Peer-Reviewed Academic Reference',
      academic_clinical: 'Clinical Reference',
      general_scientific: 'International Scientific Guideline',
      internal_editorial: 'Internal Editorial Document (not external)',
    };
    return isAr ? ar[cat] || cat : en[cat] || cat;
  };

  const externalCount = useMemo(() => REFERENCES_DB.filter((r) => !r.isInternalDocument).length, []);
  const internalCount = useMemo(() => REFERENCES_DB.filter((r) => r.isInternalDocument).length, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return REFERENCES_DB.filter((ref) => {
      const effectiveCls = getEffectiveSourceClass(ref);
      if (selectedClass !== 'all' && effectiveCls !== selectedClass) {
        return false;
      }
      if (selectedStatus !== 'all') {
        const normalized = ref.verificationStatus === 'edition_pending' ? 'needs_verification' : ref.verificationStatus;
        if (normalized !== selectedStatus) return false;
      }
      if (!q) return true;
      return (
        ref.id.toLowerCase().includes(q) ||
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
  }, [selectedClass, selectedStatus, query]);

  return (
    <div className="zahed-enter max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-10">
      <header className="pb-8 border-b border-line space-y-4">
        <p className="text-xs font-medium text-olive">
          {isAr
            ? 'القسم الثامن · نظام المراجع وحوكمة المرحلة الرابعة'
            : 'Section VIII · Central References & Phase 4 Governance Audit'}
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-forest leading-tight">
          {strings.nav.references}
        </h1>
        <p className="text-base text-ink-muted leading-relaxed max-w-2xl">
          {isAr
            ? 'قاعدة البيانات المركزية للمصادر وفق التصنيف السداسي (Q/S/T/P/E/I). تُفصل الوثائق الداخلية عن المراجع الخارجية، ويُصحَّح التصنيف المعرفي دون تغيير المعرّفات الثابتة.'
            : 'Centralized bibliography classified across Q/S/T/P/E/I. Internal project charters are excluded from external scholarly counts, and epistemic classifications are governed without renaming immutable IDs.'}
        </p>
        <div className="pt-1 flex flex-wrap gap-x-6 gap-y-2 text-xs text-ink-subtle tabular-nums">
          <span className="text-ink font-medium">
            {isAr ? `خارجية علمية/تراثية: ${externalCount}` : `External sources: ${externalCount}`}
          </span>
          <span className="text-ink-muted">
            {isAr ? `داخلية تحريرية: ${internalCount}` : `Internal charters: ${internalCount}`}
          </span>
          <span className="text-forest font-medium">
            {isAr ? `موثق: ${statusCounts.verified}` : `Verified: ${statusCounts.verified}`}
          </span>
          <span className="text-olive font-medium">
            {isAr ? `تحقق جزئي: ${statusCounts.partially_verified}` : `Partially verified: ${statusCounts.partially_verified}`}
          </span>
          <span>
            {isAr ? `يحتاج إلى تحقق: ${statusCounts.needs_verification}` : `Needs verification: ${statusCounts.needs_verification}`}
          </span>
          <span>
            {isAr ? `غير صالح: ${statusCounts.invalid}` : `Invalid: ${statusCounts.invalid}`}
          </span>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-ink-subtle tabular-nums">
          <span>
            {isAr
              ? `حقوق موحّدة — ملكية عامة (أصل موثق): ${REFERENCES_DB.filter((r) => r.copyrightNormalized === 'public_domain_verified').length}`
              : `Normalized rights — Public domain verified: ${REFERENCES_DB.filter((r) => r.copyrightNormalized === 'public_domain_verified').length}`}
          </span>
          <span>
            {isAr
              ? `محمي بحقوق النشر: ${REFERENCES_DB.filter((r) => r.copyrightNormalized === 'copyrighted').length}`
              : `Copyrighted: ${REFERENCES_DB.filter((r) => r.copyrightNormalized === 'copyrighted').length}`}
          </span>
          <span>
            {isAr
              ? `مرخّص / داخلي مفتوح: ${REFERENCES_DB.filter((r) => r.copyrightNormalized === 'licensed' || r.copyrightNormalized === 'permission_granted').length}`
              : `Licensed / permission: ${REFERENCES_DB.filter((r) => r.copyrightNormalized === 'licensed' || r.copyrightNormalized === 'permission_granted').length}`}
          </span>
          <span>
            {isAr
              ? `يحتاج تدقيق حقوق: ${REFERENCES_DB.filter((r) => r.copyrightNormalized === 'needs_verification' || r.copyrightNormalized === 'unknown').length}`
              : `Needs rights check: ${REFERENCES_DB.filter((r) => r.copyrightNormalized === 'needs_verification' || r.copyrightNormalized === 'unknown').length}`}
          </span>
        </div>
      </header>

      {/* Filter & Search Bar */}
      <div className="space-y-3">
        <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
          <div
            role="tablist"
            aria-label="Filter by source class"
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
                  {cls === 'all' ? strings.misc.allClasses : `${cls} · ${strings.sourceLabels[cls]}`}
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
              placeholder={strings.actions.searchPlaceholder}
              aria-label={strings.actions.searchPlaceholder}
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

        <div className="flex flex-wrap items-center gap-3 text-xs">
          {([
            ['all', isAr ? 'كل حالات التدقيق' : 'All Audit States'],
            ['verified', isAr ? 'موثق' : 'Verified'],
            ['partially_verified', isAr ? 'تحقق جزئي' : 'Partially Verified'],
            ['needs_verification', isAr ? 'يحتاج إلى تحقق' : 'Needs Verification'],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedStatus(key)}
              className={`pb-0.5 transition-colors cursor-pointer ${
                selectedStatus === key
                  ? 'text-forest font-semibold border-b border-forest'
                  : 'text-ink-subtle hover:text-ink'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="text-xs text-ink-subtle tabular-nums">
        {isAr ? `عرض ${filtered.length} من ${REFERENCES_DB.length} مرجعًا` : `Showing ${filtered.length} of ${REFERENCES_DB.length} references`}
      </div>

      {/* Reference Entries */}
      {filtered.length === 0 ? (
        <div className="p-10 text-center bg-paper border border-line rounded-md text-sm text-ink-muted">
          {strings.misc.emptySearch}
        </div>
      ) : (
        <div className="border-t border-line divide-y divide-line">
          {filtered.map((ref) => {
            const isFocused = focusRefId === ref.id;
            return (
            <article
              key={ref.id}
              id={`ref-${ref.id}`}
              className={`py-6 grid grid-cols-1 md:grid-cols-12 gap-4 transition-colors ${
                isFocused ? 'bg-olive-tint/50 px-3 -mx-3 rounded-md ring-1 ring-forest/30' : ''
              }`}
            >
              <div className="md:col-span-3 space-y-1">
                <div className="font-id text-xs text-olive font-medium">{ref.id}</div>
                <div className="text-xs text-ink-muted">
                  {(ref.effectiveSourceClass || ref.sourceClass)} · {strings.sourceLabels[ref.effectiveSourceClass || ref.sourceClass]}
                </div>
                {ref.effectiveSourceClass && ref.effectiveSourceClass !== ref.sourceClass && (
                  <div className="text-[11px] text-forest font-medium">
                    {isAr ? `تصنيف فعلي مُصحَّح (المعرّف السابق ${ref.sourceClass})` : `Corrected class (legacy ID ${ref.sourceClass})`}
                  </div>
                )}
                {ref.sourceCategory && (
                  <div className="text-[11px] text-ink-subtle">{categoryLabel(ref.sourceCategory)}</div>
                )}
                <div className={`text-xs pt-1 ${verificationTone(ref.verificationStatus)}`}>
                  {verificationLabel(ref.verificationStatus)}
                </div>
                <div className="text-[11px] text-ink-subtle pt-0.5">
                  {(() => {
                    const cr = getReferenceCopyrightStatus(ref);
                    if (isAr) {
                      if (cr === 'public_domain') return 'ملكية عامة / تراث مفتوح';
                      if (cr === 'open_license') return 'ترخيص مفتوح (داخلي)';
                      if (cr === 'authorized_permission') return 'مصرح به بإذن';
                      return 'محمي بحقوق النشر';
                    }
                    if (cr === 'public_domain') return 'Public domain';
                    if (cr === 'open_license') return 'Open license (internal)';
                    if (cr === 'authorized_permission') return 'Authorized permission';
                    return 'Copyrighted / protected';
                  })()}
                </div>
                {ref.auditedAt && (
                  <div className="font-id text-[10px] text-ink-subtle pt-0.5">
                    {isAr ? `تاريخ التدقيق: ${ref.auditedAt}` : `Audited: ${ref.auditedAt}`}
                  </div>
                )}
              </div>

              <div className="md:col-span-9 space-y-2">
                <h2 className="font-editorial text-xl font-bold text-ink">
                  {isAr ? ref.titleAr : ref.titleEn}
                </h2>
                <p className="text-sm text-ink-muted">
                  <span>{isAr ? ref.authorAr : ref.authorEn}</span>
                  <span className="mx-2 text-ink-subtle" aria-hidden="true">·</span>
                  <span>{isAr ? ref.disciplineAr : ref.disciplineEn}</span>
                </p>
                {ref.sourceMismatchNoteAr && (
                  <p className="text-xs text-forest bg-olive-tint/60 border border-line rounded px-3 py-2 leading-relaxed">
                    {isAr ? ref.sourceMismatchNoteAr : ref.sourceMismatchNoteEn}
                  </p>
                )}
                {ref.isUmbrellaEntry && ref.splitIntoIds && (
                  <p className="text-xs text-ink-muted bg-surface/60 border border-line rounded px-3 py-2 leading-relaxed">
                    {isAr
                      ? `سجل مظلة محفوظ — يُستشهد تفصيليًا بالمعرفين: ${ref.splitIntoIds.join(' · ')}`
                      : `Preserved umbrella record — cite standalone IDs: ${ref.splitIntoIds.join(' · ')}`}
                  </p>
                )}
                {(ref.publisherVerified || ref.editorOrInvestigator || ref.editionVerified || ref.yearVerified || ref.volumesCount || ref.numberingSystem || ref.isbnOrIdentifier) && (
                  <div className="text-xs text-ink-muted bg-surface/50 border border-line rounded px-3 py-2 space-y-1">
                    {ref.publisherVerified && (
                      <div><strong className="text-ink">{isAr ? 'الناشر: ' : 'Publisher: '}</strong>{ref.publisherVerified}</div>
                    )}
                    {ref.editorOrInvestigator && (
                      <div><strong className="text-ink">{isAr ? 'المحقق / العناية: ' : 'Editor: '}</strong>{ref.editorOrInvestigator}</div>
                    )}
                    {ref.editionVerified && (
                      <div><strong className="text-ink">{isAr ? 'الطبعة: ' : 'Edition: '}</strong>{ref.editionVerified}</div>
                    )}
                    {(ref.yearVerified || ref.volumesCount) && (
                      <div>
                        {ref.yearVerified && (
                          <span><strong className="text-ink">{isAr ? 'السنة: ' : 'Year: '}</strong>{ref.yearVerified}</span>
                        )}
                        {ref.yearVerified && ref.volumesCount && <span className="mx-2 text-ink-subtle">·</span>}
                        {ref.volumesCount && (
                          <span><strong className="text-ink">{isAr ? 'الأجزاء: ' : 'Volumes: '}</strong>{ref.volumesCount}</span>
                        )}
                      </div>
                    )}
                    {ref.numberingSystem && (
                      <div><strong className="text-ink">{isAr ? 'نظام الترقيم: ' : 'Numbering: '}</strong>{ref.numberingSystem}</div>
                    )}
                    {ref.isbnOrIdentifier && (
                      <div className="font-id text-[11px] text-ink-subtle">{ref.isbnOrIdentifier}</div>
                    )}
                  </div>
                )}
                <p className="text-xs text-ink-subtle leading-relaxed">
                  {isAr ? ref.publisherNoteAr : ref.publisherNoteEn}
                </p>
                {(ref.auditNoteAr || ref.auditNoteEn) && (
                  <p className="text-xs text-olive leading-relaxed">
                    {isAr ? ref.auditNoteAr : ref.auditNoteEn}
                  </p>
                )}
                <p className="text-xs text-ink-subtle">
                  {isAr ? ref.rightsNoteAr : ref.rightsNoteEn}
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-3 text-[11px] font-id text-olive">
                  {onOpenScholar &&
                    (SCHOLARS_BY_REF_ID[ref.id] || []).map((sch) => (
                      <button
                        key={sch.id}
                        type="button"
                        onClick={() => onOpenScholar(sch.id)}
                        className="font-sans font-medium text-forest hover:underline underline-offset-4 cursor-pointer"
                      >
                        {isAr ? `بطاقة العالم: ${sch.nameAr} (${sch.id})` : `Scholar: ${sch.nameEn} (${sch.id})`}
                      </button>
                    ))}
                  {ref.relatedVolumeIds.map((vid) => (
                    <button
                      key={vid}
                      type="button"
                      onClick={() => onJumpToVolume(vid)}
                      className="hover:underline underline-offset-4 cursor-pointer"
                    >
                      {vid}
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

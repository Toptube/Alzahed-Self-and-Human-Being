import {
  LanguageCode,
  ReferenceEntry,
  ScholarCategory,
  SourceClass,
} from '../types/encyclopedia';
import { REFERENCES_DB } from '../data/references';
import { ARTICLE_BY_ID, BOOK_BY_ID, VOLUME_BY_ID } from '../data/volumes';
import { SCHOLAR_BY_ID, WORK_BY_ID } from '../data/scholars';
import { ETHICAL_NODE_BY_ID } from '../data/ethicalCompass';

const ARABIC_INDIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

const ARABIC_ORDINALS = [
  '',
  'الأول',
  'الثاني',
  'الثالث',
  'الرابع',
  'الخامس',
  'السادس',
  'السابع',
  'الثامن',
  'التاسع',
  'العاشر',
  'الحادي عشر',
  'الثاني عشر',
  'الثالث عشر',
  'الرابع عشر',
  'الخامس عشر',
  'السادس عشر',
  'السابع عشر',
  'الثامن عشر',
  'التاسع عشر',
  'العشرون',
];

const REFERENCE_BY_ID: Record<string, ReferenceEntry> = Object.fromEntries(
  REFERENCES_DB.map((r) => [r.id, r])
);

/**
 * Convert ASCII digits to Arabic-Indic numerals in Arabic mode only.
 * Leaves non-Arabic locales in Western digits.
 */
export function formatNumber(value: number | string, lang: LanguageCode): string {
  const raw = String(value);
  if (lang !== 'ar') return raw;
  return raw.replace(/\d/g, (d) => ARABIC_INDIC_DIGITS[Number(d)]);
}

/**
 * Format integers with locale-appropriate grouping and digits.
 */
export function formatInteger(value: number, lang: LanguageCode): string {
  const grouped = Math.round(value).toLocaleString('en-US');
  return formatNumber(grouped, lang);
}

/**
 * Consistent pagination string across article, TOC, bottom bar, and resume banners.
 */
export function formatPaginationText(current: number, total: number, lang: LanguageCode): string {
  if (lang === 'ar') {
    return `الصفحة ${formatNumber(current, 'ar')} من ${formatNumber(total, 'ar')}`;
  }
  return `Page ${current} of ${total}`;
}

export function formatShortPage(pageNum: number, lang: LanguageCode): string {
  if (lang === 'ar') return `ص ${formatNumber(pageNum, 'ar')}`;
  return `p. ${pageNum}`;
}

export function formatCompactFraction(current: number, total: number, lang: LanguageCode): string {
  if (lang === 'ar') {
    return `${formatNumber(current, 'ar')} من ${formatNumber(total, 'ar')}`;
  }
  return `${current} / ${total}`;
}

export function formatPercent(pct: number, lang: LanguageCode): string {
  if (lang === 'ar') {
    return `${formatNumber(Math.round(pct), 'ar')}٪`;
  }
  return `${Math.round(pct)}%`;
}

export function formatOrdinal(n: number, lang: LanguageCode): string {
  if (lang === 'ar') {
    return ARABIC_ORDINALS[n] || `رقم ${formatNumber(n, 'ar')}`;
  }
  return `${n}`;
}

/**
 * Convert M01..M10 into natural human volume labels (ZERO technical IDs or Roman numerals in AR).
 */
export function formatVolumeLabel(volumeId: string, lang: LanguageCode): string {
  const match = volumeId.match(/^M(\d{2})$/);
  if (match) {
    const num = parseInt(match[1], 10);
    if (lang === 'ar') {
      return `المجلد ${formatOrdinal(num, 'ar')}`;
    }
    return `Volume ${num}`;
  }
  const vol = VOLUME_BY_ID[volumeId];
  if (vol) {
    return lang === 'ar'
      ? cleanVolumeTitle(vol.titleAr, vol.id, 'ar')
      : cleanVolumeTitle(vol.titleEn, vol.id, 'en');
  }
  return lang === 'ar' ? 'مجلد موسوعي' : 'Volume';
}

export function cleanVolumeTitle(rawTitle: string, _volumeId: string, lang: LanguageCode): string {
  if (lang === 'ar') {
    return rawTitle.replace(/^المجلد\s+[^:]+:\s*/, '').trim();
  }
  return rawTitle.replace(/^Volume\s+[^:]+:\s*/i, '').trim();
}

export function formatFullVolumeDisplay(volumeId: string, lang: LanguageCode): string {
  const vol = VOLUME_BY_ID[volumeId];
  const label = formatVolumeLabel(volumeId, lang);
  if (!vol) return label;
  const clean = cleanVolumeTitle(lang === 'ar' ? vol.titleAr : vol.titleEn, volumeId, lang);
  return `${label}: ${clean}`;
}

/**
 * Human label for book / part / chapter / section codes without exposing raw codes like P01 or C02.
 */
export function formatPartCodeLabel(code: string | undefined, lang: LanguageCode): string {
  if (!code) return '';
  const m = code.match(/^P(\d{2})$/);
  if (!m) return '';
  const num = parseInt(m[1], 10);
  return lang === 'ar' ? `الباب ${formatOrdinal(num, 'ar')}` : `Part ${num}`;
}

export function formatChapterCodeLabel(code: string | undefined, lang: LanguageCode): string {
  if (!code) return '';
  const m = code.match(/^C(\d{2})$/);
  if (!m) return '';
  const num = parseInt(m[1], 10);
  return lang === 'ar' ? `الفصل ${formatOrdinal(num, 'ar')}` : `Chapter ${num}`;
}

export function formatSourceClassLabel(cls: SourceClass, lang: LanguageCode): string {
  const ar: Record<SourceClass, string> = {
    Q: 'القرآن الكريم وعلومه',
    S: 'السنة النبوية وشروحها',
    T: 'التراث الإسلامي',
    P: 'علم النفس والطب الحديث',
    E: 'التربية والاجتماع',
    I: 'الرؤية التحريرية للزاهد',
  };
  const en: Record<SourceClass, string> = {
    Q: 'Quran & Sciences',
    S: 'Prophetic Sunnah & Commentary',
    T: 'Classical Islamic Heritage',
    P: 'Modern Psychology & Medicine',
    E: 'Education & Sociology',
    I: 'Zahed Editorial Perspective',
  };
  return lang === 'ar' ? ar[cls] : en[cls];
}

export function formatScholarCategoryLabel(cat: ScholarCategory, lang: LanguageCode): string {
  if (lang === 'ar') {
    if (cat === 'classical_islamic') return 'علماء التراث الإسلامي';
    if (cat === 'modern_psychology') return 'رواد علم النفس الحديث';
    if (cat === 'contemporary_research') return 'الباحثون المعاصرون';
    if (cat === 'institutional') return 'الهيئات والمؤسسات المرجعية';
    return 'الدراسات الأكاديمية';
  }
  if (cat === 'classical_islamic') return 'Classical Islamic Scholars';
  if (cat === 'modern_psychology') return 'Modern Psychology Pioneers';
  if (cat === 'contemporary_research') return 'Contemporary Researchers';
  if (cat === 'institutional') return 'Reference Institutions';
  return 'Academic Studies';
}

export function formatCopyrightLabel(status: string | undefined, lang: LanguageCode): string {
  if (lang === 'ar') {
    if (status === 'public_domain' || status === 'public_domain_verified') return 'ملكية عامة (الأصل التراثي)';
    if (status === 'open_license' || status === 'licensed') return 'ترخيص مفتوح';
    if (status === 'authorized_permission' || status === 'permission_granted') return 'مصرح به بإذن موثق';
    return 'محمي بحقوق النشر';
  }
  if (status === 'public_domain' || status === 'public_domain_verified') return 'Public Domain (original work)';
  if (status === 'open_license' || status === 'licensed') return 'Open License';
  if (status === 'authorized_permission' || status === 'permission_granted') return 'Authorized Permission';
  return 'Copyright Protected';
}

export function formatAvailabilityLabel(status: string | undefined, lang: LanguageCode): string {
  if (lang === 'ar') {
    if (status === 'full_text_available') return 'نص كامل متاح للقراءة';
    if (status === 'curated_public_domain_text') return 'مختارات موثقة من الأصل التراثي';
    if (status === 'editorial_study_only') return 'دراسة تحليلية وتلخيص أصلي';
    return 'بطاقة تعريفية بالكتاب';
  }
  if (status === 'full_text_available') return 'Full text available';
  if (status === 'curated_public_domain_text') return 'Curated public domain excerpts';
  if (status === 'editorial_study_only') return 'Original analytical summary & study';
  return 'Bibliographic profile';
}

export function formatContentKindLabel(kind: string | undefined, lang: LanguageCode): string {
  if (lang === 'ar') {
    if (kind === 'original_summary') return 'تلخيص تحليلي أصلي';
    if (kind === 'zahed_study') return 'دراسة تحليلية داخلية';
    if (kind === 'legal_full_text') return 'نص كامل مصرح به';
    return 'دراسة معرفية';
  }
  if (kind === 'original_summary') return 'Original analytical summary';
  if (kind === 'zahed_study') return 'Analytical study';
  if (kind === 'legal_full_text') return 'Licensed full text';
  return 'Analytical study';
}

/**
 * Natural reader-facing availability state — hides admin statuses like "planned", "draft", "published".
 */
export function formatReaderEntryStatus(
  status: string,
  hasFullContent: boolean,
  lang: LanguageCode
): string {
  if (lang === 'ar') {
    if (status === 'published' || (hasFullContent && status !== 'draft')) return 'مقال متاح للقراءة';
    if (hasFullContent) return 'قيد الإعداد والتحرير';
    return 'موضوع مخطط لم يُحرَّر بعد';
  }
  if (status === 'published' || (hasFullContent && status !== 'draft')) return 'Available to read';
  if (hasFullContent) return 'In editorial preparation';
  return 'Planned topic (not yet written)';
}

/**
 * Short natural citation for chips/footnotes/inline text: «إغاثة اللهفان» لابن القيم
 */
function shortenAuthor(authorRaw: string, lang: LanguageCode): string {
  if (!authorRaw) return '';
  const cleaned = authorRaw
    .replace(/\s*\([^)]*\)\s*/g, ' ')
    .replace(/،.*$/, '')
    .replace(/,.*$/, '')
    .trim();
  if (lang === 'ar' && cleaned.startsWith('كلام الله')) return '';
  return cleaned;
}

function shortenBookTitle(titleRaw: string): string {
  return titleRaw
    .replace(/\s*\([^)]*\)\s*/g, '')
    .trim();
}

export function formatReferenceShortTitle(refId: string, lang: LanguageCode): string {
  const ref = REFERENCE_BY_ID[refId];
  if (!ref) {
    return lang === 'ar' ? 'مرجع موثق' : 'Documented source';
  }
  const title = shortenBookTitle(lang === 'ar' ? ref.titleAr : ref.titleEn);
  const author = shortenAuthor(lang === 'ar' ? ref.authorAr : ref.authorEn, lang);
  if (lang === 'ar') {
    if (ref.id === 'REF-Q-001') return 'القرآن الكريم';
    if (author) return `«${title}» — ${author}`;
    return `«${title}»`;
  }
  if (ref.id === 'REF-Q-001') return 'The Noble Quran';
  if (author) return `${title} — ${author}`;
  return title;
}

export function formatReferenceCitationTitleOnly(refId: string, lang: LanguageCode): string {
  const ref = REFERENCE_BY_ID[refId];
  if (!ref) {
    return lang === 'ar' ? 'مرجع علمي' : 'Reference';
  }
  const title = shortenBookTitle(lang === 'ar' ? ref.titleAr : ref.titleEn);
  if (lang === 'ar') {
    if (ref.id === 'REF-Q-001') return 'القرآن الكريم';
    return `«${title}»`;
  }
  return title;
}

function cleanArTitleAcronyms(raw: string): string {
  return raw
    .replace(/\s*\((?:TIIP|DSM-5-TR|DSM-5|ICD-11|APA|WHO|IASP|OCD|CBT)(?:[,\s—–-][^)]*)?\)\s*/gi, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function formatWorkShortTitle(workId: string, lang: LanguageCode): string {
  const w = WORK_BY_ID[workId];
  if (!w) return lang === 'ar' ? 'مصنف من مكتبة العلماء' : 'Scholar Library work';
  const rawTitle = lang === 'ar' ? w.titleAr : w.titleEn;
  const title = lang === 'ar' ? cleanArTitleAcronyms(rawTitle) : rawTitle;
  const sch = SCHOLAR_BY_ID[w.scholarId];
  if (sch) {
    const rawName = lang === 'ar' ? sch.nameAr : sch.nameEn;
    const sName = lang === 'ar' ? cleanArTitleAcronyms(rawName) : rawName;
    return lang === 'ar' ? `«${title}» — ${sName}` : `${title} — ${sName}`;
  }
  return lang === 'ar' ? `«${title}»` : title;
}

export function formatArticleTitle(articleId: string, lang: LanguageCode): string {
  const art = ARTICLE_BY_ID[articleId];
  if (!art) {
    const book = BOOK_BY_ID[articleId];
    if (book) return lang === 'ar' ? book.titleAr : book.titleEn;
    const volMatch = articleId.match(/^M(\d{2})$/);
    if (volMatch) return formatVolumeLabel(articleId, lang);
    return lang === 'ar' ? 'مدخل ذو صلة' : 'Related entry';
  }
  return lang === 'ar' ? art.titleAr : art.titleEn;
}

/**
 * Strip epistemic letters like (Q), (T), (Q/T/I) and internal codes from section headings.
 */
export function sanitizeEditorialHeading(heading: string, lang: LanguageCode): string {
  if (!heading) return '';
  let out = heading
    // Remove (Q), (S), (T), (P), (E), (I), (Q/T), (S/T/I), etc.
    .replace(/\s*\([QSTPEI](?:\s*[/،,]\s*[QSTPEI])*\)\s*/g, ' ')
    // Remove any raw IDs in parentheses
    .replace(/\s*\((?:REF-[A-Z]-\d{3}|WRK-\d{3}|SCH-\d{3}|ZUH-\d{2}|FVR-\d{2}|CMP-\d{2}|DIG-\d{2}|M\d{2}(?:\.B\d{2})?(?:\.C\d{2})?(?:\.S\d{2})?(?:\.A\d{2})?)[^)]*\)\s*/g, ' ')
    // Replace standalone IDs if present
    .replace(/\b(?:REF-[A-Z]-\d{3}|WRK-\d{3}|SCH-\d{3}|ZUH-\d{2}|FVR-\d{2}|CMP-\d{2}|DIG-\d{2})\b/g, '')
    .replace(/\bM(\d{2})\b/g, (_m, n) => formatVolumeLabel(`M${n}`, lang))
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([:،,.])/g, '$1')
    .trim();

  if (lang === 'ar') {
    for (const [pattern, replacement] of AR_LATIN_GLOSSARY) {
      out = out.replace(pattern, replacement);
    }
    out = out.replace(/\s{2,}/g, ' ').trim();
    out = formatNumber(out, 'ar');
  }
  return out;
}

const AR_LATIN_GLOSSARY: [RegExp, string][] = [
  [/\bGazzaniga et al\.,?\s*/gi, 'غازانيغا وآخرون'],
  [/\bSchultz\s*&\s*Schultz\b/gi, 'شولتز وشولتز'],
  [/\bDSM-5-TR\b/g, 'الدليل التشخيصي والإحصائي للاضطرابات النفسية (الطبعة الخامسة المراجعة)'],
  [/\bDSM-5\b/g, 'الدليل التشخيصي والإحصائي للاضطرابات النفسية'],
  [/\bICD-11\b/g, 'التصنيف الدولي للأمراض (الإصدار الحادي عشر)'],
  [/\bADHD\b/g, 'اضطراب فرط الحركة وتشتت الانتباه'],
  [/\bOCD\b/g, 'اضطراب الوسواس القهري'],
  [/\bCBT\b/g, 'العلاج المعرفي السلوكي'],
  [/\bTIIP\b/g, 'العلاج النفسي الإسلامي المتكامل تقليديًا'],
  [/\bWHO\b/g, 'منظمة الصحة العالمية'],
  [/\bAPA\b/g, 'الجمعية الأمريكية لعلم النفس'],
  [/\bIQ\b/g, 'معدل الذكاء'],
  [/\bPTSD\b/g, 'اضطراب كرب ما بعد الصدمة'],
  [/\bEysenck\b/g, 'آيزنك'],
  [/\bKeane\b/g, 'كين'],
  [/\bFreud\b/g, 'فرويد'],
  [/\bGazzaniga\b/g, 'غازانيغا'],
  [/\bet al\.?/gi, 'وآخرون'],
  [/\bself-efficacy\b/gi, 'الكفاءة الذاتية'],
  [/\bPeer-Reviewed\b/gi, 'محكَّم علميًا'],
  [/\bStatistical Significance\b/gi, 'الدلالة الإحصائية'],
  [/\bEffect Size\b/gi, 'حجم الأثر'],
  [/\bReliability\b/gi, 'الثبات'],
  [/\bValidity\b/gi, 'الصدق'],
  [/\bego\b/gi, 'الأنا'],
  [/\bmind\b/gi, 'العقل'],
  [/\bAttachment and Loss\b/gi, 'التعلق والفقد'],
  [/\bheuristics\b/gi, 'الاستدلالات الذهنية السريعة'],
  [/\bmetacognition\b/gi, 'ما وراء المعرفة'],
  [/\bHedonic treadmill\b/gi, 'دائرة التكيّف اللذّي'],
  [/\bapproval-seeking\b/gi, 'طلب استحسان الآخرين'],
  [/\bauthenticity\b/gi, 'الأصالة النفسية'],
  [/\bresilience\b/gi, 'المرونة النفسية'],
  [/\bcatastrophizing\b/gi, 'التهويل الكارثي'],
  [/\bSuperego\b/gi, 'الأنا الأعلى'],
  [/\bId\b/g, 'الهو'],
  [/\brumination\b/gi, 'الاجترار الفكري'],
  [/\bEMRO\b/g, 'المكتب الإقليمي لشرق المتوسط'],
];

/**
 * Pure render-time editorial sanitizer.
 * Leaves ALL immutable data in `src/data/` untouched while ensuring readers
 * NEVER see raw system IDs, database codes, taxonomy letter tags, or mixed-language leaks.
 */
export function sanitizeProseForReader(text: string, lang: LanguageCode): string {
  if (!text) return '';
  let out = text;

  // 1) Remove parenthetical blocks containing ONLY technical reference/compass/ID codes
  //    e.g. "(REF-T-007)", "(REF-Q-002 — تصنيف فعلي T)", "(REF-P-002، REF-E-002)", "(ZUH-01..06)", "(FVR-05, 13)"
  out = out.replace(
    /\s*\(\s*(?:(?:REF-[A-Z]-\d{3}|WRK-\d{3}|SCH-\d{3}|ZUH-\d{2}(?:\.\.\d{2})?|FVR-\d{2}(?:\.\.\d{2})?|CMP-\d{2}(?:\.\.\d{2})?|DIG-\d{2}(?:\.\.\d{2})?)(?:\s*[،,;—\-–:/]\s*|\s+تصنيف\s+فعلي\s+[QSTPEI]|\s*effective\s+class\s+[QSTPEI]|\s+\d{2})*)+\s*\)/gi,
    ''
  );

  // 2) Replace mixed parenthetical citations like "(مثل شولتز وشولتز، REF-P-007)" -> "(مثل شولتز وشولتز)"
  out = out.replace(
    /[،,;]\s*(?:REF-[A-Z]-\d{3}|WRK-\d{3}|SCH-\d{3}|ZUH-\d{2}|FVR-\d{2}|CMP-\d{2}|DIG-\d{2})/g,
    ''
  );
  out = out.replace(
    /(?:REF-[A-Z]-\d{3}|WRK-\d{3}|SCH-\d{3}|ZUH-\d{2}|FVR-\d{2}|CMP-\d{2}|DIG-\d{2})\s*[،,;]/g,
    ''
  );

  // 3) Replace inline article/book IDs like M01.B03.C01.S01.A01 or M02.B01 with human titles
  out = out.replace(
    /\bM\d{2}\.B\d{2}(?:\.C\d{2})?(?:\.S\d{2})?(?:\.A\d{2})?\b/g,
    (id) => {
      const title = formatArticleTitle(id, lang);
      return lang === 'ar' ? `«${title}»` : `"${title}"`;
    }
  );

  // 4) Replace standalone REF-X-NNN with natural source name
  out = out.replace(/\bREF-[A-Z]-\d{3}\b/g, (id) => formatReferenceCitationTitleOnly(id, lang));

  // 5) Replace standalone WRK-NNN with natural work name
  out = out.replace(/\bWRK-\d{3}\b/g, (id) => formatWorkShortTitle(id, lang));

  // 6) Replace standalone SCH-NNN with scholar name
  out = out.replace(/\bSCH-\d{3}\b/g, (id) => {
    const s = SCHOLAR_BY_ID[id];
    if (!s) return lang === 'ar' ? 'أحد العلماء' : 'a noted scholar';
    return lang === 'ar' ? s.nameAr : s.nameEn;
  });

  // 7) Replace standalone compass IDs (ZUH-01, CMP-01, DIG-01, FVR-05) with human title if known
  out = out.replace(/\b(?:ZUH|CMP|DIG|FVR)-\d{2}\b/g, (id) => {
    const node = ETHICAL_NODE_BY_ID[id];
    if (!node) return '';
    return lang === 'ar' ? node.titleAr : node.titleEn;
  });

  // 8) Replace bare volume codes (M01..M10) with ordinal volume labels
  out = out.replace(/\b(M(?:0[1-9]|10))\b/g, (vid) => formatVolumeLabel(vid, lang));

  // 9) Remove inline taxonomy letter tags like (Q), (T), (Q/T), (S/T/I), "تصنيف فعلي T", "Class I"
  out = out.replace(/\s*\([QSTPEI](?:\s*[/،,]\s*[QSTPEI])*\)/g, '');
  out = out.replace(/\s*—\s*تصنيف\s+فعلي\s+[QSTPEI]/g, '');
  out = out.replace(/\s*\(تصنيف\s+[QSTPEI]\)/g, '');
  out = out.replace(/\s*\(Class\s+[QSTPEI]\)/gi, '');

  // 10) Remove stray empty parentheses or dangling punctuation from stripped codes
  out = out.replace(/\(\s*\)/g, '');
  out = out.replace(/\s+([،,؛;.!؟?:])/g, '$1');
  out = out.replace(/([،,؛;])\s*([،,؛;.!؟?])/g, '$2');
  out = out.replace(/\s{2,}/g, ' ').trim();

  // 11) Strict language polish for Arabic edition
  if (lang === 'ar') {
    // Strip redundant parenthetical Latin acronyms when preceded by Arabic wording
    out = out.replace(
      /\s*\((?:TIIP|DSM-5-TR|DSM-5|ICD-11|APA|WHO|IASP|OCD|CBT)(?:[,\s—–-][^)]*)?\)/gi,
      ''
    );
    for (const [pattern, replacement] of AR_LATIN_GLOSSARY) {
      out = out.replace(pattern, replacement);
    }
    // Remove leftover empty slash/comma artifacts and normalize digits
    out = out.replace(/\(\s*[/،,]\s*\)/g, '');
    out = out.replace(/\s{2,}/g, ' ').trim();
    out = formatNumber(out, 'ar');
  }

  return out;
}

/**
 * Check if any raw internal identifier leaks into a rendered display string.
 * Used by Phase 9 automated verification tests.
 */
export function detectRawTechnicalIds(text: string): string[] {
  if (!text) return [];
  const regex =
    /\b(?:REF-[A-Z]-\d{3}|WRK-\d{3}|SCH-\d{3}|ZUH-\d{2}|FVR-\d{2}|CMP-\d{2}|DIG-\d{2}|M\d{2}\.B\d{2}(?:\.C\d{2})?(?:\.S\d{2})?(?:\.A\d{2})?|M(?:0[1-9]|10)|ZAHED-LIB-[A-Z0-9-]+|source_ready|blueprintOnly|schemaVersion|metadata_only|original_summary|zahed_study|legal_full_text)\b/g;
  const matches = text.match(regex) || [];
  return Array.from(new Set(matches));
}

export function detectHeadingEpistemicTags(text: string): string[] {
  if (!text) return [];
  return text.match(/\([QSTPEI](?:\s*[/،,]\s*[QSTPEI])*\)/g) || [];
}

/**
 * Normalize Arabic date strings softly for reader display (e.g., 2026-12-24 -> ٢٠٢٦/١٢/٢٤)
 */
export function formatEditorialDate(isoDate: string | undefined, lang: LanguageCode): string {
  if (!isoDate) return '';
  if (lang !== 'ar') return isoDate;
  const parts = isoDate.split('-');
  if (parts.length !== 3) return formatNumber(isoDate, 'ar');
  return formatNumber(`${parts[0]}/${parts[1]}/${parts[2]}`, 'ar');
}

/**
 * Format a clean reader-friendly reference citation line without raw IDs or letter codes.
 */
export function formatReferenceLine(ref: ReferenceEntry, lang: LanguageCode): {
  title: string;
  author: string;
  classLabel: string;
  statusLabel: string;
} {
  const effectiveCls = ref.effectiveSourceClass || ref.sourceClass;
  const statusLabel =
    ref.verificationStatus === 'verified'
      ? lang === 'ar' ? 'موثق البيانات' : 'Verified metadata'
      : ref.verificationStatus === 'partially_verified'
        ? lang === 'ar' ? 'تحقق جزئي — الصفحات قيد المطابقة' : 'Partially verified — pagination pending'
        : ref.verificationStatus === 'invalid'
          ? lang === 'ar' ? 'مرجع مستبعد' : 'Excluded'
          : lang === 'ar' ? 'قيد المراجعة الببليوغرافية' : 'Under bibliographic review';

  return {
    title: lang === 'ar' ? ref.titleAr : ref.titleEn,
    author: lang === 'ar' ? ref.authorAr : ref.authorEn,
    classLabel: formatSourceClassLabel(effectiveCls, lang),
    statusLabel,
  };
}

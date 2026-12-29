/**
 * ZAHED Unified Encyclopedic Quality Standard — v37.0.0
 * Mandatory across ALL volumes (M01–M10), legacy entries, Phase 26–36 entries,
 * and every newly authored or updated article going forward.
 *
 * Word counts measure prose body independently for AR and EN, EXCLUDING headings,
 * summaries, FAQs, misconceptions, reference lists, and technical metadata.
 */

export const ZAHED_QUALITY_STANDARD_V37 = {
  standardVersion: '37.0.0',
  effectiveDate: '2026-12-28',
  appliesToAllVolumes: ['M01', 'M02', 'M03', 'M04', 'M05', 'M06', 'M07', 'M08', 'M09', 'M10'] as const,
  minBodyWordsPerLanguage: 600,
  optimalBodyWordsMin: 650,
  optimalBodyWordsMax: 800,
  draftDowngradeThresholdWords: 120,
  requiredPillars: [
    {
      id: 'framing',
      titleAr: 'تأطير المشكلة أو السؤال',
      titleEn: 'Framing the Problem & Scope',
      targetWordsMin: 100,
      targetWordsMax: 150,
    },
    {
      id: 'scripture',
      titleAr: 'العرض من القرآن والسنة',
      titleEn: 'Quran & Sunnah Perspective',
      targetWordsMin: 150,
      targetWordsMax: 200,
    },
    {
      id: 'psychology',
      titleAr: 'الطرح النفسي والعلمي',
      titleEn: 'Psychological & Scientific Perspective',
      targetWordsMin: 200,
      targetWordsMax: 250,
    },
    {
      id: 'practice',
      titleAr: 'التطبيق العملي اليومي',
      titleEn: 'Everyday Practical Application',
      targetWordsMin: 100,
      targetWordsMax: 150,
    },
  ] as const,
  citationPolicy: {
    requireVerifiedPeerReviewedWhenAppropriate: true,
    requireInTextClaimBinding: true,
    forbidPsychologyToProveShariaRulings: true,
    forbidScriptureAsEmpiricalProofOfPsychologicalTheory: true,
    forbidFabricatedDoiOrPmid: true,
    forbidPromotingPartialWithoutEvidence: true,
  },
  nonNegotiableValues: ['الزهد', 'الفروسية', 'الرحمة', 'العلم', 'الأمانة'] as const,
} as const;

export function countProseWords(text?: string): number {
  if (!text) return 0;
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function countSectionBodyWords(
  article: {
    sections?: Array<{
      bodyAr?: string;
      bodyEn?: string;
      bulletsAr?: string[];
      bulletsEn?: string[];
    }>;
  } | undefined,
  lang: 'Ar' | 'En',
  includeBullets = true
): number {
  if (!article?.sections) return 0;
  let total = 0;
  for (const s of article.sections) {
    total += countProseWords(s[`body${lang}`]);
    if (includeBullets) {
      const bullets = s[`bullets${lang}`];
      if (Array.isArray(bullets)) {
        for (const b of bullets) total += countProseWords(b);
      }
    }
  }
  return total;
}

export type QualityTier =
  | 'priority_1_lt_120'
  | 'priority_2_120_299'
  | 'priority_3_300_599'
  | 'priority_4_ge_600_needs_review'
  | 'priority_5_compliant_candidate';

export function classifyQualityTier(
  bodyWordsAr: number,
  bodyWordsEn: number,
  hasFourPillars: boolean,
  hasVerifiedPeerRef: boolean
): QualityTier {
  const minW = Math.min(bodyWordsAr, bodyWordsEn);
  if (minW < 120) return 'priority_1_lt_120';
  if (minW < 300) return 'priority_2_120_299';
  if (minW < 600) return 'priority_3_300_599';
  if (!hasFourPillars || !hasVerifiedPeerRef) return 'priority_4_ge_600_needs_review';
  return 'priority_5_compliant_candidate';
}

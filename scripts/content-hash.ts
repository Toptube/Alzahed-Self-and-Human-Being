import crypto from 'node:crypto';
import type { ArticleBlueprint, FullArticleContent } from '../src/types/encyclopedia';

export interface CanonicalArticleSnapshot {
  id: string;
  bookId: string;
  volumeId: string;
  status: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  publicationStatus: string | null;
  sections: Array<{
    key: string;
    headingAr: string;
    headingEn: string;
    bodyAr: string;
    bodyEn: string;
    bulletsAr: string[];
    bulletsEn: string[];
    citationIds: string[];
  }>;
  faqsAr: Array<{ q: string; a: string }>;
  faqsEn: Array<{ q: string; a: string }>;
  misconceptionsAr: string[];
  misconceptionsEn: string[];
  refIds: string[];
}

export interface LockedBaselineEntry {
  bookId: string;
  status: string;
  sha256: string;
  sectionsCount: number;
}

export interface LockedBaselineFile {
  baselineVersion: string;
  parentBaseline?: string;
  lockedScopes: string[];
  totalLockedEntries: number;
  v29Totals?: {
    articles: number;
    published: number;
    drafted: number;
    blueprintOnly: number;
    totalWordsAr: number;
    totalWordsEn: number;
    references: number;
    verifiedReferences: number;
    partiallyVerifiedReferences: number;
  };
  totals?: {
    articles: number;
    published: number;
    drafted: number;
    blueprintOnly: number;
    totalWordsAr: number;
    totalWordsEn: number;
    references: number;
    verifiedReferences: number;
    partiallyVerifiedReferences: number;
    crossLinks: number;
  };
  entries: Record<string, LockedBaselineEntry>;
}

/**
 * Produces a deterministic structured content snapshot excluding volatile/technical
 * metadata (timestamps, cross-links, UI flags, audit/editorial display notes).
 */
export function canonicalizeArticle(
  bp: ArticleBlueprint,
  s: FullArticleContent | undefined
): CanonicalArticleSnapshot {
  return {
    id: bp.id,
    bookId: bp.bookId,
    volumeId: bp.volumeId,
    status: bp.status,
    titleAr: bp.titleAr,
    titleEn: bp.titleEn,
    summaryAr: bp.summaryAr,
    summaryEn: bp.summaryEn,
    publicationStatus: s?.publicationStatus ?? null,
    sections: (s?.sections || []).map((x) => ({
      key: x.key,
      headingAr: x.headingAr,
      headingEn: x.headingEn,
      bodyAr: x.bodyAr,
      bodyEn: x.bodyEn,
      bulletsAr: x.bulletsAr || [],
      bulletsEn: x.bulletsEn || [],
      citationIds: x.citationIds || [],
    })),
    faqsAr: s?.faqsAr || [],
    faqsEn: s?.faqsEn || [],
    misconceptionsAr: s?.misconceptionsAr || [],
    misconceptionsEn: s?.misconceptionsEn || [],
    refIds: s?.refIds || [],
  };
}

export function sha256Json(obj: unknown): string {
  return crypto.createHash('sha256').update(JSON.stringify(obj)).digest('hex');
}

export function verifyLockedEntries(
  baseline: LockedBaselineFile,
  articleById: Record<string, ArticleBlueprint>,
  samplesById: Record<string, FullArticleContent>
): { missing: string[]; metaMismatches: string[]; hashMismatches: string[] } {
  const missing: string[] = [];
  const metaMismatches: string[] = [];
  const hashMismatches: string[] = [];

  for (const [id, expected] of Object.entries(baseline.entries)) {
    const bp = articleById[id];
    if (!bp) {
      missing.push(id);
      continue;
    }
    if (bp.bookId !== expected.bookId || bp.status !== expected.status) {
      metaMismatches.push(id);
      continue;
    }
    const sample = samplesById[id];
    const actualHash = sha256Json(canonicalizeArticle(bp, sample));
    if (actualHash !== expected.sha256) {
      hashMismatches.push(id);
    }
  }

  return { missing, metaMismatches, hashMismatches };
}

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {
  ALL_ARTICLES,
  ALL_BOOKS,
  ARTICLE_BY_ID,
  ARTICLE_GOVERNANCE_BY_ID,
  ARTICLE_GOVERNANCE_REGISTRY,
  BOOK_BY_ID,
  ENCYCLOPEDIA_STATS,
  VOLUMES,
} from '../src/data/volumes';
import { SAMPLE_ARTICLES } from '../src/data/articles';
import { REFERENCES_DB } from '../src/data/references';
import { WORK_BY_ID } from '../src/data/scholars';
import { INTERNAL_PUBLICATION_AUDIT_LOG } from '../src/data/internalPublicationLog';
import { computeLanguageRegistrySummary } from '../src/data/editorialGovernance';
import { searchGlobalContent } from '../src/utils/globalSearch';
import { shouldShowClinicalSafetyBanner } from '../src/utils/safetyPolicy';
import { UI_STRINGS } from '../src/data/i18n';
import { ArticleReader } from '../src/components/ArticleReader';
import { ZahedBookReader } from '../src/components/ZahedBookReader';

/**
 * ZAHED Human & Psychology Encyclopedia — Permanent Verification Suite
 * Zero external test dependencies: runs on Node 22 built-in `node:test` via `tsx`.
 *
 * Usage:
 *   npm run test:verify
 *
 * Note on scope: Passing these automated checks validates structural integrity,
 * cross-links, reference resolution, search ranking, language boundaries,
 * locked-content SHA-256 fingerprints, and safety-banner gating. It does NOT
 * replace human Sharia, clinical, psychological, or linguistic review.
 */

interface LockedBaseline {
  baselineVersion: string;
  lockedScopes: string[];
  totalLockedEntries: number;
  v29Totals: {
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
  entries: Record<
    string,
    {
      bookId: string;
      status: string;
      sha256: string;
      sectionsCount: number;
    }
  >;
}

const BASELINE_PATH = 'scripts/locked-baseline-v29.json';
const LOCKED_BASELINE: LockedBaseline = JSON.parse(fs.readFileSync(BASELINE_PATH, 'utf8'));

function canonicalizeArticle(bp: (typeof ALL_ARTICLES)[number], s: (typeof SAMPLE_ARTICLES)[string] | undefined) {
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

function sha256Json(obj: unknown): string {
  return crypto.createHash('sha256').update(JSON.stringify(obj)).digest('hex');
}

function findDuplicates(values: string[]): string[] {
  const seen = new Set<string>();
  const dups = new Set<string>();
  for (const v of values) {
    if (seen.has(v)) dups.add(v);
    seen.add(v);
  }
  return Array.from(dups);
}

describe('A. Structural Integrity & Unique Identifiers', () => {
  it('has zero duplicate article IDs', () => {
    const dups = findDuplicates(ALL_ARTICLES.map((a) => a.id));
    assert.deepEqual(dups, [], `Duplicate article IDs: ${dups.join(', ')}`);
  });

  it('has zero duplicate reference IDs', () => {
    const dups = findDuplicates(REFERENCES_DB.map((r) => r.id));
    assert.deepEqual(dups, [], `Duplicate reference IDs: ${dups.join(', ')}`);
  });

  it('has zero duplicate work IDs in scholar library', () => {
    const workKeys = Object.keys(WORK_BY_ID);
    assert.ok(workKeys.length > 0, 'WORK_BY_ID should not be empty');
    const dups = findDuplicates(workKeys);
    assert.deepEqual(dups, [], `Duplicate work IDs: ${dups.join(', ')}`);
  });

  it('maintains valid volume -> book -> chapter -> section -> article hierarchy', () => {
    const volIds = new Set(VOLUMES.map((v) => v.id));
    assert.equal(VOLUMES.length, 10);
    for (const book of ALL_BOOKS) {
      assert.ok(volIds.has(book.volumeId), `Book ${book.id} references missing volume ${book.volumeId}`);
      assert.ok(book.articles.length > 0, `Book ${book.id} has no articles`);
      for (const art of book.articles) {
        assert.equal(art.bookId, book.id, `Article ${art.id} bookId mismatch`);
        assert.equal(art.volumeId, book.volumeId, `Article ${art.id} volumeId mismatch`);
        assert.match(art.id, /^M\d{2}\.B\d{2}\.C\d{2}\.S\d{2}\.A\d{2}$/, `Invalid canonical ID ${art.id}`);
        assert.ok(art.id.startsWith(`${book.id}.`), `Article ${art.id} does not sit under ${book.id}`);
        assert.ok(art.chapterTitleAr && art.chapterTitleEn, `Article ${art.id} missing chapter titles`);
        assert.ok(art.sectionTitleAr && art.sectionTitleEn, `Article ${art.id} missing section titles`);
      }
    }
    assert.equal(ALL_ARTICLES.length, 467);
  });

  it('matches taxonomy counts with ENCYCLOPEDIA_STATS and audit log', () => {
    const pub = ALL_ARTICLES.filter((a) => a.status === 'published').length;
    const draft = ALL_ARTICLES.filter((a) => a.status === 'draft').length;
    const planned = ALL_ARTICLES.filter((a) => a.status === 'planned').length;

    assert.equal(ENCYCLOPEDIA_STATS.articles, ALL_ARTICLES.length);
    assert.equal(ENCYCLOPEDIA_STATS.published, pub);
    assert.equal(ENCYCLOPEDIA_STATS.drafted, draft);
    assert.equal(ENCYCLOPEDIA_STATS.blueprintOnly, planned);
    assert.equal(pub + draft + planned, ALL_ARTICLES.length);
    assert.equal(INTERNAL_PUBLICATION_AUDIT_LOG.length, pub);
    assert.equal(Object.keys(SAMPLE_ARTICLES).length, pub + draft);

    // Phase 31 scope guard: Volume VI closed at 34/34, M07.B01 at 7/7, M07.B02–B05 strictly 38 planned, M08–M10 untouched
    const m06 = ALL_ARTICLES.filter((a) => a.volumeId === 'M06');
    assert.equal(m06.length, 34);
    assert.equal(m06.filter((a) => a.status === 'published').length, 34);

    const m07b01 = ALL_ARTICLES.filter((a) => a.bookId === 'M07.B01');
    assert.equal(m07b01.length, 7);
    assert.equal(m07b01.filter((a) => a.status === 'published').length, 7);

    const m07Rest = ALL_ARTICLES.filter((a) => a.volumeId === 'M07' && a.bookId !== 'M07.B01');
    assert.equal(m07Rest.length, 38);
    assert.equal(m07Rest.filter((a) => a.status === 'published').length, 0);
    assert.equal(m07Rest.filter((a) => a.status === 'draft').length, 0);
    assert.equal(m07Rest.filter((a) => a.status === 'planned').length, 38);

    const m08To10 = ALL_ARTICLES.filter((a) => ['M08', 'M09', 'M10'].includes(a.volumeId));
    assert.equal(m08To10.filter((a) => a.status === 'published').length, 0);
    assert.equal(m08To10.filter((a) => a.status === 'draft').length, 1);
    assert.equal(m08To10.filter((a) => a.status === 'planned').length, 145);
  });

  it('tracks exact Phase 31 delta above untouched v29 baseline (M07.B01 only: +7 articles, +2945 AR, +2650 EN)', () => {
    assert.equal(ENCYCLOPEDIA_STATS.articles, LOCKED_BASELINE.v29Totals.articles);
    assert.equal(ENCYCLOPEDIA_STATS.published, LOCKED_BASELINE.v29Totals.published + 7);
    assert.equal(ENCYCLOPEDIA_STATS.drafted, LOCKED_BASELINE.v29Totals.drafted);
    assert.equal(ENCYCLOPEDIA_STATS.blueprintOnly, LOCKED_BASELINE.v29Totals.blueprintOnly - 7);
    assert.equal(ENCYCLOPEDIA_STATS.totalWordsAr, LOCKED_BASELINE.v29Totals.totalWordsAr + 2945);
    assert.equal(ENCYCLOPEDIA_STATS.totalWordsEn, LOCKED_BASELINE.v29Totals.totalWordsEn + 2650);
  });
});

describe('B. References, Citations & Linked Works Integrity', () => {
  const refIds = new Set(REFERENCES_DB.map((r) => r.id));

  it('resolves every citationId and refId to an existing reference in REFERENCES_DB', () => {
    const broken: string[] = [];
    for (const [aid, sample] of Object.entries(SAMPLE_ARTICLES)) {
      for (const rid of sample.refIds) {
        if (!refIds.has(rid)) broken.push(`${aid}:refIds:${rid}`);
      }
      for (const sec of sample.sections) {
        for (const cid of sec.citationIds || []) {
          if (!refIds.has(cid)) broken.push(`${aid}:${sec.key}:citationId:${cid}`);
        }
      }
    }
    assert.deepEqual(broken, [], `Broken reference/citation IDs: ${broken.join(', ')}`);
  });

  it('resolves every blueprint referenceId to an existing reference', () => {
    const broken: string[] = [];
    for (const art of ALL_ARTICLES) {
      for (const rid of art.referenceIds || []) {
        if (!refIds.has(rid)) broken.push(`${art.id}:${rid}`);
      }
    }
    assert.deepEqual(broken, [], `Broken blueprint referenceIds: ${broken.join(', ')}`);
  });

  it('resolves every linkedWorkId to an existing scholar library work', () => {
    const broken: string[] = [];
    for (const [aid, sample] of Object.entries(SAMPLE_ARTICLES)) {
      for (const wid of sample.linkedWorkIds || []) {
        if (!WORK_BY_ID[wid]) broken.push(`${aid}:${wid}`);
      }
    }
    assert.deepEqual(broken, [], `Broken linkedWorkIds: ${broken.join(', ')}`);
  });

  it('tracks remaining legacy uncited refs strictly (<= 10 after Phase 30 M01.B04.A08 repair)', () => {
    const remaining: string[] = [];
    for (const [aid, sample] of Object.entries(SAMPLE_ARTICLES)) {
      const cited = new Set(sample.sections.flatMap((s) => s.citationIds || []));
      for (const rid of sample.refIds) {
        if (!cited.has(rid)) remaining.push(`${aid}:${rid}`);
      }
    }
    // Verify the 3 repaired inline technical links in M01.B04.C01.S01.A08 stay linked
    const a08Science = SAMPLE_ARTICLES['M01.B04.C01.S01.A08']?.sections.find((s) => s.key === 'science');
    assert.ok(a08Science, 'M01.B04.C01.S01.A08 science section must exist');
    for (const rid of ['REF-T-001', 'REF-T-004', 'REF-T-016']) {
      assert.ok(a08Science.citationIds?.includes(rid), `Missing repaired link ${rid} in M01.B04.C01.S01.A08`);
    }
    // Known documented open legacy items must not grow silently
    assert.equal(remaining.length, 10, `Expected exactly 10 documented open legacy refs, found ${remaining.length}: ${remaining.join(', ')}`);
  });

  it('only adds verified peer-reviewed references (+2 in Phase 31) and never inflates partially_verified records', () => {
    const verified = REFERENCES_DB.filter((r) => r.verificationStatus === 'verified').length;
    const partial = REFERENCES_DB.filter((r) => r.verificationStatus === 'partially_verified').length;
    const catalog = REFERENCES_DB.filter((r) => Boolean(r.catalogUrl)).length;

    assert.equal(REFERENCES_DB.length, LOCKED_BASELINE.v29Totals.references + 2);
    assert.equal(verified, LOCKED_BASELINE.v29Totals.verifiedReferences + 2);
    assert.equal(partial, LOCKED_BASELINE.v29Totals.partiallyVerifiedReferences);
    assert.equal(catalog, 6);
  });
});

describe('C. Cross-Links Integrity', () => {
  it('has zero broken, self-referencing, or duplicate cross-links', () => {
    const broken: string[] = [];
    const selfLinks: string[] = [];
    const duplicateLinks: string[] = [];
    let total = 0;

    for (const art of ALL_ARTICLES) {
      const seen = new Set<string>();
      for (const relId of art.relatedIds || []) {
        total++;
        if (!ARTICLE_BY_ID[relId]) broken.push(`${art.id}->${relId}`);
        if (relId === art.id) selfLinks.push(art.id);
        if (seen.has(relId)) duplicateLinks.push(`${art.id}->${relId}`);
        seen.add(relId);
      }
    }

    assert.deepEqual(broken, [], `Broken cross-links: ${broken.join(', ')}`);
    assert.deepEqual(selfLinks, [], `Self-referencing cross-links: ${selfLinks.join(', ')}`);
    assert.deepEqual(duplicateLinks, [], `Duplicate cross-links: ${duplicateLinks.join(', ')}`);
    assert.equal(total, ENCYCLOPEDIA_STATS.crossLinks);
    assert.equal(total, 210);
  });
});

describe('D. Language Boundaries & Anti-Misrepresentation', () => {
  const ARABIC_CHAR_RE = /[\u0600-\u06FF]/;
  const RAW_TAG_RE = /<\/?(?:div|span|p|br|script|style|section|article|h[1-6])\b/i;

  it('has zero Arabic characters inside English article prose (M06 complete check)', () => {
    const hits: string[] = [];
    for (const [aid, sample] of Object.entries(SAMPLE_ARTICLES)) {
      if (!aid.startsWith('M06.')) continue;
      for (const sec of sample.sections) {
        const en = [sec.headingEn, sec.bodyEn, ...(sec.bulletsEn || [])].join(' ');
        if (ARABIC_CHAR_RE.test(en)) hits.push(`${aid}:${sec.key}`);
      }
    }
    assert.deepEqual(hits, [], `Arabic characters found in M06 English prose: ${hits.join(', ')}`);
  });

  it('has zero raw Latin letters inside Arabic article prose of M06.B01–M06.B04', () => {
    const hits: string[] = [];
    for (const [aid, sample] of Object.entries(SAMPLE_ARTICLES)) {
      if (!aid.startsWith('M06.')) continue;
      for (const sec of sample.sections) {
        const ar = [sec.headingAr, sec.bodyAr, ...(sec.bulletsAr || [])].join(' ');
        if (/[A-Za-z]/.test(ar)) hits.push(`${aid}:${sec.key}`);
      }
    }
    assert.deepEqual(hits, [], `Latin letters found in M06 Arabic prose: ${hits.join(', ')}`);
  });

  it('has zero raw HTML tags inside any authored article prose', () => {
    const hits: string[] = [];
    for (const [aid, sample] of Object.entries(SAMPLE_ARTICLES)) {
      for (const sec of sample.sections) {
        const combined = [sec.bodyAr, sec.bodyEn, ...(sec.bulletsAr || []), ...(sec.bulletsEn || [])].join(' ');
        if (RAW_TAG_RE.test(combined)) hits.push(`${aid}:${sec.key}`);
      }
    }
    assert.deepEqual(hits, [], `Raw HTML tags found in prose: ${hits.join(', ')}`);
  });

  it('reports zero raw article IDs leaked inside M06 and M07.B01 prose', () => {
    const RAW_ID_RE = /\b(?:M\d{2}\.[A-Z]\d{2}(?:\.[A-Z]\d{2})*|REF-[A-Z]+-\d{3}|WRK-\d{3}|SCH-\d{3})\b/;
    const hits: string[] = [];
    for (const [aid, sample] of Object.entries(SAMPLE_ARTICLES)) {
      if (!aid.startsWith('M06.') && !aid.startsWith('M07.B01.')) continue;
      for (const sec of sample.sections) {
        const combined = [sec.bodyAr, sec.bodyEn, ...(sec.bulletsAr || []), ...(sec.bulletsEn || [])].join(' ');
        if (RAW_ID_RE.test(combined)) hits.push(`${aid}:${sec.key}`);
      }
    }
    assert.deepEqual(hits, [], `Raw technical IDs leaked inside M06/M07.B01 prose: ${hits.join(', ')}`);
  });

  it('keeps M07.B01 bilingual prose strictly script-pure, free of REF-T-006, and 100% cited', () => {
    const m07b01Entries = Object.entries(SAMPLE_ARTICLES).filter(([aid]) => aid.startsWith('M07.B01.'));
    assert.equal(m07b01Entries.length, 7);
    const hits: string[] = [];
    for (const [aid, sample] of m07b01Entries) {
      if (sample.refIds.includes('REF-T-006')) hits.push(`${aid}:REF-T-006`);
      const cited = new Set<string>();
      for (const sec of sample.sections) {
        const ar = [sec.headingAr, sec.bodyAr, ...(sec.bulletsAr || [])].join(' ');
        const en = [sec.headingEn, sec.bodyEn, ...(sec.bulletsEn || [])].join(' ');
        if (/[A-Za-z]/.test(ar)) hits.push(`${aid}:${sec.key}:latin-in-ar`);
        if (ARABIC_CHAR_RE.test(en)) hits.push(`${aid}:${sec.key}:arabic-in-en`);
        for (const c of sec.citationIds || []) cited.add(c);
      }
      for (const r of sample.refIds) {
        if (!cited.has(r)) hits.push(`${aid}:uncited:${r}`);
      }
      for (const c of cited) {
        if (!sample.refIds.includes(c)) hits.push(`${aid}:unlisted:${c}`);
      }
    }
    assert.deepEqual(hits, [], `M07.B01 purity/citation issues: ${hits.join(', ')}`);
  });

  it('keeps the 7 UI-only languages strictly at 0 authored/translated articles', () => {
    const summary = computeLanguageRegistrySummary(ALL_ARTICLES);
    assert.equal(summary.length, 9);
    const uiOnly = summary.filter((l) => l.code !== 'ar' && l.code !== 'en');
    assert.equal(uiOnly.length, 7);
    for (const lang of uiOnly) {
      assert.equal(lang.articlesWithOriginal, 0, `${lang.code} must have 0 original articles`);
      assert.equal(lang.articlesWithCompleteTranslation, 0, `${lang.code} must have 0 translated articles`);
      assert.equal(lang.articlesAvailableForPublication, 0, `${lang.code} must have 0 publishable articles`);
    }
  });

  it('provides calm clinical safety strings in AR & EN (and inherits EN cleanly in 7 UI-only langs)', () => {
    assert.ok(UI_STRINGS.ar.misc.clinicalSafetyTitle.length > 0);
    assert.ok(UI_STRINGS.ar.misc.clinicalSafetyBody.length > 30);
    assert.ok(UI_STRINGS.en.misc.clinicalSafetyTitle.length > 0);
    assert.ok(UI_STRINGS.en.misc.clinicalSafetyBody.length > 30);
    for (const code of ['fr', 'tr', 'de', 'nl', 'id', 'it', 'es'] as const) {
      assert.equal(UI_STRINGS[code].misc.clinicalSafetyBody, UI_STRINGS.en.misc.clinicalSafetyBody);
    }
  });
});

describe('E. Global Search Ranking & Word-Boundary Safety', () => {
  it('ranks ACT at #1 for Acceptance & Commitment Therapy without substring pollution', () => {
    const res = searchGlobalContent('ACT', 'all', 5);
    assert.ok(res.length > 0);
    assert.equal(res[0].key, 'art:M06.B02.C01.S01.A05');
  });

  it('ranks CBT at #1 for Cognitive Behavioral Therapy', () => {
    const res = searchGlobalContent('CBT', 'all', 5);
    assert.ok(res.length > 0);
    assert.equal(res[0].key, 'art:M06.B02.C01.S01.A01');
  });

  it('discovers Tawakkul entries in top 2 via transliteration alias', () => {
    const res = searchGlobalContent('Tawakkul', 'all', 5);
    const top2 = res.slice(0, 2).map((r) => r.key);
    assert.ok(top2.includes('art:M02.B04.C01.S01.A09'), `Expected M02.B04.A09 in top 2, got ${top2.join(', ')}`);
    assert.ok(top2.includes('art:M06.B01.C01.S01.A02'), `Expected M06.B01.A02 in top 2, got ${top2.join(', ')}`);
  });

  it('discovers tibb entries in top 2 via healing/psychiatry alias', () => {
    const res = searchGlobalContent('tibb', 'all', 5);
    const top2 = res.slice(0, 2).map((r) => r.key);
    assert.ok(top2.includes('art:M06.B01.C01.S01.A03'), `Expected M06.B01.A03 in top 2, got ${top2.join(', ')}`);
    assert.ok(top2.includes('art:M06.B04.C01.S01.A05'), `Expected M06.B04.A05 in top 2, got ${top2.join(', ')}`);
  });

  it('returns accurate top hits for selected Arabic terms across multiple volumes', () => {
    const checks: Array<[string, string[]]> = [
      ['الرقية', ['art:M06.B01.C01.S01.A04', 'art:M06.B01.C01.S01.A05']],
      ['الوسواس', ['art:M05.B03.C01.S01.A01', 'art:M06.B03.C01.S01.A04']],
      ['التعلق', ['art:M02.B03.C01.S01.A12', 'art:M04.B02.C01.S01.A03']],
      ['الصدق', ['art:M02.B05.C01.S01.A06', 'art:M08.B02.C01.S01.A01']],
      ['الصدمات', ['art:M05.B03.C01.S01.A05', 'art:M06.B03.C01.S01.A06']],
      ['الدواء', ['art:M06.B04.C01.S01.A06']],
    ];
    for (const [query, expectedKeys] of checks) {
      const top3 = searchGlobalContent(query, 'all', 3).map((r) => r.key);
      for (const ek of expectedKeys) {
        assert.ok(top3.includes(ek), `Query "${query}" missing ${ek} in top 3: ${top3.join(', ')}`);
      }
    }
  });
});

describe('F. Locked Content Protection (v29.0.0 SHA-256 Fingerprints)', () => {
  it('locks all 45 protected articles across M06.B01–B04, M04.B03, and draft M08.B02.A01', () => {
    const entries = Object.entries(LOCKED_BASELINE.entries);
    assert.equal(entries.length, 45);
    const mismatches: string[] = [];

    for (const [id, expected] of entries) {
      const bp = ARTICLE_BY_ID[id];
      assert.ok(bp, `Locked article missing: ${id}`);
      assert.equal(bp.bookId, expected.bookId, `Locked bookId changed for ${id}`);
      assert.equal(bp.status, expected.status, `Locked status changed for ${id}`);
      const sample = SAMPLE_ARTICLES[id];
      const actualHash = sha256Json(canonicalizeArticle(bp, sample));
      if (actualHash !== expected.sha256) {
        mismatches.push(id);
      }
    }

    assert.deepEqual(mismatches, [], `Locked content modified unexpectedly: ${mismatches.join(', ')}`);
    assert.ok(BOOK_BY_ID['M06.B04'].articles.length === 9);
  });
});

describe('G. Governance, Sensitivity & Safety Banner Gating', () => {
  it('assigns a valid governance sensitivity record to every single article', () => {
    const valid = new Set(['standard', 'elevated', 'high_sensitivity']);
    assert.equal(ARTICLE_GOVERNANCE_REGISTRY.length, ALL_ARTICLES.length);
    for (const art of ALL_ARTICLES) {
      const gov = ARTICLE_GOVERNANCE_BY_ID[art.id];
      assert.ok(gov, `Missing governance record for ${art.id}`);
      assert.ok(valid.has(gov.sensitivityLevel), `Invalid sensitivity level for ${art.id}: ${gov.sensitivityLevel}`);
      assert.equal(gov.humanSpecialistReviewCompleted, false, `Human review must stay false for ${art.id}`);
      assert.equal(gov.institutionalEndorsement, 'none', `Institutional endorsement must stay none for ${art.id}`);
      assert.equal(gov.ownerFinalDecision, 'not_started', `Owner final decision must stay not_started for ${art.id}`);
    }
  });

  it('shows clinical safety banner ONLY for readable high_sensitivity articles (31 true, 436 false)', () => {
    const bannerShownIds: string[] = [];
    for (const art of ALL_ARTICLES) {
      const gov = ARTICLE_GOVERNANCE_BY_ID[art.id];
      const hasContent = Boolean(SAMPLE_ARTICLES[art.id]);
      const show = shouldShowClinicalSafetyBanner(art.id, hasContent);
      if (show) {
        assert.equal(gov.sensitivityLevel, 'high_sensitivity');
        assert.equal(hasContent, true);
        bannerShownIds.push(art.id);
      } else {
        assert.ok(
          gov.sensitivityLevel !== 'high_sensitivity' || !hasContent,
          `Article ${art.id} should have shown safety banner`
        );
      }
    }

    const totalHS = ARTICLE_GOVERNANCE_REGISTRY.filter((r) => r.sensitivityLevel === 'high_sensitivity').length;
    const totalElevated = ARTICLE_GOVERNANCE_REGISTRY.filter((r) => r.sensitivityLevel === 'elevated').length;
    const totalStandard = ARTICLE_GOVERNANCE_REGISTRY.filter((r) => r.sensitivityLevel === 'standard').length;
    assert.equal(totalHS, 32);
    assert.equal(totalElevated, 55);
    assert.equal(totalStandard, 380);
    assert.equal(bannerShownIds.length, 31);
    assert.equal(shouldShowClinicalSafetyBanner('M07.B05.C01.S01.A03', false), false, 'Planned high_sensitivity topic must NOT show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B01.C01.S01.A05', true), false, 'Elevated M07.B01.A05 must NOT show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B01.C01.S01.A06', true), false, 'Elevated M07.B01.A06 must NOT show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B01.C01.S01.A01', true), false, 'Standard M07.B01.A01 must NOT show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M06.B04.C01.S01.A05', true), false, 'Elevated article must NOT show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M06.B04.C01.S01.A01', true), false, 'Standard article must NOT show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M06.B04.C02.S01.A01', true), true, 'Published high_sensitivity article MUST show banner');
  });

  it('never counts planned entries as internally published', () => {
    const conflicts = ALL_ARTICLES.filter((a) => {
      const gov = ARTICLE_GOVERNANCE_BY_ID[a.id];
      return a.status === 'planned' && (gov.internalCyclePassed || gov.publicationStage === 'published_internal');
    });
    assert.deepEqual(conflicts, [], 'Planned articles cannot be internally published');
  });
});

describe('H. Dual-Reader Clinical Safety Banner SSR Parity (ArticleReader & ZahedBookReader)', () => {
  const noop = () => {};
  const countBanners = (html: string) =>
    (html.match(/data-clinical-safety-banner="high_sensitivity"/g) || []).length;
  const decodeEntities = (s: string) =>
    s
      .replace(/&#x27;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&');

  const renderArticle = (articleId: string, lang: 'ar' | 'en' | 'fr') =>
    renderToStaticMarkup(
      React.createElement(ArticleReader, {
        articleId,
        lang,
        dir: lang === 'ar' ? 'rtl' : 'ltr',
        strings: UI_STRINGS[lang],
        bookmarks: [],
        isBookmarked: false,
        onToggleBookmark: noop,
        onBack: noop,
        onOpenArticle: noop,
        onJumpToVolume: noop,
        onOpenReference: noop,
        onOpenBookReader: noop,
      })
    );

  const renderBook = (volumeId: string, articleId: string, lang: 'ar' | 'en' | 'fr') =>
    renderToStaticMarkup(
      React.createElement(ZahedBookReader, {
        volumeId,
        initialArticleId: articleId,
        lang,
        dir: lang === 'ar' ? 'rtl' : 'ltr',
        bookmarks: [],
        onToggleBookmark: noop,
        onClose: noop,
        onChangeVolume: noop,
        onOpenScholar: noop,
        onOpenWork: noop,
        onOpenReference: noop,
        renderInline: true,
      })
    );

  it('renders exactly 1 calm safety banner with correct RTL/LTR dir & text in BOTH readers for high_sensitivity', () => {
    const cases: Array<{ vol: string; id: string; lang: 'ar' | 'en' | 'fr'; dir: 'rtl' | 'ltr' }> = [
      { vol: 'M06', id: 'M06.B04.C02.S01.A01', lang: 'ar', dir: 'rtl' },
      { vol: 'M06', id: 'M06.B04.C02.S01.A01', lang: 'en', dir: 'ltr' },
      { vol: 'M06', id: 'M06.B04.C02.S01.A01', lang: 'fr', dir: 'ltr' },
      { vol: 'M05', id: 'M05.B06.C01.S01.A05', lang: 'ar', dir: 'rtl' },
    ];
    for (const c of cases) {
      const expectedTitle = UI_STRINGS[c.lang].misc.clinicalSafetyTitle;
      const expectedBody = UI_STRINGS[c.lang].misc.clinicalSafetyBody;
      for (const [readerName, html] of [
        ['ArticleReader', renderArticle(c.id, c.lang)],
        ['ZahedBookReader', renderBook(c.vol, c.id, c.lang)],
      ] as const) {
        const decoded = decodeEntities(html);
        assert.equal(countBanners(html), 1, `${readerName} must render exactly 1 banner for ${c.id} (${c.lang})`);
        assert.ok(decoded.includes(`dir="${c.dir}"`), `${readerName} banner missing dir="${c.dir}"`);
        assert.ok(decoded.includes(expectedTitle), `${readerName} banner missing title for ${c.lang}`);
        assert.ok(decoded.includes(expectedBody), `${readerName} banner missing body for ${c.lang}`);
        assert.ok(decoded.includes('role="note"'), `${readerName} banner missing role="note"`);
      }
    }
  });

  it('renders 0 safety banners in BOTH readers for standard, elevated, and planned high_sensitivity topics', () => {
    const negCases: Array<{ vol: string; id: string; lang: 'ar' | 'en' }> = [
      { vol: 'M06', id: 'M06.B04.C01.S01.A05', lang: 'ar' }, // elevated
      { vol: 'M06', id: 'M06.B04.C01.S01.A01', lang: 'ar' }, // standard
      { vol: 'M07', id: 'M07.B01.C01.S01.A01', lang: 'ar' }, // M07.B01 standard
      { vol: 'M07', id: 'M07.B01.C01.S01.A05', lang: 'en' }, // M07.B01 elevated
      { vol: 'M07', id: 'M07.B05.C01.S01.A03', lang: 'ar' }, // planned high_sensitivity
    ];
    for (const c of negCases) {
      assert.equal(countBanners(renderArticle(c.id, c.lang)), 0, `ArticleReader must show 0 banners for ${c.id}`);
      assert.equal(countBanners(renderBook(c.vol, c.id, c.lang)), 0, `ZahedBookReader must show 0 banners for ${c.id}`);
    }
  });

  it('maintains clean 1 -> 0 -> 1 banner transition across article switches in BOTH readers', () => {
    const seq = [
      { vol: 'M06', id: 'M06.B04.C02.S01.A01', expected: 1 },
      { vol: 'M07', id: 'M07.B01.C01.S01.A01', expected: 0 },
      { vol: 'M05', id: 'M05.B06.C01.S01.A05', expected: 1 },
    ];
    assert.deepEqual(
      seq.map((s) => countBanners(renderArticle(s.id, 'ar'))),
      [1, 0, 1]
    );
    assert.deepEqual(
      seq.map((s) => countBanners(renderBook(s.vol, s.id, 'ar'))),
      [1, 0, 1]
    );
  });
});

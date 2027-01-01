import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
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
import {
  canonicalizeArticle,
  LockedBaselineFile,
  sha256Json,
  verifyLockedEntries,
} from './content-hash';

/**
 * ZAHED Human & Psychology Encyclopedia — Permanent Verification Suite
 * Zero external test dependencies: runs on Node 22 built-in `node:test` via `tsx`.
 *
 * Usage:
 *   npm run test:verify
 *
 * Note on scope: Passing these automated checks validates structural integrity,
 * cross-links, reference resolution, search ranking, language boundaries,
 * locked-content SHA-256 fingerprints (v29: 45, v31: 52, plus optional v32: 64),
 * tamper/non-false-positive guarantees, and Dual-Reader SSR safety-banner parity.
 * It does NOT replace human Sharia, clinical, psychological, or linguistic review.
 */

import { countSectionBodyWords } from '../src/data/qualityStandardV37';

const BASELINE_V29_PATH = 'scripts/locked-baseline-v29.json';
const BASELINE_V31_PATH = 'scripts/locked-baseline-v31.json';
const BASELINE_V32_PATH = 'scripts/locked-baseline-v32.json';
const BASELINE_V33_PATH = 'scripts/locked-baseline-v33.json';
const BASELINE_V34_PATH = 'scripts/locked-baseline-v34.json';
const BASELINE_V35_PATH = 'scripts/locked-baseline-v35.json';
const BASELINE_V36_PATH = 'scripts/locked-baseline-v36.json';
const BASELINE_V37_PATH = 'scripts/locked-baseline-v37.json';
const MIGRATION_V37_PATH = 'scripts/reauthor-migration-v37.json';
const BASELINE_V38_PATH = 'scripts/locked-baseline-v38.json';
const MIGRATION_V38_PATH = 'scripts/reauthor-migration-v38.json';
const BASELINE_V39_PATH = 'scripts/locked-baseline-v39.json';
const MIGRATION_V39_PATH = 'scripts/reauthor-migration-v39.json';
const BASELINE_V40_PATH = 'scripts/locked-baseline-v40.json';
const MIGRATION_V40_PATH = 'scripts/reauthor-migration-v40.json';
const BASELINE_V41_PATH = 'scripts/locked-baseline-v41.json';
const MIGRATION_V41_PATH = 'scripts/reauthor-migration-v41.json';
const BASELINE_V43_PATH = 'scripts/locked-baseline-v43.json';
const MIGRATION_V43_PATH = 'scripts/reauthor-migration-v43.json';
const BASELINE_V44_PATH = 'scripts/locked-baseline-v44.json';
const REVIEW_V44_PATH = 'scripts/editorial-review-v44.json';
const BASELINE_V47_PATH = 'scripts/locked-baseline-v47.json';
const AUTHORING_V47_PATH = 'scripts/authoring-v47-m08b02.json';
const BASELINE_V48_PATH = 'scripts/locked-baseline-v48.json';
const AUTHORING_V48_PATH = 'scripts/authoring-v48-m08b03.json';
const BASELINE_V49_PATH = 'scripts/locked-baseline-v49.json';
const AUTHORING_V49_PATH = 'scripts/authoring-v49-m08b04.json';
const BASELINE_V50_PATH = 'scripts/locked-baseline-v50.json';
const AUTHORING_V50_PATH = 'scripts/authoring-v50-m08b05.json';
const AUTHORIZED_V39_DRAFT_MIGRATION = 'M08.B02.C01.S01.A01';

const LOCKED_V29: LockedBaselineFile = JSON.parse(fs.readFileSync(BASELINE_V29_PATH, 'utf8'));
const LOCKED_V31: LockedBaselineFile = JSON.parse(fs.readFileSync(BASELINE_V31_PATH, 'utf8'));
const LOCKED_V32: LockedBaselineFile = JSON.parse(fs.readFileSync(BASELINE_V32_PATH, 'utf8'));
const LOCKED_V33: LockedBaselineFile = JSON.parse(fs.readFileSync(BASELINE_V33_PATH, 'utf8'));
const LOCKED_V34: LockedBaselineFile = JSON.parse(fs.readFileSync(BASELINE_V34_PATH, 'utf8'));
const LOCKED_V35: LockedBaselineFile = JSON.parse(fs.readFileSync(BASELINE_V35_PATH, 'utf8'));
const LOCKED_V36: LockedBaselineFile = JSON.parse(fs.readFileSync(BASELINE_V36_PATH, 'utf8'));
const LOCKED_V37: LockedBaselineFile = JSON.parse(fs.readFileSync(BASELINE_V37_PATH, 'utf8'));
const MIGRATION_V37: { totalMigrated: number; lockedV36OverlapCount: number; entries: Array<{ articleId: string; oldSha256V36: string; newSha256V37: string }> } = JSON.parse(fs.readFileSync(MIGRATION_V37_PATH, 'utf8'));
const LOCKED_V38: LockedBaselineFile = JSON.parse(fs.readFileSync(BASELINE_V38_PATH, 'utf8'));
const MIGRATION_V38: { totalMigrated: number; lockedV37OverlapCount: number; entries: Array<{ articleId: string; oldSha256V37: string; newSha256V38: string }> } = JSON.parse(fs.readFileSync(MIGRATION_V38_PATH, 'utf8'));
const LOCKED_V39: LockedBaselineFile = JSON.parse(fs.readFileSync(BASELINE_V39_PATH, 'utf8'));
const MIGRATION_V39: {
  totalMigrated: number;
  untouchedV38PublishedCount: number;
  unexpectedLockedOverlapCount: number;
  authorizedDraftMigrationIds: string[];
  entries: Array<{ articleId: string; oldSha256V38: string; newSha256V39: string; targetMinWords: number; encyclopedicType: string }>;
} = JSON.parse(fs.readFileSync(MIGRATION_V39_PATH, 'utf8'));
const LOCKED_V40: LockedBaselineFile = JSON.parse(fs.readFileSync(BASELINE_V40_PATH, 'utf8'));
const MIGRATION_V40: {
  totalMigrated: number;
  untouchedV39PublishedCount: number;
  unexpectedLockedOverlapCount: number;
  entries: Array<{ articleId: string; oldSha256V39: string; newSha256V40: string; targetMinWords: number; encyclopedicType: string }>;
} = JSON.parse(fs.readFileSync(MIGRATION_V40_PATH, 'utf8'));
const LOCKED_V41: LockedBaselineFile = JSON.parse(fs.readFileSync(BASELINE_V41_PATH, 'utf8'));
const MIGRATION_V41: {
  totalMigrated: number;
  untouchedV40PublishedCount: number;
  unexpectedLockedOverlapCount: number;
  entries: Array<{
    articleId: string;
    oldSha256V40: string;
    newSha256V41: string;
    targetMinWords: number;
    targetMaxWords: number;
    encyclopedicType: string;
  }>;
} = JSON.parse(fs.readFileSync(MIGRATION_V41_PATH, 'utf8'));
const LOCKED_V43: LockedBaselineFile = JSON.parse(fs.readFileSync(BASELINE_V43_PATH, 'utf8'));
const MIGRATION_V43: {
  totalMigrated: number;
  lockedV41TargetCount: number;
  lockedV41TargetIds: string[];
  unlockedV41TargetCount: number;
  untouchedPublishedCount: number;
  untouchedPlannedCount: number;
  bulletFixes: string[];
  referenceFixes: string[];
  enOnlyPreservedArIds: string[];
  entries: Array<{
    articleId: string;
    wasLockedInV41: boolean;
    oldSha256V42: string;
    newSha256V43: string;
    addedRefIds: string[];
    bulletFix: boolean;
    arabicPreservedVerbatim: boolean;
    faqsAndMisconceptionsPreserved: boolean;
    qualityStatus: string;
  }>;
} = JSON.parse(fs.readFileSync(MIGRATION_V43_PATH, 'utf8'));
const LOCKED_V44: LockedBaselineFile = JSON.parse(fs.readFileSync(BASELINE_V44_PATH, 'utf8'));
const REVIEW_V44: {
  totalReviewed: number;
  canonicalContentChangedCount: number;
  canonicalContentChangedIds: string[];
  badgeOnlyChangedCount: number;
  unchangedCount: number;
  untouchedNonTargetPublishedCount: number;
  untouchedPlannedCount: number;
  records: Array<{ articleId: string; oldSha256V43: string; newSha256V44: string; canonicalHashChanged: boolean }>;
} = JSON.parse(fs.readFileSync(REVIEW_V44_PATH, 'utf8'));
const LOCKED_V47: LockedBaselineFile = JSON.parse(fs.readFileSync(BASELINE_V47_PATH, 'utf8'));
const AUTHORING_V47: {
  phase: number;
  version: string;
  scope: string;
  alreadyPublishedUntouchedId: string;
  newlyAuthoredCount: number;
  priorPublishedUntouchedCount: number;
  priorPublishedDriftCount: number;
  untouchedPlannedCount: number;
  addedReferences: string[];
  addedCrossLinksCount: number;
  deltaWordsAr: number;
  deltaWordsEn: number;
  entries: Array<{ articleId: string; sha256V47: string; sensitivityLevel: string }>;
} = JSON.parse(fs.readFileSync(AUTHORING_V47_PATH, 'utf8'));
const LOCKED_V48: LockedBaselineFile = JSON.parse(fs.readFileSync(BASELINE_V48_PATH, 'utf8'));
const AUTHORING_V48: {
  phase: number;
  version: string;
  scope: string;
  newlyAuthoredCount: number;
  priorPublishedUntouchedCount: number;
  priorPublishedDriftCount: number;
  untouchedPlannedCount: number;
  addedReferences: string[];
  addedCrossLinksCount: number;
  deltaWordsAr: number;
  deltaWordsEn: number;
  entries: Array<{ articleId: string; sha256V48: string; sensitivityLevel: string }>;
} = JSON.parse(fs.readFileSync(AUTHORING_V48_PATH, 'utf8'));
const LOCKED_V49: LockedBaselineFile = JSON.parse(fs.readFileSync(BASELINE_V49_PATH, 'utf8'));
const AUTHORING_V49: {
  phase: number;
  version: string;
  scope: string;
  newlyAuthoredCount: number;
  priorPublishedUntouchedCount: number;
  priorPublishedDriftCount: number;
  untouchedPlannedCount: number;
  addedReferences: string[];
  addedCrossLinksCount: number;
  deltaWordsAr: number;
  deltaWordsEn: number;
  entries: Array<{ articleId: string; sha256: string; sensitivityLevel: string }>;
} = JSON.parse(fs.readFileSync(AUTHORING_V49_PATH, 'utf8'));
const LOCKED_V50: LockedBaselineFile = JSON.parse(fs.readFileSync(BASELINE_V50_PATH, 'utf8'));
const AUTHORING_V50: {
  phase: number;
  version: string;
  scope: string;
  newlyAuthoredCount: number;
  priorPublishedUntouchedCount: number;
  priorPublishedDriftCount: number;
  untouchedPlannedCount: number;
  addedReferences: string[];
  addedCrossLinksCount: number;
  preservedPreExistingPlannedLinks: string[];
  resolvedInboundLinks: string[];
  deltaWordsAr: number;
  deltaWordsEn: number;
  entries: Array<{ articleId: string; sha256: string; sensitivityLevel: string }>;
} = JSON.parse(fs.readFileSync(AUTHORING_V50_PATH, 'utf8'));
const AUTHORIZED_V41_MIGRATION_SET = new Set(MIGRATION_V41.entries.map((e) => e.articleId));
const AUTHORIZED_V43_V41_LOCKED_SET = new Set(MIGRATION_V43.lockedV41TargetIds);
const AUTHORIZED_V44_CONTENT_SET = new Set(REVIEW_V44.canonicalContentChangedIds);
const filterAuthorizedV41 = (ids: string[]) =>
  ids.filter(
    (id) =>
      !AUTHORIZED_V41_MIGRATION_SET.has(id) &&
      !AUTHORIZED_V43_V41_LOCKED_SET.has(id) &&
      !AUTHORIZED_V44_CONTENT_SET.has(id)
  );
const filterAuthorizedV43 = (ids: string[]) =>
  ids.filter((id) => !AUTHORIZED_V43_V41_LOCKED_SET.has(id) && !AUTHORIZED_V44_CONTENT_SET.has(id));
const filterAuthorizedV44 = (ids: string[]) => ids.filter((id) => !AUTHORIZED_V44_CONTENT_SET.has(id));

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

    // Phase 35 scope guard: M06 34/34, M07 45/45 (B01:7, B02:12, B03:9, B04:9, B05:8), M08–M10 untouched
    const m06 = ALL_ARTICLES.filter((a) => a.volumeId === 'M06');
    assert.equal(m06.length, 34);
    assert.equal(m06.filter((a) => a.status === 'published').length, 34);

    const m07b01 = ALL_ARTICLES.filter((a) => a.bookId === 'M07.B01');
    assert.equal(m07b01.length, 7);
    assert.equal(m07b01.filter((a) => a.status === 'published').length, 7);

    const m07b02 = ALL_ARTICLES.filter((a) => a.bookId === 'M07.B02');
    assert.equal(m07b02.length, 12);
    assert.equal(m07b02.filter((a) => a.status === 'published').length, 12);

    const m07b03 = ALL_ARTICLES.filter((a) => a.bookId === 'M07.B03');
    assert.equal(m07b03.length, 9);
    assert.equal(m07b03.filter((a) => a.status === 'published').length, 9);

    const m07b04 = ALL_ARTICLES.filter((a) => a.bookId === 'M07.B04');
    assert.equal(m07b04.length, 9);
    assert.equal(m07b04.filter((a) => a.status === 'published').length, 9);

    const m07b05 = ALL_ARTICLES.filter((a) => a.bookId === 'M07.B05');
    assert.equal(m07b05.length, 8);
    assert.equal(m07b05.filter((a) => a.status === 'published').length, 8);
    assert.equal(m07b05.filter((a) => a.status === 'draft').length, 0);
    assert.equal(m07b05.filter((a) => a.status === 'planned').length, 0);

    const m07All = ALL_ARTICLES.filter((a) => a.volumeId === 'M07');
    assert.equal(m07All.length, 45);
    assert.equal(m07All.filter((a) => a.status === 'published').length, 45);

    // Phase 36 scope guard: M06 34/34, M07 45/45, M08.B01 10/10, M08.B02–M10 untouched (1 draft + 135 planned)
    const m08b01 = ALL_ARTICLES.filter((a) => a.bookId === 'M08.B01');
    assert.equal(m08b01.length, 10);
    assert.equal(m08b01.filter((a) => a.status === 'published').length, 10);
    assert.equal(m08b01.filter((a) => a.status === 'draft').length, 0);
    assert.equal(m08b01.filter((a) => a.status === 'planned').length, 0);

    // Phase 47 scope guard: M08.B02 completed internally (14/14: locked A01 + 13 newly authored);
    // all remaining 122 planned entries across M08.B03–M10 remain strictly untouched & planned.
    const m08b02 = ALL_ARTICLES.filter((a) => a.bookId === 'M08.B02');
    assert.equal(m08b02.length, 14);
    assert.equal(m08b02.filter((a) => a.status === 'published').length, 14);
    assert.equal(m08b02.filter((a) => a.status === 'draft').length, 0);
    assert.equal(m08b02.filter((a) => a.status === 'planned').length, 0);
    assert.equal(ARTICLE_BY_ID['M08.B02.C01.S01.A01']?.status, 'published');

    // Phase 48 scope guard: M08.B03 completed internally (10/10 newly authored);
    // all remaining 112 planned entries across M08.B04–M10 remain strictly untouched & planned.
    const m08b03 = ALL_ARTICLES.filter((a) => a.bookId === 'M08.B03');
    assert.equal(m08b03.length, 10);
    assert.equal(m08b03.filter((a) => a.status === 'published').length, 10);
    assert.equal(m08b03.filter((a) => a.status === 'draft').length, 0);
    assert.equal(m08b03.filter((a) => a.status === 'planned').length, 0);

    // Phase 49 scope guard: M08.B04 completed internally (10/10 newly authored);
    // all remaining 102 planned entries across M08.B05–M10 remain strictly untouched & planned.
    const m08b04 = ALL_ARTICLES.filter((a) => a.bookId === 'M08.B04');
    assert.equal(m08b04.length, 10);
    assert.equal(m08b04.filter((a) => a.status === 'published').length, 10);
    assert.equal(m08b04.filter((a) => a.status === 'draft').length, 0);
    assert.equal(m08b04.filter((a) => a.status === 'planned').length, 0);

    // Phase 50 scope guard: M08.B05 completed internally (9/9 newly authored);
    // all remaining 93 planned entries across M08.B06–M10 remain strictly untouched & planned.
    const m08b05 = ALL_ARTICLES.filter((a) => a.bookId === 'M08.B05');
    assert.equal(m08b05.length, 9);
    assert.equal(m08b05.filter((a) => a.status === 'published').length, 9);
    assert.equal(m08b05.filter((a) => a.status === 'draft').length, 0);
    assert.equal(m08b05.filter((a) => a.status === 'planned').length, 0);

    const untouchedTail = ALL_ARTICLES.filter(
      (a) => (a.volumeId === 'M08' && a.bookId !== 'M08.B01') || a.volumeId === 'M09' || a.volumeId === 'M10'
    );
    assert.equal(untouchedTail.filter((a) => a.status === 'published').length, 43);
    assert.equal(untouchedTail.filter((a) => a.status === 'draft').length, 0);
    assert.equal(untouchedTail.filter((a) => a.status === 'planned').length, 93);
    const m08b06ToM10 = ALL_ARTICLES.filter(
      (a) =>
        (a.volumeId === 'M08' &&
          a.bookId !== 'M08.B01' &&
          a.bookId !== 'M08.B02' &&
          a.bookId !== 'M08.B03' &&
          a.bookId !== 'M08.B04' &&
          a.bookId !== 'M08.B05') ||
        a.volumeId === 'M09' ||
        a.volumeId === 'M10'
    );
    assert.equal(m08b06ToM10.filter((a) => a.status === 'planned').length, 93);
    assert.equal(m08b06ToM10.filter((a) => a.status === 'published').length, 0);
  });

  it('tracks exact Phase 50 delta above untouched v29–v49 baselines (+9 M08.B05, +5 verified refs, +18 crossLinks)', () => {
    assert.ok(
      LOCKED_V29.v29Totals &&
        LOCKED_V31.totals &&
        LOCKED_V32.totals &&
        LOCKED_V33.totals &&
        LOCKED_V34.totals &&
        LOCKED_V35.totals &&
        LOCKED_V36.totals &&
        LOCKED_V37.totals &&
        LOCKED_V38.totals &&
        LOCKED_V39.totals &&
        LOCKED_V40.totals &&
        LOCKED_V41.totals &&
        LOCKED_V43.totals &&
        LOCKED_V44.totals &&
        LOCKED_V47.totals &&
        LOCKED_V48.totals &&
        LOCKED_V49.totals &&
        LOCKED_V50.totals
    );
    assert.equal(ENCYCLOPEDIA_STATS.articles, LOCKED_V49.totals.articles);
    assert.equal(ENCYCLOPEDIA_STATS.published, LOCKED_V49.totals.published + 9);
    assert.equal(ENCYCLOPEDIA_STATS.published, 374);
    assert.equal(ENCYCLOPEDIA_STATS.drafted, 0);
    assert.equal(ENCYCLOPEDIA_STATS.blueprintOnly, LOCKED_V49.totals.blueprintOnly - 9);
    assert.equal(ENCYCLOPEDIA_STATS.blueprintOnly, 93);
    assert.equal(LOCKED_V41.totals.totalWordsAr, LOCKED_V40.totals.totalWordsAr + 37234);
    assert.equal(LOCKED_V41.totals.totalWordsEn, LOCKED_V40.totals.totalWordsEn + 37292);
    assert.equal(LOCKED_V43.totals.totalWordsAr, LOCKED_V41.totals.totalWordsAr + 10492);
    assert.equal(LOCKED_V43.totals.totalWordsEn, LOCKED_V41.totals.totalWordsEn + 11498);
    assert.equal(LOCKED_V44.totals.totalWordsAr, LOCKED_V43.totals.totalWordsAr + 5);
    assert.equal(LOCKED_V44.totals.totalWordsEn, LOCKED_V43.totals.totalWordsEn + 25);
    assert.equal(LOCKED_V47.totals.totalWordsAr, LOCKED_V44.totals.totalWordsAr + AUTHORING_V47.deltaWordsAr);
    assert.equal(LOCKED_V47.totals.totalWordsEn, LOCKED_V44.totals.totalWordsEn + AUTHORING_V47.deltaWordsEn);
    assert.equal(LOCKED_V48.totals.totalWordsAr, LOCKED_V47.totals.totalWordsAr + AUTHORING_V48.deltaWordsAr);
    assert.equal(LOCKED_V48.totals.totalWordsEn, LOCKED_V47.totals.totalWordsEn + AUTHORING_V48.deltaWordsEn);
    assert.equal(LOCKED_V49.totals.totalWordsAr, LOCKED_V48.totals.totalWordsAr + AUTHORING_V49.deltaWordsAr);
    assert.equal(LOCKED_V49.totals.totalWordsEn, LOCKED_V48.totals.totalWordsEn + AUTHORING_V49.deltaWordsEn);
    assert.equal(ENCYCLOPEDIA_STATS.totalWordsAr, LOCKED_V49.totals.totalWordsAr + AUTHORING_V50.deltaWordsAr);
    assert.equal(ENCYCLOPEDIA_STATS.totalWordsEn, LOCKED_V49.totals.totalWordsEn + AUTHORING_V50.deltaWordsEn);
    assert.equal(ENCYCLOPEDIA_STATS.references, LOCKED_V49.totals.references + 5);
    assert.equal(ENCYCLOPEDIA_STATS.verifiedReferences, LOCKED_V49.totals.verifiedReferences + 5);
    assert.equal(ENCYCLOPEDIA_STATS.partiallyVerifiedReferences, LOCKED_V49.totals.partiallyVerifiedReferences);
    assert.equal(ENCYCLOPEDIA_STATS.published, LOCKED_V29.v29Totals.published + 98);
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

  it('tracks remaining legacy uncited refs strictly (10 -> 8 P37 -> 2 P38 after Batch 2A repaired 6 more legacy uncited links)', () => {
    const remaining: string[] = [];
    for (const [aid, sample] of Object.entries(SAMPLE_ARTICLES)) {
      const cited = new Set(sample.sections.flatMap((s) => s.citationIds || []));
      for (const rid of sample.refIds) {
        if (!cited.has(rid)) remaining.push(`${aid}:${rid}`);
      }
    }
    // Verify the 3 repaired links in M01.B04.C01.S01.A08 remain linked across its 4-pillar v38 sections
    const a08Cited = new Set(SAMPLE_ARTICLES['M01.B04.C01.S01.A08']?.sections.flatMap((s) => s.citationIds || []) || []);
    for (const rid of ['REF-T-001', 'REF-T-004', 'REF-T-016']) {
      assert.ok(a08Cited.has(rid), `Missing repaired link ${rid} in M01.B04.C01.S01.A08`);
    }
    // Phase 40 Batch 2C closed the final 2 legacy uncited refIds (M04.B01.C01.S01.A07 REF-T-009 & REF-T-014)
    const a07Cited = new Set(SAMPLE_ARTICLES['M04.B01.C01.S01.A07']?.sections.flatMap((s) => s.citationIds || []) || []);
    assert.ok(a07Cited.has('REF-T-009'), 'Missing repaired link REF-T-009 in M04.B01.C01.S01.A07');
    assert.ok(a07Cited.has('REF-T-014'), 'Missing repaired link REF-T-014 in M04.B01.C01.S01.A07');
    assert.deepEqual(
      remaining,
      [],
      `Expected 0 legacy uncited refIds across entire encyclopedia, found ${remaining.length}: ${remaining.join(', ')}`
    );
  });

  it('only adds verified peer-reviewed references (+12 P40 + +9 P47 + +6 P48 + +6 P49 + +5 P50 over v39 -> 159 total: 123 verified, 36 partially_verified) and never inflates partially_verified records', () => {
    const verified = REFERENCES_DB.filter((r) => r.verificationStatus === 'verified').length;
    const partial = REFERENCES_DB.filter((r) => r.verificationStatus === 'partially_verified').length;
    const catalog = REFERENCES_DB.filter((r) => Boolean(r.catalogUrl)).length;

    assert.ok(LOCKED_V29.v29Totals && LOCKED_V36.totals && LOCKED_V38.totals && LOCKED_V39.totals);
    assert.equal(REFERENCES_DB.length, LOCKED_V39.totals.references + 38);
    assert.equal(REFERENCES_DB.length, 159);
    assert.equal(verified, LOCKED_V39.totals.verifiedReferences + 38);
    assert.equal(verified, 123);
    assert.equal(partial, LOCKED_V39.totals.partiallyVerifiedReferences);
    assert.equal(partial, LOCKED_V29.v29Totals.partiallyVerifiedReferences);
    assert.equal(partial, 36);
    assert.equal(catalog, 6);
    for (const rid of AUTHORING_V47.addedReferences) {
      const ref = REFERENCES_DB.find((r) => r.id === rid);
      assert.ok(ref, `Missing Phase 47 reference ${rid}`);
      assert.equal(ref.verificationStatus, 'verified', `Phase 47 ref ${rid} must be verified`);
    }
    for (const rid of AUTHORING_V48.addedReferences) {
      const ref = REFERENCES_DB.find((r) => r.id === rid);
      assert.ok(ref, `Missing Phase 48 reference ${rid}`);
      assert.equal(ref.verificationStatus, 'verified', `Phase 48 ref ${rid} must be verified`);
    }
    for (const rid of AUTHORING_V49.addedReferences) {
      const ref = REFERENCES_DB.find((r) => r.id === rid);
      assert.ok(ref, `Missing Phase 49 reference ${rid}`);
      assert.equal(ref.verificationStatus, 'verified', `Phase 49 ref ${rid} must be verified`);
    }
    for (const rid of AUTHORING_V50.addedReferences) {
      const ref = REFERENCES_DB.find((r) => r.id === rid);
      assert.ok(ref, `Missing Phase 50 reference ${rid}`);
      assert.equal(ref.verificationStatus, 'verified', `Phase 50 ref ${rid} must be verified`);
    }
  });
});

describe('C. Cross-Links Integrity', () => {
  it('has zero broken, self-referencing, or duplicate cross-links, resolves legacy M07.B03->M07.B05 links, and adds 16 published-only Phase 35 links', () => {
    const broken: string[] = [];
    const selfLinks: string[] = [];
    const duplicateLinks: string[] = [];
    const plannedLinksFromB04: string[] = [];
    let total = 0;

    for (const art of ALL_ARTICLES) {
      const seen = new Set<string>();
      for (const relId of art.relatedIds || []) {
        total++;
        if (!ARTICLE_BY_ID[relId]) broken.push(`${art.id}->${relId}`);
        else if (art.bookId === 'M07.B04' && ARTICLE_BY_ID[relId].status !== 'published') {
          plannedLinksFromB04.push(`${art.id}->${relId}`);
        }
        if (relId === art.id) selfLinks.push(art.id);
        if (seen.has(relId)) duplicateLinks.push(`${art.id}->${relId}`);
        seen.add(relId);
      }
    }

    assert.deepEqual(broken, [], `Broken cross-links: ${broken.join(', ')}`);
    assert.deepEqual(selfLinks, [], `Self-referencing cross-links: ${selfLinks.join(', ')}`);
    assert.deepEqual(duplicateLinks, [], `Duplicate cross-links: ${duplicateLinks.join(', ')}`);
    assert.deepEqual(plannedLinksFromB04, [], `M07.B04 must not link to planned articles: ${plannedLinksFromB04.join(', ')}`);
    assert.equal(total, ENCYCLOPEDIA_STATS.crossLinks);
    assert.equal(total, 388);

    // Pre-existing inbound link from M07.B05 now resolves cleanly to published M08.B05.A07
    assert.ok(ARTICLE_BY_ID['M07.B05.C02.S01.A01'].relatedIds.includes('M08.B05.C01.S01.A07'));
    assert.equal(ARTICLE_BY_ID['M08.B05.C01.S01.A07'].status, 'published');

    // Verify all 20 newly added Phase 36 M08.B01 cross-links target published readable entries
    const phase36NewTargets: Array<[string, string]> = [
      ['M08.B01.C01.S01.A01', 'M01.B02.C01.S01.A01'],
      ['M08.B01.C01.S01.A01', 'M03.B04.C01.S01.A09'],
      ['M08.B01.C01.S01.A02', 'M04.B03.C01.S01.A04'],
      ['M08.B01.C01.S01.A02', 'M03.B03.C01.S01.A12'],
      ['M08.B01.C01.S01.A03', 'M04.B05.C01.S01.A01'],
      ['M08.B01.C01.S01.A03', 'M04.B03.C01.S01.A06'],
      ['M08.B01.C01.S01.A04', 'M01.B02.C01.S01.A01'],
      ['M08.B01.C01.S01.A04', 'M07.B02.C01.S01.A10'],
      ['M08.B01.C01.S01.A05', 'M07.B03.C01.S01.A03'],
      ['M08.B01.C01.S01.A05', 'M07.B03.C01.S01.A09'],
      ['M08.B01.C01.S01.A06', 'M03.B05.C01.S01.A01'],
      ['M08.B01.C01.S01.A06', 'M03.B05.C01.S01.A03'],
      ['M08.B01.C01.S01.A07', 'M07.B02.C01.S01.A09'],
      ['M08.B01.C01.S01.A07', 'M03.B03.C01.S01.A10'],
      ['M08.B01.C01.S01.A08', 'M07.B05.C01.S01.A06'],
      ['M08.B01.C01.S01.A08', 'M03.B03.C01.S01.A10'],
      ['M08.B01.C01.S01.A09', 'M04.B05.C01.S01.A08'],
      ['M08.B01.C01.S01.A09', 'M07.B05.C01.S01.A06'],
      ['M08.B01.C01.S01.A10', 'M07.B05.C02.S01.A01'],
      ['M08.B01.C01.S01.A10', 'M07.B05.C01.S01.A04'],
    ];
    for (const [src, tgt] of phase36NewTargets) {
      assert.ok(ARTICLE_BY_ID[src].relatedIds.includes(tgt), `Missing Phase 36 link ${src}->${tgt}`);
      assert.equal(ARTICLE_BY_ID[tgt]?.status, 'published', `Phase 36 target ${tgt} must be published`);
    }

    // Verify all Phase 48 M08.B03 links target published readable entries
    for (const art of ALL_ARTICLES.filter((a) => a.bookId === 'M08.B03')) {
      for (const tgt of art.relatedIds) {
        assert.equal(ARTICLE_BY_ID[tgt]?.status, 'published', `Phase 48 M08.B03 link ${art.id}->${tgt} must target published`);
      }
    }

    // Verify all Phase 49 M08.B04 links target published readable entries (20 total)
    let p49Links = 0;
    for (const art of ALL_ARTICLES.filter((a) => a.bookId === 'M08.B04')) {
      for (const tgt of art.relatedIds) {
        p49Links++;
        assert.equal(ARTICLE_BY_ID[tgt]?.status, 'published', `Phase 49 M08.B04 link ${art.id}->${tgt} must target published`);
      }
    }
    assert.equal(p49Links, 20);

    // Verify Phase 50 M08.B05 preserves pre-existing planned link A03->M08.B06.C03.S01.A02 and adds 18 published-only links
    assert.ok(ARTICLE_BY_ID['M08.B05.C01.S01.A03'].relatedIds.includes('M08.B06.C03.S01.A02'));
    assert.equal(ARTICLE_BY_ID['M08.B06.C03.S01.A02'].status, 'planned');
    let p50Links = 0;
    for (const art of ALL_ARTICLES.filter((a) => a.bookId === 'M08.B05')) {
      for (const tgt of art.relatedIds) {
        if (art.id === 'M08.B05.C01.S01.A03' && tgt === 'M08.B06.C03.S01.A02') continue;
        p50Links++;
        assert.equal(ARTICLE_BY_ID[tgt]?.status, 'published', `Phase 50 M08.B05 link ${art.id}->${tgt} must target published`);
      }
    }
    assert.equal(p50Links, 18);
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

  it('reports zero raw article IDs leaked inside M06 and M07 complete (B01–B05) prose', () => {
    const RAW_ID_RE = /\b(?:M\d{2}\.[A-Z]\d{2}(?:\.[A-Z]\d{2})*|REF-[A-Z]+-\d{3}|WRK-\d{3}|SCH-\d{3})\b/;
    const hits: string[] = [];
    for (const [aid, sample] of Object.entries(SAMPLE_ARTICLES)) {
      if (!aid.startsWith('M06.') && !aid.startsWith('M07.')) continue;
      for (const sec of sample.sections) {
        const combined = [sec.bodyAr, sec.bodyEn, ...(sec.bulletsAr || []), ...(sec.bulletsEn || [])].join(' ');
        if (RAW_ID_RE.test(combined)) hits.push(`${aid}:${sec.key}`);
      }
    }
    assert.deepEqual(hits, [], `Raw technical IDs leaked inside M06/M07 prose: ${hits.join(', ')}`);
  });

  it('keeps M07 complete (45/45: B01–B05) bilingual prose strictly script-pure, free of REF-T-006, and 100% cited', () => {
    const entries = Object.entries(SAMPLE_ARTICLES).filter(([aid]) => aid.startsWith('M07.'));
    assert.equal(entries.length, 45);
    const hits: string[] = [];
    for (const [aid, sample] of entries) {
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
    assert.deepEqual(hits, [], `M07 complete purity/citation issues: ${hits.join(', ')}`);
  });

  it('keeps M08.B01 (10/10) bilingual prose strictly script-pure, free of raw IDs and REF-T-006, and 100% cited', () => {
    const RAW_ID_RE = /\b(?:M\d{2}\.[A-Z]\d{2}(?:\.[A-Z]\d{2})*|REF-[A-Z]+-\d{3}|WRK-\d{3}|SCH-\d{3})\b/;
    const entries = Object.entries(SAMPLE_ARTICLES).filter(([aid]) => aid.startsWith('M08.B01.'));
    assert.equal(entries.length, 10);
    const hits: string[] = [];
    for (const [aid, sample] of entries) {
      if (sample.refIds.includes('REF-T-006')) hits.push(`${aid}:REF-T-006`);
      const cited = new Set<string>();
      for (const sec of sample.sections) {
        const ar = [sec.headingAr, sec.bodyAr, ...(sec.bulletsAr || [])].join(' ');
        const en = [sec.headingEn, sec.bodyEn, ...(sec.bulletsEn || [])].join(' ');
        if (/[A-Za-z]/.test(ar)) hits.push(`${aid}:${sec.key}:latin-in-ar`);
        if (ARABIC_CHAR_RE.test(en)) hits.push(`${aid}:${sec.key}:arabic-in-en`);
        if (RAW_ID_RE.test(`${ar} ${en}`)) hits.push(`${aid}:${sec.key}:raw-id`);
        for (const c of sec.citationIds || []) cited.add(c);
      }
      for (const r of sample.refIds) {
        if (!cited.has(r)) hits.push(`${aid}:uncited:${r}`);
      }
      for (const c of cited) {
        if (!sample.refIds.includes(c)) hits.push(`${aid}:unlisted:${c}`);
      }
    }
    assert.deepEqual(hits, [], `M08.B01 purity/citation issues: ${hits.join(', ')}`);
  });

  it('keeps all 34 Phase 37 Batch 1 articles >=600 pure body words in AR & EN, 4 pillars, script-pure, verified peer-cited, and leaves 0 AR <120 entries', () => {
    const RAW_ID_RE = /\b(?:M\d{2}\.[A-Z]\d{2}(?:\.[A-Z]\d{2})*|REF-[A-Z]+-\d{3}|WRK-\d{3}|SCH-\d{3})\b/;
    const refMap = new Map(REFERENCES_DB.map((r) => [r.id, r]));
    assert.equal(MIGRATION_V37.totalMigrated, 34);
    assert.equal(MIGRATION_V37.lockedV36OverlapCount, 0);

    const issues: string[] = [];
    for (const m of MIGRATION_V37.entries) {
      const s = SAMPLE_ARTICLES[m.articleId];
      if (!s) {
        issues.push(`${m.articleId}:missing`);
        continue;
      }
      const arNoB = countSectionBodyWords(s, 'Ar', false);
      const enNoB = countSectionBodyWords(s, 'En', false);
      if (arNoB < 600) issues.push(`${m.articleId}:ar-noB:${arNoB}`);
      if (enNoB < 600) issues.push(`${m.articleId}:en-noB:${enNoB}`);
      if (s.sections.map((x) => x.key).join(',') !== 'framing,scripture,psychology,practice') {
        issues.push(`${m.articleId}:pillars`);
      }
      const hasVP = s.refIds.some((rid) => {
        const r = refMap.get(rid);
        return Boolean(r && r.sourceClass === 'P' && r.verificationStatus === 'verified');
      });
      if (!hasVP) issues.push(`${m.articleId}:no-verified-peer-ref`);
      const cited = new Set<string>();
      for (const sec of s.sections) {
        const ar = [sec.headingAr, sec.bodyAr, ...(sec.bulletsAr || [])].join(' ');
        const en = [sec.headingEn, sec.bodyEn, ...(sec.bulletsEn || [])].join(' ');
        if (/[A-Za-z]/.test(ar)) issues.push(`${m.articleId}:${sec.key}:latin-in-ar`);
        if (ARABIC_CHAR_RE.test(en)) issues.push(`${m.articleId}:${sec.key}:arabic-in-en`);
        if (RAW_ID_RE.test(`${ar} ${en}`)) issues.push(`${m.articleId}:${sec.key}:raw-id`);
        for (const c of sec.citationIds || []) cited.add(c);
      }
      for (const r of s.refIds) if (!cited.has(r)) issues.push(`${m.articleId}:uncited:${r}`);
      for (const c of cited) if (!s.refIds.includes(c)) issues.push(`${m.articleId}:unlisted:${c}`);
    }
    assert.deepEqual(issues, [], `Batch 1 standard issues: ${issues.join(', ')}`);

    // Zero published Arabic entries may remain under 120 pure body words
    const arShort = ALL_ARTICLES.filter(
      (a) => a.status === 'published' && countSectionBodyWords(SAMPLE_ARTICLES[a.id], 'Ar', false) < 120
    );
    assert.equal(arShort.length, 0, `Expected 0 published AR <120 entries, found: ${arShort.map((x) => x.id).join(', ')}`);
  });

  it('keeps all 57 Phase 38 Batch 2A articles >=600 pure body words in AR & EN, 4 sections, script-pure, verified peer-cited, and leaves 0 EN <120 entries', () => {
    const RAW_ID_RE = /\b(?:M\d{2}\.[A-Z]\d{2}(?:\.[A-Z]\d{2})*|REF-[A-Z]+-\d{3}|WRK-\d{3}|SCH-\d{3})\b/;
    const refMap = new Map(REFERENCES_DB.map((r) => [r.id, r]));
    assert.equal(MIGRATION_V38.totalMigrated, 57);
    assert.equal(MIGRATION_V38.lockedV37OverlapCount, 0);

    const issues: string[] = [];
    for (const m of MIGRATION_V38.entries) {
      const s = SAMPLE_ARTICLES[m.articleId];
      if (!s) {
        issues.push(`${m.articleId}:missing`);
        continue;
      }
      const arNoB = countSectionBodyWords(s, 'Ar', false);
      const enNoB = countSectionBodyWords(s, 'En', false);
      if (arNoB < 600) issues.push(`${m.articleId}:ar-noB:${arNoB}`);
      if (enNoB < 600) issues.push(`${m.articleId}:en-noB:${enNoB}`);
      if (s.sections.length !== 4) issues.push(`${m.articleId}:sections:${s.sections.length}`);
      const hasVP = s.refIds.some((rid) => {
        const r = refMap.get(rid);
        return Boolean(r && r.sourceClass === 'P' && r.verificationStatus === 'verified');
      });
      if (!hasVP) issues.push(`${m.articleId}:no-verified-peer-ref`);
      const cited = new Set<string>();
      for (const sec of s.sections) {
        const ar = [sec.headingAr, sec.bodyAr, ...(sec.bulletsAr || [])].join(' ');
        const en = [sec.headingEn, sec.bodyEn, ...(sec.bulletsEn || [])].join(' ');
        if (/[A-Za-z]/.test(ar)) issues.push(`${m.articleId}:${sec.key}:latin-in-ar`);
        if (ARABIC_CHAR_RE.test(en)) issues.push(`${m.articleId}:${sec.key}:arabic-in-en`);
        if (RAW_ID_RE.test(`${ar} ${en}`)) issues.push(`${m.articleId}:${sec.key}:raw-id`);
        for (const c of sec.citationIds || []) cited.add(c);
      }
      for (const r of s.refIds) if (!cited.has(r)) issues.push(`${m.articleId}:uncited:${r}`);
      for (const c of cited) if (!s.refIds.includes(c)) issues.push(`${m.articleId}:unlisted:${c}`);
    }
    assert.deepEqual(issues, [], `Batch 2A standard issues: ${issues.join(', ')}`);

    // Zero published English entries may remain under 120 pure body words
    const enShort = ALL_ARTICLES.filter(
      (a) => a.status === 'published' && countSectionBodyWords(SAMPLE_ARTICLES[a.id], 'En', false) < 120
    );
    assert.equal(enShort.length, 0, `Expected 0 published EN <120 entries, found: ${enShort.map((x) => x.id).join(', ')}`);
  });

  it('keeps all 25 Phase 39 entries compliant with flexible tier minimums, script-pure, verified peer-cited, clears M01 & M02 of EN 120-299, and resolves sole draft M08.B02.C01.S01.A01', () => {
    const RAW_ID_RE = /\b(?:M\d{2}\.[A-Z]\d{2}(?:\.[A-Z]\d{2})*|REF-[A-Z]+-\d{3}|WRK-\d{3}|SCH-\d{3})\b/;
    const refMap = new Map(REFERENCES_DB.map((r) => [r.id, r]));
    assert.equal(MIGRATION_V39.totalMigrated, 25);
    assert.equal(MIGRATION_V39.untouchedV38PublishedCount, 190);
    assert.equal(MIGRATION_V39.unexpectedLockedOverlapCount, 0);
    assert.deepEqual(MIGRATION_V39.authorizedDraftMigrationIds, [AUTHORIZED_V39_DRAFT_MIGRATION]);

    const issues: string[] = [];
    for (const m of MIGRATION_V39.entries) {
      const s = SAMPLE_ARTICLES[m.articleId];
      if (!s) {
        issues.push(`${m.articleId}:missing`);
        continue;
      }
      const arNoB = countSectionBodyWords(s, 'Ar', false);
      const enNoB = countSectionBodyWords(s, 'En', false);
      if (arNoB < m.targetMinWords) issues.push(`${m.articleId}:ar:${arNoB}<${m.targetMinWords}`);
      if (enNoB < m.targetMinWords) issues.push(`${m.articleId}:en:${enNoB}<${m.targetMinWords}`);
      if (!s.qualityProfileV39) issues.push(`${m.articleId}:missing-qualityProfileV39`);
      const hasVP = s.refIds.some((rid) => {
        const r = refMap.get(rid);
        return Boolean(r && r.sourceClass === 'P' && r.verificationStatus === 'verified');
      });
      if (!hasVP) issues.push(`${m.articleId}:no-verified-peer-ref`);
      const cited = new Set<string>();
      for (const sec of s.sections) {
        const ar = [sec.headingAr, sec.bodyAr, ...(sec.bulletsAr || [])].join(' ');
        const en = [sec.headingEn, sec.bodyEn, ...(sec.bulletsEn || [])].join(' ');
        if (/[A-Za-z\u4E00-\u9FFF<>]/.test(ar)) issues.push(`${m.articleId}:${sec.key}:bad-ar`);
        if (/[\u0600-\u06FF\u4E00-\u9FFF<>]/.test(en)) issues.push(`${m.articleId}:${sec.key}:bad-en`);
        if (RAW_ID_RE.test(`${ar} ${en}`)) issues.push(`${m.articleId}:${sec.key}:raw-id`);
        for (const c of sec.citationIds || []) cited.add(c);
      }
      for (const r of s.refIds) if (!cited.has(r)) issues.push(`${m.articleId}:uncited:${r}`);
      for (const c of cited) if (!s.refIds.includes(c)) issues.push(`${m.articleId}:unlisted:${c}`);
    }
    assert.deepEqual(issues, [], `Phase 39 flexible tier issues: ${issues.join(', ')}`);

    // Volumes I & II (M01 & M02) must have ZERO remaining EN bodyNoBullets 120-299 entries
    const m01m02Short = ALL_ARTICLES.filter(
      (a) =>
        (a.volumeId === 'M01' || a.volumeId === 'M02') &&
        a.status === 'published' &&
        countSectionBodyWords(SAMPLE_ARTICLES[a.id], 'En', false) < 300
    );
    assert.equal(m01m02Short.length, 0, `Expected 0 M01/M02 EN <300 entries, found: ${m01m02Short.map((x) => x.id).join(', ')}`);

    // Draft resolution check: M08.B02.C01.S01.A01 cites REF-P-080 & preserves knightly ethics overview
    const d = SAMPLE_ARTICLES[AUTHORIZED_V39_DRAFT_MIGRATION];
    assert.ok(d && d.publicationStatus === 'published');
    assert.ok(d.refIds.includes('REF-P-080') && d.refIds.includes('REF-P-047'));
    assert.ok(d.sections.some((sec) => sec.key === 'knight_context'));
  });

  it('keeps all 89 Phase 40 Batch 2C entries (M03:30, M04:39, M05:20) compliant with flexible tier minimums, script-pure, verified peer-cited, and clears M01-M05 of unlocked EN 120-299', () => {
    const RAW_ID_RE = /\b(?:M\d{2}\.[A-Z]\d{2}(?:\.[A-Z]\d{2})*|REF-[A-Z]+-\d{3}|WRK-\d{3}|SCH-\d{3})\b/;
    const refMap = new Map(REFERENCES_DB.map((r) => [r.id, r]));
    assert.equal(MIGRATION_V40.totalMigrated, 89);
    assert.equal(MIGRATION_V40.untouchedV39PublishedCount, 215);
    assert.equal(MIGRATION_V40.unexpectedLockedOverlapCount, 0);

    const issues: string[] = [];
    for (const m of MIGRATION_V40.entries) {
      const s = SAMPLE_ARTICLES[m.articleId];
      if (!s) {
        issues.push(`${m.articleId}:missing`);
        continue;
      }
      const arNoB = countSectionBodyWords(s, 'Ar', false);
      const enNoB = countSectionBodyWords(s, 'En', false);
      if (arNoB < m.targetMinWords) issues.push(`${m.articleId}:ar:${arNoB}<${m.targetMinWords}`);
      if (enNoB < m.targetMinWords) issues.push(`${m.articleId}:en:${enNoB}<${m.targetMinWords}`);
      if (!s.qualityProfileV39) issues.push(`${m.articleId}:missing-qualityProfileV39`);
      const hasVP = s.refIds.some((rid) => {
        const r = refMap.get(rid);
        return Boolean(r && r.sourceClass === 'P' && r.verificationStatus === 'verified');
      });
      if (!hasVP) issues.push(`${m.articleId}:no-verified-peer-ref`);
      const cited = new Set<string>();
      for (const sec of s.sections) {
        const ar = [sec.headingAr, sec.bodyAr, ...(sec.bulletsAr || [])].join(' ');
        const en = [sec.headingEn, sec.bodyEn, ...(sec.bulletsEn || [])].join(' ');
        if (/[A-Za-z\u4E00-\u9FFF<>]/.test(ar)) issues.push(`${m.articleId}:${sec.key}:bad-ar`);
        if (/[\u0600-\u06FF\u4E00-\u9FFF<>]/.test(en)) issues.push(`${m.articleId}:${sec.key}:bad-en`);
        if (RAW_ID_RE.test(`${ar} ${en}`)) issues.push(`${m.articleId}:${sec.key}:raw-id`);
        for (const c of sec.citationIds || []) cited.add(c);
      }
      for (const r of s.refIds) if (!cited.has(r)) issues.push(`${m.articleId}:uncited:${r}`);
      for (const c of cited) if (!s.refIds.includes(c)) issues.push(`${m.articleId}:unlisted:${c}`);
    }
    assert.deepEqual(issues, [], `Phase 40 flexible tier issues: ${issues.join(', ')}`);

    // Phase 41 Batch 2D cleared ALL 87 remaining historically sealed EN 120-299 entries
    const unlockedEn120_299 = ALL_ARTICLES.filter(
      (a) =>
        a.status === 'published' &&
        !(a.id in LOCKED_V39.entries) &&
        countSectionBodyWords(SAMPLE_ARTICLES[a.id], 'En', false) >= 120 &&
        countSectionBodyWords(SAMPLE_ARTICLES[a.id], 'En', false) <= 299
    );
    assert.equal(unlockedEn120_299.length, 0);
  });

  it('keeps all 87 Phase 41 Batch 2D entries compliant with flexible tier bands, script-pure, verified peer-cited, and leaves ZERO global AR/EN entries below 300 words', () => {
    const RAW_ID_RE = /\b(?:M\d{2}\.[A-Z]\d{2}(?:\.[A-Z]\d{2})*|REF-[A-Z]+-\d{3}|WRK-\d{3}|SCH-\d{3})\b/;
    const refMap = new Map(REFERENCES_DB.map((r) => [r.id, r]));
    assert.equal(MIGRATION_V41.totalMigrated, 87);
    assert.equal(MIGRATION_V41.untouchedV40PublishedCount, 217);
    assert.equal(MIGRATION_V41.unexpectedLockedOverlapCount, 0);

    const issues: string[] = [];
    for (const m of MIGRATION_V41.entries) {
      const s = SAMPLE_ARTICLES[m.articleId];
      if (!s) {
        issues.push(`${m.articleId}:missing`);
        continue;
      }
      const arNoB = countSectionBodyWords(s, 'Ar', false);
      const enNoB = countSectionBodyWords(s, 'En', false);
      if (arNoB < m.targetMinWords || arNoB > m.targetMaxWords) {
        issues.push(`${m.articleId}:ar:${arNoB} not in [${m.targetMinWords},${m.targetMaxWords}]`);
      }
      if (enNoB < m.targetMinWords || enNoB > m.targetMaxWords) {
        issues.push(`${m.articleId}:en:${enNoB} not in [${m.targetMinWords},${m.targetMaxWords}]`);
      }
      const hasVP = s.refIds.some((rid) => {
        const r = refMap.get(rid);
        return Boolean(r && r.sourceClass === 'P' && r.verificationStatus === 'verified');
      });
      if (!hasVP) issues.push(`${m.articleId}:no-verified-peer-ref`);
      if (s.refIds.includes('REF-T-006')) issues.push(`${m.articleId}:uses-REF-T-006`);
      const cited = new Set<string>();
      for (const sec of s.sections) {
        const ar = [sec.headingAr, sec.bodyAr].join(' ');
        const en = [sec.headingEn, sec.bodyEn].join(' ');
        if (/^\s*[-*•]\s/m.test(sec.bodyAr) || sec.bodyAr.includes('•')) issues.push(`${m.articleId}:${sec.key}:bullet-ar`);
        if (/^\s*[-*•]\s/m.test(sec.bodyEn) || sec.bodyEn.includes('•')) issues.push(`${m.articleId}:${sec.key}:bullet-en`);
        if (/[A-Za-z\u4E00-\u9FFF<>]/.test(ar)) issues.push(`${m.articleId}:${sec.key}:bad-ar`);
        if (/[\u0600-\u06FF\u4E00-\u9FFF<>]/.test(en)) issues.push(`${m.articleId}:${sec.key}:bad-en`);
        if (RAW_ID_RE.test(`${ar} ${en}`)) issues.push(`${m.articleId}:${sec.key}:raw-id`);
        for (const c of sec.citationIds || []) cited.add(c);
      }
      for (const r of s.refIds) if (!cited.has(r)) issues.push(`${m.articleId}:uncited:${r}`);
      for (const c of cited) if (!s.refIds.includes(c)) issues.push(`${m.articleId}:unlisted:${c}`);
    }
    assert.deepEqual(issues, [], `Phase 41 Batch 2D issues: ${issues.join(', ')}`);

    // Global AR & EN pure prose <120 AND 120-299 must ALL be strictly 0
    const globalArLt300 = ALL_ARTICLES.filter(
      (a) => a.status === 'published' && countSectionBodyWords(SAMPLE_ARTICLES[a.id], 'Ar', false) < 300
    );
    const globalEnLt300 = ALL_ARTICLES.filter(
      (a) => a.status === 'published' && countSectionBodyWords(SAMPLE_ARTICLES[a.id], 'En', false) < 300
    );
    assert.equal(globalArLt300.length, 0, `Expected 0 global AR <300 entries, found: ${globalArLt300.map((x) => x.id).join(', ')}`);
    assert.equal(globalEnLt300.length, 0, `Expected 0 global EN <300 entries, found: ${globalEnLt300.map((x) => x.id).join(', ')}`);
  });

  it('enforces Phase 50 global compliance: 374/374 published articles >=600 pure prose words in AR & EN, 0 inline bullets, and 0 missing verified REF-P-*', () => {
    const refMap = new Map(REFERENCES_DB.map((r) => [r.id, r]));
    const inlineBulletRe = /(?:^|\n)\s*[•▪◦‣●■]\s+/;
    const issues: string[] = [];

    for (const art of ALL_ARTICLES) {
      if (art.status !== 'published') continue;
      const s = SAMPLE_ARTICLES[art.id];
      if (!s) {
        issues.push(`${art.id}:missing`);
        continue;
      }
      const arNoB = countSectionBodyWords(s, 'Ar', false);
      const enNoB = countSectionBodyWords(s, 'En', false);
      if (arNoB < 600) issues.push(`${art.id}:ar-noB:${arNoB}<600`);
      if (enNoB < 600) issues.push(`${art.id}:en-noB:${enNoB}<600`);
      const hasVP = (s.refIds || []).some((rid) => {
        const r = refMap.get(rid);
        return Boolean(r && r.sourceClass === 'P' && r.verificationStatus === 'verified');
      });
      if (!hasVP) issues.push(`${art.id}:no-verified-peer-ref`);
      for (const sec of s.sections) {
        if (sec.bodyAr && inlineBulletRe.test(sec.bodyAr)) issues.push(`${art.id}:${sec.key}:inline-bullet-ar`);
        if (sec.bodyEn && inlineBulletRe.test(sec.bodyEn)) issues.push(`${art.id}:${sec.key}:inline-bullet-en`);
      }
    }
    assert.deepEqual(issues, [], `Phase 43 global compliance issues: ${issues.join(', ')}`);

    // Verify M06.B01.A01 & A02 verified REF-P-* bindings
    assert.ok(['REF-P-028', 'REF-P-059', 'REF-P-071'].every((r) => SAMPLE_ARTICLES['M06.B01.C01.S01.A01'].refIds.includes(r)));
    assert.ok(['REF-P-028', 'REF-P-059', 'REF-P-073'].every((r) => SAMPLE_ARTICLES['M06.B01.C01.S01.A02'].refIds.includes(r)));

    // Verify extracted structured bullets counts
    assert.equal(
      SAMPLE_ARTICLES['M05.B06.C01.S01.A05'].sections.find((s) => s.key === 'urgent_emergency_and_warning_signs')?.bulletsAr?.length,
      5
    );
    assert.equal(
      SAMPLE_ARTICLES['M05.B06.C01.S01.A05'].sections.find((s) => s.key === 'urgent_emergency_and_warning_signs')?.bulletsEn?.length,
      5
    );
    assert.equal(
      SAMPLE_ARTICLES['M05.B06.C02.S01.A01'].sections.find((s) => s.key === 'three_layers_of_stigma')?.bulletsAr?.length,
      3
    );
    assert.equal(
      SAMPLE_ARTICLES['M05.B06.C02.S01.A01'].sections.find((s) => s.key === 'three_layers_of_stigma')?.bulletsEn?.length,
      3
    );

    // Phase 44 review invariants across the 40 v43 articles
    const rawIdRe = /\b(?:M\d{2}\.[A-Z]\d{2}(?:\.[A-Z]\d{2})*|REF-[A-Z]+-\d{3}|WRK-\d{3}|SCH-\d{3})\b/;
    for (const m of MIGRATION_V43.entries) {
      const s = SAMPLE_ARTICLES[m.articleId];
      for (const sec of s.sections) {
        assert.ok(!rawIdRe.test(sec.bodyEn || ''), `Raw ID leaked in EN prose: ${m.articleId}:${sec.key}`);
        if (sec.epistemicTag === 'P') {
          for (const cid of sec.citationIds || []) {
            const ref = refMap.get(cid);
            assert.ok(ref && ref.sourceClass !== 'Q' && ref.sourceClass !== 'T', `Mixed Q/T citation under P tag: ${m.articleId}:${sec.key}:${cid}`);
          }
        }
      }
    }
    assert.ok(
      SAMPLE_ARTICLES['M06.B01.C01.S01.A01'].sections
        .find((s) => s.key === 'empirical_religious_coping_and_illness_appraisal')
        ?.bodyEn.includes('student-sample limits')
    );
    assert.ok(
      SAMPLE_ARTICLES['M06.B01.C01.S01.A02'].sections
        .find((s) => s.key === 'psychological_correlates_of_collaborative_trust_and_action')
        ?.bodyEn.includes('active health-behavior engagement')
    );
    assert.ok(
      SAMPLE_ARTICLES['M05.B06.C01.S01.A05'].sections
        .find((s) => s.key === 'urgent_emergency_and_warning_signs')
        ?.bulletsEn?.[2].includes('keep immediate hazards out of reach')
    );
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
      ['الغيرة', ['art:M07.B02.C01.S01.A09']],
      ['الانفصال والتعافي', ['art:M07.B02.C01.S01.A11']],
      ['Choosing a Spouse', ['art:M07.B02.C01.S01.A02']],
      ['الوالدان المسنان', ['art:M07.B03.C01.S01.A08']],
      ['التربية المشتركة', ['art:M07.B03.C01.S01.A06']],
      ['Sibling Relationships', ['art:M07.B03.C01.S01.A09']],
      ['الاحتواء', ['art:M07.B04.C01.S01.A01']],
      ['العدل بين الأبناء', ['art:M07.B04.C01.S01.A04']],
      ['التعامل مع الغيرة', ['art:M07.B04.C01.S01.A05']],
      ['Emotional Holding', ['art:M07.B04.C01.S01.A01']],
      ['Safety at Home', ['art:M07.B04.C01.S01.A02']],
      ['Discipline & Limits', ['art:M07.B04.C01.S01.A07']],
      ['Sibling Jealousy', ['art:M07.B04.C01.S01.A05']],
      ['الطلاق', ['art:M07.B05.C01.S01.A01']],
      ['الفقد', ['art:M07.B05.C01.S01.A02']],
      ['العنف الأسري', ['art:M07.B05.C01.S01.A03']],
      ['الإهمال العاطفي', ['art:M07.B05.C01.S01.A05']],
      ['حماية الأطفال أثناء النزاعات', ['art:M07.B05.C01.S01.A07']],
      ['الوساطة والإصلاح الأسري', ['art:M07.B05.C02.S01.A01']],
      ['Domestic Violence', ['art:M07.B05.C01.S01.A03']],
      ['Emotional Neglect', ['art:M07.B05.C01.S01.A05']],
      ['Fair Family Mediation', ['art:M07.B05.C02.S01.A01']],
      ['Bereavement in the Family', ['art:M07.B05.C01.S01.A02']],
      ['Rebuilding Relationships', ['art:M07.B05.C01.S01.A06']],
      ['Chronic Conflicts', ['art:M07.B05.C01.S01.A04']],
      ['التعارف', ['art:M08.B01.C01.S01.A01']],
      ['الصداقة', ['art:M08.B01.C01.S01.A02']],
      ['الصحبة', ['art:M08.B01.C01.S01.A03']],
      ['الجوار', ['art:M08.B01.C01.S01.A04']],
      ['صلة الرحم', ['art:M08.B01.C01.S01.A05']],
      ['الاحترام', ['art:M08.B01.C01.S01.A06']],
      ['الثقة', ['art:M08.B01.C01.S01.A07']],
      ['التسامح', ['art:M08.B01.C01.S01.A08']],
      ['الاعتذار', ['art:M08.B01.C01.S01.A09']],
      ['المصالحة', ['art:M08.B01.C01.S01.A10']],
      ['Getting to Know Others', ['art:M08.B01.C01.S01.A01']],
      ['Friendship', ['art:M08.B01.C01.S01.A02']],
      ['Companionship', ['art:M08.B01.C01.S01.A03']],
      ['Neighborliness', ['art:M08.B01.C01.S01.A04']],
      ['Kinship Ties', ['art:M08.B01.C01.S01.A05']],
      ['Respect', ['art:M08.B01.C01.S01.A06']],
      ['Trust', ['art:M08.B01.C01.S01.A07']],
      ['Forgiveness', ['art:M08.B01.C01.S01.A08']],
      ['Apology', ['art:M08.B01.C01.S01.A09']],
      ['Reconciliation', ['art:M08.B01.C01.S01.A10']],
      ['النفس الأمارة بالسوء', ['art:M02.B01.C01.S01.A01']],
      ['النفس اللوامة', ['art:M02.B01.C01.S01.A02']],
      ['النفس المطمئنة', ['art:M02.B01.C01.S01.A03']],
      ['البلخي', ['art:M01.B05.C01.S01.A02']],
      ['ابن القيم', ['art:M01.B05.C01.S01.A06']],
      ['الحنين والاشتياق', ['art:M03.B03.C01.S01.A13']],
      ['الوقاية النفسية', ['art:M05.B01.C01.S01.A05']],
      ['Preventive Mental Health', ['art:M05.B01.C01.S01.A05']],
      ['Abu Zayd al-Balkhi', ['art:M01.B05.C01.S01.A02']],
      ['Gratitude', ['art:M02.B04.C01.S01.A07']],
      ['Humility', ['art:M03.B05.C01.S01.A04']],
      ['الحسد', ['art:M02.B03.C01.S01.A03']],
      ['Envy', ['art:M02.B03.C01.S01.A03']],
      ['الحزم', ['art:M03.B05.C01.S01.A03']],
      ['Assertiveness', ['art:M03.B05.C01.S01.A03']],
      ['تقبل الذات', ['art:M03.B05.C01.S01.A09']],
      ['Self-Acceptance', ['art:M03.B05.C01.S01.A09']],
      ['Social Comparison', ['art:M03.B05.C01.S01.A07']],
    ];
    for (const [query, expectedKeys] of checks) {
      const top3 = searchGlobalContent(query, 'all', 3).map((r) => r.key);
      for (const ek of expectedKeys) {
        assert.ok(top3.includes(ek), `Query "${query}" missing ${ek} in top 3: ${top3.join(', ')}`);
      }
    }
  });
});

describe('F. Locked Content Protection (v29–v40 preserved untouched + authorized v41 migrations + v41: 304 SHA-256 Fingerprints)', () => {
  it('locks all 44 untouched published articles in v29 baseline (sole draft migrated in v39; authorized v41 migrations excluded)', () => {
    assert.equal(Object.keys(LOCKED_V29.entries).length, 45);
    const res = verifyLockedEntries(LOCKED_V29, ARTICLE_BY_ID, SAMPLE_ARTICLES);
    assert.deepEqual(res.missing, [], `Missing v29 locked articles: ${res.missing.join(', ')}`);
    assert.deepEqual(res.metaMismatches, [AUTHORIZED_V39_DRAFT_MIGRATION]);
    assert.deepEqual(filterAuthorizedV41(res.hashMismatches), [], `Unexpected hash mismatches in v29`);
    assert.ok(BOOK_BY_ID['M06.B04'].articles.length === 9);
  });

  it('locks all 51 untouched published articles in v31 baseline and preserves exact v29 hashes', () => {
    assert.equal(Object.keys(LOCKED_V31.entries).length, 52);
    for (const [id, rec] of Object.entries(LOCKED_V29.entries)) {
      assert.equal(LOCKED_V31.entries[id]?.sha256, rec.sha256, `v31 hash diverged from v29 for ${id}`);
    }
    const res = verifyLockedEntries(LOCKED_V31, ARTICLE_BY_ID, SAMPLE_ARTICLES);
    assert.deepEqual(res.missing, []);
    assert.deepEqual(res.metaMismatches, [AUTHORIZED_V39_DRAFT_MIGRATION]);
    assert.deepEqual(filterAuthorizedV41(res.hashMismatches), []);
  });

  it('detects a single-word content mutation inside any protected article (tamper test)', () => {
    const targetId = 'M07.B01.C01.S01.A01';
    const clonedSamples = {
      ...SAMPLE_ARTICLES,
      [targetId]: {
        ...SAMPLE_ARTICLES[targetId],
        sections: SAMPLE_ARTICLES[targetId].sections.map((sec, idx) =>
          idx === 0 ? { ...sec, bodyAr: `${sec.bodyAr} تعديل` } : sec
        ),
      },
    };
    const res = verifyLockedEntries(LOCKED_V44, ARTICLE_BY_ID, clonedSamples);
    assert.deepEqual(res.hashMismatches, [targetId]);
  });

  it('does NOT trigger a false failure for unrelated technical metadata changes', () => {
    const targetId = 'M07.B01.C01.S01.A01';
    const clonedById = {
      ...ARTICLE_BY_ID,
      [targetId]: {
        ...ARTICLE_BY_ID[targetId],
        updatedAt: '2099-01-01',
        relatedIds: ['M01.B01.C01.S01.A01'],
      },
    };
    const clonedSamples = {
      ...SAMPLE_ARTICLES,
      [targetId]: {
        ...SAMPLE_ARTICLES[targetId],
        internalPublishedAt: '2099-01-01',
        editorialNoteAr: 'ملاحظة تقنية غير مؤثرة في متن المقال',
      },
    };
    const res = verifyLockedEntries(LOCKED_V44, clonedById, clonedSamples);
    assert.deepEqual(res.missing, []);
    assert.deepEqual(res.metaMismatches, []);
    assert.deepEqual(res.hashMismatches, []);
    assert.equal(
      sha256Json(canonicalizeArticle(clonedById[targetId], clonedSamples[targetId])),
      LOCKED_V44.entries[targetId].sha256
    );
  });

  it('preserves exact v32–v40 historical baseline lineage on disk with zero unexpected hash drift', () => {
    const chain: Array<[string, LockedBaselineFile, LockedBaselineFile | null]> = [
      ['v32', LOCKED_V32, LOCKED_V31],
      ['v33', LOCKED_V33, LOCKED_V32],
      ['v34', LOCKED_V34, LOCKED_V33],
      ['v35', LOCKED_V35, LOCKED_V34],
      ['v36', LOCKED_V36, LOCKED_V35],
      ['v37', LOCKED_V37, LOCKED_V36],
      ['v38', LOCKED_V38, LOCKED_V37],
      ['v39', LOCKED_V39, LOCKED_V38],
      ['v40', LOCKED_V40, LOCKED_V39],
    ];
    for (const [label, cur, prev] of chain) {
      if (prev) {
        for (const [id, rec] of Object.entries(prev.entries)) {
          if (label === 'v39' && id === AUTHORIZED_V39_DRAFT_MIGRATION) continue;
          assert.equal(cur.entries[id]?.sha256, rec.sha256, `${label} hash diverged from parent for ${id}`);
        }
      }
      const res = verifyLockedEntries(cur, ARTICLE_BY_ID, SAMPLE_ARTICLES);
      assert.deepEqual(res.missing, [], `${label} missing`);
      const expectedMeta = ['v32', 'v33', 'v34', 'v35', 'v36', 'v37', 'v38'].includes(label)
        ? [AUTHORIZED_V39_DRAFT_MIGRATION]
        : [];
      assert.deepEqual(res.metaMismatches, expectedMeta, `${label} metaMismatches`);
      assert.deepEqual(filterAuthorizedV41(res.hashMismatches), [], `${label} unexpected hashMismatches`);
    }
    assert.equal(Object.keys(LOCKED_V32.entries).length, 64);
    assert.equal(Object.keys(LOCKED_V33.entries).length, 73);
    assert.equal(Object.keys(LOCKED_V34.entries).length, 82);
    assert.equal(Object.keys(LOCKED_V35.entries).length, 90);
    assert.equal(Object.keys(LOCKED_V36.entries).length, 100);
    assert.equal(Object.keys(LOCKED_V37.entries).length, 134);
    assert.equal(Object.keys(LOCKED_V38.entries).length, 191);
    assert.equal(Object.keys(LOCKED_V39.entries).length, 215);
    assert.equal(Object.keys(LOCKED_V40.entries).length, 304);
    const draftMig = MIGRATION_V39.entries.find((e) => e.articleId === AUTHORIZED_V39_DRAFT_MIGRATION);
    assert.ok(draftMig);
    assert.equal(draftMig.oldSha256V38, LOCKED_V38.entries[AUTHORIZED_V39_DRAFT_MIGRATION].sha256);
    assert.equal(draftMig.newSha256V39, LOCKED_V39.entries[AUTHORIZED_V39_DRAFT_MIGRATION].sha256);
  });

  it('locks all 304 published articles in untouched v41 baseline (only 12 authorized Phase 43 M06 migrations changed), and locks all 332 articles in v43 baseline with tamper & metadata guarantees', () => {
    assert.equal(Object.keys(LOCKED_V41.entries).length, 304);
    let untouched = 0;
    for (const [id, rec] of Object.entries(LOCKED_V40.entries)) {
      if (AUTHORIZED_V41_MIGRATION_SET.has(id)) continue;
      assert.equal(LOCKED_V41.entries[id]?.sha256, rec.sha256, `v41 hash diverged from untouched v40 for ${id}`);
      untouched++;
    }
    assert.equal(untouched, 217);

    // v41 historical check: only the 12 authorized Phase 43 M06 targets differ
    const resV41 = verifyLockedEntries(LOCKED_V41, ARTICLE_BY_ID, SAMPLE_ARTICLES);
    assert.deepEqual(resV41.missing, []);
    assert.deepEqual(resV41.metaMismatches, []);
    assert.deepEqual(filterAuthorizedV43(resV41.hashMismatches), []);
    assert.equal(resV41.hashMismatches.length, 12);

    // Confirm Phase 41 migration lineage hashes match untouched v40 & v41 baselines on disk
    for (const m of MIGRATION_V41.entries) {
      assert.equal(m.oldSha256V40, LOCKED_V40.entries[m.articleId]?.sha256, `Migration old v40 hash mismatch for ${m.articleId}`);
      assert.equal(m.newSha256V41, LOCKED_V41.entries[m.articleId]?.sha256, `Migration new v41 hash mismatch for ${m.articleId}`);
      assert.notEqual(m.oldSha256V40, m.newSha256V41, `Expected content change hash for ${m.articleId}`);
    }

    // Phase 43 baseline seal: ALL 332 published articles locked
    assert.equal(Object.keys(LOCKED_V43.entries).length, 332);
    assert.equal(MIGRATION_V43.totalMigrated, 40);
    assert.equal(MIGRATION_V43.lockedV41TargetCount, 12);
    assert.equal(MIGRATION_V43.unlockedV41TargetCount, 28);
    assert.equal(MIGRATION_V43.untouchedPublishedCount, 292);
    assert.equal(MIGRATION_V43.untouchedPlannedCount, 135);

    for (const m of MIGRATION_V43.entries) {
      assert.equal(m.newSha256V43, LOCKED_V43.entries[m.articleId]?.sha256, `v43 migration new hash mismatch for ${m.articleId}`);
      assert.notEqual(m.oldSha256V42, m.newSha256V43, `Expected hash change for ${m.articleId}`);
      if (m.wasLockedInV41) {
        assert.equal(m.oldSha256V42, LOCKED_V41.entries[m.articleId]?.sha256, `v43 old hash must equal v41 lock for ${m.articleId}`);
      }
    }

    // Phase 43 baseline check: ONLY the 9 authorized Phase 44 canonical edits differ
    const resV43 = verifyLockedEntries(LOCKED_V43, ARTICLE_BY_ID, SAMPLE_ARTICLES);
    assert.deepEqual(resV43.missing, []);
    assert.deepEqual(resV43.metaMismatches, []);
    assert.deepEqual(filterAuthorizedV44(resV43.hashMismatches), []);
    assert.equal(resV43.hashMismatches.length, 9);

    // Phase 44 baseline seal: ALL 332 published articles match exactly
    assert.equal(Object.keys(LOCKED_V44.entries).length, 332);
    assert.equal(REVIEW_V44.totalReviewed, 40);
    assert.equal(REVIEW_V44.canonicalContentChangedCount, 9);
    assert.equal(REVIEW_V44.badgeOnlyChangedCount, 12);
    assert.equal(REVIEW_V44.unchangedCount, 19);
    assert.equal(REVIEW_V44.untouchedNonTargetPublishedCount, 292);
    assert.equal(REVIEW_V44.untouchedPlannedCount, 135);

    const resV44 = verifyLockedEntries(LOCKED_V44, ARTICLE_BY_ID, SAMPLE_ARTICLES);
    assert.deepEqual(resV44.missing, []);
    assert.deepEqual(resV44.metaMismatches, []);
    assert.deepEqual(resV44.hashMismatches, []);

    // Tamper test across v44 zones
    for (const targetId of [
      'M01.B01.C01.S01.A01',
      'M05.B06.C01.S01.A05',
      'M06.B01.C01.S01.A01',
      'M08.B01.C01.S01.A05',
    ]) {
      const tampered = {
        ...SAMPLE_ARTICLES,
        [targetId]: {
          ...SAMPLE_ARTICLES[targetId],
          sections: SAMPLE_ARTICLES[targetId].sections.map((sec, idx) =>
            idx === 0 ? { ...sec, bodyAr: `${sec.bodyAr} تعديل` } : sec
          ),
        },
      };
      const tamperRes = verifyLockedEntries(LOCKED_V44, ARTICLE_BY_ID, tampered);
      assert.deepEqual(tamperRes.hashMismatches, [targetId]);
    }

    // Non-false-positive check for excluded volatile/technical metadata on a v44 entry
    const metaTarget = 'M06.B01.C01.S01.A01';
    const metaClonedById = {
      ...ARTICLE_BY_ID,
      [metaTarget]: { ...ARTICLE_BY_ID[metaTarget], updatedAt: '2099-12-30', relatedIds: ['M01.B01.C01.S01.A01'] },
    };
    const metaClonedSamples = {
      ...SAMPLE_ARTICLES,
      [metaTarget]: { ...SAMPLE_ARTICLES[metaTarget], editorialNoteEn: 'Non-substantive metadata update' },
    };
    const cleanMetaRes = verifyLockedEntries(LOCKED_V44, metaClonedById, metaClonedSamples);
    assert.deepEqual(cleanMetaRes.missing, []);
    assert.deepEqual(cleanMetaRes.metaMismatches, []);
    assert.deepEqual(cleanMetaRes.hashMismatches, []);

    // Phase 47 baseline seal: ALL 345 published articles match exactly; v44 prior 332 unchanged
    assert.equal(Object.keys(LOCKED_V47.entries).length, 345);
    assert.equal(AUTHORING_V47.newlyAuthoredCount, 13);
    assert.equal(AUTHORING_V47.priorPublishedUntouchedCount, 332);
    assert.equal(AUTHORING_V47.priorPublishedDriftCount, 0);
    assert.equal(AUTHORING_V47.untouchedPlannedCount, 122);
    assert.equal(AUTHORING_V47.addedCrossLinksCount, 26);
    const resV47 = verifyLockedEntries(LOCKED_V47, ARTICLE_BY_ID, SAMPLE_ARTICLES);
    assert.deepEqual(resV47.missing, []);
    assert.deepEqual(resV47.metaMismatches, []);
    assert.deepEqual(resV47.hashMismatches, []);

    // Tamper & non-false-positive metadata test on newly authored M08.B02 entries
    const p47TamperId = 'M08.B02.C01.S01.A06';
    const p47Tampered = {
      ...SAMPLE_ARTICLES,
      [p47TamperId]: {
        ...SAMPLE_ARTICLES[p47TamperId],
        sections: SAMPLE_ARTICLES[p47TamperId].sections.map((sec, idx) =>
          idx === 0 ? { ...sec, bodyEn: `${sec.bodyEn} tamper` } : sec
        ),
      },
    };
    assert.deepEqual(verifyLockedEntries(LOCKED_V47, ARTICLE_BY_ID, p47Tampered).hashMismatches, [p47TamperId]);
    const p47MetaById = {
      ...ARTICLE_BY_ID,
      [p47TamperId]: { ...ARTICLE_BY_ID[p47TamperId], updatedAt: '2099-05-05' },
    };
    assert.deepEqual(verifyLockedEntries(LOCKED_V47, p47MetaById, SAMPLE_ARTICLES).hashMismatches, []);

    // Phase 48 baseline seal: ALL 355 published articles match exactly; v47 prior 345 unchanged
    assert.equal(Object.keys(LOCKED_V48.entries).length, 355);
    assert.equal(AUTHORING_V48.newlyAuthoredCount, 10);
    assert.equal(AUTHORING_V48.priorPublishedUntouchedCount, 345);
    assert.equal(AUTHORING_V48.priorPublishedDriftCount, 0);
    assert.equal(AUTHORING_V48.untouchedPlannedCount, 112);
    assert.equal(AUTHORING_V48.addedCrossLinksCount, 20);
    const resV48 = verifyLockedEntries(LOCKED_V48, ARTICLE_BY_ID, SAMPLE_ARTICLES);
    assert.deepEqual(resV48.missing, []);
    assert.deepEqual(resV48.metaMismatches, []);
    assert.deepEqual(resV48.hashMismatches, []);

    // Tamper & non-false-positive metadata test on newly authored M08.B03 entries
    const p48TamperId = 'M08.B03.C01.S01.A01';
    const p48Tampered = {
      ...SAMPLE_ARTICLES,
      [p48TamperId]: {
        ...SAMPLE_ARTICLES[p48TamperId],
        sections: SAMPLE_ARTICLES[p48TamperId].sections.map((sec, idx) =>
          idx === 0 ? { ...sec, bodyEn: `${sec.bodyEn} tamper` } : sec
        ),
      },
    };
    assert.deepEqual(verifyLockedEntries(LOCKED_V48, ARTICLE_BY_ID, p48Tampered).hashMismatches, [p48TamperId]);
    const p48MetaById = {
      ...ARTICLE_BY_ID,
      [p48TamperId]: { ...ARTICLE_BY_ID[p48TamperId], updatedAt: '2099-06-06' },
    };
    assert.deepEqual(verifyLockedEntries(LOCKED_V48, p48MetaById, SAMPLE_ARTICLES).hashMismatches, []);

    // Phase 49 baseline seal: ALL 365 published articles match exactly; v48 prior 355 unchanged
    assert.equal(Object.keys(LOCKED_V49.entries).length, 365);
    assert.equal(AUTHORING_V49.newlyAuthoredCount, 10);
    assert.equal(AUTHORING_V49.priorPublishedUntouchedCount, 355);
    assert.equal(AUTHORING_V49.priorPublishedDriftCount, 0);
    assert.equal(AUTHORING_V49.untouchedPlannedCount, 102);
    assert.equal(AUTHORING_V49.addedCrossLinksCount, 20);
    const resV49 = verifyLockedEntries(LOCKED_V49, ARTICLE_BY_ID, SAMPLE_ARTICLES);
    assert.deepEqual(resV49.missing, []);
    assert.deepEqual(resV49.metaMismatches, []);
    assert.deepEqual(resV49.hashMismatches, []);

    // Tamper & non-false-positive metadata test on newly authored M08.B04 entries
    const p49TamperId = 'M08.B04.C01.S01.A01';
    const p49Tampered = {
      ...SAMPLE_ARTICLES,
      [p49TamperId]: {
        ...SAMPLE_ARTICLES[p49TamperId],
        sections: SAMPLE_ARTICLES[p49TamperId].sections.map((sec, idx) =>
          idx === 0 ? { ...sec, bodyEn: `${sec.bodyEn} tamper` } : sec
        ),
      },
    };
    assert.deepEqual(verifyLockedEntries(LOCKED_V49, ARTICLE_BY_ID, p49Tampered).hashMismatches, [p49TamperId]);
    const p49MetaById = {
      ...ARTICLE_BY_ID,
      [p49TamperId]: { ...ARTICLE_BY_ID[p49TamperId], updatedAt: '2099-07-07' },
    };
    assert.deepEqual(verifyLockedEntries(LOCKED_V49, p49MetaById, SAMPLE_ARTICLES).hashMismatches, []);

    // Phase 50 baseline seal: ALL 374 published articles match exactly; v49 prior 365 unchanged
    assert.equal(Object.keys(LOCKED_V50.entries).length, 374);
    assert.equal(AUTHORING_V50.newlyAuthoredCount, 9);
    assert.equal(AUTHORING_V50.priorPublishedUntouchedCount, 365);
    assert.equal(AUTHORING_V50.priorPublishedDriftCount, 0);
    assert.equal(AUTHORING_V50.untouchedPlannedCount, 93);
    assert.equal(AUTHORING_V50.addedCrossLinksCount, 18);
    const resV50 = verifyLockedEntries(LOCKED_V50, ARTICLE_BY_ID, SAMPLE_ARTICLES);
    assert.deepEqual(resV50.missing, []);
    assert.deepEqual(resV50.metaMismatches, []);
    assert.deepEqual(resV50.hashMismatches, []);

    // Tamper & non-false-positive metadata test on newly authored M08.B05 entries
    const p50TamperId = 'M08.B05.C01.S01.A07';
    const p50Tampered = {
      ...SAMPLE_ARTICLES,
      [p50TamperId]: {
        ...SAMPLE_ARTICLES[p50TamperId],
        sections: SAMPLE_ARTICLES[p50TamperId].sections.map((sec, idx) =>
          idx === 0 ? { ...sec, bodyEn: `${sec.bodyEn} tamper` } : sec
        ),
      },
    };
    assert.deepEqual(verifyLockedEntries(LOCKED_V50, ARTICLE_BY_ID, p50Tampered).hashMismatches, [p50TamperId]);
    const p50MetaById = {
      ...ARTICLE_BY_ID,
      [p50TamperId]: { ...ARTICLE_BY_ID[p50TamperId], updatedAt: '2099-08-08' },
    };
    assert.deepEqual(verifyLockedEntries(LOCKED_V50, p50MetaById, SAMPLE_ARTICLES).hashMismatches, []);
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

  it('shows clinical safety banner ONLY for readable high_sensitivity articles (41 true, 426 false)', () => {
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
    assert.equal(totalHS, 41);
    assert.equal(totalElevated, 83);
    assert.equal(totalStandard, 343);
    assert.equal(bannerShownIds.length, 41);
    for (const elevId of [
      'M08.B02.C01.S01.A08',
      'M08.B02.C01.S01.A09',
      'M08.B02.C01.S01.A10',
      'M08.B02.C01.S01.A11',
      'M08.B02.C01.S01.A12',
      'M08.B03.C01.S01.A01',
      'M08.B03.C01.S01.A02',
      'M08.B03.C01.S01.A05',
      'M08.B03.C01.S01.A08',
      'M08.B03.C01.S01.A09',
      'M08.B04.C01.S01.A01',
      'M08.B04.C01.S01.A04',
      'M08.B04.C01.S01.A05',
      'M08.B04.C01.S01.A06',
      'M08.B05.C01.S01.A07',
    ]) {
      assert.equal(ARTICLE_GOVERNANCE_BY_ID[elevId].sensitivityLevel, 'elevated', `${elevId} must be elevated`);
      assert.equal(shouldShowClinicalSafetyBanner(elevId, true), false, `Elevated ${elevId} must NOT show clinical safety banner`);
    }
    assert.equal(shouldShowClinicalSafetyBanner('M08.B05.C01.S01.A01', true), false, 'Standard M08.B05.A01 must NOT show clinical safety banner');
    assert.equal(shouldShowClinicalSafetyBanner('M08.B05.C01.S01.A02', true), false, 'Standard M08.B05.A02 must NOT show clinical safety banner');
    assert.equal(shouldShowClinicalSafetyBanner('M08.B05.C01.S01.A03', true), false, 'Standard M08.B05.A03 must NOT show clinical safety banner');
    assert.equal(shouldShowClinicalSafetyBanner('M08.B05.C01.S01.A04', true), false, 'Standard M08.B05.A04 must NOT show clinical safety banner');
    assert.equal(shouldShowClinicalSafetyBanner('M08.B05.C01.S01.A05', true), false, 'Standard M08.B05.A05 must NOT show clinical safety banner');
    assert.equal(shouldShowClinicalSafetyBanner('M08.B05.C01.S01.A06', true), false, 'Standard M08.B05.A06 must NOT show clinical safety banner');
    assert.equal(shouldShowClinicalSafetyBanner('M08.B05.C01.S01.A08', true), false, 'Standard M08.B05.A08 must NOT show clinical safety banner');
    assert.equal(shouldShowClinicalSafetyBanner('M08.B05.C01.S01.A09', true), false, 'Standard M08.B05.A09 must NOT show clinical safety banner');
    assert.equal(shouldShowClinicalSafetyBanner('M08.B04.C01.S01.A02', true), false, 'Standard M08.B04.A02 must NOT show clinical safety banner');
    assert.equal(shouldShowClinicalSafetyBanner('M08.B04.C01.S01.A03', true), false, 'Standard M08.B04.A03 must NOT show clinical safety banner');
    assert.equal(shouldShowClinicalSafetyBanner('M08.B04.C01.S01.A07', true), false, 'Standard M08.B04.A07 must NOT show clinical safety banner');
    assert.equal(shouldShowClinicalSafetyBanner('M08.B04.C01.S01.A08', true), false, 'Standard M08.B04.A08 must NOT show clinical safety banner');
    assert.equal(shouldShowClinicalSafetyBanner('M08.B04.C01.S01.A09', true), false, 'Standard M08.B04.A09 must NOT show clinical safety banner');
    assert.equal(shouldShowClinicalSafetyBanner('M08.B04.C01.S01.A10', true), false, 'Standard M08.B04.A10 must NOT show clinical safety banner');
    assert.equal(shouldShowClinicalSafetyBanner('M08.B03.C01.S01.A03', true), false, 'Standard M08.B03.A03 must NOT show clinical safety banner');
    assert.equal(shouldShowClinicalSafetyBanner('M08.B03.C01.S01.A06', true), false, 'Standard M08.B03.A06 must NOT show clinical safety banner');
    assert.equal(shouldShowClinicalSafetyBanner('M08.B03.C02.S01.A01', true), false, 'Standard M08.B03.C02.A01 must NOT show clinical safety banner');
    assert.equal(shouldShowClinicalSafetyBanner('M08.B02.C01.S01.A02', true), false, 'Standard M08.B02.A02 must NOT show clinical safety banner');
    assert.equal(shouldShowClinicalSafetyBanner('M08.B02.C01.S01.A06', true), false, 'Standard M08.B02.A06 must NOT show clinical safety banner');
    assert.equal(shouldShowClinicalSafetyBanner('M08.B02.C02.S01.A01', true), false, 'Standard M08.B02.C02.A01 must NOT show clinical safety banner');
    assert.equal(shouldShowClinicalSafetyBanner('M08.B01.C01.S01.A05', true), false, 'Elevated M08.B01.A05 must NOT show clinical safety banner');
    assert.equal(shouldShowClinicalSafetyBanner('M08.B01.C01.S01.A08', true), false, 'Elevated M08.B01.A08 must NOT show clinical safety banner');
    assert.equal(shouldShowClinicalSafetyBanner('M08.B01.C01.S01.A10', true), false, 'Elevated M08.B01.A10 must NOT show clinical safety banner');
    assert.equal(shouldShowClinicalSafetyBanner('M08.B01.C01.S01.A01', true), false, 'Standard M08.B01.A01 must NOT show clinical safety banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B05.C01.S01.A03', true), true, 'Published high_sensitivity M07.B05.A03 MUST show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B05.C01.S01.A05', true), true, 'Published high_sensitivity M07.B05.A05 MUST show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B05.C01.S01.A07', true), true, 'Published high_sensitivity M07.B05.A07 MUST show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B05.C02.S01.A01', true), true, 'Published high_sensitivity M07.B05.C02.A01 MUST show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B05.C01.S01.A01', true), false, 'Elevated M07.B05.A01 must NOT show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B05.C01.S01.A02', true), false, 'Elevated M07.B05.A02 must NOT show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B05.C01.S01.A04', true), false, 'Elevated M07.B05.A04 must NOT show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B05.C01.S01.A06', true), false, 'Elevated M07.B05.A06 must NOT show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B01.C01.S01.A05', true), false, 'Elevated M07.B01.A05 must NOT show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B01.C01.S01.A06', true), false, 'Elevated M07.B01.A06 must NOT show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B01.C01.S01.A01', true), false, 'Standard M07.B01.A01 must NOT show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B02.C01.S01.A09', true), true, 'Published high_sensitivity M07.B02.A09 MUST show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B02.C01.S01.A11', true), true, 'Published high_sensitivity M07.B02.A11 MUST show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B02.C01.S01.A08', true), false, 'Elevated M07.B02.A08 must NOT show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B02.C01.S01.A01', true), false, 'Standard M07.B02.A01 must NOT show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B03.C01.S01.A07', true), true, 'Published high_sensitivity M07.B03.A07 MUST show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B03.C01.S01.A08', true), true, 'Published high_sensitivity M07.B03.A08 MUST show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B03.C01.S01.A03', true), false, 'Elevated M07.B03.A03 must NOT show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B03.C01.S01.A01', true), false, 'Standard M07.B03.A01 must NOT show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B04.C01.S01.A02', true), true, 'Published high_sensitivity M07.B04.A02 MUST show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B04.C01.S01.A07', true), true, 'Published high_sensitivity M07.B04.A07 MUST show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B04.C01.S01.A04', true), false, 'Elevated M07.B04.A04 must NOT show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M07.B04.C01.S01.A01', true), false, 'Standard M07.B04.A01 must NOT show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M06.B04.C01.S01.A05', true), false, 'Elevated article must NOT show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M06.B04.C01.S01.A01', true), false, 'Standard article must NOT show banner');
    assert.equal(shouldShowClinicalSafetyBanner('M06.B04.C02.S01.A01', true), true, 'Published high_sensitivity article MUST show banner');
    // Confirm mandatory governance reviews on M07.B03–M07.B05 high_sensitivity records
    for (const hsId of [
      'M07.B03.C01.S01.A07',
      'M07.B03.C01.S01.A08',
      'M07.B04.C01.S01.A02',
      'M07.B04.C01.S01.A07',
      'M07.B05.C01.S01.A03',
      'M07.B05.C01.S01.A05',
      'M07.B05.C01.S01.A07',
      'M07.B05.C02.S01.A01',
    ]) {
      const gov = ARTICLE_GOVERNANCE_BY_ID[hsId];
      for (const dom of ['medical', 'psychology', 'sharia'] as const) {
        assert.ok(gov.mandatoryExpertReviews.includes(dom), `${hsId} missing mandatory review ${dom}`);
      }
      assert.equal(gov.humanSpecialistReviewCompleted, false);
    }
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

  it('renders exactly 1 calm safety banner with correct RTL/LTR dir & text in BOTH readers for high_sensitivity (including M07.B02–M07.B05)', () => {
    const cases: Array<{ vol: string; id: string; lang: 'ar' | 'en' | 'fr'; dir: 'rtl' | 'ltr' }> = [
      { vol: 'M06', id: 'M06.B04.C02.S01.A01', lang: 'ar', dir: 'rtl' },
      { vol: 'M06', id: 'M06.B04.C02.S01.A01', lang: 'en', dir: 'ltr' },
      { vol: 'M06', id: 'M06.B04.C02.S01.A01', lang: 'fr', dir: 'ltr' },
      { vol: 'M05', id: 'M05.B06.C01.S01.A05', lang: 'ar', dir: 'rtl' },
      { vol: 'M07', id: 'M07.B02.C01.S01.A09', lang: 'ar', dir: 'rtl' },
      { vol: 'M07', id: 'M07.B02.C01.S01.A11', lang: 'en', dir: 'ltr' },
      { vol: 'M07', id: 'M07.B03.C01.S01.A07', lang: 'ar', dir: 'rtl' },
      { vol: 'M07', id: 'M07.B03.C01.S01.A08', lang: 'en', dir: 'ltr' },
      { vol: 'M07', id: 'M07.B04.C01.S01.A02', lang: 'ar', dir: 'rtl' },
      { vol: 'M07', id: 'M07.B04.C01.S01.A07', lang: 'en', dir: 'ltr' },
      { vol: 'M07', id: 'M07.B05.C01.S01.A03', lang: 'ar', dir: 'rtl' },
      { vol: 'M07', id: 'M07.B05.C01.S01.A03', lang: 'en', dir: 'ltr' },
      { vol: 'M07', id: 'M07.B05.C01.S01.A05', lang: 'ar', dir: 'rtl' },
      { vol: 'M07', id: 'M07.B05.C01.S01.A07', lang: 'en', dir: 'ltr' },
      { vol: 'M07', id: 'M07.B05.C02.S01.A01', lang: 'ar', dir: 'rtl' },
      { vol: 'M07', id: 'M07.B05.C02.S01.A01', lang: 'en', dir: 'ltr' },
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

  it('renders 0 safety banners in BOTH readers for standard and elevated topics across M06 & M07', () => {
    const negCases: Array<{ vol: string; id: string; lang: 'ar' | 'en' }> = [
      { vol: 'M06', id: 'M06.B04.C01.S01.A05', lang: 'ar' }, // elevated
      { vol: 'M06', id: 'M06.B04.C01.S01.A01', lang: 'ar' }, // standard
      { vol: 'M07', id: 'M07.B01.C01.S01.A01', lang: 'ar' }, // M07.B01 standard
      { vol: 'M07', id: 'M07.B01.C01.S01.A05', lang: 'en' }, // M07.B01 elevated
      { vol: 'M07', id: 'M07.B02.C01.S01.A01', lang: 'ar' }, // M07.B02 standard
      { vol: 'M07', id: 'M07.B02.C01.S01.A08', lang: 'en' }, // M07.B02 elevated
      { vol: 'M07', id: 'M07.B03.C01.S01.A01', lang: 'ar' }, // M07.B03 standard
      { vol: 'M07', id: 'M07.B03.C01.S01.A03', lang: 'en' }, // M07.B03 elevated
      { vol: 'M07', id: 'M07.B04.C01.S01.A01', lang: 'ar' }, // M07.B04 standard
      { vol: 'M07', id: 'M07.B04.C01.S01.A04', lang: 'en' }, // M07.B04 elevated
      { vol: 'M07', id: 'M07.B05.C01.S01.A01', lang: 'ar' }, // M07.B05 elevated
      { vol: 'M07', id: 'M07.B05.C01.S01.A02', lang: 'en' }, // M07.B05 elevated
      { vol: 'M07', id: 'M07.B05.C01.S01.A04', lang: 'ar' }, // M07.B05 elevated
      { vol: 'M07', id: 'M07.B05.C01.S01.A06', lang: 'en' }, // M07.B05 elevated
      { vol: 'M08', id: 'M08.B01.C01.S01.A01', lang: 'ar' }, // M08.B01 standard
      { vol: 'M08', id: 'M08.B01.C01.S01.A05', lang: 'ar' }, // M08.B01 elevated
      { vol: 'M08', id: 'M08.B01.C01.S01.A08', lang: 'en' }, // M08.B01 elevated
      { vol: 'M08', id: 'M08.B01.C01.S01.A10', lang: 'en' }, // M08.B01 elevated
      { vol: 'M08', id: 'M08.B02.C01.S01.A02', lang: 'ar' }, // M08.B02 standard
      { vol: 'M08', id: 'M08.B02.C01.S01.A06', lang: 'en' }, // M08.B02 standard (OVL-01)
      { vol: 'M08', id: 'M08.B02.C01.S01.A08', lang: 'ar' }, // M08.B02 elevated
      { vol: 'M08', id: 'M08.B02.C01.S01.A12', lang: 'en' }, // M08.B02 elevated
      { vol: 'M08', id: 'M08.B02.C02.S01.A01', lang: 'ar' }, // M08.B02 standard (Chapter 2)
      { vol: 'M08', id: 'M08.B03.C01.S01.A01', lang: 'ar' }, // M08.B03 elevated
      { vol: 'M08', id: 'M08.B03.C01.S01.A03', lang: 'en' }, // M08.B03 standard
      { vol: 'M08', id: 'M08.B03.C01.S01.A09', lang: 'ar' }, // M08.B03 elevated
      { vol: 'M08', id: 'M08.B03.C02.S01.A01', lang: 'en' }, // M08.B03 standard (Chapter 2)
      { vol: 'M08', id: 'M08.B04.C01.S01.A01', lang: 'ar' }, // M08.B04 elevated (Bullying)
      { vol: 'M08', id: 'M08.B04.C01.S01.A03', lang: 'en' }, // M08.B04 standard (Rumors)
      { vol: 'M08', id: 'M08.B04.C01.S01.A04', lang: 'ar' }, // M08.B04 elevated (Violence)
      { vol: 'M08', id: 'M08.B04.C01.S01.A10', lang: 'en' }, // M08.B04 standard (Civic Responsibility)
      { vol: 'M08', id: 'M08.B05.C01.S01.A01', lang: 'ar' }, // M08.B05 standard (Solidarity)
      { vol: 'M08', id: 'M08.B05.C01.S01.A04', lang: 'en' }, // M08.B05 standard (Social Justice)
      { vol: 'M08', id: 'M08.B05.C01.S01.A07', lang: 'ar' }, // M08.B05 elevated (Peacemaking & Mediation)
      { vol: 'M08', id: 'M08.B05.C01.S01.A09', lang: 'en' }, // M08.B05 standard (Ethics & Flourishing)
    ];
    for (const c of negCases) {
      assert.equal(countBanners(renderArticle(c.id, c.lang)), 0, `ArticleReader must show 0 banners for ${c.id}`);
      assert.equal(countBanners(renderBook(c.vol, c.id, c.lang)), 0, `ZahedBookReader must show 0 banners for ${c.id}`);
    }
  });

  it('maintains clean 1 -> 0 -> 1 banner transition across M07.B05 article switches in BOTH readers', () => {
    const seq = [
      { vol: 'M07', id: 'M07.B05.C01.S01.A03', expected: 1 },
      { vol: 'M07', id: 'M07.B05.C01.S01.A04', expected: 0 },
      { vol: 'M07', id: 'M07.B05.C02.S01.A01', expected: 1 },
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

  it('renders extracted structured bullets as semantic <li> elements with zero raw • glyphs in BOTH readers (AR & EN)', () => {
    const bulletCases = [
      {
        id: 'M05.B06.C01.S01.A05',
        secKey: 'urgent_emergency_and_warning_signs',
        expectedCount: 5,
      },
      {
        id: 'M05.B06.C02.S01.A01',
        secKey: 'three_layers_of_stigma',
        expectedCount: 3,
      },
    ];
    for (const c of bulletCases) {
      const sec = SAMPLE_ARTICLES[c.id].sections.find((s) => s.key === c.secKey)!;
      for (const lang of ['ar', 'en'] as const) {
        const bullets = lang === 'ar' ? sec.bulletsAr || [] : sec.bulletsEn || [];
        assert.equal(bullets.length, c.expectedCount);
        for (const [readerName, html] of [
          ['ArticleReader', renderArticle(c.id, lang)],
          ['ZahedBookReader', renderBook('M05', c.id, lang)],
        ] as const) {
          const decoded = decodeEntities(html);
          assert.ok(!decoded.includes('•'), `${readerName} must NOT contain raw • glyph for ${c.id} (${lang})`);
          for (const b of bullets) {
            const escaped = b.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            assert.ok(
              new RegExp(`<li[^>]*>${escaped}</li>`).test(decoded),
              `${readerName} missing <li> bullet in ${c.id} (${lang}): ${b.slice(0, 40)}`
            );
          }
        }
      }
    }
  });
});

# ZAHED — Testing Guide (`ZAHED_PHASE30_TESTING_GUIDE.md`)

## 1. How to Run
Run the permanent verification suite from the project root:
```bash
npm run test:verify
```
This executes `tsx --test scripts/verify-encyclopedia.ts` using Node 22's built-in `node:test` runner (zero extra dependencies). Any failure exits with a non-zero exit code.

## 2. Files Involved
- `scripts/verify-encyclopedia.ts` — permanent automated test suite (7 suites, 27 tests).
- `scripts/locked-baseline-v29.json` — canonical structured SHA-256 content fingerprints generated directly from `.backups/phase30-v29.0.0-baseline.tar.gz::zahed-human-psychology-taxonomy-v29.json#authoredArticles` for the `45` locked articles (`M06.B01–B04`, `M04.B03`, and draft `M08.B02.C01.S01.A01`).
- `src/utils/safetyPolicy.ts` — centralized clinical safety banner predicate used by both UI and tests.
- Production modules imported directly: `src/data/volumes.ts`, `src/data/articles.ts`, `src/data/references.ts`, `src/data/scholars.ts`, `src/data/internalPublicationLog.ts`, `src/data/editorialGovernance.ts`, `src/data/i18n.ts`, `src/utils/globalSearch.ts`.

## 3. What Each Suite Checks & Meaning of Failures
- **Suite A (Structure & IDs):** Detects duplicate IDs, broken hierarchy metadata, mismatch between `ENCYCLOPEDIA_STATS` / `INTERNAL_PUBLICATION_AUDIT_LOG` / `SAMPLE_ARTICLES`, or silent changes to article/word totals.
- **Suite B (References & Citations):** Detects broken `citationIds`, `refIds`, `referenceIds`, or `linkedWorkIds`; enforces the `3` repaired links in `M01.B04.C01.S01.A08`; flags any new uncited legacy reference beyond the `10` documented open items; blocks undocumented inflation of `verified` reference counts.
- **Suite C (Cross-Links):** Fails on broken targets, self-links, duplicates, or drift from `ENCYCLOPEDIA_STATS.crossLinks`.
- **Suite D (Languages):** Checks script purity in `M06`, absence of raw HTML tags across all authored articles, absence of leaked raw technical IDs in `M06`, honest `0` article counts for the 7 UI-only languages, and presence of calm clinical safety text.
- **Suite E (Search):** Protects top search relevance for `ACT`, `CBT`, `Tawakkul`, `tibb`, and 6 Arabic terms spanning multiple volumes.
- **Suite F (Locked Content Fingerprints):** Fails immediately if ANY title, summary, section heading/body/bullets, FAQ, misconception, citation list, or status changes in any of the `45` protected articles. Non-content UI or build refactors do **not** trip this lock.
- **Suite G (Governance & Safety Policy):** Fails if any article lacks a valid governance entry, if honesty flags flip unexpectedly, if a planned article is marked published, or if the clinical safety banner leaks onto `standard`, `elevated`, or `planned` topics.

## 4. What These Tests Cannot Prove
- They **do NOT** prove religious/Sharia accuracy, hadith grading, clinical/medical validity, psychological efficacy, or literary quality.
- They **do NOT** replace human specialist review or institutional endorsement.
- They **do NOT** verify rendered pixel layout across physical mobile browsers.
- They **do NOT** prove bibliographic page numbers match physical print editions.

## 5. Updating the Baseline Deliberately
When an authorized future phase intentionally edits a locked baseline or authors new articles (e.g., opening `M07`), update `scripts/locked-baseline-v29.json` (or create a versioned `v31` baseline file) **only after** documenting the intentional change in `CHANGELOG.md` and running a full backup first.

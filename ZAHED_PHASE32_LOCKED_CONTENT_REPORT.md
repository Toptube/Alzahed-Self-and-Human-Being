# ZAHED Phase 32 — Locked Content Protection Report

**Mechanism:** Canonical structured SHA-256 content snapshots (`scripts/content-hash.ts`: `canonicalizeArticle`, `sha256Json`, `verifyLockedEntries`). Excludes volatile/technical metadata (e.g., `updatedAt`, `relatedIds`, `internalPublishedAt`, `editorialNoteAr`) while protecting titles, summaries, status, publicationStatus, sections (headings, body, bullets, citations), FAQs, misconceptions, and `refIds`.

## Locked Baseline Chain

| Baseline File | Entries | Parent Baseline | Locked Scopes | File SHA-256 | Status |
| --- | ---: | --- | --- | --- | --- |
| `scripts/locked-baseline-v29.json` | 45 | — | `M06.B01`–`B04`, `M04.B03`, `M08.B02.C01.S01.A01` | `4b16ef56eb7f0e0f5252c7a5230d45ec49ea0a32613c84939507ea702fe6f7d5` | Untouched |
| `scripts/locked-baseline-v31.json` | 52 | `v29` | `v29` + `M07.B01` (`7`) | `7eeb7ad2ccd69721ca71eec78d3f38a0df4da45e1d836e5086388320f1f46483` | Untouched (sealed before `M07.B02`) |
| `scripts/locked-baseline-v32.json` | 64 | `v31` | `v31` + `M07.B02` (`12`) | `e5885377c91e765c396e4b13babecbdda06d00be22f8ce3afaa8fda20a924e78` | Newly sealed after tests passed |

## Automated Tamper & Non-False-Positive Tests (Suite F)
1. `v29` (`45/45`): **0 missing, 0 meta mismatches, 0 hash mismatches**.
2. `v31` (`52/52`): **0 missing, 0 meta mismatches, 0 hash mismatches**; all `45` shared entries match `v29` hashes identically.
3. **Tamper test:** Single-word append inside `M07.B01.C01.S01.A01` section body is deterministically detected (`hashMismatches: ['M07.B01.C01.S01.A01']`).
4. **Non-false-positive test:** Changing `updatedAt`, `relatedIds`, `internalPublishedAt`, and `editorialNoteAr` on `M07.B01.C01.S01.A01` produces **zero** mismatches and preserves the exact `v31` SHA-256 hash.
5. `v32` (`64/64`): **0 missing, 0 meta mismatches, 0 hash mismatches**; all `52` shared entries match `v31` hashes identically.

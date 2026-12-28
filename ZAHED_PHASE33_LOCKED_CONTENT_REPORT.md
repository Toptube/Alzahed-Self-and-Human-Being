# ZAHED Phase 33 — Locked Content Protection Report

**Canonical Hasher:** `scripts/content-hash.ts` (`canonicalizeArticle`, `sha256Json`, `verifyLockedEntries`).
Computes structured SHA-256 fingerprints over canonical content (titles, summaries, status, publicationStatus, sections, FAQs, misconceptions, `refIds`), excluding unrelated technical metadata (`updatedAt`, `relatedIds`, `internalPublishedAt`, `editorialNoteAr`). **Zero automatic baseline regeneration on failure.**

## Preserved Locked Baseline Chain (`73/73` Protected)

| Baseline File | Entries | Parent | Locked Scopes | File SHA-256 | Integrity |
| --- | ---: | --- | --- | --- | --- |
| `scripts/locked-baseline-v29.json` | 45 | — | `M06.B01`–`B04`, `M04.B03`, `M08.B02.C01.S01.A01` | `4b16ef56eb7f0e0f5252c7a5230d45ec49ea0a32613c84939507ea702fe6f7d5` | Untouched (`45/45` PASS) |
| `scripts/locked-baseline-v31.json` | 52 | `v29` | `v29` + `M07.B01` (`7`) | `7eeb7ad2ccd69721ca71eec78d3f38a0df4da45e1d836e5086388320f1f46483` | Untouched (`52/52` PASS) |
| `scripts/locked-baseline-v32.json` | 64 | `v31` | `v31` + `M07.B02` (`12`) | `e5885377c91e765c396e4b13babecbdda06d00be22f8ce3afaa8fda20a924e78` | Untouched (`64/64` PASS) |
| `scripts/locked-baseline-v33.json` | 73 | `v32` | `v32` + `M07.B03` (`9`) | `c07759a8a17623e480405a4a0e4e2bcfb7fe3432507dc73858d308a914020a00` | Newly sealed (`73/73` PASS) |

## Verification Guarantees (Suite F)
- Pre-edit check confirmed **`64/64`** untouched (`v29`, `v31`, `v32` identical hashes).
- Tamper test: appending a single Arabic word inside `M07.B01.C01.S01.A01` body is caught deterministically (`hashMismatches: ['M07.B01.C01.S01.A01']`).
- Non-false-positive test: mutating `updatedAt`, `relatedIds`, `internalPublishedAt`, and `editorialNoteAr` produces zero mismatches and preserves the exact `v31` SHA-256 hash.
- Post-edit seal: `scripts/locked-baseline-v33.json` preserves all `64` prior `v32` hashes verbatim and appends the `9` new `M07.B03` entries (**`73/73` PASS**).

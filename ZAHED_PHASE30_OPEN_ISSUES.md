# ZAHED — Phase 30 Open Issues & Gate Assessment (`v30.0.0`)

## 1. Open Issues Remaining Honestly
| ID | Issue | Severity | Current Count / Scope | Target Window |
|---|---|---|---|---|
| OI-01 | Human specialist reviews not started (Sharia, clinical, psychology, linguistics, owner) | Governance (Critical before public launch) | `0 / 276` reviewed, `0` endorsements, `ownerFinalDecision: not_started` | Post-`M10` formal review |
| OI-02 | Partially verified references (edition/page/ISBN/DOI/hadith print checks) | Source Integrity (Medium–High) | `36 / 60` (`P1: 7`, `P2: 19`, `P3: 9`, `P4: 1`) | Incremental + Post-`M10` |
| OI-03 | Remaining open legacy `extraCited` items (down from `13` → `10`) | Technical/Editorial (Low–Medium) | `10` across `7` articles (`1` FAQ citation, `2` `REF-I-001`, `7` uncited heritage) | Phase 31 or editorial review |
| OI-04 | Book Mode safety banner parity (`ZahedBookReader.tsx`) | Safety UI (Medium) | `ArticleReader.tsx` has banner; `ZahedBookReader.tsx` does not yet | Phase 31 |
| OI-05 | Visual browser screenshot testing unavailable | QA Tooling (Low) | SSR + unit tests verified; no Playwright/Cypress installed | Optional future CI |
| OI-06 | `M07–M10` not started (`190` planned + `1` draft `M08.B02.C01.S01.A01`) | Scope Backlog | `191` entries | Phase 31+ (upon owner approval) |
| OI-07 | 7 UI-only languages have `0` article translations | Localization Disclosure | `fr, tr, de, nl, id, it, es` inherit EN safety notice honestly | Future translation phase |

## 2. Explicit Gate Assessment: Is the Project Ready to Open Volume VII (`M07`)?
**Technical & Safety Readiness:** **YES, conditionally ready** — Volume VI is cleanly closed (`34/34`), the clinical safety banner is live on all `31` readable `high_sensitivity` entries in `ArticleReader.tsx`, `27/27` permanent automated tests pass with `45/45` SHA-256 locked content fingerprints, `0` broken cross-links (`196`), `0` broken citations, and `3` genuine legacy citation links are repaired without altering prose.

**Important Caveats Before Opening `M07`:**
1. Mirror the calm clinical safety banner inside **`ZahedBookReader.tsx`** so Book Mode readers have the same safeguard as single-article readers.
2. **Do not** promote `partially_verified` references without physical/catalog evidence, and keep `M08.B02.C01.S01.A01` honestly as `draft` until `M08.B02` enters authoring.
3. Note that **`M07` (`الأسرة والتربية والزواج`)** contains `M07.B05.C01.S01.A03` (*العنف الأسري* — already flagged `high_sensitivity`!). Once authored in a future phase, the central `shouldShowClinicalSafetyBanner` predicate will automatically display the safety notice without any UI edits!
4. Full human Sharia, clinical, psychological, and linguistic reviews remain scheduled **after** `M10` completion and **before** any public launch.

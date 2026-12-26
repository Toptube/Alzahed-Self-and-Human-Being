# ZAHED — Phase 27 Master Report (`v27.0.0`)

- **Project:** موسوعة النفس والإنسان في الإسلام — الزاهد (*ZAHED Human & Psychology Encyclopedia in Islam*)
- **Baseline:** `26.0.0` (backup saved at `.backups/phase27-v26.0.0-baseline.tar.gz`, `24 MB`)
- **Released Version:** `27.0.0` (internal editorial publication only)
- **Scope Executed:** **Volume VI, Book 2 ONLY (`M06.B02` — المدارس العلاجية / Therapeutic Schools, `7/7` entries)**
- **Strict Exclusions Preserved:** Zero authoring on `M06.B03` (`9`), `M06.B04` (`9`), or `M07–M10`. Zero modifications to prior authored entries (`M01–M05` = `242`, `M06.B01` = `9`, `M04.B03` locked at `3,248 AR / 2,938 EN`, `M08.B02.C01.S01.A01` draft at `604 AR / 593 EN`). Zero contact with external institutions; zero public launch; zero unreviewed translation of the 7 UI-only languages (`fr, tr, de, nl, id, it, es`).

## Summary Metrics (Extracted Directly from Live Runtime)

| Metric | `v26.0.0` | `v27.0.0` | Delta |
|---|---:|---:|---:|
| Volumes / Parts / Books | 10 / 20 / 51 | 10 / 20 / 51 | 0 |
| Chapters / Sections | 72 / 72 | 72 / 72 | 0 |
| Total Entries | 467 | 467 | 0 |
| Internally Published (`published`) | 251 | **258** | **+7** |
| Drafts (`draft`) | 1 | 1 | 0 |
| Planned Blueprints (`planned`) | 215 | **208** | **-7** |
| Authored Sample Entries (`sampleDrafts`) | 252 | **259** | **+7** |
| Total Words (AR / EN) | 91,602 / 79,023 | **95,792 / 82,836** | **+4,190 / +3,813** |
| Volume VI (`M06`) Progress | 9/34 (`B01`) | **16/34** (`B01` + `B02`) | **+7** |
| References (`REFERENCES_DB`) | 44 (43 ext + 1 int) | **55** (54 ext + 1 int) | **+11** |
| Reference Verification (`verified` / `partially_verified`) | 12 / 32 | **19 / 36** | **+7 / +4** |
| Cross-Links (`0` broken) | 146 | **160** | **+14** |
| Internal Publication Audit Log | 251 | **258** | **+7** |
| High Sensitivity / Elevated / Standard | 27 / 44 / 396 | **27 / 47 / 393** | **0 / +3 / -3** |
| Human Specialist Reviews Completed | 0 | **0** | 0 |
| Institutional Endorsements | 0 | **0** | 0 |
| Owner Final Decisions Passed | 0 | **0** | 0 |
| Export Artifact Size | 11,766,255 bytes | **11,955,312 bytes** | **+189,057 bytes** |

## Key Phase 27 Deliverables

1. **Content:** `src/data/authoredM06B02.ts` (`7/7` bilingual articles, `28` sections, `14` FAQs, `14` misconceptions).
2. **References:** Added `7` verified peer-reviewed clinical/evidence-review records (`REF-P-018`–`REF-P-024`) and `4` standalone classical Hadith catalog records (`REF-S-004`–`REF-S-007`, honestly marked `partially_verified` for print pagination), resolving the catalog gap from Phases 25 & 26.
3. **Search Discovery Fix:** Added scoped, non-conflating transliteration synonyms (`tawakkul`, `ruqyah`, `muhasabah`, `tibb`) in `src/utils/globalSearch.ts`, enabling `Tawakkul` queries to return `M06.B01.C01.S01.A02` without altering `M06.B01` prose.
4. **Governance & Wiring:** Updated `articles.ts`, `internalPublicationLog.ts`, `volumes.ts`, `editorialGovernance.ts`, `phase9EditorialAudit.ts`, `taxonomyExpansion.ts`, and `MethodologyView.tsx`.
5. **Documentation:** `ZAHED_M06_B02_AUTHORING_MAP.md`, `ZAHED_M06_B02_SOURCE_MAP.md`, `ZAHED_PHASE27_MASTER_REPORT.md`, `ZAHED_PHASE27_CONTENT_REPORT.md`, `ZAHED_PHASE27_REFERENCE_REPORT.md`, `ZAHED_PHASE27_QUALITY_AUDIT.md`, `ZAHED_PHASE27_OPEN_ISSUES.md`, plus updated `README.md`, `CHANGELOG.md`, and `CONTENT_SCHEMA.md`.
6. **Export:** `zahed-human-psychology-taxonomy-v27.json` (`11,955,312` bytes) with all `18` prior exports (`v8`, `v10`–`v26`) preserved intact.

## Next Step Recommendation

Proceed to **Phase 28 (`v28.0.0`): `M06.B03` — مسارات التعامل مع المشكلات النفسية (Practical Coping Pathways, `9` planned topics)** while continuing to keep `M06.B04` (`9`) deferred and maintaining human-review honesty gates.

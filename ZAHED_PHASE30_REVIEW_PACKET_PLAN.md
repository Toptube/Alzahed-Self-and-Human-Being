# ZAHED — Internal Review Packet Architecture Plan (NOT FOR EXTERNAL DISPATCH)

> **Status:** **INTERNAL DESIGN CONCEPT ONLY — NOT READY FOR SUBMISSION, NOT SENT TO ANY INSTITUTION OR SPECIALIST.**  
> Project sequencing remains fixed: **formal review by Al-Azhar scholars, psychiatrists, psychologists, and linguists begins ONLY after all 10 volumes (`467/467`) are authored and an operational review build is complete.**

## 1. Purpose
Define a structured, machine-exportable blueprint for the future human review packet so the project can generate clean reviewer bundles without claiming premature readiness.

## 2. Proposed Packet Structure (Future Phase, Post-`M10`)
1. **Executive Charter & Honesty Cover Sheet**
   - Version, export SHA-256, exact counts (`published_internal` vs `draft` vs `planned`), zero-endorsement disclosure, explicit list of AI-assisted authoring steps.
2. **Domain-Scoped Article Bundles**
   - **Sharia & Hadith Packet:** Aqeedah, fiqh of healing (`M06.B01`), ruqyah limits, spiritual-ethical claims, hadith citations (`REF-S-001`–`REF-S-007`).
   - **Psychiatry & Clinical Safety Packet:** All `32` `high_sensitivity` entries (currently `31` readable + `1` planned `M07.B05.C01.S01.A03`), `M05` disorders, medication/follow-up (`M06.B04.A06`), urgent referral matrix (`M06.B04.C02.S01.A01`), anti-exploitation red lines (`M06.B04.A08`).
   - **Psychotherapy & Methodology Packet:** `M06.B02` clinical schools, `M06.B03` coping pathways, `elevated` entries (`53`).
   - **Arabic & English Linguistic Packet:** Script purity, terminology glossary alignment, natural tone, readability.
3. **Reference Verification Ledger**
   - All `36` `partially_verified` references prioritized `P1 → P2 → P3 → P4`, plus the `10` remaining open legacy `extraCited` items.
4. **Structured Reviewer Questionnaire (Per Article)**
   - Claim accuracy, missing caveats, clinical/religious harm check, source-to-claim fidelity, suggested revision text, reviewer decision (`pass / revise / block / abstain`).
5. **Revision & Audit Trail**
   - Exported `INTERNAL_PUBLICATION_AUDIT_LOG`, `ARTICLE_GOVERNANCE_REGISTRY`, and automated `scripts/verify-encyclopedia.ts` report.

## 3. Current Gaps Preventing Submission Today
- `190` planned articles in `M07–M10` are not yet authored; `1` article (`M08.B02.C01.S01.A01`) remains `draft`.
- `36/60` references remain `partially_verified` (print pages / single canonical editions / ISBNs missing).
- `10` legacy `extraCited` items remain open for editorial decision.
- `ZahedBookReader.tsx` does not yet mirror the `ArticleReader.tsx` clinical safety banner.
- No formal reviewer identity/signature workflow or external submission portal exists inside the local SPA.
- No Al-Azhar, medical, or psychological specialist has reviewed any entry (`0/276`).

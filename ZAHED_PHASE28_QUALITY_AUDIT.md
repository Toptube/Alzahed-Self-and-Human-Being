# ZAHED — Phase 28 Quality Audit (`v28.0.0`)

## Automated Structural, Purity & Safety Audit Results
All checks ran against the live TypeScript graph prior to build (`npx tsx`, script removed after exit `0`):

- **Duplicate IDs (11 registries):** `volumes: 0`, `parts: 0`, `books: 0`, `chapters: 0`, `sections: 0`, `articles: 0`, `references: 0`, `scholars: 0`, `scholarWorks: 0`, `internalBooks (by workId): 0`, `auditLog: 0` → **Total: `0`**.
- **Link & Reference Integrity:** `brokenLinks: 0`, `brokenRefs: 0`, `brokenCitations: 0`, `brokenWorks: 0`, `b03ExtraRef: 0`, `b03RefT006: 0`, `b03DupCrossLinks: 0`.
- **Prose Purity (`M06.B03`):**
  - Latin letters in Arabic body/headings/bullets/FAQs/misconceptions: **`0`**
  - Arabic letters in English body/headings/bullets/FAQs/misconceptions: **`0`**
  - Raw internal IDs (`M06.*`, `REF-*`, `WRK-*`, `SCH-*`, `OVL-*`): **`0`**
  - Raw epistemic tags (`(P)`, `(Q)`, etc.) in prose: **`0`**
  - Duplicate 10-word sentences within `M06.B03`: **`0`**
  - Duplicate 10-word sentences vs. all `259` prior authored/draft articles: **`0`**
- **Clinical Safety Guardrails (`M06.B03`):**
  - Medication dosages / start / stop / adjust instructions: **`0`**
  - Graphic self-harm methods or unsafe DIY severe exposure / forced trauma recounting / unsupervised detox instructions: **`0`**
  - Explicit urgent warning signs / referral thresholds & anti-stigma dignity preserved across all `9` articles.
- **Governance Honesty (`v28.0.0`):**
  - `high_sensitivity`: **`29`** (`28` int. pub + `1` planned `M07.B05.C01.S01.A03`)
  - `elevated`: **`51`**
  - `standard`: **`387`**
  - `humanSpecialistReviewsCompleted`: **`0`**
  - `ownerFinalDecisionsPassed`: **`0`**
  - `institutionalEndorsements`: **`0`**
  - `falseTranslations` (7 UI-only languages): **`0`**
- **Global Search Precision (`searchGlobalContent`):**
  - `ACT` → `5` top results (total `20`), **#1 `art:M06.B02.C01.S01.A05` (`score: 17`)** ✅
  - `CBT` → **#1 `art:M06.B02.C01.S01.A01` (`score: 17`)** ✅
  - `Tawakkul` → **#1 `art:M02.B04.C01.S01.A09` (`score: 17`)**, #2 `art:M06.B01.C01.S01.A02` (`17`) ✅
  - `tibb` → **#1 `art:M06.B01.C01.S01.A03` (`score: 17`)**, #2 `wrk:WRK-006` (`15`) ✅
  - `التعامل مع الصدمات` → **#1 `art:M06.B03.C01.S01.A06` (`score: 41`)** ✅
  - `التعافي من الإدمان` → **#1 `art:M06.B03.C01.S01.A08` (`score: 41`)** ✅
  - `الوقاية من الانتكاس` → **#1 `art:M06.B03.C01.S01.A09` (`score: 41`)** ✅
  - `التعامل مع الوسواس` → **#1 `art:M05.B03.C02.S01.A01` (`41`)**, #2 `art:M06.B03.C01.S01.A04` (`41`) ✅

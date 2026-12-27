# ZAHED — Phase 30 Clinical Safety UI Report (`v30.0.0`)

## 1. Architecture & Central Gating
- **Central Predicate:** `src/utils/safetyPolicy.ts` — `shouldShowClinicalSafetyBanner(articleId, hasReadableContent)`
- **Single Source of Truth:** `ARTICLE_GOVERNANCE_BY_ID[articleId]?.sensitivityLevel === 'high_sensitivity'` from `src/data/volumes.ts` (`buildArticleGovernanceRegistry`). Zero hardcoded article IDs exist inside UI components.
- **UI Location:** `src/components/ArticleReader.tsx` — rendered once calmly between `<header>` and `<article>` using `<aside role="note" data-clinical-safety-banner="high_sensitivity" dir={dir}>`.
- **Visual Design:** Calm ZAHED palette (`bg-olive-tint border border-forest/20 border-s-4 border-s-forest text-start`) with `ShieldAlert` (`text-forest`). Automatically supports Day and Night themes via CSS custom properties, avoids harsh alarm colors, contains zero unverified phone numbers, and zero untested external links.

## 2. Exact Display Matrix (All `467` Entries)
| Category | Total Entries | Safety Banner Shown |
|---|---:|---|
| `high_sensitivity` + readable authored article | **`31`** | **YES (exact count `1` per article)** |
| `high_sensitivity` + planned topic (`M07.B05.C01.S01.A03` — العنف الأسري) | `1` | **NO** (`hasReadableContent === false`) |
| `elevated` | `53` | **NO** |
| `standard` | `382` | **NO** |
| General pages / lists / search modals | — | **NO** |

## 3. Localization Honesty (`src/data/i18n.ts`)
- **Arabic (`ar`, `dir="rtl"`):** Native calm clinical safety title and body added to `AR.misc`.
- **English (`en`, `dir="ltr"`):** Native calm clinical safety title and body added to `EN.misc`.
- **7 UI-only languages (`fr, tr, de, nl, id, it, es`):** Transparently inherit `EN.misc.clinicalSafetyTitle` / `EN.misc.clinicalSafetyBody` via the existing `makeLatinOverride(EN, ...)` architecture. No unreviewed machine translations were fabricated.

## 4. Verification Results
Verified via automated suite `scripts/verify-encyclopedia.ts` (all 467 entries) AND React `renderToStaticMarkup` SSR render checks (`9/9` cases passed):
- `M06.B04.C02.S01.A01` (`ar`, `rtl`): `bannerCount=1`, `role="note"`, `dir="rtl"`, `border-s-4`, Arabic title & body present.
- `M06.B04.C02.S01.A01` (`en`, `ltr`): `bannerCount=1`, `role="note"`, `dir="ltr"`, `border-s-4`, English title & body present.
- `M06.B04.C02.S01.A01` (`fr`, `ltr`): `bannerCount=1`, inherits English reference notice transparently.
- `M05.B06.C01.S01.A05` (`ar`, `rtl`): `bannerCount=1`.
- `M06.B04.C01.S01.A05` (`elevated`, `ar`): `bannerCount=0` (transition off).
- `M06.B04.C01.S01.A01` (`standard`, `ar` & `en`): `bannerCount=0`.
- `M06.B04.C01.S01.A06` (`high_sensitivity`, `ar`): `bannerCount=1` (transition back on).
- `M07.B05.C01.S01.A03` (`planned`, `high_sensitivity`, `ar`): `bannerCount=0`.

### Honest Verification Limitation & Follow-Up
- Responsive spacing (`p-4 sm:p-5`, `min-w-0`, `flex items-start gap-3`) and logical RTL/LTR classes were verified in markup, and `vite build` succeeded; no headless browser screenshot tool (`playwright`/`cypress`) is installed in this environment, so visual pixel screenshots were not captured.
- **Note on `ZahedBookReader.tsx`:** Book Mode also displays full article prose (`activeArticle` / `activeFull`); extending the same `<aside>` banner via `shouldShowClinicalSafetyBanner` inside `ZahedBookReader.tsx` is logged as a clean Phase 31 enhancement.

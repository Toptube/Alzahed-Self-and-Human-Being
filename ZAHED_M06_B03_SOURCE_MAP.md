# ZAHED — `M06.B03` Source Map & Phase 28 Verification Ledger

- **Baseline References (`v27.0.0`):** `55` (`54` external + `1` internal `REF-I-001`; `19 verified`, `36 partially_verified`)
- **Added in Phase 28 (`v28.0.0`):** `3` verified clinical reference books (`REF-P-025`, `REF-P-026`, `REF-P-027`)
- **Updated Total (`v28.0.0`):** `58` (`57` external + `1` internal `REF-I-001`; `22 verified`, `36 partially_verified`)
- **Prohibited Record:** `REF-T-006` (umbrella record) — **0 citations in `M06.B03`**.

## 1. New Phase 28 Records Added to `REFERENCES_DB` (`3` — `verified`)

| ID | Author(s) / Editor(s) | Title & Edition | Publisher | Year | Identifier (ISBN) | Status |
|---|---|---|---|---|---|---|
| `REF-P-025` | Marlatt, G. A., & Donovan, D. M. (Eds.) | *Relapse Prevention: Maintenance Strategies in the Treatment of Addictive Behaviors* (2nd ed.) | The Guilford Press | 2005 (PB 2007) | ISBN-10 `1-59385-176-6` / ISBN-13 `978-1593856410` (PB 2007) | `verified` |
| `REF-P-026` | Herman, J. L. | *Trauma and Recovery: The Aftermath of Violence—From Domestic Abuse to Political Terror* | Basic Books | 1992 (PB 2015) | ISBN `978-0-465-00405-8` (1992) / `978-0-465-06171-6` (2015 PB) | `verified` |
| `REF-P-027` | Worden, J. W. | *Grief Counseling and Grief Therapy: A Handbook for the Mental Health Practitioner* (5th ed.) | Springer Publishing Company | 2018 | ISBN `978-0826134745` (Print) / `978-0826134752` (eBook) | `verified` |

*Honest note:* Only verified title/author/publisher/year/ISBN metadata are recorded; no internal book page numbers or unverified statistics are cited anywhere in `M06.B03`.

## 2. Article-by-Article Citation Mapping (`M06.B03`)

Every `refId` listed below is **explicitly cited** inside at least one section's `citationIds` (zero uncited extra refs; zero `REF-T-006`).

| Article ID | Title (AR / EN) | `refIds` (100% cited in sections) | Verification Mix | Open Specialized Review Claims |
|---|---|---|---|---|
| `M06.B03.C01.S01.A01` | التعامل مع القلق / Navigating Anxiety | `REF-P-001`, `REF-P-002`, `REF-P-024`, `REF-T-002`, `REF-Q-001` | `4 verified`, `1 partially_verified` | Pacing & referral thresholds; al-Balkhi pagination. |
| `M06.B03.C01.S01.A02` | التعامل مع الحزن / Navigating Sadness | `REF-Q-001`, `REF-P-001`, `REF-P-002`, `REF-P-019`, `REF-P-024` | `5 verified` | Clinical boundary between sadness, grief & depression. |
| `M06.B03.C01.S01.A03` | التعامل مع الغضب / Managing Anger | `REF-S-004`, `REF-S-001`, `REF-S-002`, `REF-P-024`, `REF-P-021` | `2 verified`, `3 partially_verified` | Hadith grading & print check for *Sunan Abi Dawud* anger narrations; violence-free safety limits. |
| `M06.B03.C01.S01.A04` | التعامل مع الوسواس / Navigating OCD & Intrusions | `REF-P-001`, `REF-P-002`, `REF-P-023`, `REF-P-024`, `REF-T-002` | `4 verified`, `1 partially_verified` | Religious scrupulosity ERP boundaries; Sharia ease rules for worship repetition; al-Balkhi pagination. |
| `M06.B03.C01.S01.A05` | التعامل مع الخوف / Working Through Fear | `REF-P-023`, `REF-P-001`, `REF-P-002`, `REF-P-017` | `3 verified`, `1 partially_verified` | Exposure pacing safety vs. realistic hazard; Bandura pagination. |
| `M06.B03.C01.S01.A06` | التعامل مع الصدمات / Trauma Recovery | `REF-P-026`, `REF-P-001`, `REF-P-002`, `REF-P-019`, `REF-E-002`, `REF-I-001` | `5 verified`, `1 internal` | High-sensitivity phased trauma safety, crisis referral & domestic-safety safeguarding. |
| `M06.B03.C01.S01.A07` | التعامل مع الفقد / Healing After Loss | `REF-P-027`, `REF-Q-001`, `REF-S-001`, `REF-P-001`, `REF-P-002` | `4 verified`, `1 partially_verified` | Prolonged grief criteria & cultural mourning norms; Sahih al-Bukhari copy check. |
| `M06.B03.C01.S01.A08` | التعافي من الإدمان / Addiction Recovery | `REF-P-025`, `REF-P-001`, `REF-P-002`, `REF-P-021`, `REF-E-002`, `REF-I-001` | `5 verified`, `1 internal` | High-sensitivity medical detox/withdrawal hazards, addiction-medicine review & anti-stigma ethics. |
| `M06.B03.C01.S01.A09` | الوقاية من الانتكاس / Relapse Prevention | `REF-P-025`, `REF-P-024`, `REF-P-021`, `REF-P-018`, `REF-I-001` | `4 verified`, `1 internal` | Lapse vs. relapse framing across substance and non-substance disorders; ongoing monitoring. |

## 3. Status of Phase 27 Open Items Checked in Phase 28

| Phase 27 Item | Phase 28 Status | Details |
|---|---|---|
| Short-acronym `ACT` substring matching in `src/utils/globalSearch.ts` | **Fixed safely in Phase 28** | Scoped word-boundary matching applied for short (`<= 3`-char) ASCII tokens (`act`, `cbt`, `ocd`), and tightened `tibb` synonym from bare `'طب'` to `'طب نفسي'`/`'الطب النفسي'`/`'تداوي'`. |
| Synonym safety in `src/utils/globalSearch.ts` | **Verified** | Preserves `Tawakkul`, `CBT`, `العلاج المعرفي السلوكي`, `العلاج الأسري`, `العلاج الداعم`, `Evidence Review` while fixing `ACT` ranking. |
| Four standalone Hadith collections (`REF-S-004..007`) status | **Still `partially_verified`** | Honestly retained pending physical-copy page checks & human Hadith specialist review. |
| `REF-S-004` (*Sunan Abi Dawud*) used in `M06.B03.A03` | **Explicitly flagged** | Anger-posture/wudu narrations noted as classical traditions with grading/page review left open in `openVerificationItems` — never overstated as Sahihayn! |

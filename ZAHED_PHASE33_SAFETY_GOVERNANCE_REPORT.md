# ZAHED Phase 33 — Safety & Governance Report (`v33.0.0`)

## 1. Governance Distribution (`467` Total Articles)

| Sensitivity Level | `v32.0.0` | `v33.0.0` | Delta | `shouldShowClinicalSafetyBanner` |
| --- | ---: | ---: | ---: | --- |
| `high_sensitivity` | 34 | 36 | +2 | **35** readable (`1` planned `M07.B05.C01.S01.A03` → `false`) |
| `elevated` | 59 | 60 | +1 | `0` (`false`) |
| `standard` | 374 | 371 | -3 | `0` (`false`) |
| **Total** | **467** | **467** | **0** | **35 `true` / 432 `false`** |

## 2. `M07.B03` Content-Based Sensitivity Classification
- **`high_sensitivity` (`2` — banner shown once in both readers; mandatory expert reviews include `medical`, `psychology`, `sharia`, `editorial`, `source`, `linguistic`, `owner`):**
  - `M07.B03.C01.S01.A07` — التعامل مع الخلافات / Managing Family Disagreements (adult conflict impact on children, abuse vs ordinary disagreement, unsafe mediation exclusion, child protection)
  - `M07.B03.C01.S01.A08` — الوالدان المسنان / Aging Parents (dementia/medical decline, severe caregiver burden, elder neglect/exploitation safeguarding, licensed geriatric support)
- **`elevated` (`1` — banner hidden):**
  - `M07.B03.C01.S01.A03` — حقوق الوالدين / Rights of Parents (obedience boundaries, rejecting coercion & harm)
- **`standard` (`6` — banner hidden):** `A01`, `A02`, `A04`, `A05`, `A06`, `A09`.

## 3. Non-Negotiable Safeguards Verified
- Filial kindness (`birr`) never justifies humiliation, abuse, coercion, or destroying dignity.
- Parental rights never erase children's dignity, rights, or lawful adult agency.
- Ordinary family conflict is separated sharply from chronic abuse/violence; mediation/reconciliation is never treated as a precondition for safety.
- Mother-blaming and father-reductionism are explicitly rejected.
- Zero fabricated hotlines, emergency numbers, or external URLs.
- All `467` records maintain `humanSpecialistReviewCompleted: false` (`0/304` published), `institutionalEndorsement: 'none'`, `ownerFinalDecision: 'not_started'`.

## 4. Dual-Reader SSR Parity Results (Suite H)
- Tested both `ArticleReader` and `ZahedBookReader` (`renderInline: true`) via `renderToStaticMarkup`:
  - `M07.B03.A07` & `M07.B03.A08` (AR RTL & EN LTR): **1** banner each in **both** readers with exact `dir`, `role="note"`, title, and body.
  - `M07.B03.A03` (`elevated`), `M07.B03.A01` (`standard`), and planned `M07.B05.A03`: **0** banners in **both** readers.
  - Transition across `M07.B03` (`A07 → A03 → A08`): **`[1, 0, 1]`** in **both** readers.

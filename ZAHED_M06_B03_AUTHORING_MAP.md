# ZAHED — `M06.B03` Authoring Map (مسارات التعامل مع المشكلات النفسية / Practical Coping Pathways)

- **Baseline Version:** `27.0.0` (backup saved at `.backups/phase28-v27.0.0-baseline.tar.gz`)
- **Target Version:** `28.0.0`
- **Scope:** Volume VI, Book 3 ONLY (`M06.B03` — `9` planned entries in `1` chapter / `1` section)
- **Strict Boundary:** Zero authoring on `M06.B04` (`9` planned) or `M07–M10` (`190` planned + `1` draft). Zero edits to prior authored entries (`M01–M05` = `242`, `M06.B01` = `9`, `M06.B02` = `7`, `M08.B02.C01.S01.A01` draft = `1`).

## 1. Official Structure Extracted from Live Project (`src/data/volumesPart2.ts` / `BOOK_BY_ID['M06.B03']`)

- **Book ID:** `M06.B03`
- **Arabic Title:** مسارات التعامل مع المشكلات النفسية
- **English Title:** Practical Coping Pathways
- **Purpose (AR):** خطوات تثقيفية عملية مع التحذير من الاكتفاء بالقراءة عند الشدة.
- **Purpose (EN):** Educational pathways pairing skills with specialist referral.
- **Chapter:** `M06.B03.C01` — المحور الأساسي: مسارات التعامل مع المشكلات النفسية / Core Chapter: Practical Coping Pathways
- **Section:** `M06.B03.C01.S01` — مباحث مسارات التعامل مع المشكلات النفسية / Practical Coping Pathways Entries

| # | Article ID | Title (AR) | Title (EN) | Role | Sensitivity | Scope & Cross-Link Boundaries |
|---|---|---|---|---|---|---|
| 1 | `M06.B03.C01.S01.A01` | التعامل مع القلق | Navigating Anxiety | applied | standard | Grounding, pacing, worry postponement, lifestyle factors, differentiating everyday stress vs. clinical anxiety disorder; refers to `M05.B02.C01.S01.A01` (GAD), `M06.B02.C01.S01.A01` (CBT), `M06.B01.C01.S01.A03` (care legitimacy). |
| 2 | `M06.B03.C01.S01.A02` | التعامل مع الحزن | Navigating Sadness | applied | standard | Recognizing legitimate sadness, preserving gentle routines, community warmth without toxic positivity, warning signs distinguishing prolonged sadness from clinical depression; refers to `M03.B03.C01.S01.A04`, `M05.B02.C01.S01.A04`, `M05.B02.C01.S01.A07`. |
| 3 | `M06.B03.C01.S01.A03` | التعامل مع الغضب | Managing Anger | applied | elevated | Early arousal cues, pausing, safe physical posture shift / wudu as calming discipline (not cure-all), assertive dialogue, post-rupture repair, **strict safety rule condemning violence/abuse**; refers to `M02.B02.C01.S01.A07`, `M03.B03.C01.S01.A03`. |
| 4 | `M06.B03.C01.S01.A04` | التعامل مع الوسواس | Navigating OCD & Intrusions | applied | elevated | Intrusive thoughts vs. moral intent, breaking reassurance/compulsion loops, overview of CBT/ERP (no DIY severe exposure), **protecting sufferers from repeating worship endlessly or guilt-shaming**; refers to `M05.B03.C01.S01.A01`, `M05.B03.C02.S01.A01`, `M06.B02.C01.S01.A02`. |
| 5 | `M06.B03.C01.S01.A05` | التعامل مع الخوف | Working Through Fear | applied | elevated | Protective fear vs. chronic avoidance, gentle realistic gradation vs. unguided flooding, distinguishing real danger requiring safety steps from phobic triggers; refers to `M03.B03.C01.S01.A02`, `M06.B02.C01.S01.A02`. |
| 6 | `M06.B03.C01.S01.A06` | التعامل مع الصدمات | Trauma Recovery | applied | **`high_sensitivity`** | Safety-first phased recovery (Herman: safety & stabilization before processing), **prohibition on forced recounting/DIY exposure**, grounding & choice, specialist trauma care & safeguarding in active abuse; refers to `M05.B03.C02.S01.A01`, `M06.B02.C01.S01.A03`, `M06.B01.C02.S01.A02`. |
| 7 | `M06.B03.C01.S01.A07` | التعامل مع الفقد | Healing After Loss | applied | standard | Adapting to loss over time (Worden's flexible tasks vs. rigid linear stages), *sabr jamil* as dignified sorrow (never forbidding tears), family compassion, prolonged grief indicators requiring care; refers to `M05.B02.C01.S01.A07`, `M06.B02.C01.S01.A03`. |
| 8 | `M06.B03.C01.S01.A08` | التعافي من الإدمان | Addiction Recovery | applied | **`high_sensitivity`** | Biopsychosocial recovery (structured medical/clinical treatment, safe environments, social support, renewed purpose), **strict warning against unsafe unsupervised withdrawal/detox**, rejecting shame/moralizing; refers to `M05.B06.C01.S01.A03`, `M06.B01.C01.S01.A03`, `M06.B03.C01.S01.A09`. |
| 9 | `M06.B03.C01.S01.A09` | الوقاية من الانتكاس | Relapse Prevention | applied | elevated | Early warning signs, high-risk situations, lapse vs. full relapse (abstinence violation effect / Marlatt & Donovan), written crisis response plan, compassionate re-engagement rather than despair; refers to `M06.B03.C01.S01.A08`, `M05.B06.C01.S01.A03`, `M06.B02.C01.S01.A01`. |

## 2. Official 16-Step Editorial Cycle (`INTERNAL_16_STEP_CYCLE_LABELS_AR`) Compliance

All `9` entries follow the live project's exact 16-step cycle (`src/data/internalPublicationLog.ts`): immutable IDs, epistemic layer separation (`Q/S/T/P/E/I`), verified Quran/Hadith/heritage/scientific citations, strict `citationIds ⊆ refIds ⊆ REFERENCES_DB`, zero `REF-T-006`, exclusion of `REF-I-001` from external counts, independent Arabic & English prose, FAQs/misconceptions, cross-links/works, second-pass internal audit, transparent `openVerificationItems`, copyright compliance, and `humanSpecialistReviewCompleted: false`.

## 3. Non-Duplication Strategy vs. Prior Books

- **`M02.B02`/`M03.B03` (Drives & Emotions):** Own foundational definitions of sadness, fear, anger, and grief. `M06.B03` does **not** re-define those emotions; it provides *safe, stepped coping pathways and referral thresholds*.
- **`M05` (Disorders):** Owns diagnostic presentations of GAD, depression, OCD, trauma, prolonged grief, and addiction. `M06.B03` cross-links directly to `M05` instead of duplicating clinical criteria.
- **`M06.B01` (Fiqh of Healing):** Owns *ruqyah* boundaries, practitioner ethics, and patient rights.
- **`M06.B02` (Therapeutic Schools):** Owns CBT, behavioral exposure, supportive therapy, family therapy, ACT, person-centered therapy, and evidence hierarchy. `M06.B03` applies referral pathways back to those modalities without re-explaining their histories.
- **`M06.B04` (Untouched, planned):** Formal faith-clinical integration models and systemic urgent referral governance remain strictly deferred to `M06.B04`.

# ZAHED — Phase 30 Legacy Citation Audit (`13` `extraCited` References)

## Executive Summary
All **`13`** legacy `extraCited` references across **`8`** older articles from `v29.0.0` were manually inspected against both Arabic and English prose, FAQs, misconceptions, and `sections[].citationIds`.

- **Genuine missing technical links repaired (zero prose changed):** **`3`** (`M01.B04.C01.S01.A08`: `REF-T-001`, `REF-T-004`, `REF-T-016` — all explicitly cited inline in `science` prose, accidentally filtered out by `mkB04` line 68).
- **Remaining open items honestly retained:** **`10`** (`7` articles):
  - **`1`** genuine FAQ-level citation (`M04.B01.C01.S01.A07`: `REF-T-009` / الشاطبي — cited in `faqsAr`/`faqsEn`, which lack a `citationIds` field in the schema).
  - **`2`** internal governance charter references (`REF-I-001` in `M03.B04.C01.S01.A05` and `M03.B04.C01.S01.A08`).
  - **`7`** subject-related uncited heritage references awaiting explicit editorial/source review (**zero blind deletions**).
- **False-positive homonyms caught during inspection:**
  - `M01.B03.C01.S01.A05`: word «المنظور الإسلامي» (*Islamic perspective*) is **not** a citation of «ابن منظور» (`REF-T-011`).
  - `M03.B05.C01.S01.A03`: word «الحزم الصحي» (*healthy assertiveness*) is **not** a citation of «ابن حزم» (`REF-T-004`).

## Full 13-Item Decision Table

| # | Article | Reference | Classification | Evidence in Live Text | Phase 30 Decision & Status |
|---:|---|---|---|---|---|
| 1 | `M01.B03.C01.S01.A05` | `REF-T-010` (الراغب الأصفهاني — المفردات) | 3 — مرتبط موضوعيًا وغير مستشهد به | No inline mention in AR/EN sections, FAQs, or misconceptions. | **Left open** — awaiting lexical/Sharia review (no blind delete, no forced citation). |
| 2 | `M01.B03.C01.S01.A05` | `REF-T-011` (ابن منظور — لسان العرب) | 3 — مرتبط موضوعيًا وغير مستشهد به | «المنظور الإسلامي» is a homonym false positive, not Ibn Manzur. | **Left open** — awaiting lexical/Sharia review. |
| 3 | `M01.B03.C01.S01.A06` | `REF-T-005` (الغزالي — إحياء علوم الدين) | 3 — مرتبط موضوعيًا وغير مستشهد به | Not named in AR/EN prose or `citationIds`. | **Left open** — awaiting editorial/Sharia decision. |
| 4 | `M01.B04.C01.S01.A08` | `REF-T-001` (المحاسبي — الرعاية لحقوق الله) | **2 — مذكور بالمتن وربطه التقني ناقص** | Explicitly cited in `science` AR: «كالمحاسبي في «الرعاية» (REF-T-001)» & EN: `al-Muhasibi`. | **REPAIRED** — added to `science.citationIds` in `src/data/authoredM01B04.ts` (zero prose change). |
| 5 | `M01.B04.C01.S01.A08` | `REF-T-004` (ابن حزم — الأخلاق والسير) | **2 — مذكور بالمتن وربطه التقني ناقص** | Explicitly cited in `science` AR: «وابن حزم في «مداواة النفوس» (REF-T-004)» & EN: `Ibn Hazm`. | **REPAIRED** — added to `science.citationIds` in `src/data/authoredM01B04.ts` (zero prose change). |
| 6 | `M01.B04.C01.S01.A08` | `REF-T-016` (ابن الجوزي — صيد الخاطر) | **2 — مذكور بالمتن وربطه التقني ناقص** | Explicitly cited in `science` AR: «وابن الجوزي في «صيد الخاطر» (REF-T-016)» & EN: `Ibn al-Jawzi`. | **REPAIRED** — added to `science.citationIds` in `src/data/authoredM01B04.ts` (zero prose change). |
| 7 | `M01.B04.C01.S01.A09` | `REF-T-007` (ابن القيم — إغاثة اللهفان) | 3 — مرتبط موضوعيًا وغير مستشهد به | Not named in AR/EN prose or `citationIds`. | **Left open** — awaiting editorial/source decision. |
| 8 | `M01.B04.C01.S01.A09` | `REF-T-008` (ابن القيم — مدارج السالكين) | 3 — مرتبط موضوعيًا وغير مستشهد به | Not named in AR/EN prose or `citationIds`. | **Left open** — awaiting editorial/source decision. |
| 9 | `M03.B04.C01.S01.A05` | `REF-I-001` (الوثيقة التأسيسية — الزاهد) | 5 — مرجع داخلي حوكمي | Methodological charter, not an external empirical citation. | **Retained open** — document whether `REF-I-001` should be exempt from line-level citation counting. |
| 10 | `M03.B04.C01.S01.A08` | `REF-I-001` (الوثيقة التأسيسية — الزاهد) | 5 — مرجع داخلي حوكمي | Methodological charter, not an external empirical citation. | **Retained open** — same governance policy decision as #9. |
| 11 | `M03.B05.C01.S01.A03` | `REF-T-004` (ابن حزم — الأخلاق والسير) | 3 — مرتبط موضوعيًا وغير مستشهد به | «الحزم الصحي» (*assertiveness*) is a homonym false positive, not Ibn Hazm. | **Left open** — awaiting editorial decision. |
| 12 | `M04.B01.C01.S01.A07` | `REF-T-009` (الشاطبي — الموافقات) | **1 — مستخدم فعليًا داخل الأسئلة الشائعة (`faqs`)** | Explicitly cited in `faqsAr`: «وتقويم الشاطبي للتيسير...» & `faqsEn`: `al-Shatibi’s principle of capacity...`. | **Retained in `refIds`** — do NOT force into unrelated section `citationIds`; schema enhancement for FAQ-level citations proposed for later phase. |
| 13 | `M04.B01.C01.S01.A07` | `REF-T-014` (ابن خلدون — المقدمة) | 3 — مرتبط موضوعيًا وغير مستشهد به | Not named in AR/EN sections, FAQs, or misconceptions. | **Left open** — awaiting editorial decision. |

## Before / After Change Log
- **File modified:** `src/data/authoredM01B04.ts` (`mkB04` gained optional parameter `extraScienceCitations: string[] = []`, passed ONLY for `M01.B04.C01.S01.A08`).
- **Before:** `M01.B04.C01.S01.A08.sections[2].citationIds` = `['REF-P-004']`.
- **After:** `M01.B04.C01.S01.A08.sections[2].citationIds` = `['REF-P-004', 'REF-T-001', 'REF-T-004', 'REF-T-016']`.
- **Prose modified:** **0 characters**.
- **Global `extraCited` count:** `13` → **`10`** (`8` → `7` articles).

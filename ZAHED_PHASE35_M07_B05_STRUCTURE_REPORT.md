# ZAHED — Phase 35 `M07.B05` Structure Report (`v35.0.0`)

Verified live from `BOOK_BY_ID['M07.B05']` (`src/data/volumes.ts` + `src/data/taxonomyExpansion.ts`):

- **Book ID:** `M07.B05`
- **Title:** الأزمات الأسرية / Family Crises
- **Part:** `P02` — الباب الثاني: الوالدان والأبناء والأزمات الأسرية / Part 2: Parents, Children & Family Crises
- **Structure:** `2` chapters, `2` sections, **`8` official entries** (no invented IDs or titles).

## Chapter 1: `M07.B05.C01` — المحور الأساسي: الأزمات الأسرية / Core Chapter: Family Crises
### Section: `M07.B05.C01.S01` — مباحث الأزمات الأسرية / Family Crises Entries (`7` entries)
1. `M07.B05.C01.S01.A01` — **الطلاق** / **Divorce** (`sourceClasses: ['Q', 'P']`)
2. `M07.B05.C01.S01.A02` — **الفقد** / **Bereavement in the Family** (`sourceClasses: ['Q', 'P']`)
3. `M07.B05.C01.S01.A03` — **العنف الأسري** / **Domestic Violence** (`sourceClasses: ['Q', 'P', 'I']`)
4. `M07.B05.C01.S01.A04` — **الخلافات الممتدة** / **Chronic Conflicts** (`sourceClasses: ['Q', 'P']`)
5. `M07.B05.C01.S01.A05` — **الإهمال العاطفي** / **Emotional Neglect** (`sourceClasses: ['P', 'E']`)
6. `M07.B05.C01.S01.A06` — **إعادة بناء العلاقات** / **Rebuilding Relationships** (`sourceClasses: ['Q', 'P']`)
7. `M07.B05.C01.S01.A07` — **حماية الأطفال أثناء النزاعات** / **Protecting Children During Conflict** (`sourceClasses: ['P', 'E', 'I']`)

## Chapter 2: `M07.B05.C02` — الإصلاح الآمن وحماية الكبار والصغار / Safe Mediation & Protecting Vulnerable Members
### Section: `M07.B05.C02.S01` — مباحث الإصلاح الآمن وحماية الكبار والصغار (`1` entry)
8. `M07.B05.C02.S01.A01` — **الوساطة والإصلاح الأسري العادل ومتى تكون غير مناسبة** / **Fair Family Mediation & When It Is Unsafe** (`sourceClasses: ['Q', 'P', 'I']`, blueprint `referenceIds: ['REF-Q-001', 'REF-I-001']`, blueprint `relatedIds: ['M07.B05.C01.S01.A03', 'M08.B05.C01.S01.A07']`)

## Legacy `M07.B03` Cross-Links Structural Verification
Both legacy links inside untouched `M07.B03` match official `M07.B05` IDs exactly:
- `M07.B03.C01.S01.A06` → `M07.B05.C01.S01.A01` (`الطلاق / Divorce`) — **exact match**, target now `published`.
- `M07.B03.C01.S01.A07` → `M07.B05.C02.S01.A01` (`الوساطة والإصلاح الأسري العادل ومتى تكون غير مناسبة / Fair Family Mediation & When It Is Unsafe`) — **exact match**, target now `published`.

*(Additionally, pre-existing links from `M07.B02.C01.S01.A11 → A01`, `M07.B02.C01.S01.A08 → C02.A01`, and `M06.B02.C01.S01.A04 → C02.A01` now also resolve to readable published entries without editing any prior book.)*

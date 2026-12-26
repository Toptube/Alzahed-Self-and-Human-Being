# ZAHED — `M06.B02` Source Map & Phase 27 Verification Ledger

- **Baseline References (`v26.0.0`):** `44` (`43` external + `1` internal `REF-I-001`; `12 verified`, `32 partially_verified`)
- **Added in Phase 27 (`v27.0.0`):** `11` standalone records (`7 verified` academic/clinical + `4 partially_verified` classical Hadith collections closing the Phase 26 catalog gap)
- **Updated Total (`v27.0.0`):** `55` (`54` external + `1` internal `REF-I-001`; `19 verified`, `36 partially_verified`)
- **Prohibited Record:** `REF-T-006` (umbrella record) — **0 citations in `M06.B02`**.

## 1. New Phase 27 Records Added to `REFERENCES_DB`

### A. Verified Contemporary Psychotherapy & Evidence-Review Records (`7` — `verified`)

| ID | Author(s) | Title & Edition | Publisher / Journal | Year | Identifier (DOI / ISBN) | Status |
|---|---|---|---|---|---|---|
| `REF-P-018` | Hayes, S. C., Strosahl, K. D., & Wilson, K. G. | *Acceptance and Commitment Therapy, Second Edition: The Process and Practice of Mindful Change* | The Guilford Press | 2012 | ISBN `978-1609189624` (HC) / `978-1462528943` (PB) | `verified` |
| `REF-P-019` | Winston, A., Rosenthal, R. N., & Roberts, L. W. (building on Winston, Rosenthal & Pinsker 2011) | *Learning Supportive Psychotherapy: An Illustrated Guide* (2nd ed.) | American Psychiatric Association Publishing | 2019 | ISBN `978-1-61537-234-8` (PB) / `978-1-61537-287-4` (eBook) | `verified` |
| `REF-P-020` | Minuchin, S. | *Families and Family Therapy* | Harvard University Press | 1974 | ISBN `978-0674292369` (HC) | `verified` |
| `REF-P-021` | APA Presidential Task Force on Evidence-Based Practice | *Evidence-Based Practice in Psychology* | *American Psychologist*, 61(4), 271–285 | 2006 | DOI `10.1037/0003-066X.61.4.271` | `verified` |
| `REF-P-022` | Chambless, D. L., & Hollon, S. D. | *Defining empirically supported therapies* | *Journal of Consulting and Clinical Psychology*, 66(1), 7–18 | 1998 | DOI `10.1037/0022-006X.66.1.7` | `verified` |
| `REF-P-023` | Craske, M. G., Treanor, M., Conway, C. C., Zbozinek, T., & Vervliet, B. | *Maximizing exposure therapy: An inhibitory learning approach* | *Behaviour Research and Therapy*, 58, 10–23 | 2014 | DOI `10.1016/j.brat.2014.04.006` | `verified` |
| `REF-P-024` | Hofmann, S. G., Asnaani, A., Vonk, I. J. J., Sawyer, A. T., & Fang, A. | *The Efficacy of Cognitive Behavioral Therapy: A Review of Meta-Analyses* | *Cognitive Therapy and Research*, 36(5), 427–440 | 2012 | DOI `10.1007/s10608-012-9476-1` | `verified` |

*Honest note:* Full bibliographic metadata (authors, titles, publishers/journals, years, volumes/pages for journal articles, ISBNs/DOIs) were verified during Phase 27. Book-level internal page numbers are not cited anywhere in `M06.B02` prose.

### B. Standalone Hadith Collection Records Resolving Phase 26 Catalog Gap (`4` — `partially_verified`)

| ID | Compiler | Work & Standard Critical Edition | Publisher | Year | Volumes | Status | Honest Open Gap |
|---|---|---|---|---|---|---|---|
| `REF-S-004` | Abu Dawud al-Sijistani (d. 275 AH) | *Sunan Abi Dawud*, ed. Shu'ayb al-Arnaut & Muhammad Kamil Qarah Ballili | Dar al-Risala al-Alamiyya | 2009 CE / 1430 AH | 7 vols. | `partially_verified` | Individual Hadith print-page verification & human Hadith specialist review pending (e.g., #3855). |
| `REF-S-005` | Abu Isa al-Tirmidhi (d. 279 AH) | *al-Jami' al-Kabir (Jami'/Sunan al-Tirmidhi)*, ed. Bashshar Awwad Ma'ruf | Dar al-Gharb al-Islami | 1996 CE / 1416 AH | 6 vols. | `partially_verified` | Individual Hadith print-page verification & human Hadith specialist review pending (e.g., #2038, #2517). |
| `REF-S-006` | Ahmad ibn Hanbal (d. 241 AH) | *Musnad al-Imam Ahmad ibn Hanbal*, ed. Shu'ayb al-Arnaut et al. (sup. Abd Allah al-Turki) | Mu'assasat al-Risala (Beirut) | 2001 CE / 1421 AH | 50 vols. (45 text + indexes) | `partially_verified` | Individual Hadith print-page & chain grading verification pending (e.g., #8952). |
| `REF-S-007` | Muhammad ibn Ismail al-Bukhari (d. 256 AH) | *al-Adab al-Mufrad*, ed. Muhammad Fuad Abd al-Baqi | Dar al-Basha'ir al-Islamiyya (Beirut, reprint of al-Salafiyya Cairo) | 1989 CE / 1409 AH | 1 vol. (indexed reprint) | `partially_verified` | Individual narration print-page verification pending (e.g., #273). |

*Honest note:* Adding these 4 standalone records resolves the catalog-record gap flagged in Phases 25 & 26 without altering `M06.B01` or `M08.B02.C01.S01.A01` prose and **without falsely promoting them to `verified`**.

## 2. Article-by-Article Citation Mapping (`M06.B02`)

Every `refId` listed below is **explicitly cited** inside at least one section's `citationIds` (zero uncited extra refs; zero `REF-T-006`).

| Article ID | Title (AR / EN) | `refIds` (100% cited in sections) | Verification Mix | `linkedWorkIds` |
|---|---|---|---|---|
| `M06.B02.C01.S01.A01` | العلاج المعرفي السلوكي / CBT | `REF-P-003`, `REF-P-024`, `REF-P-007`, `REF-P-008`, `REF-T-001`, `REF-T-002` | `3 verified`, `3 partially_verified` | `WRK-030`, `WRK-037`, `WRK-033`, `WRK-005`, `WRK-007` |
| `M06.B02.C01.S01.A02` | العلاج السلوكي / Behavioral Therapy | `REF-P-023`, `REF-P-017`, `REF-P-007`, `REF-P-001`, `REF-P-002` | `4 verified`, `1 partially_verified` | `WRK-031`, `WRK-037`, `WRK-039`, `WRK-040` |
| `M06.B02.C01.S01.A03` | العلاج الداعم / Supportive Psychotherapy | `REF-P-019`, `REF-P-016`, `REF-P-008`, `REF-P-021`, `REF-I-001` | `3 verified`, `1 partially_verified`, `1 internal` | `WRK-028`, `WRK-033` |
| `M06.B02.C01.S01.A04` | العلاج الأسري / Family Therapy | `REF-P-020`, `REF-E-001`, `REF-P-021`, `REF-Q-001`, `REF-I-001` | `3 verified`, `1 partially_verified`, `1 internal` | `WRK-032` |
| `M06.B02.C01.S01.A05` | العلاج بالقبول والالتزام / ACT | `REF-P-018`, `REF-P-024`, `REF-P-008`, `REF-P-009`, `REF-T-009` | `4 verified`, `1 partially_verified` | `WRK-033`, `WRK-038`, `WRK-016` |
| `M06.B02.C01.S01.A06` | العلاج المتمركز حول الشخص / Person-Centered Therapy | `REF-P-016`, `REF-P-007`, `REF-P-021`, `REF-P-008`, `REF-I-001` | `3 verified`, `1 partially_verified`, `1 internal` | `WRK-028`, `WRK-037`, `WRK-033` |
| `M06.B02.C01.S01.A07` | العلاج النفسي الحديث ومراجعة أدلته / Evidence Review | `REF-P-021`, `REF-P-022`, `REF-P-024`, `REF-P-006`, `REF-P-009`, `REF-I-001` | `5 verified`, `1 internal` | `WRK-036`, `WRK-038` |

## 3. Status of Phase 26 Open Reference Items

| Phase 26 Item | Phase 27 Status | Notes |
|---|---|---|
| Standalone record for *Sunan Abi Dawud* (`3855`) | **Catalog record added (`REF-S-004`, `partially_verified`)** | Dar al-Risala al-Alamiyya 2009 ed. recorded; individual print-page check & human review remain open. |
| Standalone record for *Jami' al-Tirmidhi* (`2038`, `2517`) | **Catalog record added (`REF-S-005`, `partially_verified`)** | Dar al-Gharb al-Islami 1996 ed. recorded; individual print-page check & human review remain open. |
| Standalone record for *Musnad Ahmad* (`8952`) | **Catalog record added (`REF-S-006`, `partially_verified`)** | Mu'assasat al-Risala 2001 ed. (50 vols.) recorded; individual print-page check & human review remain open. |
| Standalone record for *al-Adab al-Mufrad* (`273`) | **Catalog record added (`REF-S-007`, `partially_verified`)** | Dar al-Basha'ir al-Islamiyya 1989 reprint recorded; individual print-page check & human review remain open. |
| Print pagination checks for 7 `partially_verified` refs used in `M06.B01` | **Still Open** | Honestly deferred to physical copy inspection and human specialist review. |
| English search discoverability for `Tawakkul` (`M06.B01.C01.S01.A02`) | **Fixed in `src/utils/globalSearch.ts`** | Added scoped synonym group matching `tawakkul` / `التوكل` without modifying `M06.B01` prose. |

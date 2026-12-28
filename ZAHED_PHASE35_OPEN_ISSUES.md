# ZAHED — Phase 35 Open Issues & Verification Queue (`v35.0.0`)

Items transparently kept open at `v35.0.0` (nothing silently suppressed or prematurely promoted):

1. **Human Specialist Reviews (`0/321` completed):**
   - Sharia, Hadith, psychiatric/clinical, psychological, family-systems, legal/safeguarding, and linguistic human reviews have **not started** for any entry (`humanSpecialistReviewCompleted: false`).
   - All `41` `high_sensitivity` entries (including `M07.B05.C01.S01.A03`, `A05`, `A07`, and `C02.A01`) require mandatory human `medical`, `psychology`, and `sharia` review prior to any public release.
2. **Al-Azhar / Institutional Endorsement & Owner Decision:**
   - `institutionalEndorsement: 'none'`; `ownerFinalDecision: 'not_started'`. No external outreach permitted until the entire encyclopedia is complete.
3. **Partially Verified References (`36/76`):**
   - Print-edition collation remains pending for classical, Hadith, and early psychology records—including `REF-S-001` (*Sahih al-Bukhari*), `REF-S-002` (*Sahih Muslim*), `REF-T-009` (*al-Muwafaqat*), and `REF-E-001` (*Attachment and Loss*).
4. **Open Legacy `extraCited` (`10` items across `7` older articles):**
   - Unchanged and tracked by Suite B of `npm run test:verify`.
5. **Pre-existing Blueprint Cross-Link in `M07.B05.C02.S01.A01`:**
   - The original blueprint definition (`src/data/taxonomyExpansion.ts`, line 599) links `M07.B05.C02.S01.A01 → M08.B05.C01.S01.A07` (`الإصلاح بين الناس`), which remains **`planned`** because Volume VIII has **not** started. All **16** newly added Phase 35 `CROSS_LINK_ADDITIONS` links point strictly to **`published`** entries. The legacy link was intentionally left intact for clean future resolution when `M08.B05` is authored.
6. **Remaining Unauthored Volumes (`145` planned + `1` draft):**
   - `M08`, `M09`, and `M10` have **not** started (`145` planned entries plus sole `draft` `M08.B02.C01.S01.A01`).
7. **7 UI-Only Languages:**
   - French, Turkish, German, Dutch, Indonesian, Italian, and Spanish carry translated UI strings only (`0` authored or translated articles).
8. **Browser Visual Inspection:**
   - Headless Chromium/Playwright is unavailable in the build container; visual layout checks remain for human QA in a real browser.

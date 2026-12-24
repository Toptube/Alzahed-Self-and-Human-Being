# دليل الدمج مع المشروع الأم (`INTEGRATION_GUIDE.md`)

يوضح هذا الدليل كيفية نقل وحدة **«موسوعة النفس والإنسان في الإسلام — الزاهد»** ودمجها لاحقًا داخل **«موسوعة الزاهد الإسلامية الشاملة»** بأقل جهد ودون فقدان أي بيانات أو كسر للمعرفات الثابتة.

## 1. ما هو مستقل وقابل للنقل مباشرة

### طبقة البيانات النقية (`src/data/` + `src/types/`)
لا تعتمد ملفات البيانات التالية على أي واجهة أو مكتبة UI ويمكن نقلها مباشرة إلى مستودع TypeScript/React أو تحويلها إلى JSON/Seed لقاعدة بيانات:

| الملف | الدور |
| :--- | :--- |
| `src/types/encyclopedia.ts` | العقود البرمجية الكاملة (`VolumeNode`, `ArticleBlueprint`, `FullArticleContent`, `ReferenceEntry`, `ScholarEntry`, `ScholarWorkEntry`, `ReviewRecord`). |
| `src/data/volumesPart1.ts` و`volumesPart2.ts` | الهيكل الأصلي الثابت (لم يُعدَّل في المراحل 2–7). |
| `src/data/taxonomyExpansion.ts` و`phase7Expansion.ts` | توسعة الأبواب والكتب والمباحث ومصفوفة التداخل `OVL-01..10` + 3 صفحات `M01.B02` الجديدة غير الإتلافية. |
| `src/data/volumes.ts` | المجمِّع الرسمي للشجرة (`VOLUMES`, `ALL_ARTICLES`, `ENCYCLOPEDIA_STATS`, `exportTaxonomySchemaJson`). |
| `src/data/articles.ts` و`authoredM01B01..B05.ts` و`authoredM02B01..B05.ts` | نصوص المقالات المؤلَّفة (**97** مقالًا: `96` منشورة داخليًا + `1` `draft` · `24,184` كلمة عربية / `18,659` إنجليزية). |
| `src/data/internalPublicationLog.ts` | سجل دورة الـ 16 خطوة الداخلية والمراجعة الداخلية الثانية (**96** سجلًا، جميعها `humanSpecialistReviewCompleted: false`). |
| `src/data/references.ts` | قاعدة المراجع المركزية (44 سجلًا: 43 خارجيًا + 1 داخلي `REF-I-001`) مع دوال `getEffectiveSourceClass` و`getReferenceCopyrightStatus` و`getNormalizedCopyrightStatus`. |
| `src/data/scholars.ts` و`scholarsPhase6.ts` | مكتبة كبار العلماء (42 مدخلًا مفصولة التصنيف و41 مصنفًا `WRK-*`). |
| `src/data/internalBooks.ts` و`internalBooksPhase7.ts` | بيانات القارئ الداخلي (**41/41** عملًا مقروءًا: `25` `zahed_study` · `16` `original_summary` · `0` `metadata_only` · `0` `legal_full_text`). |
| `src/utils/readerStorage.ts` (`v2`) و`internalLinks.ts` و`globalSearch.ts` | تخزين قراءة موحد (`localStorage` فقط + ترحيل آمن للصيغ القديمة + حدث مزامنة محلي)، حل الروابط الداخلية الموحّد، والبحث الشامل المحلي. |
| `src/data/ethicalCompass.ts` | البوصلة الأخلاقية (`ZUH-*`, `FVR-*`, `CMP-*`, `DIG-*`) وارتباطاتها الـ 282. |
| `src/data/phase3Audits.ts` | تدقيق الـ 14 صفحة الكبرى، تقييم `A01`، خطة `M01.B01`، سجل المراجعات البشرية الـ 23، وخريطة مصادر `M01`. |
| `src/data/foundation.ts` و`src/data/i18n.ts` | الوثيقة التأسيسية ونصوص الواجهة للغات التسع. |

### التصدير الموحّد (JSON Schema `8.0.0`)
من الشريط الجانبي الثانوي داخل التطبيق («أدوات القراءة» ← «تصدير المخطط (JSON)») أو من فهرس المجلدات — أو النسخة الفعلية المولدة في جذر المستودع:
`zahed-human-psychology-taxonomy-v8.json` (`7,577,926` بايت)

ويشمل المفاتيح الجذرية: `schemaVersion: "8.0.0"`, `stats`, `ethicalCompass`, `overlapMatrix`, `overlapAudit`, `compassionAxis`, `knightEthicsStudyFrame`, `heavyEntriesAudit14`, `a01DraftEvaluation`, `m01SourceMap`, `m01B01AuthoringPlan`, `m01B01ReviewLog`, `internal16StepCycle`, `internalPublicationLog`, `scholars`, `scholarWorks`, `internalBooks`, `references`, `authoredArticles`, `volumes`.

## 2. قاعدة عدم المساس بالمعرّفات الثابتة

يجب الحفاظ على جميع المعرّفات التالية حرفيًا عند الدمج أو الترحيل لقاعدة بيانات:
- المجلدات: `M01`–`M10`
- الأبواب: `Mxx.P01`, `Mxx.P02`
- الكتب: `Mxx.Bxx`
- الفصول والمباحث والصفحات: `Mxx.Bxx.Cxx.Sxx.Axx`
- المراجع: `REF-Q-*`, `REF-S-*`, `REF-T-*`, `REF-P-*`, `REF-E-*`, `REF-I-*`
  - **تنبيه:** لا يُحذف `REF-Q-002` (تصنيفه الفعلي `T`) ولا `REF-T-006` (سجل مظلة مفصول إلى `REF-T-007` و`REF-T-008`).
- العلماء والمؤلفات: `SCH-*` و`WRK-*`
- البوصلة الأخلاقية: `ZUH-*`, `FVR-*`, `CMP-*`, `DIG-*`

## 3. خطوات الدمج المقترحة في المشروع الأم

1. **ربط المكتبة المركزية للعلماء دون تكرار:** طابِق كل سجل في `SCHOLARS_DB` عبر `parentMergeKey`.
2. **ترحيل قاعدة المراجع:** أضف `REFERENCES_DB` مع الاحتفاظ بحقول `effectiveSourceClass`, `isInternalDocument`, `copyrightNormalized`.
3. **الترحيل التدريجي للمكونات أو البيانات:**
   - **خيار أ (مشاركة بيانات فقط):** استهلاك `zahed-human-psychology-taxonomy-v8.json`.
   - **خيار ب (نقل مكونات React):** نقل `ZahedBookReader`, `UnifiedNotesDrawer`, `GlobalSearchModal`, `VolumesExplorer`, `ArticleReader`, `ScholarsView`, `InternalBookReader`, `ReferencesView`, `FoundationView`, `MethodologyView`.
4. **مفاتيح `localStorage` الموحّدة حاليًا (`READER_STORAGE_SCHEMA_VERSION = 2`):**
   - `zahed_lang`, `zahed_theme`
   - `zahed_bookmarks` *(يشمل `articleId` و`work:WRK-xxx`)*
   - `zahed_notes`, `zahed_highlights` *(مشتركة ومزامَنة محليًا بين القارئات الثلاثة)*
   - `zahed_last_read` *(معرف آخر مقال نصي للتوافق مع `App.tsx`)*
   - `zahed_last_book_read` *(كائن آخر موضع قراءة موحد؛ لا يُستبدل عند فتح الغلاف `pageNumber === 0`)*
   - `zahed_zahedbook_pos` *(مواضع قراءة كتب المجلدات)*
   - `zahed_book_positions` *(مواضع القراءة داخل مكتبة العلماء — يقرأ بأمان الصيغ الكائنية والرقمية القديمة)*
   - `zahed_reader_font_size` *(`sm | base | lg | xl` — يرحّل `md` القديمة تلقائيًا إلى `base`)*
5. **ما لم يُبنَ بعدُ:** لا يوجد حاليًا Backend أو API أو مصادقة مستخدمين أو مزامنة سحابية أو نظام RBAC أو محرك بحث خادمي. هذه الخدمات تُربط لاحقًا في المشروع الأم.

# مخطط البيانات والعقود البرمجية (`CONTENT_SCHEMA.md`)

**إصدار المخطط الحالي:** `19.0.0` (المصدر البرمجي: `src/types/encyclopedia.ts`).

## 1. التسلسل الهرمي الموسوعي

```text
VolumeNode (M01..M10)
 └── PartNode (Mxx.P01..P02)
      └── BookNode (Mxx.Bxx)
           └── ChapterNode (Mxx.Bxx.Cxx)
                └── SectionNode (Mxx.Bxx.Cxx.Sxx)
                     └── ArticleBlueprint (Mxx.Bxx.Cxx.Sxx.Axx)
```

- يتم توليد شجرة `chapters` و`sections` و`parts` ديناميكيًا داخل `buildEnrichedVolumes()` في `src/data/volumes.ts` انطلاقًا من الملفات الأصلية + `taxonomyExpansion.ts` + `phase7Expansion.ts`، مع الحفاظ على `volumesPart1.ts` و`volumesPart2.ts` دون تعديل.
- إذا وُجدت مقالة مقابلة للمعرف داخل `SAMPLE_ARTICLES` (`src/data/articles.ts` وملفات `authoredM01B01..B05.ts` و`authoredM02B01..B05.ts` و`authoredM03B01..B05.ts` و`authoredM04B01..B05.ts` و`authoredM05B01..B02.ts`)، تُرقّى تلقائيًا إلى حالتها الفعلية (`published` داخليًا أو `draft`) مع `hasFullSample: true` وحفظ سجل الحالة الأصلي داخل `statusHistory`.

## 2. طبقة المقالات المؤلَّفة (`FullArticleContent`)

| الحقل | النوع | الوصف |
| :--- | :--- | :--- |
| `articleId` | `string` | معرّف ثابت يطابق `ArticleBlueprint.id` |
| `lastRevisedAt` | `string?` | تاريخ آخر تعديل تحريري (ISO) |
| `editorialNoteAr/En` | `string?` | بيان صريح بحالة التوثيق والفجوات المفتوحة |
| `reviewNoteAr/En` | `string?` | بيان صريح بحالة المراجعة البشرية |
| `sections` | `ArticleSectionBlock[]` | أقسام المقال؛ يدعم كل قسم `epistemicTag?: SourceClass` و`citationIds?: string[]` |
| `misconceptionsAr/En` | `string[]` | الأخطاء والمفاهيم الشائعة |
| `faqsAr/En` | `{ q, a }[]` | الأسئلة المتكررة |
| `refIds` | `string[]` | القائمة الإجمالية للمراجع; **شرط إلزامي:** كل `citationId` داخل أي قسم يجب أن يكون موجودًا داخل `refIds` وداخل `REFERENCES_DB`. |

## 3. طبقة المراجع (`ReferenceEntry`)

- `sourceClass`: البادئة التاريخية للمعرّف (`Q/S/T/P/E/I`).
- `effectiveSourceClass`: التصنيف المعرفي الفعلي (مثال: `REF-Q-002` يحمل `sourceClass: 'Q'` لكن `effectiveSourceClass: 'T'`).
- `isInternalDocument`: `true` فقط لـ `REF-I-001` لاستثنائها من عداد المراجع الخارجية.
- `isUmbrellaEntry` و`splitIntoIds`: يوثّق فصل `REF-T-006` إلى `['REF-T-007', 'REF-T-008']`.
- `verificationStatus`: `'verified' | 'partially_verified' | 'needs_verification' | 'invalid' | 'edition_pending'`.
- `copyrightNormalized`: `'public_domain_verified' | 'licensed' | 'permission_granted' | 'copyrighted' | 'unknown' | 'needs_verification'` (توزيع المرحلة 7: `26 / 1 / 0 / 16 / 0 / 1`).
- حقول التحقيق المفصولة: `publisherVerified`, `editorOrInvestigator`, `editionVerified`, `yearVerified`, `volumesCount`, `numberingSystem`, `isbnOrIdentifier`.

## 4. طبقة مكتبة كبار العلماء والقارئ الداخلي

### `ScholarEntry` (`SCH-001`–`SCH-042`)
- `parentMergeKey`: مفتاح فريد ثابت للدمج مع مكتبة العلماء في المشروع الأم.
- `category`: `'classical_islamic' | 'modern_psychology' | 'contemporary_research' | 'modern_academic' | 'institutional'`.
- `agreementDivergenceAr/En?`: بطاقة التقييم المتوازن (الالتقاء والاختلاف) لرواد علم النفس الحديث.
- `workIds`, `primaryRefIds`, `legacyRefIds?`.

### `ScholarWorkEntry` (`WRK-001`–`WRK-041`)
- `scholarId`, `refId` (مطابق لـ `REFERENCES_DB`), `sourceClass` (`effectiveSourceClass`).
- `copyrightStatus`: `'public_domain' | 'open_license' | 'authorized_permission' | 'copyrighted_protected'`.
- `textAvailability`: `'full_text_available' | 'curated_public_domain_text' | 'editorial_study_only' | 'metadata_only'`.
- `hasInternalReaderContent`: يُشتق آليًا من `INTERNAL_BOOK_BY_WORK_ID`.

### `LibraryBookContent` (`src/data/internalBooks.ts` + `src/data/internalBooksPhase7.ts`)
- `workId`, `scholarId`, `refId`, `language`, `copyrightStatus`, `copyrightNormalized`, `textAvailability`, `contentKind` (`'original_summary' | 'zahed_study'`), `editionRightsNoteAr/En`.
- `coverageNoticeAr/En`, `editionDisplayAr/En`, `verificationNoteAr/En`.
- `chapters: BookChapterNode[]` ← `pages: BookPageNode[]` مع `digitalLocation` (موضع القارئ الرقمي، لا رقم صفحة ورقية).

### أدوات القراءة الشخصية (`ReadingNote`, `TextHighlight`, `InternalLinkTarget`)
- `ReadingNote`: ملاحظات شخصية مرتبطة بمقال (`article`) أو كتاب مكتبة (`work`) مخزنة محليًا في `localStorage`.
- `TextHighlight`: تظليلات نصية (`amber` | `emerald` | `sky`) مخزنة محليًا في `localStorage`.
- `InternalLinkTarget`: عقدة موحدة للتنقل الداخلي بين المقالات والكتب والمجلدات والعلماء والمصنفات والمراجع.

## 5. سجل النشر الداخلي (`InternalPublicationAudit`) وسجل المراجعات البشرية (`ReviewRecord`)
- **`InternalPublicationAudit`** (**148** سجلًا): يوثّق اكتمال دورة الـ 16 خطوة الداخلية والمراجعة الداخلية الثانية، مع إلزام `humanSpecialistReviewCompleted: false`.
- **`ReviewRecord`** (23 سجلًا في `M01.B01`): 9 أنواع مراجعة متخصصة؛ جميعها حاليًا `status: 'not_started'`, `decision: 'pending'`.

## 6. حالات التحرير (`EditorialStatus`)
`blueprint` · `planned` · `draft` · `research` · `researching` · `editing` · `sharia_review` · `scientific_review` · `language_review` · `approved` · `published` · `needs_update`.
- في المرحلة الثانية عشرة (`v12.0.0`): **`148`** مقالة في حالة `published` (نشر تحريري داخلي فقط، وليست اعتمادًا بشريًا)، و**`1`** `draft`، و**`318`** `planned`، و**`0`** `approved`.

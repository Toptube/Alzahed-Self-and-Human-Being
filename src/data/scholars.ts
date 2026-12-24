import { ScholarEntry, ScholarWorkEntry } from '../types/encyclopedia';
import { REFERENCES_DB } from './references';
import { INTERNAL_BOOK_BY_WORK_ID } from './internalBooks';
import {
  SCHOLARS_PHASE6_ADDITIONS,
  SCHOLAR_WORKS_PHASE6_ADDITIONS,
} from './scholarsPhase6';

/**
 * Integrated Scholar Library («مكتبة كبار العلماء») — Phase 6
 *
 * Strict Epistemic & Copyright Governance:
 * - Categories strictly separated: classical_islamic, modern_psychology, contemporary_research, institutional.
 * - Every scholar (`SCH-*`) and work (`WRK-*`) maps strictly to verified existing entries in `REFERENCES_DB`.
 * - ZERO invented scholars, books, dates, publishers, ISBNs, page numbers, or full-text dumps.
 * - `hasInternalReaderContent` and `textAvailability` derive directly from `INTERNAL_BOOK_BY_WORK_ID`.
 * - Author, editor/investigator, and publisher are strictly separated per work.
 * - Portable `parentMergeKey` enables zero-duplication integration into the parent Zahed encyclopedia.
 */

const BASE_SCHOLARS_DB: ScholarEntry[] = [
  {
    id: 'SCH-001',
    parentMergeKey: 'zahed.scholar.bukhari_256ah',
    category: 'classical_islamic',
    nameAr: 'الإمام البخاري',
    nameEn: 'Imam al-Bukhari',
    fullNameAr: 'أبو عبد الله محمد بن إسماعيل بن إبراهيم البخاري',
    fullNameEn: 'Abu Abd Allah Muhammad ibn Ismail al-Bukhari',
    birthAr: '13 شوال 194 هـ / 21 يوليو 810 م',
    birthEn: '194 AH / 810 CE',
    deathAr: '1 شوال 256 هـ / 1 سبتمبر 870 م',
    deathEn: '256 AH / 870 CE',
    centuryAh: 3,
    regionAr: 'بخارى (ما وراء النهر)',
    regionEn: 'Bukhara (Transoxiana)',
    disciplinesAr: ['الحديث النبوي الشريف', 'علل الحديث', 'فقه السنة'],
    disciplinesEn: ['Canonical Hadith', 'Hadith Criticism', 'Prophetic Jurisprudence'],
    bioAr:
      'صاحب «الجامع المسند الصحيح المختصر»، أصحّ دواوين السنة النبوية عند جمهور علماء الإسلام. يمثّل في موسوعة النفس والإنسان المرجع الحديثي الأول لتوثيق الهدي النبوي في النيات، والرحمة، والتوازن بين حقوق النفس والأهل والرب، والتداوي.',
    bioEn:
      'Compiler of Sahih al-Bukhari, widely regarded as the most authentic Hadith collection in Sunni scholarship. In this encyclopedia, his collection serves as a primary source for Prophetic guidance on intention, mercy, self-balance, and seeking medical care.',
    editorialNoteAr: 'تُوثَّق أحاديثه دائمًا بالكتاب والباب ورقم طبعة دار طوق النجاة / ترقيم محمد فؤاد عبد الباقي.',
    editorialNoteEn: 'Citations always specify book, chapter, and Abd al-Baqi numbering.',
    workIds: ['WRK-001'],
    primaryRefIds: ['REF-S-001'],
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M02', 'M06', 'M07', 'M08'],
  },
  {
    id: 'SCH-002',
    parentMergeKey: 'zahed.scholar.muslim_261ah',
    category: 'classical_islamic',
    nameAr: 'الإمام مسلم',
    nameEn: 'Imam Muslim',
    fullNameAr: 'أبو الحسين مسلم بن الحجاج القشيري النيسابوري',
    fullNameEn: 'Abu al-Husayn Muslim ibn al-Hajjaj al-Qushayri al-Nisaburi',
    birthAr: '206 هـ / نحو 824 م (وقيل 204 هـ)',
    birthEn: 'c. 204–206 AH / c. 821–824 CE',
    deathAr: '25 رجب 261 هـ / 6 مايو 875 م',
    deathEn: '261 AH / 875 CE',
    centuryAh: 3,
    regionAr: 'نيسابور (خراسان)',
    regionEn: 'Nishapur (Khurasan)',
    disciplinesAr: ['الحديث النبوي الشريف', 'حسن الترتيب والسياق'],
    disciplinesEn: ['Canonical Hadith', 'Isnad & Structural Arrangement'],
    bioAr:
      'صاحب «المسند الصحيح المختصر» (صحيح مسلم)، ثاني أصحّ دواوين السنة النبوية. تمتاز منهجيته بجمع طرق الحديث الواحد في موضع واحد مما يُعين على فهم الدلالة الدقيقة في موضوعات القوة النفسية والرحمة والإحسان والتخصص التجريبي الدنيوي.',
    bioEn:
      'Compiler of Sahih Muslim, renowned for grouping all transmission chains of a narration together. His collection underpins key entries on psychological resilience, mercy, excellence, and respecting empirical domain expertise.',
    editorialNoteAr: 'الترقيم المعتمد في الموسوعة هو ترقيم محمد فؤاد عبد الباقي.',
    editorialNoteEn: 'Standard numbering follows Muhammad Fuad Abd al-Baqi.',
    workIds: ['WRK-002'],
    primaryRefIds: ['REF-S-002'],
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M02', 'M06', 'M07', 'M08'],
  },
  {
    id: 'SCH-003',
    parentMergeKey: 'zahed.scholar.ibn_hajar_852ah',
    category: 'classical_islamic',
    nameAr: 'ابن حجر العسقلاني',
    nameEn: 'Ibn Hajar al-Asqalani',
    fullNameAr: 'أبو الفضل أحمد بن علي بن محمد بن حجر العسقلاني',
    fullNameEn: 'Abu al-Fadl Ahmad ibn Ali ibn Hajar al-Asqalani',
    birthAr: '22 شعبان 773 هـ / 28 فبراير 1372 م',
    birthEn: '773 AH / 1372 CE',
    deathAr: '28 ذو الحجة 852 هـ / 22 فبراير 1449 م',
    deathEn: '852 AH / 1449 CE',
    centuryAh: 9,
    regionAr: 'القاهرة (مصر)',
    regionEn: 'Cairo (Egypt)',
    disciplinesAr: ['شروح الحديث', 'علوم الحديث', 'التراجم والتاريخ'],
    disciplinesEn: ['Hadith Commentary', 'Hadith Sciences', 'Biographical History'],
    bioAr:
      'حافظ الإسلام ومؤلف «فتح الباري بشرح صحيح البخاري». يُستفاد منه في تحرير معاني الأحاديث النفسية والطبية والأخلاقية وفقهها في سياقها دون إسقاط شخصي أو تأويل متكلف.',
    bioEn:
      'Author of Fath al-Bari, the foremost classical commentary on Sahih al-Bukhari. Used to establish sound lexical and legal understanding of Hadiths touching medicine, distress, and moral conduct.',
    editorialNoteAr: 'يُميَّز شرحه باعتباره اجتهادًا علميًا (مصدر تفسيري وشرح) عن نص الحديث النبوي ذاته.',
    editorialNoteEn: 'Commentary is explicitly distinguished from the primary Prophetic text itself.',
    workIds: ['WRK-003'],
    primaryRefIds: ['REF-S-003'],
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M02', 'M05', 'M06', 'M07', 'M08'],
  },
  {
    id: 'SCH-004',
    parentMergeKey: 'zahed.scholar.ibn_kathir_774ah',
    category: 'classical_islamic',
    nameAr: 'ابن كثير',
    nameEn: 'Ibn Kathir',
    fullNameAr: 'عماد الدين أبو الفداء إسماعيل بن عمر بن كثير الدمشقي',
    fullNameEn: 'Imad al-Din Ismail ibn Umar ibn Kathir',
    birthAr: '701 هـ / 1302 م',
    birthEn: '701 AH / 1302 CE',
    deathAr: '15 شعبان 774 هـ / 16 فبراير 1373 م',
    deathEn: '774 AH / 1373 CE',
    centuryAh: 8,
    regionAr: 'دمشق (الشام)',
    regionEn: 'Damascus (Levant)',
    disciplinesAr: ['تفسير القرآن الكريم', 'الحديث', 'التاريخ'],
    disciplinesEn: ['Quranic Exegesis', 'Hadith', 'History'],
    bioAr:
      'مفسر ومؤرخ ومحدث، مؤلف «تفسير القرآن العظيم»، أحد أوسع التفاسير بالمأثور تداولًا. تُستثمر مادته لفهم السياق التفسيري للآيات المتعلقة بالنفس والروح والفطرة والتبين.',
    bioEn:
      'Renowned exegete and historian, author of Tafsir al-Quran al-Azim, foundational for report-based Quranic interpretation of the soul, spirit, fitra, and verification.',
    editorialNoteAr:
      'تصحيح تصنيفي ثابت: يُدرج المرجع بمعرفه المحفوظ REF-Q-002 ولكن تصنيفه المعرفي الفعلي هو T (تفسير تراثي، لا نص قرآني Q).',
    editorialNoteEn:
      'Epistemic note: preserved under legacy ID REF-Q-002 but classified effectively as T (classical exegesis heritage).',
    workIds: ['WRK-004'],
    primaryRefIds: ['REF-Q-002'],
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M02', 'M08'],
  },
  {
    id: 'SCH-005',
    parentMergeKey: 'zahed.scholar.muhasibi_243ah',
    category: 'classical_islamic',
    nameAr: 'الحارث المحاسبي',
    nameEn: 'Al-Harith al-Muhasibi',
    fullNameAr: 'أبو عبد الله الحارث بن أسد المحاسبي',
    fullNameEn: 'Abu Abd Allah al-Harith ibn Asad al-Muhasibi',
    birthAr: 'نحو 170 هـ / 781 م (تقريبي)',
    birthEn: 'c. 170 AH / 781 CE (approx.)',
    deathAr: '243 هـ / 857 م',
    deathEn: '243 AH / 857 CE',
    centuryAh: 3,
    regionAr: 'البصرة ثم بغداد (العراق)',
    regionEn: 'Basra & Baghdad (Iraq)',
    disciplinesAr: ['محاسبة النفس', 'التزكية', 'تحليل الدوافع الخفية'],
    disciplinesEn: ['Self-Examination', 'Spiritual Psychology', 'Analysis of Hidden Motives'],
    bioAr:
      'من أوائل من وضعوا تحليلات منهجية لدوافع النفس الخفية، وخداع الذات، والرياء، وحيل الهوى في كتابه «الرعاية لحقوق الله». وقد لُقّب بالمحاسبي لشدة عنايته بمحاسبة النفس.',
    bioEn:
      'An early pioneer of systematic introspection, hidden motives, and self-deception in al-Riaya li-Huquq Allah, laying groundwork for later Islamic moral psychology.',
    editorialNoteAr: 'يُلزم حسم طبعة مرجعية واحدة (دار المعارف أو دار الكتب العلمية) ومطابقة صفحاتها عند الاقتباس الحرفي.',
    editorialNoteEn: 'Single edition lock and pagination verification pending literal quotation.',
    workIds: ['WRK-005'],
    primaryRefIds: ['REF-T-001'],
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M02'],
  },
  {
    id: 'SCH-006',
    parentMergeKey: 'zahed.scholar.razi_313ah',
    category: 'classical_islamic',
    nameAr: 'أبو بكر الرازي',
    nameEn: 'Abu Bakr al-Razi',
    fullNameAr: 'أبو بكر محمد بن زكريا الرازي',
    fullNameEn: 'Abu Bakr Muhammad ibn Zakariya al-Razi',
    birthAr: 'نحو 250 هـ / 864–865 م (تقريبي)',
    birthEn: 'c. 250 AH / 864–865 CE (approx.)',
    deathAr: '313 هـ / 925 م (وقيل 311 هـ)',
    deathEn: 'c. 311–313 AH / 923–925 CE',
    centuryAh: 4,
    regionAr: 'الري وبغداد',
    regionEn: 'Rayy & Baghdad',
    disciplinesAr: ['الطب الكلاسيكي', 'الطب الأخلاقي والروحاني', 'تاريخ دراسة النفس'],
    disciplinesEn: ['Classical Medicine', 'Moral-Psychological Medicine', 'History of Psychology'],
    bioAr:
      'طبيب وفيلسوف بارز في تاريخ الطب، ألّف «الطب الروحاني» الذي تناول فيه معالجة الانفعالات الضارة كالغضب والحسد والحزن المفرط عبر تدريب العقل وكبح الهوى.',
    bioEn:
      'Prominent physician and thinker whose al-Tibb al-Ruhani examined rational moderation of destructive passions including anger, envy, and excessive grief.',
    editorialNoteAr: 'يُقرأ تاريخيًا وبنقد متوازن، مع فصل واضح بين ملاحظاته الطبية والأخلاقية وبين آرائه الفلسفية غير الممثلة للموقف العقدي الإسلامي.',
    editorialNoteEn: 'Studied critically in historical context, separating medical-ethical observations from controversial philosophical views.',
    workIds: ['WRK-006'],
    primaryRefIds: ['REF-T-012'],
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M05'],
  },
  {
    id: 'SCH-007',
    parentMergeKey: 'zahed.scholar.balkhi_322ah',
    category: 'classical_islamic',
    nameAr: 'أبو زيد البلخي',
    nameEn: 'Abu Zayd al-Balkhi',
    fullNameAr: 'أبو زيد أحمد بن سهل البلخي',
    fullNameEn: 'Abu Zayd Ahmad ibn Sahl al-Balkhi',
    birthAr: 'نحو 235 هـ / 849 م (تقريبي)',
    birthEn: 'c. 235 AH / 849 CE (approx.)',
    deathAr: '322 هـ / 934 م',
    deathEn: '322 AH / 934 CE',
    centuryAh: 4,
    regionAr: 'بلخ (خراسان)',
    regionEn: 'Balkh (Khurasan)',
    disciplinesAr: ['الصحة النفسية الوقائية', 'التمييز بين الأعراض الجسدية والنفسية', 'الأدب والجغرافيا'],
    disciplinesEn: ['Preventive Mental Health', 'Somatic-Psychological Distinction', 'Polymathic Scholarship'],
    bioAr:
      'مؤلف كتاب «مصالح الأبدان والأنفس»، أحد أسبق المؤلفات في التراث الإسلامي التي خصّت الصحة النفسية بباب مستقل وميّزت بين أعراض البدن وأعراض النفس كالحزن والغضب والفزع والوسواس.',
    bioEn:
      'Author of Masalih al-Abdan wa al-Anfus, among the earliest Islamic works dedicating a distinct medical-preventive treatise to emotional distress such as sadness, anger, panic, and intrusive thoughts.',
    editorialNoteAr: 'يُقرأ بإعجاب منهجي منصف دون إسقاط مصطلحات DSM المعاصرة على عباراته حرفيًا.',
    editorialNoteEn: 'Read carefully in historical terms without forcing anachronistic DSM diagnostic labels onto classical prose.',
    workIds: ['WRK-007'],
    primaryRefIds: ['REF-T-002'],
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M05', 'M06'],
  },
  {
    id: 'SCH-008',
    parentMergeKey: 'zahed.scholar.ibn_miskawayh_421ah',
    category: 'classical_islamic',
    nameAr: 'ابن مسكويه',
    nameEn: 'Ibn Miskawayh',
    fullNameAr: 'أبو علي أحمد بن محمد بن يعقوب مسكويه',
    fullNameEn: 'Abu Ali Ahmad ibn Muhammad ibn Yaqub Miskawayh',
    birthAr: 'نحو 320–325 هـ / 932–936 م (تقريبي)',
    birthEn: 'c. 320–325 AH / 932–936 CE (approx.)',
    deathAr: '9 صفر 421 هـ / 16 فبراير 1030 م',
    deathEn: '421 AH / 1030 CE',
    centuryAh: 5,
    regionAr: 'الري وأصفهان وبغداد',
    regionEn: 'Rayy, Isfahan & Baghdad',
    disciplinesAr: ['فلسفة الأخلاق', 'تهذيب النفس', 'التربية العملية'],
    disciplinesEn: ['Moral Philosophy', 'Refinement of Character', 'Virtue Education'],
    bioAr:
      'مؤلف «تهذيب الأخلاق وتطهير الأعراق»، مرجع كلاسيكي بارز في دراسة الفضائل وتشكّل العادات وأثر البيئة والتربية في تقويم الخُلق ومقاومة الرذائل.',
    bioEn:
      'Author of Tahdhib al-Akhlaq, a landmark classical treatise examining virtue cultivation, habit formation, and moral education within social community.',
    editorialNoteAr: 'يُقرأ في سياقه التاريخي مع التمييز بين مصادره الفلسفية اليونانية وبين التأصيل القرآني والنبوي.',
    editorialNoteEn: 'Read with clear distinction between Hellenistic ethical influences and revealed Islamic foundations.',
    workIds: ['WRK-008'],
    primaryRefIds: ['REF-T-003'],
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M03', 'M08'],
  },
  {
    id: 'SCH-009',
    parentMergeKey: 'zahed.scholar.ibn_sina_428ah',
    category: 'classical_islamic',
    nameAr: 'ابن سينا',
    nameEn: 'Ibn Sina (Avicenna)',
    fullNameAr: 'أبو علي الحسين بن عبد الله بن سينا',
    fullNameEn: 'Abu Ali al-Husayn ibn Abd Allah ibn Sina',
    birthAr: '370 هـ / 980 م',
    birthEn: '370 AH / 980 CE',
    deathAr: '428 هـ / 1037 م',
    deathEn: '428 AH / 1037 CE',
    centuryAh: 5,
    regionAr: 'بخارى وهمذان وأصفهان',
    regionEn: 'Bukhara, Hamadan & Isfahan',
    disciplinesAr: ['فلسفة النفس والعقل', 'الطب الكلاسيكي', 'الإدراك الحسي والباطني'],
    disciplinesEn: ['Philosophy of Mind & Soul', 'Classical Medicine', 'Internal Senses'],
    bioAr:
      'طبيب وفيلسوف، خصّص «كتاب النفس» ضمن موسوعة «الشفاء» لدراسة قوى النفس المدركة والمحرّكة، والحواس الباطنة كالخيال والوهم والذاكرة، وأثرها في تاريخ دراسة الإدراك.',
    bioEn:
      'Physician-philosopher whose Kitab al-Nafs (within al-Shifa) systematically analyzed sensory, imaginative, estimative, and cognitive faculties of the soul.',
    editorialNoteAr: 'يُدرس كتراث فلسفي وتاريخي، لا كنص شرعي ولا كمكافئ مباشر لنماذج الأعصاب الحديثة.',
    editorialNoteEn: 'Studied as historical philosophy of mind—neither scripture nor a direct equivalent to modern neuroscience.',
    workIds: ['WRK-009'],
    primaryRefIds: ['REF-T-013'],
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01'],
  },
  {
    id: 'SCH-010',
    parentMergeKey: 'zahed.scholar.ibn_hazm_456ah',
    category: 'classical_islamic',
    nameAr: 'ابن حزم الأندلسي',
    nameEn: 'Ibn Hazm al-Andalusi',
    fullNameAr: 'أبو محمد علي بن أحمد بن سعيد بن حزم الأندلسي',
    fullNameEn: 'Abu Muhammad Ali ibn Ahmad ibn Hazm al-Andalusi',
    birthAr: '384 هـ / 994 م',
    birthEn: '384 AH / 994 CE',
    deathAr: '28 شعبان 456 هـ / 15 أغسطس 1064 م',
    deathEn: '456 AH / 1064 CE',
    centuryAh: 5,
    regionAr: 'قرطبة (الأندلس)',
    regionEn: 'Cordoba (al-Andalus)',
    disciplinesAr: ['مداواة النفوس', 'الملاحظة السلوكية', 'الفقه والأدب'],
    disciplinesEn: ['Moral Insight', 'Behavioral Observation', 'Jurisprudence & Literature'],
    bioAr:
      'عالم أندلسي موسوعي، كتب رسالته الموجزة العميقة «الأخلاق والسير في مداواة النفوس» متأمّلًا فيها أسباب الهمّ والقلق والحسد والكِبْر وسبل معالجة العيوب بالوعي والصدق.',
    bioEn:
      'Andalusian polymath whose concise treatise al-Akhlaq wa al-Siyar offers acute observations on anxiety, envy, pride, friendship, and self-correction.',
    editorialNoteAr: 'يلزم حسم طبعة وسنة معتمدة واحدة ومطابقة أرقام الصفحات قبل الاقتباس الحرفي.',
    editorialNoteEn: 'Single edition lock and exact pagination pending before literal quotation.',
    workIds: ['WRK-010'],
    primaryRefIds: ['REF-T-004'],
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M03', 'M08'],
  },
  {
    id: 'SCH-011',
    parentMergeKey: 'zahed.scholar.raghib_502ah',
    category: 'classical_islamic',
    nameAr: 'الراغب الأصفهاني',
    nameEn: 'Al-Raghib al-Asfahani',
    fullNameAr: 'أبو القاسم الحسين بن محمد بن المفضل الراغب الأصفهاني',
    fullNameEn: 'Abu al-Qasim al-Husayn ibn Muhammad al-Raghib al-Asfahani',
    birthAr: 'يحتاج إلى تحقق (تُرجّح بعض المصادر منتصف القرن الرابع الهجري)',
    birthEn: 'Needs verification (approx. mid-4th century AH reported)',
    deathAr: 'نحو 502 هـ / 1108 م (في الأرجح)',
    deathEn: 'c. 502 AH / 1108 CE (commonly cited)',
    centuryAh: 6,
    regionAr: 'أصفهان وبغداد',
    regionEn: 'Isfahan & Baghdad',
    disciplinesAr: ['غريب القرآن والمعاجم القرآنية', 'تحرير الألفاظ النفسية والأخلاقية'],
    disciplinesEn: ['Quranic Lexicography', 'Semantic Distinctions'],
    bioAr:
      'صاحب «المفردات في غريب القرآن»، المرجع المعجمي المعتمد في هذه الموسوعة لتحرير الفروق الدلالية الدقيقة بين ألفاظ: النفس، الروح، القلب، العقل، الفطرة، السكينة، الطمأنينة، التزكية، الزهد، والرحمة.',
    bioEn:
      'Author of al-Mufradat fi Gharib al-Quran, central for clarifying fine semantic distinctions among Quranic psychological and ethical terms.',
    editorialNoteAr: 'تاريخ ولادته مختلف فيه ويُوسم بأمانة «يحتاج إلى تحقق».',
    editorialNoteEn: 'Exact birth year is debated and transparently flagged for verification.',
    workIds: ['WRK-011'],
    primaryRefIds: ['REF-T-010'],
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M02', 'M10'],
  },
  {
    id: 'SCH-012',
    parentMergeKey: 'zahed.scholar.ghazali_505ah',
    category: 'classical_islamic',
    nameAr: 'أبو حامد الغزالي',
    nameEn: 'Abu Hamid al-Ghazali',
    fullNameAr: 'حجة الإسلام أبو حامد محمد بن محمد بن محمد الغزالي الطوسي',
    fullNameEn: 'Abu Hamid Muhammad ibn Muhammad al-Ghazali al-Tusi',
    birthAr: '450 هـ / 1058 م',
    birthEn: '450 AH / 1058 CE',
    deathAr: '14 جمادى الآخرة 505 هـ / 19 ديسمبر 1111 م',
    deathEn: '505 AH / 1111 CE',
    centuryAh: 6,
    regionAr: 'طوس ونيسابور وبغداد ودمشق',
    regionEn: 'Tus, Nishapur, Baghdad & Damascus',
    disciplinesAr: ['التزكية وعجائب القلب', 'أصول الفقه', 'تحليل العادات والمهلكات والمنجيات'],
    disciplinesEn: ['Heart Psychology', 'Legal Theory', 'Moral & Spiritual Discipline'],
    bioAr:
      'مؤلف «إحياء علوم الدين»، الذي قدّم فيه تحليلات موسعة لقوى النفس والقلب، وأسباب القسوة والغضب والكبر والرياء، وطرق رياضة النفس وتهذيب العادات.',
    bioEn:
      'Author of Ihya Ulum al-Din, offering deep classical analysis of the heart, habits, anger, pride, and spiritual discipline.',
    editorialNoteAr:
      'قاعدة صارمة في الموسوعة: لا يُستشهد بأي حديث وارد في «الإحياء» دون تخريج مستقل من دواوين السنة المعتمدة ومقارنة بتخريج الحافظ العراقي.',
    editorialNoteEn:
      'Mandatory rule: no Hadith appearing inside Ihya may be cited without independent canonical authentication.',
    workIds: ['WRK-012'],
    primaryRefIds: ['REF-T-005'],
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M02', 'M03'],
  },
  {
    id: 'SCH-013',
    parentMergeKey: 'zahed.scholar.ibn_manzur_711ah',
    category: 'classical_islamic',
    nameAr: 'ابن منظور',
    nameEn: 'Ibn Manzur',
    fullNameAr: 'جمال الدين محمد بن مكرم بن علي الأفريقي المصري',
    fullNameEn: 'Jamal al-Din Muhammad ibn Mukarram ibn Manzur',
    birthAr: 'محرم 630 هـ / 1232 م',
    birthEn: '630 AH / 1232 CE',
    deathAr: 'شعبان 711 هـ / 1311 م',
    deathEn: '711 AH / 1311 CE',
    centuryAh: 8,
    regionAr: 'طرابلس الغرب والقاهرة',
    regionEn: 'Tripoli & Cairo',
    disciplinesAr: ['المعاجم العربية', 'الأصول الاشتقاقية واللسانيات التراثية'],
    disciplinesEn: ['Classical Arabic Lexicography', 'Etymology'],
    bioAr:
      'جامع المعجم الأم «لسان العرب»، الذي يعتمد عليه مشروعنا لضبط الاشتقاقات اللغوية العربية وتوثيق معاني الجذور النفسية والأخلاقية في المجلدين الأول والعاشر.',
    bioEn:
      'Compiler of Lisan al-Arab, foundational for verifying Arabic root meanings and etymologies in foundational and lexical entries.',
    editorialNoteAr: 'يُوثَّق بالجذر والمجلد والصفحة من طبعة دار صادر عند الاقتباس الحرفي.',
    editorialNoteEn: 'Cite by root, volume, and page from the Dar Sader edition.',
    workIds: ['WRK-013'],
    primaryRefIds: ['REF-T-011'],
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M10'],
  },
  {
    id: 'SCH-014',
    parentMergeKey: 'zahed.scholar.ibn_qayyim_751ah',
    category: 'classical_islamic',
    nameAr: 'ابن قيم الجوزية',
    nameEn: 'Ibn Qayyim al-Jawziyya',
    fullNameAr: 'شمس الدين أبو عبد الله محمد بن أبي بكر بن أيوب الزرعي الدمشقي',
    fullNameEn: 'Shams al-Din Muhammad ibn Abi Bakr ibn Qayyim al-Jawziyya',
    birthAr: '7 صفر 691 هـ / 28 يناير 1292 م',
    birthEn: '691 AH / 1292 CE',
    deathAr: '13 رجب 751 هـ / 15 سبتمبر 1350 م',
    deathEn: '751 AH / 1350 CE',
    centuryAh: 8,
    regionAr: 'دمشق (الشام)',
    regionEn: 'Damascus (Levant)',
    disciplinesAr: ['أمراض القلوب ومداواتها', 'الوسوسة والخواطر', 'منازل السلوك والتزكية'],
    disciplinesEn: ['Ailments of the Heart', 'Intrusive Thoughts', 'Spiritual Stations'],
    bioAr:
      'من أكثر علماء التراث عناية بديناميكية القلب والخواطر والوسواس ومداواة الآفات النفسية-الروحية في «إغاثة اللهفان» و«مدارج السالكين». يُستثمر منهجه بتحليل علمي وشرعي منضبط يميّز بين الخواطر الإرادية والاضطرابات القهرية السريرية.',
    bioEn:
      'A central classical authority on the heart, intrusive thoughts, and spiritual refinement through Ighathat al-Lahfan and Madarij al-Salikin. Read critically alongside modern clinical distinctions.',
    editorialNoteAr:
      'في المرحلة الرابعة فُصل سجل المظلة التاريخي REF-T-006 إلى كتابين مستقلين: REF-T-007 (إغاثة اللهفان) وREF-T-008 (مدارج السالكين). تُحفظ إحالة المظلة legacy فقط وتُسند الاستشهادات الجديدة للمعرفين المستقلين.',
    editorialNoteEn:
      'Legacy umbrella REF-T-006 was split into standalone works REF-T-007 and REF-T-008 in Phase 4.',
    workIds: ['WRK-014', 'WRK-015', 'WRK-022'],
    primaryRefIds: ['REF-T-007', 'REF-T-008', 'REF-T-019'],
    legacyRefIds: ['REF-T-006'],
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M02', 'M03', 'M05', 'M06', 'M08'],
  },
  {
    id: 'SCH-015',
    parentMergeKey: 'zahed.scholar.shatibi_790ah',
    category: 'classical_islamic',
    nameAr: 'أبو إسحاق الشاطبي',
    nameEn: 'Abu Ishaq al-Shatibi',
    fullNameAr: 'أبو إسحاق إبراهيم بن موسى بن محمد اللخمي الغرناطي الشاطبي',
    fullNameEn: 'Abu Ishaq Ibrahim ibn Musa al-Shatibi al-Gharnati',
    birthAr: 'يحتاج إلى تحقق (رجّح الباحثون قبل سنة 720 هـ)',
    birthEn: 'Needs verification (estimated before 720 AH)',
    deathAr: 'شعبان 790 هـ / 1388 م',
    deathEn: '790 AH / 1388 CE',
    centuryAh: 8,
    regionAr: 'غرناطة (الأندلس)',
    regionEn: 'Granada (al-Andalus)',
    disciplinesAr: ['أصول الفقه', 'مقاصد الشريعة', 'مراتب الأدلة والقطعي والظني'],
    disciplinesEn: ['Usul al-Fiqh', 'Maqasid al-Sharia', 'Epistemology of Evidence'],
    bioAr:
      'مؤلف «الموافقات في أصول الشريعة»، العماد الأصولي الذي تستند إليه الموسوعة في ضبط مراتب الأدلة، والفرق بين القطعي والظني، وربط الأحكام بمقاصد حفظ الدين والنفس والعقل والمال والنسل.',
    bioEn:
      'Author of al-Muwafaqat, foundational to this encyclopedia’s epistemology of evidence—distinguishing definitive from probabilistic proofs and centering higher objectives (maqasid).',
    editorialNoteAr: 'تاريخ ولادته غير محدد بدقة في كتب التراجم ويُذكر بأمانة «يحتاج إلى تحقق».',
    editorialNoteEn: 'Exact birth date is not precisely recorded in classical biographies.',
    workIds: ['WRK-016'],
    primaryRefIds: ['REF-T-009'],
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M08', 'M10'],
  },
  {
    id: 'SCH-016',
    parentMergeKey: 'zahed.scholar.ibn_khaldun_808ah',
    category: 'classical_islamic',
    nameAr: 'ابن خلدون',
    nameEn: 'Ibn Khaldun',
    fullNameAr: 'ولي الدين أبو زيد عبد الرحمن بن محمد بن خلدون الحضرمي',
    fullNameEn: 'Abd al-Rahman ibn Muhammad ibn Khaldun',
    birthAr: '1 رمضان 732 هـ / 27 مايو 1332 م',
    birthEn: '732 AH / 1332 CE',
    deathAr: '28 رمضان 808 هـ / 17 مارس 1406 م',
    deathEn: '808 AH / 1406 CE',
    centuryAh: 9,
    regionAr: 'تونس وفاس وغرناطة والقاهرة',
    regionEn: 'Tunis, Fez, Granada & Cairo',
    disciplinesAr: ['العمران البشري', 'الاجتماع التاريخي', 'التربية واكتساب الملكات'],
    disciplinesEn: ['Social Dynamics', 'Historical Sociology', 'Education & Habit Formation'],
    bioAr:
      'مؤلف «مقدمة ابن خلدون»، مرجع أصيل في فهم أثر البيئة الاجتماعية، والعصبية، والعمران، والشدة أو الرفق في التربية على تكوين الطبائع والملكات الإنسانية.',
    bioEn:
      'Author of the Muqaddimah, vital for analyzing social cohesion, cultural environment, and the psychological effects of harshness versus gentleness in education.',
    editorialNoteAr: 'تُطابق أرقام المجلدات والصفحات من طبعة الدار البيضاء (تحقيق د. عبد السلام الشدادي) عند الاقتباس.',
    editorialNoteEn: 'Verify volume and page numbers against the Cheddadi Casablanca edition.',
    workIds: ['WRK-017'],
    primaryRefIds: ['REF-T-014'],
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M04', 'M08'],
  },
];

export const SCHOLARS_DB: ScholarEntry[] = [
  ...BASE_SCHOLARS_DB,
  ...SCHOLARS_PHASE6_ADDITIONS,
];

const BASE_SCHOLAR_WORKS_DB: ScholarWorkEntry[] = [
  {
    id: 'WRK-001',
    scholarId: 'SCH-001',
    refId: 'REF-S-001',
    titleAr: 'الجامع المسند الصحيح المختصر (صحيح البخاري)',
    titleEn: 'Sahih al-Bukhari',
    disciplineAr: 'الحديث النبوي الشريف',
    disciplineEn: 'Canonical Hadith',
    sourceClass: 'S',
    editorOrInvestigator: 'د. محمد زهير بن ناصر الناصر',
    publisher: 'دار طوق النجاة (بيروت)',
    editionNote: 'الطبعة الأولى (1422 هـ، مصورة عن السلطانية ببولاق 1311 هـ) · ترقيم عبد الباقي',
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M02', 'M06', 'M07', 'M08'],
  },
  {
    id: 'WRK-002',
    scholarId: 'SCH-002',
    refId: 'REF-S-002',
    titleAr: 'المسند الصحيح المختصر (صحيح مسلم)',
    titleEn: 'Sahih Muslim',
    disciplineAr: 'الحديث النبوي الشريف',
    disciplineEn: 'Canonical Hadith',
    sourceClass: 'S',
    editorOrInvestigator: 'محمد فؤاد عبد الباقي',
    publisher: 'دار إحياء التراث العربي (بيروت) / الأصل: عيسى البابي الحلبي (القاهرة)',
    editionNote: '1374 هـ / 1955 م · 5 مجلدات · ترقيم عبد الباقي',
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M02', 'M06', 'M07', 'M08'],
  },
  {
    id: 'WRK-003',
    scholarId: 'SCH-003',
    refId: 'REF-S-003',
    titleAr: 'فتح الباري بشرح صحيح البخاري',
    titleEn: 'Fath al-Bari bi-Sharh Sahih al-Bukhari',
    disciplineAr: 'شروح الحديث وفقهه',
    disciplineEn: 'Hadith Commentary',
    sourceClass: 'S',
    editorOrInvestigator: 'محب الدين الخطيب (تصحيح وإشراف) / محمد فؤاد عبد الباقي (ترقيم)',
    publisher: 'دار المعرفة (بيروت) / الأصل: المطبعة السلفية (1379 هـ)',
    editionNote: '13 مجلدًا أساسيًا · الصفحات قيد المطابقة عند الاقتباس',
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M02', 'M05', 'M06', 'M07', 'M08'],
  },
  {
    id: 'WRK-004',
    scholarId: 'SCH-004',
    refId: 'REF-Q-002',
    titleAr: 'تفسير القرآن العظيم',
    titleEn: 'Tafsir al-Quran al-Azim',
    disciplineAr: 'التفسير بالمأثور (تصنيف فعلي T)',
    disciplineEn: 'Classical Quranic Exegesis (effective class T)',
    sourceClass: 'T',
    editorOrInvestigator: 'سامي بن محمد السلامة',
    publisher: 'دار طيبة للنشر والتوزيع (الرياض)',
    editionNote: 'الطبعة الثانية (1420 هـ / 1999 م) · 8 مجلدات · حُفظ المعرف REF-Q-002 منعًا للكسر',
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M02', 'M08'],
  },
  {
    id: 'WRK-005',
    scholarId: 'SCH-005',
    refId: 'REF-T-001',
    titleAr: 'الرعاية لحقوق الله',
    titleEn: 'Al-Riaya li-Huquq Allah',
    disciplineAr: 'محاسبة النفس والتزكية',
    disciplineEn: 'Self-Examination & Spiritual Psychology',
    sourceClass: 'T',
    editorOrInvestigator: 'د. عبد الحليم محمود / عبد القادر أحمد عطا (حسم طبعة واحدة قيد الاستكمال)',
    publisher: 'دار المعارف (القاهرة) / دار الكتب العلمية (بيروت)',
    editionNote: 'يلزم حسم سنة الطبعة المعتمدة ومطابقة الصفحات',
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M02'],
  },
  {
    id: 'WRK-006',
    scholarId: 'SCH-006',
    refId: 'REF-T-012',
    titleAr: 'الطب الروحاني (ضمن رسائل فلسفية)',
    titleEn: 'Al-Tibb al-Ruhani (Spiritual Medicine)',
    disciplineAr: 'الطب الأخلاقي وتاريخ دراسة النفس',
    disciplineEn: 'Classical Moral Medicine',
    sourceClass: 'T',
    editorOrInvestigator: 'بول كراوس (1939) / د. عبد اللطيف العبد (1978)',
    publisher: 'مطبعة الجامعة المصرية / مكتبة النهضة المصرية (القاهرة)',
    editionNote: 'الصفحات قيد المطابقة عند الاقتباس',
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M05'],
  },
  {
    id: 'WRK-007',
    scholarId: 'SCH-007',
    refId: 'REF-T-002',
    titleAr: 'مصالح الأبدان والأنفس',
    titleEn: 'Masalih al-Abdan wa al-Anfus',
    disciplineAr: 'الصحة النفسية الوقائية التراثية',
    disciplineEn: 'Classical Preventive Mental Health',
    sourceClass: 'T',
    editorOrInvestigator: 'مالك بدري ومصطفى عشوي (2004) / محمود المصري (2005)',
    publisher: 'مركز الملك فيصل للبحوث (الرياض) / معهد المخطوطات العربية وWHO EMRO (القاهرة)',
    editionNote: 'طبعتان محققتان معتمدتان · الصفحات قيد المطابقة',
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M05', 'M06'],
  },
  {
    id: 'WRK-008',
    scholarId: 'SCH-008',
    refId: 'REF-T-003',
    titleAr: 'تهذيب الأخلاق وتطهير الأعراق',
    titleEn: 'Tahdhib al-Akhlaq',
    disciplineAr: 'الأخلاق وفلسفة تهذيب النفس',
    disciplineEn: 'Moral Philosophy & Character Education',
    sourceClass: 'T',
    editorOrInvestigator: 'د. قسطنطين زريق',
    publisher: 'الجامعة الأمريكية في بيروت (AUB)',
    editionNote: 'طبعة محققة نقدية (1966 م) · الصفحات قيد المطابقة',
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M03', 'M08'],
  },
  {
    id: 'WRK-009',
    scholarId: 'SCH-009',
    refId: 'REF-T-013',
    titleAr: 'كتاب النفس (ضمن موسوعة الشفاء — الطبيعيات)',
    titleEn: 'Kitab al-Nafs (al-Shifa)',
    disciplineAr: 'فلسفة النفس والإدراك',
    disciplineEn: 'Classical Philosophy of Mind',
    sourceClass: 'T',
    editorOrInvestigator: 'د. إبراهيم مدكور (مراجعة) / جورج شحاتة قنواتي وسعيد زايد (تحقيق)',
    publisher: 'وزارة الثقافة المصرية (القاهرة)',
    editionNote: 'إصدارات 1959 / 1975 م · يلزم حسم إصدار واحد عند الاقتباس',
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01'],
  },
  {
    id: 'WRK-010',
    scholarId: 'SCH-010',
    refId: 'REF-T-004',
    titleAr: 'الأخلاق والسير في مداواة النفوس',
    titleEn: 'Al-Akhlaq wa al-Siyar',
    disciplineAr: 'التأمل السلوكي ومداواة النفوس',
    disciplineEn: 'Behavioral Reflection & Moral Insight',
    sourceClass: 'T',
    editorOrInvestigator: 'إيفا رياض (مراجعة عبد الحق التركماني) / طارق بن عبد الواحد',
    publisher: 'دار ابن حزم / دار ابن الجوزي',
    editionNote: 'يلزم حسم طبعة وسنة واحدة عند الاقتباس الحرفي',
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M03', 'M08'],
  },
  {
    id: 'WRK-011',
    scholarId: 'SCH-011',
    refId: 'REF-T-010',
    titleAr: 'المفردات في غريب القرآن',
    titleEn: 'Al-Mufradat fi Gharib al-Quran',
    disciplineAr: 'المعاجم القرآنية والدلالة اللغوية',
    disciplineEn: 'Quranic Lexicography',
    sourceClass: 'T',
    editorOrInvestigator: 'صفوان عدنان الداودي',
    publisher: 'دار القلم (دمشق) والدار الشامية (بيروت)',
    editionNote: 'الطبعة الأولى (1412 هـ / 1992 م) · الصفحات قيد المطابقة',
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M02', 'M10'],
  },
  {
    id: 'WRK-012',
    scholarId: 'SCH-012',
    refId: 'REF-T-005',
    titleAr: 'إحياء علوم الدين',
    titleEn: 'Ihya Ulum al-Din',
    disciplineAr: 'التزكية وتحليل القلب والسلوك',
    disciplineEn: 'Heart Psychology & Spiritual Discipline',
    sourceClass: 'T',
    editorOrInvestigator: 'اللجنة العلمية بمركز دار المنهاج للدراسات والتحقيق العلمي',
    publisher: 'دار المنهاج للنشر والتوزيع (جدة)',
    editionNote: 'الطبعة الأولى (1432 هـ / 2011 م) · 10 مجلدات · أحاديثه تُخرَّج مستقلًا',
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M02', 'M03'],
  },
  {
    id: 'WRK-013',
    scholarId: 'SCH-013',
    refId: 'REF-T-011',
    titleAr: 'لسان العرب',
    titleEn: 'Lisan al-Arab',
    disciplineAr: 'المعاجم اللغوية العربية',
    disciplineEn: 'Classical Arabic Lexicography',
    sourceClass: 'T',
    editorOrInvestigator: 'طبعة منقحة (ترتيب القافية حسب الجذر)',
    publisher: 'دار صادر (بيروت)',
    editionNote: '1414 هـ / 1994 م · 15 مجلدًا',
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M10'],
  },
  {
    id: 'WRK-014',
    scholarId: 'SCH-014',
    refId: 'REF-T-007',
    titleAr: 'إغاثة اللهفان في مصايد الشيطان',
    titleEn: 'Ighathat al-Lahfan fi Masayid al-Shaytan',
    disciplineAr: 'أمراض القلوب والوسوسة ومداواة النفس',
    disciplineEn: 'Heart Ailments & Intrusive Thoughts',
    sourceClass: 'T',
    editorOrInvestigator: 'محمد عزير شمس ومصطفى بن سعيد إيتيم (بإشراف بكر أبو زيد)',
    publisher: 'دار عالم الفوائد (مكة المكرمة) ومجمع الفقه الإسلامي (جدة)',
    editionNote: 'الطبعة الأولى (1432 هـ) · مجلدان (2)',
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M02', 'M05', 'M06'],
  },
  {
    id: 'WRK-015',
    scholarId: 'SCH-014',
    refId: 'REF-T-008',
    titleAr: 'مدارج السالكين بين منازل إياك نعبد وإياك نستعين',
    titleEn: 'Madarij al-Salikin',
    disciplineAr: 'السلوك والتزكية ومنازل القلب',
    disciplineEn: 'Spiritual Stations & Heart Refinement',
    sourceClass: 'T',
    editorOrInvestigator: 'محمد المعتصم بالله البغدادي',
    publisher: 'دار الكتاب العربي (بيروت)',
    editionNote: 'الطبعة الثالثة (1416 هـ / 1996 م) · 3 مجلدات',
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M02', 'M03', 'M08'],
  },
  {
    id: 'WRK-016',
    scholarId: 'SCH-015',
    refId: 'REF-T-009',
    titleAr: 'الموافقات في أصول الشريعة',
    titleEn: 'Al-Muwafaqat fi Usul al-Sharia',
    disciplineAr: 'أصول الفقه ومقاصد الشريعة ومراتب الأدلة',
    disciplineEn: 'Usul al-Fiqh & Epistemology',
    sourceClass: 'T',
    editorOrInvestigator: 'أبو عبيدة مشهور بن حسن آل سلمان (تقديم بكر أبو زيد)',
    publisher: 'دار ابن عفان (السعودية)',
    editionNote: 'الطبعة الأولى (1417 هـ / 1997 م) · 7 مجلدات',
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M08', 'M10'],
  },
  {
    id: 'WRK-017',
    scholarId: 'SCH-016',
    refId: 'REF-T-014',
    titleAr: 'مقدمة ابن خلدون',
    titleEn: 'The Muqaddimah of Ibn Khaldun',
    disciplineAr: 'العمران البشري والتربية وعلم الاجتماع التاريخي',
    disciplineEn: 'Historical Sociology & Education',
    sourceClass: 'T',
    editorOrInvestigator: 'د. عبد السلام الشدادي',
    publisher: 'بيت الفنون والعلوم والآداب (الدار البيضاء)',
    editionNote: 'الطبعة الأولى (2005 م) · 5 مجلدات',
    verificationStatus: 'partially_verified',
    relatedVolumeIds: ['M01', 'M04', 'M08'],
  },
];

function enrichWorkWithReaderMeta(work: ScholarWorkEntry): ScholarWorkEntry {
  const internalBook = INTERNAL_BOOK_BY_WORK_ID[work.id];
  const ref = REFERENCES_DB.find((r) => r.id === work.refId);
  const copyrightStatus =
    internalBook?.copyrightStatus ||
    work.copyrightStatus ||
    ref?.copyrightStatus ||
    (work.sourceClass === 'Q' || work.sourceClass === 'S' || work.sourceClass === 'T'
      ? 'public_domain'
      : 'copyrighted_protected');

  const textAvailability = internalBook
    ? internalBook.textAvailability
    : work.textAvailability || 'metadata_only';

  return {
    ...work,
    language: internalBook?.language || work.language || 'ar',
    copyrightStatus,
    textAvailability,
    hasInternalReaderContent: Boolean(internalBook),
    linkedArticleIds: internalBook?.linkedArticleIds || work.linkedArticleIds || [],
  };
}

export const SCHOLAR_WORKS_DB: ScholarWorkEntry[] = [
  ...BASE_SCHOLAR_WORKS_DB,
  ...SCHOLAR_WORKS_PHASE6_ADDITIONS,
].map(enrichWorkWithReaderMeta);

export const SCHOLAR_BY_ID: Record<string, ScholarEntry> = Object.fromEntries(
  SCHOLARS_DB.map((s) => [s.id, s])
);

export const WORK_BY_ID: Record<string, ScholarWorkEntry> = Object.fromEntries(
  SCHOLAR_WORKS_DB.map((w) => [w.id, w])
);

export const WORKS_BY_SCHOLAR_ID: Record<string, ScholarWorkEntry[]> = SCHOLARS_DB.reduce(
  (acc, s) => {
    acc[s.id] = SCHOLAR_WORKS_DB.filter((w) => w.scholarId === s.id);
    return acc;
  },
  {} as Record<string, ScholarWorkEntry[]>
);

export const SCHOLARS_BY_REF_ID: Record<string, ScholarEntry[]> = (() => {
  const map: Record<string, ScholarEntry[]> = {};
  for (const s of SCHOLARS_DB) {
    const allRefIds = [...s.primaryRefIds, ...(s.legacyRefIds || [])];
    for (const rid of allRefIds) {
      if (!map[rid]) map[rid] = [];
      if (!map[rid].some((existing) => existing.id === s.id)) {
        map[rid].push(s);
      }
    }
  }
  return map;
})();

export const WORKS_BY_REF_ID: Record<string, ScholarWorkEntry[]> = (() => {
  const map: Record<string, ScholarWorkEntry[]> = {};
  for (const w of SCHOLAR_WORKS_DB) {
    if (!map[w.refId]) map[w.refId] = [];
    if (!map[w.refId].some((existing) => existing.id === w.id)) {
      map[w.refId].push(w);
    }
  }
  return map;
})();

export function getReferenceForWork(work: ScholarWorkEntry) {
  return REFERENCES_DB.find((r) => r.id === work.refId);
}

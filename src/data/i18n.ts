import { EditorialStatus, LanguageCode, LanguageOption, SourceClass } from '../types/encyclopedia';

export const LANGUAGES: LanguageOption[] = [
  { code: 'ar', nativeName: 'العربية', englishName: 'Arabic', dir: 'rtl' },
  { code: 'en', nativeName: 'English', englishName: 'English', dir: 'ltr' },
  {
    code: 'fr',
    nativeName: 'Français',
    englishName: 'French',
    dir: 'ltr',
    contentNote: 'Interface traduite ; les textes encyclopédiques détaillés sont affichés en version de référence (arabe/anglais) en attendant la phase 5.',
  },
  {
    code: 'tr',
    nativeName: 'Türkçe',
    englishName: 'Turkish',
    dir: 'ltr',
    contentNote: 'Arayüz çevrildi; ayrıntılı ansiklopedi metinleri 5. aşama çevirisine kadar referans sürümde (İngilizce/Arapça) gösterilir.',
  },
  {
    code: 'de',
    nativeName: 'Deutsch',
    englishName: 'German',
    dir: 'ltr',
    contentNote: 'Oberfläche übersetzt; ausführliche Enzyklopädietexte erscheinen bis Phase 5 in der Referenzfassung (Englisch/Arabisch).',
  },
  {
    code: 'nl',
    nativeName: 'Nederlands',
    englishName: 'Dutch',
    dir: 'ltr',
    contentNote: 'Interface vertaald; uitgebreide encyclopedieteksten worden tot fase 5 in de referentieversie (Engels/Arabisch) getoond.',
  },
  {
    code: 'id',
    nativeName: 'Bahasa Indonesia',
    englishName: 'Indonesian',
    dir: 'ltr',
    contentNote: 'Antarmuka diterjemahkan; teks ensiklopedia lengkap ditampilkan dalam versi referensi (Inggris/Arab) hingga tahap 5.',
  },
  {
    code: 'it',
    nativeName: 'Italiano',
    englishName: 'Italian',
    dir: 'ltr',
    contentNote: 'Interfaccia tradotta; i testi enciclopedici estesi sono mostrati nella versione di riferimento (inglese/arabo) fino alla fase 5.',
  },
  {
    code: 'es',
    nativeName: 'Español',
    englishName: 'Spanish',
    dir: 'ltr',
    contentNote: 'Interfaz traducida; los textos enciclopédicos extensos se muestran en la versión de referencia (inglés/árabe) hasta la fase 5.',
  },
];

export interface UIStrings {
  brand: string;
  encyclopediaTitle: string;
  parentEncyclopedia: string;
  nav: {
    landing: string;
    foundation: string;
    volumes: string;
    scholars: string;
    references: string;
    methodology: string;
  };
  actions: {
    exploreVolumes: string;
    readCharter: string;
    openMenu: string;
    closeMenu: string;
    themeLight: string;
    themeDark: string;
    searchPlaceholder: string;
    clearSearch: string;
    exportSchema: string;
    bookmark: string;
    bookmarked: string;
    previous: string;
    next: string;
    backToIndex: string;
    openArticle: string;
    expandAll: string;
    collapseAll: string;
    readFullIntro: string;
    resumeReading: string;
  };
  sidebar: {
    indexTitle: string;
    bookmarks: string;
    noBookmarks: string;
    recentReading: string;
    quickJump: string;
    toolsTitle: string;
    articleOutline: string;
    sourceLegend: string;
    exportNote: string;
  };
  landing: {
    heroKicker: string;
    heroTitle: string;
    heroSubtitle: string;
    statsVolumes: string;
    statsBooks: string;
    statsEntries: string;
    statsSources: string;
    introHeading: string;
    introLead: string;
    pillarsHeading: string;
    pillarsLead: string;
    volumesHeading: string;
    volumesLead: string;
    relationsHeading: string;
    relationsLead: string;
    knightEthicsHeading: string;
    knightEthicsLead: string;
    openNote: string;
  };
  statusLabels: Record<EditorialStatus, string>;
  sourceLabels: Record<SourceClass, string>;
  misc: {
    volume: string;
    book: string;
    chapter: string;
    section: string;
    articlesCount: string;
    booksCount: string;
    allVolumes: string;
    allStatuses: string;
    allClasses: string;
    verified: string;
    editionPending: string;
    sampleArticleLabel: string;
    blueprintLabel: string;
    aiDisclaimer: string;
    clinicalSafetyTitle: string;
    clinicalSafetyBody: string;
    footerCopyright: string;
    footerNote: string;
    emptySearch: string;
    relatedTopics: string;
    referencesHeading: string;
    commonMistakes: string;
    faqHeading: string;
    boundariesHeading: string;
    templateHeading: string;
    continuityHeading: string;
    readingModeNote: string;
  };
}

const AR: UIStrings = {
  brand: 'الزاهد',
  encyclopediaTitle: 'موسوعة النفس والإنسان في الإسلام',
  parentEncyclopedia: 'موسوعة الزاهد الإسلامية الشاملة',
  nav: {
    landing: 'الرئيسية',
    foundation: 'التأسيس والدستور',
    volumes: 'فهرس المجلدات',
    scholars: 'كبار العلماء',
    references: 'المراجع والمكتبة',
    methodology: 'المنهج والتحرير',
  },
  actions: {
    exploreVolumes: 'تصفح المجلدات العشرة',
    readCharter: 'اقرأ الوثيقة التأسيسية',
    openMenu: 'فتح الفهرس الجانبي',
    closeMenu: 'إغلاق',
    themeLight: 'الوضع النهاري',
    themeDark: 'الوضع الليلي',
    searchPlaceholder: 'ابحث في المقالات والمجلدات والعلماء والمراجع...',
    clearSearch: 'مسح البحث',
    exportSchema: 'حفظ نسخة مرجعية للباحثين',
    bookmark: 'حفظ موضع القراءة',
    bookmarked: 'محفوظ في العلامات',
    previous: 'الصفحة السابقة',
    next: 'الصفحة التالية',
    backToIndex: 'العودة إلى الفهرس',
    openArticle: 'عرض الصفحة',
    expandAll: 'توسيع الكل',
    collapseAll: 'طي الكل',
    readFullIntro: 'قراءة المقدمة التأسيسية كاملة',
    resumeReading: 'متابعة القراءة',
  },
  sidebar: {
    indexTitle: 'الفهرس التفاعلي',
    bookmarks: 'العلامات المرجعية',
    noBookmarks: 'لا توجد صفحات محفوظة بعد.',
    recentReading: 'آخر قراءة',
    quickJump: 'انتقال سريع للمجلدات',
    toolsTitle: 'أدوات القراءة',
    articleOutline: 'عناصر الصفحة',
    sourceLegend: 'تصنيف المصادر',
    exportNote: 'بنية قابلة للسحب إلى المشروع الأم',
  },
  landing: {
    heroKicker: 'ضمن موسوعة الزاهد الإسلامية الشاملة',
    heroTitle: 'موسوعة النفس والإنسان في الإسلام',
    heroSubtitle:
      'مشروع معرفي موسوعي متكامل لدراسة الإنسان من جوانبه الروحية والنفسية والعقلية والسلوكية والتربوية والأسرية والاجتماعية، في ضوء القرآن الكريم والسنة الصحيحة والتراث الإسلامي الموثوق، والاستفادة النقدية من علوم النفس الحديثة.',
    statsVolumes: 'مجلدات موسوعية',
    statsBooks: 'كتابًا مصنفًا',
    statsEntries: 'موضوعًا معرفيًا',
    statsSources: 'مرجعًا مصنفًا',
    introHeading: 'المقدمة التأسيسية الرسمية',
    introLead: 'الرؤية الفكرية والروحية التي تحكم جميع مجلدات الموسوعة وصفحاتها.',
    pillarsHeading: 'فلسفة الزاهد وبناء الإنسان',
    pillarsLead: 'محاور فكرية تنعكس في بنية كل مجلد ومبحث، من تزكية الفرد إلى عمارة المجتمع.',
    volumesHeading: 'المجلدات العشرة للموسوعة',
    volumesLead: 'رحلة معرفية مرتبة من المجلد إلى الكتاب فالفصل فالمبحث والصفحة المعرفية.',
    relationsHeading: 'نموذج العلاقات الإنسانية وبناء المجتمع',
    relationsLead: 'معالجة مترابطة تبدأ من علاقة الإنسان بنفسه وربه وتتسع إلى الأسرة والآخر والمجتمع.',
    knightEthicsHeading: 'أخلاق الفارس الثمانية عشر',
    knightEthicsLead: 'النموذج السلوكي والتطبيقي للإنسان المسلم المتوازن والقوي والرحيم.',
    openNote: 'عمل معرفي مفتوح مجانًا ابتغاء وجه الله تعالى · خاضع للمراجعة البشرية المتخصصة قبل الاعتماد النهائي',
  },
  statusLabels: {
    blueprint: 'هيكل فقط',
    planned: 'مخطط هيكلي',
    draft: 'مسودة أولية',
    research: 'قيد البحث',
    researching: 'قيد البحث',
    editing: 'قيد التحرير',
    sharia_review: 'مراجعة شرعية',
    scientific_review: 'مراجعة علمية',
    language_review: 'مراجعة لغوية',
    approved: 'معتمد للنشر',
    published: 'منشور',
    needs_update: 'يحتاج تحديثًا',
  },
  sourceLabels: {
    Q: 'القرآن وعلومه',
    S: 'السنة وشروحها',
    T: 'التراث الإسلامي',
    P: 'النفس والطب الحديث',
    E: 'التربية والاجتماع',
    I: 'تحليل موسوعة الزاهد',
  },
  misc: {
    volume: 'المجلد',
    book: 'الكتاب',
    chapter: 'الفصل',
    section: 'المبحث',
    articlesCount: 'صفحة',
    booksCount: 'كتب',
    allVolumes: 'جميع المجلدات',
    allStatuses: 'جميع الحالات',
    allClasses: 'جميع التصنيفات',
    verified: 'مصدر معروف وموثق العنوان',
    editionPending: 'تحتاج إلى تحقق للطبعة والصفحة',
    sampleArticleLabel: 'نموذج تحريري تأسيسي',
    blueprintLabel: 'بطاقة تأسيسية للصفحة',
    aiDisclaimer:
      'تنبيه منهجي: إعداد المسودات بالذكاء الاصطناعي لا يعادل اعتمادًا من متخصص شرعي أو طبي أو نفسي، ولا تقدم الموسوعة تشخيصًا طبيًا أو بديلًا عن العلاج المتخصص.',
    clinicalSafetyTitle: 'تنبيه سلامة ورعاية متخصصة',
    clinicalSafetyBody:
      'هذا المحتوى تثقيفي وتوعوي، ولا يُغني عن التقييم الطبي أو النفسي المتخصص. إذا كانت هناك مخاطر فورية على سلامتك أو سلامة الآخرين، فاطلب المساعدة العاجلة من خدمات الطوارئ أو جهة الرعاية المختصة في بلدك.',
    footerCopyright: 'موسوعة الزاهد الإسلامية الشاملة — موسوعة النفس والإنسان في الإسلام',
    footerNote: 'عمل معرفي مفتوح يُقدَّم مجانًا ابتغاء وجه الله تعالى.',
    emptySearch: 'لم يتم العثور على نتائج مطابقة لبحثك.',
    relatedTopics: 'الموضوعات المرتبطة والإحالات',
    referencesHeading: 'المراجع المعتمدة',
    commonMistakes: 'الأخطاء والمفاهيم الشائعة',
    faqHeading: 'الأسئلة المتكررة',
    boundariesHeading: 'الحدود الفاصلة بين الموضوعات المتشابهة',
    templateHeading: 'قالب الصفحة المعرفية (١٥ عنصرًا)',
    continuityHeading: 'مسيرة البناء ومراحل الإنجاز',
    readingModeNote: 'وضع القراءة العربية المستقل',
  },
};

const EN: UIStrings = {
  brand: 'ZAHED',
  encyclopediaTitle: 'Human & Psychology Encyclopedia in Islam',
  parentEncyclopedia: 'Zahed Comprehensive Islamic Encyclopedia',
  nav: {
    landing: 'Home',
    foundation: 'Charter',
    volumes: 'Volumes',
    scholars: 'Scholars',
    references: 'References',
    methodology: 'Methodology',
  },
  actions: {
    exploreVolumes: 'Explore Ten Volumes',
    readCharter: 'Read Foundation Charter',
    openMenu: 'Open Index Drawer',
    closeMenu: 'Close',
    themeLight: 'Day Mode',
    themeDark: 'Night Mode',
    searchPlaceholder: 'Search articles, volumes, scholars, or references...',
    clearSearch: 'Clear',
    exportSchema: 'Download Archive Copy',
    bookmark: 'Save Bookmark',
    bookmarked: 'Bookmarked',
    previous: 'Previous Page',
    next: 'Next Page',
    backToIndex: 'Back to Index',
    openArticle: 'Open Page',
    expandAll: 'Expand All',
    collapseAll: 'Collapse All',
    readFullIntro: 'Read Full Founding Introduction',
    resumeReading: 'Resume Reading',
  },
  sidebar: {
    indexTitle: 'Interactive Index',
    bookmarks: 'Bookmarks',
    noBookmarks: 'No saved pages yet.',
    recentReading: 'Last Read',
    quickJump: 'Quick Volume Jump',
    toolsTitle: 'Reading Tools',
    articleOutline: 'Page Structure',
    sourceLegend: 'Source Classes',
    exportNote: 'Portable architecture for parent repository',
  },
  landing: {
    heroKicker: 'Within Zahed Comprehensive Islamic Encyclopedia',
    heroTitle: 'Human & Psychology Encyclopedia in Islam',
    heroSubtitle:
      'An integrated scholarly reference studying the human being across spiritual, psychological, cognitive, behavioral, educational, family, and social dimensions—grounded in the Quran, authentic Sunnah, reliable Islamic heritage, and critical engagement with modern psychology.',
    statsVolumes: 'Core Volumes',
    statsBooks: 'Structured Books',
    statsEntries: 'Indexed Topics',
    statsSources: 'Cited References',
    introHeading: 'Official Founding Introduction',
    introLead: 'The intellectual and spiritual vision guiding every volume and page.',
    pillarsHeading: 'Zahed Philosophy & Human Building',
    pillarsLead: 'Core themes reflected across all volumes, from individual purification to civic flourishing.',
    volumesHeading: 'The Ten Volumes',
    volumesLead: 'An ordered scholarly journey from Volume to Book, Chapter, Section, and reading page.',
    relationsHeading: 'Human Relations & Society Model',
    relationsLead: 'An interconnected framework moving from self and Creator toward family, neighbor, and society.',
    knightEthicsHeading: 'The Eighteen Knightly Ethics',
    knightEthicsLead: 'A practical behavioral model for a balanced, principled, strong, and compassionate Muslim.',
    openNote: 'Open knowledge offered freely · Subject to human specialist review prior to final publication',
  },
  statusLabels: {
    blueprint: 'Blueprint Only',
    planned: 'Blueprint',
    draft: 'Initial Draft',
    research: 'In Research',
    researching: 'Researching',
    editing: 'In Editing',
    sharia_review: 'Sharia Review',
    scientific_review: 'Scientific Review',
    language_review: 'Language Review',
    approved: 'Approved',
    published: 'Published',
    needs_update: 'Needs Update',
  },
  sourceLabels: {
    Q: 'Quran & Sciences',
    S: 'Sunnah & Commentary',
    T: 'Islamic Heritage',
    P: 'Modern Psychology & Medicine',
    E: 'Education & Sociology',
    I: 'Zahed Editorial Analysis',
  },
  misc: {
    volume: 'Volume',
    book: 'Book',
    chapter: 'Chapter',
    section: 'Section',
    articlesCount: 'entries',
    booksCount: 'books',
    allVolumes: 'All Volumes',
    allStatuses: 'All Statuses',
    allClasses: 'All Source Classes',
    verified: 'Established Title & Author',
    editionPending: 'Edition & Page Verification Needed',
    sampleArticleLabel: 'Foundational Sample Entry',
    blueprintLabel: 'Article Blueprint Card',
    aiDisclaimer:
      'Methodological Notice: AI-assisted drafting does not replace review by qualified Islamic, psychological, or medical specialists. This encyclopedia never provides personal diagnosis or replaces clinical care.',
    clinicalSafetyTitle: 'Educational & Safety Notice',
    clinicalSafetyBody:
      "This content is educational and does not replace professional medical or psychological assessment. If there is an immediate risk to your safety or someone else's safety, seek urgent help from local emergency services or an appropriate healthcare provider.",
    footerCopyright: 'Zahed Comprehensive Islamic Encyclopedia — Human & Psychology Encyclopedia',
    footerNote: 'An open scholarly reference offered freely for the benefit of humanity.',
    emptySearch: 'No entries matched your current search criteria.',
    relatedTopics: 'Related Topics & Cross-References',
    referencesHeading: 'Approved References',
    commonMistakes: 'Common Misconceptions',
    faqHeading: 'Frequently Asked Questions',
    boundariesHeading: 'Conceptual Boundaries Matrix',
    templateHeading: 'Knowledge Page Template (15 Elements)',
    continuityHeading: 'Continuity Report & Implementation Phases',
    readingModeNote: 'Independent English Reading Mode',
  },
};

function makeLatinOverride(base: UIStrings, overrides: Partial<UIStrings>): UIStrings {
  return {
    ...base,
    ...overrides,
    nav: { ...base.nav, ...(overrides.nav || {}) },
    actions: { ...base.actions, ...(overrides.actions || {}) },
    sidebar: { ...base.sidebar, ...(overrides.sidebar || {}) },
    landing: { ...base.landing, ...(overrides.landing || {}) },
    misc: { ...base.misc, ...(overrides.misc || {}) },
  };
}

export const UI_STRINGS: Record<LanguageCode, UIStrings> = {
  ar: AR,
  en: EN,
  fr: makeLatinOverride(EN, {
    encyclopediaTitle: "Encyclopédie de l'Humain et de la Psychologie en Islam",
    parentEncyclopedia: 'Encyclopédie Islamique Complète Zahed',
    nav: {
      landing: 'Accueil',
      foundation: 'Charte',
      volumes: 'Volumes',
      scholars: 'Savants',
      references: 'Références',
      methodology: 'Méthodologie',
    },
    actions: {
      ...EN.actions,
      exploreVolumes: 'Explorer les dix volumes',
      readCharter: 'Lire la charte fondatrice',
      searchPlaceholder: 'Rechercher par titre, code ou terme...',
      themeLight: 'Mode jour',
      themeDark: 'Mode nuit',
      closeMenu: 'Fermer',
    },
    landing: {
      ...EN.landing,
      heroTitle: "Encyclopédie de l'Humain et de la Psychologie en Islam",
      volumesHeading: 'Architecture des dix volumes',
      relationsHeading: 'Modèle des relations humaines et sociales',
    },
  }),
  tr: makeLatinOverride(EN, {
    encyclopediaTitle: "İslam'da İnsan ve Psikoloji Ansiklopedisi",
    parentEncyclopedia: 'Zahed Kapsamlı İslam Ansiklopedisi',
    nav: {
      landing: 'Ana Sayfa',
      foundation: 'Tüzük',
      volumes: 'Ciltler',
      scholars: 'Âlimler',
      references: 'Kaynaklar',
      methodology: 'Metodoloji',
    },
    actions: {
      ...EN.actions,
      exploreVolumes: 'On Cildi Keşfet',
      readCharter: 'Kuruluş Belgesini Oku',
      searchPlaceholder: 'Başlık, kod veya terim ara...',
      themeLight: 'Gündüz Modu',
      themeDark: 'Gece Modu',
      closeMenu: 'Kapat',
    },
    landing: {
      ...EN.landing,
      heroTitle: "İslam'da İnsan ve Psikoloji Ansiklopedisi",
      volumesHeading: 'On Cildin Bilimsel Yapısı',
    },
  }),
  de: makeLatinOverride(EN, {
    encyclopediaTitle: 'Enzyklopädie des Menschen und der Psychologie im Islam',
    parentEncyclopedia: 'Umfassende Islamische Enzyklopädie Zahed',
    nav: {
      landing: 'Startseite',
      foundation: 'Charta',
      volumes: 'Bände',
      scholars: 'Gelehrte',
      references: 'Quellen',
      methodology: 'Methodik',
    },
    actions: {
      ...EN.actions,
      exploreVolumes: 'Zehn Bände erkunden',
      readCharter: 'Gründungscharta lesen',
      searchPlaceholder: 'Nach Titel, Code oder Begriff suchen...',
      themeLight: 'Tagmodus',
      themeDark: 'Nachtmodus',
      closeMenu: 'Schließen',
    },
    landing: {
      ...EN.landing,
      heroTitle: 'Enzyklopädie des Menschen und der Psychologie im Islam',
      volumesHeading: 'Aufbau der zehn Bände',
    },
  }),
  nl: makeLatinOverride(EN, {
    encyclopediaTitle: 'Encyclopedie van Mens en Psychologie in de Islam',
    parentEncyclopedia: 'Uitgebreide Islamitische Encyclopedie Zahed',
    nav: {
      landing: 'Home',
      foundation: 'Handvest',
      volumes: 'Delen',
      scholars: 'Geleerden',
      references: 'Bronnen',
      methodology: 'Methodologie',
    },
    actions: {
      ...EN.actions,
      exploreVolumes: 'Verken tien delen',
      readCharter: 'Lees het handvest',
      searchPlaceholder: 'Zoek op titel, code of term...',
      themeLight: 'Dagmodus',
      themeDark: 'Nachtmodus',
      closeMenu: 'Sluiten',
    },
    landing: {
      ...EN.landing,
      heroTitle: 'Encyclopedie van Mens en Psychologie in de Islam',
    },
  }),
  id: makeLatinOverride(EN, {
    encyclopediaTitle: 'Ensiklopedia Manusia & Psikologi dalam Islam',
    parentEncyclopedia: 'Ensiklopedia Islam Komprehensif Zahed',
    nav: {
      landing: 'Beranda',
      foundation: 'Piagam',
      volumes: 'Jilid',
      scholars: 'Ulama',
      references: 'Referensi',
      methodology: 'Metodologi',
    },
    actions: {
      ...EN.actions,
      exploreVolumes: 'Jelajahi Sepuluh Jilid',
      readCharter: 'Baca Piagam Pendirian',
      searchPlaceholder: 'Cari judul, kode, atau istilah...',
      themeLight: 'Mode Siang',
      themeDark: 'Mode Malam',
      closeMenu: 'Tutup',
    },
    landing: {
      ...EN.landing,
      heroTitle: 'Ensiklopedia Manusia & Psikologi dalam Islam',
    },
  }),
  it: makeLatinOverride(EN, {
    encyclopediaTitle: "Enciclopedia dell'Uomo e della Psicologia nell'Islam",
    parentEncyclopedia: 'Enciclopedia Islamica Completa Zahed',
    nav: {
      landing: 'Home',
      foundation: 'Carta',
      volumes: 'Volumi',
      scholars: 'Studiosi',
      references: 'Fonti',
      methodology: 'Metodologia',
    },
    actions: {
      ...EN.actions,
      exploreVolumes: 'Esplora i dieci volumi',
      readCharter: 'Leggi la carta fondativa',
      searchPlaceholder: 'Cerca per titolo, codice o termine...',
      themeLight: 'Modalità giorno',
      themeDark: 'Modalità notte',
      closeMenu: 'Chiudi',
    },
    landing: {
      ...EN.landing,
      heroTitle: "Enciclopedia dell'Uomo e della Psicologia nell'Islam",
    },
  }),
  es: makeLatinOverride(EN, {
    encyclopediaTitle: 'Enciclopedia del Ser Humano y la Psicología en el Islam',
    parentEncyclopedia: 'Enciclopedia Islámica Integral Zahed',
    nav: {
      landing: 'Inicio',
      foundation: 'Carta',
      volumes: 'Volúmenes',
      scholars: 'Sabios',
      references: 'Referencias',
      methodology: 'Metodología',
    },
    actions: {
      ...EN.actions,
      exploreVolumes: 'Explorar diez volúmenes',
      readCharter: 'Leer carta fundacional',
      searchPlaceholder: 'Buscar por título, código o término...',
      themeLight: 'Modo día',
      themeDark: 'Modo noche',
      closeMenu: 'Cerrar',
    },
    landing: {
      ...EN.landing,
      heroTitle: 'Enciclopedia del Ser Humano y la Psicología en el Islam',
    },
  }),
};

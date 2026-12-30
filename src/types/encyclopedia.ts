export type LanguageCode =
  | 'ar'
  | 'en'
  | 'fr'
  | 'tr'
  | 'de'
  | 'nl'
  | 'id'
  | 'it'
  | 'es';

export type Direction = 'rtl' | 'ltr';

export type AppView =
  | 'landing'
  | 'foundation'
  | 'volumes'
  | 'scholars'
  | 'references'
  | 'methodology';

export type EditorialStatus =
  | 'blueprint'
  | 'planned'
  | 'draft'
  | 'research'
  | 'researching'
  | 'editing'
  | 'sharia_review'
  | 'scientific_review'
  | 'language_review'
  | 'approved'
  | 'published'
  | 'needs_update';

export type ReferenceVerificationStatus =
  | 'verified'
  | 'partially_verified'
  | 'unverified'
  | 'needs_review'
  | 'needs_verification'
  | 'invalid'
  | 'edition_pending';

export type ReviewStatus =
  | 'not_started'
  | 'pending_sharia'
  | 'pending_scientific'
  | 'pending_linguistic'
  | 'reviewed'
  | 'approved';

export type DataVerificationStatus =
  | 'structural_only'
  | 'source_pending'
  | 'partially_verified'
  | 'verified';

export type EntryRole =
  | 'foundational'
  | 'applied'
  | 'reference'
  | 'index';

export type SourceClass = 'Q' | 'S' | 'T' | 'P' | 'E' | 'I';

export type SourceCategory =
  | 'quran_text'
  | 'sunnah_collection'
  | 'hadith_commentary'
  | 'tafsir_heritage'
  | 'usul_al_fiqh'
  | 'arabic_lexicon'
  | 'classical_heritage'
  | 'academic_peer_reviewed'
  | 'academic_clinical'
  | 'general_scientific'
  | 'internal_editorial';

export type M01ReadinessStatus =
  | 'source_ready'
  | 'source_partial'
  | 'source_blocked'
  | 'research_required';

export type SpecialistReviewType =
  | 'sharia'
  | 'psychology'
  | 'medical'
  | 'educational'
  | 'social'
  | 'historical'
  | 'linguistic'
  | 'documentation'
  | 'ip';

export type SpecialistReviewDecision =
  | 'pending'
  | 'changes_requested'
  | 'approved_with_notes'
  | 'approved';

export interface ReviewRecord {
  articleId: string;
  reviewType: SpecialistReviewType;
  labelAr: string;
  status: 'not_started' | 'assigned' | 'in_review' | 'completed';
  reviewerName?: string;
  reviewDate?: string;
  notes?: string;
  requiredEdits?: string[];
  decision: SpecialistReviewDecision;
}

export interface DraftEvaluationReport {
  articleId: string;
  evaluatedAt: string;
  evaluatedByAr: string;
  rewrittenAutomatically: boolean;
  overallStatusAr: string;
  strengthsAr: string[];
  scientificGapsAr: string[];
  shariaGapsAr: string[];
  citationGapsAr: string[];
  terminologyGapsAr: string[];
  editorialVsScripturalNotesAr: string[];
  compassAlignmentAr: {
    zuhd: string;
    chivalry: string;
    mercyAndDignity: string;
  };
  requiredActionsBeforeReviewAr: string[];
}

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  dir: Direction;
  contentNote?: string;
}

export interface ArticleBlueprint {
  id: string; // Immutable ID e.g., M01.B01.C01.S01.A01
  volumeId: string;
  bookId: string;
  parentId?: string; // Parent section/chapter/book reference
  partCode?: string; // e.g., P01
  partTitleAr?: string;
  partTitleEn?: string;
  chapterCode: string; // e.g., C01
  chapterTitleAr?: string;
  chapterTitleEn?: string;
  sectionCode: string; // e.g., S01
  sectionTitleAr?: string;
  sectionTitleEn?: string;
  order: number;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  sourceClasses: SourceClass[];
  status: EditorialStatus;
  reviewStatus?: ReviewStatus;
  verificationStatus?: DataVerificationStatus;
  role?: EntryRole;
  needsExpansion?: boolean;
  referenceIds?: string[];
  relatedIds: string[];
  hasFullSample?: boolean;
  tagsAr: string[];
  tagsEn: string[];
  keywordsAr?: string[];
  keywordsEn?: string[];
  ethicalDimensions?: string[];
  zuhdPrinciples?: string[];
  compassionPrinciples?: string[];
  humanDignityLinks?: string[];
  ethicalApplications?: string[];
  statusHistory?: StatusHistoryEntry[];
  createdAt?: string;
  version: string;
  updatedAt: string;
}

export interface StatusHistoryEntry {
  status: EditorialStatus;
  date: string;
  noteAr: string;
  noteEn: string;
}

export interface EthicalPrincipleNode {
  id: string;
  category: 'zuhd' | 'knight_ethics' | 'compassion' | 'dignity';
  order: number;
  titleAr: string;
  titleEn: string;
  definitionAr: string;
  definitionEn: string;
  sourceNature: 'editorial_vision' | 'ethics_frame' | 'human_dignity_rule';
  sourceNoteAr: string;
  sourceNoteEn: string;
  existingRefNum?: number;
}

export interface ArticleEthicalBinding {
  articleId: string;
  ethicalDimensions?: string[];
  zuhdPrinciples?: string[];
  compassionPrinciples?: string[];
  humanDignityLinks?: string[];
  ethicalApplications?: string[];
  rationaleAr: string;
  rationaleEn: string;
}

export interface HeavyEntryAuditItem {
  articleId: string;
  titleAr: string;
  locationLabel: string;
  assessment: 'split_recommended' | 'keep_and_expand_sections';
  assessmentAr: string;
  rationaleAr: string;
  proposedSubtopics: {
    suggestedId: string;
    titleAr: string;
    scopeAr: string;
  }[];
  relatedIds: string[];
  ethicalIds: string[];
  requiredSources: {
    q: string;
    s: string;
    t: string;
    p: string;
    e: string;
  };
  decidedNowAr: string;
  needsLaterResearchAr: string;
  sensitivityGuardrailsAr?: string[];
  phase4DecisionAr?: string;
}

export interface M01SourceMapEntry {
  articleId: string;
  bookId: string;
  titleAr: string;
  titleEn: string;
  scholarlyGoalAr: string;
  centralQuestionAr: string;
  quranNeedsAr: string;
  sunnahNeedsAr: string;
  heritageNeedsAr: string;
  modernNeedsAr: string;
  matchedRefIds: string[];
  missingRefsAr: string;
  reviewTypesAr: string[];
  needsComparativeTreatment: boolean;
  readinessStatus: M01ReadinessStatus;
  legacyPhase3Status?: 'draft_pending_review' | 'ready_for_research' | 'needs_sources_first';
  prevId: string | null;
  nextId: string | null;
}

export interface M01B01AuthoringPlanItem {
  articleId: string;
  titleAr: string;
  readOrder: number;
  coreIdeaAr: string;
  introOutlineAr: string;
  sectionsAr: string[];
  requiredEvidenceAr: string;
  modernStudiesAr: string;
  comparativeAnalysisAr: string;
  zahedEditorialViewAr: string;
  practicalApplicationsAr: string;
  commonMistakesAr: string[];
  questionsToAnswerAr: string[];
  refIds: string[];
  requiredReviewsAr: string[];
  openQuestionsAr: string;
}

export interface SectionNode {
  id: string; // e.g., M01.B01.C01.S01
  chapterId: string;
  code: string;
  titleAr: string;
  titleEn: string;
  articles: ArticleBlueprint[];
}

export interface ChapterNode {
  id: string; // e.g., M01.B01.C01
  bookId: string;
  code: string;
  titleAr: string;
  titleEn: string;
  sections: SectionNode[];
}

export interface BookNode {
  id: string; // e.g., M01.B01
  volumeId: string;
  partCode?: string;
  partTitleAr?: string;
  partTitleEn?: string;
  order: number;
  titleAr: string;
  titleEn: string;
  purposeAr: string;
  purposeEn: string;
  articles: ArticleBlueprint[];
  chapters?: ChapterNode[];
}

export interface PartNode {
  id: string; // e.g., M01.P01
  volumeId: string;
  code: string;
  titleAr: string;
  titleEn: string;
  books: BookNode[];
}

export interface VolumeNode {
  id: string; // e.g., M01
  order: number;
  roman: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  books: BookNode[];
  parts?: PartNode[];
}

export interface ArticleSectionBlock {
  key: string;
  headingAr: string;
  headingEn: string;
  bodyAr: string;
  bodyEn: string;
  bulletsAr?: string[];
  bulletsEn?: string[];
  epistemicTag?: SourceClass;
  citationIds?: string[];
}

export interface FullArticleContent {
  articleId: string;
  lastRevisedAt?: string;
  publicationStatus?: 'draft' | 'published';
  internalPublishedAt?: string;
  internalReviewPassed?: boolean;
  secondReviewSummaryAr?: string;
  secondReviewSummaryEn?: string;
  secondReviewFixesAr?: string[];
  secondReviewFixesEn?: string[];
  openVerificationItemsAr?: string[];
  openVerificationItemsEn?: string[];
  linkedWorkIds?: string[];
  editorialNoteAr?: string;
  editorialNoteEn?: string;
  reviewNoteAr?: string;
  reviewNoteEn?: string;
  sections: ArticleSectionBlock[];
  faqsAr: { q: string; a: string }[];
  faqsEn: { q: string; a: string }[];
  misconceptionsAr: string[];
  misconceptionsEn: string[];
  refIds: string[];
  qualityProfileV39?: {
    encyclopedicType: 'foundational' | 'major' | 'subtopic' | 'focused' | 'intro_definition';
    importanceAr: string;
    importanceEn: string;
    scopeAr: string;
    scopeEn: string;
    targetMinWords: number;
    targetMaxWords: number | null;
    sizeRationaleAr: string;
    sizeRationaleEn: string;
  };
  contentByLang?: Partial<
    Record<
      LanguageCode,
      {
        status: 'original_reference' | 'independent_authored' | 'translation_draft' | 'reviewed';
        humanReviewed: boolean;
        sourceAnchorLang?: 'ar';
        sectionsRef?: string;
      }
    >
  >;
}

export interface InternalPublicationAudit {
  articleId: string;
  bookId: string;
  cycleCompletedAt: string;
  cycleStepsCompleted: number; // out of 16 documented internal steps
  secondReviewPassed: boolean;
  publicationLevel: 'internal_editorial_published' | 'draft_pending_fix';
  humanSpecialistReviewCompleted: false; // Strictly false until real human reviewers sign off
  checkedItemsAr: string[];
  checkedItemsEn: string[];
  fixesMadeAr: string[];
  fixesMadeEn: string[];
  openVerificationItemsAr: string[];
  openVerificationItemsEn: string[];
}

export type CopyrightStatus =
  | 'public_domain'
  | 'open_license'
  | 'authorized_permission'
  | 'copyrighted_protected';

export type CopyrightNormalizedStatus =
  | 'public_domain_verified'
  | 'licensed'
  | 'permission_granted'
  | 'copyrighted'
  | 'unknown'
  | 'needs_verification';

export type LibraryContentKind =
  | 'legal_full_text'
  | 'original_summary'
  | 'zahed_study';

export type TextAvailability =
  | 'full_text_available'
  | 'curated_public_domain_text'
  | 'editorial_study_only'
  | 'metadata_only';

export type ScholarCategory =
  | 'classical_islamic'
  | 'modern_psychology'
  | 'contemporary_research'
  | 'modern_academic'
  | 'institutional';

export interface BookPageNode {
  id: string;
  digitalLocation: number; // 1-indexed internal digital reader position (NOT print page)
  printPageRef?: string; // Explicitly noted only if verified; otherwise undefined
  headingAr: string;
  headingEn: string;
  contentType: 'public_domain_excerpt' | 'editorial_study' | 'bibliographic_note' | 'conceptual_analysis';
  textLang: 'ar' | 'en';
  bodyAr: string;
  bodyEn: string;
  quoteOriginalAr?: string;
  quoteNoteAr?: string;
  quoteNoteEn?: string;
  relatedArticleIds?: string[];
  citationRefIds?: string[];
}

export interface BookChapterNode {
  id: string;
  partLabelAr?: string;
  partLabelEn?: string;
  chapterNum: number;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  pages: BookPageNode[];
}

export interface LibraryBookContent {
  workId: string;
  scholarId: string;
  refId: string;
  language: 'ar' | 'en' | 'de' | 'fr' | 'ru' | 'multi';
  copyrightStatus: CopyrightStatus;
  copyrightNormalized?: CopyrightNormalizedStatus;
  textAvailability: TextAvailability;
  contentKind?: LibraryContentKind;
  editionRightsNoteAr?: string;
  editionRightsNoteEn?: string;
  coverageNoticeAr: string;
  coverageNoticeEn: string;
  editionDisplayAr: string;
  editionDisplayEn: string;
  verificationNoteAr: string;
  verificationNoteEn: string;
  chapters: BookChapterNode[];
  linkedArticleIds: string[];
  keywordsAr: string[];
  keywordsEn: string[];
}

export interface ScholarEntry {
  id: string; // Immutable ID e.g., SCH-001
  parentMergeKey: string; // Stable key for future merge into parent Zahed Scholar Library
  category: ScholarCategory;
  nameAr: string;
  nameEn: string;
  fullNameAr: string;
  fullNameEn: string;
  birthAr: string;
  birthEn: string;
  deathAr: string;
  deathEn: string;
  centuryAh?: number;
  eraLabelAr?: string;
  eraLabelEn?: string;
  regionAr: string;
  regionEn: string;
  disciplinesAr: string[];
  disciplinesEn: string[];
  bioAr: string;
  bioEn: string;
  editorialNoteAr?: string;
  editorialNoteEn?: string;
  agreementDivergenceAr?: string; // Explicit balance note for modern psychological schools
  agreementDivergenceEn?: string;
  workIds: string[];
  primaryRefIds: string[];
  legacyRefIds?: string[];
  verificationStatus: ReferenceVerificationStatus;
  relatedVolumeIds: string[];
}

export interface ScholarWorkEntry {
  id: string; // Immutable ID e.g., WRK-001
  scholarId: string;
  refId: string; // Exact link to REFERENCES_DB entry
  titleAr: string;
  titleEn: string;
  disciplineAr: string;
  disciplineEn: string;
  sourceClass: SourceClass; // Effective epistemic class (Q/S/T/P/E/I)
  language?: 'ar' | 'en' | 'de' | 'fr' | 'ru' | 'multi';
  copyrightStatus?: CopyrightStatus;
  textAvailability?: TextAvailability;
  hasInternalReaderContent?: boolean;
  publicationYear?: string;
  editorOrInvestigator?: string;
  publisher?: string;
  editionNote?: string;
  verificationStatus: ReferenceVerificationStatus;
  relatedVolumeIds: string[];
  linkedArticleIds?: string[];
}

export interface ReferenceEntry {
  id: string;
  sourceClass: SourceClass;
  effectiveSourceClass?: SourceClass;
  sourceCategory?: SourceCategory;
  copyrightStatus?: CopyrightStatus;
  copyrightNormalized?: CopyrightNormalizedStatus;
  translatorOrNote?: string;
  linkedScholarIds?: string[];
  linkedWorkIds?: string[];
  isInternalDocument?: boolean;
  isUmbrellaEntry?: boolean;
  splitIntoIds?: string[];
  sourceMismatchNoteAr?: string;
  sourceMismatchNoteEn?: string;
  authorAr: string;
  authorEn: string;
  titleAr: string;
  titleEn: string;
  disciplineAr: string;
  disciplineEn: string;
  publisherNoteAr: string;
  publisherNoteEn: string;
  verificationStatus: ReferenceVerificationStatus;
  publisherVerified?: string;
  editorOrInvestigator?: string;
  editionVerified?: string;
  yearVerified?: string;
  volumesCount?: string;
  numberingSystem?: string;
  isbnOrIdentifier?: string;
  catalogUrl?: string;
  auditNoteAr?: string;
  auditNoteEn?: string;
  auditedAt?: string;
  rightsNoteAr: string;
  rightsNoteEn: string;
  relatedVolumeIds: string[];
}

export interface BoundaryComparison {
  id: string;
  titleAr: string;
  titleEn: string;
  conceptAAr: string;
  conceptAEn: string;
  conceptBAr: string;
  conceptBEn: string;
  distinctionAr: string;
  distinctionEn: string;
  primaryArticleId: string;
  crossRefIds: string[];
}

export interface OverlapMatrixEntry {
  id: string;
  topicAAr: string;
  topicAEn: string;
  topicBAr: string;
  topicBEn: string;
  similarityAr: string;
  similarityEn: string;
  differenceAr: string;
  differenceEn: string;
  primaryArticleId: string;
  appliedArticleId: string;
  linkingRuleAr: string;
  linkingRuleEn: string;
}

export interface StewardshipAxisItem {
  id: string;
  titleAr: string;
  titleEn: string;
  scopeAr: string;
  scopeEn: string;
  articleIds: string[];
}

export interface RelationNode {
  order: number;
  id: string;
  titleAr: string;
  titleEn: string;
  sphere: 'self' | 'family' | 'society';
  focusAr: string;
  focusEn: string;
  linkedVolumes: string[];
}

export interface VolumeStatsSummary {
  id: string;
  parts: number;
  books: number;
  chapters: number;
  sections: number;
  articles: number;
  blueprintOnly: number;
  drafted: number;
  inReview: number;
  approved: number;
  published: number;
  needsExpansion: number;
  crossLinks: number;
}

export interface EncyclopediaStats {
  volumes: number;
  books: number;
  parts: number;
  chapters: number;
  sections: number;
  articles: number;
  blueprintOnly: number;
  drafted: number;
  editing: number;
  inReview: number;
  approved: number;
  published: number;
  needsExpansion: number;
  references: number;
  externalReferences: number;
  internalReferences: number;
  scholarsCount: number;
  classicalScholarsCount: number;
  modernPsychologyScholarsCount: number;
  contemporaryResearchersCount: number;
  institutionsCount: number;
  scholarWorksCount: number;
  internalFullTextBooksCount: number;
  curatedPublicDomainBooksCount: number;
  editorialStudyBooksCount: number;
  metadataOnlyBooksCount: number;
  internalPublishedArticles: number;
  m01B01PublishedCount: number;
  m01B03AuthoredCount: number;
  m01B03PublishedCount: number;
  m01TotalCount: number;
  m01AuthoredCount: number;
  m01PublishedCount: number;
  m02TotalCount: number;
  m02AuthoredCount: number;
  m02B01AuthoredCount: number;
  m02B01TotalCount: number;
  totalWordsAr: number;
  totalWordsEn: number;
  legalFullTextBooksCount: number;
  originalSummaryBooksCount: number;
  zahedStudyBooksCount: number;
  verifiedReferences: number;
  partiallyVerifiedReferences: number;
  needsVerificationReferences: number;
  invalidReferences: number;
  misclassifiedFixedReferences: number;
  m01Readiness: {
    source_ready: number;
    source_partial: number;
    source_blocked: number;
    research_required: number;
  };
  researchingOrEditing: number;
  ethicalCompassLinks: number;
  crossLinks: number;
  overlaps: number;
  sampleDrafts: number;
  perVolume: VolumeStatsSummary[];
}

export type InternalLinkTargetType =
  | 'article'
  | 'book_page'
  | 'scholar'
  | 'work'
  | 'reference'
  | 'volume'
  | 'book'
  | 'chapter'
  | 'section';

export interface InternalLinkTarget {
  type: InternalLinkTargetType;
  id: string;
  volumeId?: string;
  bookId?: string;
  chapterId?: string;
  sectionId?: string;
  articleId?: string;
  scholarId?: string;
  workId?: string;
  referenceId?: string;
  internalLocation?: number;
}

export interface ReadingNote {
  id: string;
  targetType: 'article' | 'work';
  targetId: string; // articleId or workId
  volumeId?: string;
  locationLabel?: string; // e.g. page number or digitalLocation
  title: string;
  body: string;
  createdAt: string;
  updatedAt: string;
}

export interface TextHighlight {
  id: string;
  targetType: 'article' | 'work';
  targetId: string;
  volumeId?: string;
  locationLabel?: string;
  excerpt: string;
  color: 'amber' | 'emerald' | 'sky';
  note?: string;
  createdAt: string;
}

// --- Phase 24: Editorial, Scientific Integrity & Publication Governance ---

export type GovernanceReviewState =
  | 'not_started'
  | 'in_progress'
  | 'passed'
  | 'needs_revision'
  | 'rejected'
  | 'not_applicable';

export type GovernanceReviewDomain =
  | 'editorial'
  | 'source'
  | 'psychology'
  | 'medical'
  | 'sharia'
  | 'linguistic'
  | 'social'
  | 'owner';

export type PublicationStage =
  | 'planned'
  | 'authored'
  | 'editorial_review'
  | 'source_review'
  | 'required_expert_review'
  | 'owner_review'
  | 'published_internal'
  | 'approved_public';

export type SensitivityLevel = 'standard' | 'elevated' | 'high_sensitivity';

export interface ArticleLanguageStatusRecord {
  lang: LanguageCode;
  hasOriginal: boolean;
  hasTranslation: boolean;
  translationComplete: boolean;
  linguisticallyReviewed: boolean;
  terminologyAligned: boolean;
  referencesVerified: boolean;
  availableForPublication: boolean;
  noteAr: string;
}

export interface ArticleRevisionEntry {
  version: string;
  date: string;
  reasonAr: string;
  sourceBasisAr: string;
  reviewers: string[];
  reviewType: GovernanceReviewDomain | 'governance_enrollment';
  changesAr: string;
  statusBefore: EditorialStatus;
  statusAfter: EditorialStatus;
}

export interface ArticleReviewGovernanceRecord {
  articleId: string;
  volumeId: string;
  bookId: string;
  currentStatus: EditorialStatus;
  publicationStage: PublicationStage;
  sensitivityLevel: SensitivityLevel;
  mandatoryExpertReviews: GovernanceReviewDomain[];
  reviews: Record<GovernanceReviewDomain, GovernanceReviewState>;
  internalCyclePassed: boolean;
  humanSpecialistReviewCompleted: boolean;
  ownerFinalDecision: GovernanceReviewState;
  institutionalEndorsement: 'none';
  publicDisplayNoteAr: string;
  revisionHistory: ArticleRevisionEntry[];
}

export interface LanguageRegistrySummary {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  dir: Direction;
  uiTranslated: boolean;
  articlesWithOriginal: number;
  articlesWithCompleteTranslation: number;
  articlesLinguisticallyReviewed: number;
  articlesAvailableForPublication: number;
  statusLabelAr: string;
}

export interface DraftRemediationRecord {
  articleId: string;
  titleAr: string;
  volumeId: string;
  bookId: string;
  currentStatus: EditorialStatus;
  decision: 'retain_as_draft_until_remediated' | 'resolved_in_v39_internal_published';
  whyRemainedDraftAr: string;
  isIncomplete: boolean;
  defectsAr: string[];
  requiredActionsAr: string[];
  wordCountAr: number;
  wordCountEn: number;
  uncitedExtraRefIds: string[];
}

import type { FullArticleContent, SourceClass } from '../types/encyclopedia';

export interface V44TextReplacement {
  sectionKey: string;
  field: 'bodyAr' | 'bodyEn';
  find: string;
  replace: string;
  severity: 'CRITICAL' | 'MAJOR' | 'MODERATE' | 'MINOR';
  reason: string;
}

export interface V44BulletReplacement {
  sectionKey: string;
  field: 'bulletsAr' | 'bulletsEn';
  index: number;
  find: string;
  replace: string;
  severity: 'CRITICAL' | 'MAJOR' | 'MODERATE' | 'MINOR';
  reason: string;
}

export interface V44EpistemicTagFix {
  sectionKey: string;
  from: SourceClass;
  to: SourceClass;
  reason: string;
}

export interface V44ArticlePatch {
  textReplacements?: V44TextReplacement[];
  bulletReplacements?: V44BulletReplacement[];
  epistemicTagFixes?: V44EpistemicTagFix[];
  noteAr: string;
  noteEn: string;
}

/**
 * Phase 44 (v44.0.0) minimal targeted editorial & scholarly review patches.
 * Scoped strictly to confirmed issues discovered in the 40 articles re-authored in v43.
 * Zero changes to any of the 292 untouched published articles or 135 planned entries.
 */
export const V44_EDITORIAL_PATCHES: Record<string, V44ArticlePatch> = {
  'M01.B01.C01.S01.A01': {
    textReplacements: [
      {
        sectionKey: 'definition',
        field: 'bodyEn',
        find: '(detailed lexically in M01.B03.C01.S01.A01)',
        replace: '(detailed lexically in our dedicated terminology entry)',
        severity: 'MODERATE',
        reason: 'Remove raw article ID leaked in reader-facing English prose.',
      },
      {
        sectionKey: 'quran',
        field: 'bodyEn',
        find: '(REF-Q-002, effectively heritage class T)',
        replace: '(Tafsir al-Quran al-Azim, classified as classical heritage)',
        severity: 'MODERATE',
        reason: 'Remove raw reference ID leaked in reader-facing English prose.',
      },
      {
        sectionKey: 'heritage',
        field: 'bodyEn',
        find: 'Ighathat al-Lahfan (REF-T-007) and Madarij al-Salikin (REF-T-008)',
        replace: 'Ighathat al-Lahfan and Madarij al-Salikin',
        severity: 'MODERATE',
        reason: 'Remove raw reference IDs leaked in reader-facing English prose.',
      },
    ],
    noteAr: 'مراجعة v44.0.0: تنظيف المعرّفات التقنية الخام في المتن الإنجليزي فقط مع حفظ المتن العربي حرفيًا كما في v43.',
    noteEn: 'Phase 44 review: removed raw technical IDs from reader-facing English prose while keeping structured citationIds and preserving Arabic verbatim.',
  },

  'M01.B01.C01.S01.A02': {
    textReplacements: [
      {
        sectionKey: 'synthesis_tazkiya',
        field: 'bodyEn',
        find: 'Ighathat al-Lahfan (REF-T-007), Madarij al-Salikin (REF-T-008), and Kitab al-Ruh (REF-T-019).',
        replace: 'Ighathat al-Lahfan, Madarij al-Salikin, and Kitab al-Ruh.',
        severity: 'MODERATE',
        reason: 'Remove raw reference IDs leaked in reader-facing English prose.',
      },
      {
        sectionKey: 'modern_separation',
        field: 'bodyEn',
        find: '(as surveyed in Schultz & Schultz, REF-P-007)',
        replace: '(as surveyed in Schultz & Schultz)',
        severity: 'MODERATE',
        reason: 'Remove raw reference ID leaked in reader-facing English prose.',
      },
    ],
    noteAr: 'مراجعة v44.0.0: تنظيف المعرّفات التقنية الخام في المتن الإنجليزي فقط مع حفظ المتن العربي حرفيًا كما في v43.',
    noteEn: 'Phase 44 review: removed raw technical IDs from reader-facing English prose while keeping structured citationIds and preserving Arabic verbatim.',
  },

  'M01.B01.C01.S01.A03': {
    textReplacements: [
      {
        sectionKey: 'editorial_layer',
        field: 'bodyEn',
        find: 'internal documents such as REF-I-001',
        replace: 'internal editorial charters',
        severity: 'MODERATE',
        reason: 'Remove raw internal reference ID leaked in reader-facing English prose.',
      },
    ],
    noteAr: 'مراجعة v44.0.0: تنظيف المعرّف التقني الخام في المتن الإنجليزي فقط مع حفظ المتن العربي حرفيًا كما في v43.',
    noteEn: 'Phase 44 review: removed raw internal reference ID from reader-facing English prose while preserving Arabic verbatim.',
  },

  'M01.B01.C01.S01.A04': {
    textReplacements: [
      {
        sectionKey: 'quran',
        field: 'bodyEn',
        find: '(REF-Q-002, effectively heritage class T)',
        replace: '(Tafsir al-Quran al-Azim, classified as classical heritage)',
        severity: 'MODERATE',
        reason: 'Remove raw reference ID leaked in reader-facing English prose.',
      },
    ],
    noteAr: 'مراجعة v44.0.0: تنظيف المعرّف التقني الخام في المتن الإنجليزي مع حفظ المتن العربي كما هو.',
    noteEn: 'Phase 44 review: removed raw reference ID from reader-facing English prose.',
  },

  'M05.B01.C01.S01.A01': {
    textReplacements: [
      {
        sectionKey: 'continuum_and_protective_factors',
        field: 'bodyEn',
        find: 'it moves along a dynamic continuum shaped by biological vulnerability',
        replace: 'well-being shifts along a living spectrum influenced by biological vulnerability',
        severity: 'MINOR',
        reason: 'Eliminate verbatim repeated 8-word phrase across adjacent English sections.',
      },
    ],
    noteAr: 'مراجعة v44.0.0: إزالة تكرار عبارة إنجليزية مطابقة في قسم متجاور.',
    noteEn: 'Phase 44 review: varied a repeated English phrase between adjacent sections.',
  },

  'M05.B02.C01.S01.A01': {
    epistemicTagFixes: [
      { sectionKey: 'causes_care_and_recovery', from: 'P', to: 'I', reason: 'Section cites mixed P + Q/S sources; integrative badge avoids mislabeling scriptural refs as empirical.' },
      { sectionKey: 'evidence_based_care_and_spiritual_compassion', from: 'P', to: 'I', reason: 'Section integrates empirical care (P) with classical heritage (T) and editorial synthesis (I).' },
    ],
    noteAr: 'مراجعة v44.0.0: مواءمة وسم الطبقة المعرفية إلى الرؤية التحريرية للزاهد في قسمين يجمعان بين مصادر علمية وتراثية/شرعية.',
    noteEn: 'Phase 44 review: aligned epistemic badge to Integrative (I) on two sections citing mixed empirical and heritage/scriptural sources.',
  },

  'M05.B02.C01.S01.A04': {
    epistemicTagFixes: [
      { sectionKey: 'compassionate_accompaniment_and_urgent_signs', from: 'P', to: 'I', reason: 'Section cites mixed P + T/S/I sources.' },
    ],
    noteAr: 'مراجعة v44.0.0: مواءمة وسم الطبقة المعرفية لقسم يجمع بين الرعاية السريرية والمرافقة التراثية والأخلاقية.',
    noteEn: 'Phase 44 review: aligned epistemic badge to Integrative (I) on a mixed-source section.',
  },

  'M05.B03.C01.S01.A01': {
    epistemicTagFixes: [
      { sectionKey: 'evidence_based_care_boundaries', from: 'P', to: 'I', reason: 'Section cites mixed P + T sources.' },
      { sectionKey: 'erp_medication_and_historical_insight', from: 'P', to: 'I', reason: 'Section cites mixed P + T/I sources.' },
    ],
    noteAr: 'مراجعة v44.0.0: مواءمة وسم الطبقة المعرفية في قسمين يجمعان بين الأدلة السريرية والتراث الإسلامي.',
    noteEn: 'Phase 44 review: aligned epistemic badge to Integrative (I) on two mixed-source sections.',
  },

  'M05.B03.C01.S01.A02': {
    epistemicTagFixes: [
      { sectionKey: 'scrupulosity_vs_healthy_piety', from: 'P', to: 'I', reason: 'Section cites mixed P + Q/S sources.' },
    ],
    noteAr: 'مراجعة v44.0.0: مواءمة وسم الطبقة المعرفية لقسم يميز بين التقوى الصحية والوسواس السريري بمصادر علمية وشرعية معًا.',
    noteEn: 'Phase 44 review: aligned epistemic badge to Integrative (I) on a mixed empirical/scriptural section.',
  },

  'M05.B03.C01.S01.A05': {
    epistemicTagFixes: [
      { sectionKey: 'phased_recovery_and_dignity_restoration', from: 'P', to: 'I', reason: 'Section cites mixed P/E + Q/I sources.' },
    ],
    noteAr: 'مراجعة v44.0.0: مواءمة وسم الطبقة المعرفية لقسم يجمع بين التعافي المرحلي وحفظ الكرامة الإنسانية بمصادر متعددة الطبقات.',
    noteEn: 'Phase 44 review: aligned epistemic badge to Integrative (I) on a mixed-source section.',
  },

  'M05.B04.C01.S01.A01': {
    epistemicTagFixes: [
      { sectionKey: 'treatability_accountability_and_ethics', from: 'P', to: 'I', reason: 'Section cites mixed P + T/I sources.' },
    ],
    noteAr: 'مراجعة v44.0.0: مواءمة وسم الطبقة المعرفية لقسم يجمع بين القابلية للعلاج والمسؤولية الأخلاقية.',
    noteEn: 'Phase 44 review: aligned epistemic badge to Integrative (I) on a mixed-source section.',
  },

  'M05.B04.C01.S01.A05': {
    epistemicTagFixes: [
      { sectionKey: 'parent_training_and_consistent_mercy', from: 'P', to: 'I', reason: 'Section cites mixed P + T/I sources.' },
    ],
    noteAr: 'مراجعة v44.0.0: مواءمة وسم الطبقة المعرفية لقسم يجمع بين تدريب الوالدين والتأصيل الأخلاقي.',
    noteEn: 'Phase 44 review: aligned epistemic badge to Integrative (I) on a mixed-source section.',
  },

  'M05.B04.C01.S01.A06': {
    epistemicTagFixes: [
      { sectionKey: 'practical_regulation_skills_and_care', from: 'P', to: 'I', reason: 'Section cites mixed P/E + T/I sources.' },
    ],
    noteAr: 'مراجعة v44.0.0: مواءمة وسم الطبقة المعرفية لقسم يجمع بين مهارات التنظيم الانفعالي والهدي التراثي.',
    noteEn: 'Phase 44 review: aligned epistemic badge to Integrative (I) on a mixed-source section.',
  },

  'M05.B05.C02.S01.A01': {
    epistemicTagFixes: [
      { sectionKey: 'avoiding_delayed_medical_workup', from: 'P', to: 'I', reason: 'Section cites mixed P + T/I sources.' },
    ],
    noteAr: 'مراجعة v44.0.0: مواءمة وسم الطبقة المعرفية لقسم يجمع بين الأدلة الطبية والتحذير التراثي والأخلاقي من التأخر.',
    noteEn: 'Phase 44 review: aligned epistemic badge to Integrative (I) on a mixed-source section.',
  },

  'M05.B06.C01.S01.A05': {
    bulletReplacements: [
      {
        sectionKey: 'urgent_emergency_and_warning_signs',
        field: 'bulletsEn',
        index: 2,
        find: 'Engage a trusted adult and medical professionals rather than agreeing to keep acute danger a secret.',
        replace: 'If safe to do so, keep immediate hazards out of reach, and engage a trusted adult and medical professionals rather than agreeing to keep acute danger a secret.',
        severity: 'MODERATE',
        reason: 'Align EN safety bullet with AR bulletsAr[2] without describing any self-harm methods.',
      },
    ],
    noteAr: 'مراجعة v44.0.0: توحيد تكافؤ بند السلامة الثالث بين العربية والإنجليزية دون ذكر أي وسائل أو تفاصيل مؤذية.',
    noteEn: 'Phase 44 review: aligned EN safety bullet #3 with AR safety guidance without including any harmful method details.',
  },

  'M05.B06.C02.S01.A01': {
    epistemicTagFixes: [
      { sectionKey: 'humane_accompaniment_vs_unqualified_claims', from: 'P', to: 'I', reason: 'Section cites mixed T + P sources.' },
      { sectionKey: 'evidence_based_anti_stigma_action', from: 'P', to: 'I', reason: 'Section cites mixed P + T/I sources.' },
    ],
    noteAr: 'مراجعة v44.0.0: مواءمة وسم الطبقة المعرفية في قسمين يجمعان بين الأدلة الاجتماعية والمقاربة التراثية.',
    noteEn: 'Phase 44 review: aligned epistemic badge to Integrative (I) on two mixed-source sections.',
  },

  'M06.B01.C01.S01.A01': {
    textReplacements: [
      {
        sectionKey: 'empirical_religious_coping_and_illness_appraisal',
        field: 'bodyAr',
        find: 'إذ تُبيّن أن الصبر الإيجابي عند الشدائد الحياتية يترافق مع قدرة أعلى على تنظيم الانفعال مقارنةً بالاستسلام الغاضب أو المكبوت.',
        replace: 'إذ تُبيّن أن الصبر الإيجابي عند الشدائد الحياتية يترافق مع قدرة أعلى على تنظيم الانفعال مقارنةً بالاستسلام الغاضب أو المكبوت، غير أن هذه النتائج أولية وتستند بالأساس إلى عينات طلابية محدودة.',
        severity: 'MODERATE',
        reason: 'Match Schnitker (2012, REF-P-071) sample-limit caveat documented in REFERENCES_DB.',
      },
      {
        sectionKey: 'empirical_religious_coping_and_illness_appraisal',
        field: 'bodyEn',
        find: 'links constructive patience during life hardship with greater emotional regulation and well-being compared with passive resentment or suppression.',
        replace: 'links constructive patience during life hardship with greater emotional regulation and well-being compared with passive resentment or suppression—while noting preliminary intervention effects and student-sample limits that caution against overgeneralization.',
        severity: 'MODERATE',
        reason: 'Match Schnitker (2012, REF-P-071) sample-limit caveat documented in REFERENCES_DB.',
      },
    ],
    noteAr: 'مراجعة v44.0.0: إضافة قيد حدود العينة والنتائج الأولية لمرجع شنيتكر (REF-P-071) مطابقةً لتوثيق REFERENCES_DB.',
    noteEn: 'Phase 44 review: added Schnitker (2012, REF-P-071) preliminary-findings and student-sample caveat matching REFERENCES_DB.',
  },

  'M06.B01.C01.S01.A02': {
    textReplacements: [
      {
        sectionKey: 'psychological_correlates_of_collaborative_trust_and_action',
        field: 'bodyEn',
        find: 'noting markedly stronger adjustment under the former.',
        replace: 'noting more adaptive problem-focused adjustment under the former.',
        severity: 'MODERATE',
        reason: 'Avoid implying an unstated effect-size magnitude for REF-P-059.',
      },
      {
        sectionKey: 'psychological_correlates_of_collaborative_trust_and_action',
        field: 'bodyAr',
        find: 'موجّهة نحو المشكلة والالتزام بالتوصيات الطبية لا إلى التقاعس',
        replace: 'موجّهة نحو المشكلة وسلوكيات صحية فاعلة لا إلى الإنكار أو التقاعس',
        severity: 'MODERATE',
        reason: 'Keep claim strictly aligned with Scheier & Carver (1985, REF-P-073) without implying clinical adherence trial proof.',
      },
      {
        sectionKey: 'psychological_correlates_of_collaborative_trust_and_action',
        field: 'bodyEn',
        find: 'foster problem-focused coping and adherence to medical advice rather than complacency.',
        replace: 'foster adaptive, problem-focused coping and active health-behavior engagement rather than denial or complacency.',
        severity: 'MODERATE',
        reason: 'Keep claim strictly aligned with Scheier & Carver (1985, REF-P-073) without implying clinical adherence trial proof.',
      },
    ],
    noteAr: 'مراجعة v44.0.0: تقييد صياغة الاستشهاد لمرجعَي REF-P-059 وREF-P-073 لئلا تتجاوز ما يثبته كل مصدر.',
    noteEn: 'Phase 44 review: tightened claim scope for REF-P-059 and REF-P-073 so prose stays strictly within what each reference establishes.',
  },

  'M06.B02.C01.S01.A01': {
    epistemicTagFixes: [
      { sectionKey: 'cultural_adaptation_and_evidence_limits', from: 'P', to: 'I', reason: 'Section cites mixed P + T sources.' },
    ],
    noteAr: 'مراجعة v44.0.0: مواءمة وسم الطبقة المعرفية لقسم التكييف الثقافي والتقاطع مع التراث.',
    noteEn: 'Phase 44 review: aligned epistemic badge to Integrative (I) on a mixed-source section.',
  },

  'M06.B02.C01.S01.A05': {
    textReplacements: [
      {
        sectionKey: 'psychological_flexibility_core_processes',
        field: 'bodyAr',
        find: 'يقوم العلاج بالقبول والالتزام على تنمية ما يُعرف بالمرونة النفسية: أي قدرة الإنسان على التواجد الواعي في اللحظة الراهنة مع مشاعره وأفكاره الصعبة دون صراع مستنزف يدفعه إلى الهرب منها، مع الاستمرار في توجيه سلوكه نحو القيم الإنسانية والالتزامات التي تهمه فعلًا.',
        replace: 'في التطبيق العملي للمرونة النفسية التي أُسِّس لها أعلاه، يتدرّب الشخص على مرافقة مشاعره وأفكاره الصعبة دون صراع مستنزف يدفعه إلى الهرب منها، مع توجيه خطواته اليومية نحو القيم الإنسانية والالتزامات التي تهمه فعلًا.',
        severity: 'MINOR',
        reason: 'Avoid repeating the verbatim definition of psychological flexibility introduced in the previous section.',
      },
    ],
    epistemicTagFixes: [
      { sectionKey: 'values_alignment_and_critical_evidence_review', from: 'P', to: 'I', reason: 'Section cites mixed P + T sources.' },
    ],
    noteAr: 'مراجعة v44.0.0: إزالة إعادة تعريف مكرر للمرونة النفسية ومواءمة وسم الطبقة المعرفية لقسم القيم والأدلة.',
    noteEn: 'Phase 44 review: removed a verbatim repeated Arabic definition and aligned epistemic badge to Integrative (I).',
  },

  'M06.B03.C01.S01.A01': {
    epistemicTagFixes: [
      { sectionKey: 'anxiety_stepped_grounding', from: 'P', to: 'I', reason: 'Section cites mixed P + T sources.' },
    ],
    noteAr: 'مراجعة v44.0.0: مواءمة وسم الطبقة المعرفية لقسم المهارات التدريجية المختلط المصادر.',
    noteEn: 'Phase 44 review: aligned epistemic badge to Integrative (I) on a mixed-source section.',
  },
};

export function applyV44EditorialPatch(
  article: FullArticleContent,
  patch: V44ArticlePatch
): FullArticleContent {
  const sections = article.sections.map((sec) => {
    let next = {
      ...sec,
      bulletsAr: sec.bulletsAr ? [...sec.bulletsAr] : undefined,
      bulletsEn: sec.bulletsEn ? [...sec.bulletsEn] : undefined,
    };

    for (const tr of patch.textReplacements || []) {
      if (tr.sectionKey !== sec.key) continue;
      if (tr.find === tr.replace) continue;
      if (next[tr.field].includes(tr.find)) {
        next = { ...next, [tr.field]: next[tr.field].replace(tr.find, tr.replace) };
      }
    }

    for (const br of patch.bulletReplacements || []) {
      if (br.sectionKey !== sec.key) continue;
      const arr = next[br.field];
      if (arr && arr[br.index] === br.find) {
        const copy = [...arr];
        copy[br.index] = br.replace;
        next = { ...next, [br.field]: copy };
      }
    }

    for (const ef of patch.epistemicTagFixes || []) {
      if (ef.sectionKey === sec.key && next.epistemicTag === ef.from) {
        next = { ...next, epistemicTag: ef.to };
      }
    }

    return next;
  });

  return {
    ...article,
    sections,
    editorialNoteAr: article.editorialNoteAr ? `${article.editorialNoteAr} | ${patch.noteAr}` : patch.noteAr,
    editorialNoteEn: article.editorialNoteEn ? `${article.editorialNoteEn} | ${patch.noteEn}` : patch.noteEn,
  };
}

export const V44_PATCHED_IDS = Object.keys(V44_EDITORIAL_PATCHES).sort();

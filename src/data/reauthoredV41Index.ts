import { ArticleSectionBlock, FullArticleContent } from '../types/encyclopedia';
import { AUTHORED_M04_B03 } from './authoredM04B03';
import { AUTHORED_M06_B01 } from './authoredM06B01';
import { AUTHORED_M06_B02 } from './authoredM06B02';
import { AUTHORED_M06_B03 } from './authoredM06B03';
import { AUTHORED_M06_B04 } from './authoredM06B04';
import { AUTHORED_M07_B01 } from './authoredM07B01';
import { AUTHORED_M07_B02 } from './authoredM07B02';
import { AUTHORED_M07_B03 } from './authoredM07B03';
import { AUTHORED_M07_B04 } from './authoredM07B04';
import { AUTHORED_M07_B05 } from './authoredM07B05';
import { AUTHORED_M08_B01 } from './authoredM08B01';
import { REAUTHORED_V41_M04_B03_A } from './reauthoredV41M04B03A';
import { REAUTHORED_V41_M04_B03_B } from './reauthoredV41M04B03B';
import { REAUTHORED_V41_M06_B01 } from './reauthoredV41M06B01';
import { REAUTHORED_V41_M06_B02_B03_A } from './reauthoredV41M06B02B03A';
import { REAUTHORED_V41_M06_B03_B } from './reauthoredV41M06B03B';
import { REAUTHORED_V41_M06_B04_A } from './reauthoredV41M06B04A';
import { REAUTHORED_V41_M06_B04_B } from './reauthoredV41M06B04B';
import { REAUTHORED_V41_M07_B01_A } from './reauthoredV41M07B01A';
import { REAUTHORED_V41_M07_B01_B } from './reauthoredV41M07B01B';
import { REAUTHORED_V41_M07_B02_A } from './reauthoredV41M07B02A';
import { REAUTHORED_V41_M07_B02_B } from './reauthoredV41M07B02B';
import { REAUTHORED_V41_M07_B02_C } from './reauthoredV41M07B02C';
import { REAUTHORED_V41_M07_B03_A } from './reauthoredV41M07B03A';
import { REAUTHORED_V41_M07_B03_B } from './reauthoredV41M07B03B';
import { REAUTHORED_V41_M07_B04_A } from './reauthoredV41M07B04A';
import { REAUTHORED_V41_M07_B04_B } from './reauthoredV41M07B04B';
import { REAUTHORED_V41_M07_B05_A } from './reauthoredV41M07B05A';
import { REAUTHORED_V41_M07_B05_B } from './reauthoredV41M07B05B';
import { REAUTHORED_V41_M08_B01_A } from './reauthoredV41M08B01A';
import { REAUTHORED_V41_M08_B01_B } from './reauthoredV41M08B01B';
import { REAUTHORED_V41_ENRICH_M04_B03 } from './reauthoredV41EnrichM04B03';
import { REAUTHORED_V41_ENRICH_M06_B01 } from './reauthoredV41EnrichM06B01';
import { REAUTHORED_V41_ENRICH_M06_B03 } from './reauthoredV41EnrichM06B03';
import { REAUTHORED_V41_ENRICH_M06_B04 } from './reauthoredV41EnrichM06B04';
import { REAUTHORED_V41_ENRICH_M07_B01 } from './reauthoredV41EnrichM07B01';
import { REAUTHORED_V41_ENRICH_M07_B02_A } from './reauthoredV41EnrichM07B02A';
import { REAUTHORED_V41_ENRICH_M07_B02_B } from './reauthoredV41EnrichM07B02B';
import { REAUTHORED_V41_ENRICH_M07_B03 } from './reauthoredV41EnrichM07B03';
import { REAUTHORED_V41_ENRICH_M07_B04 } from './reauthoredV41EnrichM07B04';
import { REAUTHORED_V41_ENRICH_M07_B05 } from './reauthoredV41EnrichM07B05';
import { REAUTHORED_V41_ENRICH_M08_B01_A } from './reauthoredV41EnrichM08B01A';
import { REAUTHORED_V41_ENRICH_M08_B01_B } from './reauthoredV41EnrichM08B01B';
import { REAUTHORED_V41_TOPUP_A } from './reauthoredV41TopupA';
import { REAUTHORED_V41_TOPUP_B } from './reauthoredV41TopupB';
import { REAUTHORED_V41_TOPUP_C } from './reauthoredV41TopupC';
import { REAUTHORED_V41_TOPUP_D } from './reauthoredV41TopupD';
import { REAUTHORED_V41_TOPUP_E } from './reauthoredV41TopupE';
import { REAUTHORED_V41_TOPUP_F } from './reauthoredV41TopupF';
import { REAUTHORED_V41_TOPUP_G } from './reauthoredV41TopupG';
import { REAUTHORED_V41_CLOSER_A } from './reauthoredV41CloserA';
import { REAUTHORED_V41_CLOSER_B } from './reauthoredV41CloserB';
import { REAUTHORED_V41_CLOSER_C } from './reauthoredV41CloserC';
import { REAUTHORED_V41_CLOSER_D } from './reauthoredV41CloserD';
import { REAUTHORED_V41_FINAL_A } from './reauthoredV41FinalA';
import { REAUTHORED_V41_FINAL_B } from './reauthoredV41FinalB';
import { REAUTHORED_V41_FINAL_C } from './reauthoredV41FinalC';
import { REAUTHORED_V41_POLISH_A } from './reauthoredV41PolishA';
import { REAUTHORED_V41_POLISH_B } from './reauthoredV41PolishB';

const BASE_V41: Record<
  string,
  Omit<FullArticleContent, 'faqsAr' | 'faqsEn' | 'misconceptionsAr' | 'misconceptionsEn'>
> = {
  ...REAUTHORED_V41_M04_B03_A,
  ...REAUTHORED_V41_M04_B03_B,
  ...REAUTHORED_V41_M06_B01,
  ...REAUTHORED_V41_M06_B02_B03_A,
  ...REAUTHORED_V41_M06_B03_B,
  ...REAUTHORED_V41_M06_B04_A,
  ...REAUTHORED_V41_M06_B04_B,
  ...REAUTHORED_V41_M07_B01_A,
  ...REAUTHORED_V41_M07_B01_B,
  ...REAUTHORED_V41_M07_B02_A,
  ...REAUTHORED_V41_M07_B02_B,
  ...REAUTHORED_V41_M07_B02_C,
  ...REAUTHORED_V41_M07_B03_A,
  ...REAUTHORED_V41_M07_B03_B,
  ...REAUTHORED_V41_M07_B04_A,
  ...REAUTHORED_V41_M07_B04_B,
  ...REAUTHORED_V41_M07_B05_A,
  ...REAUTHORED_V41_M07_B05_B,
  ...REAUTHORED_V41_M08_B01_A,
  ...REAUTHORED_V41_M08_B01_B,
};

const ENRICH_BUCKETS: Array<Record<string, ArticleSectionBlock[]>> = [
  REAUTHORED_V41_ENRICH_M04_B03,
  REAUTHORED_V41_ENRICH_M06_B01,
  REAUTHORED_V41_ENRICH_M06_B03,
  REAUTHORED_V41_ENRICH_M06_B04,
  REAUTHORED_V41_ENRICH_M07_B01,
  REAUTHORED_V41_ENRICH_M07_B02_A,
  REAUTHORED_V41_ENRICH_M07_B02_B,
  REAUTHORED_V41_ENRICH_M07_B03,
  REAUTHORED_V41_ENRICH_M07_B04,
  REAUTHORED_V41_ENRICH_M07_B05,
  REAUTHORED_V41_ENRICH_M08_B01_A,
  REAUTHORED_V41_ENRICH_M08_B01_B,
  REAUTHORED_V41_TOPUP_A,
  REAUTHORED_V41_TOPUP_B,
  REAUTHORED_V41_TOPUP_C,
  REAUTHORED_V41_TOPUP_D,
  REAUTHORED_V41_TOPUP_E,
  REAUTHORED_V41_TOPUP_F,
  REAUTHORED_V41_TOPUP_G,
  REAUTHORED_V41_CLOSER_A,
  REAUTHORED_V41_CLOSER_B,
  REAUTHORED_V41_CLOSER_C,
  REAUTHORED_V41_CLOSER_D,
  REAUTHORED_V41_FINAL_A,
  REAUTHORED_V41_FINAL_B,
  REAUTHORED_V41_FINAL_C,
  REAUTHORED_V41_POLISH_A,
  REAUTHORED_V41_POLISH_B,
];

const ORIG_V41_META: Record<string, FullArticleContent> = {
  ...AUTHORED_M04_B03,
  ...AUTHORED_M06_B01,
  ...AUTHORED_M06_B02,
  ...AUTHORED_M06_B03,
  ...AUTHORED_M06_B04,
  ...AUTHORED_M07_B01,
  ...AUTHORED_M07_B02,
  ...AUTHORED_M07_B03,
  ...AUTHORED_M07_B04,
  ...AUTHORED_M07_B05,
  ...AUTHORED_M08_B01,
};

export const REAUTHORED_V41_ALL: Record<string, FullArticleContent> = Object.fromEntries(
  Object.entries(BASE_V41).map(([id, article]) => {
    const orig = ORIG_V41_META[id];
    const extraSections: ArticleSectionBlock[] = [];
    for (const bucket of ENRICH_BUCKETS) {
      if (bucket[id]) extraSections.push(...bucket[id]);
    }
    const sections = [...article.sections, ...extraSections];
    const citedSet = new Set<string>(article.refIds);
    for (const s of extraSections) {
      for (const c of s.citationIds || []) citedSet.add(c);
    }
    return [
      id,
      {
        ...orig,
        ...article,
        lastRevisedAt: article.lastRevisedAt || '2026-12-30',
        sections,
        misconceptionsAr: orig?.misconceptionsAr ?? [],
        misconceptionsEn: orig?.misconceptionsEn ?? [],
        faqsAr: orig?.faqsAr ?? [],
        faqsEn: orig?.faqsEn ?? [],
        refIds: Array.from(citedSet),
      },
    ];
  })
);

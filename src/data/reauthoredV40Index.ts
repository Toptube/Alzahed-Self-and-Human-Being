import { ArticleSectionBlock, FullArticleContent } from '../types/encyclopedia';
import { REAUTHORED_V40_M03_B01_A } from './reauthoredV40M03B01A';
import { REAUTHORED_V40_M03_B01_B } from './reauthoredV40M03B01B';
import { REAUTHORED_V40_M03_B02_A } from './reauthoredV40M03B02A';
import { REAUTHORED_V40_M03_B02_B } from './reauthoredV40M03B02B';
import { REAUTHORED_V40_M03_B03_A } from './reauthoredV40M03B03A';
import { REAUTHORED_V40_M03_B03_B } from './reauthoredV40M03B03B';
import { REAUTHORED_V40_M03_B04 } from './reauthoredV40M03B04';
import { REAUTHORED_V40_M03_B05 } from './reauthoredV40M03B05';
import { REAUTHORED_V40_M04_B01_A } from './reauthoredV40M04B01A';
import { REAUTHORED_V40_M04_B01_B } from './reauthoredV40M04B01B';
import { REAUTHORED_V40_M04_B02_A } from './reauthoredV40M04B02A';
import { REAUTHORED_V40_M04_B02_B } from './reauthoredV40M04B02B';
import { REAUTHORED_V40_M04_B04_A } from './reauthoredV40M04B04A';
import { REAUTHORED_V40_M04_B04_B } from './reauthoredV40M04B04B';
import { REAUTHORED_V40_M04_B05_A } from './reauthoredV40M04B05A';
import { REAUTHORED_V40_M04_B05_B } from './reauthoredV40M04B05B';
import { REAUTHORED_V40_M05_B01 } from './reauthoredV40M05B01';
import { REAUTHORED_V40_M05_B02 } from './reauthoredV40M05B02';
import { REAUTHORED_V40_M05_B03_B05 } from './reauthoredV40M05B03B05';
import { REAUTHORED_V40_M05_B06 } from './reauthoredV40M05B06';
import { REAUTHORED_V40_ENRICH_M03_A } from './reauthoredV40EnrichM03A';
import { REAUTHORED_V40_ENRICH_M03_B } from './reauthoredV40EnrichM03B';
import { REAUTHORED_V40_ENRICH_M03_C } from './reauthoredV40EnrichM03C';
import { REAUTHORED_V40_ENRICH_M03_D } from './reauthoredV40EnrichM03D';
import { REAUTHORED_V40_ENRICH_M04_A } from './reauthoredV40EnrichM04A';
import { REAUTHORED_V40_ENRICH_M04_B } from './reauthoredV40EnrichM04B';
import { REAUTHORED_V40_ENRICH_M04_C } from './reauthoredV40EnrichM04C';
import { REAUTHORED_V40_ENRICH_M04_D } from './reauthoredV40EnrichM04D';
import { REAUTHORED_V40_ENRICH_M05_A } from './reauthoredV40EnrichM05A';
import { REAUTHORED_V40_ENRICH_M05_B } from './reauthoredV40EnrichM05B';
import { REAUTHORED_V40_TOPUP_M03_A } from './reauthoredV40TopupM03A';
import { REAUTHORED_V40_TOPUP_M03_B } from './reauthoredV40TopupM03B';
import { REAUTHORED_V40_TOPUP_M04_A } from './reauthoredV40TopupM04A';
import { REAUTHORED_V40_TOPUP_M04_B } from './reauthoredV40TopupM04B';
import { REAUTHORED_V40_TOPUP_M05 } from './reauthoredV40TopupM05';
import { REAUTHORED_V40_FINAL_M03_M05 } from './reauthoredV40FinalA';
import { REAUTHORED_V40_FINAL_M04 } from './reauthoredV40FinalB';
import { REAUTHORED_V40_DEPTH_M03_M05 } from './reauthoredV40DepthA';
import { REAUTHORED_V40_DEPTH_M04 } from './reauthoredV40DepthB';
import { REAUTHORED_V40_CLOSER_A } from './reauthoredV40CloserA';
import { REAUTHORED_V40_CLOSER_B } from './reauthoredV40CloserB';
import { REAUTHORED_V40_POLISH } from './reauthoredV40Polish';

const BASE_V40: Record<string, FullArticleContent> = {
  ...REAUTHORED_V40_M03_B01_A,
  ...REAUTHORED_V40_M03_B01_B,
  ...REAUTHORED_V40_M03_B02_A,
  ...REAUTHORED_V40_M03_B02_B,
  ...REAUTHORED_V40_M03_B03_A,
  ...REAUTHORED_V40_M03_B03_B,
  ...REAUTHORED_V40_M03_B04,
  ...REAUTHORED_V40_M03_B05,
  ...REAUTHORED_V40_M04_B01_A,
  ...REAUTHORED_V40_M04_B01_B,
  ...REAUTHORED_V40_M04_B02_A,
  ...REAUTHORED_V40_M04_B02_B,
  ...REAUTHORED_V40_M04_B04_A,
  ...REAUTHORED_V40_M04_B04_B,
  ...REAUTHORED_V40_M04_B05_A,
  ...REAUTHORED_V40_M04_B05_B,
  ...REAUTHORED_V40_M05_B01,
  ...REAUTHORED_V40_M05_B02,
  ...REAUTHORED_V40_M05_B03_B05,
  ...REAUTHORED_V40_M05_B06,
};

const ENRICH_BUCKETS: Array<Record<string, ArticleSectionBlock[]>> = [
  REAUTHORED_V40_ENRICH_M03_A,
  REAUTHORED_V40_ENRICH_M03_B,
  REAUTHORED_V40_ENRICH_M03_C,
  REAUTHORED_V40_ENRICH_M03_D,
  REAUTHORED_V40_ENRICH_M04_A,
  REAUTHORED_V40_ENRICH_M04_B,
  REAUTHORED_V40_ENRICH_M04_C,
  REAUTHORED_V40_ENRICH_M04_D,
  REAUTHORED_V40_ENRICH_M05_A,
  REAUTHORED_V40_ENRICH_M05_B,
  REAUTHORED_V40_TOPUP_M03_A,
  REAUTHORED_V40_TOPUP_M03_B,
  REAUTHORED_V40_TOPUP_M04_A,
  REAUTHORED_V40_TOPUP_M04_B,
  REAUTHORED_V40_TOPUP_M05,
  REAUTHORED_V40_FINAL_M03_M05,
  REAUTHORED_V40_FINAL_M04,
  REAUTHORED_V40_DEPTH_M03_M05,
  REAUTHORED_V40_DEPTH_M04,
  REAUTHORED_V40_CLOSER_A,
  REAUTHORED_V40_CLOSER_B,
  REAUTHORED_V40_POLISH,
];

export const REAUTHORED_V40_ALL: Record<string, FullArticleContent> = Object.fromEntries(
  Object.entries(BASE_V40).map(([id, article]) => {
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
        ...article,
        sections,
        refIds: Array.from(citedSet),
      },
    ];
  })
);

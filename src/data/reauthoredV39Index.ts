import { FullArticleContent } from '../types/encyclopedia';
import { REAUTHORED_V39_M01_A } from './reauthoredV39M01A';
import { REAUTHORED_V39_M01_B } from './reauthoredV39M01B';
import { REAUTHORED_V39_M01_C } from './reauthoredV39M01C';
import { REAUTHORED_V39_M01_D } from './reauthoredV39M01D';
import { REAUTHORED_V39_M02_AND_DRAFT } from './reauthoredV39M02Draft';
import { REAUTHORED_V39_ENRICH_A } from './reauthoredV39EnrichA';
import { REAUTHORED_V39_ENRICH_B } from './reauthoredV39EnrichB';
import { REAUTHORED_V39_ENRICH_C } from './reauthoredV39EnrichC';
import { REAUTHORED_V39_ENRICH_D } from './reauthoredV39EnrichD';

const BASE_V39: Record<string, FullArticleContent> = {
  ...REAUTHORED_V39_M01_A,
  ...REAUTHORED_V39_M01_B,
  ...REAUTHORED_V39_M01_C,
  ...REAUTHORED_V39_M01_D,
  ...REAUTHORED_V39_M02_AND_DRAFT,
};

const ENRICH_V39 = Object.fromEntries(
  Object.keys(BASE_V39).map((id) => [
    id,
    [
      ...(REAUTHORED_V39_ENRICH_A[id] || []),
      ...(REAUTHORED_V39_ENRICH_B[id] || []),
      ...(REAUTHORED_V39_ENRICH_C[id] || []),
      ...(REAUTHORED_V39_ENRICH_D[id] || []),
    ],
  ])
);

export const REAUTHORED_V39_ALL: Record<string, FullArticleContent> = Object.fromEntries(
  Object.entries(BASE_V39).map(([id, article]) => {
    const extraSections = ENRICH_V39[id] || [];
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

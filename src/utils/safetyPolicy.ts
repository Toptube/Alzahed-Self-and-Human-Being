import { ARTICLE_GOVERNANCE_BY_ID } from '../data/volumes';

/**
 * Single centralized predicate governing visibility of the calm clinical safety
 * notice in the article reader. Driven strictly by ARTICLE_GOVERNANCE_BY_ID—never
 * by hardcoded article IDs in UI components.
 *
 * Returns `true` ONLY when:
 * 1. The reader is rendering an actual authored article (not a planned topic card), AND
 * 2. Central governance classifies that article as `high_sensitivity`.
 */
export function shouldShowClinicalSafetyBanner(
  articleId: string,
  hasReadableContent: boolean
): boolean {
  if (!articleId || !hasReadableContent) return false;
  return ARTICLE_GOVERNANCE_BY_ID[articleId]?.sensitivityLevel === 'high_sensitivity';
}

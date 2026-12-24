import { ALL_BOOKS, ALL_CHAPTERS, ALL_SECTIONS, ARTICLE_BY_ID, BOOK_BY_ID, VOLUME_BY_ID } from '../data/volumes';
import { INTERNAL_BOOK_BY_WORK_ID } from '../data/internalBooks';
import { REFERENCES_DB } from '../data/references';
import { SCHOLARS_DB, WORK_BY_ID } from '../data/scholars';
import { InternalLinkTarget } from '../types/encyclopedia';

/**
 * Unified internal link resolver & auditor for Zahed Encyclopedia.
 * STRICT RULE: clicking ANY internal reference/scholar/work/article/volume/book/chapter/section
 * navigates inside the platform — ZERO external reading redirects.
 */

export interface ResolvedInternalLink {
  valid: boolean;
  labelAr: string;
  labelEn: string;
  target: InternalLinkTarget;
}

export function resolveInternalLink(target: InternalLinkTarget): ResolvedInternalLink | null {
  switch (target.type) {
    case 'article': {
      const a = ARTICLE_BY_ID[target.articleId || target.id];
      if (!a) return null;
      return { valid: true, labelAr: a.titleAr, labelEn: a.titleEn, target: { ...target, articleId: a.id, volumeId: a.volumeId, bookId: a.bookId } };
    }
    case 'book_page': {
      const v = VOLUME_BY_ID[target.volumeId || ''];
      if (!v) return null;
      const a = target.articleId ? ARTICLE_BY_ID[target.articleId] : undefined;
      return {
        valid: true,
        labelAr: a ? `${v.roman} · ${a.titleAr}` : v.titleAr,
        labelEn: a ? `${v.roman} · ${a.titleEn}` : v.titleEn,
        target: { ...target, volumeId: v.id, articleId: a?.id, internalLocation: target.internalLocation },
      };
    }
    case 'scholar': {
      const s = SCHOLARS_DB.find((x) => x.id === (target.scholarId || target.id));
      if (!s) return null;
      return { valid: true, labelAr: s.nameAr, labelEn: s.nameEn, target: { ...target, scholarId: s.id } };
    }
    case 'work': {
      const w = WORK_BY_ID[target.workId || target.id];
      if (!w || !INTERNAL_BOOK_BY_WORK_ID[w.id]) return null;
      return { valid: true, labelAr: w.titleAr, labelEn: w.titleEn, target: { ...target, workId: w.id, scholarId: w.scholarId } };
    }
    case 'reference': {
      const r = REFERENCES_DB.find((x) => x.id === (target.referenceId || target.id));
      if (!r) return null;
      return { valid: true, labelAr: r.titleAr, labelEn: r.titleEn, target: { ...target, referenceId: r.id } };
    }
    case 'volume': {
      const v = VOLUME_BY_ID[target.volumeId || target.id];
      if (!v) return null;
      return { valid: true, labelAr: v.titleAr, labelEn: v.titleEn, target: { ...target, volumeId: v.id } };
    }
    case 'book': {
      const b = BOOK_BY_ID[target.bookId || target.id];
      if (!b) return null;
      return { valid: true, labelAr: b.titleAr, labelEn: b.titleEn, target: { ...target, bookId: b.id, volumeId: b.volumeId } };
    }
    case 'chapter': {
      const c = ALL_CHAPTERS.find((x) => x.id === (target.chapterId || target.id));
      if (!c) return null;
      const b = ALL_BOOKS.find((x) => x.id === c.bookId);
      return { valid: true, labelAr: c.titleAr, labelEn: c.titleEn, target: { ...target, chapterId: c.id, bookId: c.bookId, volumeId: b?.volumeId } };
    }
    case 'section': {
      const s = ALL_SECTIONS.find((x) => x.id === (target.sectionId || target.id));
      if (!s) return null;
      return { valid: true, labelAr: s.titleAr, labelEn: s.titleEn, target: { ...target, sectionId: s.id } };
    }
    default:
      return null;
  }
}

export function getVolumeSequentialPageNumber(volumeId: string, articleId: string): number {
  const vol = VOLUME_BY_ID[volumeId];
  if (!vol) return 1;
  let pageNum = 0;
  for (const book of vol.books) {
    for (const art of book.articles) {
      pageNum += 1;
      if (art.id === articleId) return pageNum;
    }
  }
  return 1;
}

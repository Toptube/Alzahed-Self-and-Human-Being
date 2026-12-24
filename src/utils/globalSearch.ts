import { ALL_ARTICLES, ALL_BOOKS, BOOK_BY_ID, VOLUME_BY_ID, VOLUMES } from '../data/volumes';
import { SAMPLE_ARTICLES } from '../data/articles';
import { INTERNAL_BOOKS_DB } from '../data/internalBooks';
import { SCHOLARS_DB, WORK_BY_ID } from '../data/scholars';
import { REFERENCES_DB } from '../data/references';
import { InternalLinkTarget } from '../types/encyclopedia';

/**
 * Client-side full-text global search across ALL Zahed Encyclopedia content:
 * - Volumes, books, chapters, sections, article titles/summaries
 * - Full authored article bodies, bullets, FAQs, and misconceptions
 * - Scholars (names, biographies, disciplines)
 * - Scholar library works & ALL 41 internal reader summaries/studies
 * - Reference database records
 *
 * Honest disclosure: purely client-side in-memory index; no backend server search exists.
 */

export type SearchResultType = 'article' | 'volume' | 'book' | 'scholar' | 'library_work' | 'reference';

export interface GlobalSearchResult {
  key: string;
  type: SearchResultType;
  titleAr: string;
  titleEn: string;
  containerLabelAr: string;
  containerLabelEn: string;
  snippetAr: string;
  snippetEn: string;
  score: number;
  target: InternalLinkTarget;
  isAuthored?: boolean;
}

interface IndexDoc {
  key: string;
  type: SearchResultType;
  titleAr: string;
  titleEn: string;
  containerLabelAr: string;
  containerLabelEn: string;
  textAr: string;
  textEn: string;
  target: InternalLinkTarget;
  isAuthored?: boolean;
}

function normalizeQuery(str: string): string {
  return str
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '') // strip Arabic diacritics for matching
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim();
}

function makeSnippet(raw: string, queryNorm: string, maxLen = 140): string {
  const clean = raw.replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  if (clean.length <= maxLen) return clean;
  const norm = normalizeQuery(clean);
  const idx = norm.indexOf(queryNorm);
  if (idx === -1) return clean.slice(0, maxLen) + '…';
  const start = Math.max(0, idx - 45);
  const end = Math.min(clean.length, start + maxLen);
  return (start > 0 ? '…' : '') + clean.slice(start, end) + (end < clean.length ? '…' : '');
}

let cachedIndex: IndexDoc[] | null = null;

function buildIndex(): IndexDoc[] {
  if (cachedIndex) return cachedIndex;
  const docs: IndexDoc[] = [];

  // Volumes
  for (const v of VOLUMES) {
    docs.push({
      key: `vol:${v.id}`,
      type: 'volume',
      titleAr: `${v.roman} — ${v.titleAr}`,
      titleEn: `${v.roman} — ${v.titleEn}`,
      containerLabelAr: 'مجلد موسوعي (قراءة ككتاب)',
      containerLabelEn: 'Encyclopedia Volume (Book Reader)',
      textAr: `${v.titleAr} ${v.subtitleAr} ${v.descriptionAr}`,
      textEn: `${v.titleEn} ${v.subtitleEn} ${v.descriptionEn}`,
      target: { type: 'book_page', id: v.id, volumeId: v.id, internalLocation: 0 },
    });
  }

  // Books
  for (const b of ALL_BOOKS) {
    const v = VOLUME_BY_ID[b.volumeId];
    docs.push({
      key: `book:${b.id}`,
      type: 'book',
      titleAr: b.titleAr,
      titleEn: b.titleEn,
      containerLabelAr: `${v?.roman || b.volumeId} · كتاب`,
      containerLabelEn: `${v?.roman || b.volumeId} · Book`,
      textAr: `${b.id} ${b.titleAr} ${b.purposeAr}`,
      textEn: `${b.id} ${b.titleEn} ${b.purposeEn}`,
      target: { type: 'book', id: b.id, volumeId: b.volumeId, bookId: b.id },
    });
  }

  // Articles (full body search when authored)
  for (const a of ALL_ARTICLES) {
    const v = VOLUME_BY_ID[a.volumeId];
    const b = BOOK_BY_ID[a.bookId];
    const full = SAMPLE_ARTICLES[a.id];
    const bodyAr = full
      ? [
          a.summaryAr,
          ...full.sections.flatMap((s) => [s.headingAr, s.bodyAr, ...(s.bulletsAr || [])]),
          ...full.faqsAr.flatMap((f) => [f.q, f.a]),
          ...full.misconceptionsAr,
        ].join(' ')
      : `${a.summaryAr} ${(a.tagsAr || []).join(' ')}`;
    const bodyEn = full
      ? [
          a.summaryEn,
          ...full.sections.flatMap((s) => [s.headingEn, s.bodyEn, ...(s.bulletsEn || [])]),
          ...full.faqsEn.flatMap((f) => [f.q, f.a]),
          ...full.misconceptionsEn,
        ].join(' ')
      : `${a.summaryEn} ${(a.tagsEn || []).join(' ')}`;

    docs.push({
      key: `art:${a.id}`,
      type: 'article',
      titleAr: a.titleAr,
      titleEn: a.titleEn,
      containerLabelAr: `${v?.roman || a.volumeId} · ${b?.titleAr || a.bookId}`,
      containerLabelEn: `${v?.roman || a.volumeId} · ${b?.titleEn || a.bookId}`,
      textAr: `${a.id} ${a.titleAr} ${a.chapterTitleAr || ''} ${bodyAr}`,
      textEn: `${a.id} ${a.titleEn} ${a.chapterTitleEn || ''} ${bodyEn}`,
      target: { type: 'article', id: a.id, articleId: a.id, volumeId: a.volumeId, bookId: a.bookId },
      isAuthored: Boolean(full),
    });
  }

  // Scholars
  for (const s of SCHOLARS_DB) {
    docs.push({
      key: `sch:${s.id}`,
      type: 'scholar',
      titleAr: s.nameAr,
      titleEn: s.nameEn,
      containerLabelAr: 'مكتبة كبار العلماء · سيرة عالم',
      containerLabelEn: 'Scholar Library · Biography',
      textAr: `${s.id} ${s.nameAr} ${s.fullNameAr} ${s.bioAr} ${s.disciplinesAr.join(' ')}`,
      textEn: `${s.id} ${s.nameEn} ${s.fullNameEn} ${s.bioEn} ${s.disciplinesEn.join(' ')}`,
      target: { type: 'scholar', id: s.id, scholarId: s.id },
    });
  }

  // Internal Reader Library Works (ALL 41 works)
  for (const lb of INTERNAL_BOOKS_DB) {
    const w = WORK_BY_ID[lb.workId];
    const sch = SCHOLARS_DB.find((s) => s.id === lb.scholarId);
    const pagesAr = lb.chapters.flatMap((c) => [c.titleAr, c.summaryAr, ...c.pages.flatMap((p) => [p.headingAr, p.bodyAr])]).join(' ');
    const pagesEn = lb.chapters.flatMap((c) => [c.titleEn, c.summaryEn, ...c.pages.flatMap((p) => [p.headingEn, p.bodyEn])]).join(' ');
    docs.push({
      key: `wrk:${lb.workId}`,
      type: 'library_work',
      titleAr: w?.titleAr || lb.workId,
      titleEn: w?.titleEn || lb.workId,
      containerLabelAr: `مكتبة العلماء · ${sch?.nameAr || lb.scholarId}`,
      containerLabelEn: `Scholar Library · ${sch?.nameEn || lb.scholarId}`,
      textAr: `${lb.workId} ${w?.titleAr || ''} ${lb.keywordsAr.join(' ')} ${pagesAr}`,
      textEn: `${lb.workId} ${w?.titleEn || ''} ${lb.keywordsEn.join(' ')} ${pagesEn}`,
      target: { type: 'work', id: lb.workId, workId: lb.workId, scholarId: lb.scholarId },
      isAuthored: true,
    });
  }

  // References
  for (const r of REFERENCES_DB) {
    docs.push({
      key: `ref:${r.id}`,
      type: 'reference',
      titleAr: r.titleAr,
      titleEn: r.titleEn,
      containerLabelAr: `قاعدة المراجع · ${r.id}`,
      containerLabelEn: `Reference DB · ${r.id}`,
      textAr: `${r.id} ${r.authorAr} ${r.titleAr} ${r.disciplineAr} ${r.publisherNoteAr}`,
      textEn: `${r.id} ${r.authorEn} ${r.titleEn} ${r.disciplineEn} ${r.publisherNoteEn}`,
      target: { type: 'reference', id: r.id, referenceId: r.id },
    });
  }

  cachedIndex = docs;
  return docs;
}

export function searchGlobalContent(
  query: string,
  filterType: SearchResultType | 'all' = 'all',
  limit = 40
): GlobalSearchResult[] {
  const qNorm = normalizeQuery(query);
  if (!qNorm) return [];

  const tokens = qNorm.split(/\s+/).filter(Boolean);
  const docs = buildIndex();
  const results: GlobalSearchResult[] = [];

  for (const d of docs) {
    if (filterType !== 'all' && d.type !== filterType) continue;
    const tAr = normalizeQuery(d.titleAr);
    const tEn = normalizeQuery(d.titleEn);
    const fullAr = normalizeQuery(d.textAr);
    const fullEn = normalizeQuery(d.textEn);

    let score = 0;
    let allMatched = true;
    for (const tok of tokens) {
      let matched = false;
      if (tAr.includes(tok) || tEn.includes(tok)) {
        score += 12;
        matched = true;
      } else if (fullAr.includes(tok) || fullEn.includes(tok)) {
        score += 4;
        matched = true;
      }
      if (!matched) {
        allMatched = false;
        break;
      }
    }
    if (!allMatched) continue;

    if (d.isAuthored) score += 3;
    if (d.type === 'article' && d.isAuthored) score += 2;
    if (d.key.toLowerCase().includes(qNorm)) score += 15;

    results.push({
      key: d.key,
      type: d.type,
      titleAr: d.titleAr,
      titleEn: d.titleEn,
      containerLabelAr: d.containerLabelAr,
      containerLabelEn: d.containerLabelEn,
      snippetAr: makeSnippet(d.textAr, tokens[0]),
      snippetEn: makeSnippet(d.textEn, tokens[0]),
      score,
      target: d.target,
      isAuthored: d.isAuthored,
    });
  }

  return results.sort((a, b) => b.score - a.score).slice(0, limit);
}

export function getSearchIndexCount(): number {
  return buildIndex().length;
}

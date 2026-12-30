import type { FullArticleContent, ArticleSectionBlock } from '../types/encyclopedia';
import { V43_OVERLAY_M01_M03_M04, type V43OverlayEntry } from './reauthoredV43M01M03M04';
import { V43_OVERLAY_M05A } from './reauthoredV43M05A';
import { V43_OVERLAY_M05B } from './reauthoredV43M05B';
import { V43_OVERLAY_M06 } from './reauthoredV43M06';
import { V43_POLISH_A } from './reauthoredV43PolishA';
import { V43_POLISH_B } from './reauthoredV43PolishB';
import { V43_CLOSER_ALL } from './reauthoredV43Closer';

const V43_POLISH_ALL: Record<string, ArticleSectionBlock> = {
  ...V43_POLISH_A,
  ...V43_POLISH_B,
};

export const V43_OVERLAYS_ALL: Record<string, V43OverlayEntry> = {
  ...V43_OVERLAY_M01_M03_M04,
  ...V43_OVERLAY_M05A,
  ...V43_OVERLAY_M05B,
  ...V43_OVERLAY_M06,
};

export function applyV43Overlay(
  base: FullArticleContent,
  overlay: V43OverlayEntry
): FullArticleContent {
  let sections: ArticleSectionBlock[] = base.sections.map((s) => ({
    ...s,
    bulletsAr: s.bulletsAr ? [...s.bulletsAr] : undefined,
    bulletsEn: s.bulletsEn ? [...s.bulletsEn] : undefined,
    citationIds: s.citationIds ? [...s.citationIds] : undefined,
  }));

  // 1. EN-only expansions (preserves AR bodyAr byte-for-byte)
  if (overlay.appendBodyEnByKey) {
    sections = sections.map((sec) => {
      const extraEn = overlay.appendBodyEnByKey?.[sec.key];
      if (!extraEn) return sec;
      return {
        ...sec,
        bodyEn: `${sec.bodyEn.trim()} ${extraEn.trim()}`,
      };
    });
  }

  // 2. Structural extraction of inline bullets into bulletsAr / bulletsEn
  if (overlay.extractInlineBullets) {
    for (const fix of overlay.extractInlineBullets) {
      sections = sections.map((sec) => {
        if (sec.key !== fix.sectionKey) return sec;
        return {
          ...sec,
          bodyAr: fix.newBodyAr,
          bodyEn: fix.newBodyEn,
          bulletsAr: [...fix.prependBulletsAr, ...(sec.bulletsAr || [])],
          bulletsEn: [...fix.prependBulletsEn, ...(sec.bulletsEn || [])],
        };
      });
    }
  }

  // 3. Append deeply authored bilingual sections (+ Phase 43 polish section if present)
  if (overlay.addSections && overlay.addSections.length > 0) {
    sections = [...sections, ...overlay.addSections];
  }
  const polishSection = V43_POLISH_ALL[base.articleId];
  if (polishSection) {
    sections = [...sections, polishSection];
  }
  const closer = V43_CLOSER_ALL[base.articleId];
  if (closer && sections.length > 0) {
    const lastIdx = sections.length - 1;
    const last = sections[lastIdx];
    sections[lastIdx] = {
      ...last,
      bodyAr: closer.addAr ? `${last.bodyAr.trim()} ${closer.addAr.trim()}` : last.bodyAr,
      bodyEn: `${last.bodyEn.trim()} ${closer.addEn.trim()}`,
    };
  }

  // 4. Sync refIds cleanly (preserve every existing refId + add new verified REF-P-* IDs)
  const refSet = new Set<string>(base.refIds || []);
  for (const r of overlay.addRefIds || []) refSet.add(r);
  for (const s of sections) {
    for (const c of s.citationIds || []) refSet.add(c);
  }

  return {
    ...base,
    lastRevisedAt: '2026-12-30',
    sections,
    refIds: [...refSet],
    editorialNoteAr: base.editorialNoteAr
      ? `${base.editorialNoteAr} | ${overlay.editorialNoteAr}`
      : overlay.editorialNoteAr,
    editorialNoteEn: base.editorialNoteEn
      ? `${base.editorialNoteEn} | ${overlay.editorialNoteEn}`
      : overlay.editorialNoteEn,
  };
}

export const V43_TARGET_IDS = Object.keys(V43_OVERLAYS_ALL).sort();

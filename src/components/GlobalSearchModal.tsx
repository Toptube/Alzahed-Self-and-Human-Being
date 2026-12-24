import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, FileText, Library, Search, User, X } from 'lucide-react';
import { Direction, InternalLinkTarget, LanguageCode } from '../types/encyclopedia';
import { getSearchIndexCount, searchGlobalContent, SearchResultType } from '../utils/globalSearch';
import { normalizeArabicText } from '../utils/readerStorage';

interface GlobalSearchModalProps {
  open: boolean;
  lang: LanguageCode;
  dir: Direction;
  onClose: () => void;
  onNavigate: (target: InternalLinkTarget) => void;
}

/**
 * Safely highlights matched terms using React `<mark>` nodes (no raw HTML injection).
 * Matches case-insensitively and preserves original text characters.
 */
function renderHighlighted(text: string, rawQuery: string): React.ReactNode {
  const cleanQ = rawQuery.trim();
  if (!cleanQ || !text) return text;
  const tokens = cleanQ.split(/\s+/).filter((t) => t.length >= 2);
  if (tokens.length === 0) return text;

  const normText = normalizeArabicText(text);
  const ranges: [number, number][] = [];

  for (const tok of tokens) {
    const normTok = normalizeArabicText(tok);
    if (!normTok) continue;
    let idx = normText.indexOf(normTok);
    while (idx !== -1 && ranges.length < 16) {
      // Only use index mapping safely when normalized length equals raw length around the slice
      if (normText.length === text.length) {
        ranges.push([idx, idx + normTok.length]);
      } else {
        const directIdx = text.toLowerCase().indexOf(tok.toLowerCase());
        if (directIdx !== -1) {
          ranges.push([directIdx, directIdx + tok.length]);
        }
        break;
      }
      idx = normText.indexOf(normTok, idx + normTok.length);
    }
  }

  if (ranges.length === 0) return text;
  ranges.sort((a, b) => a[0] - b[0]);

  // Merge overlapping ranges
  const merged: [number, number][] = [ranges[0]];
  for (let i = 1; i < ranges.length; i++) {
    const prev = merged[merged.length - 1];
    if (ranges[i][0] <= prev[1]) {
      prev[1] = Math.max(prev[1], ranges[i][1]);
    } else {
      merged.push(ranges[i]);
    }
  }

  const out: React.ReactNode[] = [];
  let cursor = 0;
  merged.forEach(([start, end], i) => {
    if (start > cursor) out.push(text.slice(cursor, start));
    out.push(
      <mark key={`${start}-${i}`} className="bg-amber-200/70 dark:bg-amber-700/50 text-ink rounded-xs px-0.5">
        {text.slice(start, end)}
      </mark>
    );
    cursor = end;
  });
  if (cursor < text.length) out.push(text.slice(cursor));
  return out;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  open,
  lang,
  dir,
  onClose,
  onNavigate,
}) => {
  const isAr = lang === 'ar';
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<SearchResultType | 'all'>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const indexCount = useMemo(() => getSearchIndexCount(), []);
  const results = useMemo(
    () => (query.trim() ? searchGlobalContent(query, filterType, 40) : []),
    [query, filterType]
  );

  if (!open) return null;

  const filters: { id: SearchResultType | 'all'; labelAr: string; labelEn: string }[] = [
    { id: 'all', labelAr: 'الكل', labelEn: 'All' },
    { id: 'article', labelAr: 'مقالات وصفحات', labelEn: 'Articles' },
    { id: 'book', labelAr: 'الكتب', labelEn: 'Books' },
    { id: 'library_work', labelAr: 'مكتبة العلماء', labelEn: 'Library Works' },
    { id: 'scholar', labelAr: 'العلماء', labelEn: 'Scholars' },
    { id: 'reference', labelAr: 'المراجع', labelEn: 'References' },
    { id: 'volume', labelAr: 'المجلدات', labelEn: 'Volumes' },
  ];

  const renderIcon = (type: SearchResultType) => {
    switch (type) {
      case 'article':
        return <FileText className="w-4 h-4 text-forest shrink-0" />;
      case 'library_work':
        return <Library className="w-4 h-4 text-olive shrink-0" />;
      case 'scholar':
        return <User className="w-4 h-4 text-olive shrink-0" />;
      default:
        return <BookOpen className="w-4 h-4 text-forest shrink-0" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-start justify-center p-4 sm:pt-16"
      dir={dir}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? 'البحث الشامل داخل الموسوعة' : 'Global Encyclopedia Search'}
    >
      <div
        className="w-full max-w-2xl bg-paper border border-line-strong rounded-xl shadow-xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-line flex items-center gap-3">
          <Search className="w-5 h-5 text-olive shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isAr
                ? 'ابحث في المتون المؤلَّفة، المجلدات، الكتب، العلماء، مكتبة الكتب الـ 41، أو المراجع...'
                : 'Search authored text, volumes, books, scholars, 41 library works, or references...'
            }
            className="flex-1 bg-transparent text-sm sm:text-base text-ink focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق البحث' : 'Close search'}
            className="p-1.5 rounded-md text-ink-muted hover:text-ink hover:bg-surface cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-4 py-2 border-b border-line bg-surface/60 flex items-center gap-1.5 overflow-x-auto">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilterType(f.id)}
              className={`px-2.5 py-1 rounded text-[11px] font-medium whitespace-nowrap cursor-pointer ${
                filterType === f.id
                  ? 'bg-forest text-accent-fg'
                  : 'text-ink-muted hover:bg-paper hover:text-ink'
              }`}
            >
              {isAr ? f.labelAr : f.labelEn}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
          {!query.trim() ? (
            <div className="py-10 px-4 text-center space-y-2">
              <p className="text-sm text-ink-muted">
                {isAr
                  ? `فهرس بحث محلي فوري يشمل ${indexCount} سجلًا (المتون المؤلَّفة، المجلدات، الكتب، العلماء، 41 كتابًا داخل القارئ، والمراجع).`
                  : `Instant client-side index covering ${indexCount} records (authored texts, volumes, books, scholars, 41 in-app library works, and references).`}
              </p>
              <p className="text-[11px] text-ink-subtle">
                {isAr
                  ? 'البحث يعمل محليًا داخل المتصفح (لا يوجد خادم بحث خلفي). جرب: الفطرة، الغزالي، النفس اللوامة، الكبر، الصبر، بياجيه.'
                  : 'Purely client-side search (no backend server). Try: fitrah, al-Ghazali, arrogance, patience, Piaget.'}
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="py-10 text-center text-sm text-ink-subtle">
              {isAr ? `لا توجد نتائج مطابقة لعبارة «${query}».` : `No results found for "${query}".`}
            </div>
          ) : (
            results.map((r) => (
              <button
                key={r.key}
                type="button"
                onClick={() => {
                  onNavigate(r.target);
                  onClose();
                }}
                className="w-full p-3 rounded-lg border border-transparent hover:border-line hover:bg-surface text-start flex items-start gap-3 cursor-pointer transition-colors"
              >
                <div className="pt-0.5">{renderIcon(r.type)}</div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-semibold text-forest line-clamp-1">
                      {renderHighlighted(isAr ? r.titleAr : r.titleEn, query)}
                    </span>
                    <span className="text-[10px] text-olive shrink-0 whitespace-nowrap">
                      {isAr ? r.containerLabelAr : r.containerLabelEn}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px]">
                    {r.type === 'article' && (
                      <span className={r.isAuthored ? 'text-forest font-medium' : 'text-ink-subtle'}>
                        {r.isAuthored
                          ? isAr ? 'مقال مؤلَّف (منشور داخليًا / مسودة)' : 'Authored article'
                          : isAr ? 'بطاقة هيكلية مخطَّطة — لم يُؤلَّف متنها بعد' : 'Planned blueprint (not authored yet)'}
                      </span>
                    )}
                    {r.type === 'library_work' && (
                      <span className="text-olive font-medium">
                        {isAr ? 'دراسة / تلخيص أصلي داخل القارئ' : 'Original study/summary in-app'}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-ink-muted line-clamp-2 leading-relaxed">
                    {renderHighlighted(isAr ? r.snippetAr : r.snippetEn, query)}
                  </p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

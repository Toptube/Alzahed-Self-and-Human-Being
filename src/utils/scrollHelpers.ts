import { useEffect } from 'react';

let activeScrollLocks = 0;
let savedScrollY = 0;
let savedOverflow = '';
let savedPosition = '';
let savedTop = '';
let savedWidth = '';
let skipNextScrollRestore = false;

/**
 * Guarantee an immediate top-of-page scroll across mobile Safari, Android Chrome,
 * and desktop browsers regardless of stylesheet scroll behavior.
 */
export function forceScrollTop(): void {
  if (typeof window === 'undefined') return;
  if (activeScrollLocks > 0) {
    skipNextScrollRestore = true;
    savedScrollY = 0;
  }
  try {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  } catch {
    window.scrollTo(0, 0);
  }
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  window.requestAnimationFrame(() => {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    } catch {
      window.scrollTo(0, 0);
    }
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  });
}

/**
 * Reference-counted body scroll lock for mobile drawers, modals, and full-screen readers.
 * Prevents background page scrolling while preserving exact scroll position on close
 * (unless forceScrollTop was called for a new page transition).
 */
export function useBodyScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked || typeof window === 'undefined') return;

    if (activeScrollLocks === 0) {
      skipNextScrollRestore = false;
      savedScrollY = window.scrollY || document.documentElement.scrollTop || 0;
      savedOverflow = document.body.style.overflow;
      savedPosition = document.body.style.position;
      savedTop = document.body.style.top;
      savedWidth = document.body.style.width;

      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${savedScrollY}px`;
      document.body.style.width = '100%';
    }
    activeScrollLocks += 1;

    return () => {
      activeScrollLocks = Math.max(0, activeScrollLocks - 1);
      if (activeScrollLocks === 0) {
        const yToRestore = skipNextScrollRestore ? 0 : savedScrollY;
        skipNextScrollRestore = false;
        document.body.style.overflow = savedOverflow;
        document.body.style.position = savedPosition;
        document.body.style.top = savedTop;
        document.body.style.width = savedWidth;
        try {
          window.scrollTo({ top: yToRestore, left: 0, behavior: 'auto' });
        } catch {
          window.scrollTo(0, yToRestore);
        }
        if (yToRestore === 0) {
          document.documentElement.scrollTop = 0;
          document.body.scrollTop = 0;
        }
      }
    };
  }, [locked]);
}

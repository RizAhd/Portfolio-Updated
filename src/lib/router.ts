import { useEffect, useSyncExternalStore } from 'react';

/**
 * A very small router for a site with two kinds of page: the one-page home at "/"
 * and a case-study page per project at "/projects/<slug>". It uses the History API,
 * keeps each history entry's scroll position, and turns same-site links into
 * in-app navigation, so the markup can keep using plain <a href> links.
 */

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  window.addEventListener('popstate', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('popstate', listener);
  };
};

export const usePath = () =>
  useSyncExternalStore(subscribe, () => window.location.pathname, () => '/');

/** Runs after React has painted the new page. */
const afterRender = (fn: () => void) => requestAnimationFrame(() => requestAnimationFrame(fn));

const scrollToHash = (hash: string, tries = 10) => {
  const el = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
  if (el) el.scrollIntoView({ behavior: 'instant' });
  else if (tries > 0) setTimeout(() => scrollToHash(hash, tries - 1), 60);
};

export function navigate(to: string) {
  const url = new URL(to, window.location.href);
  const samePage = url.pathname === window.location.pathname;

  if (samePage && url.hash) {
    history.pushState({ y: 0 }, '', url);
    scrollToHash(url.hash);
    return;
  }

  // remember where this page was scrolled to, for the back button
  history.replaceState({ ...history.state, y: window.scrollY }, '');
  history.pushState({ y: 0 }, '', url);
  notify();
  afterRender(() => (url.hash ? scrollToHash(url.hash) : window.scrollTo({ top: 0, behavior: 'instant' })));
}

/** Path of a link this router should handle itself, or null for a normal browser visit. */
const ownLink = (a: HTMLAnchorElement) => {
  if (a.target && a.target !== '_self') return null;
  if (a.hasAttribute('download')) return null;
  const href = a.getAttribute('href');
  if (!href) return null;
  const url = new URL(href, window.location.href);
  if (url.origin !== window.location.origin) return null;
  if (/\.[a-z0-9]{2,5}$/i.test(url.pathname)) return null; // files such as the CV
  // "#section" on the home page is left to the browser and the smooth scroller
  if (href.startsWith('#')) return window.location.pathname === '/' ? null : `/${href}`;
  return url.pathname + url.search + url.hash;
};

/** Call once at the top of the app. */
export function useRouter() {
  useEffect(() => {
    history.scrollRestoration = 'manual';

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a) return;
      const to = ownLink(a);
      if (!to) return;
      e.preventDefault();
      navigate(to);
    };

    const onPop = () => {
      const y = (history.state as { y?: number } | null)?.y;
      afterRender(() => {
        if (window.location.hash && y === undefined) scrollToHash(window.location.hash);
        else window.scrollTo({ top: y ?? 0, behavior: 'instant' });
      });
    };

    // a deep link such as /#projects opened from another page
    if (window.location.hash) afterRender(() => scrollToHash(window.location.hash));

    document.addEventListener('click', onClick);
    window.addEventListener('popstate', onPop);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('popstate', onPop);
    };
  }, []);
}

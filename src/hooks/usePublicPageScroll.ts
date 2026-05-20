import { useEffect } from 'react';

/** Enables document scroll on public pages (landing, login); restores dashboard lock on unmount. */
export function usePublicPageScroll() {
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const root = document.getElementById('root');

    const prev = {
      htmlOverflow: html.style.overflow,
      bodyOverflow: body.style.overflow,
      htmlHeight: html.style.height,
      bodyHeight: body.style.height,
      rootOverflow: root?.style.overflow ?? '',
      rootHeight: root?.style.height ?? '',
      rootMinHeight: root?.style.minHeight ?? '',
    };

    html.style.overflow = 'auto';
    body.style.overflow = 'auto';
    html.style.height = 'auto';
    body.style.height = 'auto';
    if (root) {
      root.style.overflow = 'visible';
      root.style.height = 'auto';
      root.style.minHeight = '100%';
    }

    return () => {
      html.style.overflow = prev.htmlOverflow || 'hidden';
      body.style.overflow = prev.bodyOverflow || 'hidden';
      html.style.height = prev.htmlHeight || '100%';
      body.style.height = prev.bodyHeight || '100%';
      if (root) {
        root.style.overflow = prev.rootOverflow || 'hidden';
        root.style.height = prev.rootHeight || '100%';
        root.style.minHeight = prev.rootMinHeight || '';
      }
    };
  }, []);
}

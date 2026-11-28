import { useEffect } from 'react';

interface PageMeta {
  title: string;
  description: string;
  themeColor: string;
}

/** What index.html ships with; restored when a public page unmounts. */
const DEFAULTS: PageMeta = {
  title: 'CentaurOps',
  description:
    'CentaurOps fuses CCTV vision, Wi-Fi CSI presence sensing, IoT telemetry and geospatial signals into one perception layer, then orchestrates AI agents to turn what your sites sense into operational action.',
  themeColor: '#050d1a',
};

function setMeta(name: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.name = name;
    document.head.appendChild(el);
  }
  el.content = content;
}

function apply(meta: PageMeta) {
  document.title = meta.title;
  setMeta('description', meta.description);
  setMeta('theme-color', meta.themeColor);
}

/**
 * Sets the document title, description and theme colour while a public page
 * is mounted. The served HTML already carries the right tags for crawlers
 * (index.html / blackwidow.html); this keeps the tab in sync when moving
 * between pages client-side, where the HTML is not re-fetched.
 */
export function usePageMeta({ title, description, themeColor }: PageMeta) {
  useEffect(() => {
    apply({ title, description, themeColor });
    return () => apply(DEFAULTS);
  }, [title, description, themeColor]);
}

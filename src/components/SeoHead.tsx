import { useEffect } from 'react';
import { SITE_CONFIG } from '../content/siteConfig';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
}

export function SeoHead({ title, description, path }: SeoHeadProps) {
  useEffect(() => {
    const fullTitle = title.includes(SITE_CONFIG.businessName)
      ? title
      : `${title} | ${SITE_CONFIG.businessName}`;
    document.title = fullTitle;

    const updateMeta = (selector: string, attr: 'name' | 'property', key: string, value: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    updateMeta('meta[name="description"]', 'name', 'description', description);
    updateMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    updateMeta('meta[property="og:description"]', 'property', 'og:description', description);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${SITE_CONFIG.canonicalBase}${path}`);
  }, [title, description, path]);

  return null;
}

import { useEffect } from 'react';
import { Lang } from '../i18n/types';
import { buildPath, SUPPORTED_LANGS } from './router';
import { SITE_CONFIG } from '../config/siteConfig';

export interface BreadcrumbCrumb {
  name: string;
  path: string;
}

interface SeoHeadProps {
  lang: Lang;
  htmlLang: string;
  ogLocale: string;
  subPath: string;
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  breadcrumbs?: BreadcrumbCrumb[];
  articleSchema?: {
    headline: string;
    description: string;
    image: string;
    datePublished: string;
  };
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) {
      el.setAttribute('hreflang', hreflang);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHead({
  lang,
  htmlLang,
  ogLocale,
  subPath,
  title,
  description,
  keywords,
  image = SITE_CONFIG.images.ogDefault,
  breadcrumbs,
  articleSchema,
}: SeoHeadProps) {
  useEffect(() => {
    const origin = window.location.origin;
    const currentUrl = origin + buildPath(lang, subPath);
    const resolvedImage = image.startsWith('http') ? image : origin + image;

    document.documentElement.lang = htmlLang;
    document.title = title;

    upsertMeta('name', 'description', description);
    if (keywords) {
      upsertMeta('name', 'keywords', keywords);
    }

    upsertMeta('property', 'og:type', articleSchema ? 'article' : 'website');
    upsertMeta('property', 'og:site_name', SITE_CONFIG.brandName);
    upsertMeta('property', 'og:locale', ogLocale);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', currentUrl);
    upsertMeta('property', 'og:image', resolvedImage);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', resolvedImage);

    upsertLink('canonical', currentUrl);

    SUPPORTED_LANGS.forEach((l) => {
      upsertLink('alternate', origin + buildPath(l, subPath), l);
    });
    upsertLink('alternate', origin + buildPath('en', subPath), 'x-default');

    // Structured data (JSON-LD)
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'WebSite',
        name: SITE_CONFIG.brandName,
        url: origin + buildPath(lang, ''),
        inLanguage: htmlLang,
      },
    ];

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: origin + crumb.path,
        })),
      });
    }

    if (articleSchema) {
      graph.push({
        '@type': 'Article',
        headline: articleSchema.headline,
        description: articleSchema.description,
        image: articleSchema.image.startsWith('http')
          ? articleSchema.image
          : origin + articleSchema.image,
        inLanguage: htmlLang,
        datePublished: articleSchema.datePublished,
        author: {
          '@type': 'Organization',
          name: SITE_CONFIG.brandName,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.brandName,
        },
      });
    }

    const scriptId = 'majestic-morocco-jsonld';
    let scriptEl = document.head.querySelector<HTMLScriptElement>(`#${scriptId}`);
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [
    lang,
    htmlLang,
    ogLocale,
    subPath,
    title,
    description,
    keywords,
    image,
    breadcrumbs,
    articleSchema,
  ]);

  return null;
}

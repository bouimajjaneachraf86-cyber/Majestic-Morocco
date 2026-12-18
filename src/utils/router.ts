import { Lang } from '../i18n/types';

export const SUPPORTED_LANGS: Lang[] = ['en', 'es', 'pt'];

export interface ParsedRoute {
  lang: Lang;
  subPath: string; // e.g. '', 'stay', 'itineraries', 'itineraries/marrakech-3-days', etc.
}

export function parsePathname(pathname: string): ParsedRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') {
    return { lang: 'en', subPath: '' };
  }

  const segments = clean.split('/').filter(Boolean);
  const first = segments[0]?.toLowerCase();

  if (first === 'en' || first === 'es' || first === 'pt') {
    return {
      lang: first,
      subPath: segments.slice(1).join('/'),
    };
  }

  // Fallback for direct unprefixed subpaths -> default English
  return {
    lang: 'en',
    subPath: segments.join('/'),
  };
}

export function buildPath(lang: Lang, subPath = ''): string {
  const trimmed = subPath.replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${lang}/${trimmed}` : `/${lang}/`;
}

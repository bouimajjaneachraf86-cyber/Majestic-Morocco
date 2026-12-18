import { useEffect } from 'react';
import { useSiteOverrides } from '../context/SiteOverridesContext';
import { Lang } from '../i18n/types';
import { buildPath } from '../utils/router';

export type ConsentStatus = 'accepted' | 'rejected' | null;

export const COOKIE_CONSENT_STORAGE_KEY = 'majestic_morocco_cookie_consent';

interface CookieConsentBannerProps {
  lang: Lang;
  consent: ConsentStatus;
  forceOpen: boolean;
  onDecide: (decision: 'accepted' | 'rejected') => void;
  onNavigate: (path: string) => void;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function CookieConsentBanner({
  lang,
  consent,
  forceOpen,
  onDecide,
  onNavigate,
}: CookieConsentBannerProps) {
  const { config, getUiStrings } = useSiteOverrides();
  const strings = getUiStrings(lang);

  // Consent-gated Google Analytics loader: ONLY runs after explicit acceptance
  // and only when [GA_ID] has been replaced with a real measurement ID.
  useEffect(() => {
    if (consent !== 'accepted') return;
    const gaId = config.gaId;
    if (!gaId || gaId.startsWith('[')) return;

    if (document.getElementById('ga-gtag-script')) return;

    const script = document.createElement('script');
    script.id = 'ga-gtag-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', gaId, { anonymize_ip: true });
  }, [consent, config.gaId]);

  if (consent !== null && !forceOpen) {
    return null;
  }

  return (
    <aside
      role="dialog"
      aria-label={strings.cookieBanner.title}
      className="fixed bottom-4 left-4 right-4 z-50 max-w-2xl mx-auto bg-[#14263F] text-[#FAF6EC] border border-[#D9B35E]/40 rounded-xl p-5 sm:p-6"
    >
      <div className="space-y-3">
        <h2 className="font-[var(--font-display)] text-lg font-bold text-[#D9B35E]">
          {strings.cookieBanner.title}
        </h2>
        <p className="text-xs sm:text-sm text-[#F1EAD8]/90 leading-relaxed">
          {strings.cookieBanner.description}{' '}
          <a
            href={buildPath(lang, 'cookies')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(buildPath(lang, 'cookies'));
            }}
            className="underline underline-offset-4 text-[#D9B35E] hover:text-[#FAF6EC]"
          >
            {strings.cookieBanner.learnMore}
          </a>
          .
        </p>

        <div className="pt-1 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onDecide('accepted')}
            className="px-4 py-2.5 min-h-[40px] text-xs font-semibold bg-[#D9B35E] hover:bg-[#C69C44] text-[#14263F] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            {strings.cookieBanner.accept}
          </button>
          <button
            type="button"
            onClick={() => onDecide('rejected')}
            className="px-4 py-2.5 min-h-[40px] text-xs font-semibold bg-transparent hover:bg-[#1F3A5F] text-[#FAF6EC] border border-[#FAF6EC]/35 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            {strings.cookieBanner.reject}
          </button>
        </div>
      </div>
    </aside>
  );
}

import { useSiteOverrides } from '../context/SiteOverridesContext';
import { Lang } from '../i18n/types';
import { buildPath, SUPPORTED_LANGS } from '../utils/router';
import { BrandLogo } from './BrandLogo';
import { EightPointStar } from './EightPointStar';

interface FooterProps {
  lang: Lang;
  subPath: string;
  showEditorControl?: boolean;
  onNavigate: (path: string) => void;
  onOpenCookieSettings: () => void;
}

export function Footer({
  lang,
  subPath,
  showEditorControl = false,
  onNavigate,
  onOpenCookieSettings,
}: FooterProps) {
  const { config, getUiStrings } = useSiteOverrides();
  const strings = getUiStrings(lang);

  const socialEntries = [
    { name: 'Instagram', url: config.socialLinks.instagram },
    { name: 'TikTok', url: config.socialLinks.tiktok },
    { name: 'YouTube', url: config.socialLinks.youtube },
    { name: 'Facebook', url: config.socialLinks.facebook },
  ];

  const handleNav = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    onNavigate(buildPath(lang, target));
  };

  return (
    <footer className="bg-[#14263F] text-[#FAF6EC] border-t border-[#1F3A5F]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
        {/* Affiliate Disclosure Banner in Footer */}
        <div className="rounded-xl bg-[#1F3A5F]/65 border border-[#D9B35E]/30 p-5 flex items-start gap-3">
          <EightPointStar className="w-4 h-4 text-[#D9B35E] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#F1EAD8] leading-relaxed">
            {strings.affiliate.fullDisclosure}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand column */}
          <div className="space-y-3">
            <a
              href={buildPath(lang, '')}
              onClick={(e) => handleNav(e, '')}
              className="inline-block"
            >
              <BrandLogo variant="dark" />
            </a>
            <p className="text-sm text-[#F1EAD8]/85 leading-relaxed max-w-xs">
              {strings.tagline}
            </p>
          </div>

          {/* Explore column */}
          <div className="space-y-3">
            <h3 className="font-[var(--font-display)] text-lg font-bold text-[#D9B35E]">
              {strings.footer.exploreHeading}
            </h3>
            <ul className="space-y-2 text-sm text-[#F1EAD8]/90">
              {[
                { label: strings.nav.stay, target: 'stay' },
                { label: strings.nav.cars, target: 'cars' },
                { label: strings.nav.activities, target: 'activities' },
                { label: strings.nav.excursions, target: 'excursions' },
                { label: strings.nav.itineraries, target: 'itineraries' },
                { label: strings.nav.guides, target: 'guides' },
              ].map((link) => (
                <li key={link.target}>
                  <a
                    href={buildPath(lang, link.target)}
                    onClick={(e) => handleNav(e, link.target)}
                    className="hover:text-[#D9B35E] underline-offset-4 hover:underline transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & About column */}
          <div className="space-y-3">
            <h3 className="font-[var(--font-display)] text-lg font-bold text-[#D9B35E]">
              {strings.footer.legalHeading}
            </h3>
            <ul className="space-y-2 text-sm text-[#F1EAD8]/90">
              {[
                { label: strings.nav.about, target: 'about' },
                { label: strings.nav.contact, target: 'contact' },
                { label: strings.footer.disclosureLink, target: 'affiliate-disclosure' },
                { label: strings.footer.privacyLink, target: 'privacy' },
                { label: strings.footer.cookiesLink, target: 'cookies' },
                { label: strings.footer.termsLink, target: 'terms' },
              ].map((link) => (
                <li key={link.target}>
                  <a
                    href={buildPath(lang, link.target)}
                    onClick={(e) => handleNav(e, link.target)}
                    className="hover:text-[#D9B35E] underline-offset-4 hover:underline transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenCookieSettings}
                  className="text-left hover:text-[#D9B35E] underline-offset-4 hover:underline transition-colors cursor-pointer"
                >
                  {strings.cookieBanner.settingsTrigger}
                </button>
              </li>
              {showEditorControl && (
                <li>
                  <a
                    href={buildPath(lang, 'editor')}
                    onClick={(e) => handleNav(e, 'editor')}
                    className="text-[#D9B35E] hover:text-[#FAF6EC] underline-offset-4 hover:underline transition-colors font-medium"
                  >
                    {lang === 'es'
                      ? 'Editor del sitio'
                      : lang === 'pt'
                        ? 'Editor do site'
                        : 'Site Editor'}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Language & Social column */}
          <div className="space-y-4">
            <h3 className="font-[var(--font-display)] text-lg font-bold text-[#D9B35E]">
              {strings.footer.connectHeading}
            </h3>

            <div className="inline-flex items-center p-0.5 rounded-lg bg-[#1F3A5F] border border-[#D9B35E]/30">
              {SUPPORTED_LANGS.map((code) => {
                const active = code === lang;
                const targetPath = buildPath(code, subPath);
                return (
                  <a
                    key={code}
                    href={targetPath}
                    hrefLang={code}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(targetPath);
                    }}
                    className={`px-3 py-1.5 min-h-[34px] inline-flex items-center justify-center text-xs font-semibold uppercase rounded-md transition-colors ${
                      active
                        ? 'bg-[#D9B35E] text-[#14263F]'
                        : 'text-[#FAF6EC] hover:text-[#D9B35E]'
                    }`}
                  >
                    {code.toUpperCase()}
                  </a>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              {socialEntries.map((item) => {
                const isPlaceholder = item.url.startsWith('[');
                return isPlaceholder ? (
                  <span
                    key={item.name}
                    title={`Replace ${item.url} in src/config/siteConfig.ts`}
                    className="text-xs text-[#F1EAD8]/70 border border-[#D9B35E]/25 rounded-md px-2.5 py-1.5"
                  >
                    {item.name} ({item.url})
                  </span>
                ) : (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#FAF6EC] hover:text-[#D9B35E] border border-[#D9B35E]/30 rounded-md px-2.5 py-1.5 transition-colors"
                  >
                    {item.name}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#1F3A5F] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F1EAD8]/75">
          <p>{strings.footer.rights}</p>
          <p className="font-mono">{config.email}</p>
        </div>
      </div>
    </footer>
  );
}

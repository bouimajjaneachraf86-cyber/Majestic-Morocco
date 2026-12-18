import { Info } from 'lucide-react';
import {
  MergedSiteConfig,
  useSiteOverrides,
} from '../context/SiteOverridesContext';
import { Lang } from '../i18n/types';
import { UI_STRINGS } from '../i18n/uiStrings';
import { buildPath } from '../utils/router';
import { SeoHead } from '../utils/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';

export type LegalDocType = 'disclosure' | 'privacy' | 'cookies' | 'terms';

interface LegalPageProps {
  lang: Lang;
  docType: LegalDocType;
  onNavigate: (path: string) => void;
}

function interpolatePlaceholders(text: string, config: MergedSiteConfig): string {
  return text
    .replaceAll('[YOUR_NAME_OR_COMPANY]', config.legal.ownerName)
    .replaceAll('[COUNTRY_OF_ESTABLISHMENT]', config.legal.country)
    .replaceAll('[BUSINESS_OR_CONTACT_ADDRESS]', config.legal.address)
    .replaceAll('[EMAIL]', config.email)
    .replaceAll('[GA_ID]', config.gaId);
}

export function LegalPage({ lang, docType, onNavigate }: LegalPageProps) {
  const { config } = useSiteOverrides();
  const strings = UI_STRINGS[lang];
  const subPathMap: Record<LegalDocType, string> = {
    disclosure: 'affiliate-disclosure',
    privacy: 'privacy',
    cookies: 'cookies',
    terms: 'terms',
  };

  const doc = strings.legal[docType];
  const subPath = subPathMap[docType];
  const breadcrumbs = [
    { name: strings.breadcrumbs.home, path: buildPath(lang, '') },
    { name: doc.title, path: buildPath(lang, subPath) },
  ];

  return (
    <>
      <SeoHead
        lang={lang}
        htmlLang={strings.htmlLang}
        ogLocale={strings.ogLocale}
        subPath={subPath}
        title={doc.seoTitle}
        description={doc.seoDescription}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#14263F] text-[#FAF6EC] py-12 lg:py-16 border-b border-[#1F3A5F]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} variant="dark" />
          <h1 className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold text-[#FAF6EC]">
            {doc.title}
          </h1>
          <p className="mt-3 text-xs text-[#F1EAD8]/80">
            {strings.legal.lastUpdatedLabel}: {config.legal.lastUpdated}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#FAF6EC]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-[#F1EAD8] border border-[#D4C8AA] text-xs sm:text-sm text-[#14263F]">
            <Info className="w-5 h-5 text-[#8A6414] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">{strings.legal.templateNotice}</p>
          </div>

          <div className="bg-white border border-[#E3D8BE] rounded-xl p-6 sm:p-10 space-y-6">
            {docType === 'disclosure' ? (
              strings.legal.disclosure.paragraphs.map((p) => (
                <p
                  key={p}
                  className="text-sm sm:text-base text-[#424B57] leading-relaxed"
                >
                  {interpolatePlaceholders(p, config)}
                </p>
              ))
            ) : (
              strings.legal[docType].sections.map((section) => (
                <section key={section.heading} className="space-y-2">
                  <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#14263F]">
                    {section.heading}
                  </h2>
                  <p className="text-sm sm:text-base text-[#424B57] leading-relaxed">
                    {interpolatePlaceholders(section.body, config)}
                  </p>
                </section>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}

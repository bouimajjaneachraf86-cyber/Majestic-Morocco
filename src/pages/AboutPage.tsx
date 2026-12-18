import { useSiteOverrides } from '../context/SiteOverridesContext';
import { Lang } from '../i18n/types';
import { UI_STRINGS } from '../i18n/uiStrings';
import { buildPath } from '../utils/router';
import { SeoHead } from '../utils/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EightPointStar } from '../components/EightPointStar';

interface AboutPageProps {
  lang: Lang;
  onNavigate: (path: string) => void;
}

export function AboutPage({ lang, onNavigate }: AboutPageProps) {
  const { getAboutStory } = useSiteOverrides();
  const strings = UI_STRINGS[lang];
  const breadcrumbs = [
    { name: strings.breadcrumbs.home, path: buildPath(lang, '') },
    { name: strings.nav.about, path: buildPath(lang, 'about') },
  ];

  return (
    <>
      <SeoHead
        lang={lang}
        htmlLang={strings.htmlLang}
        ogLocale={strings.ogLocale}
        subPath="about"
        title={strings.aboutPage.seoTitle}
        description={strings.aboutPage.seoDescription}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#14263F] text-[#FAF6EC] py-12 lg:py-16 border-b border-[#1F3A5F]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} variant="dark" />
          <p className="text-xs font-semibold text-[#D9B35E] mb-2">
            {strings.aboutPage.kicker}
          </p>
          <h1
            className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold text-[#FAF6EC]"
            style={{ textWrap: 'balance' }}
          >
            {strings.aboutPage.title}
          </h1>
          <p className="mt-4 text-base text-[#F1EAD8]/90 leading-relaxed">
            {strings.aboutPage.intro}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#FAF6EC]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* [MY STORY] Editable Author Section */}
          <div className="bg-white border border-[#E3D8BE] rounded-xl p-6 sm:p-8 space-y-4">
            <h2 className="font-[var(--font-display)] text-3xl font-bold text-[#14263F]">
              {strings.aboutPage.storyHeading}
            </h2>
            <div className="rounded-lg bg-[#F1EAD8]/70 border border-dashed border-[#B8892B]/60 p-5 text-sm sm:text-base text-[#14263F] leading-relaxed whitespace-pre-line">
              {getAboutStory(lang)}
            </div>
          </div>

          {/* Editorial & Affiliate Principles */}
          <div className="space-y-4">
            <h2 className="font-[var(--font-display)] text-3xl font-bold text-[#14263F]">
              {strings.aboutPage.principlesHeading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {strings.aboutPage.principles.map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-[#E3D8BE] rounded-xl p-6 space-y-3"
                >
                  <EightPointStar className="w-4 h-4 text-[#8A6414]" />
                  <h3 className="font-[var(--font-display)] text-xl font-bold text-[#14263F]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#424B57] leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

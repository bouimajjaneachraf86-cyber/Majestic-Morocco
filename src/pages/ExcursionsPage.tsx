import { useSiteOverrides } from '../context/SiteOverridesContext';
import { EXCURSIONS_DATA } from '../i18n/experiencesData';
import { Lang } from '../i18n/types';
import { UI_STRINGS } from '../i18n/uiStrings';
import { buildPath } from '../utils/router';
import { SeoHead } from '../utils/seo';
import { AffiliateButton } from '../components/AffiliateButton';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PartnerWidgetSlot } from '../components/PartnerWidgetSlot';
import { ResilientImage } from '../components/ResilientImage';

interface ExcursionsPageProps {
  lang: Lang;
  onNavigate: (path: string) => void;
}

export function ExcursionsPage({ lang, onNavigate }: ExcursionsPageProps) {
  const { config } = useSiteOverrides();
  const strings = UI_STRINGS[lang];
  const excursions = EXCURSIONS_DATA[lang];

  const breadcrumbs = [
    { name: strings.breadcrumbs.home, path: buildPath(lang, '') },
    { name: strings.nav.excursions, path: buildPath(lang, 'excursions') },
  ];

  return (
    <>
      <SeoHead
        lang={lang}
        htmlLang={strings.htmlLang}
        ogLocale={strings.ogLocale}
        subPath="excursions"
        title={strings.excursionsPage.seoTitle}
        description={strings.excursionsPage.seoDescription}
        keywords={strings.excursionsPage.seoKeywords}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#14263F] text-[#FAF6EC] py-12 lg:py-16 border-b border-[#1F3A5F]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} variant="dark" />
          <p className="text-xs font-semibold text-[#D9B35E] mb-2">
            {strings.excursionsPage.kicker}
          </p>
          <h1
            className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold text-[#FAF6EC] max-w-3xl"
            style={{ textWrap: 'balance' }}
          >
            {strings.excursionsPage.title}
          </h1>
          <p className="mt-4 text-base text-[#F1EAD8]/90 max-w-2xl leading-relaxed">
            {strings.excursionsPage.intro}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#FAF6EC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <PartnerWidgetSlot
            partnerTag="GetYourGuide / Viator"
            title={strings.excursionsPage.widgetSlotTitle}
            note={strings.excursionsPage.widgetSlotNote}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {excursions.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-[#E3D8BE] rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] bg-[#E8DEC4] border-b border-[#E3D8BE]">
                    <ResilientImage
                      src={config.images[item.imageKey]}
                      alt={item.imageAlt}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-4">
                    <div>
                      <p className="text-xs font-medium text-[#8A6414]">
                        {item.departureNote}
                      </p>
                      <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#14263F] mt-1">
                        {item.title}
                      </h2>
                    </div>

                    <p className="text-sm text-[#424B57] leading-relaxed">
                      {item.summary}
                    </p>

                    <div className="pt-3 border-t border-[#F1EAD8] space-y-2">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1F3A5F]">
                        {strings.excursionsPage.highlightsHeading}
                      </h3>
                      <ul className="space-y-1.5 text-sm text-[#424B57]">
                        {item.highlights.map((hl) => (
                          <li key={hl} className="flex gap-2">
                            <span aria-hidden="true" className="text-[#8A6414]">
                              —
                            </span>
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="text-xs text-[#424B57] bg-[#FAF6EC] border border-[#E3D8BE] rounded-lg p-3 leading-relaxed">
                      {item.practicalNote}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-[#F1EAD8]">
                  <AffiliateButton
                    partner={item.partner}
                    label={strings.excursionsPage.ctaLabel}
                    lang={lang}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

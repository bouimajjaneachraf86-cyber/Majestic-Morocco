import { useSiteOverrides } from '../context/SiteOverridesContext';
import { STAY_DESTINATIONS } from '../i18n/stayAndCarsData';
import { Lang } from '../i18n/types';
import { UI_STRINGS } from '../i18n/uiStrings';
import { buildPath } from '../utils/router';
import { SeoHead } from '../utils/seo';
import { AffiliateButton } from '../components/AffiliateButton';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PartnerWidgetSlot } from '../components/PartnerWidgetSlot';
import { ResilientImage } from '../components/ResilientImage';

interface StayPageProps {
  lang: Lang;
  onNavigate: (path: string) => void;
}

export function StayPage({ lang, onNavigate }: StayPageProps) {
  const { config } = useSiteOverrides();
  const strings = UI_STRINGS[lang];
  const destinations = STAY_DESTINATIONS[lang];

  const breadcrumbs = [
    { name: strings.breadcrumbs.home, path: buildPath(lang, '') },
    { name: strings.nav.stay, path: buildPath(lang, 'stay') },
  ];

  return (
    <>
      <SeoHead
        lang={lang}
        htmlLang={strings.htmlLang}
        ogLocale={strings.ogLocale}
        subPath="stay"
        title={strings.stayPage.seoTitle}
        description={strings.stayPage.seoDescription}
        keywords={strings.stayPage.seoKeywords}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#14263F] text-[#FAF6EC] py-12 lg:py-16 border-b border-[#1F3A5F]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} variant="dark" />
          <p className="text-xs font-semibold text-[#D9B35E] mb-2">
            {strings.stayPage.kicker}
          </p>
          <h1
            className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold text-[#FAF6EC] max-w-3xl"
            style={{ textWrap: 'balance' }}
          >
            {strings.stayPage.title}
          </h1>
          <p className="mt-4 text-base text-[#F1EAD8]/90 max-w-2xl leading-relaxed">
            {strings.stayPage.intro}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#FAF6EC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <PartnerWidgetSlot
            partnerTag="Booking.com"
            title={strings.stayPage.widgetSlotTitle}
            note={strings.stayPage.widgetSlotNote}
          />

          <div className="space-y-8">
            {destinations.map((dest) => (
              <article
                key={dest.id}
                className="bg-white border border-[#E3D8BE] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-5 min-h-[240px] bg-[#E8DEC4]">
                  <ResilientImage
                    src={config.images[dest.imageKey]}
                    alt={dest.imageAlt}
                    fallbackTitle={dest.city}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-medium text-[#8A6414]">
                        {dest.regionNote}
                      </p>
                      <h2 className="font-[var(--font-display)] text-3xl font-bold text-[#14263F] mt-1">
                        {dest.city}
                      </h2>
                    </div>

                    <p className="text-sm sm:text-base text-[#424B57] leading-relaxed">
                      {dest.summary}
                    </p>

                    <div className="pt-3 border-t border-[#F1EAD8] space-y-3">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1F3A5F]">
                        {strings.stayPage.areasHeading}
                      </h3>
                      <div className="space-y-2.5">
                        {dest.bestAreas.map((area) => (
                          <div key={area.name}>
                            <p className="text-sm font-semibold text-[#14263F]">
                              {area.name}
                            </p>
                            <p className="text-sm text-[#424B57] leading-relaxed">
                              {area.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#F1EAD8] space-y-2">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1F3A5F]">
                        {strings.stayPage.tipsHeading}
                      </h3>
                      <ul className="space-y-1.5 text-sm text-[#424B57]">
                        {dest.practicalTips.map((tip) => (
                          <li key={tip} className="flex gap-2">
                            <span aria-hidden="true" className="text-[#8A6414]">
                              —
                            </span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#F1EAD8]">
                    <AffiliateButton
                      partner="bookingCom"
                      label={`${strings.stayPage.ctaLabel} — ${dest.city}`}
                      lang={lang}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

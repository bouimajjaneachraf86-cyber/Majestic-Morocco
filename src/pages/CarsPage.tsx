import { useSiteOverrides } from '../context/SiteOverridesContext';
import { CAR_RENTAL_TOPICS } from '../i18n/stayAndCarsData';
import { Lang } from '../i18n/types';
import { UI_STRINGS } from '../i18n/uiStrings';
import { buildPath } from '../utils/router';
import { SeoHead } from '../utils/seo';
import { AffiliateButton } from '../components/AffiliateButton';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PartnerWidgetSlot } from '../components/PartnerWidgetSlot';
import { ResilientImage } from '../components/ResilientImage';

interface CarsPageProps {
  lang: Lang;
  onNavigate: (path: string) => void;
}

export function CarsPage({ lang, onNavigate }: CarsPageProps) {
  const { config } = useSiteOverrides();
  const strings = UI_STRINGS[lang];
  const topics = CAR_RENTAL_TOPICS[lang];

  const breadcrumbs = [
    { name: strings.breadcrumbs.home, path: buildPath(lang, '') },
    { name: strings.nav.cars, path: buildPath(lang, 'cars') },
  ];

  return (
    <>
      <SeoHead
        lang={lang}
        htmlLang={strings.htmlLang}
        ogLocale={strings.ogLocale}
        subPath="cars"
        title={strings.carsPage.seoTitle}
        description={strings.carsPage.seoDescription}
        keywords={strings.carsPage.seoKeywords}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#14263F] text-[#FAF6EC] py-12 lg:py-16 border-b border-[#1F3A5F]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} variant="dark" />
            <p className="text-xs font-semibold text-[#D9B35E]">
              {strings.carsPage.kicker}
            </p>
            <h1
              className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold text-[#FAF6EC]"
              style={{ textWrap: 'balance' }}
            >
              {strings.carsPage.title}
            </h1>
            <p className="text-base text-[#F1EAD8]/90 leading-relaxed max-w-2xl">
              {strings.carsPage.intro}
            </p>
            <div className="pt-2">
              <AffiliateButton
                partner="discoverCars"
                label={strings.carsPage.ctaLabel}
                lang={lang}
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#D9B35E]/35">
              <ResilientImage
                src={config.images.atlas}
                alt="Paved road curving through Morocco's High Atlas Mountains"
                fallbackTitle="Morocco Road Trips"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#FAF6EC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <PartnerWidgetSlot
            partnerTag="DiscoverCars"
            title={strings.carsPage.widgetSlotTitle}
            note={strings.carsPage.widgetSlotNote}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {topics.map((topic, index) => (
              <article
                key={topic.id}
                className="bg-white border border-[#E3D8BE] rounded-xl p-6 sm:p-8 space-y-4"
              >
                <p className="text-xs font-semibold text-[#8A6414]">
                  0{index + 1}.
                </p>
                <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#14263F]">
                  {topic.title}
                </h2>
                <p className="text-sm text-[#424B57] leading-relaxed">
                  {topic.summary}
                </p>
                <ul className="pt-3 border-t border-[#F1EAD8] space-y-2 text-sm text-[#14263F]">
                  {topic.points.map((pt) => (
                    <li key={pt} className="flex gap-2 leading-relaxed">
                      <span aria-hidden="true" className="text-[#8A6414]">
                        —
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="bg-[#F1EAD8] border border-[#D4C8AA] rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1 max-w-xl">
              <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#14263F]">
                {strings.carsPage.ctaLabel}
              </h2>
              <p className="text-sm text-[#424B57]">
                {strings.affiliate.fullDisclosure}
              </p>
            </div>
            <AffiliateButton
              partner="discoverCars"
              label={strings.carsPage.ctaLabel}
              lang={lang}
              showShortDisclosure={false}
            />
          </div>
        </div>
      </section>
    </>
  );
}

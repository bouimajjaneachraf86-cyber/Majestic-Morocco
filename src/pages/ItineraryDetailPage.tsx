import { ArrowLeft } from 'lucide-react';
import { useSiteOverrides } from '../context/SiteOverridesContext';
import { Lang } from '../i18n/types';
import { buildPath } from '../utils/router';
import { SeoHead } from '../utils/seo';
import { AffiliateButton } from '../components/AffiliateButton';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ResilientImage } from '../components/ResilientImage';

interface ItineraryDetailPageProps {
  lang: Lang;
  slug: string;
  onNavigate: (path: string) => void;
}

export function ItineraryDetailPage({
  lang,
  slug,
  onNavigate,
}: ItineraryDetailPageProps) {
  const { config, getUiStrings, getItineraries } = useSiteOverrides();
  const strings = getUiStrings(lang);
  const itineraries = getItineraries(lang);
  const itinerary = itineraries.find((item) => item.slug === slug) || itineraries[0];

  const subPath = `itineraries/${itinerary.slug}`;
  const breadcrumbs = [
    { name: strings.breadcrumbs.home, path: buildPath(lang, '') },
    { name: strings.nav.itineraries, path: buildPath(lang, 'itineraries') },
    { name: itinerary.title, path: buildPath(lang, subPath) },
  ];

  return (
    <>
      <SeoHead
        lang={lang}
        htmlLang={strings.htmlLang}
        ogLocale={strings.ogLocale}
        subPath={subPath}
        title={itinerary.seoTitle}
        description={itinerary.seoDescription}
        keywords={itinerary.seoKeywords}
        image={config.images[itinerary.imageKey]}
        breadcrumbs={breadcrumbs}
        articleSchema={{
          headline: itinerary.title,
          description: itinerary.seoDescription,
          image: config.images[itinerary.imageKey],
          datePublished: '2026-01-15',
        }}
      />

      <section className="bg-[#14263F] text-[#FAF6EC] py-12 lg:py-16 border-b border-[#1F3A5F]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} variant="dark" />
            <p className="text-xs font-semibold text-[#D9B35E]">
              {itinerary.durationLabel} · {itinerary.routeSummary}
            </p>
            <h1
              className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold text-[#FAF6EC]"
              style={{ textWrap: 'balance' }}
            >
              {itinerary.title}
            </h1>
            <p className="text-base text-[#F1EAD8]/90 leading-relaxed max-w-2xl">
              {itinerary.intro}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#D9B35E]/35">
              <ResilientImage
                src={config.images[itinerary.imageKey]}
                alt={itinerary.imageAlt}
                fallbackTitle={itinerary.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#FAF6EC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Day-by-day plan */}
          <div className="lg:col-span-8 space-y-6">
            {itinerary.days.map((day) => (
              <article
                key={day.dayLabel}
                className="bg-white border border-[#E3D8BE] rounded-xl p-6 sm:p-8 space-y-4"
              >
                <div>
                  <p className="text-xs font-semibold text-[#8A6414]">
                    {day.dayLabel}
                  </p>
                  <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#14263F] mt-1">
                    {day.title}
                  </h2>
                </div>

                <dl className="space-y-4 pt-3 border-t border-[#F1EAD8] text-sm leading-relaxed">
                  <div>
                    <dt className="font-semibold text-[#1F3A5F]">
                      {strings.itinerariesPage.morning}
                    </dt>
                    <dd className="text-[#424B57] mt-0.5">{day.morning}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#1F3A5F]">
                      {strings.itinerariesPage.afternoon}
                    </dt>
                    <dd className="text-[#424B57] mt-0.5">{day.afternoon}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#1F3A5F]">
                      {strings.itinerariesPage.evening}
                    </dt>
                    <dd className="text-[#424B57] mt-0.5">{day.evening}</dd>
                  </div>
                </dl>
              </article>
            ))}

            <div className="pt-2">
              <a
                href={buildPath(lang, 'itineraries')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(buildPath(lang, 'itineraries'));
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F3A5F] hover:text-[#8A6414] underline underline-offset-4"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>{strings.itinerariesPage.backToList}</span>
              </a>
            </div>
          </div>

          {/* Sidebar: Where to stay, how to get around, what to book */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#E3D8BE] rounded-xl p-6 space-y-3">
              <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#14263F]">
                {strings.itinerariesPage.whereToStay}
              </h2>
              <p className="text-sm text-[#424B57] leading-relaxed">
                {itinerary.whereToStay}
              </p>
            </div>

            <div className="bg-white border border-[#E3D8BE] rounded-xl p-6 space-y-3">
              <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#14263F]">
                {strings.itinerariesPage.howToGetAround}
              </h2>
              <p className="text-sm text-[#424B57] leading-relaxed">
                {itinerary.howToGetAround}
              </p>
            </div>

            <div className="bg-[#F1EAD8] border border-[#D4C8AA] rounded-xl p-6 space-y-5">
              <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#14263F]">
                {strings.itinerariesPage.whatToBook}
              </h2>

              <div className="space-y-5 divide-y divide-[#D4C8AA]">
                {itinerary.whatToBook.map((item, idx) => (
                  <div
                    key={item.label}
                    className={idx > 0 ? 'pt-5 space-y-3' : 'space-y-3'}
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#14263F]">
                        {item.label}
                      </p>
                      <p className="text-xs text-[#424B57] mt-1 leading-relaxed">
                        {item.note}
                      </p>
                    </div>
                    <AffiliateButton
                      partner={item.partner}
                      label={item.ctaLabel}
                      lang={lang}
                      fullWidth
                    />
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

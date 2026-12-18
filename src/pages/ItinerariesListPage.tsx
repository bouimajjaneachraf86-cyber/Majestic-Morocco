import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useSiteOverrides } from '../context/SiteOverridesContext';
import { Lang } from '../i18n/types';
import { buildPath } from '../utils/router';
import { SeoHead } from '../utils/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ResilientImage } from '../components/ResilientImage';

interface ItinerariesListPageProps {
  lang: Lang;
  onNavigate: (path: string) => void;
}

export function ItinerariesListPage({
  lang,
  onNavigate,
}: ItinerariesListPageProps) {
  const { config, getUiStrings, getItineraries } = useSiteOverrides();
  const [durationFilter, setDurationFilter] = useState<'all' | 2 | 3 | 4>('all');
  const strings = getUiStrings(lang);
  const allItineraries = getItineraries(lang);

  const filtered =
    durationFilter === 'all'
      ? allItineraries
      : allItineraries.filter((item) => item.durationDays === durationFilter);

  const breadcrumbs = [
    { name: strings.breadcrumbs.home, path: buildPath(lang, '') },
    { name: strings.nav.itineraries, path: buildPath(lang, 'itineraries') },
  ];

  return (
    <>
      <SeoHead
        lang={lang}
        htmlLang={strings.htmlLang}
        ogLocale={strings.ogLocale}
        subPath="itineraries"
        title={strings.itinerariesPage.seoTitle}
        description={strings.itinerariesPage.seoDescription}
        keywords={strings.itinerariesPage.seoKeywords}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#14263F] text-[#FAF6EC] py-12 lg:py-16 border-b border-[#1F3A5F]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} variant="dark" />
          <p className="text-xs font-semibold text-[#D9B35E] mb-2">
            {strings.itinerariesPage.kicker}
          </p>
          <h1
            className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold text-[#FAF6EC] max-w-3xl"
            style={{ textWrap: 'balance' }}
          >
            {strings.itinerariesPage.title}
          </h1>
          <p className="mt-4 text-base text-[#F1EAD8]/90 max-w-2xl leading-relaxed">
            {strings.itinerariesPage.intro}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#FAF6EC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Interactive duration tabs */}
          <div
            role="tablist"
            aria-label="Filter itineraries by duration"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-[#E3D8BE] rounded-lg"
          >
            {(['all', 2, 3, 4] as const).map((option) => {
              const active = durationFilter === option;
              const label =
                option === 'all'
                  ? strings.itinerariesPage.filterAll
                  : strings.itinerariesPage.filterDays(option);
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setDurationFilter(option)}
                  className={`px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1F3A5F] text-[#FAF6EC]'
                      : 'text-[#1F3A5F] hover:bg-[#F1EAD8]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {filtered.map((item) => {
              const detailPath = buildPath(lang, `itineraries/${item.slug}`);
              return (
                <article
                  key={item.slug}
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
                    <div className="p-6 space-y-3">
                      <p className="text-xs font-medium text-[#8A6414]">
                        {item.durationLabel} · {item.routeSummary}
                      </p>
                      <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#14263F]">
                        {item.title}
                      </h2>
                      <p className="text-sm text-[#424B57] leading-relaxed">
                        {item.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-[#F1EAD8]">
                    <a
                      href={detailPath}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(detailPath);
                      }}
                      className="w-full inline-flex items-center justify-between px-4 py-2.5 min-h-[40px] text-xs font-semibold text-[#1F3A5F] bg-[#FAF6EC] hover:bg-[#F1EAD8] border border-[#E3D8BE] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <span>{strings.home.readItinerary}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

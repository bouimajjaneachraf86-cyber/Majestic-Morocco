import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowRight,
  BedDouble,
  Car,
  Compass,
  MapPin,
  Search,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { useSiteOverrides } from '../context/SiteOverridesContext';
import { Lang } from '../i18n/types';
import { buildPath } from '../utils/router';
import { SeoHead } from '../utils/seo';
import { EightPointStar } from '../components/EightPointStar';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  lang: Lang;
  onNavigate: (path: string) => void;
}

export function HomePage({ lang, onNavigate }: HomePageProps) {
  const {
    config,
    getHeroTitle,
    getHeroSubtitle,
    getUiStrings,
    getItineraries,
    getGuides,
  } = useSiteOverrides();
  const strings = getUiStrings(lang);
  const itineraries = getItineraries(lang);
  const guides = getGuides(lang);

  const [searchQuery, setSearchQuery] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const matchedItineraries = itineraries
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.shortDescription.toLowerCase().includes(q) ||
          item.routeSummary.toLowerCase().includes(q),
      )
      .map((item) => ({
        id: `itinerary-${item.slug}`,
        type: strings.home.searchTypeItinerary,
        title: item.title,
        subtitle: item.durationLabel,
        path: buildPath(lang, `itineraries/${item.slug}`),
      }));

    const matchedGuides = guides
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.excerpt.toLowerCase().includes(q) ||
          item.categoryLabel.toLowerCase().includes(q),
      )
      .map((item) => ({
        id: `guide-${item.slug}`,
        type: strings.home.searchTypeGuide,
        title: item.title,
        subtitle: item.categoryLabel,
        path: buildPath(lang, `guides/${item.slug}`),
      }));

    return [...matchedItineraries, ...matchedGuides];
  }, [searchQuery, itineraries, guides, lang, strings]);

  const handlePlanClick = () => {
    const el = document.getElementById('plan-categories');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!pattern.test(newsletterEmail.trim())) {
      setNewsletterError(strings.home.newsletterError);
      return;
    }
    setNewsletterError('');
    setNewsletterSubmitted(true);
  };

  const categories = [
    {
      key: 'stay',
      icon: BedDouble,
      path: buildPath(lang, 'stay'),
      ...strings.home.categories.stay,
    },
    {
      key: 'cars',
      icon: Car,
      path: buildPath(lang, 'cars'),
      ...strings.home.categories.cars,
    },
    {
      key: 'activities',
      icon: Compass,
      path: buildPath(lang, 'activities'),
      ...strings.home.categories.activities,
    },
    {
      key: 'excursions',
      icon: MapPin,
      path: buildPath(lang, 'excursions'),
      ...strings.home.categories.excursions,
    },
  ];

  return (
    <>
      <SeoHead
        lang={lang}
        htmlLang={strings.htmlLang}
        ogLocale={strings.ogLocale}
        subPath=""
        title={strings.home.seoTitle}
        description={strings.home.seoDescription}
        keywords={strings.home.seoKeywords}
      />

      {/* 1. Hero Section (Deep Navy #1F3A5F / #14263F) */}
      <section className="bg-gradient-to-b from-[#14263F] to-[#1F3A5F] text-[#FAF6EC] py-12 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#D9B35E] tracking-wide">
                <EightPointStar className="w-3.5 h-3.5 shrink-0" />
                <span>{strings.home.heroKicker}</span>
              </div>

              <h1
                className="font-[var(--font-display)] font-bold tracking-tight leading-[1.06] text-[#FAF6EC] max-w-xl"
                style={{
                  fontSize: 'clamp(2.35rem, 4.2vw, 3.85rem)',
                  textWrap: 'balance',
                }}
              >
                {getHeroTitle(lang)}
              </h1>

              <p className="text-base sm:text-lg text-[#F1EAD8]/90 leading-relaxed max-w-[58ch]">
                {getHeroSubtitle(lang)}
              </p>
            </div>

            <div className="pt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handlePlanClick}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold bg-[#D9B35E] hover:bg-[#C69C44] text-[#14263F] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{strings.home.ctaPlan}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={buildPath(lang, 'itineraries')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(buildPath(lang, 'itineraries'));
                }}
                className="inline-flex items-center justify-center px-5 py-3 min-h-[44px] text-sm font-semibold text-[#FAF6EC] border border-[#D9B35E]/55 hover:bg-[#14263F]/60 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                {strings.home.ctaItineraries}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] sm:min-h-[340px] rounded-xl overflow-hidden border border-[#D9B35E]/35 bg-[#14263F]">
              <ResilientImage
                src={config.images.hero}
                alt="Marrakech medina rooftops at sunset with Koutoubia minaret and Atlas Mountains"
                fallbackTitle="Marrakech Medina & Atlas Horizon"
                priority
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Four Category Cards */}
      <section
        id="plan-categories"
        className="py-14 lg:py-20 bg-[#FAF6EC] border-b border-[#E3D8BE]"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <h2
              className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold text-[#14263F]"
              style={{ textWrap: 'balance' }}
            >
              {strings.home.categoriesHeading}
            </h2>
            <p className="text-sm sm:text-base text-[#424B57] leading-relaxed">
              {strings.home.categoriesSubheading}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <a
                  key={cat.key}
                  href={cat.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(cat.path);
                  }}
                  className="group bg-white border border-[#E3D8BE] hover:border-[#8A6414] rounded-xl p-6 flex flex-col justify-between transition-colors duration-150"
                >
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-lg bg-[#F1EAD8] text-[#1F3A5F] flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-[var(--font-display)] text-2xl font-bold text-[#14263F]">
                      {cat.title}
                    </h3>
                    <p className="text-sm text-[#424B57] leading-relaxed">{cat.text}</p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-[#F1EAD8] flex items-center justify-between text-xs font-semibold text-[#8A6414] group-hover:text-[#1F3A5F]">
                    <span>{cat.linkLabel}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Popular Short Itineraries */}
      <section className="py-14 lg:py-20 bg-[#F1EAD8]/60 border-b border-[#E3D8BE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl space-y-2">
              <h2
                className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold text-[#14263F]"
                style={{ textWrap: 'balance' }}
              >
                {strings.home.itinerariesHeading}
              </h2>
              <p className="text-sm sm:text-base text-[#424B57] leading-relaxed">
                {strings.home.itinerariesSubheading}
              </p>
            </div>

            <a
              href={buildPath(lang, 'itineraries')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(buildPath(lang, 'itineraries'));
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8A6414] hover:text-[#1F3A5F] underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>{strings.home.viewAllItineraries}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {itineraries.map((item) => {
              const itemPath = buildPath(lang, `itineraries/${item.slug}`);
              return (
                <article
                  key={item.slug}
                  className="bg-white border border-[#E3D8BE] rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] bg-[#E8DEC4] overflow-hidden border-b border-[#E3D8BE]">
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
                      <h3 className="font-[var(--font-display)] text-2xl font-bold text-[#14263F] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#424B57] leading-relaxed">
                        {item.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-[#F1EAD8]">
                    <a
                      href={itemPath}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(itemPath);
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

      {/* 4. Why Travel With Majestic Morocco + Search Box */}
      <section className="py-14 lg:py-20 bg-[#FAF6EC] border-b border-[#E3D8BE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="space-y-8">
            <div className="max-w-2xl space-y-2">
              <h2
                className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold text-[#14263F]"
                style={{ textWrap: 'balance' }}
              >
                {strings.home.whyHeading}
              </h2>
              <p className="text-sm sm:text-base text-[#424B57] leading-relaxed">
                {strings.home.whySubheading}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
              {strings.home.whyItems.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="bg-white border border-[#E3D8BE] rounded-xl p-6 space-y-3"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#8A6414]">
                    <EightPointStar className="w-3.5 h-3.5" />
                    <span>0{idx + 1}.</span>
                  </div>
                  <h3 className="font-[var(--font-display)] text-2xl font-bold text-[#14263F]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#424B57] leading-relaxed">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Search box for guides and itineraries */}
          <div className="bg-white border border-[#E3D8BE] rounded-xl p-6 sm:p-8 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#14263F]">
                  {strings.home.searchHeading}
                </h2>
                <p className="text-sm text-[#424B57]">
                  {strings.home.searchSubheading}
                </p>
              </div>
              <a
                href={buildPath(lang, 'guides')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(buildPath(lang, 'guides'));
                }}
                className="text-xs font-semibold text-[#8A6414] hover:text-[#1F3A5F] underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                {strings.nav.guides} →
              </a>
            </div>

            <div className="relative">
              <Search
                className="w-4 h-4 text-[#8A6414] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="home-guide-search" className="sr-only">
                {strings.home.searchHeading}
              </label>
              <input
                id="home-guide-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={strings.home.searchPlaceholder}
                className="w-full pl-10 pr-4 py-3 min-h-[44px] text-sm text-[#14263F] bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
              />
            </div>

            {searchQuery.trim().length > 0 && (
              <div className="pt-2 border-t border-[#F1EAD8]">
                {searchResults.length === 0 ? (
                  <p className="text-sm text-[#424B57]">{strings.home.searchNoResults}</p>
                ) : (
                  <ul className="divide-y divide-[#F1EAD8]">
                    {searchResults.map((res) => (
                      <li key={res.id}>
                        <a
                          href={res.path}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(res.path);
                          }}
                          className="py-3 flex items-center justify-between gap-4 hover:bg-[#FAF6EC] px-2 rounded-lg transition-colors"
                        >
                          <div>
                            <p className="text-xs font-medium text-[#8A6414]">
                              {res.type} · {res.subtitle}
                            </p>
                            <p className="text-sm font-semibold text-[#14263F]">
                              {res.title}
                            </p>
                          </div>
                          <ArrowRight
                            className="w-4 h-4 text-[#1F3A5F] shrink-0"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. Newsletter Signup */}
      <section className="py-14 lg:py-16 bg-[#F1EAD8]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#E3D8BE] rounded-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-2">
              <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#14263F]">
                {strings.home.newsletterHeading}
              </h2>
              <p className="text-sm text-[#424B57] leading-relaxed max-w-xl">
                {strings.home.newsletterText}
              </p>
            </div>

            <div className="lg:col-span-5">
              {newsletterSubmitted ? (
                <div
                  role="status"
                  className="flex items-start gap-2.5 p-4 rounded-lg bg-[#FAF6EC] border border-[#D4C8AA] text-sm text-[#14263F]"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{strings.home.newsletterSuccess}</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} noValidate className="space-y-2">
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <label htmlFor="newsletter-email" className="sr-only">
                      {strings.home.newsletterPlaceholder}
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => {
                        setNewsletterEmail(e.target.value);
                        if (newsletterError) setNewsletterError('');
                      }}
                      placeholder={strings.home.newsletterPlaceholder}
                      aria-invalid={Boolean(newsletterError)}
                      className="flex-1 px-3.5 py-2.5 min-h-[44px] text-sm bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg text-[#14263F]"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 min-h-[44px] text-sm font-semibold bg-[#1F3A5F] hover:bg-[#14263F] text-[#FAF6EC] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {strings.home.newsletterButton}
                    </button>
                  </div>
                  {newsletterError && (
                    <p className="flex items-center gap-1.5 text-xs text-[#B91C1C] font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{newsletterError}</span>
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

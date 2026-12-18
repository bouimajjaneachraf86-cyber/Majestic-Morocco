import { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { useSiteOverrides } from '../context/SiteOverridesContext';
import { GuideCategory, Lang } from '../i18n/types';
import { buildPath } from '../utils/router';
import { SeoHead } from '../utils/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ResilientImage } from '../components/ResilientImage';

interface GuidesListPageProps {
  lang: Lang;
  onNavigate: (path: string) => void;
}

export function GuidesListPage({ lang, onNavigate }: GuidesListPageProps) {
  const { config, getUiStrings, getGuides } = useSiteOverrides();
  const [category, setCategory] = useState<'all' | GuideCategory>('all');
  const [query, setQuery] = useState('');
  const strings = getUiStrings(lang);
  const allGuides = getGuides(lang);

  const filtered = allGuides.filter((article) => {
    const matchesCategory = category === 'all' || article.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      article.categoryLabel.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  const breadcrumbs = [
    { name: strings.breadcrumbs.home, path: buildPath(lang, '') },
    { name: strings.nav.guides, path: buildPath(lang, 'guides') },
  ];

  const categoryTabs: { key: 'all' | GuideCategory; label: string }[] = [
    { key: 'all', label: strings.guidesPage.categories.all },
    { key: 'marrakech', label: strings.guidesPage.categories.marrakech },
    { key: 'sahara', label: strings.guidesPage.categories.sahara },
    { key: 'practical', label: strings.guidesPage.categories.practical },
  ];

  return (
    <>
      <SeoHead
        lang={lang}
        htmlLang={strings.htmlLang}
        ogLocale={strings.ogLocale}
        subPath="guides"
        title={strings.guidesPage.seoTitle}
        description={strings.guidesPage.seoDescription}
        keywords={strings.guidesPage.seoKeywords}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#14263F] text-[#FAF6EC] py-12 lg:py-16 border-b border-[#1F3A5F]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} variant="dark" />
          <p className="text-xs font-semibold text-[#D9B35E] mb-2">
            {strings.guidesPage.kicker}
          </p>
          <h1
            className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold text-[#FAF6EC] max-w-3xl"
            style={{ textWrap: 'balance' }}
          >
            {strings.guidesPage.title}
          </h1>
          <p className="mt-4 text-base text-[#F1EAD8]/90 max-w-2xl leading-relaxed">
            {strings.guidesPage.intro}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#FAF6EC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter guides by topic"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-[#E3D8BE] rounded-lg self-start"
            >
              {categoryTabs.map((tab) => {
                const active = category === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(tab.key)}
                    className={`px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#1F3A5F] text-[#FAF6EC]'
                        : 'text-[#1F3A5F] hover:bg-[#F1EAD8]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search
                className="w-4 h-4 text-[#8A6414] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="guides-search" className="sr-only">
                {strings.home.searchPlaceholder}
              </label>
              <input
                id="guides-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={strings.home.searchPlaceholder}
                className="w-full pl-9 pr-3 py-2 min-h-[42px] text-sm bg-white border border-[#D4C8AA] rounded-lg text-[#14263F]"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <p className="text-sm text-[#424B57] bg-white border border-[#E3D8BE] rounded-xl p-6">
              {strings.home.searchNoResults}
            </p>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {filtered.map((article) => {
                const path = buildPath(lang, `guides/${article.slug}`);
                return (
                  <article
                    key={article.slug}
                    className="bg-white border border-[#E3D8BE] rounded-xl overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[4/3] bg-[#E8DEC4] border-b border-[#E3D8BE]">
                        <ResilientImage
                          src={config.images[article.imageKey]}
                          alt={article.imageAlt}
                          fallbackTitle={article.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-6 space-y-3">
                        <p className="text-xs font-medium text-[#8A6414]">
                          {article.categoryLabel} · {article.readTime}
                        </p>
                        <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#14263F] leading-snug">
                          {article.title}
                        </h2>
                        <p className="text-sm text-[#424B57] leading-relaxed">
                          {article.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-4 border-t border-[#F1EAD8]">
                      <a
                        href={path}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(path);
                        }}
                        className="w-full inline-flex items-center justify-between px-4 py-2.5 min-h-[40px] text-xs font-semibold text-[#1F3A5F] bg-[#FAF6EC] hover:bg-[#F1EAD8] border border-[#E3D8BE] rounded-lg transition-colors whitespace-nowrap"
                      >
                        <span>{strings.guidesPage.readGuide}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

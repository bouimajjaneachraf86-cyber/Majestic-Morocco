import { ArrowLeft } from 'lucide-react';
import { useSiteOverrides } from '../context/SiteOverridesContext';
import { Lang } from '../i18n/types';
import { buildPath } from '../utils/router';
import { SeoHead } from '../utils/seo';
import { AffiliateButton } from '../components/AffiliateButton';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ResilientImage } from '../components/ResilientImage';

interface GuideDetailPageProps {
  lang: Lang;
  slug: string;
  onNavigate: (path: string) => void;
}

export function GuideDetailPage({
  lang,
  slug,
  onNavigate,
}: GuideDetailPageProps) {
  const { config, getUiStrings, getGuides } = useSiteOverrides();
  const strings = getUiStrings(lang);
  const guides = getGuides(lang);
  const article = guides.find((item) => item.slug === slug) || guides[0];

  const subPath = `guides/${article.slug}`;
  const breadcrumbs = [
    { name: strings.breadcrumbs.home, path: buildPath(lang, '') },
    { name: strings.nav.guides, path: buildPath(lang, 'guides') },
    { name: article.title, path: buildPath(lang, subPath) },
  ];

  return (
    <>
      <SeoHead
        lang={lang}
        htmlLang={strings.htmlLang}
        ogLocale={strings.ogLocale}
        subPath={subPath}
        title={article.seoTitle}
        description={article.seoDescription}
        keywords={article.seoKeywords}
        image={config.images[article.imageKey]}
        breadcrumbs={breadcrumbs}
        articleSchema={{
          headline: article.title,
          description: article.seoDescription,
          image: config.images[article.imageKey],
          datePublished: '2026-01-15',
        }}
      />

      <section className="bg-[#14263F] text-[#FAF6EC] py-12 lg:py-16 border-b border-[#1F3A5F]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} variant="dark" />
          <p className="text-xs font-semibold text-[#D9B35E]">
            {article.categoryLabel} · {article.readTime} · {article.publishedPlaceholder}
          </p>
          <h1
            className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold text-[#FAF6EC]"
            style={{ textWrap: 'balance' }}
          >
            {article.title}
          </h1>
          <p className="text-base text-[#F1EAD8]/90 leading-relaxed">
            {article.excerpt}
          </p>
        </div>
      </section>

      <article className="py-12 lg:py-16 bg-[#FAF6EC]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="aspect-[16/10] rounded-xl overflow-hidden border border-[#E3D8BE] bg-[#E8DEC4]">
            <ResilientImage
              src={config.images[article.imageKey]}
              alt={article.imageAlt}
              fallbackTitle={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="bg-white border border-[#E3D8BE] rounded-xl p-6 sm:p-10 space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#14263F]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-sm sm:text-base text-[#424B57] leading-relaxed max-w-[70ch]"
                  >
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2 pt-1 text-sm sm:text-base text-[#14263F]">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex gap-2.5 leading-relaxed">
                        <span aria-hidden="true" className="text-[#8A6414]">
                          —
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="pt-6 border-t border-[#F1EAD8]">
              <AffiliateButton
                partner={article.relatedAction.partner}
                label={article.relatedAction.label}
                lang={lang}
              />
            </div>
          </div>

          <div>
            <a
              href={buildPath(lang, 'guides')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(buildPath(lang, 'guides'));
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F3A5F] hover:text-[#8A6414] underline underline-offset-4"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{strings.guidesPage.backToGuides}</span>
            </a>
          </div>
        </div>
      </article>
    </>
  );
}

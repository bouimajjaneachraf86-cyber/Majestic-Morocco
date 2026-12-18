import { ChangeEvent, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  SiteOverrides,
  useSiteOverrides,
} from '../context/SiteOverridesContext';
import { Lang } from '../i18n/types';
import { buildPath, SUPPORTED_LANGS } from '../utils/router';
import { SeoHead } from '../utils/seo';
import { BrandLogo } from '../components/BrandLogo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ResilientImage } from '../components/ResilientImage';

interface SiteEditorPageProps {
  lang: Lang;
  onNavigate: (path: string) => void;
  onHideEditorButton?: () => void;
}

type EditorTab =
  | 'brand'
  | 'sections'
  | 'content'
  | 'affiliates'
  | 'photos'
  | 'legal'
  | 'export';

const IMAGE_SLOTS: {
  key: keyof typeof SITE_CONFIG.images;
  label: string;
  usage: string;
}[] = [
  { key: 'hero', label: 'Hero Sunset Photo', usage: 'Home hero & Marrakech 3-day itinerary' },
  { key: 'riad', label: 'Riad Courtyard Photo', usage: 'Stay guide, Hammam & Marrakech riads guide' },
  { key: 'sahara', label: 'Sahara Dunes Photo', usage: 'Sahara itinerary, excursions & desert guide' },
  { key: 'essaouira', label: 'Essaouira Harbor Photo', usage: 'Essaouira weekend, coastal stay & food tour' },
  { key: 'atlas', label: 'Atlas Mountain Road Photo', usage: 'Car rental guide, Atlas excursions & Chefchaouen' },
  { key: 'souk', label: 'Medina Souk Lanterns Photo', usage: 'Activities & Fes stay guide' },
];

export function SiteEditorPage({
  lang,
  onNavigate,
  onHideEditorButton,
}: SiteEditorPageProps) {
  const {
    config,
    overrides,
    updateOverrides,
    importOverrides,
    resetOverrides,
    getHeroTitle,
    getHeroSubtitle,
    getAboutStory,
    getUiStrings,
    getItineraries,
    getGuides,
  } = useSiteOverrides();

  const [activeTab, setActiveTab] = useState<EditorTab>('brand');
  const [editLang, setEditLang] = useState<Lang>(lang);
  const [uploadError, setUploadError] = useState('');
  const [importMessage, setImportMessage] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const strings = getUiStrings(lang);
  const editStrings = getUiStrings(editLang);
  const editItineraries = getItineraries(editLang);
  const editGuides = getGuides(editLang);

  const [selectedItinerarySlug, setSelectedItinerarySlug] = useState<string>(
    editItineraries[0]?.slug || 'marrakech-3-days',
  );
  const [selectedGuideSlug, setSelectedGuideSlug] = useState<string>(
    editGuides[0]?.slug || 'best-riads-marrakech-2-nights',
  );

  const activeItinerary =
    editItineraries.find((i) => i.slug === selectedItinerarySlug) ||
    editItineraries[0];
  const activeGuide =
    editGuides.find((g) => g.slug === selectedGuideSlug) || editGuides[0];

  const breadcrumbs = [
    { name: strings.breadcrumbs.home, path: buildPath(lang, '') },
    { name: 'Site Editor', path: buildPath(lang, 'editor') },
  ];

  const handleImageFileUpload = (
    event: ChangeEvent<HTMLInputElement>,
    onResult: (dataUrl: string) => void,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 1_800_000) {
      setUploadError('Please choose an image smaller than 1.8 MB for browser storage.');
      return;
    }
    setUploadError('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onResult(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleImportJson = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as SiteOverrides;
        importOverrides(parsed);
        setImportMessage('Backup imported and applied to your live site.');
        setUploadError('');
      } catch {
        setUploadError('Invalid JSON backup file.');
      }
    };
    reader.readAsText(file);
  };

  const generatedTsConfig = `export const SITE_CONFIG = ${JSON.stringify(
    {
      brandName: config.brandName,
      logoFile: config.logoFile,
      email: config.email,
      gaId: config.gaId,
      affiliateLinks: config.affiliateLinks,
      socialLinks: config.socialLinks,
      legal: config.legal,
      images: config.images,
    },
    null,
    2,
  )} as const;\n`;

  const handleCopyConfig = async () => {
    try {
      await navigator.clipboard.writeText(generatedTsConfig);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(false);
    }
  };

  const handleDownloadBackup = () => {
    const payload = JSON.stringify(overrides, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'majestic-morocco-overrides.json';
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const tabs: { id: EditorTab; label: string }[] = [
    { id: 'brand', label: 'Logo, Menu & Hero' },
    { id: 'sections', label: 'Home & Footer' },
    { id: 'content', label: 'Itineraries & Guides' },
    { id: 'affiliates', label: 'Affiliate & Contact' },
    { id: 'photos', label: 'Photos' },
    { id: 'legal', label: 'About & Legal' },
    { id: 'export', label: 'Export & Backup' },
  ];

  const langSwitcher = (
    <div className="inline-flex p-0.5 rounded-lg bg-[#F1EAD8] border border-[#D4C8AA]">
      {SUPPORTED_LANGS.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setEditLang(code)}
          className={`px-3 py-1.5 text-xs font-semibold uppercase rounded-md cursor-pointer ${
            editLang === code ? 'bg-[#1F3A5F] text-[#FAF6EC]' : 'text-[#1F3A5F]'
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );

  return (
    <>
      <SeoHead
        lang={lang}
        htmlLang={strings.htmlLang}
        ogLocale={strings.ogLocale}
        subPath="editor"
        title="Site Editor | Majestic Morocco"
        description="Edit Majestic Morocco logo, navigation, home sections, itineraries, guides, affiliate links, photography, and legal details directly in your browser."
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#14263F] text-[#FAF6EC] py-10 lg:py-12 border-b border-[#1F3A5F]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} variant="dark" />
            <h1 className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold text-[#FAF6EC]">
              In-App Site Editor
            </h1>
            <p className="mt-2 text-sm text-[#F1EAD8]/90 max-w-2xl leading-relaxed">
              Edit branding, navigation, home copy, itineraries, guides, photos, and
              affiliate links directly below. Changes update your browser preview
              immediately; export your backup under <strong>Export &amp; Backup</strong>{' '}
              before publishing permanently.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {onHideEditorButton && (
              <button
                type="button"
                onClick={onHideEditorButton}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-semibold text-[#FAF6EC] border border-[#D9B35E]/50 hover:bg-[#1F3A5F] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Hide Edit Button</span>
              </button>
            )}

            <a
              href={buildPath(lang, '')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(buildPath(lang, ''));
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold bg-[#D9B35E] hover:bg-[#C69C44] text-[#14263F] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Live Site</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-14 bg-[#FAF6EC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div
            role="tablist"
            aria-label="Site editor sections"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-[#E3D8BE] rounded-lg"
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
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

          {uploadError && (
            <p
              role="alert"
              className="p-3 rounded-lg bg-[#FEE2E2] border border-[#FCA5A5] text-xs font-medium text-[#991B1B]"
            >
              {uploadError}
            </p>
          )}

          {importMessage && (
            <p
              role="status"
              className="p-3 rounded-lg bg-[#DCFCE7] border border-[#86EFAC] text-xs font-medium text-[#166534]"
            >
              {importMessage}
            </p>
          )}

          {/* Tab 1: Logo, Menu & Hero */}
          {activeTab === 'brand' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 bg-white border border-[#E3D8BE] rounded-xl p-6 space-y-5">
                <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#14263F]">
                  Logo &amp; Brand Name
                </h2>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-lg bg-[#FAF6EC] border border-[#E3D8BE] flex items-center justify-center">
                    <BrandLogo variant="light" />
                  </div>
                  <div className="p-4 rounded-lg bg-[#14263F] border border-[#1F3A5F] flex items-center justify-center">
                    <BrandLogo variant="dark" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="editor-brand-name"
                    className="block text-xs font-semibold text-[#14263F]"
                  >
                    Brand Name
                  </label>
                  <input
                    id="editor-brand-name"
                    type="text"
                    value={overrides.brandName ?? config.brandName}
                    onChange={(e) =>
                      updateOverrides((prev) => ({ ...prev, brandName: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="editor-logo-url"
                    className="block text-xs font-semibold text-[#14263F]"
                  >
                    Logo Image URL (or [LOGO FILE] for built-in emblem)
                  </label>
                  <input
                    id="editor-logo-url"
                    type="text"
                    value={overrides.logoFile ?? config.logoFile}
                    onChange={(e) =>
                      updateOverrides((prev) => ({ ...prev, logoFile: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] text-xs font-semibold bg-[#1F3A5F] hover:bg-[#14263F] text-[#FAF6EC] rounded-lg cursor-pointer transition-colors">
                    <Upload className="w-4 h-4" aria-hidden="true" />
                    <span>Upload Logo File</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) =>
                        handleImageFileUpload(e, (dataUrl) =>
                          updateOverrides((prev) => ({ ...prev, logoFile: dataUrl })),
                        )
                      }
                    />
                  </label>

                  <button
                    type="button"
                    onClick={() =>
                      updateOverrides((prev) => ({
                        ...prev,
                        logoFile: '[LOGO FILE]',
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[40px] text-xs font-semibold text-[#1F3A5F] bg-[#FAF6EC] hover:bg-[#F1EAD8] border border-[#D4C8AA] rounded-lg cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Use Built-In Logo</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 bg-white border border-[#E3D8BE] rounded-xl p-6 space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#14263F]">
                    Hero &amp; Navigation Labels
                  </h2>
                  {langSwitcher}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="editor-hero-kicker"
                    className="block text-xs font-semibold text-[#14263F]"
                  >
                    Hero Kicker ({editLang.toUpperCase()})
                  </label>
                  <input
                    id="editor-hero-kicker"
                    type="text"
                    value={
                      overrides.langText?.[editLang]?.heroKicker ??
                      editStrings.home.heroKicker
                    }
                    onChange={(e) =>
                      updateOverrides((prev) => ({
                        ...prev,
                        langText: {
                          ...prev.langText,
                          [editLang]: {
                            ...prev.langText?.[editLang],
                            heroKicker: e.target.value,
                          },
                        },
                      }))
                    }
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="editor-hero-title"
                    className="block text-xs font-semibold text-[#14263F]"
                  >
                    Hero Headline ({editLang.toUpperCase()})
                  </label>
                  <input
                    id="editor-hero-title"
                    type="text"
                    value={
                      overrides.langText?.[editLang]?.heroTitle ??
                      getHeroTitle(editLang)
                    }
                    onChange={(e) =>
                      updateOverrides((prev) => ({
                        ...prev,
                        langText: {
                          ...prev.langText,
                          [editLang]: {
                            ...prev.langText?.[editLang],
                            heroTitle: e.target.value,
                          },
                        },
                      }))
                    }
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="editor-hero-subtitle"
                    className="block text-xs font-semibold text-[#14263F]"
                  >
                    Hero Subtitle ({editLang.toUpperCase()})
                  </label>
                  <textarea
                    id="editor-hero-subtitle"
                    rows={3}
                    value={
                      overrides.langText?.[editLang]?.heroSubtitle ??
                      getHeroSubtitle(editLang)
                    }
                    onChange={(e) =>
                      updateOverrides((prev) => ({
                        ...prev,
                        langText: {
                          ...prev.langText,
                          [editLang]: {
                            ...prev.langText?.[editLang],
                            heroSubtitle: e.target.value,
                          },
                        },
                      }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="editor-cta-plan"
                      className="block text-xs font-semibold text-[#14263F]"
                    >
                      Primary Button Label
                    </label>
                    <input
                      id="editor-cta-plan"
                      type="text"
                      value={
                        overrides.langText?.[editLang]?.ctaPlan ??
                        editStrings.home.ctaPlan
                      }
                      onChange={(e) =>
                        updateOverrides((prev) => ({
                          ...prev,
                          langText: {
                            ...prev.langText,
                            [editLang]: {
                              ...prev.langText?.[editLang],
                              ctaPlan: e.target.value,
                            },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 min-h-[40px] text-sm bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="editor-cta-itineraries"
                      className="block text-xs font-semibold text-[#14263F]"
                    >
                      Secondary Button Label
                    </label>
                    <input
                      id="editor-cta-itineraries"
                      type="text"
                      value={
                        overrides.langText?.[editLang]?.ctaItineraries ??
                        editStrings.home.ctaItineraries
                      }
                      onChange={(e) =>
                        updateOverrides((prev) => ({
                          ...prev,
                          langText: {
                            ...prev.langText,
                            [editLang]: {
                              ...prev.langText?.[editLang],
                              ctaItineraries: e.target.value,
                            },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 min-h-[40px] text-sm bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-[#F1EAD8] space-y-2">
                  <p className="text-xs font-semibold text-[#14263F]">
                    Header Menu Labels ({editLang.toUpperCase()})
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    {(['stay', 'cars', 'activities', 'excursions', 'itineraries'] as const).map(
                      (navKey) => (
                        <input
                          key={navKey}
                          aria-label={`Menu label for ${navKey}`}
                          type="text"
                          value={
                            overrides.langText?.[editLang]?.nav?.[navKey] ??
                            editStrings.nav[navKey]
                          }
                          onChange={(e) =>
                            updateOverrides((prev) => ({
                              ...prev,
                              langText: {
                                ...prev.langText,
                                [editLang]: {
                                  ...prev.langText?.[editLang],
                                  nav: {
                                    ...prev.langText?.[editLang]?.nav,
                                    [navKey]: e.target.value,
                                  },
                                },
                              },
                            }))
                          }
                          className="w-full px-2.5 py-2 min-h-[38px] text-xs bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                        />
                      ),
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Home Sections & Footer */}
          {activeTab === 'sections' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between bg-white border border-[#E3D8BE] rounded-xl p-5">
                <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#14263F]">
                  Home Cards, Trust Pillars &amp; Footer ({editLang.toUpperCase()})
                </h2>
                {langSwitcher}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(['stay', 'cars', 'activities', 'excursions'] as const).map(
                  (catKey) => (
                    <div
                      key={catKey}
                      className="bg-white border border-[#E3D8BE] rounded-xl p-6 space-y-3"
                    >
                      <p className="text-xs font-semibold uppercase text-[#8A6414]">
                        Category Card: {catKey}
                      </p>
                      <input
                        aria-label={`${catKey} card title`}
                        type="text"
                        value={
                          overrides.langText?.[editLang]?.categories?.[catKey]?.title ??
                          editStrings.home.categories[catKey].title
                        }
                        onChange={(e) =>
                          updateOverrides((prev) => ({
                            ...prev,
                            langText: {
                              ...prev.langText,
                              [editLang]: {
                                ...prev.langText?.[editLang],
                                categories: {
                                  ...prev.langText?.[editLang]?.categories,
                                  [catKey]: {
                                    ...prev.langText?.[editLang]?.categories?.[catKey],
                                    title: e.target.value,
                                  },
                                },
                              },
                            },
                          }))
                        }
                        className="w-full px-3 py-2 min-h-[40px] text-sm font-semibold bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                      />
                      <textarea
                        aria-label={`${catKey} card text`}
                        rows={2}
                        value={
                          overrides.langText?.[editLang]?.categories?.[catKey]?.text ??
                          editStrings.home.categories[catKey].text
                        }
                        onChange={(e) =>
                          updateOverrides((prev) => ({
                            ...prev,
                            langText: {
                              ...prev.langText,
                              [editLang]: {
                                ...prev.langText?.[editLang],
                                categories: {
                                  ...prev.langText?.[editLang]?.categories,
                                  [catKey]: {
                                    ...prev.langText?.[editLang]?.categories?.[catKey],
                                    text: e.target.value,
                                  },
                                },
                              },
                            },
                          }))
                        }
                        className="w-full px-3 py-2 text-sm bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                      />
                    </div>
                  ),
                )}
              </div>

              <div className="bg-white border border-[#E3D8BE] rounded-xl p-6 space-y-4">
                <h3 className="font-[var(--font-display)] text-2xl font-bold text-[#14263F]">
                  Footer Disclosure &amp; Copyright ({editLang.toUpperCase()})
                </h3>
                <div className="space-y-1.5">
                  <label
                    htmlFor="editor-full-disclosure"
                    className="block text-xs font-semibold text-[#14263F]"
                  >
                    Footer Affiliate Disclosure
                  </label>
                  <textarea
                    id="editor-full-disclosure"
                    rows={2}
                    value={
                      overrides.langText?.[editLang]?.fullDisclosure ??
                      editStrings.affiliate.fullDisclosure
                    }
                    onChange={(e) =>
                      updateOverrides((prev) => ({
                        ...prev,
                        langText: {
                          ...prev.langText,
                          [editLang]: {
                            ...prev.langText?.[editLang],
                            fullDisclosure: e.target.value,
                          },
                        },
                      }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="editor-footer-rights"
                    className="block text-xs font-semibold text-[#14263F]"
                  >
                    Footer Copyright Line
                  </label>
                  <input
                    id="editor-footer-rights"
                    type="text"
                    value={
                      overrides.langText?.[editLang]?.footerRights ??
                      editStrings.footer.rights
                    }
                    onChange={(e) =>
                      updateOverrides((prev) => ({
                        ...prev,
                        langText: {
                          ...prev.langText,
                          [editLang]: {
                            ...prev.langText?.[editLang],
                            footerRights: e.target.value,
                          },
                        },
                      }))
                    }
                    className="w-full px-3.5 py-2.5 min-h-[40px] text-sm bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Itineraries & Guides */}
          {activeTab === 'content' && (
            <div className="space-y-8">
              <div className="flex items-center justify-between bg-white border border-[#E3D8BE] rounded-xl p-5">
                <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#14263F]">
                  Edit Itineraries &amp; Travel Guides ({editLang.toUpperCase()})
                </h2>
                {langSwitcher}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Itinerary Editor */}
                <div className="bg-white border border-[#E3D8BE] rounded-xl p-6 space-y-4">
                  <h3 className="font-[var(--font-display)] text-2xl font-bold text-[#14263F]">
                    Short Itineraries
                  </h3>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="select-itinerary"
                      className="block text-xs font-semibold text-[#14263F]"
                    >
                      Choose Itinerary
                    </label>
                    <select
                      id="select-itinerary"
                      value={activeItinerary.slug}
                      onChange={(e) => setSelectedItinerarySlug(e.target.value)}
                      className="w-full px-3.5 py-2.5 min-h-[42px] text-sm bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                    >
                      {editItineraries.map((item) => (
                        <option key={item.slug} value={item.slug}>
                          {item.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="itinerary-title"
                      className="block text-xs font-semibold text-[#14263F]"
                    >
                      Itinerary Title
                    </label>
                    <input
                      id="itinerary-title"
                      type="text"
                      value={activeItinerary.title}
                      onChange={(e) =>
                        updateOverrides((prev) => ({
                          ...prev,
                          itineraries: {
                            ...prev.itineraries,
                            [editLang]: {
                              ...prev.itineraries?.[editLang],
                              [activeItinerary.slug]: {
                                ...prev.itineraries?.[editLang]?.[activeItinerary.slug],
                                title: e.target.value,
                              },
                            },
                          },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 min-h-[40px] text-sm bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="itinerary-summary"
                      className="block text-xs font-semibold text-[#14263F]"
                    >
                      Card Summary
                    </label>
                    <textarea
                      id="itinerary-summary"
                      rows={3}
                      value={activeItinerary.shortDescription}
                      onChange={(e) =>
                        updateOverrides((prev) => ({
                          ...prev,
                          itineraries: {
                            ...prev.itineraries,
                            [editLang]: {
                              ...prev.itineraries?.[editLang],
                              [activeItinerary.slug]: {
                                ...prev.itineraries?.[editLang]?.[activeItinerary.slug],
                                shortDescription: e.target.value,
                              },
                            },
                          },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="itinerary-stay"
                      className="block text-xs font-semibold text-[#14263F]"
                    >
                      Where to Stay Note
                    </label>
                    <textarea
                      id="itinerary-stay"
                      rows={3}
                      value={activeItinerary.whereToStay}
                      onChange={(e) =>
                        updateOverrides((prev) => ({
                          ...prev,
                          itineraries: {
                            ...prev.itineraries,
                            [editLang]: {
                              ...prev.itineraries?.[editLang],
                              [activeItinerary.slug]: {
                                ...prev.itineraries?.[editLang]?.[activeItinerary.slug],
                                whereToStay: e.target.value,
                              },
                            },
                          },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                    />
                  </div>
                </div>

                {/* Guide Article Editor */}
                <div className="bg-white border border-[#E3D8BE] rounded-xl p-6 space-y-4">
                  <h3 className="font-[var(--font-display)] text-2xl font-bold text-[#14263F]">
                    Travel Guide Articles
                  </h3>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="select-guide"
                      className="block text-xs font-semibold text-[#14263F]"
                    >
                      Choose Guide
                    </label>
                    <select
                      id="select-guide"
                      value={activeGuide.slug}
                      onChange={(e) => setSelectedGuideSlug(e.target.value)}
                      className="w-full px-3.5 py-2.5 min-h-[42px] text-sm bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                    >
                      {editGuides.map((g) => (
                        <option key={g.slug} value={g.slug}>
                          {g.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="guide-title"
                      className="block text-xs font-semibold text-[#14263F]"
                    >
                      Article Title
                    </label>
                    <input
                      id="guide-title"
                      type="text"
                      value={activeGuide.title}
                      onChange={(e) =>
                        updateOverrides((prev) => ({
                          ...prev,
                          guides: {
                            ...prev.guides,
                            [editLang]: {
                              ...prev.guides?.[editLang],
                              [activeGuide.slug]: {
                                ...prev.guides?.[editLang]?.[activeGuide.slug],
                                title: e.target.value,
                              },
                            },
                          },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 min-h-[40px] text-sm bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="guide-excerpt"
                      className="block text-xs font-semibold text-[#14263F]"
                    >
                      Article Excerpt
                    </label>
                    <textarea
                      id="guide-excerpt"
                      rows={3}
                      value={activeGuide.excerpt}
                      onChange={(e) =>
                        updateOverrides((prev) => ({
                          ...prev,
                          guides: {
                            ...prev.guides,
                            [editLang]: {
                              ...prev.guides?.[editLang],
                              [activeGuide.slug]: {
                                ...prev.guides?.[editLang]?.[activeGuide.slug],
                                excerpt: e.target.value,
                              },
                            },
                          },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="guide-date"
                      className="block text-xs font-semibold text-[#14263F]"
                    >
                      Publish Date ([PUBLISH_DATE])
                    </label>
                    <input
                      id="guide-date"
                      type="text"
                      value={activeGuide.publishedPlaceholder}
                      onChange={(e) =>
                        updateOverrides((prev) => ({
                          ...prev,
                          guides: {
                            ...prev.guides,
                            [editLang]: {
                              ...prev.guides?.[editLang],
                              [activeGuide.slug]: {
                                ...prev.guides?.[editLang]?.[activeGuide.slug],
                                publishedPlaceholder: e.target.value,
                              },
                            },
                          },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 min-h-[40px] text-sm bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: Affiliates & Contact */}
          {activeTab === 'affiliates' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white border border-[#E3D8BE] rounded-xl p-6 space-y-5">
                <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#14263F]">
                  Affiliate Partner Links
                </h2>
                {(
                  [
                    ['bookingCom', 'Booking.com Affiliate URL'],
                    ['discoverCars', 'DiscoverCars Affiliate URL'],
                    ['getYourGuide', 'GetYourGuide Affiliate URL'],
                    ['viator', 'Viator Affiliate URL'],
                  ] as const
                ).map(([key, label]) => (
                  <div key={key} className="space-y-1.5">
                    <label
                      htmlFor={`aff-${key}`}
                      className="block text-xs font-semibold text-[#14263F]"
                    >
                      {label}
                    </label>
                    <input
                      id={`aff-${key}`}
                      type="url"
                      value={
                        overrides.affiliateLinks?.[key] ?? config.affiliateLinks[key]
                      }
                      onChange={(e) =>
                        updateOverrides((prev) => ({
                          ...prev,
                          affiliateLinks: {
                            ...prev.affiliateLinks,
                            [key]: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 min-h-[42px] text-sm font-mono bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                    />
                  </div>
                ))}
              </div>

              <div className="bg-white border border-[#E3D8BE] rounded-xl p-6 space-y-5">
                <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#14263F]">
                  Email, Analytics &amp; Social Profiles
                </h2>

                <div className="space-y-1.5">
                  <label
                    htmlFor="editor-email"
                    className="block text-xs font-semibold text-[#14263F]"
                  >
                    Contact Email ([EMAIL])
                  </label>
                  <input
                    id="editor-email"
                    type="email"
                    value={overrides.email ?? config.email}
                    onChange={(e) =>
                      updateOverrides((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="editor-ga"
                    className="block text-xs font-semibold text-[#14263F]"
                  >
                    Google Analytics Measurement ID ([GA_ID])
                  </label>
                  <input
                    id="editor-ga"
                    type="text"
                    value={overrides.gaId ?? config.gaId}
                    onChange={(e) =>
                      updateOverrides((prev) => ({ ...prev, gaId: e.target.value }))
                    }
                    placeholder="G-XXXXXXXXXX"
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm font-mono bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#F1EAD8]">
                  {(
                    [
                      ['instagram', 'Instagram URL'],
                      ['tiktok', 'TikTok URL'],
                      ['youtube', 'YouTube URL'],
                      ['facebook', 'Facebook URL'],
                    ] as const
                  ).map(([key, label]) => (
                    <div key={key} className="space-y-1.5">
                      <label
                        htmlFor={`soc-${key}`}
                        className="block text-xs font-semibold text-[#14263F]"
                      >
                        {label}
                      </label>
                      <input
                        id={`soc-${key}`}
                        type="url"
                        value={
                          overrides.socialLinks?.[key] ?? config.socialLinks[key]
                        }
                        onChange={(e) =>
                          updateOverrides((prev) => ({
                            ...prev,
                            socialLinks: {
                              ...prev.socialLinks,
                              [key]: e.target.value,
                            },
                          }))
                        }
                        className="w-full px-3 py-2 min-h-[40px] text-xs font-mono bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 5: Photos */}
          {activeTab === 'photos' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {IMAGE_SLOTS.map((slot) => (
                <div
                  key={slot.key}
                  className="bg-white border border-[#E3D8BE] rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] bg-[#E8DEC4] border-b border-[#E3D8BE]">
                      <ResilientImage
                        src={config.images[slot.key]}
                        alt={slot.label}
                        fallbackTitle={slot.label}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5 space-y-3">
                      <div>
                        <h3 className="font-[var(--font-display)] text-xl font-bold text-[#14263F]">
                          {slot.label}
                        </h3>
                        <p className="text-xs text-[#424B57] mt-0.5">{slot.usage}</p>
                      </div>

                      <div className="space-y-1">
                        <label
                          htmlFor={`img-${slot.key}`}
                          className="block text-xs font-semibold text-[#14263F]"
                        >
                          Image URL
                        </label>
                        <input
                          id={`img-${slot.key}`}
                          type="text"
                          value={overrides.images?.[slot.key] ?? config.images[slot.key]}
                          onChange={(e) =>
                            updateOverrides((prev) => ({
                              ...prev,
                              images: {
                                ...prev.images,
                                [slot.key]: e.target.value,
                              },
                            }))
                          }
                          className="w-full px-3 py-2 min-h-[40px] text-xs font-mono bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5 flex items-center justify-between gap-2">
                    <label className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-semibold bg-[#1F3A5F] hover:bg-[#14263F] text-[#FAF6EC] rounded-lg cursor-pointer">
                      <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Upload Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) =>
                          handleImageFileUpload(e, (dataUrl) =>
                            updateOverrides((prev) => ({
                              ...prev,
                              images: {
                                ...prev.images,
                                [slot.key]: dataUrl,
                              },
                            })),
                          )
                        }
                      />
                    </label>

                    <button
                      type="button"
                      onClick={() =>
                        updateOverrides((prev) => ({
                          ...prev,
                          images: {
                            ...prev.images,
                            [slot.key]: SITE_CONFIG.images[slot.key],
                          },
                        }))
                      }
                      className="px-3 py-2 min-h-[40px] text-xs font-semibold text-[#1F3A5F] bg-[#FAF6EC] hover:bg-[#F1EAD8] border border-[#D4C8AA] rounded-lg cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tab 6: About & Legal */}
          {activeTab === 'legal' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 bg-white border border-[#E3D8BE] rounded-xl p-6 space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#14263F]">
                    About Story ([MY STORY])
                  </h2>
                  {langSwitcher}
                </div>

                <textarea
                  aria-label={`About story in ${editLang.toUpperCase()}`}
                  rows={8}
                  value={overrides.aboutStory?.[editLang] ?? getAboutStory(editLang)}
                  onChange={(e) =>
                    updateOverrides((prev) => ({
                      ...prev,
                      aboutStory: {
                        ...prev.aboutStory,
                        [editLang]: e.target.value,
                      },
                    }))
                  }
                  className="w-full px-3.5 py-3 text-sm bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg leading-relaxed"
                />
              </div>

              <div className="lg:col-span-5 bg-white border border-[#E3D8BE] rounded-xl p-6 space-y-4">
                <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#14263F]">
                  Legal Entity Details
                </h2>

                {(
                  [
                    ['ownerName', 'Owner or Company Name'],
                    ['country', 'Country of Establishment'],
                    ['address', 'Business or Contact Address'],
                    ['lastUpdated', 'Legal Last Updated Date'],
                  ] as const
                ).map(([key, label]) => (
                  <div key={key} className="space-y-1.5">
                    <label
                      htmlFor={`legal-${key}`}
                      className="block text-xs font-semibold text-[#14263F]"
                    >
                      {label}
                    </label>
                    <input
                      id={`legal-${key}`}
                      type="text"
                      value={overrides.legal?.[key] ?? config.legal[key]}
                      onChange={(e) =>
                        updateOverrides((prev) => ({
                          ...prev,
                          legal: {
                            ...prev.legal,
                            [key]: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 min-h-[42px] text-sm bg-[#FAF6EC] border border-[#D4C8AA] rounded-lg"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 7: Export & Backup */}
          {activeTab === 'export' && (
            <div className="bg-white border border-[#E3D8BE] rounded-xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2 max-w-2xl">
                <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#14263F]">
                  Export or Import All Edits
                </h2>
                <p className="text-sm text-[#424B57] leading-relaxed">
                  Download your complete edits as a JSON file, restore a previous backup,
                  or copy <code className="font-mono text-xs bg-[#F1EAD8] px-1.5 py-0.5 rounded">siteConfig.ts</code>{' '}
                  to commit your settings permanently into source code.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyConfig}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-semibold bg-[#1F3A5F] hover:bg-[#14263F] text-[#FAF6EC] rounded-lg cursor-pointer"
                >
                  {copiedCode ? (
                    <Check className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>
                    {copiedCode ? 'Copied siteConfig.ts' : 'Copy siteConfig.ts'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadBackup}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-semibold bg-[#FAF6EC] hover:bg-[#F1EAD8] text-[#1F3A5F] border border-[#D4C8AA] rounded-lg cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Full Backup (.json)</span>
                </button>

                <label className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-semibold bg-[#FAF6EC] hover:bg-[#F1EAD8] text-[#1F3A5F] border border-[#D4C8AA] rounded-lg cursor-pointer">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  <span>Import Backup (.json)</span>
                  <input
                    type="file"
                    accept="application/json"
                    className="sr-only"
                    onChange={handleImportJson}
                  />
                </label>

                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-semibold text-[#991B1B] bg-[#FEF2F2] hover:bg-[#FEE2E2] border border-[#FECACA] rounded-lg cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Reset All Edits</span>
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        resetOverrides();
                        setConfirmReset(false);
                      }}
                      className="px-4 py-2.5 min-h-[44px] text-xs font-semibold bg-[#991B1B] text-white rounded-lg cursor-pointer"
                    >
                      Confirm Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-3 py-2.5 min-h-[44px] text-xs font-semibold text-[#424B57] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>

              <pre className="p-4 rounded-lg bg-[#14263F] text-[#F1EAD8] text-xs font-mono overflow-x-auto max-h-96">
                {generatedTsConfig}
              </pre>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

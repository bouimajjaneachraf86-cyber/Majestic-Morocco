import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { GUIDES_DATA } from '../i18n/guidesData';
import { ITINERARIES_DATA } from '../i18n/itinerariesData';
import { GuideArticle, ItineraryItem, Lang } from '../i18n/types';
import { UI_STRINGS, UiStrings } from '../i18n/uiStrings';

export const SITE_OVERRIDES_STORAGE_KEY = 'majestic_morocco_site_overrides_v1';

export interface LangTextOverrides {
  nav?: Partial<UiStrings['nav']>;
  heroKicker?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  ctaPlan?: string;
  ctaItineraries?: string;
  categories?: Partial<Record<keyof UiStrings['home']['categories'], { title?: string; text?: string; linkLabel?: string }>>;
  whyItems?: { title: string; text: string }[];
  fullDisclosure?: string;
  footerRights?: string;
}

export interface SiteOverrides {
  brandName?: string;
  logoFile?: string;
  email?: string;
  gaId?: string;
  affiliateLinks?: Partial<Record<keyof typeof SITE_CONFIG.affiliateLinks, string>>;
  socialLinks?: Partial<Record<keyof typeof SITE_CONFIG.socialLinks, string>>;
  legal?: Partial<Record<keyof typeof SITE_CONFIG.legal, string>>;
  images?: Partial<Record<keyof typeof SITE_CONFIG.images, string>>;
  heroTitle?: Partial<Record<Lang, string>>;
  heroSubtitle?: Partial<Record<Lang, string>>;
  aboutStory?: Partial<Record<Lang, string>>;
  langText?: Partial<Record<Lang, LangTextOverrides>>;
  itineraries?: Partial<Record<Lang, Record<string, Partial<ItineraryItem>>>>;
  guides?: Partial<Record<Lang, Record<string, Partial<GuideArticle>>>>;
}

export interface MergedSiteConfig {
  brandName: string;
  logoFile: string;
  email: string;
  gaId: string;
  affiliateLinks: {
    bookingCom: string;
    discoverCars: string;
    getYourGuide: string;
    viator: string;
  };
  socialLinks: {
    instagram: string;
    tiktok: string;
    youtube: string;
    facebook: string;
  };
  legal: {
    ownerName: string;
    country: string;
    address: string;
    lastUpdated: string;
  };
  images: {
    hero: string;
    riad: string;
    sahara: string;
    essaouira: string;
    atlas: string;
    souk: string;
    ogDefault: string;
  };
}

interface SiteOverridesContextValue {
  config: MergedSiteConfig;
  overrides: SiteOverrides;
  updateOverrides: (updater: (prev: SiteOverrides) => SiteOverrides) => void;
  importOverrides: (next: SiteOverrides) => void;
  resetOverrides: () => void;
  getHeroTitle: (lang: Lang) => string;
  getHeroSubtitle: (lang: Lang) => string;
  getAboutStory: (lang: Lang) => string;
  getUiStrings: (lang: Lang) => UiStrings;
  getItineraries: (lang: Lang) => ItineraryItem[];
  getGuides: (lang: Lang) => GuideArticle[];
}

const SiteOverridesContext = createContext<SiteOverridesContextValue | null>(null);

function loadStoredOverrides(): SiteOverrides {
  try {
    const raw = localStorage.getItem(SITE_OVERRIDES_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as SiteOverrides;
  } catch {
    return {};
  }
}

export function SiteOverridesProvider({ children }: { children: ReactNode }) {
  const [overrides, setOverrides] = useState<SiteOverrides>(loadStoredOverrides);

  useEffect(() => {
    try {
      localStorage.setItem(SITE_OVERRIDES_STORAGE_KEY, JSON.stringify(overrides));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [overrides]);

  const updateOverrides = useCallback(
    (updater: (prev: SiteOverrides) => SiteOverrides) => {
      setOverrides((prev) => updater(prev));
    },
    [],
  );

  const importOverrides = useCallback((next: SiteOverrides) => {
    setOverrides(next);
  }, []);

  const resetOverrides = useCallback(() => {
    setOverrides({});
    try {
      localStorage.removeItem(SITE_OVERRIDES_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const config = useMemo<MergedSiteConfig>(() => {
    return {
      brandName: overrides.brandName?.trim() || SITE_CONFIG.brandName,
      logoFile: overrides.logoFile?.trim() || SITE_CONFIG.logoFile,
      email: overrides.email?.trim() || SITE_CONFIG.email,
      gaId: overrides.gaId?.trim() || SITE_CONFIG.gaId,
      affiliateLinks: {
        bookingCom:
          overrides.affiliateLinks?.bookingCom?.trim() ||
          SITE_CONFIG.affiliateLinks.bookingCom,
        discoverCars:
          overrides.affiliateLinks?.discoverCars?.trim() ||
          SITE_CONFIG.affiliateLinks.discoverCars,
        getYourGuide:
          overrides.affiliateLinks?.getYourGuide?.trim() ||
          SITE_CONFIG.affiliateLinks.getYourGuide,
        viator:
          overrides.affiliateLinks?.viator?.trim() ||
          SITE_CONFIG.affiliateLinks.viator,
      },
      socialLinks: {
        instagram:
          overrides.socialLinks?.instagram?.trim() ||
          SITE_CONFIG.socialLinks.instagram,
        tiktok:
          overrides.socialLinks?.tiktok?.trim() || SITE_CONFIG.socialLinks.tiktok,
        youtube:
          overrides.socialLinks?.youtube?.trim() ||
          SITE_CONFIG.socialLinks.youtube,
        facebook:
          overrides.socialLinks?.facebook?.trim() ||
          SITE_CONFIG.socialLinks.facebook,
      },
      legal: {
        ownerName:
          overrides.legal?.ownerName?.trim() || SITE_CONFIG.legal.ownerName,
        country: overrides.legal?.country?.trim() || SITE_CONFIG.legal.country,
        address: overrides.legal?.address?.trim() || SITE_CONFIG.legal.address,
        lastUpdated:
          overrides.legal?.lastUpdated?.trim() || SITE_CONFIG.legal.lastUpdated,
      },
      images: {
        hero: overrides.images?.hero?.trim() || SITE_CONFIG.images.hero,
        riad: overrides.images?.riad?.trim() || SITE_CONFIG.images.riad,
        sahara: overrides.images?.sahara?.trim() || SITE_CONFIG.images.sahara,
        essaouira:
          overrides.images?.essaouira?.trim() || SITE_CONFIG.images.essaouira,
        atlas: overrides.images?.atlas?.trim() || SITE_CONFIG.images.atlas,
        souk: overrides.images?.souk?.trim() || SITE_CONFIG.images.souk,
        ogDefault:
          overrides.images?.hero?.trim() || SITE_CONFIG.images.ogDefault,
      },
    };
  }, [overrides]);

  const getHeroTitle = useCallback(
    (lang: Lang) =>
      overrides.langText?.[lang]?.heroTitle?.trim() ||
      overrides.heroTitle?.[lang]?.trim() ||
      UI_STRINGS[lang].home.heroTitle,
    [overrides],
  );

  const getHeroSubtitle = useCallback(
    (lang: Lang) =>
      overrides.langText?.[lang]?.heroSubtitle?.trim() ||
      overrides.heroSubtitle?.[lang]?.trim() ||
      UI_STRINGS[lang].home.heroSubtitle,
    [overrides],
  );

  const getAboutStory = useCallback(
    (lang: Lang) =>
      overrides.aboutStory?.[lang]?.trim() ||
      UI_STRINGS[lang].aboutPage.storyPlaceholderNotice,
    [overrides],
  );

  const getUiStrings = useCallback(
    (lang: Lang): UiStrings => {
      const base = UI_STRINGS[lang];
      const custom = overrides.langText?.[lang];
      if (!custom) return base;

      return {
        ...base,
        nav: {
          ...base.nav,
          ...(custom.nav || {}),
        },
        home: {
          ...base.home,
          heroKicker: custom.heroKicker?.trim() || base.home.heroKicker,
          heroTitle: getHeroTitle(lang),
          heroSubtitle: getHeroSubtitle(lang),
          ctaPlan: custom.ctaPlan?.trim() || base.home.ctaPlan,
          ctaItineraries: custom.ctaItineraries?.trim() || base.home.ctaItineraries,
          categories: {
            stay: {
              ...base.home.categories.stay,
              ...(custom.categories?.stay || {}),
            },
            cars: {
              ...base.home.categories.cars,
              ...(custom.categories?.cars || {}),
            },
            activities: {
              ...base.home.categories.activities,
              ...(custom.categories?.activities || {}),
            },
            excursions: {
              ...base.home.categories.excursions,
              ...(custom.categories?.excursions || {}),
            },
          },
          whyItems: custom.whyItems?.length ? custom.whyItems : base.home.whyItems,
        },
        affiliate: {
          ...base.affiliate,
          fullDisclosure:
            custom.fullDisclosure?.trim() || base.affiliate.fullDisclosure,
        },
        footer: {
          ...base.footer,
          rights: custom.footerRights?.trim() || base.footer.rights,
        },
      };
    },
    [overrides, getHeroTitle, getHeroSubtitle],
  );

  const getItineraries = useCallback(
    (lang: Lang): ItineraryItem[] => {
      const base = ITINERARIES_DATA[lang];
      const customMap = overrides.itineraries?.[lang];
      if (!customMap) return base;
      return base.map((item) => {
        const patch = customMap[item.slug];
        return patch ? { ...item, ...patch } : item;
      });
    },
    [overrides],
  );

  const getGuides = useCallback(
    (lang: Lang): GuideArticle[] => {
      const base = GUIDES_DATA[lang];
      const customMap = overrides.guides?.[lang];
      if (!customMap) return base;
      return base.map((item) => {
        const patch = customMap[item.slug];
        return patch ? { ...item, ...patch } : item;
      });
    },
    [overrides],
  );

  const value = useMemo<SiteOverridesContextValue>(
    () => ({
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
    }),
    [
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
    ],
  );

  return (
    <SiteOverridesContext.Provider value={value}>
      {children}
    </SiteOverridesContext.Provider>
  );
}

export function useSiteOverrides(): SiteOverridesContextValue {
  const ctx = useContext(SiteOverridesContext);
  if (!ctx) {
    throw new Error('useSiteOverrides must be used within SiteOverridesProvider');
  }
  return ctx;
}

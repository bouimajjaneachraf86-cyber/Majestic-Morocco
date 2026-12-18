export type Lang = 'en' | 'es' | 'pt';

export type GuideCategory = 'marrakech' | 'sahara' | 'practical';

export interface StayDestination {
  id: string;
  city: string;
  regionNote: string;
  summary: string;
  bestAreas: {
    name: string;
    description: string;
  }[];
  practicalTips: string[];
  imageKey: 'riad' | 'sahara' | 'essaouira' | 'atlas' | 'souk';
  imageAlt: string;
}

export interface CarRentalTopic {
  id: string;
  title: string;
  summary: string;
  points: string[];
}

export interface ActivityItem {
  id: string;
  title: string;
  durationNote: string;
  summary: string;
  beforeYouBook: string[];
  partner: 'getYourGuide' | 'viator';
  imageKey: 'souk' | 'riad' | 'essaouira' | 'atlas';
  imageAlt: string;
}

export interface ExcursionItem {
  id: string;
  title: string;
  departureNote: string;
  summary: string;
  highlights: string[];
  practicalNote: string;
  partner: 'getYourGuide' | 'viator';
  imageKey: 'sahara' | 'atlas' | 'essaouira' | 'hero';
  imageAlt: string;
}

export interface ItineraryDay {
  dayLabel: string;
  title: string;
  morning: string;
  afternoon: string;
  evening: string;
}

export interface ItineraryItem {
  slug: string;
  durationDays: 2 | 3 | 4;
  durationLabel: string;
  routeSummary: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  shortDescription: string;
  intro: string;
  imageKey: 'hero' | 'sahara' | 'essaouira';
  imageAlt: string;
  days: ItineraryDay[];
  whereToStay: string;
  howToGetAround: string;
  whatToBook: {
    label: string;
    note: string;
    ctaLabel: string;
    partner: 'bookingCom' | 'discoverCars' | 'getYourGuide' | 'viator';
  }[];
}

export interface GuideArticle {
  slug: string;
  category: GuideCategory;
  categoryLabel: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  excerpt: string;
  publishedPlaceholder: string;
  readTime: string;
  imageKey: 'riad' | 'atlas' | 'sahara';
  imageAlt: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  relatedAction: {
    label: string;
    partner: 'bookingCom' | 'discoverCars' | 'getYourGuide';
  };
}

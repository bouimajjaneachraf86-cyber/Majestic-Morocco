/**
 * Central configuration file for Majestic Morocco.
 * Replace every bracketed placeholder below before launching in production.
 */
export const SITE_CONFIG = {
  brandName: 'Majestic Morocco',

  // Replace '[LOGO FILE]' with the path/URL to your uploaded logo (e.g., '/assets/logo.png')
  // When left as '[LOGO FILE]', the built-in horseshoe arch + eight-point star SVG emblem is shown.
  logoFile: '[LOGO FILE]',

  // Replace with your real contact email address
  email: '[EMAIL]',

  // Replace with your Google Analytics 4 Measurement ID (e.g., 'G-XXXXXXXXXX')
  // Analytics only loads after the visitor explicitly accepts non-essential cookies.
  gaId: '[GA_ID]',

  // Replace after affiliate program approval and verify partner brand guidelines
  affiliateLinks: {
    bookingCom: '[BOOKING_COM_AFFILIATE_LINK]',
    discoverCars: '[DISCOVERCARS_AFFILIATE_LINK]',
    getYourGuide: '[GETYOURGUIDE_AFFILIATE_LINK]',
    viator: '[VIATOR_AFFILIATE_LINK]',
  },

  // Replace with your real social media profile URLs
  socialLinks: {
    instagram: '[INSTAGRAM_URL]',
    tiktok: '[TIKTOK_URL]',
    youtube: '[YOUTUBE_URL]',
    facebook: '[FACEBOOK_URL]',
  },

  // Legal entity placeholders — have all legal texts reviewed for EU/GDPR compliance
  legal: {
    ownerName: '[YOUR_NAME_OR_COMPANY]',
    country: '[COUNTRY_OF_ESTABLISHMENT]',
    address: '[BUSINESS_OR_CONTACT_ADDRESS]',
    lastUpdated: '[LAST_UPDATED_DATE]',
  },

  // Replace these with your own photography whenever ready
  images: {
    hero: '/src/assets/images/morocco_hero_marrakech_1797601244159.jpg',
    riad: '/src/assets/images/morocco_riad_courtyard_1797601243428.jpg',
    sahara: '/src/assets/images/morocco_sahara_dunes_1797601244329.jpg',
    essaouira: '/src/assets/images/morocco_essaouira_coast_1797601243781.jpg',
    atlas: '/src/assets/images/morocco_atlas_road_1797601244063.jpg',
    souk: '/src/assets/images/morocco_souk_lanterns_1797601245113.jpg',
    ogDefault: '/src/assets/images/morocco_hero_marrakech_1797601244159.jpg',
  },
} as const;

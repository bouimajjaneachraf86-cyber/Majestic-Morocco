import { Lang } from './types';

export interface UiStrings {
  htmlLang: string;
  ogLocale: string;
  tagline: string;
  nav: {
    stay: string;
    cars: string;
    activities: string;
    excursions: string;
    itineraries: string;
    guides: string;
    about: string;
    contact: string;
  };
  home: {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string;
    heroKicker: string;
    heroTitle: string;
    heroSubtitle: string;
    ctaPlan: string;
    ctaItineraries: string;
    categoriesHeading: string;
    categoriesSubheading: string;
    categories: {
      stay: { title: string; text: string; linkLabel: string };
      cars: { title: string; text: string; linkLabel: string };
      activities: { title: string; text: string; linkLabel: string };
      excursions: { title: string; text: string; linkLabel: string };
    };
    itinerariesHeading: string;
    itinerariesSubheading: string;
    viewAllItineraries: string;
    readItinerary: string;
    whyHeading: string;
    whySubheading: string;
    whyItems: {
      title: string;
      text: string;
    }[];
    searchHeading: string;
    searchSubheading: string;
    searchPlaceholder: string;
    searchNoResults: string;
    searchTypeItinerary: string;
    searchTypeGuide: string;
    newsletterHeading: string;
    newsletterText: string;
    newsletterPlaceholder: string;
    newsletterButton: string;
    newsletterSuccess: string;
    newsletterError: string;
  };
  stayPage: {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string;
    kicker: string;
    title: string;
    intro: string;
    areasHeading: string;
    tipsHeading: string;
    ctaLabel: string;
    widgetSlotTitle: string;
    widgetSlotNote: string;
  };
  carsPage: {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string;
    kicker: string;
    title: string;
    intro: string;
    ctaLabel: string;
    widgetSlotTitle: string;
    widgetSlotNote: string;
  };
  activitiesPage: {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string;
    kicker: string;
    title: string;
    intro: string;
    beforeBookingHeading: string;
    ctaLabel: string;
    widgetSlotTitle: string;
    widgetSlotNote: string;
  };
  excursionsPage: {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string;
    kicker: string;
    title: string;
    intro: string;
    highlightsHeading: string;
    ctaLabel: string;
    widgetSlotTitle: string;
    widgetSlotNote: string;
  };
  itinerariesPage: {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string;
    kicker: string;
    title: string;
    intro: string;
    filterAll: string;
    filterDays: (days: number) => string;
    dayPrefix: string;
    morning: string;
    afternoon: string;
    evening: string;
    whereToStay: string;
    howToGetAround: string;
    whatToBook: string;
    backToList: string;
  };
  guidesPage: {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string;
    kicker: string;
    title: string;
    intro: string;
    categories: {
      all: string;
      marrakech: string;
      sahara: string;
      practical: string;
    };
    readGuide: string;
    backToGuides: string;
  };
  aboutPage: {
    seoTitle: string;
    seoDescription: string;
    kicker: string;
    title: string;
    intro: string;
    storyHeading: string;
    storyPlaceholderNotice: string;
    principlesHeading: string;
    principles: { title: string; text: string }[];
  };
  contactPage: {
    seoTitle: string;
    seoDescription: string;
    kicker: string;
    title: string;
    intro: string;
    directEmailLabel: string;
    socialHeading: string;
    formName: string;
    formEmail: string;
    formMessage: string;
    formSubmit: string;
    formErrorName: string;
    formErrorEmail: string;
    formErrorMessage: string;
    formSuccess: string;
    formAnother: string;
  };
  legal: {
    templateNotice: string;
    lastUpdatedLabel: string;
    disclosure: {
      seoTitle: string;
      seoDescription: string;
      title: string;
      paragraphs: string[];
    };
    privacy: {
      seoTitle: string;
      seoDescription: string;
      title: string;
      sections: { heading: string; body: string }[];
    };
    cookies: {
      seoTitle: string;
      seoDescription: string;
      title: string;
      sections: { heading: string; body: string }[];
    };
    terms: {
      seoTitle: string;
      seoDescription: string;
      title: string;
      sections: { heading: string; body: string }[];
    };
  };
  affiliate: {
    shortDisclosure: string;
    fullDisclosure: string;
    opensNewTab: string;
    placeholderNotice: (label: string) => string;
  };
  cookieBanner: {
    title: string;
    description: string;
    accept: string;
    reject: string;
    learnMore: string;
    settingsTrigger: string;
  };
  footer: {
    legalHeading: string;
    exploreHeading: string;
    connectHeading: string;
    disclosureLink: string;
    privacyLink: string;
    cookiesLink: string;
    termsLink: string;
    rights: string;
  };
  breadcrumbs: {
    home: string;
  };
}

export const UI_STRINGS: Record<Lang, UiStrings> = {
  en: {
    htmlLang: 'en',
    ogLocale: 'en_GB',
    tagline: 'Your Moroccan escape, made unforgettable.',
    nav: {
      stay: 'Stay',
      cars: 'Cars',
      activities: 'Activities',
      excursions: 'Excursions',
      itineraries: 'Itineraries',
      guides: 'Guides',
      about: 'About',
      contact: 'Contact',
    },
    home: {
      seoTitle: 'Majestic Morocco — Short Trips from Spain & Portugal (2–4 Days)',
      seoDescription:
        'Plan an unforgettable 2 to 4 day getaway to Morocco from Spain or Portugal. Honest guides to riads, car rental, Sahara excursions, and short itineraries.',
      seoKeywords:
        'weekend in Marrakech, Marrakech to Sahara tour, rent a car Morocco, riads in Marrakech, short trip to Morocco',
      heroKicker: 'Short Escapes from Spain & Portugal · 2 to 4 Days',
      heroTitle: 'Your Moroccan escape, made unforgettable.',
      heroSubtitle:
        'Direct flights from Madrid, Barcelona, Lisbon, and Porto put Morocco within a long weekend. We help you plan honest 2 to 4 day trips—where to stay, how to get around, and what is actually worth booking.',
      ctaPlan: 'Plan my escape',
      ctaItineraries: 'See itineraries',
      categoriesHeading: 'Plan every part of your short trip',
      categoriesSubheading:
        'Majestic Morocco curates practical advice and connects you directly with trusted booking partners. We never sell packages or take payments.',
      categories: {
        stay: {
          title: 'Stay',
          text: 'Quiet medina riads, coastal guesthouses, and desert camps chosen for short stays.',
          linkLabel: 'Explore where to stay',
        },
        cars: {
          title: 'Car rental',
          text: 'Airport pickup, insurance rules, autoroute tolls, and honest driving advice.',
          linkLabel: 'Read the car rental guide',
        },
        activities: {
          title: 'Activities',
          text: 'Traditional hammams, small-group cooking classes, souk walks, and food tours.',
          linkLabel: 'Browse activities',
        },
        excursions: {
          title: 'Excursions',
          text: 'Sahara camps, High Atlas valleys, Ouzoud Waterfalls, and Essaouira day trips.',
          linkLabel: 'See day & desert trips',
        },
      },
      itinerariesHeading: 'Popular short itineraries',
      itinerariesSubheading:
        'Structured around real flight schedules from the Iberian Peninsula so you spend less time rushing and more time enjoying Morocco.',
      viewAllItineraries: 'View all itineraries',
      readItinerary: 'Read day-by-day plan',
      whyHeading: 'Why travel with Majestic Morocco',
      whySubheading:
        'Built specifically for weekend and long-weekend travelers who want clear answers without sales pressure.',
      whyItems: [
        {
          title: 'Honest recommendations',
          text: 'We focus on practical logistics, realistic drive times, and neighborhoods that work well—without exaggerated promises or invented numbers.',
        },
        {
          title: 'Made for short trips',
          text: 'Every guide and itinerary is calibrated for 2 to 4 days, avoiding overpacked routes that leave you stuck in transit.',
        },
        {
          title: 'In your language',
          text: 'Read every guide, route plan, and tip in natural English, Spanish, or European Portuguese before you compare options with our partners.',
        },
      ],
      searchHeading: 'Search guides and itineraries',
      searchSubheading:
        'Find a specific destination, road tip, or 2–4 day route across our library.',
      searchPlaceholder: 'Search Marrakech, Sahara, riad, car rental...',
      searchNoResults: 'No matching guides or itineraries found. Try another keyword.',
      searchTypeItinerary: 'Itinerary',
      searchTypeGuide: 'Travel Guide',
      newsletterHeading: 'Receive seasonal short-trip notes',
      newsletterText:
        'Occasional updates when we publish new 2 to 4 day itineraries or seasonal tips for flying from Spain and Portugal. No spam.',
      newsletterPlaceholder: 'you@example.com',
      newsletterButton: 'Subscribe',
      newsletterSuccess:
        'Thank you for subscribing. Connect your email service provider before launching live campaigns.',
      newsletterError: 'Please enter a valid email address.',
    },
    stayPage: {
      seoTitle: 'Where to Stay in Morocco — Riads & Hotels | Majestic Morocco',
      seoDescription:
        'Honest area guides for short stays in Marrakech, Fes, Chefchaouen, Essaouira, and the Sahara. Check availability with trusted accommodation partners.',
      seoKeywords:
        'riads in Marrakech, where to stay in Morocco, short trip to Morocco, Fes riad guide, Essaouira accommodation',
      kicker: 'Accommodation Guide',
      title: 'Where to stay for a 2 to 4 night trip',
      intro:
        'Location matters far more on a short getaway. Choosing the right medina quarter or coastal neighborhood saves hours of walking and taxi negotiating.',
      areasHeading: 'Recommended neighborhoods',
      tipsHeading: 'Booking notes for short stays',
      ctaLabel: 'Check availability',
      widgetSlotTitle: 'Partner Accommodation Search Widget Slot',
      widgetSlotNote:
        'Once your Booking.com affiliate partnership is approved, embed your partner search box or deep-link widget here.',
    },
    carsPage: {
      seoTitle: 'Rent a Car in Morocco — Driving & Insurance Guide | Majestic Morocco',
      seoDescription:
        'Everything travelers from Spain and Portugal need to know to rent a car in Morocco: airport pickup, insurance, tolls, fuel, and practical driving tips.',
      seoKeywords:
        'rent a car Morocco, driving in Morocco, Morocco car hire airport, autoroute tolls Morocco',
      kicker: 'Car Rental Guide',
      title: 'Renting a car in Morocco without surprises',
      intro:
        'A rental car gives you real freedom for Essaouira, the Atlas foothills, or multi-stop routes. Here is what to verify before you confirm at the desk.',
      ctaLabel: 'Compare car rental prices',
      widgetSlotTitle: 'Partner Car Rental Widget Slot',
      widgetSlotNote:
        'Insert your approved DiscoverCars search widget or comparison banner in this container.',
    },
    activitiesPage: {
      seoTitle: 'Activities in Morocco — Hammam, Cooking & Souk Tours | Majestic Morocco',
      seoDescription:
        'Plan authentic Moroccan activities for a short break: traditional hammams, cooking classes, guided souk walks, and evening food tours.',
      seoKeywords:
        'Marrakech activities, Moroccan cooking class, traditional hammam Marrakech, souk food tour',
      kicker: 'Local Experiences',
      title: 'Experiences worth fitting into a short break',
      intro:
        'On a 2 to 4 day trip, one well-chosen half-day experience leaves a stronger impression than rushing through ten checklists.',
      beforeBookingHeading: 'What to check before booking',
      ctaLabel: 'See availability',
      widgetSlotTitle: 'Partner Activities Widget Slot',
      widgetSlotNote:
        'Add your approved GetYourGuide or Viator destination widget here when ready.',
    },
    excursionsPage: {
      seoTitle: 'Morocco Excursions — Sahara, Atlas & Essaouira | Majestic Morocco',
      seoDescription:
        'Compare day trips and overnight excursions from Marrakech: Sahara camel treks and camps, High Atlas valleys, Ouzoud Waterfalls, and Essaouira.',
      seoKeywords:
        'Marrakech to Sahara tour, Atlas Mountains day trip, Ouzoud Waterfalls excursion, Essaouira day trip',
      kicker: 'Day & Overnight Excursions',
      title: 'Sahara, Atlas, and coastal escapes',
      intro:
        'Driving distances in Morocco take longer than map kilometers suggest. We separate realistic day trips from routes that genuinely deserve an overnight stay.',
      highlightsHeading: 'What the route involves',
      ctaLabel: 'See availability',
      widgetSlotTitle: 'Partner Excursions Widget Slot',
      widgetSlotNote:
        'Place your approved GetYourGuide or Viator excursion search widget here.',
    },
    itinerariesPage: {
      seoTitle: 'Short Itineraries in Morocco (2–4 Days) | Majestic Morocco',
      seoDescription:
        'Step-by-step 2, 3, and 4 day Morocco itineraries designed for weekend and long-weekend travelers from Spain and Portugal.',
      seoKeywords:
        'weekend in Marrakech, Marrakech to Sahara tour, short trip to Morocco, 3 days in Marrakech',
      kicker: 'Curated Short Routes',
      title: '2 to 4 day Morocco itineraries',
      intro:
        'Pick a pace that matches your flight times. Each itinerary breaks down each day, suggests neighborhoods to stay in, and highlights what helps to book ahead.',
      filterAll: 'All durations',
      filterDays: (days: number) => `${days} days`,
      dayPrefix: 'Day',
      morning: 'Morning',
      afternoon: 'Afternoon',
      evening: 'Evening',
      whereToStay: 'Where to stay',
      howToGetAround: 'How to get around',
      whatToBook: 'What to book ahead',
      backToList: 'Back to all itineraries',
    },
    guidesPage: {
      seoTitle: 'Morocco Travel Guides & Practical Tips | Majestic Morocco',
      seoDescription:
        'Practical travel articles on Marrakech riads, renting a car in Morocco, and preparing for a short trip to the Sahara desert.',
      seoKeywords:
        'riads in Marrakech, rent a car Morocco, Marrakech to Sahara tour, short trip to Morocco',
      kicker: 'Travel Guides',
      title: 'Practical notes before you fly',
      intro:
        'Focused articles answering the questions Spanish and Portuguese travelers ask most when planning a 2 to 4 day Moroccan getaway.',
      categories: {
        all: 'All topics',
        marrakech: 'Marrakech',
        sahara: 'Sahara',
        practical: 'Practical tips',
      },
      readGuide: 'Read guide',
      backToGuides: 'Back to all guides',
    },
    aboutPage: {
      seoTitle: 'About Majestic Morocco — Independent Short-Trip Guide',
      seoDescription:
        'Learn how Majestic Morocco helps travelers from Spain and Portugal plan honest 2 to 4 day trips to Morocco.',
      kicker: 'About This Guide',
      title: 'Honest planning for short Moroccan getaways',
      intro:
        'Majestic Morocco is an independent editorial and affiliate travel resource focused exclusively on short 2 to 4 day trips from Spain and Portugal.',
      storyHeading: 'Who is behind Majestic Morocco',
      storyPlaceholderNotice:
        '[MY STORY] — Replace this section in src/i18n/travelContent.ts or AboutPage with your personal story, why you started Majestic Morocco, and your first-hand experience traveling between Iberia and Morocco.',
      principlesHeading: 'How this site operates',
      principles: [
        {
          title: 'We do not sell trips or process payments',
          text: 'All bookings happen directly on trusted partner platforms. You always know who you are booking with and under whose terms.',
        },
        {
          title: 'Commission at no extra cost to you',
          text: 'When you book through affiliate links on our pages, we may earn a small commission. The price you pay on the partner site remains the same.',
        },
        {
          title: 'No invented claims',
          text: 'We never publish fabricated user ratings, fake awards, or invented prices. Always verify live rates and schedules directly on partner websites.',
        },
      ],
    },
    contactPage: {
      seoTitle: 'Contact Majestic Morocco',
      seoDescription:
        'Get in touch with Majestic Morocco for questions about our short-trip travel guides, corrections, or partnership inquiries.',
      kicker: 'Contact',
      title: 'Send us a note',
      intro:
        'Have a question about a guide, spotted outdated route information, or want to reach the editorial desk? Use the form below or write to us directly.',
      directEmailLabel: 'Direct email',
      socialHeading: 'Follow along (replace with your profile URLs)',
      formName: 'Your name',
      formEmail: 'Email address',
      formMessage: 'Message',
      formSubmit: 'Send message',
      formErrorName: 'Please enter your name.',
      formErrorEmail: 'Please enter a valid email address.',
      formErrorMessage: 'Please enter a message of at least 10 characters.',
      formSuccess:
        'Your message has been validated locally. Connect this form to your email endpoint or Formspree/Resend before publishing.',
      formAnother: 'Write another message',
    },
    legal: {
      templateNotice:
        'Template notice: Replace every bracketed placeholder with your own details and have these EU/GDPR legal texts reviewed by a qualified legal professional before launch.',
      lastUpdatedLabel: 'Last updated',
      disclosure: {
        seoTitle: 'Affiliate Disclosure | Majestic Morocco',
        seoDescription:
          'Transparent affiliate disclosure explaining how Majestic Morocco earns commissions through booking partners.',
        title: 'Affiliate Disclosure',
        paragraphs: [
          'When you book through some links on this site, Majestic Morocco may earn a commission at no extra cost to you.',
          'Majestic Morocco is an independent informational travel guide operated by [YOUR_NAME_OR_COMPANY]. We do not sell travel packages, accommodation, car rentals, or excursions directly, and we never process customer payments.',
          'Our editorial team recommends destinations, neighborhoods, and booking categories designed for 2 to 4 day trips from Spain and Portugal. Links to partners such as Booking.com, DiscoverCars, GetYourGuide, and Viator may contain tracking parameters so the partner knows we referred you.',
          'If you choose to reserve through one of those links, the partner pays us a referral commission. This never increases the price you pay and does not affect our commitment to honest, practical guidance.',
        ],
      },
      privacy: {
        seoTitle: 'Privacy Policy | Majestic Morocco',
        seoDescription:
          'GDPR Privacy Policy template for Majestic Morocco.',
        title: 'Privacy Policy',
        sections: [
          {
            heading: '1. Data Controller',
            body: 'This website is operated by [YOUR_NAME_OR_COMPANY], established in [COUNTRY_OF_ESTABLISHMENT], contactable at [BUSINESS_OR_CONTACT_ADDRESS] and via email at [EMAIL].',
          },
          {
            heading: '2. Personal Data We Process',
            body: 'If you submit the contact form or newsletter signup, we collect the name, email address, and message content you provide solely to respond to your inquiry or send requested updates. Analytics cookies ([GA_ID]) are only activated after your explicit consent.',
          },
          {
            heading: '3. Legal Basis & Retention (EU GDPR)',
            body: 'Contact inquiries are processed on the basis of legitimate interest or pre-contractual communication (Art. 6(1)(b)/(f) GDPR). Newsletter and non-essential analytics rely strictly on your prior consent (Art. 6(1)(a) GDPR), which you may withdraw at any time.',
          },
          {
            heading: '4. Third-Party Links',
            body: 'When you click an outbound affiliate link, you leave Majestic Morocco and enter the partner’s website, which operates under its own privacy policy and cookie practices.',
          },
          {
            heading: '5. Your Rights',
            body: 'Under the GDPR, you have the right to access, rectify, erase, restrict, or port your personal data, and to lodge a complaint with your national supervisory authority (such as AEPD in Spain or CNPD in Portugal). Write to [EMAIL] to exercise any right.',
          },
        ],
      },
      cookies: {
        seoTitle: 'Cookie Policy | Majestic Morocco',
        seoDescription:
          'EU GDPR Cookie Policy explaining essential storage and consent-based analytics on Majestic Morocco.',
        title: 'Cookie Policy',
        sections: [
          {
            heading: '1. What Cookies & Storage We Use',
            body: 'Majestic Morocco keeps cookie usage minimal. We store your cookie consent preference locally in your browser so we do not ask you on every visit.',
          },
          {
            heading: '2. Strictly Necessary Storage',
            body: 'Essential browser storage remembers your chosen consent status (accepted or rejected). It does not track you across websites and cannot be disabled without resetting your consent prompt.',
          },
          {
            heading: '3. Analytics Cookies (Consent Only)',
            body: 'Google Analytics ([GA_ID]) is blocked by default and is only loaded if you click "Accept non-essential cookies". If you reject non-essential cookies, no analytics script is executed.',
          },
          {
            heading: '4. Partner Affiliate Cookies',
            body: 'Clicking an outbound affiliate link transfers you to a partner domain (for example Booking.com, DiscoverCars, GetYourGuide, or Viator), which may set its own referral cookie according to its cookie policy.',
          },
          {
            heading: '5. Managing Your Preferences',
            body: 'You can change or withdraw your consent at any time using the "Cookie settings" button in the footer of every page.',
          },
        ],
      },
      terms: {
        seoTitle: 'Terms of Use | Majestic Morocco',
        seoDescription:
          'Terms of Use for Majestic Morocco travel guide and affiliate links.',
        title: 'Terms of Use',
        sections: [
          {
            heading: '1. Informational Purpose Only',
            body: 'Majestic Morocco ([YOUR_NAME_OR_COMPANY]) provides general travel guidance for short trips to Morocco. We are not a travel agency, tour operator, or payment intermediary.',
          },
          {
            heading: '2. Accuracy & Third-Party Bookings',
            body: 'While we work to keep route descriptions and practical advice accurate, schedules, road conditions, entry requirements, and partner availability change. Always confirm final terms, pricing, and cancellation rules directly on the booking partner’s checkout page.',
          },
          {
            heading: '3. Intellectual Property',
            body: 'All original guides, itineraries, and layout text on Majestic Morocco are owned by [YOUR_NAME_OR_COMPANY] unless otherwise credited. Partner trademarks belong to their respective owners.',
          },
          {
            heading: '4. Governing Law',
            body: 'These Terms of Use are governed by the laws of [COUNTRY_OF_ESTABLISHMENT], without prejudice to mandatory consumer protections applicable in your EU Member State of residence.',
          },
        ],
      },
    },
    affiliate: {
      shortDisclosure:
        'Affiliate link: we may earn a commission at no extra cost to you.',
      fullDisclosure:
        'When you book through some links on this site, Majestic Morocco may earn a commission at no extra cost to you.',
      opensNewTab: 'Opens partner site in a new tab',
      placeholderNotice: (label: string) =>
        `Placeholder link (${label}) — replace this bracket in src/config/siteConfig.ts after affiliate approval.`,
    },
    cookieBanner: {
      title: 'Cookie preferences',
      description:
        'We only use essential storage to remember your choice. Analytics ([GA_ID]) only loads if you accept non-essential cookies.',
      accept: 'Accept non-essential cookies',
      reject: 'Reject non-essential cookies',
      learnMore: 'Cookie policy',
      settingsTrigger: 'Cookie settings',
    },
    footer: {
      legalHeading: 'Legal & Transparency',
      exploreHeading: 'Explore',
      connectHeading: 'Language & Social',
      disclosureLink: 'Affiliate Disclosure',
      privacyLink: 'Privacy Policy',
      cookiesLink: 'Cookie Policy',
      termsLink: 'Terms of Use',
      rights: '© 2026 Majestic Morocco. Informational affiliate travel guide.',
    },
    breadcrumbs: {
      home: 'Home',
    },
  },
  es: {
    htmlLang: 'es',
    ogLocale: 'es_ES',
    tagline: 'Tu escapada a Marruecos, inolvidable.',
    nav: {
      stay: 'Alojamiento',
      cars: 'Coches',
      activities: 'Actividades',
      excursions: 'Excursiones',
      itineraries: 'Itinerarios',
      guides: 'Guías',
      about: 'Sobre nosotros',
      contact: 'Contacto',
    },
    home: {
      seoTitle: 'Majestic Morocco — Escapadas a Marruecos desde España y Portugal (2–4 días)',
      seoDescription:
        'Organiza una escapada de 2 a 4 días a Marruecos desde España o Portugal. Guías claras de riads, alquiler de coche, excursiones al desierto y rutas cortas.',
      seoKeywords:
        'fin de semana en Marrakech, excursión al desierto desde Marrakech, alquilar coche Marruecos, riads en Marrakech, viaje corto a Marruecos',
      heroKicker: 'Escapadas desde España y Portugal · De 2 a 4 días',
      heroTitle: 'Tu escapada a Marruecos, inolvidable.',
      heroSubtitle:
        'Con vuelos directos desde Madrid, Barcelona, Lisboa y Oporto, Marruecos está a un fin de semana largo. Te ayudamos a organizar viajes de 2 a 4 días con criterio práctico: dónde dormir, cómo moverte y qué merece la pena reservar.',
      ctaPlan: 'Planificar mi escapada',
      ctaItineraries: 'Ver itinerarios',
      categoriesHeading: 'Prepara cada parte de tu escapada',
      categoriesSubheading:
        'Majestic Morocco reúne consejos prácticos y te enlaza directamente con plataformas de reserva de confianza. No vendemos viajes ni gestionamos pagos.',
      categories: {
        stay: {
          title: 'Alojamiento',
          text: 'Riads tranquilos en la medina, casas frente al Atlántico y campamentos en el desierto.',
          linkLabel: 'Ver dónde alojarse',
        },
        cars: {
          title: 'Alquiler de coche',
          text: 'Recogida en aeropuerto, seguros, peajes de autopista y consejos reales de conducción.',
          linkLabel: 'Leer guía de coche',
        },
        activities: {
          title: 'Actividades',
          text: 'Hammam tradicional, clases de cocina marroquí, rutas por los zocos y tours gastronómicos.',
          linkLabel: 'Explorar actividades',
        },
        excursions: {
          title: 'Excursiones',
          text: 'Campamentos en el Sáhara, valles del Alto Atlas, cascadas de Ouzoud y Essaouira.',
          linkLabel: 'Ver excursiones',
        },
      },
      itinerariesHeading: 'Itinerarios cortos recomendados',
      itinerariesSubheading:
        'Pensados según los horarios reales de vuelo desde la península ibérica, para aprovechar los días sin vivir con prisas.',
      viewAllItineraries: 'Ver todos los itinerarios',
      readItinerary: 'Ver plan día a día',
      whyHeading: 'Por qué viajar con Majestic Morocco',
      whySubheading:
        'Una guía pensada para puentes y fines de semana largos, con información clara y sin presión comercial.',
      whyItems: [
        {
          title: 'Recomendaciones honestas',
          text: 'Explicamos tiempos reales de carretera, zonas cómodas y detalles prácticos sin promesas exageradas ni cifras inventadas.',
        },
        {
          title: 'Diseñado para estancias cortas',
          text: 'Cada ruta está ajustada a viajes de 2 a 4 días para evitar trayectos imposibles que te roban medio viaje.',
        },
        {
          title: 'En tu idioma',
          text: 'Consulta cada guía, barrio y recomendación en español natural, portugués o inglés antes de comparar opciones con nuestros socios.',
        },
      ],
      searchHeading: 'Busca en guías e itinerarios',
      searchSubheading:
        'Encuentra al instante artículos prácticos, barrios recomendados o rutas de 2 a 4 días.',
      searchPlaceholder: 'Buscar Marrakech, Sáhara, riad, coche...',
      searchNoResults: 'No encontramos resultados para esa búsqueda. Prueba con otra palabra.',
      searchTypeItinerary: 'Itinerario',
      searchTypeGuide: 'Guía práctica',
      newsletterHeading: 'Recibe notas para tus escapadas',
      newsletterText:
        'Avisos puntuales cuando publiquemos nuevas rutas de 2 a 4 días o consejos de temporada para volar desde España y Portugal. Sin correo basura.',
      newsletterPlaceholder: 'tu@correo.com',
      newsletterButton: 'Suscribirme',
      newsletterSuccess:
        'Suscripción validada en pantalla. Conecta tu proveedor de boletines antes de publicar la web.',
      newsletterError: 'Introduce una dirección de correo electrónico válida.',
    },
    stayPage: {
      seoTitle: 'Dónde alojarse en Marruecos — Riads y hoteles | Majestic Morocco',
      seoDescription:
        'Guía práctica de barrios para estancias cortas en Marrakech, Fez, Chefchaouen, Essaouira y el Sáhara. Comprueba disponibilidad con socios de confianza.',
      seoKeywords:
        'riads en Marrakech, dónde dormir en Marruecos, viaje corto a Marruecos, alojamiento Essaouira, riad Fez',
      kicker: 'Guía de alojamiento',
      title: 'Dónde dormir en una escapada de 2 a 4 noches',
      intro:
        'En un viaje corto, elegir bien la zona marca la diferencia. Dormir cerca de una puerta accesible de la medina ahorra tiempo, caminatas con maletas y traslados innecesarios.',
      areasHeading: 'Zonas recomendadas',
      tipsHeading: 'Consejos antes de reservar',
      ctaLabel: 'Ver disponibilidad',
      widgetSlotTitle: 'Espacio para widget de alojamiento',
      widgetSlotNote:
        'Cuando aprueben tu cuenta de afiliado en Booking.com, puedes integrar aquí el buscador oficial del programa.',
    },
    carsPage: {
      seoTitle: 'Alquilar coche en Marruecos — Conducción y seguros | Majestic Morocco',
      seoDescription:
        'Lo que conviene saber antes de alquilar coche en Marruecos: recogida en aeropuerto, fianza y seguro, peajes, combustible y consejos en carretera.',
      seoKeywords:
        'alquilar coche Marruecos, conducir en Marruecos, peajes Marruecos, alquiler coche aeropuerto Marrakech',
      kicker: 'Guía de alquiler de coche',
      title: 'Alquilar coche en Marruecos sin sorpresas',
      intro:
        'Contar con coche propio da mucha libertad para ir a Essaouira o recorrer el Atlas a tu ritmo. Revisa estos puntos clave antes de confirmar la reserva.',
      ctaLabel: 'Comparar precios de coches',
      widgetSlotTitle: 'Espacio para comparador de coches',
      widgetSlotNote:
        'Inserta aquí tu widget o banner oficial de DiscoverCars tras recibir la aprobación.',
    },
    activitiesPage: {
      seoTitle: 'Actividades en Marruecos — Hammam, cocina y zocos | Majestic Morocco',
      seoDescription:
        'Actividades recomendadas para un viaje corto a Marruecos: hammam tradicional, talleres de cocina, paseos guiados por la medina y rutas gastronómicas.',
      seoKeywords:
        'qué hacer en Marrakech, clase de cocina marroquí, hammam tradicional Marrakech, tour gastronómico zoco',
      kicker: 'Experiencias locales',
      title: 'Actividades que sí encajan en un viaje corto',
      intro:
        'En 2 o 4 días, elegir una buena experiencia de medio día aporta mucho más que intentar tachar diez visitas con prisas.',
      beforeBookingHeading: 'Qué comprobar antes de reservar',
      ctaLabel: 'Ver disponibilidad',
      widgetSlotTitle: 'Espacio para widget de actividades',
      widgetSlotNote:
        'Añade aquí tu widget oficial de GetYourGuide o Viator cuando esté activo.',
    },
    excursionsPage: {
      seoTitle: 'Excursiones en Marruecos — Sáhara, Atlas y Essaouira | Majestic Morocco',
      seoDescription:
        'Excursiones de un día y escapadas con noche desde Marrakech: campamentos en el Sáhara, Alto Atlas, cascadas de Ouzoud y Essaouira.',
      seoKeywords:
        'excursión al desierto desde Marrakech, excursión Alto Atlas, cascadas de Ouzoud, excursión Essaouira',
      kicker: 'Excursiones de día y al desierto',
      title: 'Sáhara, Alto Atlas y escapadas a la costa',
      intro:
        'Las carreteras de montaña en Marruecos llevan más tiempo del que parece en el mapa. Distinguimos claramente qué funciona en un día y qué pide pasar noche.',
      highlightsHeading: 'Qué incluye la jornada',
      ctaLabel: 'Ver disponibilidad',
      widgetSlotTitle: 'Espacio para widget de excursiones',
      widgetSlotNote:
        'Coloca aquí tu buscador o banner de afiliado de GetYourGuide o Viator.',
    },
    itinerariesPage: {
      seoTitle: 'Itinerarios cortos por Marruecos (2–4 días) | Majestic Morocco',
      seoDescription:
        'Rutas día a día de 2, 3 y 4 días pensadas para viajeros desde España y Portugal que quieren aprovechar un puente o fin de semana largo.',
      seoKeywords:
        'fin de semana en Marrakech, Marrakech al Sáhara 4 días, viaje corto a Marruecos, Marrakech en 3 días',
      kicker: 'Rutas de 2 a 4 días',
      title: 'Itinerarios pensados para escapadas cortas',
      intro:
        'Elige la duración que mejor encaje con tus vuelos. Cada ruta detalla mañana, tarde y noche, dónde alojarte y qué conviene reservar con antelación.',
      filterAll: 'Todas las duraciones',
      filterDays: (days: number) => `${days} días`,
      dayPrefix: 'Día',
      morning: 'Mañana',
      afternoon: 'Tarde',
      evening: 'Noche',
      whereToStay: 'Dónde alojarse',
      howToGetAround: 'Cómo moverse',
      whatToBook: 'Qué conviene reservar',
      backToList: 'Volver a todos los itinerarios',
    },
    guidesPage: {
      seoTitle: 'Guías de viaje y consejos prácticos | Majestic Morocco',
      seoDescription:
        'Artículos claros sobre los mejores riads para 2 noches, cómo alquilar coche en Marruecos y qué esperar del viaje de Marrakech al Sáhara.',
      seoKeywords:
        'riads en Marrakech, alquilar coche Marruecos, excursión al desierto desde Marrakech, consejos viaje Marruecos',
      kicker: 'Guías y artículos',
      title: 'Consejos prácticos antes de embarcar',
      intro:
        'Respuestas directas a las dudas más frecuentes de quienes viajan desde España o Portugal para pasar de 2 a 4 días en Marruecos.',
      categories: {
        all: 'Todos los temas',
        marrakech: 'Marrakech',
        sahara: 'Sáhara',
        practical: 'Consejos prácticos',
      },
      readGuide: 'Leer guía',
      backToGuides: 'Volver a todas las guías',
    },
    aboutPage: {
      seoTitle: 'Sobre Majestic Morocco — Guía independiente de escapadas cortas',
      seoDescription:
        'Conoce el proyecto editorial Majestic Morocco y cómo te ayudamos a preparar escapadas cortas desde España y Portugal.',
      kicker: 'Sobre el proyecto',
      title: 'Planificación honesta para escapadas cortas a Marruecos',
      intro:
        'Majestic Morocco es una guía editorial e informativa centrada en viajes de 2 a 4 días desde España y Portugal.',
      storyHeading: 'Quién está detrás de Majestic Morocco',
      storyPlaceholderNotice:
        '[MY STORY] — Sustituye este bloque en src/i18n/travelContent.ts o AboutPage por tu historia personal, tu relación con Marruecos y por qué creaste esta guía.',
      principlesHeading: 'Cómo funciona esta web',
      principles: [
        {
          title: 'No vendemos viajes ni cobramos reservas',
          text: 'Todas las reservas se realizan directamente en las plataformas colaboradoras, bajo sus condiciones y precios oficiales.',
        },
        {
          title: 'Comisión sin coste adicional para ti',
          text: 'Si reservas a través de nuestros enlaces de afiliado, podemos recibir una pequeña comisión. El precio para ti nunca sube.',
        },
        {
          title: 'Sin datos ni reseñas inventadas',
          text: 'No publicamos valoraciones ficticias, premios falsos ni precios estimados como si fueran fijos. Comprueba siempre las tarifas reales en destino.',
        },
      ],
    },
    contactPage: {
      seoTitle: 'Contacto | Majestic Morocco',
      seoDescription:
        'Escríbenos si tienes dudas sobre nuestras rutas por Marruecos, sugerencias editoriales o consultas de colaboración.',
      kicker: 'Contacto',
      title: 'Escríbenos un mensaje',
      intro:
        '¿Tienes una consulta sobre alguna guía o quieres proponer una corrección? Completa el formulario o escríbenos por correo electrónico.',
      directEmailLabel: 'Correo directo',
      socialHeading: 'Redes sociales (sustituye por tus enlaces)',
      formName: 'Nombre',
      formEmail: 'Correo electrónico',
      formMessage: 'Mensaje',
      formSubmit: 'Enviar mensaje',
      formErrorName: 'Por favor, indica tu nombre.',
      formErrorEmail: 'Introduce un correo electrónico válido.',
      formErrorMessage: 'Escribe un mensaje de al menos 10 caracteres.',
      formSuccess:
        'Mensaje validado correctamente en el navegador. Conecta este formulario a tu servicio de correo antes de publicar.',
      formAnother: 'Enviar otro mensaje',
    },
    legal: {
      templateNotice:
        'Aviso de plantilla: sustituye los textos entre corchetes por tus datos reales y solicita revisión legal para cumplir con el RGPD y la normativa española/europea.',
      lastUpdatedLabel: 'Última actualización',
      disclosure: {
        seoTitle: 'Aviso de Afiliación | Majestic Morocco',
        seoDescription:
          'Información transparente sobre los enlaces de afiliación de Majestic Morocco.',
        title: 'Aviso de Afiliación',
        paragraphs: [
          'Cuando reservas a través de algunos enlaces de esta web, Majestic Morocco puede recibir una comisión sin coste adicional para ti.',
          'Majestic Morocco es una guía de viajes informativa gestionada por [YOUR_NAME_OR_COMPANY]. No somos agencia de viajes ni procesamos pagos.',
          'Los enlaces hacia plataformas como Booking.com, DiscoverCars, GetYourGuide o Viator pueden incluir identificadores de afiliado. Si completas una reserva, el socio nos abona una comisión que ayuda a mantener estas guías actualizadas.',
        ],
      },
      privacy: {
        seoTitle: 'Política de Privacidad | Majestic Morocco',
        seoDescription: 'Plantilla de Política de Privacidad adaptada al RGPD para Majestic Morocco.',
        title: 'Política de Privacidad',
        sections: [
          {
            heading: '1. Responsable del tratamiento',
            body: 'El responsable de este sitio web es [YOUR_NAME_OR_COMPANY], con domicilio en [BUSINESS_OR_CONTACT_ADDRESS] ([COUNTRY_OF_ESTABLISHMENT]) y correo de contacto [EMAIL].',
          },
          {
            heading: '2. Datos que recogemos',
            body: 'Si utilizas el formulario de contacto o la suscripción al boletín, tratamos únicamente los datos que introduces (nombre, correo y mensaje) para atender tu solicitud o enviarte las novedades solicitadas. La analítica ([GA_ID]) solo se carga tras tu consentimiento expreso.',
          },
          {
            heading: '3. Base jurídica y derechos RGPD',
            body: 'Puedes ejercer tus derechos de acceso, rectificación, supresión, limitación y portabilidad escribiendo a [EMAIL], así como presentar una reclamación ante la AEPD u otra autoridad europea competente.',
          },
        ],
      },
      cookies: {
        seoTitle: 'Política de Cookies | Majestic Morocco',
        seoDescription: 'Información sobre cookies esenciales y analítica bajo consentimiento.',
        title: 'Política de Cookies',
        sections: [
          {
            heading: '1. Uso mínimo de almacenamiento',
            body: 'Guardamos únicamente tu preferencia de consentimiento en el navegador para no mostrarte el aviso en cada página.',
          },
          {
            heading: '2. Analítica bajo consentimiento',
            body: 'Google Analytics ([GA_ID]) permanece bloqueado por defecto y solo se activa si aceptas las cookies no esenciales.',
          },
          {
            heading: '3. Cambiar tu preferencia',
            body: 'Puedes modificar o retirar tu consentimiento en cualquier momento desde el botón "Configurar cookies" en el pie de página.',
          },
        ],
      },
      terms: {
        seoTitle: 'Condiciones de Uso | Majestic Morocco',
        seoDescription: 'Condiciones de uso de la guía informativa Majestic Morocco.',
        title: 'Condiciones de Uso',
        sections: [
          {
            heading: '1. Carácter informativo',
            body: 'Majestic Morocco ([YOUR_NAME_OR_COMPANY]) ofrece contenido informativo sobre escapadas a Marruecos. Las reservas se formalizan directamente con terceros proveedores.',
          },
          {
            heading: '2. Verificación de precios y horarios',
            body: 'Las condiciones de cancelación, tarifas reales y requisitos de viaje deben verificarse siempre en la plataforma del proveedor antes de confirmar cualquier reserva.',
          },
          {
            heading: '3. Legislación aplicable',
            body: 'Estas condiciones se rigen por la normativa de [COUNTRY_OF_ESTABLISHMENT], sin perjuicio de los derechos imperativos que asistan a las personas consumidoras en la Unión Europea.',
          },
        ],
      },
    },
    affiliate: {
      shortDisclosure:
        'Enlace de afiliado: podemos recibir una comisión sin coste extra para ti.',
      fullDisclosure:
        'Al reservar a través de algunos enlaces de esta web, Majestic Morocco puede recibir una comisión sin coste adicional para ti.',
      opensNewTab: 'Se abre en una pestaña nueva',
      placeholderNotice: (label: string) =>
        `Enlace pendiente (${label}) — sustituye este marcador en src/config/siteConfig.ts tras la aprobación del programa.`,
    },
    cookieBanner: {
      title: 'Preferencias de cookies',
      description:
        'Solo usamos almacenamiento esencial para recordar tu elección. La analítica ([GA_ID]) únicamente se carga si aceptas las cookies no esenciales.',
      accept: 'Aceptar cookies no esenciales',
      reject: 'Rechazar cookies no esenciales',
      learnMore: 'Política de cookies',
      settingsTrigger: 'Configurar cookies',
    },
    footer: {
      legalHeading: 'Legal y transparencia',
      exploreHeading: 'Explorar',
      connectHeading: 'Idioma y redes',
      disclosureLink: 'Aviso de afiliación',
      privacyLink: 'Privacidad',
      cookiesLink: 'Cookies',
      termsLink: 'Condiciones de uso',
      rights: '© 2026 Majestic Morocco. Guía informativa de viajes con enlaces de afiliado.',
    },
    breadcrumbs: {
      home: 'Inicio',
    },
  },
  pt: {
    htmlLang: 'pt-PT',
    ogLocale: 'pt_PT',
    tagline: 'A sua escapadinha a Marrocos, inesquecível.',
    nav: {
      stay: 'Alojamento',
      cars: 'Carros',
      activities: 'Atividades',
      excursions: 'Excursões',
      itineraries: 'Roteiros',
      guides: 'Guias',
      about: 'Sobre',
      contact: 'Contacto',
    },
    home: {
      seoTitle: 'Majestic Morocco — Escapadinhas a Marrocos a partir de Portugal e Espanha (2–4 dias)',
      seoDescription:
        'Planeie uma escapadinha de 2 a 4 dias a Marrocos a partir de Portugal ou Espanha. Guias honestos de riads, aluguer de carro, deserto e roteiros curtos.',
      seoKeywords:
        'fim de semana em Marraquexe, excursão ao Saara a partir de Marraquexe, alugar carro em Marrocos, riads em Marraquexe, viagem curta a Marrocos',
      heroKicker: 'Escapadinhas a partir de Portugal e Espanha · 2 a 4 dias',
      heroTitle: 'A sua escapadinha a Marrocos, inesquecível.',
      heroSubtitle:
        'Com voos diretos de Lisboa, Porto, Madrid e Barcelona, Marrocos fica à distância de um fim de semana prolongado. Ajudamo-lo a planear viagens de 2 a 4 dias com informação clara: onde ficar, como se deslocar e o que vale realmente a pena reservar.',
      ctaPlan: 'Planear a minha escapadinha',
      ctaItineraries: 'Ver roteiros',
      categoriesHeading: 'Prepare cada etapa da sua viagem curta',
      categoriesSubheading:
        'O Majestic Morocco reúne recomendações práticas e liga-o diretamente a parceiros de reserva de confiança. Não vendemos viagens nem processamos pagamentos.',
      categories: {
        stay: {
          title: 'Alojamento',
          text: 'Riads tranquilos na medina, casas junto ao Atlântico e acampamentos no deserto.',
          linkLabel: 'Ver onde ficar',
        },
        cars: {
          title: 'Aluguer de carro',
          text: 'Recolha no aeroporto, seguros, portagens e conselhos práticos de condução.',
          linkLabel: 'Ler guia de aluguer',
        },
        activities: {
          title: 'Atividades',
          text: 'Hammam tradicional, aulas de cozinha marroquina, visitas aos souks e provas gastronómicas.',
          linkLabel: 'Explorar atividades',
        },
        excursions: {
          title: 'Excursões',
          text: 'Acampamentos no Saara, vales do Alto Atlas, cascatas de Ouzoud e Essaouira.',
          linkLabel: 'Ver excursões',
        },
      },
      itinerariesHeading: 'Roteiros curtos mais procurados',
      itinerariesSubheading:
        'Pensados em função dos horários habituais de voos da Península Ibérica, para aproveitar bem os dias sem pressas excessivas.',
      viewAllItineraries: 'Ver todos os roteiros',
      readItinerary: 'Ver plano dia a dia',
      whyHeading: 'Porquê planear com o Majestic Morocco',
      whySubheading:
        'Um guia feito à medida de quem viaja por poucos dias e procura respostas diretas, sem pressão comercial.',
      whyItems: [
        {
          title: 'Recomendações honestas',
          text: 'Indicamos tempos reais de estrada, zonas práticas para dormir e cuidados a ter, sem promessas exageradas nem números inventados.',
        },
        {
          title: 'Feito para viagens curtas',
          text: 'Cada roteiro é pensado para 2 a 4 dias, evitando percursos demasiado longos que o deixam preso em deslocações.',
        },
        {
          title: 'Na sua língua',
          text: 'Leia todos os guias, itinerários e conselhos em português europeu, espanhol ou inglês antes de comparar opções nos nossos parceiros.',
        },
      ],
      searchHeading: 'Pesquisar guias e roteiros',
      searchSubheading:
        'Encontre rapidamente artigos práticos, zonas recomendadas ou roteiros de 2 a 4 dias.',
      searchPlaceholder: 'Pesquisar Marraquexe, Saara, riad, carro...',
      searchNoResults: 'Não encontrámos guias ou roteiros para essa pesquisa. Tente outro termo.',
      searchTypeItinerary: 'Roteiro',
      searchTypeGuide: 'Guia prático',
      newsletterHeading: 'Receba notas para escapadinhas curtas',
      newsletterText:
        'Atualizações ocasionais quando publicarmos novos roteiros de 2 a 4 dias ou dicas sazonais para voar a partir de Portugal e Espanha. Sem spam.',
      newsletterPlaceholder: 'nome@exemplo.pt',
      newsletterButton: 'Subscrever',
      newsletterSuccess:
        'Subscrição validada no ecrã. Ligue este formulário ao seu serviço de e-mail antes de publicar o site.',
      newsletterError: 'Introduza um endereço de e-mail válido.',
    },
    stayPage: {
      seoTitle: 'Onde ficar em Marrocos — Riads e hotéis | Majestic Morocco',
      seoDescription:
        'Guia prático de bairros para estadias curtas em Marraquexe, Fez, Chefchaouen, Essaouira e no Saara. Consulte disponibilidade nos nossos parceiros.',
      seoKeywords:
        'riads em Marraquexe, onde ficar em Marrocos, viagem curta a Marrocos, alojamento Essaouira, riad Fez',
      kicker: 'Guia de alojamento',
      title: 'Onde dormir numa estadia de 2 a 4 noites',
      intro:
        'Numa viagem curta, escolher bem a localização poupa horas. Ficar perto de uma entrada acessível da medina facilita a chegada com bagagem e os passeios a pé.',
      areasHeading: 'Zonas recomendadas',
      tipsHeading: 'Conselhos antes de reservar',
      ctaLabel: 'Verificar disponibilidade',
      widgetSlotTitle: 'Espaço para widget de alojamento',
      widgetSlotNote:
        'Após aprovação do programa de afiliados da Booking.com, insira aqui o widget de pesquisa oficial.',
    },
    carsPage: {
      seoTitle: 'Alugar carro em Marrocos — Condução e seguros | Majestic Morocco',
      seoDescription:
        'Tudo o que precisa de saber para alugar carro em Marrocos: recolha no aeroporto, caução e seguro, portagens, combustível e condução.',
      seoKeywords:
        'alugar carro em Marrocos, conduzir em Marrocos, portagens Marrocos, aluguer carro aeroporto Marraquexe',
      kicker: 'Guia de aluguer de carro',
      title: 'Alugar carro em Marrocos sem surpresas',
      intro:
        'Ter carro dá-lhe liberdade para visitar Essaouira ou o Atlas ao seu ritmo. Verifique estes pontos essenciais antes de confirmar a reserva.',
      ctaLabel: 'Comparar preços de aluguer',
      widgetSlotTitle: 'Espaço para comparador de carros',
      widgetSlotNote:
        'Adicione aqui o seu widget ou banner oficial da DiscoverCars após aprovação.',
    },
    activitiesPage: {
      seoTitle: 'Atividades em Marrocos — Hammam, cozinha e souks | Majestic Morocco',
      seoDescription:
        'Experiências locais para uma escapadinha a Marrocos: hammam tradicional, aulas de cozinha, visitas guiadas aos souks e roteiros gastronómicos.',
      seoKeywords:
        'atividades em Marraquexe, aula de cozinha marroquina, hammam tradicional Marraquexe, tour gastronómico souk',
      kicker: 'Experiências locais',
      title: 'Atividades que fazem sentido numa viagem curta',
      intro:
        'Em 2 a 4 dias, uma boa experiência de meio dia deixa uma memória muito mais autêntica do que tentar cumprir dez visitas a correr.',
      beforeBookingHeading: 'O que verificar antes de reservar',
      ctaLabel: 'Ver disponibilidade',
      widgetSlotTitle: 'Espaço para widget de atividades',
      widgetSlotNote:
        'Coloque aqui o widget oficial da GetYourGuide ou Viator quando estiver aprovado.',
    },
    excursionsPage: {
      seoTitle: 'Excursões em Marrocos — Saara, Atlas e Essaouira | Majestic Morocco',
      seoDescription:
        'Excursões de um dia e escapadinhas com noite a partir de Marraquexe: acampamentos no Saara, Alto Atlas, cascatas de Ouzoud e Essaouira.',
      seoKeywords:
        'excursão ao Saara a partir de Marraquexe, excursão Alto Atlas, cascatas de Ouzoud, excursão Essaouira',
      kicker: 'Excursões de dia e ao deserto',
      title: 'Saara, Alto Atlas e costa atlântica',
      intro:
        'As distâncias nas estradas de montanha demoram mais do que parece no mapa. Distinguimos claramente o que funciona num só dia e o que exige dormida.',
      highlightsHeading: 'O que esperar do percurso',
      ctaLabel: 'Ver disponibilidade',
      widgetSlotTitle: 'Espaço para widget de excursões',
      widgetSlotNote:
        'Insira aqui o widget oficial de excursões da GetYourGuide ou Viator.',
    },
    itinerariesPage: {
      seoTitle: 'Roteiros curtos em Marrocos (2–4 dias) | Majestic Morocco',
      seoDescription:
        'Roteiros dia a dia de 2, 3 e 4 dias pensados para viajantes de Portugal e Espanha que aproveitam fins de semana prolongados.',
      seoKeywords:
        'fim de semana em Marraquexe, excursão ao Saara a partir de Marraquexe, viagem curta a Marrocos, Marraquexe em 3 dias',
      kicker: 'Roteiros de 2 a 4 dias',
      title: 'Itinerários criados para escapadinhas curtas',
      intro:
        'Escolha o ritmo certo para os horários dos seus voos. Cada roteiro inclui plano de manhã, tarde e noite, sugestões de zona para ficar e o que convém reservar.',
      filterAll: 'Todas as durações',
      filterDays: (days: number) => `${days} dias`,
      dayPrefix: 'Dia',
      morning: 'Manhã',
      afternoon: 'Tarde',
      evening: 'Noite',
      whereToStay: 'Onde ficar',
      howToGetAround: 'Como se deslocar',
      whatToBook: 'O que reservar antes',
      backToList: 'Voltar a todos os roteiros',
    },
    guidesPage: {
      seoTitle: 'Guias de viagem e conselhos práticos | Majestic Morocco',
      seoDescription:
        'Artigos práticos sobre riads para 2 noites em Marraquexe, como alugar carro em Marrocos e o que esperar da viagem até ao Saara.',
      seoKeywords:
        'riads em Marraquexe, alugar carro em Marrocos, excursão ao Saara a partir de Marraquexe, viagem curta a Marrocos',
      kicker: 'Guias práticos',
      title: 'Notas úteis antes de embarcar',
      intro:
        'Artigos objetivos com respostas às dúvidas mais comuns de quem parte de Portugal ou Espanha para 2 a 4 dias em Marrocos.',
      categories: {
        all: 'Todos os temas',
        marrakech: 'Marraquexe',
        sahara: 'Saara',
        practical: 'Dicas práticas',
      },
      readGuide: 'Ler guia',
      backToGuides: 'Voltar a todos os guias',
    },
    aboutPage: {
      seoTitle: 'Sobre o Majestic Morocco — Guia independente de escapadinhas',
      seoDescription:
        'Conheça o projeto Majestic Morocco e a forma transparente como ajudamos viajantes de Portugal e Espanha a planear viagens curtas a Marrocos.',
      kicker: 'Sobre nós',
      title: 'Planeamento honesto para escapadinhas curtas a Marrocos',
      intro:
        'O Majestic Morocco é um guia editorial independente dedicado exclusivamente a viagens de 2 a 4 dias a partir de Portugal e Espanha.',
      storyHeading: 'Quem está por trás do Majestic Morocco',
      storyPlaceholderNotice:
        '[MY STORY] — Substitua este texto em src/i18n/travelContent.ts ou AboutPage pela sua história pessoal, a sua experiência em Marrocos e o motivo pelo qual criou este guia.',
      principlesHeading: 'Como funciona este site',
      principles: [
        {
          title: 'Não vendemos viagens nem recebemos pagamentos',
          text: 'Todas as reservas são feitas diretamente nas plataformas parceiras, com as respetivas condições e preços oficiais.',
        },
        {
          title: 'Comissão sem custo adicional para si',
          text: 'Ao reservar através das nossas ligações de afiliado, podemos receber uma pequena comissão sem que o preço final aumente.',
        },
        {
          title: 'Sem estatísticas ou avaliações inventadas',
          text: 'Não publicamos classificações fictícias, prémios inventados nem preços garantidos. Confirme sempre os valores atualizados junto do parceiro.',
        },
      ],
    },
    contactPage: {
      seoTitle: 'Contacto | Majestic Morocco',
      seoDescription:
        'Entre em contacto com o Majestic Morocco para questões sobre guias, sugestões ou parcerias.',
      kicker: 'Contacto',
      title: 'Envie-nos uma mensagem',
      intro:
        'Tem alguma dúvida sobre um roteiro ou encontrou informação que precisa de atualização? Utilize o formulário abaixo ou escreva-nos por e-mail.',
      directEmailLabel: 'E-mail direto',
      socialHeading: 'Redes sociais (substitua pelas suas ligações)',
      formName: 'O seu nome',
      formEmail: 'Endereço de e-mail',
      formMessage: 'Mensagem',
      formSubmit: 'Enviar mensagem',
      formErrorName: 'Por favor, indique o seu nome.',
      formErrorEmail: 'Introduza um endereço de e-mail válido.',
      formErrorMessage: 'Escreva uma mensagem com pelo menos 10 caracteres.',
      formSuccess:
        'Mensagem validada no navegador. Ligue este formulário ao seu servidor de e-mail antes de publicar o site.',
      formAnother: 'Enviar outra mensagem',
    },
    legal: {
      templateNotice:
        'Aviso de modelo: substitua os campos entre parênteses retos pelos seus dados reais e peça validação jurídica para conformidade com o RGPD antes do lançamento.',
      lastUpdatedLabel: 'Última atualização',
      disclosure: {
        seoTitle: 'Divulgação de Afiliação | Majestic Morocco',
        seoDescription:
          'Informação transparente sobre as ligações de afiliado do Majestic Morocco.',
        title: 'Divulgação de Afiliação',
        paragraphs: [
          'Quando reserva através de algumas ligações neste site, o Majestic Morocco pode receber uma comissão sem qualquer custo adicional para si.',
          'O Majestic Morocco é um guia informativo gerido por [YOUR_NAME_OR_COMPANY]. Não atuamos como agência de viagens nem processamos pagamentos.',
          'As ligações para parceiros como Booking.com, DiscoverCars, GetYourGuide ou Viator podem conter códigos de referência para identificar a origem da visita e financiar a manutenção deste projeto.',
        ],
      },
      privacy: {
        seoTitle: 'Política de Privacidade | Majestic Morocco',
        seoDescription: 'Modelo de Política de Privacidade em conformidade com o RGPD.',
        title: 'Política de Privacidade',
        sections: [
          {
            heading: '1. Responsável pelo tratamento',
            body: 'Este site é gerido por [YOUR_NAME_OR_COMPANY], estabelecido em [COUNTRY_OF_ESTABLISHMENT], com morada em [BUSINESS_OR_CONTACT_ADDRESS] e contacto [EMAIL].',
          },
          {
            heading: '2. Dados pessoais tratados',
            body: 'Os dados submetidos no formulário de contacto ou subscrição (nome, e-mail e mensagem) servem exclusivamente para responder ao seu pedido. A analítica ([GA_ID]) só é ativada após consentimento explícito.',
          },
          {
            heading: '3. Direitos do titular (RGPD)',
            body: 'Pode exercer os seus direitos de acesso, retificação, apagamento, limitação e portabilidade através de [EMAIL], bem como apresentar reclamação junto da CNPD ou autoridade europeia competente.',
          },
        ],
      },
      cookies: {
        seoTitle: 'Política de Cookies | Majestic Morocco',
        seoDescription: 'Informação sobre armazenamento essencial e analítica sujeita a consentimento.',
        title: 'Política de Cookies',
        sections: [
          {
            heading: '1. Armazenamento mínimo',
            body: 'Guardamos apenas a sua escolha de consentimento no navegador para não repetir o aviso em cada visita.',
          },
          {
            heading: '2. Analítica apenas com consentimento',
            body: 'O Google Analytics ([GA_ID]) permanece desativado por omissão e só carrega se aceitar cookies não essenciais.',
          },
          {
            heading: '3. Alterar preferências',
            body: 'Pode alterar ou retirar o seu consentimento a qualquer momento através do botão "Definições de cookies" no rodapé.',
          },
        ],
      },
      terms: {
        seoTitle: 'Termos de Utilização | Majestic Morocco',
        seoDescription: 'Termos de utilização do guia informativo Majestic Morocco.',
        title: 'Termos de Utilização',
        sections: [
          {
            heading: '1. Finalidade informativa',
            body: 'O Majestic Morocco ([YOUR_NAME_OR_COMPANY]) disponibiliza guias informativos sobre viagens curtas a Marrocos. Todas as reservas são efetuadas diretamente junto de parceiros terceiros.',
          },
          {
            heading: '2. Confirmação junto do parceiro',
            body: 'Verifique sempre tarifas atualizadas, políticas de cancelamento e requisitos de entrada diretamente na página do parceiro antes de concluir qualquer reserva.',
          },
          {
            heading: '3. Lei aplicável',
            body: 'Estes termos regem-se pela legislação de [COUNTRY_OF_ESTABLISHMENT], sem prejuízo das normas imperativas de proteção do consumidor aplicáveis na União Europeia.',
          },
        ],
      },
    },
    affiliate: {
      shortDisclosure:
        'Ligação de afiliado: podemos receber uma comissão sem custo extra para si.',
      fullDisclosure:
        'Quando reserva através de algumas ligações neste site, o Majestic Morocco pode receber uma comissão sem qualquer custo adicional para si.',
      opensNewTab: 'Abre num novo separador',
      placeholderNotice: (label: string) =>
        `Ligação provisória (${label}) — substitua este marcador em src/config/siteConfig.ts após aprovação.`,
    },
    cookieBanner: {
      title: 'Preferências de cookies',
      description:
        'Utilizamos apenas armazenamento essencial para guardar a sua escolha. A analítica ([GA_ID]) só é carregada se aceitar cookies não essenciais.',
      accept: 'Aceitar cookies não essenciais',
      reject: 'Rejeitar cookies não essenciais',
      learnMore: 'Política de cookies',
      settingsTrigger: 'Definições de cookies',
    },
    footer: {
      legalHeading: 'Legal e transparência',
      exploreHeading: 'Explorar',
      connectHeading: 'Idioma e redes',
      disclosureLink: 'Divulgação de afiliação',
      privacyLink: 'Privacidade',
      cookiesLink: 'Cookies',
      termsLink: 'Termos de utilização',
      rights: '© 2026 Majestic Morocco. Guia informativo de viagens com ligações de afiliado.',
    },
    breadcrumbs: {
      home: 'Início',
    },
  },
};

import { ItineraryItem, Lang } from './types';

export const ITINERARIES_DATA: Record<Lang, ItineraryItem[]> = {
  en: [
    {
      slug: 'marrakech-3-days',
      durationDays: 3,
      durationLabel: '3 days · 2 nights',
      routeSummary: 'Marrakech Medina · Gardens · Optional Atlas half-day',
      title: 'Marrakech in 3 days',
      seoTitle: 'Marrakech in 3 Days — Weekend Itinerary | Majestic Morocco',
      seoDescription:
        'A relaxed 3-day Marrakech itinerary tailored to weekend flights from Spain and Portugal: riads, souks, palaces, and hammam tips.',
      seoKeywords: 'weekend in Marrakech, 3 days in Marrakech, riads in Marrakech, short trip to Morocco',
      shortDescription:
        'The classic long-weekend escape: palaces, quiet riad mornings, guided souk walks, and rooftop sunsets with the Atlas on the horizon.',
      intro:
        'Designed around Friday morning arrivals from Madrid, Barcelona, Lisbon, or Porto and Sunday evening departures. Everything fits on foot without rushing.',
      imageKey: 'hero',
      imageAlt: 'Sunset over Marrakech medina rooftops with Koutoubia silhouette',
      days: [
        {
          dayLabel: 'Day 1',
          title: 'Arrival, Medina Orientation & Jemaa el-Fna at Dusk',
          morning:
            'Arrive at Menara Airport, take a pre-arranged riad transfer to the nearest medina gate, and settle in with mint tea.',
          afternoon:
            'Walk through Mouassine and the spice square (Rahba Kedima) to get your bearings while the light softens.',
          evening:
            'Climb to a rooftop terrace overlooking Jemaa el-Fna before dinner in a calm medina courtyard.',
        },
        {
          dayLabel: 'Day 2',
          title: 'Palaces, Ben Youssef Madrasa & Traditional Hammam',
          morning:
            'Visit Bahia Palace and Ben Youssef Madrasa right at opening time before group tours arrive.',
          afternoon:
            'Join a small-group souk orientation or spend two quiet hours inside Jardin Majorelle and the Yves Saint Laurent Museum in Gueliz.',
          evening:
            'Unwind with a traditional black-soap hammam session followed by tagine or an evening street-food walk.',
        },
        {
          dayLabel: 'Day 3',
          title: 'Kasbah Morning & Smooth Airport Return',
          morning:
            'Explore the Saadian Tombs and Kasbah bakeries, pick up final spices or ceramics, and enjoy a unhurried rooftop lunch.',
          afternoon:
            'Collect luggage from your riad and allow plenty of buffer before heading to Menara Airport for your flight back to Iberia.',
          evening:
            'Fly home in the evening without needing extra leave.',
        },
      ],
      whereToStay:
        'Choose a courtyard riad in Mouassine or the Kasbah quarter so you can reach major sights on foot in 10 to 20 minutes.',
      howToGetAround:
        'Do not rent a car for this itinerary. Walk inside the medina and use metered petit taxis or hotel transfers for Gueliz and the airport.',
      whatToBook: [
        {
          label: 'Medina Riad (2 nights)',
          note: 'Smaller riads with 5–10 rooms fill up quickly on European bank holidays.',
          ctaLabel: 'Check availability',
          partner: 'bookingCom',
        },
        {
          label: 'Hammam or Guided Souk Walk',
          note: 'Reserve your preferred afternoon time slot ahead of arrival.',
          ctaLabel: 'See availability',
          partner: 'getYourGuide',
        },
      ],
    },
    {
      slug: 'marrakech-sahara-4-days',
      durationDays: 4,
      durationLabel: '4 days · 3 nights',
      routeSummary: 'Marrakech · High Atlas · Ait Benhaddou · Sahara Dunes',
      title: 'Marrakech to the Sahara in 4 days',
      seoTitle: 'Marrakech to the Sahara in 4 Days — Desert Itinerary | Majestic Morocco',
      seoDescription:
        'How to fit Marrakech and the Sahara dunes into a 4-day trip from Spain or Portugal, with realistic driving hours and camp advice.',
      seoKeywords: 'Marrakech to Sahara tour, 4 days Morocco itinerary, Sahara desert camp',
      shortDescription:
        'Cross the High Atlas over Tizi n’Tichka, walk through Ait Benhaddou, and sleep under desert stars before returning to Marrakech.',
      intro:
        'Four days is the minimum realistic window to reach true sand dunes (or combine Dades Valley with Erg Chebbi) without feeling completely exhausted. Start early on Day 1 or arrive the evening before.',
      imageKey: 'sahara',
      imageAlt: 'Erg Chebbi Sahara sand dunes at sunrise with camel caravan',
      days: [
        {
          dayLabel: 'Day 1',
          title: 'High Atlas Pass & Ait Benhaddou to Dades Valley',
          morning:
            'Leave Marrakech early across the winding Tizi n’Tichka pass in the High Atlas, stopping for coffee overlooking mountain valleys.',
          afternoon:
            'Walk through the UNESCO-listed earthen ksar of Ait Benhaddou, then continue past Ouarzazate toward the Rose Valley and Dades gorges.',
          evening:
            'Overnight in a valley guesthouse overlooking the rock formations.',
        },
        {
          dayLabel: 'Day 2',
          title: 'Todra Gorge & Sunset Arrival at Sahara Dunes',
          morning:
            'Drive to Todra Gorge for an easy walk beneath the towering canyon walls.',
          afternoon:
            'Continue east toward Merzouga as the landscape opens into gravel plains and finally golden Erg Chebbi dunes.',
          evening:
            'Ride camels or transfer by 4x4 into your desert camp in time for sunset, dinner, and stargazing.',
        },
        {
          dayLabel: 'Day 3',
          title: 'Dune Sunrise & Scenic Return Toward Ouarzazate',
          morning:
            'Wake early for sunrise over the dunes and breakfast at camp before meeting your driver or car.',
          afternoon:
            'Take the southern Draa Valley or Alnif route back toward Ouarzazate with regular tea and viewpoint breaks.',
          evening:
            'Rest in Ouarzazate or cross back into Marrakech late evening depending on your group tour or drive pace.',
        },
        {
          dayLabel: 'Day 4',
          title: 'Marrakech Medina Pause & Departure',
          morning:
            'Enjoy a slow breakfast, a final walk around Jemaa el-Fna or Ben Youssef, and pick up gifts.',
          afternoon:
            'Transfer to Marrakech Airport with time to spare before your flight back to Spain or Portugal.',
          evening:
            'Return flight home.',
        },
      ],
      whereToStay:
        'Spend one night in Dades or Ouarzazate, one night in a Sahara desert camp, and your arrival/final night in a Marrakech riad near an outer gate.',
      howToGetAround:
        'On a tight 4-day window, a guided small-group or private 4-day Sahara tour saves you from driving long mountain stretches yourself. Confident drivers can also rent a car for flexibility.',
      whatToBook: [
        {
          label: 'Guided 3–4 Day Sahara Tour',
          note: 'Verify exact pickup time, camp standard, and whether Todra/Ait Benhaddou stops are included.',
          ctaLabel: 'See availability',
          partner: 'getYourGuide',
        },
        {
          label: 'Arrival / Final Night Riad in Marrakech',
          note: 'Choose Kasbah or Bab Agnaou for quick early-morning van pickup.',
          ctaLabel: 'Check availability',
          partner: 'bookingCom',
        },
        {
          label: 'Optional Self-Drive Rental Car',
          note: 'Compare full-insurance airport pickup options if you prefer driving independently.',
          ctaLabel: 'Compare car rental prices',
          partner: 'discoverCars',
        },
      ],
    },
    {
      slug: 'essaouira-weekend-2-days',
      durationDays: 2,
      durationLabel: '2 days · 1–2 nights',
      routeSummary: 'Essaouira Harbor · Skala Ramparts · Whitewashed Medina',
      title: 'Essaouira weekend (2 days)',
      seoTitle: 'Essaouira Weekend (2 Days) — Coastal Itinerary | Majestic Morocco',
      seoDescription:
        'A calm 2-day coastal getaway to Essaouira from Marrakech or Essaouira Airport: harbor seafood, medina walls, and easy driving tips.',
      seoKeywords: 'Essaouira weekend, short trip to Morocco, Marrakech to Essaouira, rent a car Morocco',
      shortDescription:
        'Swap intense city bustle for salty Atlantic breezes, historic sea walls, wooden fishing boats, and relaxed artisan streets.',
      intro:
        'Whether you fly into Essaouira Mogador Airport or drive 2.5 hours straight west from Marrakech, Essaouira is the easiest, calmest 2-day coastal reset in Morocco.',
      imageKey: 'essaouira',
      imageAlt: 'Essaouira blue fishing boats in the harbor beside historic ramparts',
      days: [
        {
          dayLabel: 'Day 1',
          title: 'Harbor Arrival, Skala Ramparts & Ocean Sunset',
          morning:
            'Arrive by rental car, private transfer, or intercity coach and drop bags near Bab Marrakech or the Corniche.',
          afternoon:
            'Stroll down to the busy fishing port where blue wooden boats unload the morning catch, then walk the Skala de la Ville cannons overlooking the surf.',
          evening:
            'Watch Atlantic sunset from the ramparts and eat freshly grilled fish or dinner inside the white-and-blue medina.',
        },
        {
          dayLabel: 'Day 2',
          title: 'Artisan Workshops, Beach Walk & Return',
          morning:
            'Browse thuya-wood workshops and galleries along calm pedestrian alleys before walking south along the wide sandy bay.',
          afternoon:
            'Enjoy mint tea on a sunny courtyard terrace, then drive or transfer back to Marrakech or Mogador Airport.',
          evening:
            'Evening flight home to Spain or Portugal.',
        },
      ],
      whereToStay:
        'Stay inside the sea-wall medina for character and rooftop views, or along the Corniche beachfront if you want easy hotel parking.',
      howToGetAround:
        'Renting a car at Marrakech Airport makes the 2.5-hour straight highway drive simple; alternatively book a pre-arranged transfer or guided excursion.',
      whatToBook: [
        {
          label: 'Essaouira Riad or Beachfront Hotel',
          note: 'Check sea-breeze terrace access and parking if arriving by car.',
          ctaLabel: 'Check availability',
          partner: 'bookingCom',
        },
        {
          label: 'Airport Rental Car (RAK or ESU)',
          note: 'Easy paved highway route between Marrakech and the coast.',
          ctaLabel: 'Compare car rental prices',
          partner: 'discoverCars',
        },
      ],
    },
  ],
  es: [
    {
      slug: 'marrakech-3-days',
      durationDays: 3,
      durationLabel: '3 días · 2 noches',
      routeSummary: 'Medina de Marrakech · Jardines · Hammam tradicional',
      title: 'Marrakech en 3 días',
      seoTitle: 'Marrakech en 3 días — Itinerario de fin de semana | Majestic Morocco',
      seoDescription:
        'Ruta de 3 días por Marrakech pensada para vuelos de fin de semana desde España y Portugal: riads, palacios, zocos y hammam.',
      seoKeywords: 'fin de semana en Marrakech, Marrakech en 3 días, riads en Marrakech, viaje corto a Marruecos',
      shortDescription:
        'La escapada clásica de puente o fin de semana largo: mañanas tranquilas en riad, palacios, paseo por los zocos y atardeceres frente al Atlas.',
      intro:
        'Pensado para llegar el viernes desde Madrid, Barcelona, Lisboa u Oporto y regresar el domingo por la tarde. Se recorre prácticamente entero a pie, sin prisas.',
      imageKey: 'hero',
      imageAlt: 'Atardecer sobre las azoteas de la medina de Marrakech con la Koutoubia',
      days: [
        {
          dayLabel: 'Día 1',
          title: 'Llegada, primera toma de contacto y Jemaa el-Fna al caer el sol',
          morning:
            'Llegada al aeropuerto de Menara, traslado concertado con tu riad hasta la puerta de la medina más cercana y té a la menta de bienvenida.',
          afternoon:
            'Paseo tranquilo por Mouassine y la plaza de las especias (Rahba Kedima) para situarte mientras baja el sol.',
          evening:
            'Atardecer desde una azotea con vistas a Jemaa el-Fna y cena relajada en un patio de la medina.',
        },
        {
          dayLabel: 'Día 2',
          title: 'Palacios, Madraza Ben Youssef y hammam tradicional',
          morning:
            'Visita a primera hora al Palacio Bahía y a la Madraza Ben Youssef antes de que lleguen los grupos más numerosos.',
          afternoon:
            'Ruta guiada en grupo reducido por los zocos artesanos o tarde pausada en el Jardín Majorelle y el Museo Yves Saint Laurent en Gueliz.',
          evening:
            'Sesión de hammam tradicional con jabón negro seguida de un tajine o ruta gastronómica por puestos locales.',
        },
        {
          dayLabel: 'Día 3',
          title: 'Mañana en la Kasbah y regreso sin agobios',
          morning:
            'Recorrido por las Tumbas Saadíes y los hornos tradicionales de la Kasbah, últimas compras ligeras y almuerzo tranquilo.',
          afternoon:
            'Recogida de equipaje en el riad y traslado al aeropuerto con margen suficiente antes del vuelo de regreso.',
          evening:
            'Vuelo de vuelta a casa.',
        },
      ],
      whereToStay:
        'Elige un riad en Mouassine o en el barrio de la Kasbah para moverte a pie entre las visitas principales en 10 o 20 minutos.',
      howToGetAround:
        'No hace falta alquilar coche para esta ruta. Camina por la medina y usa petit taxi con taxímetro o traslado concertado para Gueliz y el aeropuerto.',
      whatToBook: [
        {
          label: 'Riad en la Medina (2 noches)',
          note: 'Los riads pequeños de 5 a 10 habitaciones se agotan pronto en puentes festivos.',
          ctaLabel: 'Ver disponibilidad',
          partner: 'bookingCom',
        },
        {
          label: 'Hammam o paseo guiado por los zocos',
          note: 'Reserva con antelación la franja horaria de tarde que mejor te encaje.',
          ctaLabel: 'Ver disponibilidad',
          partner: 'getYourGuide',
        },
      ],
    },
    {
      slug: 'marrakech-sahara-4-days',
      durationDays: 4,
      durationLabel: '4 días · 3 noches',
      routeSummary: 'Marrakech · Alto Atlas · Ait Benhaddou · Dunas del Sáhara',
      title: 'De Marrakech al Sáhara en 4 días',
      seoTitle: 'De Marrakech al Sáhara en 4 días — Ruta al desierto | Majestic Morocco',
      seoDescription:
        'Cómo combinar Marrakech y las dunas del Sáhara en un viaje de 4 días desde España o Portugal, con tiempos reales y consejos de campamento.',
      seoKeywords: 'excursión al desierto desde Marrakech, Marrakech al Sáhara 4 días, campamento Sáhara',
      shortDescription:
        'Cruza el Alto Atlas por Tizi n’Tichka, recorre Ait Benhaddou y duerme bajo las estrellas del desierto antes de regresar a Marrakech.',
      intro:
        'Cuatro días es el margen mínimo realista para llegar hasta las dunas altas pasando por el valle del Dadès sin convertir el viaje en una carrera imposible.',
      imageKey: 'sahara',
      imageAlt: 'Dunas de Erg Chebbi en el Sáhara al amanecer con caravana de dromedarios',
      days: [
        {
          dayLabel: 'Día 1',
          title: 'Puerto del Alto Atlas y Ait Benhaddou hasta el Dadès',
          morning:
            'Salida temprana desde Marrakech cruzando el puerto de Tizi n’Tichka con paradas panorámicas en el Alto Atlas.',
          afternoon:
            'Visita al ksar de adobe de Ait Benhaddou y continuación pasada Ouarzazate hacia el valle de las Rosas y el Dadès.',
          evening:
            'Noche en alojamiento tradicional con vistas al valle.',
        },
        {
          dayLabel: 'Día 2',
          title: 'Gargantas del Todra y atardecer en el Sáhara',
          morning:
            'Paseo por las gargantas del Todra entre paredes verticales de roca.',
          afternoon:
            'Ruta hacia Merzouga viendo cómo el paisaje cambia hasta abrirse ante las grandes dunas doradas de Erg Chebbi.',
          evening:
            'Entrada al campamento en dromedario o 4x4 a tiempo para la puesta de sol, cena y cielo estrellado.',
        },
        {
          dayLabel: 'Día 3',
          title: 'Amanecer en las dunas y regreso por Ouarzazate',
          morning:
            'Madrugón para ver amanecer sobre la arena y desayuno en el campamento.',
          afternoon:
            'Camino de regreso hacia Ouarzazate o Marrakech con paradas para descansar y tomar té.',
          evening:
            'Noche en Ouarzazate o llegada tardía a Marrakech según el ritmo de la excursión o de tu coche.',
        },
        {
          dayLabel: 'Día 4',
          title: 'Mañana en Marrakech y vuelo de vuelta',
          morning:
            'Desayuno tranquilo y último paseo por Jemaa el-Fna o la medina antes de hacer la maleta.',
          afternoon:
            'Traslado al aeropuerto de Marrakech con tiempo de sobra.',
          evening:
            'Vuelo de regreso a España o Portugal.',
        },
      ],
      whereToStay:
        'Combina una noche en el valle del Dadès u Ouarzazate, una noche en campamento del Sáhara y la noche de llegada o regreso en un riad de Marrakech.',
      howToGetAround:
        'Con solo 4 días, una excursión organizada en grupo reducido evita muchas horas de conducción propia. Si prefieres ir por libre, compara opciones con seguro completo.',
      whatToBook: [
        {
          label: 'Excursión al Sáhara (3–4 días)',
          note: 'Revisa horario de recogida, categoría de campamento y paradas incluidas.',
          ctaLabel: 'Ver disponibilidad',
          partner: 'getYourGuide',
        },
        {
          label: 'Riad de llegada/regreso en Marrakech',
          note: 'La zona de la Kasbah facilita recogidas tempranas en furgoneta.',
          ctaLabel: 'Ver disponibilidad',
          partner: 'bookingCom',
        },
        {
          label: 'Coche de alquiler (opción por libre)',
          note: 'Compara coberturas y recogida en aeropuerto si decides conducir.',
          ctaLabel: 'Comparar precios de coches',
          partner: 'discoverCars',
        },
      ],
    },
    {
      slug: 'essaouira-weekend-2-days',
      durationDays: 2,
      durationLabel: '2 días · 1–2 noches',
      routeSummary: 'Puerto de Essaouira · Murallas de la Skala · Medina costera',
      title: 'Fin de semana en Essaouira (2 días)',
      seoTitle: 'Fin de semana en Essaouira (2 días) — Ruta costera | Majestic Morocco',
      seoDescription:
        'Escapada tranquila de 2 días a Essaouira desde Marrakech o el aeropuerto de Mogador: puerto azul, murallas y paseos frente al Atlántico.',
      seoKeywords: 'fin de semana en Essaouira, viaje corto a Marruecos, alquilar coche Marruecos',
      shortDescription:
        'Cambia el bullicio urbano por la brisa del Atlántico, murallas históricas, barcas de madera azul y callejuelas tranquilas junto al mar.',
      intro:
        'Tanto si vuelas directo a Essaouira como si conduces 2 horas y media desde Marrakech, esta es la escapada de dos días más sosegada del país.',
      imageKey: 'essaouira',
      imageAlt: 'Barcos azules en el puerto de Essaouira junto a las murallas históricas',
      days: [
        {
          dayLabel: 'Día 1',
          title: 'Llegada al puerto, murallas de la Skala y atardecer atlántico',
          morning:
            'Llegada en coche de alquiler, traslado privado o autobús desde Marrakech y entrega de equipaje cerca de Bab Marrakech o la Corniche.',
          afternoon:
            'Paseo por el puerto pesquero entre redes y barcas azules, seguido de la muralla de la Skala de la Ville sobre el océano.',
          evening:
            'Atardecer frente al mar y cena tranquila de pescado fresco o cocina marroquí dentro de la medina.',
        },
        {
          dayLabel: 'Día 2',
          title: 'Talleres de artesanía, playa abierta y regreso',
          morning:
            'Visita a talleres de madera de tuya y galerías locales, y paseo matinal por la amplia bahía de arena.',
          afternoon:
            'Té en una terraza soleada antes de regresar hacia el aeropuerto de Marrakech o Mogador.',
          evening:
            'Vuelo de vuelta a la península.',
        },
      ],
      whereToStay:
        'Alójate en la medina amurallada para disfrutar de azoteas con encanto, o en la Corniche si necesitas aparcar fácilmente.',
      howToGetAround:
        'La carretera desde Marrakech es recta y sencilla en coche de alquiler; también puedes reservar traslado directo o excursión.',
      whatToBook: [
        {
          label: 'Riad u hotel en Essaouira',
          note: 'Comprueba disponibilidad de aparcamiento cercano si vas con coche.',
          ctaLabel: 'Ver disponibilidad',
          partner: 'bookingCom',
        },
        {
          label: 'Coche de alquiler en aeropuerto',
          note: 'Trayecto cómodo por carretera asfaltada desde Marrakech.',
          ctaLabel: 'Comparar precios de coches',
          partner: 'discoverCars',
        },
      ],
    },
  ],
  pt: [
    {
      slug: 'marrakech-3-days',
      durationDays: 3,
      durationLabel: '3 dias · 2 noites',
      routeSummary: 'Medina de Marraquexe · Jardins · Hammam tradicional',
      title: 'Marraquexe em 3 dias',
      seoTitle: 'Marraquexe em 3 dias — Roteiro de fim de semana | Majestic Morocco',
      seoDescription:
        'Roteiro de 3 dias em Marraquexe ajustado a voos de fim de semana a partir de Portugal e Espanha: riads, palácios, souks e hammam.',
      seoKeywords: 'fim de semana em Marraquexe, Marraquexe em 3 dias, riads em Marraquexe, viagem curta a Marrocos',
      shortDescription:
        'A escapadinha clássica de fim de semana prolongado: manhãs serenas num riad, palácios, souks e pôr do sol com o Atlas ao fundo.',
      intro:
        'Estruturado para chegadas à sexta-feira a partir de Lisboa, Porto, Madrid ou Barcelona e regresso ao domingo à noite. Faz-se quase todo a pé, sem correrias.',
      imageKey: 'hero',
      imageAlt: 'Pôr do sol sobre os terraços da medina de Marraquexe com a Koutoubia',
      days: [
        {
          dayLabel: 'Dia 1',
          title: 'Chegada, reconhecimento da medina e Jemaa el-Fna ao entardecer',
          morning:
            'Chegada ao aeroporto de Menara, transfer combinado com o riad até à porta mais próxima e chá de menta de boas-vindas.',
          afternoon:
            'Caminhada calma por Mouassine e pela praça das especiarias (Rahba Kedima) para ganhar orientação enquanto a luz suaviza.',
          evening:
            'Subida a um terraço sobre a Praça Jemaa el-Fna ao pôr do sol antes de jantar num pátio tranquilo.',
        },
        {
          dayLabel: 'Dia 2',
          title: 'Palácios, Madraça Ben Youssef e hammam tradicional',
          morning:
            'Visita ao Palácio Bahia e à Madraça Ben Youssef logo na abertura, antes da chegada dos grupos maiores.',
          afternoon:
            'Passeio guiado pelos souks em grupo pequeno ou tarde tranquila no Jardim Majorelle e Museu Yves Saint Laurent, em Gueliz.',
          evening:
            'Sessão relaxante de hammam tradicional com sabão negro, seguida de tagine ou roteiro gastronómico noturno.',
        },
        {
          dayLabel: 'Dia 3',
          title: 'Manhã na Kasbah e regresso sem pressas',
          morning:
            'Visita aos Túmulos Saadianos e às ruas da Kasbah, últimas compras leves e almoço tranquilo num terraço.',
          afternoon:
            'Recolha das malas no riad e saída atempada para o aeroporto de Menara.',
          evening:
            'Voo de regresso a Portugal ou Espanha.',
        },
      ],
      whereToStay:
        'Escolha um riad em Mouassine ou na Kasbah para chegar a pé às principais visitas em 10 a 20 minutos.',
      howToGetAround:
        'Não alugue carro para este roteiro. Caminhe dentro da medina e recorra a petit taxis com taxímetro ou transfer do riad para Gueliz e aeroporto.',
      whatToBook: [
        {
          label: 'Riad na Medina (2 noites)',
          note: 'Riads pequenos de 5 a 10 quartos esgotam rapidamente em fins de semana prolongados.',
          ctaLabel: 'Verificar disponibilidade',
          partner: 'bookingCom',
        },
        {
          label: 'Hammam ou visita guiada aos souks',
          note: 'Garanta antecipadamente o horário de tarde mais conveniente.',
          ctaLabel: 'Ver disponibilidade',
          partner: 'getYourGuide',
        },
      ],
    },
    {
      slug: 'marrakech-sahara-4-days',
      durationDays: 4,
      durationLabel: '4 dias · 3 noites',
      routeSummary: 'Marraquexe · Alto Atlas · Ait Benhaddou · Dunas do Saara',
      title: 'De Marraquexe ao Saara em 4 dias',
      seoTitle: 'De Marraquexe ao Saara em 4 dias — Roteiro no deserto | Majestic Morocco',
      seoDescription:
        'Como combinar Marraquexe e as dunas do Saara numa viagem de 4 dias a partir de Portugal ou Espanha, com tempos reais e dicas de acampamento.',
      seoKeywords: 'excursão ao Saara a partir de Marraquexe, Marraquexe ao Saara 4 dias, deserto Marrocos',
      shortDescription:
        'Atravesse o Alto Atlas pelo passo Tizi n’Tichka, visite Ait Benhaddou e passe uma noite sob as estrelas antes de regressar a Marraquexe.',
      intro:
        'Quatro dias é a duração mínima realista para alcançar as grandes dunas de areia sem transformar toda a viagem numa corrida contra o relógio.',
      imageKey: 'sahara',
      imageAlt: 'Dunas de Erg Chebbi no Saara ao amanhecer com caravana de dromedários',
      days: [
        {
          dayLabel: 'Dia 1',
          title: 'Travessia do Alto Atlas e Ait Benhaddou até ao Vale do Dadès',
          morning:
            'Saída cedo de Marraquexe pela estrada sinuosa do passo Tizi n’Tichka, com paragens panorâmicas nas montanhas.',
          afternoon:
            'Visita ao ksar em terra batida de Ait Benhaddou e continuação por Ouarzazate até ao vale do Dadès.',
          evening:
            'Dormida em alojamento local com vista para o vale.',
        },
        {
          dayLabel: 'Dia 2',
          title: 'Gargantas do Todra e pôr do sol nas dunas do Saara',
          morning:
            'Caminhada ligeira pelas gargantas do Todra entre imponentes paredes rochosas.',
          afternoon:
            'Seguimento para leste até Merzouga, onde o horizonte se abre nas altas dunas douradas de Erg Chebbi.',
          evening:
            'Entrada no acampamento de dromedário ou 4x4 a tempo do pôr do sol, jantar e observação das estrelas.',
        },
        {
          dayLabel: 'Dia 3',
          title: 'Nascer do sol nas dunas e regresso por Ouarzazate',
          morning:
            'Acordar cedo para ver o nascer do sol na areia e pequeno-almoço no acampamento.',
          afternoon:
            'Percurso de regresso em direção a Ouarzazate ou Marraquexe com pausas regulares.',
          evening:
            'Dormida em Ouarzazate ou chegada noturna a Marraquexe consoante o ritmo do grupo ou da condução.',
        },
        {
          dayLabel: 'Dia 4',
          title: 'Manhã em Marraquexe e voo de regresso',
          morning:
            'Pequeno-almoço calmo e último passeio pela medina antes de recolher a bagagem.',
          afternoon:
            'Deslocação ao aeroporto de Marraquexe com margem confortável.',
          evening:
            'Voo de regresso a casa.',
        },
      ],
      whereToStay:
        'Combine uma noite no vale do Dadès ou em Ouarzazate, uma noite em acampamento no Saara e a noite inicial ou final num riad em Marraquexe.',
      howToGetAround:
        'Com apenas 4 dias disponíveis, uma excursão organizada em grupo pequeno evita longas horas de condução. Condutores experientes podem também optar por aluguer de carro.',
      whatToBook: [
        {
          label: 'Excursão organizada ao Saara (3–4 dias)',
          note: 'Confirme hora de recolha, tipo de acampamento e paragens incluídas.',
          ctaLabel: 'Ver disponibilidade',
          partner: 'getYourGuide',
        },
        {
          label: 'Riad de apoio em Marraquexe',
          note: 'Ficar junto à Kasbah facilita recolhas matinais.',
          ctaLabel: 'Verificar disponibilidade',
          partner: 'bookingCom',
        },
        {
          label: 'Carro de aluguer (opção independente)',
          note: 'Compare seguros e condições para levantamento no aeroporto.',
          ctaLabel: 'Comparar preços de aluguer',
          partner: 'discoverCars',
        },
      ],
    },
    {
      slug: 'essaouira-weekend-2-days',
      durationDays: 2,
      durationLabel: '2 dias · 1–2 noites',
      routeSummary: 'Porto de Essaouira · Muralhas da Skala · Medina costeira',
      title: 'Fim de semana em Essaouira (2 dias)',
      seoTitle: 'Fim de semana em Essaouira (2 dias) — Roteiro costeiro | Majestic Morocco',
      seoDescription:
        'Escapadinha tranquila de 2 dias a Essaouira a partir de Marraquexe ou do aeroporto de Mogador: porto azul, muralhas e costa atlântica.',
      seoKeywords: 'fim de semana em Essaouira, viagem curta a Marrocos, alugar carro em Marrocos',
      shortDescription:
        'Troque a agitação urbana pela brisa atlântica, muralhas históricas, barcos de pesca azuis e ruas tranquilas à beira-mar.',
      intro:
        'Quer voe diretamente para Essaouira ou faça a ligação rodoviária de 2h30 a partir de Marraquexe, esta é a pausa costeira mais serena de dois dias em Marrocos.',
      imageKey: 'essaouira',
      imageAlt: 'Barcos azuis de pesca no porto de Essaouira junto às muralhas históricas',
      days: [
        {
          dayLabel: 'Dia 1',
          title: 'Porto de pesca, muralhas da Skala e pôr do sol no Atlântico',
          morning:
            'Chegada de carro alugado, transfer ou autocarro e entrega de bagagem perto de Bab Marrakech ou na Corniche.',
          afternoon:
            'Passeio pelo porto de pesca entre barcos azuis e caminhada sobre os canhões históricos da Skala de la Ville.',
          evening:
            'Pôr do sol junto às muralhas e jantar de peixe grelhado ou pratos marroquinos na medina.',
        },
        {
          dayLabel: 'Dia 2',
          title: 'Oficinas de artesãos, caminhada na praia e regresso',
          morning:
            'Visita a ateliers de madeira de tuia e galerias nas ruas pedonais, seguida de passeio pela extensa praia.',
          afternoon:
            'Chá de menta num terraço soalheiro antes do regresso ao aeroporto de Marraquexe ou de Mogador.',
          evening:
            'Voo de regresso para Portugal ou Espanha.',
        },
      ],
      whereToStay:
        'Fique na medina amuralhada pelo charme e terraços, ou na marginal da Corniche se viajar de carro e quiser estacionamento fácil.',
      howToGetAround:
        'A estrada desde Marraquexe é direta e tranquila para quem aluga carro; também existem transfers privados e ligações organizadas.',
      whatToBook: [
        {
          label: 'Riad ou hotel em Essaouira',
          note: 'Confirme estacionamento próximo se viajar de automóvel.',
          ctaLabel: 'Verificar disponibilidade',
          partner: 'bookingCom',
        },
        {
          label: 'Aluguer de carro no aeroporto',
          note: 'Ligação simples em estrada pavimentada desde Marraquexe.',
          ctaLabel: 'Comparar preços de aluguer',
          partner: 'discoverCars',
        },
      ],
    },
  ],
};

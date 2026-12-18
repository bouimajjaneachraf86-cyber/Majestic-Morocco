import { ActivityItem, ExcursionItem, Lang } from './types';

export const ACTIVITIES_DATA: Record<Lang, ActivityItem[]> = {
  en: [
    {
      id: 'hammam',
      title: 'Traditional Moroccan Hammam',
      durationNote: '1.5 to 2 hours · Marrakech or Fes',
      summary:
        'A warm steam bath with eucalyptus black soap (savon beldi), kessa glove exfoliation, and ghassoul clay wrap—ideal after a long walk through the souks.',
      beforeYouBook: [
        'Check whether the listing is a private spa-style hammam or a shared neighborhood bathhouse, depending on your comfort level.',
        'Confirm if massage oils and hotel pickup are included or booked as add-ons.',
      ],
      partner: 'getYourGuide',
      imageKey: 'riad',
      imageAlt: 'Calm sunlit Moroccan courtyard architecture before a traditional hammam visit',
    },
    {
      id: 'cooking-class',
      title: 'Market Visit & Tagine Cooking Class',
      durationNote: 'Half day (around 4 hours) · Morning or afternoon',
      summary:
        'Shop for preserved lemons, olives, and spices with a local cook, then prepare a classic tagine or couscous dish in a courtyard kitchen.',
      beforeYouBook: [
        'Look for small-group sessions where you cook at your own station rather than simply watching a demonstration.',
        'Mention vegetarian or dietary preferences when reserving.',
      ],
      partner: 'viator',
      imageKey: 'souk',
      imageAlt: 'Medina market stalls and artisanal Moroccan cookware',
    },
    {
      id: 'souk-walk',
      title: 'Guided Medina & Artisan Souk Walk',
      durationNote: '3 hours · Best on your first morning',
      summary:
        'A licensed local guide helps you read the layout of Marrakech or Fes’s oldest craft quarters—leather tanneries, brass smiths, and spice alleys—without getting lost.',
      beforeYouBook: [
        'Choose small-group or private walks labeled "no forced shopping stops" if you prefer pure history and orientation.',
        'Wear closed comfortable shoes for uneven cobblestones.',
      ],
      partner: 'getYourGuide',
      imageKey: 'souk',
      imageAlt: 'Sunbeams inside a quiet Moroccan medina artisan alleyway',
    },
    {
      id: 'food-tour',
      title: 'Evening Medina Street Food Tour',
      durationNote: '3 to 3.5 hours · Early evening',
      summary:
        'Taste harira soup, slow-roasted lamb, msemen flatbreads, and fresh mint tea across neighborhood stalls you might hesitate to try alone on night one.',
      beforeYouBook: [
        'Ask whether drinks and all tasting portions are covered in the tour description.',
        'Arrive hungry—most evening tours include five or more savory and sweet stops.',
      ],
      partner: 'viator',
      imageKey: 'essaouira',
      imageAlt: 'Coastal and medina evening culinary stop in Morocco',
    },
  ],
  es: [
    {
      id: 'hammam',
      title: 'Hammam marroquí tradicional',
      durationNote: '1,5 a 2 horas · Marrakech o Fez',
      summary:
        'Baño de vapor con jabón negro de eucalipto (savon beldi), exfoliación con guante kessa y mascarilla de arcilla ghassoul: perfecto tras caminar todo el día por la medina.',
      beforeYouBook: [
        'Comprueba si la experiencia es en un spa privado o en un baño público tradicional de barrio, según tus preferencias.',
        'Verifica si el masaje posterior y el traslado desde el riad están incluidos.',
      ],
      partner: 'getYourGuide',
      imageKey: 'riad',
      imageAlt: 'Patio tranquilo de un riad tradicional en Marrakech',
    },
    {
      id: 'cooking-class',
      title: 'Visita al mercado y taller de cocina marroquí',
      durationNote: 'Medio día (unas 4 horas) · Mañana o tarde',
      summary:
        'Compra limones encurtidos, especias y verduras frescas en el mercado local y aprende a preparar un tajine paso a paso en una cocina tradicional.',
      beforeYouBook: [
        'Prioriza talleres en grupos reducidos donde cocinas en tu propio fogón y no solo como espectador.',
        'Avisa al reservar si necesitas opción vegetariana o sin gluten.',
      ],
      partner: 'viator',
      imageKey: 'souk',
      imageAlt: 'Puestos artesanales y cerámica tradicional en el zoco marroquí',
    },
    {
      id: 'souk-walk',
      title: 'Paseo guiado por la medina y los zocos artesanos',
      durationNote: '3 horas · Recomendado la primera mañana',
      summary:
        'Recorre los gremios históricos de herreros, tintoreros y especias con un guía oficial para orientarte desde el primer día sin agobios.',
      beforeYouBook: [
        'Elige visitas que especifiquen claramente que no incluyen paradas comerciales obligatorias.',
        'Lleva calzado cerrado cómodo para calles empedradas.',
      ],
      partner: 'getYourGuide',
      imageKey: 'souk',
      imageAlt: 'Luz de tarde sobre faroles y callejuela tranquila del zoco',
    },
    {
      id: 'food-tour',
      title: 'Ruta gastronómica nocturna por puestos locales',
      durationNote: '3 a 3,5 horas · Al caer la tarde',
      summary:
        'Prueba sopa harira, msemen recién hechos, aceitunas especiadas y té a la menta en puestos de barrio que cuesta identificar en una primera visita.',
      beforeYouBook: [
        'Confirma en la ficha que todas las degustaciones y bebidas van incluidas.',
        'Ve con hambre ligera: suelen hacerse cinco o más paradas entre salado y dulce.',
      ],
      partner: 'viator',
      imageKey: 'essaouira',
      imageAlt: 'Ambiente costero y gastronomía tradicional marroquí',
    },
  ],
  pt: [
    {
      id: 'hammam',
      title: 'Hammam tradicional marroquino',
      durationNote: '1,5 a 2 horas · Marraquexe ou Fez',
      summary:
        'Banho de vapor com sabão negro de eucalipto (savon beldi), esfoliação com luva kessa e máscara de argila ghassoul — ideal após um dia a caminhar pelos souks.',
      beforeYouBook: [
        'Verifique se a sessão decorre num spa privado ou num banho público de bairro, conforme a sua preferência.',
        'Confirme se a massagem e o transporte a partir do riad estão incluídos.',
      ],
      partner: 'getYourGuide',
      imageKey: 'riad',
      imageAlt: 'Pátio tranquilo de um riad marroquino antes de uma sessão de hammam',
    },
    {
      id: 'cooking-class',
      title: 'Visita ao mercado e aula de cozinha marroquina',
      durationNote: 'Meio dia (cerca de 4 horas) · Manhã ou tarde',
      summary:
        'Passe pelo mercado local para escolher especiarias, azeitonas e limões em conserva antes de preparar um tagine tradicional numa cozinha de pátio.',
      beforeYouBook: [
        'Procure grupos pequenos onde cada participante cozinha na sua própria bancada.',
        'Indique eventuais restrições alimentares no momento da reserva.',
      ],
      partner: 'viator',
      imageKey: 'souk',
      imageAlt: 'Rua artesanal de uma medina marroquina com cerâmica tradicional',
    },
    {
      id: 'souk-walk',
      title: 'Passeio guiado pela medina e souks de artesãos',
      durationNote: '3 horas · Ideal na primeira manhã',
      summary:
        'Um guia credenciado ajuda-o a perceber a organização dos bairros antigos de curtidores, ferreiros e especiarias sem se perder logo no primeiro dia.',
      beforeYouBook: [
        'Prefira percursos que garantam ausência de paragens comerciais obrigatórias.',
        'Use calçado fechado e confortável para calçada irregular.',
      ],
      partner: 'getYourGuide',
      imageKey: 'souk',
      imageAlt: 'Raios de sol numa viela do souk com lanternas de latão',
    },
    {
      id: 'food-tour',
      title: 'Roteiro gastronómico noturno pela medina',
      durationNote: '3 a 3,5 horas · Fim de tarde',
      summary:
        'Prove sopa harira, pão msemen acabado de fazer, tâmaras e chá de menta em bancas locais que raramente descobriria sozinho numa escapadinha curta.',
      beforeYouBook: [
        'Confirme se todas as provas e bebidas estão incluídas na descrição da atividade.',
        'Vá com apetite: o percurso costuma incluir cinco ou mais paragens.',
      ],
      partner: 'viator',
      imageKey: 'essaouira',
      imageAlt: 'Ambiente atlântico e tradição gastronómica em Marrocos',
    },
  ],
};

export const EXCURSIONS_DATA: Record<Lang, ExcursionItem[]> = {
  en: [
    {
      id: 'sahara-camps',
      title: 'Sahara Camel Treks & Desert Camps',
      departureNote: 'Overnight (1 night in Agafay/Zagora or 2–3 nights to Merzouga)',
      summary:
        'Watch sunset and sunrise over desert horizons, ride camels or travel by 4x4 to camp, and dine under clear desert skies.',
      highlights: [
        'Merzouga (Erg Chebbi) delivers classic tall golden dunes; reserve 3 to 4 days from Marrakech.',
        'Zagora or Agafay stone desert works when you only have 1 overnight window.',
      ],
      practicalNote:
        'Bring a warm fleece or light jacket for night temperatures, sunglasses, and a small daypack while main luggage stays in the vehicle.',
      partner: 'getYourGuide',
      imageKey: 'sahara',
      imageAlt: 'Golden Erg Chebbi Sahara desert dunes with camel caravan at sunrise',
    },
    {
      id: 'atlas-mountains',
      title: 'High Atlas Mountains & Berber Valleys',
      departureNote: 'Full day trip from Marrakech (around 8–9 hours)',
      summary:
        'Climb out of Marrakech’s red plains into walnut groves, terraced valleys around Imlil or Ourika, and mountain passes beneath Toubkal.',
      highlights: [
        'Short guided valley walks between hillside villages.',
        'Lunch overlooking the terraced valleys before returning to Marrakech by late afternoon.',
      ],
      practicalNote:
        'Even when Marrakech is hot, High Atlas valleys can feel cool and breezy—pack comfortable walking shoes and a light layer.',
      partner: 'viator',
      imageKey: 'atlas',
      imageAlt: 'High Atlas mountain switchbacks and terracotta hillside villages',
    },
    {
      id: 'ouzoud-waterfalls',
      title: 'Ouzoud Waterfalls Day Excursion',
      departureNote: 'Full day trip from Marrakech (around 2.5–3 hours each way)',
      summary:
        'Walk down shaded olive-grove paths to Morocco’s tallest tiered waterfalls, often spotting wild Barbary macaques along the canyon cliffs.',
      highlights: [
        'Scenic path to the lower basin and optional small wooden boat crossing.',
        'Riverside lunch terraces facing the spray of the falls.',
      ],
      practicalNote:
        'Steps down to the base are steep in places; wear trainers with good grip rather than flip-flops.',
      partner: 'getYourGuide',
      imageKey: 'hero',
      imageAlt: 'Atlas mountain horizon seen beyond Marrakech rooftops',
    },
    {
      id: 'essaouira-daytrip',
      title: 'Essaouira Atlantic Coast Day Trip',
      departureNote: 'Full day from Marrakech (around 2.5–3 hours each way)',
      summary:
        'Trade Marrakech’s bustle for Atlantic sea air, 18th-century stone ramparts, wooden boat builders in the harbor, and grilled catch by the port.',
      highlights: [
        'Walk along the Skala de la Ville sea bastions and blue-and-white medina streets.',
        'Visit the working fishing harbor and argan cooperatives along the route.',
      ],
      practicalNote:
        'If your schedule allows 2 nights, consider sleeping in Essaouira itself; otherwise a guided day trip lets you see the coast without driving.',
      partner: 'viator',
      imageKey: 'essaouira',
      imageAlt: 'Blue fishing boats inside Essaouira harbor beside stone ramparts',
    },
  ],
  es: [
    {
      id: 'sahara-camps',
      title: 'Desierto del Sáhara: dromedarios y campamentos',
      departureNote: 'Con noche (1 noche en Agafay/Zagora o 3–4 días hasta Merzouga)',
      summary:
        'Disfruta del atardecer y amanecer en el desierto, llega al campamento en dromedario o 4x4 y cena bajo un cielo limpio de estrellas.',
      highlights: [
        'Merzouga (Erg Chebbi) ofrece las grandes dunas doradas clásicas: requiere al menos 3 o 4 días desde Marrakech.',
        'Zagora o el desierto rocoso de Agafay son opciones prácticas si solo puedes dedicar una noche.',
      ],
      practicalNote:
        'Lleva una prenda de abrigo para la noche, gafas de sol y mochila pequeña de mano (la maleta grande suele quedarse en el vehículo).',
      partner: 'getYourGuide',
      imageKey: 'sahara',
      imageAlt: 'Dunas doradas de Erg Chebbi en el Sáhara al amanecer',
    },
    {
      id: 'atlas-mountains',
      title: 'Alto Atlas y valles bereberes',
      departureNote: 'Excursión de día completo desde Marrakech (8–9 horas)',
      summary:
        'Deja atrás la llanura roja de Marrakech para recorrer valles de nogales, terrazas de cultivo en Imlil o Ourika y aldeas al pie del Toubkal.',
      highlights: [
        'Caminata suave guiada por senderos entre pueblos de montaña.',
        'Almuerzo con vistas al valle antes de regresar a Marrakech a última hora de la tarde.',
      ],
      practicalNote:
        'Aunque haga calor en Marrakech, en montaña siempre refresca más: lleva calzado cómodo y chaqueta ligera.',
      partner: 'viator',
      imageKey: 'atlas',
      imageAlt: 'Carretera de curvas por el Alto Atlas y pueblos de adobe',
    },
    {
      id: 'ouzoud-waterfalls',
      title: 'Excursión a las cascadas de Ouzoud',
      departureNote: 'Día completo desde Marrakech (2,5–3 horas por trayecto)',
      summary:
        'Desciende por senderos entre olivares hasta los saltos de agua más altos de Marruecos, donde suelen verse macacos de Berbería en libertad.',
      highlights: [
        'Sendero panorámico hasta la poza inferior y cruce opcional en barca de madera.',
        'Terrazas junto al río frente a la caída de agua.',
      ],
      practicalNote:
        'Hay tramos de escalones empinados y húmedos; usa zapatillas con buena suela en lugar de chanclas.',
      partner: 'getYourGuide',
      imageKey: 'hero',
      imageAlt: 'Cordillera del Atlas al fondo sobre los tejados de Marrakech',
    },
    {
      id: 'essaouira-daytrip',
      title: 'Excursión de un día a Essaouira',
      departureNote: 'Día completo desde Marrakech (2,5–3 horas por trayecto)',
      summary:
        'Cambia el ritmo intenso de Marrakech por la brisa del Atlántico, las murallas del siglo XVIII, las barcas azules del puerto y pescado recién asado.',
      highlights: [
        'Paseo por la Skala de la Ville y las calles encaladas de la medina costera.',
        'Visita al puerto pesquero y paradas opcionales en cooperativas de argán en ruta.',
      ],
      practicalNote:
        'Si te sobran dos noches, merece la pena dormir allí; si no, la excursión organizada te permite conocer la costa sin preocuparte de conducir.',
      partner: 'viator',
      imageKey: 'essaouira',
      imageAlt: 'Barcos pesqueros azules en el puerto de Essaouira junto a la muralla',
    },
  ],
  pt: [
    {
      id: 'sahara-camps',
      title: 'Saara: passeios de dromedário e acampamentos',
      departureNote: 'Com dormida (1 noite em Agafay/Zagora ou 3–4 dias até Merzouga)',
      summary:
        'Assista ao pôr e ao nascer do sol no deserto, chegue ao acampamento de dromedário ou 4x4 e jante sob um céu estrelado.',
      highlights: [
        'Merzouga (Erg Chebbi) tem as grandes dunas douradas clássicas; exige 3 a 4 dias a partir de Marraquexe.',
        'Zagora ou o deserto rochoso de Agafay funcionam bem quando dispõe apenas de uma noite.',
      ],
      practicalNote:
        'Leve agasalho para a noite, óculos de sol e uma mochila pequena (a mala principal costuma ficar guardada no veículo).',
      partner: 'getYourGuide',
      imageKey: 'sahara',
      imageAlt: 'Dunas douradas de Erg Chebbi no Saara ao amanhecer',
    },
    {
      id: 'atlas-mountains',
      title: 'Alto Atlas e vales berberes',
      departureNote: 'Excursão de dia inteiro a partir de Marraquexe (8–9 horas)',
      summary:
        'Troque a planície vermelha de Marraquexe por nogueirais, vales em socalcos junto a Imlil ou Ourika e aldeias de montanha aos pés do Toubkal.',
      highlights: [
        'Caminhada ligeira com guia local entre aldeias tradicionais.',
        'Almoço com vista sobre o vale antes do regresso a Marraquexe ao final da tarde.',
      ],
      practicalNote:
        'Mesmo quando está calor em Marraquexe, na montanha o ar é mais fresco: leve calçado confortável e casaco leve.',
      partner: 'viator',
      imageKey: 'atlas',
      imageAlt: 'Estrada sinuosa pelo Alto Atlas com aldeias em terracota',
    },
    {
      id: 'ouzoud-waterfalls',
      title: 'Excursão às Cascatas de Ouzoud',
      departureNote: 'Dia inteiro desde Marraquexe (2,5–3 horas para cada lado)',
      summary:
        'Desça por trilhos sombreados de oliveiras até às maiores quedas de água de Marrocos, onde é frequente observar macacos-de-gibraltar.',
      highlights: [
        'Percurso panorâmico até à base e travessia opcional em pequeno barco de madeira.',
        'Esplanadas junto ao rio com vista direta para as cascatas.',
      ],
      practicalNote:
        'Há degraus íngremes e húmidos junto à água; use sapatilhas com boa aderência.',
      partner: 'getYourGuide',
      imageKey: 'hero',
      imageAlt: 'Cordilheira do Atlas ao fundo por trás dos terraços de Marraquexe',
    },
    {
      id: 'essaouira-daytrip',
      title: 'Passeio de um dia a Essaouira',
      departureNote: 'Dia inteiro desde Marraquexe (2,5–3 horas por trajeto)',
      summary:
        'Troque o movimento de Marraquexe pela brisa atlântica, muralhas do século XVIII, barcos azuis no porto e peixe grelhado junto ao cais.',
      highlights: [
        'Caminhada pelas muralhas da Skala e pelas ruas brancas e azuis da medina.',
        'Visita ao porto de pesca e paragem opcional em cooperativas de argão pelo caminho.',
      ],
      practicalNote:
        'Se tiver duas noites livres, vale a pena pernoitar lá; caso contrário, a excursão organizada permite conhecer a costa sem conduzir.',
      partner: 'viator',
      imageKey: 'essaouira',
      imageAlt: 'Barcos azuis de pesca no porto de Essaouira junto às muralhas',
    },
  ],
};

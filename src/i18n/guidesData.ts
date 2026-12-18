import { GuideArticle, Lang } from './types';

export const GUIDES_DATA: Record<Lang, GuideArticle[]> = {
  en: [
    {
      slug: 'best-riads-marrakech-2-nights',
      category: 'marrakech',
      categoryLabel: 'Marrakech',
      title: 'Best riads in Marrakech for a 2-night stay',
      seoTitle: 'Best Riads in Marrakech for a 2-Night Stay | Majestic Morocco',
      seoDescription:
        'How to choose the right Marrakech riad for a short 2-night weekend: location near gates, courtyard quietness, and transfer logistics.',
      seoKeywords: 'riads in Marrakech, weekend in Marrakech, short trip to Morocco',
      excerpt:
        'Why location near a drivable gate, breakfast flexibility, and courtyard noise matter far more than plunge pools on a two-night weekend.',
      publishedPlaceholder: '[PUBLISH_DATE]',
      readTime: '4 min read',
      imageKey: 'riad',
      imageAlt: 'Traditional Marrakech riad courtyard with fountain and citrus trees',
      sections: [
        {
          heading: 'Prioritize gate access over deep medina alleys',
          paragraphs: [
            'On a two-night getaway, losing forty minutes dragging rolling bags through narrow alleys eats into your first evening. Look for riads within a 3 to 5 minute walk of a vehicle drop-off point such as Bab Laksour, Bab Doukkala, or Bab Agnaou.',
            'Always message the property ahead of arrival to ask for the exact landmark name to give your driver or book their direct pickup.',
          ],
        },
        {
          heading: 'Match the neighborhood to your rhythm',
          paragraphs: [
            'Different corners of Marrakech medina feel noticeably distinct once evening settles in:',
          ],
          bullets: [
            'Mouassine & Kennaria: Central, vibrant, ideal if you plan to walk out for dinner and back late.',
            'Kasbah & Mellah: Calmer evenings, wide alleys, easy morning pickups for Atlas or desert excursions.',
            'Riad Laarouss & Dar El Bacha: Polished boutique stays with good proximity to souks and Ben Youssef.',
          ],
        },
        {
          heading: 'Small details worth checking before confirming',
          paragraphs: [
            'Ask whether breakfast can be served slightly earlier if you have an 8:00 AM excursion departure, and check whether rooms have proper air conditioning or heating depending on the season.',
          ],
        },
      ],
      relatedAction: {
        label: 'Check Marrakech riad availability',
        partner: 'bookingCom',
      },
    },
    {
      slug: 'how-to-rent-a-car-morocco',
      category: 'practical',
      categoryLabel: 'Practical tips',
      title: 'How to rent a car in Morocco',
      seoTitle: 'How to Rent a Car in Morocco — Practical Checklist | Majestic Morocco',
      seoDescription:
        'Clear checklist for Spanish and Portuguese travelers renting a car in Morocco: credit card deposits, tolls, insurance, and driving rules.',
      seoKeywords: 'rent a car Morocco, driving in Morocco, short trip to Morocco',
      excerpt:
        'A straightforward guide to deposits, credit cards, autoroute tolls, and when it actually makes sense to skip the car altogether.',
      publishedPlaceholder: '[PUBLISH_DATE]',
      readTime: '5 min read',
      imageKey: 'atlas',
      imageAlt: 'Winding paved highway climbing through Morocco’s High Atlas Mountains',
      sections: [
        {
          heading: 'Decide if you really need a car',
          paragraphs: [
            'If your entire 2 or 3 days stay inside Marrakech or Fes, a rental car is a burden rather than a help—medinas are pedestrian-only and parking sits outside the walls.',
            'Renting a car makes immediate sense when heading straight from the airport to Essaouira, the Atlas foothills, or linking Tangier, Asilah, and Chefchaouen.',
          ],
        },
        {
          heading: 'The credit card deposit rule',
          paragraphs: [
            'Most local and international desks at Moroccan airports require a physical credit card embossed or issued in the main driver’s name to block the security deposit.',
          ],
          bullets: [
            'Verify the exact deposit figure before booking.',
            'Inspect scratches, lights, and spare tire with a quick video walkaround at pickup.',
            'Keep small Moroccan dirham notes ready for motorway tolls.',
          ],
        },
        {
          heading: 'Driving calmly between cities',
          paragraphs: [
            'Stick strictly to posted speed limits—police speed checks sit right after highway exits and town welcome signs—and plan mountain drives strictly in daylight.',
          ],
        },
      ],
      relatedAction: {
        label: 'Compare car rental prices',
        partner: 'discoverCars',
      },
    },
    {
      slug: 'marrakech-to-sahara-what-to-expect',
      category: 'sahara',
      categoryLabel: 'Sahara',
      title: 'Marrakech to the Sahara: what to expect',
      seoTitle: 'Marrakech to the Sahara: What to Expect | Majestic Morocco',
      seoDescription:
        'Honest guide to travel times, Agafay vs Zagora vs Merzouga, packing layers, and camp facilities on a short Sahara trip.',
      seoKeywords: 'Marrakech to Sahara tour, Sahara desert camp, short trip to Morocco',
      excerpt:
        'Real driving hours, the difference between Merzouga, Zagora, and Agafay, and what to pack so desert nights feel memorable rather than cold.',
      publishedPlaceholder: '[PUBLISH_DATE]',
      readTime: '5 min read',
      imageKey: 'sahara',
      imageAlt: 'Sunrise light across golden Erg Chebbi sand dunes in Morocco',
      sections: [
        {
          heading: 'Understanding the three desert options',
          paragraphs: [
            'Not every "desert camp near Marrakech" has tall golden sand dunes. Knowing the difference prevents disappointment on a short trip:',
          ],
          bullets: [
            'Agafay (under 1 hour from Marrakech): Rocky stone hills with Atlas views—ideal for a 1-night weekend escape.',
            'Zagora (around 6–7 hours each way): Palm oases and smaller dunes—doable in 2 days / 1 night if you do not mind long road hours.',
            'Merzouga / Erg Chebbi (around 9–10 hours each way): Iconic towering golden sand dunes—best reserved for 3 to 4 day itineraries.',
          ],
        },
        {
          heading: 'What camp nights are really like',
          paragraphs: [
            'Even standard desert camps usually provide proper beds, blankets, and hot dinner, while higher-tier camps add en-suite showers. Desert air cools rapidly after sunset from autumn through spring, so bring a warm sweater, socks, and windbreaker.',
          ],
        },
      ],
      relatedAction: {
        label: 'See Sahara excursion availability',
        partner: 'getYourGuide',
      },
    },
  ],
  es: [
    {
      slug: 'best-riads-marrakech-2-nights',
      category: 'marrakech',
      categoryLabel: 'Marrakech',
      title: 'Mejores zonas y riads en Marrakech para 2 noches',
      seoTitle: 'Riads en Marrakech para 2 noches — Guía de zonas | Majestic Morocco',
      seoDescription:
        'Cómo acertar con tu riad en Marrakech en una escapada de 2 noches: puertas accesibles, silencio interior y traslados sin complicaciones.',
      seoKeywords: 'riads en Marrakech, fin de semana en Marrakech, viaje corto a Marruecos',
      excerpt:
        'Por qué la cercanía a una puerta accesible en coche, la tranquilidad del patio y la flexibilidad del desayuno importan más que una piscina en un viaje de 2 noches.',
      publishedPlaceholder: '[PUBLISH_DATE]',
      readTime: '4 min de lectura',
      imageKey: 'riad',
      imageAlt: 'Patio interior de un riad tradicional en Marrakech con fuente y naranjos',
      sections: [
        {
          heading: 'Prioriza estar cerca de una puerta con acceso en coche',
          paragraphs: [
            'En una escapada de dos noches, perder cuarenta minutos arrastrando maletas por callejones estrechos te quita energía el primer día. Busca riads a menos de 3 o 5 minutos a pie de puntos accesibles como Bab Laksour, Bab Doukkala o Bab Agnaou.',
            'Escribe al riad antes de viajar para acordar el punto exacto donde te dejará el taxi o contratar su traslado directo.',
          ],
        },
        {
          heading: 'Elige barrio según tu ritmo',
          paragraphs: [
            'Cada zona de la medina ofrece una experiencia distinta al caer la tarde:',
          ],
          bullets: [
            'Mouassine y Kennaria: Muy céntrico y práctico si quieres salir a cenar andando sin alejarte.',
            'Kasbah y Mellah: Calles más serenas y cómodas para recogidas tempranas de excursiones.',
            'Riad Laarouss y Dar El Bacha: Buenas opciones cuidadas cerca de los zocos y Ben Youssef.',
          ],
        },
        {
          heading: 'Detalles prácticos antes de reservar',
          paragraphs: [
            'Comprueba si sirven desayuno temprano en caso de salir de excursión a las 8:00 y confirma que la habitación disponga de aire acondicionado o calefacción según la época.',
          ],
        },
      ],
      relatedAction: {
        label: 'Ver disponibilidad de riads en Marrakech',
        partner: 'bookingCom',
      },
    },
    {
      slug: 'how-to-rent-a-car-morocco',
      category: 'practical',
      categoryLabel: 'Consejos prácticos',
      title: 'Cómo alquilar coche en Marruecos',
      seoTitle: 'Cómo alquilar coche en Marruecos — Guía práctica | Majestic Morocco',
      seoDescription:
        'Lista clara para viajeros desde España y Portugal: tarjeta de crédito, fianza, peajes, seguros y cuándo conviene prescindir del coche.',
      seoKeywords: 'alquilar coche Marruecos, conducir en Marruecos, viaje corto a Marruecos',
      excerpt:
        'Lo que debes revisar sobre fianzas, tarjetas de crédito, peajes de autopista y en qué casos es mejor moverse sin coche.',
      publishedPlaceholder: '[PUBLISH_DATE]',
      readTime: '5 min de lectura',
      imageKey: 'atlas',
      imageAlt: 'Carretera asfaltada serpenteando por el Alto Atlas de Marruecos',
      sections: [
        {
          heading: 'Valora primero si realmente lo necesitas',
          paragraphs: [
            'Si tus 2 o 3 días transcurren íntegramente en Marrakech o Fez, el coche estorba más que ayuda porque las medinas son peatonales.',
            'En cambio, resulta muy práctico para ir desde el aeropuerto hacia Essaouira, recorrer el Atlas o enlazar Tánger y Chefchaouen.',
          ],
        },
        {
          heading: 'La norma de la tarjeta de crédito',
          paragraphs: [
            'Las oficinas en aeropuertos marroquíes suelen exigir una tarjeta de crédito física a nombre del conductor principal para bloquear la fianza.',
          ],
          bullets: [
            'Comprueba el importe exacto de la franquicia antes de reservar.',
            'Graba un vídeo rápido del exterior y neumáticos al recoger el coche.',
            'Lleva efectivo en dírhams para los peajes de autopista.',
          ],
        },
        {
          heading: 'Conducción tranquila entre ciudades',
          paragraphs: [
            'Respeta los límites de velocidad en entradas urbanas y salidas de autopista, donde hay controles frecuentes, y evita conducir puertos de montaña de noche.',
          ],
        },
      ],
      relatedAction: {
        label: 'Comparar precios de coches',
        partner: 'discoverCars',
      },
    },
    {
      slug: 'marrakech-to-sahara-what-to-expect',
      category: 'sahara',
      categoryLabel: 'Sáhara',
      title: 'De Marrakech al Sáhara: qué esperar realmente',
      seoTitle: 'De Marrakech al Sáhara: qué esperar | Majestic Morocco',
      seoDescription:
        'Tiempos reales de viaje, diferencias entre Agafay, Zagora y Merzouga y qué meter en la mochila para dormir en el desierto.',
      seoKeywords: 'excursión al desierto desde Marrakech, campamento Sáhara, viaje corto a Marruecos',
      excerpt:
        'Horas reales de carretera, diferencias entre Merzouga, Zagora y Agafay y ropa recomendada para disfrutar la noche en el campamento.',
      publishedPlaceholder: '[PUBLISH_DATE]',
      readTime: '5 min de lectura',
      imageKey: 'sahara',
      imageAlt: 'Luz del amanecer sobre las dunas de Erg Chebbi en el Sáhara',
      sections: [
        {
          heading: 'Tres tipos de desierto distintos',
          paragraphs: [
            'No todos los campamentos cercanos a Marrakech tienen grandes dunas de arena. Distinguirlos evita sorpresas:',
          ],
          bullets: [
            'Agafay (a menos de 1 hora de Marrakech): Desierto pedregoso con vistas al Atlas, ideal para una sola noche.',
            'Zagora (6–7 horas por trayecto): Palmerales y dunas bajas, viable en una escapada de 2 días.',
            'Merzouga / Erg Chebbi (9–10 horas por trayecto): Las grandes dunas doradas clásicas; recomendable solo en rutas de 3 o 4 días.',
          ],
        },
        {
          heading: 'Cómo es pasar la noche en un campamento',
          paragraphs: [
            'Incluso los campamentos estándar cuentan con camas y mantas gruesas. De otoño a primavera las noches en el desierto son frías, así que incluye jersey de abrigo, calcetines y cortavientos.',
          ],
        },
      ],
      relatedAction: {
        label: 'Ver excursiones al Sáhara',
        partner: 'getYourGuide',
      },
    },
  ],
  pt: [
    {
      slug: 'best-riads-marrakech-2-nights',
      category: 'marrakech',
      categoryLabel: 'Marraquexe',
      title: 'Como escolher um riad em Marraquexe para 2 noites',
      seoTitle: 'Riads em Marraquexe para 2 noites — Guia de zonas | Majestic Morocco',
      seoDescription:
        'Como escolher o riad certo para um fim de semana de 2 noites em Marraquexe: acesso fácil às portas da medina, silêncio e transfers.',
      seoKeywords: 'riads em Marraquexe, fim de semana em Marraquexe, viagem curta a Marrocos',
      excerpt:
        'Porque a proximidade a uma porta acessível de carro, o silêncio do pátio interior e os horários de pequeno-almoço pesam mais numa estadia de duas noites.',
      publishedPlaceholder: '[PUBLISH_DATE]',
      readTime: '4 min de leitura',
      imageKey: 'riad',
      imageAlt: 'Pátio tradicional de um riad em Marraquexe com fonte e laranjeiras',
      sections: [
        {
          heading: 'Dê prioridade ao acesso perto das portas da medina',
          paragraphs: [
            'Numa estadia de duas noites, perder quarenta minutos a arrastar malas por becos estreitos cansa logo à chegada. Procure riads a 3 ou 5 minutos a pé de acessos automóveis como Bab Laksour, Bab Doukkala ou Bab Agnaou.',
            'Envie mensagem ao alojamento antes de viajar para confirmar o ponto exato de paragem do táxi ou agendar o transfer.',
          ],
        },
        {
          heading: 'Escolha o bairro adequado ao seu ritmo',
          paragraphs: [
            'Cada zona da medina tem uma atmosfera distinta ao final do dia:',
          ],
          bullets: [
            'Mouassine e Kennaria: Central e prática para sair a pé para jantar.',
            'Kasbah e Mellah: Ruas mais tranquilas e recolha matinal mais rápida para excursões.',
            'Riad Laarouss e Dar El Bacha: Boas opções cuidadas junto aos souks e a Ben Youssef.',
          ],
        },
        {
          heading: 'Pormenores a confirmar antes da reserva',
          paragraphs: [
            'Confirme se preparam pequeno-almoço mais cedo caso tenha excursão às 8h00 e verifique se existe ar condicionado ou aquecimento conforme a estação.',
          ],
        },
      ],
      relatedAction: {
        label: 'Verificar riads em Marraquexe',
        partner: 'bookingCom',
      },
    },
    {
      slug: 'how-to-rent-a-car-morocco',
      category: 'practical',
      categoryLabel: 'Dicas práticas',
      title: 'Como alugar carro em Marrocos',
      seoTitle: 'Como alugar carro em Marrocos — Guia prático | Majestic Morocco',
      seoDescription:
        'Checklist essencial para viajantes de Portugal e Espanha: caução no cartão de crédito, portagens, seguros e quando não precisa de carro.',
      seoKeywords: 'alugar carro em Marrocos, conduzir em Marrocos, viagem curta a Marrocos',
      excerpt:
        'O que verificar sobre cauções, cartões de crédito, portagens em autoestrada e quando compensa dispensar o automóvel.',
      publishedPlaceholder: '[PUBLISH_DATE]',
      readTime: '5 min de leitura',
      imageKey: 'atlas',
      imageAlt: 'Estrada asfaltada em curvas pelo Alto Atlas marroquino',
      sections: [
        {
          heading: 'Avalie se precisa mesmo de carro',
          paragraphs: [
            'Se passar os 2 ou 3 dias apenas dentro de Marraquexe ou Fez, o carro mais atrapalha do que ajuda porque as medinas são pedonais.',
            'Por outro lado, compensa bastante para seguir diretamente do aeroporto para Essaouira, explorar o Atlas ou ligar Tânger e Chefchaouen.',
          ],
        },
        {
          heading: 'A regra do cartão de crédito para caução',
          paragraphs: [
            'Os balcões nos aeroportos marroquinos exigem quase sempre um cartão de crédito físico em nome do condutor principal para bloquear a caução.',
          ],
          bullets: [
            'Confirme o valor exato da franquia antes de reservar.',
            'Faça um vídeo curto ao estado do veículo e pneus no momento do levantamento.',
            'Tenha dirhams em dinheiro trocado para as portagens.',
          ],
        },
        {
          heading: 'Condução calma entre cidades',
          paragraphs: [
            'Cumpra rigorosamente os limites de velocidade junto a saídas de autoestrada e entradas de vilas, onde há radares frequentes, e evite estradas de montanha à noite.',
          ],
        },
      ],
      relatedAction: {
        label: 'Comparar preços de aluguer',
        partner: 'discoverCars',
      },
    },
    {
      slug: 'marrakech-to-sahara-what-to-expect',
      category: 'sahara',
      categoryLabel: 'Saara',
      title: 'De Marraquexe ao Saara: o que esperar',
      seoTitle: 'De Marraquexe ao Saara: o que esperar | Majestic Morocco',
      seoDescription:
        'Tempos reais de viagem, diferenças entre Agafay, Zagora e Merzouga e conselhos práticos para dormir num acampamento no deserto.',
      seoKeywords: 'excursão ao Saara a partir de Marraquexe, acampamento deserto Marrocos, viagem curta a Marrocos',
      excerpt:
        'Duração real das viagens de estrada, a diferença entre Merzouga, Zagora e Agafay e o que levar na mochila para as noites frias do deserto.',
      publishedPlaceholder: '[PUBLISH_DATE]',
      readTime: '5 min de leitura',
      imageKey: 'sahara',
      imageAlt: 'Luz da manhã nas dunas douradas de Erg Chebbi no Saara',
      sections: [
        {
          heading: 'Três experiências de deserto muito diferentes',
          paragraphs: [
            'Nem todos os acampamentos perto de Marraquexe ficam entre grandes dunas de areia. Conhecer a diferença evita desilusões:',
          ],
          bullets: [
            'Agafay (a menos de 1 hora de Marraquexe): Colinas rochosas com vista para o Atlas — ideal para uma única noite de fim de semana.',
            'Zagora (6 a 7 horas por trajeto): Oásis de palmeiras e dunas pequenas — viável em 2 dias caso não se importe de horas na estrada.',
            'Merzouga / Erg Chebbi (9 a 10 horas por trajeto): As grandes dunas douradas icónicas — recomendável apenas em roteiros de 3 a 4 dias.',
          ],
        },
        {
          heading: 'Como é dormir num acampamento',
          paragraphs: [
            'Mesmo os acampamentos base oferecem camas e cobertores quentes. Do outono à primavera a temperatura desce bastante após o pôr do sol, pelo que convém levar camisola quente, meias e corta-vento.',
          ],
        },
      ],
      relatedAction: {
        label: 'Ver excursões ao Saara',
        partner: 'getYourGuide',
      },
    },
  ],
};

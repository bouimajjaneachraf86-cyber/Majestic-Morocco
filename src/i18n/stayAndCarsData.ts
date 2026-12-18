import { CarRentalTopic, Lang, StayDestination } from './types';

export const STAY_DESTINATIONS: Record<Lang, StayDestination[]> = {
  en: [
    {
      id: 'marrakech',
      city: 'Marrakech',
      regionNote: 'Direct flights from Spain & Portugal · Ideal for 2–3 nights',
      summary:
        'Staying inside the historic medina puts souks and cafés on foot, while Hivernage or Gueliz offer wider streets and easy taxi access.',
      bestAreas: [
        {
          name: 'Mouassine & Riad Zitoun (Medina)',
          description:
            'Central, lively alleys within a short walk of Jemaa el-Fna and Ben Youssef Madrasa. Best if you want classic courtyard riads.',
        },
        {
          name: 'Kasbah & Mellah (Southern Medina)',
          description:
            'Slightly calmer streets near Saadian Tombs and Bahia Palace, with easier road access for airport transfers and day-trip pickups.',
        },
        {
          name: 'Hivernage & Gueliz (Ville Nouvelle)',
          description:
            'Modern hotels, elevators, pools, and straightforward parking if you are picking up a rental car.',
        },
      ],
      practicalTips: [
        'For a 2-night stay, ask your riad in advance whether they arrange a fixed-rate airport transfer to the nearest car-accessible gate.',
        'Check whether your room faces the courtyard or street—courtyard rooms are noticeably quieter at night.',
      ],
      imageKey: 'riad',
      imageAlt: 'Traditional Moroccan riad courtyard with zellige fountain and orange trees',
    },
    {
      id: 'fes',
      city: 'Fes',
      regionNote: 'Compact historic heart · Ideal for 2 nights',
      summary:
        'Fes el-Bali is a pedestrian labyrinth. Choosing a riad close to Bab Bou Jeloud or Batha saves long uphill walks with luggage.',
      bestAreas: [
        {
          name: 'Bab Bou Jeloud & Talaa Kebira entrance',
          description:
            'Right by the iconic blue gate, making arrival simple and putting cafés and main walking routes at your doorstep.',
        },
        {
          name: 'Batha & Ziat',
          description:
            'Quiet residential edge of the medina with larger restored mansions and quick taxi access.',
        },
      ],
      practicalTips: [
        'Book accommodation that offers a luggage porter from the taxi drop-off point if you arrive after dark.',
        'Fes gets chilly in winter evenings; check that heating and hot water are included.',
      ],
      imageKey: 'souk',
      imageAlt: 'Sunlit Moroccan medina alleyway with brass lanterns and ceramics',
    },
    {
      id: 'chefchaouen',
      city: 'Chefchaouen',
      regionNote: 'Rif Mountains · Best paired with Tangier or Fes',
      summary:
        'The blue-washed medina is small and walkable, though sloped with stone steps. Staying near the upper gates avoids steep climbs.',
      bestAreas: [
        {
          name: 'Plaza Outa el-Hammam & Old Medina',
          description:
            'Close to restaurants and the kasbah gardens, ideal for morning walks before day-trippers arrive.',
        },
        {
          name: 'Bab El Ain / Southern Edge',
          description:
            'Easier to reach by rental car with flatter streets and guesthouse terraces overlooking the valley.',
        },
      ],
      practicalTips: [
        'Pack light soft luggage rather than heavy hard-shell suitcases for stone stairways.',
        'One or two nights is plenty for Chefchaouen on a short itinerary.',
      ],
      imageKey: 'atlas',
      imageAlt: 'Mountain roads and terraced Moroccan hillside architecture',
    },
    {
      id: 'essaouira',
      city: 'Essaouira',
      regionNote: 'Atlantic Coast · Easy 2-night escape',
      summary:
        'Essaouira is compact, breezy, and relaxed. Both inside the sea-wall medina and along the beachfront promenade work well.',
      bestAreas: [
        {
          name: 'Medina & Ramparts (Skala)',
          description:
            'Artisan workshops, whitewashed alleys, and ocean views from rooftop terraces.',
        },
        {
          name: 'Corniche / Beachfront',
          description:
            'Modern hotels with parking and sea views, a ten-minute walk along the sand from the old harbor.',
        },
      ],
      practicalTips: [
        'Coastal wind can feel cool even on sunny days; check if rooms have good window insulation or heating in winter.',
        'If arriving by rental car from Marrakech, choose a stay near Bab Marrakech or on the Corniche for easy parking.',
      ],
      imageKey: 'essaouira',
      imageAlt: 'Essaouira harbor with blue wooden fishing boats and historic stone ramparts',
    },
    {
      id: 'sahara',
      city: 'Sahara (Agafay, Zagora & Merzouga)',
      regionNote: 'Desert stays · Match camp location to your trip length',
      summary:
        'For 2 to 3 days total, Agafay (stone desert near Marrakech) or Zagora makes sense; Merzouga’s high dunes require at least 3 to 4 days.',
      bestAreas: [
        {
          name: 'Erg Chebbi (Merzouga)',
          description:
            'Tall golden sand dunes reachable on a 4-day round trip from Marrakech or an overland transfer toward Fes.',
        },
        {
          name: 'Agafay Desert (near Marrakech)',
          description:
            'Rocky desert ridges under an hour from Marrakech—a practical overnight option when you only have a weekend.',
        },
      ],
      practicalTips: [
        'Verify whether dinner, breakfast, and camel or 4x4 transfer from the meeting point are included in your camp booking.',
        'Desert nights drop sharply in temperature outside summer, so pack warm layers.',
      ],
      imageKey: 'sahara',
      imageAlt: 'Erg Chebbi Sahara sand dunes at sunrise with camel caravan',
    },
  ],
  es: [
    {
      id: 'marrakech',
      city: 'Marrakech',
      regionNote: 'Vuelos directos desde España y Portugal · Ideal para 2–3 noches',
      summary:
        'Alojarse en la medina te permite recorrer zocos y cafés a pie, mientras que Hivernage o Gueliz ofrecen calles amplias y acceso cómodo en taxi.',
      bestAreas: [
        {
          name: 'Mouassine y Riad Zitoun (Medina)',
          description:
            'Callejuelas céntricas a pocos minutos de Jemaa el-Fna y la Madraza Ben Youssef. Perfecto si buscas la calma de un patio tradicional.',
        },
        {
          name: 'Kasbah y Mellah (Sur de la Medina)',
          description:
            'Ambiente algo más tranquilo cerca de las Tumbas Saadíes y el Palacio Bahía, con mejor acceso para traslados al aeropuerto y excursiones.',
        },
        {
          name: 'Hivernage y Gueliz (Ciudad Nueva)',
          description:
            'Hoteles modernos con ascensor, piscina y aparcamiento práctico si alquilas coche.',
        },
      ],
      practicalTips: [
        'Para una estancia de 2 noches, pide al riad que coordine el traslado desde el aeropuerto hasta la puerta más cercana accesible en coche.',
        'Comprueba si la habitación da al patio interior o a la calle: las interiores suelen ser mucho más silenciosas.',
      ],
      imageKey: 'riad',
      imageAlt: 'Patio interior de un riad tradicional marroquí con fuente de zellige y naranjos',
    },
    {
      id: 'fes',
      city: 'Fez',
      regionNote: 'Centro histórico peatonal · Ideal para 2 noches',
      summary:
        'Fez el-Bali es un laberinto peatonal. Elegir un riad cerca de Bab Bou Jeloud o Batha evita largas cuestas cargando equipaje.',
      bestAreas: [
        {
          name: 'Entorno de Bab Bou Jeloud',
          description:
            'Junto a la puerta azul, con acceso directo a las rutas principales de la medina y restaurantes cercanos.',
        },
        {
          name: 'Batha y Ziat',
          description:
            'Zona residencial más despejada en el borde de la medina, con casonas amplias y fácil parada de taxi.',
        },
      ],
      practicalTips: [
        'Si llegas de noche, solicita con antelación que alguien del riad te recoja en el punto donde deja el taxi.',
        'En invierno refresca bastante dentro de las casas antiguas; confirma que haya calefacción.',
      ],
      imageKey: 'souk',
      imageAlt: 'Callejón soleado de la medina marroquí con faroles de latón y cerámica',
    },
    {
      id: 'chefchaouen',
      city: 'Chefchaouen',
      regionNote: 'Montañas del Rif · Ideal combinando Tánger o Fez',
      summary:
        'La medina azul se recorre entera a pie, aunque tiene pendientes y escaleras empedradas. Alojarse cerca de las puertas exteriores facilita la llegada.',
      bestAreas: [
        {
          name: 'Plaza Outa el-Hammam y Medina',
          description:
            'Muy práctica para pasear a primera hora de la mañana antes de que lleguen los grupos de excursión.',
        },
        {
          name: 'Bab El Ain / Zona baja',
          description:
            'Más cómoda si viajas con coche de alquiler, con calles menos empinadas y terrazas abiertas al valle.',
        },
      ],
      practicalTips: [
        'Lleva mochila o bolsa blanda en lugar de maleta rígida grande para subir escalones con comodidad.',
        'Una o dos noches bastan para disfrutar del pueblo sin prisas.',
      ],
      imageKey: 'atlas',
      imageAlt: 'Carretera de montaña y arquitectura tradicional en las laderas de Marruecos',
    },
    {
      id: 'essaouira',
      city: 'Essaouira',
      regionNote: 'Costa Atlántica · Escapada perfecta de 2 noches',
      summary:
        'Essaouira es compacta, marinera y muy manejable a pie. Tanto la medina amurallada como el paseo marítimo son buenas opciones.',
      bestAreas: [
        {
          name: 'Medina y Murallas (Skala)',
          description:
            'Talleres artesanales, calles blancas y azoteas con vistas al Atlántico.',
        },
        {
          name: 'Corniche / Paseo de la Playa',
          description:
            'Hoteles con aparcamiento frente al mar, a unos diez minutos andando del puerto histórico.',
        },
      ],
      practicalTips: [
        'El viento atlántico refresca incluso en días soleados; agradece contar con buen cerramiento o calefacción fuera del verano.',
        'Si vas en coche desde Marrakech, busca alojamiento próximo a Bab Marrakech o en la Corniche para aparcar sin complicaciones.',
      ],
      imageKey: 'essaouira',
      imageAlt: 'Puerto de Essaouira con barcas azules tradicionales y murallas históricas',
    },
    {
      id: 'sahara',
      city: 'Sáhara (Agafay, Zagora y Merzouga)',
      regionNote: 'Campamentos en el desierto · Elige según tus días disponibles',
      summary:
        'Para viajes de 2 o 3 días encaja mejor Agafay (desierto pedregoso junto a Marrakech) o Zagora; las grandes dunas de Merzouga piden 4 días.',
      bestAreas: [
        {
          name: 'Erg Chebbi (Merzouga)',
          description:
            'Grandes dunas doradas accesibles en una ruta de 4 días ida y vuelta desde Marrakech o enlazando hacia Fez.',
        },
        {
          name: 'Desierto de Agafay (junto a Marrakech)',
          description:
            'Colinas áridas a menos de una hora de Marrakech; alternativa realista si solo dispones de un fin de semana.',
        },
      ],
      practicalTips: [
        'Comprueba siempre si la reserva del campamento incluye cena, desayuno y el traslado en dromedario o 4x4 desde el punto de encuentro.',
        'Por la noche la temperatura cae rápido fuera del verano: lleva ropa de abrigo.',
      ],
      imageKey: 'sahara',
      imageAlt: 'Dunas de Erg Chebbi en el Sáhara al amanecer con caravana de dromedarios',
    },
  ],
  pt: [
    {
      id: 'marrakech',
      city: 'Marraquexe',
      regionNote: 'Voos diretos de Portugal e Espanha · Ideal para 2–3 noites',
      summary:
        'Ficar dentro da medina coloca os souks e cafés à distância de uma caminhada, enquanto Hivernage ou Gueliz oferecem ruas largas e acesso fácil de táxi.',
      bestAreas: [
        {
          name: 'Mouassine e Riad Zitoun (Medina)',
          description:
            'Ruas centrais a poucos minutos a pé da Praça Jemaa el-Fna e da Madraça Ben Youssef. Ideal para viver a calma de um pátio tradicional.',
        },
        {
          name: 'Kasbah e Mellah (Sul da Medina)',
          description:
            'Ambiente mais sereno junto aos Túmulos Saadianos e ao Palácio Bahia, com acesso mais simples para transfers de aeroporto e excursões.',
        },
        {
          name: 'Hivernage e Gueliz (Cidade Nova)',
          description:
            'Hotéis modernos com elevador, piscina e estacionamento fácil caso alugue carro.',
        },
      ],
      practicalTips: [
        'Para uma estadia de 2 noites, peça ao riad que organize o transfer do aeroporto até à porta da medina mais próxima acessível de automóvel.',
        'Verifique se o quarto dá para o pátio interior ou para a rua — os quartos interiores são bem mais silenciosos.',
      ],
      imageKey: 'riad',
      imageAlt: 'Pátio interior de um riad tradicional marroquino com fonte de zellige e laranjeiras',
    },
    {
      id: 'fes',
      city: 'Fez',
      regionNote: 'Centro histórico pedonal · Ideal para 2 noites',
      summary:
        'Fez el-Bali é um labirinto sem circulação automóvel. Escolher um riad perto de Bab Bou Jeloud ou Batha evita longas subidas com malas.',
      bestAreas: [
        {
          name: 'Junto a Bab Bou Jeloud',
          description:
            'Mesmo ao lado da porta azul, facilitando a chegada de táxi e o acesso aos principais percursos pedonais.',
        },
        {
          name: 'Batha e Ziat',
          description:
            'Zona residencial mais calma no limite da medina, com antigas casas espaçosas e paragem fácil de táxi.',
        },
      ],
      practicalTips: [
        'Se chegar depois de anoitecer, combine previamente um carregador ou acompanhante do riad no ponto onde o táxi pára.',
        'Nos meses mais frios as noites são frescas; confirme se há aquecimento no quarto.',
      ],
      imageKey: 'souk',
      imageAlt: 'Rua soalheira numa medina marroquina com lanternas de latão e cerâmica',
    },
    {
      id: 'chefchaouen',
      city: 'Chefchaouen',
      regionNote: 'Montanhas do Rife · Fácil de combinar com Tânger ou Fez',
      summary:
        'A medina azul percorre-se facilmente a pé, mas tem declives e degraus em pedra. Ficar perto das portas exteriores reduz subidas com bagagem.',
      bestAreas: [
        {
          name: 'Praça Outa el-Hammam e Medina',
          description:
            'Ótima localização para passear de manhã cedo antes da chegada das excursões diárias.',
        },
        {
          name: 'Bab El Ain / Limite sul',
          description:
            'Mais prática para quem viaja de carro alugado, com acessos menos inclinados e terraços voltados para o vale.',
        },
      ],
      practicalTips: [
        'Prefira mochila ou saco maleável em vez de mala rígida pesada por causa das escadarias.',
        'Uma ou duas noites chegam perfeitamente para desfrutar da vila com tranquilidade.',
      ],
      imageKey: 'atlas',
      imageAlt: 'Estrada sinuosa de montanha e aldeias de arquitetura tradicional em Marrocos',
    },
    {
      id: 'essaouira',
      city: 'Essaouira',
      regionNote: 'Costa Atlântica · Escapadinha perfeita de 2 noites',
      summary:
        'Essaouira é compacta, arejada e descontraída. Tanto o interior das muralhas como a avenida marginal junto à praia funcionam muito bem.',
      bestAreas: [
        {
          name: 'Medina e Muralhas (Skala)',
          description:
            'Oficinas de artesãos, ruas caiadas e terraços com vista para o Atlântico.',
        },
        {
          name: 'Corniche / Marginal da Praia',
          description:
            'Hotéis modernos com estacionamento e vista de mar, a cerca de dez minutos a pé do porto antigo.',
        },
      ],
      practicalTips: [
        'O vento atlântico pode ser fresco mesmo em dias de sol; confirme se o quarto tem bom isolamento ou aquecimento no inverno.',
        'Se vier de carro de Marraquexe, procure alojamento junto a Bab Marrakech ou na Corniche para estacionar sem dificuldades.',
      ],
      imageKey: 'essaouira',
      imageAlt: 'Porto de Essaouira com barcos azuis tradicionais e muralhas históricas',
    },
    {
      id: 'sahara',
      city: 'Saara (Agafay, Zagora e Merzouga)',
      regionNote: 'Acampamentos no deserto · Escolha consoante a duração da viagem',
      summary:
        'Numa viagem de 2 a 3 dias faz mais sentido ficar em Agafay (deserto rochoso perto de Marraquexe) ou Zagora; as grandes dunas de Merzouga pedem 4 dias.',
      bestAreas: [
        {
          name: 'Erg Chebbi (Merzouga)',
          description:
            'Dunas douradas altas, alcançáveis num roteiro de 4 dias a partir de Marraquexe ou em ligação até Fez.',
        },
        {
          name: 'Deserto de Agafay (perto de Marraquexe)',
          description:
            'Colinas áridas a menos de uma hora de Marraquexe — opção realista quando tem apenas um fim de semana.',
        },
      ],
      practicalTips: [
        'Confirme se a reserva do acampamento inclui jantar, pequeno-almoço e o transfer de dromedário ou 4x4 desde o ponto de encontro.',
        'As noites no deserto arrefecem rapidamente fora do verão; leve camadas quentes.',
      ],
      imageKey: 'sahara',
      imageAlt: 'Dunas de Erg Chebbi no Saara ao nascer do sol com caravana de dromedários',
    },
  ],
};

export const CAR_RENTAL_TOPICS: Record<Lang, CarRentalTopic[]> = {
  en: [
    {
      id: 'pickup',
      title: 'Airport pickup & documents',
      summary:
        'Pick up directly at Marrakech Menara (RAK), Casablanca (CMN), Fes (FEZ), or Tangier (TNG) if heading straight out of the city.',
      points: [
        'Bring your physical driving license (EU/Spanish/Portuguese licenses are accepted for short tourist stays; carry an International Driving Permit if yours is non-Latin script), passport, and a credit card in the main driver’s name.',
        'Do not rent a car for days spent purely inside the medina of Marrakech or Fes—parking is outside the walls and taxis are simpler.',
        'Inspect the car body, glass, tires, and spare wheel in daylight and take timestamped photos before leaving the terminal lot.',
      ],
    },
    {
      id: 'insurance',
      title: 'Insurance & security deposits',
      summary:
        'Rental desks in Morocco routinely place a security hold on a credit card—debit cards are often declined at pickup.',
      points: [
        'Check whether the booking includes basic CDW (Collision Damage Waiver) and theft protection, and note the excess amount.',
        'If you add full excess reimbursement through the comparison partner, remember the local desk will still block the deposit on your credit card during the trip.',
        'Verify whether gravel roads are excluded—standard rental cars are meant for paved highways only.',
      ],
    },
    {
      id: 'tolls',
      title: 'Autoroutes, tolls & speed checks',
      summary:
        'Morocco’s tolled motorways (Autoroutes du Maroc) connecting Tangier, Rabat, Casablanca, Marrakech, and Agadir are modern and well-paved.',
      points: [
        'Carry Moroccan dirhams (MAD) in small notes or coins for highway toll booths, as foreign bank cards do not always read smoothly.',
        'Respect speed limits strictly—fixed cameras and roadside police radar checks are common at town entrances and highway exits.',
        'Keep your rental contract and insurance green card inside the glovebox whenever driving.',
      ],
    },
    {
      id: 'driving-tips',
      title: 'Practical driving & fuel tips',
      summary:
        'Outside motorways, expect scooters, livestock, and slower trucks on two-lane mountain passes like the Tizi n’Tichka.',
      points: [
        'Avoid driving rural mountain roads after dark; visibility drops sharply and pedestrians or carts may not carry lights.',
        'Most fuel stations (Afriquia, Shell, TotalEnergies, Ola) are full-service—tell the attendant whether you need Unleaded (Sans Plomb) or Diesel (Gasoil), and verify the pump starts at zero.',
        'Use guarded public lots near medina gates rather than leaving luggage visible on city streets.',
      ],
    },
  ],
  es: [
    {
      id: 'pickup',
      title: 'Recogida en aeropuerto y documentación',
      summary:
        'Recoge el coche en el aeropuerto de Marrakech (RAK), Casablanca (CMN), Fez (FEZ) o Tánger (TNG) si vas a salir de ruta desde el primer día.',
      points: [
        'Lleva el carné de conducir físico en vigor, pasaporte y una tarjeta de crédito física a nombre del conductor principal (las tarjetas de débito suelen ser rechazadas para la fianza).',
        'No alquiles coche para los días que pases únicamente dentro de la medina de Marrakech o Fez: no se puede circular por dentro y aparcar fuera resulta incómodo.',
        'Revisa la carrocería, lunas, neumáticos y rueda de repuesto antes de salir del recinto y haz fotografías con buena luz.',
      ],
    },
    {
      id: 'insurance',
      title: 'Seguros y bloqueo de fianza',
      summary:
        'Comprueba siempre las condiciones de franquicia antes de confirmar la reserva para evitar discusiones en el mostrador.',
      points: [
        'Revisa si la tarifa incluye CDW (daños por colisión) y cobertura frente a robo, así como el importe exacto de la franquicia.',
        'Si contratas reembolso de franquicia a través del comparador, ten presente que la oficina local seguirá reteniendo la fianza en tu tarjeta de crédito hasta la devolución.',
        'Confirma en el contrato que solo vas a circular por carreteras asfaltadas; las pistas sin asfaltar suelen quedar excluidas.',
      ],
    },
    {
      id: 'tolls',
      title: 'Autopistas, peajes y controles',
      summary:
        'Las autopistas de peaje (Autoroutes du Maroc) entre Tánger, Rabat, Casablanca, Marrakech y Agadir están en muy buen estado.',
      points: [
        'Lleva dírhams (MAD) en efectivo y billetes pequeños para pagar en las cabinas de peaje, ya que no todas aceptan tarjetas extranjeras sin incidencias.',
        'Respeta escrupulosamente los límites de velocidad, especialmente en accesos a poblaciones y rotondas, donde los controles policiales con radar son frecuentes.',
        'Lleva siempre a mano el contrato de alquiler y la documentación del vehículo en la guantera.',
      ],
    },
    {
      id: 'driving-tips',
      title: 'Consejos reales de conducción y combustible',
      summary:
        'En carreteras secundarias y puertos de montaña como el Tizi n’Tichka convivirás con ciclomotores, camiones lentos y ganado.',
      points: [
        'Evita conducir por carreteras rurales o de montaña de noche: la iluminación es escasa y puede haber peatones o carros sin reflectantes.',
        'Las gasolineras (Afriquia, Shell, TotalEnergies, Ola) suelen tener personal de surtidor; indica claramente gasolina sin plomo (Sans Plomb) o diésel (Gasoil) y verifica que el contador empiece en cero.',
        'En ciudades, aparca en parkings vigilados junto a las puertas de la medina y no dejes equipaje a la vista.',
      ],
    },
  ],
  pt: [
    {
      id: 'pickup',
      title: 'Recolha no aeroporto e documentos',
      summary:
        'Levante o automóvel nos aeroportos de Marraquexe (RAK), Casablanca (CMN), Fez (FEZ) ou Tânger (TNG) se pretende sair logo em viagem.',
      points: [
        'Leve carta de condução física válida, passaporte e cartão de crédito físico em nome do condutor principal (cartões de débito são frequentemente recusados para a caução).',
        'Evite alugar carro para os dias passados exclusivamente dentro da medina de Marraquexe ou Fez — o trânsito automóvel é proibido no interior.',
        'Inspecione carroçaria, vidros, pneus e pneu suplente antes de sair do parque e tire fotografias à luz do dia.',
      ],
    },
    {
      id: 'insurance',
      title: 'Seguros e caução no cartão',
      summary:
        'Confirme previamente o valor da franquia e as regras do depósito de segurança para evitar imprevistos ao balcão.',
      points: [
        'Verifique se a tarifa inclui cobertura CDW (danos por colisão) e proteção contra roubo, bem como o montante da franquia.',
        'Mesmo quando adquire reembolso total de franquia junto do comparador, a rent-a-car local continua a bloquear a caução no cartão de crédito durante o aluguer.',
        'Os veículos convencionais destinam-se apenas a estradas asfaltadas; caminhos de terra batida estão normalmente excluídos do seguro.',
      ],
    },
    {
      id: 'tolls',
      title: 'Autoestradas, portagens e radares',
      summary:
        'As autoestradas com portagem (Autoroutes du Maroc) entre Tânger, Rabat, Casablanca, Marraquexe e Agadir têm ótimo piso e sinalização clara.',
      points: [
        'Tenha dirhams marroquinos (MAD) em dinheiro trocado para as cabines de portagem, pois nem sempre os cartões estrangeiros passam à primeira.',
        'Cumpra rigorosamente os limites de velocidade — existem radares fixos e fiscalização policial frequente à entrada das localidades.',
        'Mantenha o contrato de aluguer e os documentos do seguro no porta-luvas durante todo o percurso.',
      ],
    },
    {
      id: 'driving-tips',
      title: 'Condução prática e combustível',
      summary:
        'Fora das autoestradas, conte com motorizadas, camiões lentos e curvas apertadas em travessias de montanha como o passo Tizi n’Tichka.',
      points: [
        'Evite conduzir em estradas rurais ou de montanha depois de escurecer, devido à pouca iluminação e peões na berma.',
        'A maioria dos postos (Afriquia, Shell, TotalEnergies, Ola) tem abastecimento assistido; confirme se pede Gasolina Sem Chumbo (Sans Plomb) ou Gasóleo (Gasoil) e verifique se o contador começa no zero.',
        'Estacione em parques vigiados junto às muralhas e nunca deixe bagagem visível no interior do carro.',
      ],
    },
  ],
};

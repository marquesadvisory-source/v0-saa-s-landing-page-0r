import type { Locale } from "@/lib/i18n/config"

// Hacienda Pinilla editorial translations: every meaningful visitor-facing string is localized.
// Proper names, prices and numerals remain consistent across locales.
const messages: Record<string, readonly [string, string, string]> = {
  "Property description": ["Descripción de la propiedad", "Description du bien", "房产介绍"],
  "Six-bedroom coastal residence with a private pool and fitness space.": ["Residencia costera de seis dormitorios, con piscina privada y espacio para ejercicio.", "Résidence côtière de six chambres avec piscine privée et espace de sport.", "六卧海滨住宅，配有私人泳池和健身空间。"],
  "This three-bedroom townhome in Los Malinches combines Spanish Colonial architecture with details inspired by Guanacaste’s ranch houses. Three full bathrooms and a separate powder room serve the residence.": ["Esta villa adosada de Los Malinches combina arquitectura colonial española con detalles inspirados en las casas de hacienda guanacastecas. Tiene tres dormitorios, tres baños completos y un medio baño.", "Cette villa mitoyenne de Los Malinches associe l’architecture coloniale espagnole à des éléments inspirés des ranchs du Guanacaste. Elle comprend trois chambres, trois salles de bains et des toilettes séparées.", "这栋位于 Los Malinches 的联排别墅融合西班牙殖民风格与瓜纳卡斯特牧场住宅元素，设三间卧室、三间完整浴室和一间客用洗手间。"],
  "The single-level home has four bedroom suites. The primary suite includes a walk-in closet and an outdoor shower. A covered terrace with a barbecue connects the living area to the pool and landscaped grounds.": ["La casa, de un solo nivel, tiene cuatro dormitorios con baño propio. La suite principal incluye vestidor y ducha exterior. La terraza cubierta con parrilla conecta la sala con la piscina y el jardín.", "Cette maison de plain-pied dispose de quatre chambres avec salle de bains privative. La suite principale comprend un dressing et une douche extérieure. Une terrasse couverte avec barbecue relie le séjour à la piscine et au jardin.", "这栋单层住宅设四间带独立浴室的卧室。主卧配步入式衣帽间和户外淋浴。带烧烤区的有顶露台连接起居区、泳池和花园。"],
  "Large sliding glass doors open the living areas onto the garden. The property includes a pool with wheelchair access, a covered barbecue area, a fire pit and an outdoor sports court.": ["Amplias puertas corredizas de vidrio conectan las áreas sociales con el jardín. La propiedad incluye piscina con acceso para silla de ruedas, rancho con parrilla, fogatero y cancha al aire libre.", "De grandes baies vitrées coulissantes relient les espaces de vie au jardin. La propriété comprend une piscine accessible en fauteuil roulant, un espace barbecue couvert, un foyer extérieur et un terrain de sport.", "大面积玻璃滑门将起居区与花园相连。住宅设无障碍泳池、有顶烧烤区、户外火炉和运动场。"],
  "The two-story main house has three bedrooms. A separate two-bedroom guest house gives visitors their own space. Terraces and open-air sitting areas wrap around the pool on a wooded lot of about half an acre.": ["La casa principal tiene dos niveles y tres dormitorios. Una vivienda de huéspedes independiente añade dos dormitorios. Las terrazas y áreas de estar al aire libre rodean la piscina en un terreno arbolado de aproximadamente media acre.", "La maison principale compte deux niveaux et trois chambres. Une maison d’amis indépendante ajoute deux chambres. Les terrasses et espaces de détente extérieurs entourent la piscine sur un terrain arboré d’environ un demi-acre.", "主屋为两层，设三间卧室，独立客屋另设两间。露台和户外休息区环绕泳池，地块约半英亩，林木环绕。"],
  "The home has four bedrooms and separate staff quarters. Tall ceilings define the main living room, while the dining area overlooks the pool and gardens. A two-car garage connects to the laundry area.": ["La casa tiene cuatro dormitorios y un cuarto de servicio aparte. La sala principal tiene techos altos y el comedor mira hacia la piscina y los jardines. El garaje para dos vehículos se conecta con el área de lavandería.", "La maison dispose de quatre chambres et de quartiers de service séparés. Le séjour bénéficie d’une grande hauteur sous plafond, et la salle à manger donne sur la piscine et les jardins. Le garage pour deux voitures jouxte la buanderie.", "住宅设四间卧室及独立服务用房。主客厅采用挑高设计，餐厅俯瞰泳池和花园。双车位车库与洗衣区相邻。"],
  "Tropical gardens and mature trees frame this one-bedroom villa in Palma Real. The villa looks over the lake, and the community’s pool area and the beaches of Mansita and Bonita are within walking distance.": ["Los jardines tropicales y los árboles maduros rodean esta villa de un dormitorio en Palma Real. La villa mira hacia el lago y permite llegar a pie al área de piscina de la comunidad y a las playas Mansita y Bonita.", "Des jardins tropicaux et de grands arbres entourent cette villa d’une chambre à Palma Real. Elle donne sur le lac et permet de rejoindre à pied la piscine de la résidence ainsi que les plages de Mansita et Bonita.", "这栋 Palma Real 一卧别墅坐落在热带花园和成熟树木之间，可欣赏湖景，步行可达社区泳池区及 Mansita 和 Bonita 海滩。"],
  "Seven bedrooms and seven full bathrooms accommodate family and guests. The garden includes a private pool, a small soccer field and a fire pit. An outdoor cooking area with a pizza oven serves a large dining terrace.": ["Siete dormitorios y siete baños completos ofrecen espacio para familiares e invitados. El jardín incluye piscina privada, una cancha pequeña de fútbol y fogatero. El área de cocina exterior, con horno de pizza, complementa la terraza de comedor.", "Sept chambres et sept salles de bains accueillent famille et invités. Le jardin comprend une piscine privée, un petit terrain de football et un foyer extérieur. Une cuisine extérieure avec four à pizza dessert une grande terrasse de repas.", "住宅设七间卧室和七间完整浴室，适合家人与宾客同住。花园配有私人泳池、小型足球场和户外火炉，并设带披萨烤炉的户外厨房及用餐露台。"],
  "Set in Jardines de Palma Real, Villa Oasis has a balcony that wraps around the home and a private terrace overlooking tropical landscaping. The villa offers three bedrooms, three full bathrooms and a powder room. The community pool and the beaches of Mansita and Bonita are a short walk away.": ["Villa Oasis está en Jardines de Palma Real y cuenta con un balcón envolvente y una terraza privada rodeada de vegetación tropical. Tiene tres dormitorios, tres baños completos y un medio baño. La piscina de la comunidad y las playas Mansita y Bonita quedan a poca distancia a pie.", "Située dans Jardines de Palma Real, Villa Oasis dispose d’un balcon périphérique et d’une terrasse privée entourée de végétation tropicale. Elle comprend trois chambres, trois salles de bains et des toilettes séparées. La piscine de la résidence et les plages de Mansita et Bonita sont à quelques minutes à pied.", "Villa Oasis 位于 Jardines de Palma Real，设环绕式阳台及热带绿植环绕的私人露台。住宅有三间卧室、三间完整浴室和一间客用洗手间。步行不远即可到达社区泳池及 Mansita 和 Bonita 海滩。"],
  "A wraparound balcony and a private terrace open the three-bedroom villa to ocean views. The Palma Real common areas include a pool, gym and gazebo, and both Mansita and Bonita beaches are a short walk away.": ["Un balcón envolvente y una terraza privada abren esta villa de tres dormitorios hacia el mar. Las áreas comunes de Palma Real incluyen piscina, gimnasio y quiosco. Las playas Mansita y Bonita quedan a poca distancia a pie.", "Un balcon périphérique et une terrasse privée ouvrent cette villa de trois chambres sur l’océan. Les espaces communs de Palma Real comprennent une piscine, une salle de sport et un kiosque. Les plages de Mansita et Bonita sont proches à pied.", "这栋三卧别墅配有环绕式阳台和私人露台，可欣赏海景。Palma Real 公共区域设泳池、健身房及凉亭，步行可达 Mansita 和 Bonita 海滩。"],
  "The villa sits in Lago de Palma Real, near the beach. Its four-bedroom layout includes four full bathrooms and a powder room. Open living areas connect to the outdoors, with partial ocean views through the tropical setting.": ["La villa está en Lago de Palma Real, cerca de la playa. Tiene cuatro dormitorios, cuatro baños completos y un medio baño. Las áreas sociales se abren al exterior, con vistas parciales al mar entre la vegetación tropical.", "La villa se trouve à Lago de Palma Real, près de la plage. Elle comprend quatre chambres, quatre salles de bains et des toilettes séparées. Les pièces de vie s’ouvrent sur l’extérieur et offrent des vues partielles sur l’océan au milieu de la végétation tropicale.", "别墅位于 Lago de Palma Real，靠近海滩，设四间卧室、四间完整浴室和一间客用洗手间。开放式起居区连通室外，可透过热带植被看到部分海景。"],
  "In Las Golondrinas, the island kitchen and main living rooms open to a covered terrace with an outdoor kitchen and pool. An upstairs lounge with a kitchenette creates a separate space for guests. The beach is nearby.": ["En Las Golondrinas, la cocina con isla y las áreas sociales se abren a una terraza cubierta con cocina exterior y piscina. En la planta alta, una sala con cocineta ofrece un espacio independiente para invitados. La playa está cerca.", "À Las Golondrinas, la cuisine avec îlot et les espaces de vie s’ouvrent sur une terrasse couverte avec cuisine d’été et piscine. À l’étage, un salon avec kitchenette offre un espace indépendant aux invités. La plage est proche.", "这套位于 Las Golondrinas 的住宅设岛台厨房，主要起居区连通带户外厨房和泳池的有顶露台。楼上设带小厨房的休息室，可供宾客独立使用，海滩也在附近。"],
  "This residence in Coralis has a private elevator and sea-facing living areas. A pool on the upper level looks out over the Pacific. The beach is a short walk from the property.": ["Esta residencia en Coralis tiene un ascensor privado y áreas sociales orientadas hacia el mar. La piscina del nivel superior mira hacia el Pacífico. La playa queda a poca distancia a pie.", "Cette résidence de Coralis dispose d’un ascenseur privé et de pièces de vie orientées vers la mer. La piscine à l’étage offre une vue sur le Pacifique. La plage est accessible à pied.", "这套 Coralis 住宅设私人电梯和面向大海的起居区。上层泳池俯瞰太平洋，步行不远即可抵达海滩。"],
  "Living spaces in this Las Golondrinas home were arranged around mature trees. The interiors feature chukum plaster and an Italian kitchen. Each of the four bedrooms has its own bathroom, and the primary suite opens to a private terrace and outdoor shower.": ["Las áreas sociales de esta casa en Las Golondrinas se diseñaron alrededor de árboles maduros. Los interiores tienen acabados de chukum y cocina italiana. Cada uno de los cuatro dormitorios tiene baño propio, y la suite principal cuenta con terraza privada y ducha exterior.", "À Las Golondrinas, les pièces de vie de cette maison s’organisent autour d’arbres matures. Les intérieurs associent enduit chukum et cuisine italienne. Les quatre chambres disposent d’une salle de bains privative, et la suite principale offre une terrasse privée et une douche extérieure.", "这套 Las Golondrinas 住宅的起居区围绕成熟树木布局，室内采用 chukum 饰面并配有意式厨房。四间卧室均带独立浴室，主卧另设私人露台与户外淋浴。"],
  "Completed in 2026 in Los Almendros, Casa Alma combines natural wood finishes with expansive shared living rooms. Large openings connect the interior to the garden and draw the tropical setting into the main living spaces.": ["Terminada en 2026 en Los Almendros, Casa Alma combina acabados en madera natural con áreas sociales amplias. Grandes aberturas conectan el interior con el jardín e integran la vegetación tropical a los espacios principales.", "Achevée en 2026 à Los Almendros, Casa Alma associe des finitions en bois naturel à de vastes pièces de réception. De larges ouvertures relient les espaces de vie au jardin tropical.", "这套位于 Los Almendros 的住宅于 2026 年完工，采用天然木材饰面，并设宽敞的公共起居空间。大面积开口将室内与热带花园相连。"],
  "Sliding glass doors connect the main living area to the terrace and pool. Three bedrooms occupy the upper floor of the main house, while two more are in a separate guest wing. All five have private bathrooms.": ["Puertas corredizas de vidrio conectan las áreas sociales con la terraza y la piscina. Tres dormitorios están en la planta alta de la casa principal y otros dos en un ala independiente para huéspedes. Los cinco tienen baño propio.", "Des baies vitrées coulissantes relient le séjour à la terrasse et à la piscine. Trois chambres occupent l’étage de la maison principale, et deux autres se trouvent dans une aile indépendante. Chacune dispose d’une salle de bains privative.", "玻璃滑门连接主要起居区、露台和泳池。主屋楼上设三间卧室，独立客翼另有两间。五间卧室均带独立浴室。"],
  "Large glass doors open the main living areas to a covered patio with a barbecue. The outdoor area has a 52-foot pool, and the home includes a private fitness space. The primary suite has a walk-in closet and a private terrace.": ["Grandes puertas de vidrio abren las áreas sociales hacia un patio cubierto con parrilla. La zona exterior cuenta con piscina de 52 pies y la casa incluye un espacio privado para ejercicio. La suite principal tiene vestidor y terraza privada.", "De grandes portes vitrées ouvrent les pièces de vie sur un patio couvert avec barbecue. L’extérieur comprend une piscine de 52 pieds et la maison dispose d’un espace de sport privé. La suite principale possède un dressing et une terrasse privée.", "大型玻璃门将主要起居区与带烧烤设施的有顶庭院相连。户外设长 52 英尺的泳池，室内配私人健身区。主卧套房设步入式衣帽间和私人露台。"],
  "Four bedrooms and four full bathrooms are arranged within a modern tropical villa in Lago de Palma Real. The living spaces open to the outdoors, with glimpses of the ocean and the beach within walking distance.": ["Esta villa tropical contemporánea de Lago de Palma Real tiene cuatro dormitorios y cuatro baños completos. Las zonas sociales se abren al exterior, con vistas parciales al océano y acceso a la playa a pie.", "Cette villa tropicale contemporaine de Lago de Palma Real comprend quatre chambres et quatre salles de bains. Les pièces de vie s’ouvrent sur l’extérieur, avec des vues partielles sur l’océan et une plage accessible à pied.", "这栋位于 Lago de Palma Real 的现代热带别墅设四间卧室和四间完整浴室。起居区连通室外，可看到部分海景，步行即可到达海滩。"],
  "The five-bedroom home includes two primary suites. High ceilings and broad glass doors connect the main living rooms to the pool and outdoor seating areas. The lot measures about 0.64 acres.": ["La casa de cinco dormitorios incluye dos suites principales. Los techos altos y las amplias puertas de vidrio conectan las áreas sociales con la piscina y las zonas de estar al aire libre. El terreno mide aproximadamente 0,64 acres.", "La maison de cinq chambres comprend deux suites principales. Les plafonds hauts et les grandes portes vitrées relient les pièces de vie à la piscine et aux espaces extérieurs. Le terrain mesure environ 0,64 acre.", "这套五卧住宅设两间主卧套房。挑高空间和宽大的玻璃门将起居区与泳池和户外休息区相连，地块约 0.64 英亩。"],
  "Two bedrooms are on the main level and four suites are upstairs. The living and dining areas open onto a covered terrace with a barbecue and a 52-foot pool. The private pickleball court is lit for evening play.": ["Dos dormitorios están en el primer nivel y cuatro suites en la planta alta. Las áreas de sala y comedor se abren a una terraza cubierta con parrilla y piscina de 52 pies. La cancha privada de pickleball tiene iluminación para jugar de noche.", "Deux chambres se trouvent au rez-de-chaussée et quatre suites à l’étage. Le séjour et la salle à manger ouvrent sur une terrasse couverte avec barbecue et piscine de 52 pieds. Le terrain privé de pickleball est éclairé pour jouer le soir.", "一层设两间卧室，楼上设四间套房。客厅与餐厅通向带烧烤设施的有顶露台和长 52 英尺的泳池。私人匹克球场配有照明，可在晚间使用。"],
  "Spanish Colonial villa in Los Malinches with three bedrooms.": ["Villa de estilo colonial español en Los Malinches, con tres dormitorios.", "Villa de style colonial espagnol à Los Malinches, avec trois chambres.", "位于 Los Malinches 的西班牙殖民风格别墅，设三间卧室。"],
  "Four-bedroom residence in Reserva de Golf with an open living area that leads to the pool.": ["Residencia de cuatro dormitorios en Reserva de Golf, con área social abierta hacia la piscina.", "Résidence de quatre chambres à Reserva de Golf, avec un espace de vie ouvert sur la piscine.", "位于 Reserva de Golf 的四卧住宅，开放式起居区通向泳池。"],
  "Four-bedroom home in Reserva de Golf with an open floor plan and a large backyard.": ["Casa de cuatro dormitorios en Reserva de Golf, con distribución abierta y un amplio patio trasero.", "Maison de quatre chambres à Reserva de Golf, avec un plan ouvert et un grand jardin arrière.", "位于 Reserva de Golf 的四卧住宅，采用开放式布局，并设宽敞后院。"],
  "Spanish Colonial home in Las Brisas with terraces, a pool and a separate guest house.": ["Casa de estilo colonial español en Las Brisas, con terrazas, piscina y una casa de huéspedes independiente.", "Maison de style colonial espagnol à Las Brisas, avec terrasses, piscine et maison d’amis indépendante.", "位于 Las Brisas 的西班牙殖民风格住宅，设露台、泳池及独立客房。"],
  "Home in Reserva de Golf with high ceilings, gardens and a pool.": ["Casa en Reserva de Golf con techos altos, jardines y piscina.", "Maison à Reserva de Golf, avec de hauts plafonds, des jardins et une piscine.", "位于 Reserva de Golf 的住宅，设挑高空间、花园和泳池。"],
  "One-bedroom villa in Palma Real with a lake view, near Playa Mansita and Playa Bonita.": ["Villa de un dormitorio en Palma Real, con vista al lago y cerca de playa Mansita y playa Bonita.", "Villa d’une chambre à Palma Real, avec vue sur le lac, près des plages Mansita et Bonita.", "位于 Palma Real 的一卧湖景别墅，靠近 Mansita 和 Bonita 海滩。"],
  "Seven-bedroom home in Las Brisas with a pool, soccer field and outdoor gathering areas.": ["Casa de siete dormitorios en Las Brisas, con piscina, cancha de fútbol y espacios exteriores para reunirse.", "Maison de sept chambres à Las Brisas, avec piscine, terrain de football et espaces de réception extérieurs.", "位于 Las Brisas 的七卧住宅，设泳池、足球场和户外聚会区。"],
  "Three-bedroom Spanish Colonial villa in Palma Real, near Playa Mansita and Playa Bonita.": ["Villa colonial española de tres dormitorios en Palma Real, cerca de playa Mansita y playa Bonita.", "Villa de trois chambres de style colonial espagnol à Palma Real, près des plages Mansita et Bonita.", "位于 Palma Real 的西班牙殖民风格三卧别墅，靠近 Mansita 和 Bonita 海滩。"],
  "Three-bedroom villa in Palma Real with ocean views and access to a pool and gym.": ["Villa de tres dormitorios en Palma Real, con vista al mar y acceso a piscina y gimnasio.", "Villa de trois chambres à Palma Real, avec vue sur l’océan et accès à une piscine et à une salle de sport.", "位于 Palma Real 的三卧海景别墅，可使用泳池和健身房。"],
  "Four-bedroom villa with contemporary tropical architecture and ocean views.": ["Villa de cuatro dormitorios con arquitectura tropical contemporánea y vistas al mar.", "Villa de quatre chambres à l’architecture tropicale contemporaine, avec vue sur l’océan.", "四卧海景别墅，采用现代热带建筑风格。"],
  "Five-bedroom coastal home with a pool and a separate lounge for guests.": ["Casa costera de cinco dormitorios, con piscina y sala independiente para huéspedes.", "Maison côtière de cinq chambres, avec piscine et salon indépendant pour les invités.", "五卧海滨住宅，配有泳池和独立的宾客休息区。"],
  "Coastal residence in Coralis with Pacific views, a private elevator and an upper-level pool.": ["Residencia costera en Coralis, con vistas al Pacífico, ascensor privado y piscina en un nivel superior.", "Résidence côtière à Coralis, avec vue sur le Pacifique, ascenseur privé et piscine à l’étage.", "位于 Coralis 的海滨住宅，可欣赏太平洋景观，并设私人电梯和楼层泳池。"],
  "Four-bedroom home near Playa Bonita with a wabi-sabi interior and open indoor-outdoor living spaces.": ["Casa de cuatro dormitorios cerca de playa Bonita, con interiores de inspiración wabi-sabi y espacios abiertos al exterior.", "Maison de quatre chambres près de Playa Bonita, avec un intérieur d’inspiration wabi-sabi et des espaces de vie ouverts sur l’extérieur.", "靠近 Bonita 海滩的四卧住宅，室内采用侘寂风格，起居空间与室外相通。"],
  "Newly built five-bedroom home with contemporary tropical design.": ["Casa de cinco dormitorios de construcción reciente, con diseño tropical contemporáneo.", "Maison de cinq chambres récemment construite, au design tropical contemporain.", "近期建成的五卧住宅，采用现代热带设计。"],
  "Five-bedroom residence in Hacienda Pinilla with a design that takes advantage of the natural light.": ["Residencia de cinco dormitorios en Hacienda Pinilla, con un diseño que aprovecha la luz natural.", "Résidence de cinq chambres à Hacienda Pinilla, conçue pour profiter de la lumière naturelle.", "Hacienda Pinilla 的五卧住宅，设计充分利用自然光。"],
  "Coastal residence with five bedrooms in the main house and an additional bedroom in the guest house.": ["Residencia costera con cinco dormitorios en la casa principal y uno adicional en la casa de huéspedes.", "Résidence côtière avec cinq chambres dans la maison principale et une chambre supplémentaire dans la maison d’amis.", "海滨住宅，主屋设五间卧室，客屋另有一间卧室。"],
  "Four-bedroom villa in Lago de Palma Real with a contemporary tropical design, near the beach.": ["Villa de cuatro dormitorios en Lago de Palma Real, con diseño tropical contemporáneo y cerca de la playa.", "Villa de quatre chambres à Lago de Palma Real, au design tropical contemporain, près de la plage.", "位于 Lago de Palma Real 的四卧别墅，采用现代热带设计，靠近海滩。"],
  "Newly built five-bedroom residence with contemporary architecture.": ["Residencia de cinco dormitorios de construcción reciente, con arquitectura contemporánea.", "Résidence de cinq chambres récemment construite, à l’architecture contemporaine.", "近期建成的五卧住宅，采用现代建筑设计。"],
  "Six-bedroom villa with a 52-foot pool and a private, lighted pickleball court.": ["Villa de seis dormitorios con piscina de 52 pies y cancha privada de pickleball con iluminación.", "Villa de six chambres avec une piscine de 52 pieds et un terrain de pickleball privé et éclairé.", "六卧别墅，设长 52 英尺的泳池和带照明的私人匹克球场。"],
  "FULL BATHROOMS": ["BAÑOS COMPLETOS", "SALLES DE BAINS COMPLÈTES", "完整浴室"],
  "49 planned homesites": ["49 lotes residenciales planificados", "49 terrains résidentiels prévus", "规划 49 个住宅地块"],
  "Browse all 49 numbered Las Lapas homesites with their individual land areas. Select a lot to request its current price and availability through Marqués.": ["Explorá los 49 lotes numerados de Las Lapas con la superficie de cada terreno. Seleccioná el que te interesa y consultá su precio y disponibilidad actual con Marqués.","Explorez les 49 terrains numérotés de Las Lapas avec leur superficie. Sélectionnez celui qui vous intéresse pour demander son prix actuel et sa disponibilité auprès de Marqués.","浏览 Las Lapas 全部 49 个编号住宅地块及各自面积。选择心仪地块，并通过 Marqués 查询当前价格和供应情况。"],
  "Las Lapas numbered 49-lot masterplan": ["Plano general numerado de los 49 lotes de Las Lapas","Plan général numéroté des 49 terrains de Las Lapas","Las Lapas 49 个编号地块的总体规划图"],
  "Locate each numbered lot on the community plan, then choose it in the options below.": ["Ubicá cada lote numerado en el plano y seleccionalo en la lista inferior.","Repérez chaque terrain numéroté sur le plan, puis choisissez-le dans la liste ci-dessous.","在社区规划图中找到地块编号，然后在下方列表中选择。"],
  "All lot sizes": ["Todos los tamaños","Toutes les superficies","所有地块面积"],
  "Under 1,400 m²": ["Menos de 1.400 m²","Moins de 1 400 m²","低于 1,400 平方米"],
  "1,400–1,600 m²": ["De 1.400 a 1.600 m²","De 1 400 à 1 600 m²","1,400 至 1,600 平方米"],
  "Over 1,600 m²": ["Más de 1.600 m²","Plus de 1 600 m²","超过 1,600 平方米"],
  "Below $400,000": ["Menos de $400.000","Moins de 400 000 $","低于 $400,000"],
  "$400,000–$440,000": ["$400.000–$440.000","400 000 $–440 000 $","$400,000–$440,000"],
  "Price on request": ["Precio por consultar","Prix sur demande","价格请咨询"],
  "CONFIRM WITH MARQUÉS": ["CONSULTAR CON MARQUÉS","À CONFIRMER AVEC MARQUÉS","请向 Marqués 确认"],
  "Lot areas are based on the community plan. Displayed prices are indicative; individual pricing and availability may change. Marqués will confirm the current selection and purchase conditions.": ["Las superficies provienen del plano del proyecto. Los precios mostrados son orientativos; el precio y la disponibilidad de cada lote pueden cambiar. Marqués confirmará las opciones y condiciones de compra vigentes.","Les superficies proviennent du plan de la communauté. Les prix affichés sont indicatifs ; le prix et la disponibilité de chaque terrain peuvent évoluer. Marqués confirmera les options et conditions d’achat actuelles.","地块面积依据社区规划图。所示价格仅供参考，各地块价格及可售情况可能变化。Marqués 将确认最新选择与购买条件。"],
  "INDICATIVE UPPER PRICE RANGE": ["LÍMITE SUPERIOR ORIENTATIVO","LIMITE SUPÉRIEURE INDICATIVE","参考价格上限"],
  "INDICATIVE STARTING PRICE": ["PRECIO INICIAL ORIENTATIVO","PRIX DE DÉPART INDICATIF","参考起价"],
  "INDICATIVE ASKING PRICE": ["PRECIO ORIENTATIVO","PRIX INDICATIF","参考挂牌价"],
  "INDICATIVE PRICE RANGE": ["RANGO ORIENTATIVO DE PRECIOS","FOURCHETTE INDICATIVE","参考价格区间"],
  "Las Lapas is a planned golf-front enclave with 49 residential homesites. Explore the indicative price range and ask Marqués about current lot options.": ["Las Lapas es una comunidad planificada junto al campo de golf, con 49 lotes residenciales. Explorá el rango orientativo de precios y consultá con Marqués las opciones disponibles.","Las Lapas est un quartier résidentiel de 49 terrains prévu près du golf. Découvrez la fourchette indicative et contactez Marqués pour connaître les options actuelles.","Las Lapas 是规划于高尔夫球场附近的住宅社区，共有 49 个住宅地块。查看参考价格区间，并向 Marqués 咨询当前地块选择。"],
  "Explore 42 residential lot options with individual prices and areas. Choose your preferred homesite and contact Marqués for a private consultation.": ["Explorá 42 opciones de lotes residenciales con precios y superficies individuales. Elegí el terreno que te interesa y contactá a Marqués para recibir asesoría privada.","Découvrez 42 terrains résidentiels avec prix et superficies individuels. Choisissez celui qui vous intéresse et contactez Marqués pour un accompagnement privé.","探索 42 个附有单独价格和面积信息的住宅地块。选择心仪地块并联系 Marqués 获取私人咨询。"],
  "The price range is indicative, and individual lot pricing and availability have not yet been confirmed. Marqués will assist you with current options and purchase conditions.": ["El rango de precios es orientativo; los precios y la disponibilidad de cada lote aún están por confirmar. Marqués te ayudará a conocer las opciones vigentes y las condiciones de compra.","La fourchette de prix est indicative ; les prix et disponibilités de chaque terrain restent à confirmer. Marqués vous accompagnera dans le choix des options actuelles et les conditions d’achat.","价格区间仅供参考，各地块具体价格及可售情况尚待确认。Marqués 将协助您了解当前选择和购买条件。"],
  "Prices and lot details are indicative and may change. Contact Marqués to confirm availability, current pricing and purchase conditions.": ["Los precios y las características de los lotes son orientativos y pueden cambiar. Contactá a Marqués para confirmar disponibilidad, precios vigentes y condiciones de compra.","Les prix et caractéristiques des terrains sont indicatifs et peuvent évoluer. Contactez Marqués pour confirmer les disponibilités, les prix actuels et les conditions d’achat.","地块价格和详情仅供参考，可能发生变化。请联系 Marqués 确认可售情况、最新价格及购买条件。"],
  "PUBLISHED LOT OPTIONS": ["LOTES CON PRECIO PUBLICADO", "TERRAINS AVEC PRIX PUBLIÉS", "已公布价格的地块选择"],
  "HOMESITE INVESTMENT OPTIONS": ["OPCIONES DE INVERSIÓN EN TERRENOS", "OPTIONS D’INVESTISSEMENT FONCIER", "住宅用地投资选择"],
  "Select your future homesite": ["Elige el terreno de tu futura residencia", "Choisissez le terrain de votre future maison", "选择未来理想家园的地块"],
  "Las Lapas is a planned golf-front enclave with 49 residential homesites. Explore the published price guidance and request the latest lot-by-lot availability through Marqués.": ["Las Lapas es una comunidad planificada junto al campo de golf con 49 lotes residenciales. Consulta el rango de precios publicado y solicita a Marqués el inventario actualizado por lote.", "Las Lapas est un quartier résidentiel de 49 terrains planifiés à proximité du golf. Consultez les prix indicatifs publiés et demandez à Marqués les disponibilités détaillées.", "Las Lapas 是邻近高尔夫球场的规划住宅社区，共有 49 个地块。查看已公布的参考价格，并向 Marqués 索取最新逐地块库存。"],
  "PUBLISHED STARTING PRICE": ["PRECIO INICIAL PUBLICADO", "PRIX DE DÉPART PUBLIÉ", "公开起价"],
  "PUBLISHED UPPER PRICE RANGE": ["LÍMITE SUPERIOR PUBLICADO", "LIMITE SUPÉRIEURE PUBLIÉE", "公开价格区间上限"],
  "PLANNED HOMESITES": ["LOTES PLANIFICADOS", "TERRAINS PRÉVUS", "规划住宅地块"],
  "Approximately": ["Aproximadamente", "Environ", "约"],
  "average lot area": ["superficie promedio por lote", "superficie moyenne des terrains", "平均地块面积"],
  "The Las Lapas range is from a third-party brokerage listing, not a verified current lot-by-lot price sheet. Exact lot prices, areas, availability and reservation terms must be confirmed before any offer.": ["El rango de Las Lapas procede de un anuncio de una inmobiliaria externa, no de una lista actual verificada por lote. Antes de cualquier oferta deben confirmarse los precios, áreas, disponibilidad y condiciones de reserva.", "La fourchette de Las Lapas provient d’une annonce d’agence tierce et non d’un tarif actualisé et vérifié terrain par terrain. Prix, superficies, disponibilités et modalités de réservation doivent être confirmés avant toute offre.", "Las Lapas 的价格区间来自第三方经纪商广告，并非逐地块核实的最新价格表。报价前须确认具体价格、面积、供应及预订条款。"],
  "Hello Marqués, please send me the current Las Lapas lot-by-lot inventory with prices, areas, plans and reservation details.": ["Hola Marqués, por favor envíenme el inventario actualizado de Las Lapas con precio, área, planos y condiciones de reserva de cada lote.", "Bonjour Marqués, merci de m’envoyer la liste actualisée des lots de Las Lapas avec prix, superficies, plans et modalités de réservation.", "您好，Marqués，请发送 Las Lapas 各地块的最新库存、价格、面积、规划图及预订详情。"],
  "Request current Las Lapas lot selection": ["Solicitar lotes disponibles de Las Lapas", "Demander les terrains disponibles à Las Lapas", "索取 Las Lapas 可选地块"],
  "Find the lot for your vision": ["Encuentra el lote para tu proyecto", "Trouvez le terrain pour votre projet", "寻找理想地块"],
  "Compare 42 individually priced homesites from the official published El Jaguar catalogue. Choose your preferred lot to ask Marqués for a private consultation.": ["Compara 42 lotes residenciales con precios individuales publicados en el catálogo oficial de El Jaguar. Selecciona el lote de tu interés para solicitar asesoría privada a Marqués.", "Comparez 42 terrains résidentiels dont les prix individuels figurent au catalogue officiel publié d’El Jaguar. Choisissez votre terrain et contactez Marqués pour un conseil privé.", "对比 El Jaguar 官方目录公布的 42 个地块及单独标价，选择心仪地块并联系 Marqués 获得私人咨询。"],
  "PUBLISHED PRICE RANGE": ["RANGO DE PRECIOS PUBLICADO", "FOURCHETTE DE PRIX PUBLIÉE", "公开价格区间"],
  "COMMUNITY PHASE": ["SECTOR DEL PROYECTO", "SECTEUR DU PROJET", "社区分区"],
  "All phases": ["Todos los sectores", "Tous les secteurs", "全部区域"],
  "PRICE BAND": ["RANGO DE PRECIO", "TRANCHE DE PRIX", "价格区间"],
  "All prices": ["Todos los precios", "Tous les prix", "全部价格"],
  "Under $550,000": ["Menos de $550.000", "Moins de 550 000 $", "低于 $550,000"],
  "Above $650,000": ["Más de $650.000", "Plus de 650 000 $", "高于 $650,000"],
  "SORT": ["ORDENAR POR", "TRIER PAR", "排序方式"],
  "Price: lowest first": ["Precio: menor a mayor", "Prix croissant", "价格由低到高"],
  "Area: largest first": ["Área: mayor a menor", "Surface décroissante", "面积由大到小"],
  "Lot number": ["Número de lote", "Numéro du terrain", "地块编号"],
  "lot options shown": ["opciones de lote", "terrains affichés", "个地块选择"],
  "Lot": ["Lote", "Lot", "地块"],
  "LOT AREA": ["SUPERFICIE DEL LOTE", "SUPERFICIE DU TERRAIN", "地块面积"],
  "PUBLISHED ASKING PRICE": ["PRECIO DE VENTA PUBLICADO", "PRIX DEMANDÉ PUBLIÉ", "公开挂牌价"],
  "Enquire about": ["Consultar por", "Demander des renseignements sur", "咨询"],
  "Enquire": ["Consultar", "Consulter", "咨询"],
  "Hello Marqués, I am interested in": ["Hola Marqués, me interesa", "Bonjour Marqués, je suis intéressé par", "您好，Marqués，我对以下地块感兴趣："],
  "Please confirm current price and availability.": ["Por favor confirmen precio y disponibilidad actuales.", "Merci de confirmer le prix et la disponibilité actuels.", "请确认当前价格及供应情况。"],
  "Lot sizes and asking prices are reproduced from the published Hacienda Pinilla El Jaguar catalogue for preliminary comparison only. This is not a live inventory. All prices, reservations, availability and development conditions require reconfirmation with Marqués.": ["Las áreas y precios proceden del catálogo publicado por Hacienda Pinilla para El Jaguar y son únicamente orientativos. No es un inventario en tiempo real. Precios, reservas, disponibilidad y normas de construcción deben reconfirmarse con Marqués.", "Superficies et prix proviennent du catalogue publié par Hacienda Pinilla pour El Jaguar et sont fournis à titre indicatif. Il ne s’agit pas d’un inventaire en temps réel. Prix, réservations, disponibilités et règles de construction sont à confirmer auprès de Marqués.", "地块面积及挂牌价摘自 Hacienda Pinilla 发布的 El Jaguar 目录，仅供初步对比，并非实时库存。价格、预订、供应情况及建设条件均需向 Marqués 再次核实。"],
  "From $399,000": ["Desde $399.000", "À partir de 399 000 $", "$399,000 起"],
  "From $325,600": ["Desde $325.600", "À partir de 325 600 $", "$325,600 起"],
  "42 lot price options · individual areas": ["42 opciones de lote con precios y superficies", "42 terrains avec prix et superficies", "42 个地块的价格及面积"],
  "49 planned homesites · price range published": ["49 lotes planificados · rango de precios publicado", "49 terrains prévus · fourchette de prix publiée", "49 个规划地块 · 已公布价格区间"],
  "Pricing varies by individual homesite. Please confirm before making an offer.": ["El precio varía según el lote. Confirma antes de presentar una oferta.", "Les prix varient selon le terrain. À confirmer avant toute offre.", "价格因地块而异，出价前请确认。"],
  "Hello Marqués, I would like to explore Hacienda Pinilla real estate.": [
    "Hola Marqués, quisiera información sobre las propiedades de Hacienda Pinilla.",
    "Bonjour Marqués, je souhaite obtenir des informations sur les biens à Hacienda Pinilla.",
    "您好，Marqués，我想了解 Hacienda Pinilla 的房地产项目。"
  ],
  "Hello Marqués, I would like more information and a private consultation about": [
    "Hola Marqués, quisiera más información y una asesoría privada sobre",
    "Bonjour Marqués, je souhaite plus d’informations et une consultation privée au sujet de",
    "您好，Marqués，我希望进一步了解并预约私人咨询："
  ],
  "at Hacienda Pinilla.": [
    "en Hacienda Pinilla.",
    "à Hacienda Pinilla.",
    "Hacienda Pinilla。"
  ],
  "HACIENDA PINILLA": [
    "HACIENDA PINILLA",
    "HACIENDA PINILLA",
    "HACIENDA PINILLA"
  ],
  "MARQUÉS LUXURY REAL ESTATE": [
    "MARQUÉS · BIENES RAÍCES DE LUJO",
    "MARQUÉS · IMMOBILIER DE PRESTIGE",
    "MARQUÉS 高端房地产"
  ],
  "GUANACASTE, COSTA RICA": [
    "GUANACASTE, COSTA RICA",
    "GUANACASTE, COSTA RICA",
    "哥斯达黎加 · 瓜纳卡斯特"
  ],
  "PRESENTED BY MARQUÉS": [
    "PRESENTADO POR MARQUÉS",
    "PRÉSENTÉ PAR MARQUÉS",
    "由 MARQUÉS 呈现"
  ],
  "Private residences and homesites on Costa Rica’s Pacific coast.": [
    "Residencias privadas y terrenos residenciales en la costa del Pacífico de Costa Rica.",
    "Résidences privées et terrains résidentiels sur la côte pacifique du Costa Rica.",
    "位于哥斯达黎加太平洋海岸的私人豪宅与住宅用地。"
  ],
  "View homes and homesites": [
    "Explorar residencias y terrenos",
    "Découvrir les résidences et terrains",
    "查看豪宅与住宅用地"
  ],
  "Private residences": [
    "Residencias privadas",
    "Résidences privées",
    "私人豪宅"
  ],
  "and homesites": [
    "y terrenos residenciales",
    "et terrains résidentiels",
    "及住宅用地"
  ],
  "Property details, pricing and availability are confirmed privately through Marqués.": [
    "Marqués confirma de forma privada los detalles, precios y disponibilidad de cada propiedad.",
    "Les caractéristiques, les prix et les disponibilités sont confirmés directement par Marqués.",
    "房产详情、价格及供应情况均由 Marqués 私下核实。"
  ],
  "Selected opportunities shown for preliminary review. No representation is made regarding current availability or included amenity memberships.": [
    "Oportunidades presentadas para consideración inicial. La disponibilidad y los derechos de acceso a las amenidades deben confirmarse.",
    "Opportunités présentées à titre indicatif. La disponibilité et les droits d’accès aux équipements restent à confirmer.",
    "所示项目仅供初步参考，实际供应情况及配套设施使用权益须另行确认。"
  ],
  "01": [
    "01",
    "01",
    "01"
  ],
  "THE DESTINATION": [
    "EL DESTINO",
    "LA DESTINATION",
    "目的地"
  ],
  "An entire world,": [
    "Todo un mundo,",
    "Tout un univers,",
    "一方天地，"
  ],
  "within the gates.": [
    "dentro de una comunidad privada.",
    "au cœur d'un domaine privé.",
    "尽在私享社区之中。"
  ],
  "Set along Costa Rica's Pacific coast, Hacienda Pinilla spans more than 4,500 gated acres. Distinct residential neighborhoods, recreational facilities and a natural coastal landscape create a setting designed for a more considered way of life.": [
    "Situada en la costa pacífica de Costa Rica, Hacienda Pinilla comprende más de 4.500 acres con accesos controlados. Sus comunidades residenciales, instalaciones recreativas y paisajes naturales ofrecen un estilo de vida excepcional.",
    "Située sur la côte pacifique du Costa Rica, Hacienda Pinilla s’étend sur plus de 4 500 acres avec des accès contrôlés. Ses quartiers résidentiels, équipements de loisirs et paysages naturels offrent un cadre de vie privilégié.",
    "Hacienda Pinilla 坐落于哥斯达黎加太平洋海岸，占地超过 4,500 英亩，设有受控出入口。独立住宅社区、休闲设施与自然景观共同营造从容优雅的生活方式。"
  ],
  "The estate includes controlled entrances and a security office. Specific access privileges and services vary by community and membership.": [
    "La propiedad cuenta con accesos controlados y oficina de seguridad. Las condiciones de acceso y los servicios dependen de la comunidad y las membresías correspondientes.",
    "Le domaine dispose d’entrées contrôlées et d’un bureau de sécurité. Les droits d’accès et les services varient selon le quartier et les adhésions.",
    "社区设有受控入口和安保办公室。具体使用权限和服务因住宅区及会员资格而异。"
  ],
  "Gated acres": [
    "Acres con acceso controlado",
    "Acres en domaine à accès contrôlé",
    "受控出入英亩数"
  ],
  "Golf holes": [
    "Hoyos de golf",
    "Trous de golf",
    "高尔夫球洞"
  ],
  "Course par": [
    "Par del campo",
    "Par du parcours",
    "球场标准杆"
  ],
  "Pacific": [
    "Pacífico",
    "Pacifique",
    "太平洋"
  ],
  "Coastal setting": [
    "Entorno costero",
    "Environnement côtier",
    "海岸环境"
  ],
  "EXPLORE THE ESTATE": [
    "EXPLORA EL PROYECTO",
    "DÉCOUVRIR LE DOMAINE",
    "探索社区"
  ],
  "See the bigger picture.": [
    "Descubre la dimensión del proyecto.",
    "Découvrez toute l'étendue du domaine.",
    "领略社区全貌。"
  ],
  "Discover the scale of Hacienda Pinilla, from its Pacific coastline and natural corridors to its interconnected residential and recreational areas.": [
    "Descubre la extensión de Hacienda Pinilla: su litoral pacífico, corredores naturales, comunidades residenciales e instalaciones recreativas.",
    "Découvrez l’ampleur d’Hacienda Pinilla, de son littoral pacifique et de ses espaces naturels à ses quartiers résidentiels et espaces de loisirs.",
    "从太平洋海岸线和自然生态廊道，到住宅社区与休闲区域，探索 Hacienda Pinilla 的广阔格局。"
  ],
  "Official estate and mountain-bike trail map. Trail routes are highlighted; this is not a residential lot plan.": [
    "Mapa general y de rutas de ciclismo de montaña. Las rutas aparecen destacadas; no es un plano catastral de lotes.",
    "Plan général du domaine et des pistes de VTT. Les itinéraires sont mis en évidence ; il ne s’agit pas d’un plan de division parcellaire.",
    "社区及山地骑行路线图。图中突出显示骑行线路，并非住宅地块分布图。"
  ],
  "View larger map": [
    "Ampliar mapa",
    "Agrandir le plan",
    "放大地图"
  ],
  "THE SIGNATURE EXPERIENCE": [
    "UNA EXPERIENCIA DISTINTIVA",
    "L’EXPÉRIENCE EMBLÉMATIQUE",
    "标志性体验"
  ],
  "Championship golf.": [
    "Golf de campeonato.",
    "Golf de championnat.",
    "锦标赛级高尔夫。"
  ],
  "Designed by Mike Young.": [
    "Diseñado por Mike Young.",
    "Conçu par Mike Young.",
    "由 Mike Young 设计。"
  ],
  "An 18-hole, par-72 championship course stretching up to 7,200 yards, shaped by acclaimed golf architect Mike Young to follow the natural contours of Hacienda Pinilla.": [
    "Un campo de campeonato de 18 hoyos, par 72 y hasta 7.200 yardas, diseñado por el reconocido arquitecto Mike Young para integrarse con el relieve natural de Hacienda Pinilla.",
    "Un parcours de championnat de 18 trous, par 72, s’étendant jusqu’à 7 200 yards, conçu par l’architecte de golf renommé Mike Young dans le respect du relief naturel d’Hacienda Pinilla.",
    "由知名高尔夫球场建筑师 Mike Young 依照 Hacienda Pinilla 的自然地形设计，拥有 18 洞、标准杆 72 杆、最长 7,200 码的锦标赛级球场。"
  ],
  "HOLES": [
    "HOYOS",
    "TROUS",
    "球洞"
  ],
  "CHAMPIONSHIP COURSE": [
    "CAMPO DE CAMPEONATO",
    "PARCOURS DE CHAMPIONNAT",
    "锦标赛级球场"
  ],
  "YARDS · UP TO": [
    "YARDAS · HASTA",
    "YARDS · JUSQU’À",
    "码 · 最长"
  ],
  "The course has been recognized through the Audubon Cooperative Sanctuary Program.": [
    "El campo ha recibido reconocimiento mediante el programa Audubon Cooperative Sanctuary por sus prácticas ambientales.",
    "Le parcours est reconnu dans le cadre du programme Audubon Cooperative Sanctuary pour ses pratiques environnementales.",
    "该球场因其环境管理实践获得 Audubon Cooperative Sanctuary 项目认可。"
  ],
  "THE LIFESTYLE": [
    "EL ESTILO DE VIDA",
    "L’ART DE VIVRE",
    "生活方式"
  ],
  "A different rhythm": [
    "Otro ritmo",
    "Un autre rythme",
    "另一种节奏，"
  ],
  "of coastal living.": [
    "para vivir junto al mar.",
    "de vie sur la côte.",
    "海岸生活。"
  ],
  "THE BEACH CLUB": [
    "EL BEACH CLUB",
    "LE BEACH CLUB",
    "海滩俱乐部"
  ],
  "Everything, in its own time.": [
    "Todo tiene su momento.",
    "Chaque moment a sa place.",
    "自在享受每一刻。"
  ],
  "Beachfront relaxation, golf, horseback riding, tennis, pickleball, surfing and trails through Guanacaste's distinctive landscapes.": [
    "Descanso frente al mar, golf, cabalgatas, tenis, pickleball, surf y senderos que recorren los paisajes de Guanacaste.",
    "Détente au bord de l’océan, golf, équitation, tennis, pickleball, surf et sentiers au cœur des paysages de Guanacaste.",
    "海滨休闲、高尔夫、骑马、网球、匹克球、冲浪，以及穿越瓜纳卡斯特特色景观的步道。"
  ],
  "Whether you're searching for a family retreat or a lasting connection to Costa Rica, the lifestyle extends well beyond the front door.": [
    "Ya sea como refugio familiar o como hogar en Costa Rica, la experiencia de vida trasciende la residencia.",
    "Pour une retraite familiale ou un lien durable avec le Costa Rica, l’art de vivre se prolonge bien au-delà de votre maison.",
    "无论是寻找家庭度假居所还是长期扎根哥斯达黎加，这里的生活体验远超住宅本身。"
  ],
  "YOUR PRIVATE ADVISOR IN COSTA RICA": [
    "TU ASESOR PRIVADO EN COSTA RICA",
    "VOTRE CONSEILLER PRIVÉ AU COSTA RICA",
    "您在哥斯达黎加的私人顾问"
  ],
  "Discover Hacienda Pinilla": [
    "Descubre Hacienda Pinilla",
    "Découvrez Hacienda Pinilla",
    "探索 Hacienda Pinilla"
  ],
  "through Marqués.": [
    "de la mano de Marqués.",
    "avec Marqués.",
    "与 Marqués 同行。"
  ],
  "For property information, private viewings and a thoughtful introduction to Costa Rica's luxury residential market, begin a conversation with our team.": [
    "Para conocer propiedades, coordinar visitas privadas y explorar el mercado residencial de lujo de Costa Rica, conversa con nuestro equipo.",
    "Pour connaître les propriétés, organiser une visite privée et découvrir le marché résidentiel de prestige du Costa Rica, contactez notre équipe.",
    "如需了解房源、安排私人看房并探索哥斯达黎加高端住宅市场，欢迎与我们的团队联系。"
  ],
  "Private enquiry": [
    "Consulta privada",
    "Demande privée",
    "私人咨询"
  ],
  "Speak with Marqués on WhatsApp": [
    "Habla con Marqués por WhatsApp",
    "Contacter Marqués sur WhatsApp",
    "通过 WhatsApp 联系 Marqués"
  ],
  "Explore Marqués Real Estate": [
    "Explorar inmuebles de Marqués",
    "Découvrir l’immobilier Marqués",
    "浏览 Marqués 房地产"
  ],
  "Hacienda Pinilla Beach Club overlooking the Pacific coast": [
    "Beach Club de Hacienda Pinilla junto al océano Pacífico",
    "Beach Club d’Hacienda Pinilla face à l’océan Pacifique",
    "俯瞰太平洋的 Hacienda Pinilla 海滩俱乐部"
  ],
  "Official Hacienda Pinilla estate trail map, showing the coastline, internal routes and landscape": [
    "Mapa de senderos de Hacienda Pinilla con costa, rutas internas y paisaje",
    "Carte des sentiers d’Hacienda Pinilla, littoral et voies intérieures",
    "显示海岸、内部路线与景观的 Hacienda Pinilla 步道地图"
  ],
  "Enlarged Hacienda Pinilla estate and trails map": [
    "Mapa ampliado de Hacienda Pinilla y sus senderos",
    "Carte agrandie du domaine Hacienda Pinilla et de ses sentiers",
    "Hacienda Pinilla 社区及步道放大地图"
  ],
  "The championship golf course at Hacienda Pinilla": [
    "Campo de golf de campeonato de Hacienda Pinilla",
    "Parcours de golf de championnat d’Hacienda Pinilla",
    "Hacienda Pinilla 锦标赛级高尔夫球场"
  ],
  "Hacienda Pinilla Beach Club at sunset": [
    "Beach Club de Hacienda Pinilla al atardecer",
    "Beach Club d’Hacienda Pinilla au coucher du soleil",
    "日落时的 Hacienda Pinilla 海滩俱乐部"
  ],
  "Private residence": [
    "Residencia privada",
    "Résidence privée",
    "私人住宅"
  ],
  "Homesites · Land investment": [
    "Terrenos residenciales · Inversión en tierra",
    "Terrains résidentiels · Investissement foncier",
    "住宅用地 · 土地投资"
  ],
  "Residential homesites · Build your own residence": [
    "Terrenos residenciales · Construye tu propia residencia",
    "Terrains résidentiels · Construisez votre maison",
    "住宅用地 · 自建理想居所"
  ],
  "ASKING PRICE": [
    "PRECIO DE VENTA",
    "PRIX DEMANDÉ",
    "挂牌价格"
  ],
  "PRICING": [
    "PRECIO",
    "PRIX",
    "价格"
  ],
  "On request": [
    "A consultar",
    "Sur demande",
    "请咨询"
  ],
  "View full details": [
    "Ver todos los detalles",
    "Voir tous les détails",
    "查看完整详情"
  ],
  "View gallery & details": [
    "Ver galería y detalles",
    "Voir photos et détails",
    "查看相册与详情"
  ],
  "Property details": [
    "Detalles de la propiedad",
    "Détails du bien",
    "房产详情"
  ],
  "Close property details": [
    "Cerrar detalles de propiedad",
    "Fermer les détails",
    "关闭房产详情"
  ],
  "Previous photo": [
    "Foto anterior",
    "Photo précédente",
    "上一张照片"
  ],
  "Next photo": [
    "Foto siguiente",
    "Photo suivante",
    "下一张照片"
  ],
  "Photo thumbnails": [
    "Miniaturas de fotografías",
    "Miniatures des photos",
    "照片缩略图"
  ],
  "View photo": [
    "Ver foto",
    "Voir la photo",
    "查看照片"
  ],
  "Property photograph": [
    "Fotografía de la propiedad",
    "Photographie du bien",
    "房产照片"
  ],
  "A place to build your vision.": [
    "El lugar para construir tu visión.",
    "Le lieu pour concrétiser votre vision.",
    "实现理想家园的土地。"
  ],
  "Designed for a remarkable way of life.": [
    "Diseñada para un estilo de vida extraordinario.",
    "Pensée pour un art de vivre exceptionnel.",
    "为非凡生活方式而设计。"
  ],
  "Request homesite information": [
    "Solicitar información del terreno",
    "Demander des informations sur le terrain",
    "咨询住宅用地"
  ],
  "Request a private viewing": [
    "Solicitar una visita privada",
    "Demander une visite privée",
    "预约私人看房"
  ],
  "All property enquiries are handled directly by Marqués Advisory & Investments. Details and availability are subject to confirmation.": [
    "Todas las consultas se gestionan directamente con Marqués Advisory & Investments. Los detalles y la disponibilidad están sujetos a confirmación.",
    "Toutes les demandes sont traitées directement par Marqués Advisory & Investments. Caractéristiques et disponibilité à confirmer.",
    "所有咨询均由 Marqués Advisory & Investments 直接处理。详情及供应情况须经确认。"
  ],
  "SQ FT": [
    "PIES²",
    "PIEDS²",
    "平方英尺"
  ],
  "BEDROOMS": [
    "DORMITORIOS",
    "CHAMBRES",
    "卧室"
  ],
  "FULL + POWDER BATHROOMS": [
    "BAÑOS COMPLETOS + MEDIOS BAÑOS",
    "SALLES DE BAIN + TOILETTES",
    "完整浴室 + 客用卫生间"
  ],
  "SWIMMING POOL": [
    "PISCINA",
    "PISCINE",
    "游泳池"
  ],
  "PARKING SPACES": [
    "ESTACIONAMIENTOS",
    "PLACES DE PARKING",
    "停车位"
  ],
  "FLOORS": [
    "PLANTAS",
    "NIVEAUX",
    "楼层"
  ],
  "FLOOR": [
    "PLANTA",
    "NIVEAU",
    "楼层"
  ],
  "POOL ACCESS": [
    "ACCESO A PISCINAS",
    "ACCÈS AUX PISCINES",
    "泳池使用"
  ],
  "PROPERTY TYPE": [
    "TIPO DE PROPIEDAD",
    "TYPE DE BIEN",
    "房产类型"
  ],
  "RESIDENCE POTENTIAL": [
    "POTENCIAL RESIDENCIAL",
    "POTENTIEL RÉSIDENTIEL",
    "住宅建设潜力"
  ],
  "LOT PRICING": [
    "PRECIO DE TERRENOS",
    "PRIX DES TERRAINS",
    "地块价格"
  ],
  "POOL": [
    "PISCINA",
    "PISCINE",
    "泳池"
  ],
  "SETTING": [
    "ENTORNO",
    "CADRE",
    "环境"
  ],
  "PRICE & PROPERTY DETAILS": [
    "PRECIO Y DETALLES",
    "PRIX ET DÉTAILS",
    "价格及详情"
  ],
  "Private": [
    "Privada",
    "Privée",
    "私人"
  ],
  "Private + shared": [
    "Privada + comunitaria",
    "Privée + commune",
    "私人及共享"
  ],
  "Homesites": [
    "Terrenos residenciales",
    "Terrains résidentiels",
    "住宅用地"
  ],
  "Custom": [
    "A medida",
    "Sur mesure",
    "定制"
  ],
  "Tropical": [
    "Tropical",
    "Tropical",
    "热带"
  ],
  "Casa Ensueño official property gallery photo": [
    "Fotografía oficial de Casa Ensueño",
    "Photo officielle de Casa Ensueño",
    "Casa Ensueño 官方房产照片"
  ],
  "Villa Senderos official property gallery photo": [
    "Fotografía oficial de Villa Senderos",
    "Photo officielle de Villa Senderos",
    "Villa Senderos 官方房产照片"
  ],
  "Illustration of the El Jaguar homesite community": [
    "Ilustración de la comunidad El Jaguar",
    "Illustration de la communauté El Jaguar",
    "El Jaguar 住宅用地社区示意图"
  ],
  "The coastline and grounds of Hacienda Pinilla seen from the El Jaguar virtual tour": [
    "Vista de la costa y el entorno de Hacienda Pinilla",
    "Vue du littoral et des paysages d’Hacienda Pinilla",
    "Hacienda Pinilla 海岸线及周边景观"
  ],
  "Las Lapas site plan showing residential lots within Hacienda Pinilla": [
    "Plano de lotes residenciales de Las Lapas",
    "Plan des terrains résidentiels de Las Lapas",
    "Las Lapas 住宅地块规划图"
  ],
  "Enlarged section of the Las Lapas lot layout beside the golf course": [
    "Detalle ampliado del plano de Las Lapas junto al golf",
    "Détail agrandi du plan de Las Lapas près du golf",
    "靠近高尔夫球场的 Las Lapas 地块规划放大图"
  ],
  "Community illustration": [
    "Ilustración de la comunidad",
    "Illustration de la communauté",
    "社区示意图"
  ],
  "Aerial view from the El Jaguar tour": [
    "Vista aérea de El Jaguar",
    "Vue aérienne d’El Jaguar",
    "El Jaguar 航拍视角"
  ],
  "Community site plan": [
    "Plano general de la comunidad",
    "Plan du quartier",
    "社区规划图"
  ],
  "Site plan detail": [
    "Detalle del plano",
    "Détail du plan",
    "规划图细节"
  ],
  "Previous image of": [
    "Imagen anterior de",
    "Image précédente de",
    "上一张图片"
  ],
  "Next image of": [
    "Siguiente imagen de",
    "Image suivante de",
    "下一张图片"
  ],
  "Completed in 2025 in Los Almendros, this five-bedroom estate pairs expansive glass living spaces with a private pool and covered terrace.": [
    "Terminada en 2025 en Los Almendros, esta residencia de cinco dormitorios combina espacios luminosos con piscina privada y terraza techada.",
    "Achevée en 2025 à Los Almendros, cette demeure de cinq chambres associe de vastes espaces vitrés, piscine privée et terrasse couverte.",
    "Casa Ensueño 于 2025 年竣工，位于 Los Almendros，拥有五间卧室、明亮宽阔的室内空间、私人泳池和带顶露台。"
  ],
  "5 beds · 5 full baths + 2 powder rooms · 5,156 sq ft": [
    "5 dormitorios · 5 baños completos + 2 medios baños · 5.156 pies²",
    "5 chambres · 5 salles de bain + 2 toilettes · 5 156 pieds²",
    "5 间卧室 · 5 间完整浴室 + 2 间客用卫生间 · 5,156 平方英尺"
  ],
  "Completed in 2025, Casa Ensueño is a refined estate set on over half an acre within the Los Almendros enclave at Hacienda Pinilla. Offering 5,156 sq ft, the single-level residence includes five spacious en-suite bedrooms, thoughtfully arranged for privacy and comfortable indoor-outdoor living.": [
    "Terminada en 2025, Casa Ensueño es una elegante propiedad de más de medio acre en Los Almendros, dentro de Hacienda Pinilla. Con 5.156 pies cuadrados en una sola planta y cinco amplios dormitorios con baño privado, está pensada para ofrecer privacidad y una vida interior-exterior cómoda.",
    "Achevée en 2025, Casa Ensueño est une demeure raffinée située sur plus d’un demi-acre à Los Almendros, au sein d’Hacienda Pinilla. Avec 5 156 pieds carrés de plain-pied et cinq chambres avec salle de bain privative, elle privilégie l’intimité et la fluidité entre intérieur et extérieur.",
    "Casa Ensueño 于 2025 年竣工，坐落于 Hacienda Pinilla 的 Los Almendros 社区，占地超过半英亩。单层住宅面积约 5,156 平方英尺，设有五间宽敞套房卧室，兼顾私密性与室内外生活的舒适衔接。"
  ],
  "Expansive glass openings connect the interiors to a private resort-style pool and covered terrace, an inviting setting for gathering with family and friends throughout the year.": [
    "Amplios ventanales conectan los interiores con una piscina privada de estilo resort y una terraza techada, ideales para disfrutar con familiares y amigos durante todo el año.",
    "De larges baies vitrées relient les espaces intérieurs à une piscine privée de style resort et à une terrasse couverte, propices aux moments partagés tout au long de l’année.",
    "宽阔的玻璃门窗将室内与度假式私人泳池及带顶露台相连，适合全年与家人朋友相聚。"
  ],
  "Its location, distinctive architecture and high-end appeal may be attractive to buyers considering rental use as well as personal enjoyment. Any rental projection should be assessed separately; no financial return is represented.": [
    "Su ubicación, arquitectura y acabados de alta gama pueden atraer tanto a compradores que buscan una residencia propia como a quienes evalúan alquileres vacacionales. Toda proyección de renta requiere un análisis independiente; no se garantiza rentabilidad.",
    "Sa situation, son architecture et son positionnement haut de gamme peuvent séduire tant pour un usage personnel que pour un projet locatif. Toute projection de revenus locatifs nécessite une étude distincte ; aucun rendement n’est garanti.",
    "其位置、建筑设计及高端品质既适合自住，也可能吸引考虑度假租赁的买家。任何租金预测均需单独评估，不构成收益保证。"
  ],
  "A refined four-bedroom tropical villa with private pool, generous terrace and access to a community pool.": [
    "Una villa tropical refinada de cuatro dormitorios, con piscina privada, amplia terraza y acceso a una piscina comunitaria.",
    "Une villa tropicale raffinée de quatre chambres, avec piscine privée, grande terrasse et accès à une piscine commune.",
    "一栋精致的四卧室热带别墅，设有私人泳池、宽敞露台，并可使用社区泳池。"
  ],
  "4 bedrooms · 4 full baths + 1 powder room · 4,553 sq ft": [
    "4 dormitorios · 4 baños completos + 1 medio baño · 4.553 pies²",
    "4 chambres · 4 salles de bain + 1 toilette · 4 553 pieds²",
    "4 间卧室 · 4 间完整浴室 + 1 间客用卫生间 · 4,553 平方英尺"
  ],
  "Villa Senderos offers a refined take on tropical luxury within the exclusive Senderos community at Hacienda Pinilla. This move-in-ready, four-bedroom residence combines sophisticated comfort with effortless indoor-outdoor living.": [
    "Villa Senderos ofrece lujo tropical en la exclusiva comunidad Senderos de Hacienda Pinilla. Esta residencia de cuatro dormitorios, lista para habitar, reúne comodidad sofisticada y una conexión natural entre los espacios interiores y exteriores.",
    "Villa Senderos incarne un luxe tropical raffiné au sein du quartier exclusif Senderos d’Hacienda Pinilla. Prête à emménager, cette résidence de quatre chambres allie confort sophistiqué et fluidité entre intérieur et extérieur.",
    "Villa Senderos 坐落于 Hacienda Pinilla 尊贵的 Senderos 社区，呈现精致的热带奢华生活。这栋可随时入住的四卧室别墅兼具现代舒适与流畅的室内外生活体验。"
  ],
  "The home features four full bathrooms, a powder room, private pool, expansive terrace and access to a community pool, framed by lush tropical landscaping. With two floors and parking for two vehicles, the residence is designed for privacy, relaxation and time together.": [
    "Incluye cuatro baños completos, un medio baño, piscina privada, amplia terraza y acceso a piscina comunitaria, rodeados de exuberante vegetación tropical. Sus dos plantas y dos estacionamientos brindan privacidad y comodidad.",
    "La villa comprend quatre salles de bain complètes, des toilettes, une piscine privée, une vaste terrasse et l’accès à une piscine commune, au cœur d’un paysage tropical luxuriant. Deux niveaux et deux places de stationnement complètent l’ensemble.",
    "住宅设有四间完整浴室、一间客用卫生间、私人泳池、宽敞露台，并可使用社区泳池，周围环绕茂盛的热带植被。两层布局及两个停车位兼顾私密与便利。"
  ],
  "Whether enjoyed as a personal retreat, vacation residence or prospective investment property, Villa Senderos provides a sophisticated connection to the natural setting of Hacienda Pinilla. Any financial or rental performance should be evaluated separately.": [
    "Ya sea como refugio privado, casa de vacaciones u oportunidad de inversión, Villa Senderos permite disfrutar del entorno natural de Hacienda Pinilla. Cualquier rendimiento financiero o de alquiler debe evaluarse por separado.",
    "Refuge privé, résidence de vacances ou projet d’investissement, Villa Senderos offre un lien privilégié avec la nature d’Hacienda Pinilla. Toute performance financière ou locative doit être évaluée indépendamment.",
    "无论作为私人度假居所、度假住宅或潜在投资物业，Villa Senderos 都能让业主尽享 Hacienda Pinilla 的自然环境。投资或租赁回报须单独评估。"
  ],
  "An opportunity to acquire a homesite and create a residence tailored to your family.": [
    "Una oportunidad para adquirir un terreno residencial y construir la casa que tu familia imagina.",
    "Une opportunité d’acquérir un terrain résidentiel et de construire une maison pensée pour votre famille.",
    "购置住宅地块，打造专属于家人的理想居所。"
  ],
  "El Jaguar presents a different path to living at Hacienda Pinilla: choosing a residential homesite and developing a residence around your own architectural vision, subject to the applicable community and construction requirements.": [
    "El Jaguar ofrece otra forma de vivir en Hacienda Pinilla: elegir un lote residencial y desarrollar un hogar a medida, sujeto a las normas constructivas y comunitarias aplicables.",
    "El Jaguar propose une autre manière de vivre à Hacienda Pinilla : choisir un terrain résidentiel et concevoir sa maison selon sa vision architecturale, dans le respect des règles de la communauté et de construction.",
    "El Jaguar 提供另一种入住 Hacienda Pinilla 的方式：选择住宅地块，按个人建筑理念打造专属居所，并遵守社区及建筑规定。"
  ],
  "The accompanying images illustrate the community context. Contact Marqués for confirmed lot sizes, pricing, current availability and applicable development guidelines.": [
    "Las imágenes ilustran el entorno de la comunidad. Contacta a Marqués para confirmar superficies, precios, disponibilidad y reglamentos de construcción.",
    "Les images illustrent le cadre de la communauté. Contactez Marqués pour confirmer les superficies, les prix, la disponibilité et les règles de construction.",
    "图片展示社区环境。请联系 Marqués 核实地块面积、价格、供应情况及适用建筑规范。"
  ],
  "Residential land near the golf setting, offering a canvas for a custom-built home.": [
    "Terrenos residenciales cercanos al campo de golf para construir una casa a tu medida.",
    "Terrains résidentiels à proximité du golf, pour créer une maison sur mesure.",
    "毗邻高尔夫环境的住宅用地，适合打造定制住宅。"
  ],
  "Las Lapas offers residential homesites for buyers who prefer to create their own residence rather than purchase an existing home. Its setting within Hacienda Pinilla may appeal to those who value both the coastal lifestyle and proximity to golf.": [
    "Las Lapas ofrece lotes residenciales para quienes prefieren diseñar y construir su propio hogar. Su ubicación en Hacienda Pinilla combina el estilo de vida costero con la cercanía al golf.",
    "Las Lapas propose des terrains résidentiels à ceux qui préfèrent concevoir leur propre demeure plutôt qu’acheter une maison existante. Son cadre au sein d’Hacienda Pinilla unit art de vivre côtier et proximité du golf.",
    "Las Lapas 住宅地块适合希望自行设计并建造住宅的买家。位于 Hacienda Pinilla 内，兼享海岸生活方式与高尔夫便利。"
  ],
  "Review the site plan and its enlarged detail, then speak with Marqués about available lots, dimensions, current prices and any construction or access conditions that apply.": [
    "Explora el plano general y sus detalles ampliados y consulta a Marqués sobre lotes disponibles, dimensiones, precios y condiciones de acceso o construcción.",
    "Consultez le plan et ses détails agrandis, puis contactez Marqués pour connaître les terrains disponibles, leurs dimensions, leurs prix et les conditions d’accès ou de construction.",
    "浏览总体规划图及放大细节后，请咨询 Marqués 了解可售地块、尺寸、当前价格及建造或出入条件。"
  ],
  "A four-bedroom home in Reserva de Golf with a private pool, broad terrace and an outdoor volleyball court.": ["Residencia de cuatro dormitorios en Reserva de Golf, con piscina privada, terraza amplia y cancha de voleibol al aire libre.", "Résidence de quatre chambres à Reserva de Golf, avec piscine privée, vaste terrasse et terrain de volley-ball extérieur.", "Reserva de Golf 的四卧室住宅，设有私人泳池、宽敞露台和室外排球场。"],
  "4 bedrooms · 4 full baths + 2 powder rooms · 4,489 sq ft": ["4 dormitorios · 4 baños completos + 2 medios baños · 4.489 pies²", "4 chambres · 4 salles de bains + 2 WC · 4 489 pi²", "4 间卧室 · 4 间全卫 + 2 间客卫 · 4,489 平方英尺"],
  "Casa Atardecer occupies a 0.56-acre lot in Reserva de Golf. Each of the four bedrooms has a full bathroom, and two additional powder rooms serve the common areas.": ["Casa Atardecer se ubica en un lote de 0,56 acres en Reserva de Golf. Los cuatro dormitorios tienen baño completo propio y las áreas comunes cuentan con dos medios baños adicionales.", "Casa Atardecer occupe un terrain de 0,56 acre à Reserva de Golf. Chacune des quatre chambres dispose d’une salle de bains et deux WC supplémentaires desservent les espaces communs.", "Casa Atardecer 位于 Reserva de Golf，占地 0.56 英亩。四间卧室均配独立全卫，公共区域另设两间客卫。"],
  "The open kitchen, dining and living areas lead to a terrace with a private pool. The grounds also include a fire pit and an outdoor volleyball court.": ["La cocina, el comedor y la sala de planta abierta se conectan con la terraza y la piscina privada. El terreno también cuenta con un área de fogata y una cancha de voleibol.", "La cuisine ouverte, la salle à manger et le salon donnent sur une terrasse avec piscine privée. Le terrain comprend aussi un foyer extérieur et un terrain de volley-ball.", "开放式厨房、餐厅和客厅通向设有私人泳池的露台。庭院另设火坑和室外排球场。"],
  "A single-level Spanish Colonial villa in Los Malinches with three bedrooms and access to the community pool.": ["Villa de estilo colonial español de una planta en Los Malinches, con tres dormitorios y acceso a la piscina comunitaria.", "Villa de plain-pied de style colonial espagnol à Los Malinches, avec trois chambres et accès à la piscine commune.", "位于 Los Malinches 的单层西班牙殖民风格别墅，设三间卧室，并可使用社区泳池。"],
  "3 bedrooms · 3 full baths + 1 powder room · 3,810 sq ft": ["3 dormitorios · 3 baños completos + 1 medio baño · 3.810 pies²", "3 chambres · 3 salles de bains + 1 WC · 3 810 pi²", "3 间卧室 · 3 间全卫 + 1 间客卫 · 3,810 平方英尺"],
  "Villa Encanto is set in the Los Malinches community of Hacienda Pinilla. Its single-level plan has three bedrooms, three full bathrooms and a powder room.": ["Villa Encanto está en la comunidad Los Malinches de Hacienda Pinilla. Su distribución en una planta incluye tres dormitorios, tres baños completos y un medio baño.", "Villa Encanto se trouve dans la communauté de Los Malinches, à Hacienda Pinilla. De plain-pied, elle comprend trois chambres, trois salles de bains et un WC indépendant.", "Villa Encanto 位于 Hacienda Pinilla 的 Los Malinches 社区。单层布局设三间卧室、三间全卫和一间客卫。"],
  "Spanish Colonial architectural details and naturally lit interiors frame the indoor and outdoor living areas. The villa has one parking space and access to the community pool.": ["Los detalles coloniales españoles y la luz natural definen los espacios interiores y exteriores. La villa cuenta con un estacionamiento y acceso a la piscina comunitaria.", "Les détails coloniaux espagnols et la lumière naturelle caractérisent les espaces de vie intérieurs et extérieurs. La villa dispose d’une place de stationnement et d’un accès à la piscine commune.", "西班牙殖民风格的建筑细节和自然采光贯穿室内外生活空间。别墅配有一个车位，可使用社区泳池。"],
  "A 2,224.53 m² residential lot in Las Brisas for a custom home within Hacienda Pinilla.": ["Lote residencial de 2.224,53 m² en Las Brisas para diseñar y construir una casa a medida en Hacienda Pinilla.", "Terrain résidentiel de 2 224,53 m² à Las Brisas, pour une maison sur mesure au sein d’Hacienda Pinilla.", "Hacienda Pinilla 的 Las Brisas 社区内，面积 2,224.53 平方米的住宅用地，适合定制建房。"],
  "2,224.53 m² · 23,950 sq ft": ["2.224,53 m² · 23.950 pies²", "2 224,53 m² · 23 950 pi²", "2,224.53 平方米 · 23,950 平方英尺"],
  "This Las Brisas homesite offers room to plan outdoor living areas, gardens and a private residence, subject to applicable community and building requirements.": ["Este lote en Las Brisas ofrece espacio para proyectar una residencia privada, jardines y áreas al aire libre, sujeto a las normas de construcción y de la comunidad.", "Ce terrain à Las Brisas offre de l’espace pour concevoir une résidence privée, des jardins et des espaces extérieurs, sous réserve des règles de construction et de copropriété applicables.", "Las Brisas 这处地块提供空间规划私人住宅、花园和户外生活区，具体须遵守适用的社区及建筑规范。"],
  "The community features a playground, basketball court, skate park and outdoor fitness area. Ask Marqués to confirm availability, dimensions and the applicable building guidelines.": ["La comunidad cuenta con parque infantil, cancha de baloncesto, parque de patinaje y área de ejercicio al aire libre. Consulte a Marqués para confirmar disponibilidad, dimensiones y normas de construcción.", "La communauté dispose d’une aire de jeux, d’un terrain de basket, d’un skatepark et d’un espace de remise en forme en plein air. Contactez Marqués pour vérifier la disponibilité, les dimensions et les règles de construction.", "社区设有儿童游乐场、篮球场、滑板公园和户外健身区。请联系 Marqués 核实地块供应情况、尺寸和适用建筑规范。"],
  "Community": ["Comunitaria", "Commune", "社区"],
  "COMMUNITY": ["COMUNIDAD", "COMMUNAUTÉ", "社区"],
  "Homesite": ["Lote residencial", "Terrain résidentiel", "住宅地块"],
  "0.56 acres": ["0,56 acres", "0,56 acre", "0.56 英亩"],
  "2,224.53 m²": ["2.224,53 m²", "2 224,53 m²", "2,224.53 平方米"],
  "A furnished contemporary residence in Coralis with two independent guest suites and easy access to Playa Avellanas.": ["Residencia contemporánea amueblada en Coralis, con dos suites independientes para invitados y cerca de Playa Avellanas.", "Résidence contemporaine meublée à Coralis, avec deux suites indépendantes pour les invités, à proximité de Playa Avellanas.", "这栋位于 Coralis 的现代住宅配备家具，设有两间独立客用套房，毗邻阿韦利亚纳斯海滩。"],
  "Fully furnished · 2 independent guest suites · private office": ["Totalmente amueblada · 2 suites independientes para invitados · oficina privada", "Entièrement meublée · 2 suites indépendantes pour les invités · bureau privé", "家具齐全 · 2 间独立客用套房 · 私人书房"],
  "Full-height glazing connects the living areas to the landscaped grounds. Each guest suite has its own sitting area, kitchenette and bathroom.": ["Los ventanales de piso a techo conectan las áreas sociales con los jardines. Cada suite de invitados tiene sala, cocina pequeña y baño propios.", "Les baies vitrées toute hauteur relient les pièces de vie au jardin. Chaque suite d’invités dispose d’un salon, d’une kitchenette et d’une salle de bains.", "落地窗将起居空间与庭园相连。每间客用套房都配有独立起居区、小厨房和浴室。"],
  "The main home has a primary suite, an additional bedroom and an office upstairs. Coralis is a community of 26 residences with a clubhouse reserved for residents.": ["En la planta alta de la casa principal hay una suite principal, otro dormitorio y una oficina. Coralis reúne 26 residencias y cuenta con una casa club reservada para sus residentes.", "À l’étage de la maison principale se trouvent la suite principale, une autre chambre et un bureau. Coralis compte 26 résidences et un club-house réservé aux résidents.", "主宅楼上设有主卧套房、另一间卧室和书房。Coralis 社区共有 26 处住宅，并设有住户专用会所。"],
  "INDEPENDENT GUEST SUITES": ["SUITES INDEPENDIENTES PARA INVITADOS", "SUITES D’INVITÉS INDÉPENDANTES", "独立客用套房"],
  "Two side-by-side villas in Hacienda Pinilla, with separate living spaces and access to a community pool and gym.": ["Dos villas contiguas en Hacienda Pinilla, con espacios de vida independientes y acceso a piscina y gimnasio comunitarios.", "Deux villas côte à côte à Hacienda Pinilla, avec des espaces de vie indépendants et accès à la piscine et à la salle de sport de la communauté.", "Hacienda Pinilla 内两栋并排别墅，各有独立起居空间，可使用社区泳池和健身房。"],
  "3-bedroom villa + 2-bedroom villa · 3,877 sq ft combined": ["Villa de 3 dormitorios + villa de 2 dormitorios · 3.877 pies² en total", "Villa de 3 chambres + villa de 2 chambres · 3 877 pi² au total", "3 卧别墅 + 2 卧别墅 · 合计 3,877 平方英尺"],
  "The first villa has 3 bedrooms, 3 full bathrooms and a powder room across 2,284 sq ft. The second has 2 bedrooms, 2 full bathrooms and a powder room across 1,593 sq ft.": ["La primera villa tiene 3 dormitorios, 3 baños completos y un medio baño en 2.284 pies². La segunda tiene 2 dormitorios, 2 baños completos y un medio baño en 1.593 pies².", "La première villa de 2 284 pi² compte 3 chambres, 3 salles de bains et un WC séparé. La seconde, de 1 593 pi², compte 2 chambres, 2 salles de bains et un WC séparé.", "第一栋别墅面积为 2,284 平方英尺，设 3 间卧室、3 间全卫和 1 间客卫。第二栋面积为 1,593 平方英尺，设 2 间卧室、2 间全卫和 1 间客卫。"],
  "The two-villa layout provides separate space for family and guests. The gated community has a swimming pool, gym and tropical gardens.": ["La distribución permite alojar a familiares e invitados en espacios separados. La comunidad cerrada cuenta con piscina, gimnasio y jardines tropicales.", "Les deux villas offrent des espaces distincts pour la famille et les invités. La communauté fermée comprend une piscine, une salle de sport et des jardins tropicaux.", "双别墅布局可为家人和宾客提供各自的空间。封闭式社区内设有泳池、健身房和热带花园。"],
  "VILLAS INCLUDED": ["VILLAS INCLUIDAS", "VILLAS INCLUSES", "包含别墅"],
  "A 2,465 m² beachfront homesite in Coralis, near Playa Avellanas, with views of the Pacific.": ["Lote frente al mar de 2.465 m² en Coralis, cerca de Playa Avellanas, con vistas al Pacífico.", "Terrain de 2 465 m² en bord de mer à Coralis, près de Playa Avellanas, avec vue sur le Pacifique.", "Coralis 社区内一块 2,465 平方米的临海住宅用地，靠近阿韦利亚纳斯海滩，坐拥太平洋海景。"],
  "2,465 m² · beachfront · residents’ clubhouse": ["2.465 m² · frente al mar · casa club para residentes", "2 465 m² · bord de mer · club-house des résidents", "2,465 平方米 · 紧邻海滩 · 住户专用会所"],
  "This parcel sits directly on the beachfront in Coralis. The community has a beachfront clubhouse reserved for residents.": ["El terreno se ubica directamente frente a la playa en Coralis. La comunidad cuenta con una casa club frente al mar reservada para residentes.", "Ce terrain se trouve directement en bord de plage à Coralis. La communauté dispose d’un club-house en bord de mer réservé aux résidents.", "该地块位于 Coralis 海滩前沿。社区设有住户专用的海滨会所。"],
  "Marqués can coordinate a private review of the parcel and confirm the applicable coastal, community and building requirements for a proposed residence.": ["Marqués puede coordinar una revisión privada del terreno y confirmar los requisitos costeros, comunitarios y constructivos aplicables al proyecto de vivienda.", "Marqués peut coordonner un examen privé du terrain et confirmer les règles côtières, communautaires et de construction applicables à un projet de résidence.", "Marqués 可协调私下审阅该地块，并确认拟建住宅适用的海岸、社区和建筑要求。"],
  "2,465 m²": ["2.465 m²", "2 465 m²", "2,465 平方米"]
}

const index: Record<Exclude<Locale, "en">, number> = { es: 0, fr: 1, "zh-cn": 2 }

export function pinillaText(message: string, locale: Locale): string {
  if (locale === "en") return message
  const translations = messages[message]
  if (!translations) return message
  return translations[index[locale]]
}

export function pinillaImageAlt(name: string, imageIndex: number, locale: Locale): string {
  return `${name} · ${pinillaText("Property photograph", locale)} ${imageIndex + 1}`
}

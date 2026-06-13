export interface Destination {
  id: string;
  name: string;
  country: string;
  countryCode: string; // flag emoji or ISO
  flag: string;
  category: 'Beach' | 'Mountain' | 'City' | 'Cultural';
  bestSeason: string;
  avgDailyBudgetUSD: number;
  vibeTags: string[];
  topAttractions: string[];
  transport: string;
  language: string;
  currency: string;
  image: string; // CSS gradient class
  emoji: string;
  description: string;
}

export const destinations: Destination[] = [
  // --- BEACH INDIAN ---
  {
    id: 'goa',
    name: 'Goa',
    country: 'India',
    countryCode: 'IN',
    flag: '🇮🇳',
    category: 'Beach',
    bestSeason: 'November to February',
    avgDailyBudgetUSD: 45,
    vibeTags: ['Party', 'Seafood', 'Relaxed', 'Water Sports'],
    topAttractions: [
      'Calangute Beach sunset',
      'Basilica of Bom Jesus',
      'Dudhsagar Waterfalls trek',
      'Anjuna Flea Market',
      'Spice Plantation tour'
    ],
    transport: 'Scooters, local taxis, auto rickshaws',
    language: 'Konkani, English, Hindi',
    currency: 'INR (₹)',
    image: 'linear-gradient(135deg, #0ee7b9 0%, #10b981 100%)',
    emoji: '🏖️',
    description: 'A pocket-sized paradise of sun, sand, and seafood on the west coast, blending Portuguese colonial heritage with lively beach vibes.'
  },
  {
    id: 'andaman',
    name: 'Andaman Islands',
    country: 'India',
    countryCode: 'IN',
    flag: '🇮🇳',
    category: 'Beach',
    bestSeason: 'October to May',
    avgDailyBudgetUSD: 70,
    vibeTags: ['Scuba Diving', 'Exotic', 'Nature', 'Honeymoon'],
    topAttractions: [
      'Radhanagar Beach',
      'Cellular Jail light show',
      'Havelock Island Reefs',
      'Baratang Island Caves',
      'Neil Island snorkeling'
    ],
    transport: 'Ferries, speedboats, private cabs',
    language: 'Hindi, Bengali, English',
    currency: 'INR (₹)',
    image: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
    emoji: '🏝️',
    description: 'An idyllic turquoise archipelago in the Bay of Bengal, famous for pristine coral reefs, rainforests, and snorkeling hubs.'
  },
  {
    id: 'pondicherry',
    name: 'Pondicherry',
    country: 'India',
    countryCode: 'IN',
    flag: '🇮🇳',
    category: 'Beach',
    bestSeason: 'October to February',
    avgDailyBudgetUSD: 35,
    vibeTags: ['French', 'Cafes', 'Spiritual', 'Bicycles'],
    topAttractions: [
      'Auroville Matrimandir',
      'Promenade Beach stroll',
      'White Town French villas',
      'Paradise Beach ferry',
      'Sri Aurobindo Ashram'
    ],
    transport: 'Bicycles, rental mopeds, auto rickshaws',
    language: 'Tamil, French, English',
    currency: 'INR (₹)',
    image: 'linear-gradient(135deg, #2ae0c8 0%, #00a896 100%)',
    emoji: '🐚',
    description: 'A charming seaside French-flavoured town showcasing bright yellow colonial facades, quiet cobblestone lanes, and spiritual sanctuaries.'
  },
  {
    id: 'kerala',
    name: 'Kerala',
    country: 'India',
    countryCode: 'IN',
    flag: '🇮🇳',
    category: 'Beach',
    bestSeason: 'September to March',
    avgDailyBudgetUSD: 40,
    vibeTags: ['Backwaters', 'Ayurveda', 'Houseboats', 'Nature'],
    topAttractions: [
      'Alappuzha Houseboat cruise',
      'Varkala cliffside beach',
      'Kochi Chinese Fishing Nets',
      'Munnar Tea Hills',
      'Periyar Wildlife sanctuary'
    ],
    transport: 'Ferries, pre-booked cars, trains',
    language: 'Malayalam, English',
    currency: 'INR (₹)',
    image: 'linear-gradient(135deg, #34d399 0%, #059669 100%)',
    emoji: '🛶',
    description: 'Known as God’s Own Country, offering a sublime network of tranquil backwater canals, spice hills, and dramatic cliffside ocean vistas.'
  },

  // --- BEACH INTERNATIONAL ---
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    countryCode: 'ID',
    flag: '🇮🇩',
    category: 'Beach',
    bestSeason: 'April to October',
    avgDailyBudgetUSD: 55,
    vibeTags: ['Yoga', 'Surfing', 'Temples', 'Nightlife'],
    topAttractions: [
      'Ubud Monkey Forest',
      'Uluwatu Temple sunset cliff',
      'Tegallalang Rice Terraces',
      'Seminyak Beach clubs',
      'Mount Batur sunrise trek'
    ],
    transport: 'Scooter rentals, Gojek/Grab apps, private drivers',
    language: 'Indonesian, Balinese, English',
    currency: 'IDR (Rp)',
    image: 'linear-gradient(135deg, #4ade80 0%, #14532d 100%)',
    emoji: '🌴',
    description: 'The Island of the Gods, blending vibrant nightlife, tropical surf breakers, volcanic landscapes, and zen terrace sanctuaries.'
  },
  {
    id: 'maldives',
    name: 'Maldives',
    country: 'Maldives',
    countryCode: 'MV',
    flag: '🇲🇻',
    category: 'Beach',
    bestSeason: 'November to April',
    avgDailyBudgetUSD: 280,
    vibeTags: ['Luxury', 'Resorts', 'Overwater Villas', 'Coral'],
    topAttractions: [
      'Private Sandbank picnic',
      'Snorkeling with Manta Rays',
      'Undersea restaurant dining',
      'Male local markets',
      'Dolphin sunset cruise'
    ],
    transport: 'Seaplanes, speedboats, luxury yachts',
    language: 'Dhivehi, English',
    currency: 'MVR (Rf)',
    image: 'linear-gradient(135deg, #06b6d4 0%, #047857 100%)',
    emoji: '🌅',
    description: 'A dazzling garland of low-lying coral islands offering premier overwater villas, glowing night waters, and unforgettable diving spots.'
  },
  {
    id: 'santorini',
    name: 'Santorini',
    country: 'Greece',
    countryCode: 'GR',
    flag: '🇬🇷',
    category: 'Beach',
    bestSeason: 'May to October',
    avgDailyBudgetUSD: 160,
    vibeTags: ['Sunsets', 'Romantic', 'Architecture', 'Wine'],
    topAttractions: [
      'Oia sunset viewpoints',
      'Fira-Oia caldera walk',
      'Red Beach volcanic sands',
      'Akrotiri Minoan ruins',
      'Santo Wines tasting'
    ],
    transport: 'ATVs, public buses, rental cars',
    language: 'Greek, English',
    currency: 'EUR (€)',
    image: 'linear-gradient(135deg, #3b82f6 0%, #1e3a8a 100%)',
    emoji: '🇬🇷',
    description: 'Iconic Greek island boasting whitewashed cave hotels, bright blue church domes, dramatic cliffs, and world-famous caldera sunsets.'
  },

  // --- MOUNTAIN INDIAN ---
  {
    id: 'manali',
    name: 'Manali',
    country: 'India',
    countryCode: 'IN',
    flag: '🇮🇳',
    category: 'Mountain',
    bestSeason: 'October to June',
    avgDailyBudgetUSD: 38,
    vibeTags: ['Snow', 'Cafes', 'Trekking', 'Paragliding'],
    topAttractions: [
      'Solang Valley skiing',
      'Rohtang Pass views',
      'Hadimba Temple',
      'Old Manali cafes',
      'Jogini Waterfalls hike'
    ],
    transport: 'Local auto rickshaws, travel buses, cabs',
    language: 'Hindi, Pahari, English',
    currency: 'INR (₹)',
    image: 'linear-gradient(135deg, #93c5fd 0%, #1e40af 100%)',
    emoji: '🏔️',
    description: 'Nestled in the Beas Valley, Manali is a gateway to adventure sports, rustic old town cafes, and high altitude panoramic snow mountain views.'
  },
  {
    id: 'ladakh',
    name: 'Ladakh',
    country: 'India',
    countryCode: 'IN',
    flag: '🇮🇳',
    category: 'Mountain',
    bestSeason: 'June to September',
    avgDailyBudgetUSD: 60,
    vibeTags: ['Monasteries', 'Cold Desert', 'Motorbiking', 'Lakes'],
    topAttractions: [
      'Pangong Tso color-shifting lake',
      'Kardhung La pass',
      'Diskit Monastery',
      'Nubra Valley camel ride',
      'Magnetic Hill anomaly'
    ],
    transport: 'Enfield motorcycles, robust 4X4 cabs',
    language: 'Ladakhi, Tibetan, Hindi, English',
    currency: 'INR (₹)',
    image: 'linear-gradient(135deg, #38bdf8 0%, #0369a1 100%)',
    emoji: '🗻',
    description: 'A rugged mountain kingdom of fluttering prayer flags, colossal cold deserts, turquoise lakes, and ancient cliffside monasteries.'
  },
  {
    id: 'kashmir',
    name: 'Kashmir',
    country: 'India',
    countryCode: 'IN',
    flag: '🇮🇳',
    category: 'Mountain',
    bestSeason: 'March to October',
    avgDailyBudgetUSD: 50,
    vibeTags: ['Houseboats', 'Gondola', 'Tulips', 'Scenic'],
    topAttractions: [
      'Gulmarg Gondola skiing',
      'Dal Lake Shikara ride',
      'Pahalgam Betaab Valley',
      'Srinagar Shalimar Gardens',
      'Sonamarg glaciers'
    ],
    transport: 'Shikara boats, localized tourist taxis',
    language: 'Kashmiri, Urdu, Hindi, English',
    currency: 'INR (₹)',
    image: 'linear-gradient(135deg, #67e8f9 0%, #0891b2 100%)',
    emoji: '🏔️',
    description: 'Known as "Paradise on Earth", Kashmir offers lush alpine valleys, floating shikara rides on Dal Lake, and snow-laden high pistes.'
  },
  {
    id: 'spiti',
    name: 'Spiti Valley',
    country: 'India',
    countryCode: 'IN',
    flag: '🇮🇳',
    category: 'Mountain',
    bestSeason: 'June to September',
    avgDailyBudgetUSD: 40,
    vibeTags: ['Off-Road', 'Isolation', 'Tibetan', 'Fossils'],
    topAttractions: [
      'Key Monastery fortress',
      'Chandratal crescent lake',
      'Hikkim world highest post-office',
      'Pin Valley wildlife park',
      'Dhankar Monastery cliffs'
    ],
    transport: 'Shared state utility buses, SUVs',
    language: 'Spitian, Hindi, Tibetan',
    currency: 'INR (₹)',
    image: 'linear-gradient(135deg, #7dd3fc 0%, #1e293b 100%)',
    emoji: '❄️',
    description: 'A striking high-altitude Himalayan valley and cold desert, characterized by Tibetan Buddhist landmarks, fossil beds, and deep canyons.'
  },
  {
    id: 'darjeeling',
    name: 'Darjeeling',
    country: 'India',
    countryCode: 'IN',
    flag: '🇮🇳',
    category: 'Mountain',
    bestSeason: 'October to May',
    avgDailyBudgetUSD: 35,
    vibeTags: ['Tea Gardens', 'Toy Train', 'Foggy', 'Views'],
    topAttractions: [
      'Tiger Hill Kanchenjunga sunrise',
      'Darjeeling Himalayan Railway',
      'Happy Valley Tea Estate',
      'Ghoom Monastery',
      'Padmaja Zoological park'
    ],
    transport: 'Shared jeeps, narrow-gauge train locomotives',
    language: 'Nepali, Bengali, English',
    currency: 'INR (₹)',
    image: 'linear-gradient(135deg, #a7f3d0 0%, #047857 100%)',
    emoji: '🍵',
    description: 'A mist-wrapped hill station famous for premium tea plantations, narrow-gauge heritage toy trains, and views of Mount Kanchenjunga.'
  },
  {
    id: 'coorg',
    name: 'Coorg',
    country: 'India',
    countryCode: 'IN',
    flag: '🇮🇳',
    category: 'Mountain',
    bestSeason: 'October to March',
    avgDailyBudgetUSD: 38,
    vibeTags: ['Coffee', 'Waterfalls', 'Elephant', 'Trek'],
    topAttractions: [
      'Abbey Falls cascade',
      'Raja Seat sunset garden',
      'Nagarhole National Park',
      'Namdroling Golden Temple',
      'Tadiandamol Peak climb'
    ],
    transport: 'Self-driven cars, auto rickshaws',
    language: 'Kannada, Kodava, English',
    currency: 'INR (₹)',
    image: 'linear-gradient(135deg, #34d399 0%, #1f2937 100%)',
    emoji: '☕',
    description: 'The "Scotland of India," rich with thick aromatic coffee plantations, cascading waterfalls, mist-shrouded peaks, and Tibetan Buddhist shrines.'
  },

  // --- MOUNTAIN INTERNATIONAL ---
  {
    id: 'switzerland',
    name: 'Switzerland (Interlaken)',
    country: 'Switzerland',
    countryCode: 'CH',
    flag: '🇨🇭',
    category: 'Mountain',
    bestSeason: 'June to August / December to March',
    avgDailyBudgetUSD: 240,
    vibeTags: ['Alps', 'Trains', 'Skiing', 'Chocolate'],
    topAttractions: [
      'Jungfraujoch - Top of Europe',
      'Lake Brienz cruise',
      'Lauterbrunnen 72 Waterfalls',
      'Harder Kulm panorama deck',
      'Grindelwald First adventure walks'
    ],
    transport: 'SBB Rail system, cable cars, mountain cogwheels',
    language: 'German, French, Swiss-German, English',
    currency: 'CHF',
    image: 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)',
    emoji: '🏔️',
    description: 'A surreal landscape of alpine meadows, dramatic mountain lakes, high cable cars, paragliding, and premium chocolate boutiques.'
  },
  {
    id: 'iceland',
    name: 'Iceland (Reykjavik)',
    country: 'Iceland',
    countryCode: 'IS',
    flag: '🇮🇸',
    category: 'Mountain',
    bestSeason: 'September to March (Aurora) / June to August',
    avgDailyBudgetUSD: 190,
    vibeTags: ['Aurora', 'Geysers', 'Glaciers', 'Waterfalls'],
    topAttractions: [
      'Blue Lagoon hot springs',
      'Gulfoss Waterfall',
      'Skogafoss black beach trek',
      'Strokkur active Geysers',
      'Northern Lights cruise'
    ],
    transport: 'Rental cars, organized 4x4 camper vans',
    language: 'Icelandic, English',
    currency: 'ISK (kr)',
    image: 'linear-gradient(135deg, #6366f1 0%, #4338ca 100%)',
    emoji: '🌌',
    description: 'A land of fire and ice where active hot geysers, enormous glaciers, volcanic hot springs, and winter Aurora Borealis glow.'
  },

  // --- CITY INDIAN ---
  {
    id: 'delhi',
    name: 'Delhi',
    country: 'India',
    countryCode: 'IN',
    flag: '🇮🇳',
    category: 'City',
    bestSeason: 'October to March',
    avgDailyBudgetUSD: 30,
    vibeTags: ['Metro', 'Bazaars', 'Street Food', 'Monuments'],
    topAttractions: [
      'Red Fort museum complex',
      'Qutub Minar historic tower',
      'Chandni Chowk food walk',
      'Lotus Temple gardens',
      'Humayun Tomb architecture'
    ],
    transport: 'Delhi Metro system, cabs, auto-rickshaws',
    language: 'Hindi, Punjabi, English',
    currency: 'INR (₹)',
    image: 'linear-gradient(135deg, #fbbf24 0%, #78350f 100%)',
    emoji: '🏛️',
    description: 'A massive historic metropolis blending crowded wholesale medieval spice markets, elegant monument gardens, and rapid transit lines.'
  },

  // --- CITY INTERNATIONAL ---
  {
    id: 'bangkok',
    name: 'Bangkok',
    country: 'Thailand',
    countryCode: 'TH',
    flag: '🇹🇭',
    category: 'City',
    bestSeason: 'November to February',
    avgDailyBudgetUSD: 50,
    vibeTags: ['Temples', 'Street Food', 'Shopping', 'Nightlife'],
    topAttractions: [
      'The Grand Palace complex',
      'Wat Arun Temple of Dawn',
      'Chatuchak Weekend Market',
      'Chao Phraya River express boat',
      'Khao San Road backpacker alley'
    ],
    transport: 'BTS Skytrain, MRT subway, Grab, Tuk-tuks',
    language: 'Thai, English',
    currency: 'THB (฿)',
    image: 'linear-gradient(135deg, #f59e0b 0%, #b45309 100%)',
    emoji: '🇹🇭',
    description: 'A high-energy metropolitan canvas blending ornate golden shrines, spicy streetside wok dining, and busy canal corridors.'
  },
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'UAE',
    countryCode: 'AE',
    flag: '🇦🇪',
    category: 'City',
    bestSeason: 'November to March',
    avgDailyBudgetUSD: 140,
    vibeTags: ['Luxury', 'Skyscrapers', 'Desert', 'Shopping'],
    topAttractions: [
      'Burj Khalifa observatory',
      'Dubai Mall aquarium',
      'Desert Safari & Dune bashing',
      'Palm Jumeirah monorail',
      'Marina Yacht cruise'
    ],
    transport: 'Dubai Metro, Careem taxi services, monorail',
    language: 'Arabic, English, Hindi',
    currency: 'AED',
    image: 'linear-gradient(135deg, #f59e0b 0%, #1e1b4b 100%)',
    emoji: '🏙️',
    description: 'A glittering futuristic jewel in the sand, combining hyper-skyscrapers, climate-controlled malls, and dramatic desert safaris.'
  },
  {
    id: 'singapore',
    name: 'Singapore',
    country: 'Singapore',
    countryCode: 'SG',
    flag: '🇸🇬',
    category: 'City',
    bestSeason: 'Year-round',
    avgDailyBudgetUSD: 110,
    vibeTags: ['Clean', 'Futuristic', 'Food Courts', 'Botanical'],
    topAttractions: [
      'Gardens by the Bay domes',
      'Marina Bay Sands deck',
      'Sentosa Island beaches',
      'Chinatown hawker stalls',
      'Universal Studios Singapore'
    ],
    transport: 'MRT train lines, SBS City buses, Grab cabs',
    language: 'English, Mandarin, Malay, Tamil',
    currency: 'SGD ($)',
    image: 'linear-gradient(135deg, #ec4899 0%, #9d174d 100%)',
    emoji: '🦁',
    description: 'A dazzlingly green, ultra-modern city-state hosting massive indoor cloud forests, hawker food courts, and clean transit networks.'
  },
  {
    id: 'london',
    name: 'London',
    country: 'United Kingdom',
    countryCode: 'GB',
    flag: '🇬🇧',
    category: 'City',
    bestSeason: 'June to August / December (Holiday)',
    avgDailyBudgetUSD: 180,
    vibeTags: ['History', 'Museums', 'Parks', 'Theatre'],
    topAttractions: [
      'British Museum artifacts',
      'Tower Bridge & Tower of London',
      'London Eye view capsule',
      'Westminster Abbey sights',
      'Hyde Park boat rent'
    ],
    transport: 'Underground Tube, double-decker red buses',
    language: 'English',
    currency: 'GBP (£)',
    image: 'linear-gradient(135deg, #3b82f6 0%, #ef4444 100%)',
    emoji: '💂',
    description: 'A historic capital along the River Thames, defined by red double-deckers, Royal palaces, sprawling parks, and grand West End theatres.'
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    countryCode: 'JP',
    flag: '🇯🇵',
    category: 'City',
    bestSeason: 'March to May (Cherry Blossom) / Sept to Nov',
    avgDailyBudgetUSD: 130,
    vibeTags: ['Neon', 'Anime', 'Sushi', 'Shrines'],
    topAttractions: [
      'Shibuya Crossing flow',
      'Senso-ji ancient temple',
      'TeamLab Planets digital exhibit',
      'Akihabara electronics strip',
      'Meiji Jingu Shrine forest'
    ],
    transport: 'Tokyo Metro JR lines, Suica smart card',
    language: 'Japanese, English',
    currency: 'JPY (¥)',
    image: 'linear-gradient(135deg, #ec4899 0%, #fda4af 100%)',
    emoji: '🗼',
    description: 'A neon-tinged wonderland bridging ultra-modern robot cafes, crowded crosswalk streams, and serene evergreen imperial shrines.'
  },
  {
    id: 'nyc',
    name: 'New York City',
    country: 'United States',
    countryCode: 'US',
    flag: '🇺🇸',
    category: 'City',
    bestSeason: 'September to November / December (Lights)',
    avgDailyBudgetUSD: 210,
    vibeTags: ['Broadway', 'Skyscrapers', 'Energy', 'Art'],
    topAttractions: [
      'Times Square billboard canyon',
      'Central Park cycling',
      'Empire State Building deck',
      'Statue of Liberty ferry',
      'Metropolitan Museum of Art'
    ],
    transport: 'MTA Subway system, Yellow cabs, walking',
    language: 'English, Spanish',
    currency: 'USD ($)',
    image: 'linear-gradient(135deg, #1e293b 0%, #f59e0b 100%)',
    emoji: '🗽',
    description: 'The City that Never Sleeps, pulsating with Broadway theatre marquees, massive green parks, legendary art institutions, and high skyscrapers.'
  },
  {
    id: 'sydney',
    name: 'Sydney',
    country: 'Australia',
    countryCode: 'AU',
    flag: '🇦🇺',
    category: 'City',
    bestSeason: 'October to April',
    avgDailyBudgetUSD: 150,
    vibeTags: ['Harbour', 'Surfing', 'Opera', 'Coastal'],
    topAttractions: [
      'Sydney Opera House steps',
      'Bondi Beach coastal walk',
      'Sydney Harbour Bridge climb',
      'Darling Harbour cruises',
      'The Rocks historic brick alleys'
    ],
    transport: 'Opal network trains, harbor ferries, light rail',
    language: 'English',
    currency: 'AUD ($)',
    image: 'linear-gradient(135deg, #0284c7 0%, #172554 100%)',
    emoji: '🦘',
    description: 'An oceanside metropolis featuring an iconic harbor sails backdrop, world-class beach surfing breaks, and warm outdoor dining.'
  },

  // --- CULTURAL INDIAN ---
  {
    id: 'jaipur',
    name: 'Jaipur',
    country: 'India',
    countryCode: 'IN',
    flag: '🇮🇳',
    category: 'Cultural',
    bestSeason: 'October to March',
    avgDailyBudgetUSD: 35,
    vibeTags: ['Palaces', 'Bazaars', 'Forts', 'Heritage'],
    topAttractions: [
      'Hawa Mahal Lattice façade',
      'Amber Fort elephant vistas',
      'City Palace royal galleries',
      'Jantar Mantar sun instruments',
      'Johari Bazaar gemstone shopping'
    ],
    transport: 'E-rickshaws, city auto rickshaws, local cabs',
    language: 'Hindi, Rajasthani, English',
    currency: 'INR (₹)',
    image: 'linear-gradient(135deg, #f43f5e 0%, #bea5a5 100%)',
    emoji: '🕌',
    description: 'The Pink City of Rajasthan, radiating pink-painted sandstone architecture, majestic hilltop forts, and intricate gemstone jewel craft markets.'
  },
  {
    id: 'udaipur',
    name: 'Udaipur',
    country: 'India',
    countryCode: 'IN',
    flag: '🇮🇳',
    category: 'Cultural',
    bestSeason: 'September to March',
    avgDailyBudgetUSD: 40,
    vibeTags: ['Lakes', 'Palaces', 'Romantic', 'Puppets'],
    topAttractions: [
      'Lake Pichola boat cruise',
      'City Palace museum tunnels',
      'Sajjangarh Monsoon Palace',
      'Jag Mandir island estate',
      'Bagore ki Haveli folk dances'
    ],
    transport: 'Auto rickshaws, narrow lane walk, motorboat',
    language: 'Hindi, Rajasthani, English',
    currency: 'INR (₹)',
    image: 'linear-gradient(135deg, #fb7185 0%, #fda4af 100%)',
    emoji: '🏰',
    description: 'The Venice of the East, famed for shimmering lakes, palace-laden islands, royal puppet workshops, and floating dining balconies.'
  },
  {
    id: 'rishikesh',
    name: 'Rishikesh',
    country: 'India',
    countryCode: 'IN',
    flag: '🇮🇳',
    category: 'Cultural',
    bestSeason: 'September to November / March to May',
    avgDailyBudgetUSD: 28,
    vibeTags: ['Yoga', 'Ganges', 'Rafting', 'Spiritual', 'Cafe'],
    topAttractions: [
      'Ganga Aarti sunset rituals',
      'Laxman Jhula suspension walk',
      'Beatles Ashram ruins',
      'River Rafting grade 3 rapids',
      'Neer Garh waterfall trek'
    ],
    transport: 'Foot, shared auto rickshaws, rental scooters',
    language: 'Hindi, Garhwali, English',
    currency: 'INR (₹)',
    image: 'linear-gradient(135deg, #2ae0c8 0%, #1e1b4b 100%)',
    emoji: '🧘',
    description: 'The global Capital of Yoga, set along the emerald Ganges, hosting spiritual bell sound ceremonies, vegan organic cafes, and rapids rafting.'
  },
  {
    id: 'hampi',
    name: 'Hampi',
    country: 'India',
    countryCode: 'IN',
    flag: '🇮🇳',
    category: 'Cultural',
    bestSeason: 'October to February',
    avgDailyBudgetUSD: 30,
    vibeTags: ['Ruins', 'Boulders', 'History', 'Temples'],
    topAttractions: [
      'Virupaksha Temple towers',
      'Stone Chariot at Vittala',
      'Hemakuta Hill sunset bouldering',
      'Coracle boat river ride',
      'Lotus Mahal archways'
    ],
    transport: 'Bicycle rent, local mopeds, auto-rickshaws',
    language: 'Kannada, English, Telugu',
    currency: 'INR (₹)',
    image: 'linear-gradient(135deg, #f59e0b 0%, #1e293b 100%)',
    emoji: '🏛️',
    description: 'An open-air museum of giant boulder hills, whispering ruins of the ancient Vijayanagara Empire, and beautiful carved chariot shrines.'
  },
  {
    id: 'varanasi',
    name: 'Varanasi',
    country: 'India',
    countryCode: 'IN',
    flag: '🇮🇳',
    category: 'Cultural',
    bestSeason: 'October to March',
    avgDailyBudgetUSD: 25,
    vibeTags: ['Mystical', 'Temples', 'Ganges', 'Silk'],
    topAttractions: [
      'Subah-e-Banaras morning boat',
      'Dashashwamedh Ganga Aarti',
      'Banaras Silk weaving walk',
      'Kashi Vishwanath Temple',
      'Sarnath Buddhist relics'
    ],
    transport: 'Cycle-rickshaws, shared autos, walking',
    language: 'Hindi, English',
    currency: 'INR (₹)',
    image: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
    emoji: '🕯️',
    description: 'One of the oldest continuously inhabited cities on Earth, serving as a mesmerizing locus of glowing river oil lamps and mystical chants.'
  },

  // --- CULTURAL INTERNATIONAL ---
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    countryCode: 'FR',
    flag: '🇫🇷',
    category: 'Cultural',
    bestSeason: 'March to May / September to November',
    avgDailyBudgetUSD: 175,
    vibeTags: ['Art', 'Museums', 'Pastries', 'Romantic'],
    topAttractions: [
      'Eiffel Tower sunset lawns',
      'Louvre Museum glass pyramids',
      'Cathédrale Notre-Dame walk',
      'Sainte-Chapelle glowing stained-glass',
      'Montmartre artist squares'
    ],
    transport: 'Paris Métro lines, Velib rental bicycles',
    language: 'French, English',
    currency: 'EUR (€)',
    image: 'linear-gradient(135deg, #3b82f6 0%, #ffffff 50%, #ef4444 100%)',
    emoji: '🗼',
    description: 'The City of Light, synonymous with high cultural art, boutique pastries, river cruises, and magnificent bohemian neighborhoods.'
  },
  {
    id: 'vietnam',
    name: 'Vietnam (Hanoi & Hoi An)',
    country: 'Vietnam',
    countryCode: 'VN',
    flag: '🇻🇳',
    category: 'Cultural',
    bestSeason: 'November to April',
    avgDailyBudgetUSD: 40,
    vibeTags: ['Lanterns', 'Coffee', 'History', 'Riverways'],
    topAttractions: [
      'Hoi An Ancient Bridge',
      'Hanoi Old Quarter streets',
      'Halong Bay karst boat cruise',
      'Train Street coffee sipping',
      'Imperial Citadel of Thang Long'
    ],
    transport: 'Grab scooters, local cyclo transport',
    language: 'Vietnamese, English',
    currency: 'VND (₫)',
    image: 'linear-gradient(135deg, #ef4444 0%, #fda4af 100%)',
    emoji: '🏮',
    description: 'A rich sensory journey defined by candlelit paper lanterns, historic French architecture, and legendary condensed milk coffee.'
  },
  {
    id: 'lisbon',
    name: 'Lisbon',
    country: 'Portugal',
    countryCode: 'PT',
    flag: '🇵🇹',
    category: 'Cultural',
    bestSeason: 'March to May / September to October',
    avgDailyBudgetUSD: 95,
    vibeTags: ['Trams', 'Castles', 'Tapas', 'Oceanic'],
    topAttractions: [
      'Tram 28 historical climb',
      'Belem Tower stone fortifications',
      'Castelo de S. Jorge panorama',
      'Alfam hills fado lounges',
      'Pasteis de Belem bakery'
    ],
    transport: 'Yellow vintage trams, metro, funiculars',
    language: 'Portuguese, English, Spanish',
    currency: 'EUR (€)',
    image: 'linear-gradient(135deg, #10b981 0%, #ef4444 100%)',
    emoji: '🇵🇹',
    description: 'A radiant coastal capital draped over hilly terraces, celebrated for vintage yellow trams, tile-encrusted alleys, and ocean air.'
  }
];

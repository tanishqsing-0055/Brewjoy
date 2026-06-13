import React, { useState, useEffect } from 'react';
import { 
  Plus, Plane, Mail, Trash2, Calendar, MapPin, 
  HelpCircle, CreditCard, Sparkles, Compass, Download, Check,
  Heart, Star, ArrowLeft, ArrowRight, Edit3, SkipForward, Info,
  TrendingUp, Award, Clock, Flame, ChevronRight, CheckSquare, Square,
  Languages, Coins, AlertCircle, RefreshCw, LogOut, CheckCircle2
} from 'lucide-react';
import { Trip, Itinerary, ItineraryDay, Activity } from '../types';
import { destinations, Destination } from './destinations';

interface TripsTabProps {
  displayName: string;
  travelerPersona: string;
}

export default function TripsTab({ displayName, travelerPersona }: TripsTabProps) {
  // Navigation / screen routing states
  // 'home' | 'detail' | 'generator' | 'active'
  const [activeView, setActiveView] = useState<'home' | 'detail' | 'generator' | 'active'>('home');
  const [selectedDest, setSelectedDest] = useState<Destination | null>(null);

  // Home filtering
  const [filterCategory, setFilterCategory] = useState<'All' | 'Beach' | 'Mountain' | 'City' | 'Cultural'>('All');

  // Search keyword inside destinations list
  const [searchQuery, setSearchQuery] = useState('');

  // Wishlist integration (persisted in localStorage)
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const cached = localStorage.getItem('ww_wishlist');
    return cached ? JSON.parse(cached) : [];
  });

  // Current active trip state
  const [activeTrip, setActiveTrip] = useState<any>(() => {
    const cached = localStorage.getItem('ww_active_trip_state');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (err) {
        return null;
      }
    }
    return null;
  });

  // Custom generated drafted plan (not yet started)
  const [currentTripPlan, setCurrentTripPlan] = useState<any>(() => {
    const cached = localStorage.getItem('currentTripPlan');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (err) {
        return null;
      }
    }
    return null;
  });

  // Completed trip logs (persisted in localStorage as requested)
  const [tripHistory, setTripHistory] = useState<any[]>(() => {
    const cached = localStorage.getItem('tripHistory');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (err) {
        return [];
      }
    }
    // Seed some nice placeholder history if empty for first onboarding feel
    return [
      {
        id: 'hist_1',
        destinationName: 'Manali, India',
        country: 'India',
        emoji: '🏔️',
        startDate: '2026-03-10',
        durationDays: 4,
        spentAmount: 180,
        currencySymbol: '₹',
        rating: 5,
        note: 'Completed solang glider, amazing views of snowy Himalayan ranges. Hotel was cozy!',
        placesVisited: ['Solang skiing', 'Hadimba Temple', 'Old Manali cafes']
      },
      {
        id: 'hist_2',
        destinationName: 'Bali, Indonesia',
        country: 'Indonesia',
        emoji: '🌴',
        startDate: '2025-11-20',
        durationDays: 7,
        spentAmount: 390,
        currencySymbol: '$',
        rating: 4,
        note: 'Amazing beach sunsets and delicious tropical smoothie bowls. Taught monkeys to pose for photos!',
        placesVisited: ['Ubud Monkey Forest', 'Tegallalang terracing', 'Seminyak coastline lounge']
      }
    ];
  });

  // User Profile configuration extracted from OnboardingWizard
  const [userProfile, setUserProfile] = useState<any>(() => {
    const cached = localStorage.getItem('ww_user_profile');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (err) {
        return null;
      }
    }
    return null;
  });

  // Expense Logger Spent Amount tracking from explore tab integration
  const [liveSpent, setLiveSpent] = useState<number>(() => {
    const cached = localStorage.getItem('ww_spent');
    return cached ? parseFloat(cached) : 1550;
  });

  // active trip inner viewing day tab state
  const [activeTripViewDay, setActiveTripViewDay] = useState<number>(1);

  // Active edit state inside Active Trip Screen
  const [editingDay, setEditingDay] = useState<number | null>(null);
  const [editedMorningText, setEditedMorningText] = useState('');
  const [editedAfternoonText, setEditedAfternoonText] = useState('');
  const [editedEveningText, setEditedEveningText] = useState('');
  const [editedNightText, setEditedNightText] = useState('');

  // Checkout (after End Trip) overlay inputs
  const [checkoutRating, setCheckoutRating] = useState<number>(5);
  const [checkoutFeedback, setCheckoutFeedback] = useState('');
  const [checkoutStatus, setCheckoutStatus] = useState<boolean>(false);

  // Trigger alert messaging
  const [alertMsg, setAlertMsg] = useState<string | null>(null);
  const [alertType, setAlertType] = useState<'success' | 'info'>('success');

  const showAlert = (msg: string, type: 'success' | 'info' = 'success') => {
    setAlertMsg(msg);
    setAlertType(type);
    setTimeout(() => {
      setAlertMsg(null);
    }, 4500);
  };

  // Sync states to local storage
  useEffect(() => {
    localStorage.setItem('ww_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('tripHistory', JSON.stringify(tripHistory));
  }, [tripHistory]);

  useEffect(() => {
    if (activeTrip) {
      localStorage.setItem('ww_active_trip_state', JSON.stringify(activeTrip));
    } else {
      localStorage.removeItem('ww_active_trip_state');
    }
  }, [activeTrip]);

  useEffect(() => {
    if (currentTripPlan) {
      localStorage.setItem('currentTripPlan', JSON.stringify(currentTripPlan));
    } else {
      localStorage.removeItem('currentTripPlan');
    }
  }, [currentTripPlan]);

  // Handle active spent updates
  useEffect(() => {
    const handleStorageChange = () => {
      const cached = localStorage.getItem('ww_spent');
      if (cached) {
        setLiveSpent(parseFloat(cached));
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Sync profile details if changed elsewhere
  useEffect(() => {
    const stored = localStorage.getItem('ww_user_profile');
    if (stored) {
      try {
        setUserProfile(JSON.parse(stored));
      } catch (e) {}
    }
  }, [activeView]);

  // Wishlist toggle helper
  const handleToggleWishlist = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (wishlist.includes(id)) {
      setWishlist(prev => prev.filter(x => x !== id));
      showAlert('Removed from wishlist!', 'info');
    } else {
      setWishlist(prev => [...prev, id]);
      showAlert('Added to your travel wishlist!', 'success');
    }
  };

  // ---------------------------------------------------------------------------
  // 1. AI ITINERARY GENERATOR RULES (RULE-BASED JS ENGINE, NO API INVOLVED)
  // ---------------------------------------------------------------------------
  const runAIItineraryEngine = (dest: Destination, inputDuration?: string) => {
    // 1. Resolve travel style
    const style: string = (userProfile?.travelStyle || 'cultural').toLowerCase();
    
    // 2. Resolve duration
    let daysNum = 5; // fallback
    const durationToken = inputDuration || userProfile?.tripDuration || '1week';
    if (durationToken === 'weekend') daysNum = 3;
    if (durationToken === '1week') daysNum = 7;
    if (durationToken === '2weeks') daysNum = 14;
    if (durationToken === 'month') daysNum = 30;

    // 3. Resolve budget tier Comfort / Budget / Premium
    const budgetTier = userProfile?.budgetTier || 'Mid-range';

    // Activity generic pools matching exact style preferences
    const poolAdventure = {
      outdoor: [
        'Ziplining across misty valley canopies',
        'Trekking to panoramic high-altitude scenic ridge',
        'Renting a mountain bike to course wild forest loops',
        'Whitewater rapids rafting session with skilled guides',
        'Exploring ancient rock-cut subterranean river tunnels',
        'Daring bungee bridge jump with breathtaking gorge vistas',
        'Off-highway 4x4 sand dune motor safari tracking',
        'Scenic sunset paragliding drift over local hills'
      ],
      food: [
        'Hearty local organic wooden cafe lunch platter',
        'Indulging in spicy roadside charcoal fireside snacks',
        'Traditional village wood-fire slow cooker kettle dinner',
        'Exotic local spice plantation cookout barbecue'
      ],
      rest: [
        'Stargazing around base-camp rustic evening firepit',
        'Deep-tissue physical massage at a cozy hillside lodge',
        'Swinging on oceanfront palm hammocks at scenic shores',
        'Unwinding with herbal tea overlooking sunset ranges'
      ]
    };

    const poolRelaxation = {
      leisure: [
        'Strolling leisurely on serene soft-sand coastal paths',
        'Lounging with an iced local beverage on cushioned sunbeds',
        'Unwinding in calm geothermal hot springs & mineral pools',
        'Participating in sunrise sound-bowl meditation sessions',
        'Meandering through meticulously kept historical greenhouse gardens',
        'Resting in a vintage wicker chair holding a classic travel journal',
        'Gazing at calm watercolor sea horizons with fresh coconut slices'
      ],
      food: [
        'Savoring a lengthy lazy brunch featuring local flaky pastries',
        'Indulging in freshly caught seafood on a waterfront terrace',
        'Enjoying high-tea with sweet tarts at an artisan bakery garden',
        'Traditional low-table family style slow-food dinner'
      ],
      sightseeing: [
        'Browsing local modern art galleries with quiet halls',
        'Scenic coastal boat deck cruise to watch dramatic marine life',
        'Taking a chauffeured vintage car drive across view avenues'
      ]
    };

    const poolCultural = {
      sightseeing: [
        'Walking tour exploring colossal ancient fortress ruins',
        'In-depth study of intricate temple wall carvings',
        'Uncovering secrets in private chambers of the royal palace',
        'Wandering galleries of the city archaeological museum',
        'Inspecting colonial vintage structures and brick monuments',
        'Wandering through a designated UNESCO worldview heritage quarter',
        'Gazing at majestic historic towers and antique clocks'
      ],
      food: [
        'Sampling ancestral dishes passed through multiple generations',
        'Elaborate heritage feast inside historical dining salon',
        'Aromatic local spice sniffing walk and street food tasting',
        'Sipping specialty rose-water tea in historic town bazaars'
      ],
      leisure: [
        'Relaxing quietly under shaded banyans in royal lawn gardens',
        'Strolling colorful lantern-lit old town cobblestone bridges',
        'Attending an traditional sunset classical music performance'
      ]
    };

    const poolFoodie = {
      food: [
        'Morning sensory street food trail crawling market rows',
        'Exclusive premium fine-dining multisensory tasting menu',
        'Intimate hands-on local kitchen cooking masterclass',
        'Chilled organic fruit juice and cold brew coffee sniffing walk',
        'Wok-staged fresh seafood hopping inside night food corners',
        'Traditional clay-pot curry tasting with organic grains',
        'Artisan cheese and local bread pairing in a private cellar'
      ],
      sightseeing: [
        'Roaming rows of fresh, bright local organic spice booths',
        'Photographic stroll of ocean-vessel docks and fish ports',
        'Meandering older quarter alleys draped with flower planters'
      ],
      leisure: [
        'People-watching from a sun-drenched cozy street-side corner cafe',
        'Reading under shaded pergolas in scenic town public commons',
        'Slow river catamaran ferry float as daylight shades pastel'
      ]
    };

    const poolBackpacker = {
      sightseeing: [
        'Participating in an interactive free local city walking tour',
        'Climbing to public peak vistas for majestic free town views',
        'Meandering through colorful street mural painting neighborhoods',
        'Wandering among tranquil historic cemetery gardens and shrines'
      ],
      food: [
        'Snacking on highly affordable authentic street-corner food stalls',
        'Wholesome evening dining with fellow hostel wanderers',
        'Finding humble, busy mom-and-pop local cafes',
        'Renting cheap picnic spreads for public scenic overlook park sessions'
      ],
      transit: [
        'Jumping onto historic local commuter wooden trams and trains',
        'Cruising hidden city channels on a public multi-passenger boat',
        'Renting a cheap vintage gear bike to explore narrow backlanes',
        'Wandering pristine public beaches during coastal low-tide'
      ]
    };

    const poolLuxury = {
      sightseeing: [
        'Exclusive after-hours private guide walk inside heritage fort',
        'Ultra-scenic private helicopter lift or luxury yacht charter',
        'Private curation exhibit at elite contemporary art showroom'
      ],
      food: [
        'Opulent Michelin-star chef table dining experience',
        'Vintage wine & premium barrel tasting at historic estate',
        'Custom curated oceanfront candlelit dining with custom harpist'
      ],
      leisure: [
        'Personalized five-star hotel body rejuvenation wrap & spa',
        'Relaxing in custom private pool cabana with customized service',
        'Bespoke designer-led retail search at prestigious shopping avenues'
      ]
    };

    const days: ItineraryDay[] = [];

    // Helper to pick randomly from array
    const getRandomItem = (arr: string[]) => {
      return arr[Math.floor(Math.random() * arr.length)];
    };

    for (let d = 1; d <= daysNum; d++) {
      const dayActivities: Activity[] = [];

      // Day theme title resolution
      let dayTheme = '';
      if (d === 1) dayTheme = 'Arrival, Check-in & Orientation';
      else if (d === daysNum) dayTheme = 'Final Souvenirs & Farewells';
      else {
        const themePools = [
          'Unveiling Local Coordinates',
          'Deep Scenic Immersion Journey',
          'Vibrant Sensory Discoveries',
          'Secret Neighborhood Pathways',
          'Cultural Crossings & Vistas',
          'Panoramic Horizons Expedition',
          'Historic Echoes Discovery'
        ];
        dayTheme = themePools[(d - 2) % themePools.length];
      }

      // Slot 1: MORNING
      let morningTitle = '';
      let morningDesc = '';
      let morningCost = 'Free';

      if (d === 1) {
        morningTitle = `Welcome to ${dest.name} 👋`;
        morningDesc = `Arrive, locate transport, check into your local ${budgetTier === 'Budget' ? 'guesthouse' : budgetTier === 'Luxury' ? 'premier five-star resort suite' : 'cozy boutique lodging'}. Settle your bags.`;
      } else {
        // Based on Travel Style Ratio
        if (style === 'adventure') {
          morningTitle = `Adventure Sunrise: ${dest.topAttractions[(d - 1) % 5]}`;
          morningDesc = `Launch early to ${dest.topAttractions[(d - 1) % 5]}. ${getRandomItem(poolAdventure.outdoor)}. Equip sturdy walking boots and carry fresh hydration water.`;
          morningCost = budgetTier === 'Budget' ? '$5' : budgetTier === 'Luxury' ? '$110' : '$25';
        } else if (style === 'relaxation') {
          morningTitle = `Leisure Awakening: ${dest.topAttractions[(d - 1) % 5]}`;
          morningDesc = `Enjoy gentle morning light ambient stroll around ${dest.topAttractions[(d - 1) % 5]}. ${getRandomItem(poolRelaxation.leisure)}. Fully soak the peaceful, slow-paced atmosphere.`;
          morningCost = 'Free';
        } else if (style === 'cultural') {
          morningTitle = `Heritage Discovery: ${dest.topAttractions[(d - 1) % 5]}`;
          morningDesc = `Engage in structured historical deep-dive at ${dest.topAttractions[(d - 1) % 5]}. ${getRandomItem(poolCultural.sightseeing)}. Beautiful photo memories.`;
          morningCost = budgetTier === 'Budget' ? '$3' : budgetTier === 'Luxury' ? '$70' : '$15';
        } else if (style === 'foodie') {
          morningTitle = `Aromatic Start: Markets around ${dest.name}`;
          morningDesc = `${getRandomItem(poolFoodie.food)}. Visit legendary spice displays and breakfast spots near ${dest.topAttractions[(d - 1) % 5]}.`;
          morningCost = budgetTier === 'Budget' ? '$4' : budgetTier === 'Luxury' ? '$65' : '$18';
        } else if (style === 'backpacker') {
          morningTitle = `Budget Explorer: ${dest.topAttractions[(d - 1) % 5]}`;
          morningDesc = `${getRandomItem(poolBackpacker.sightseeing)}. Save premium entrance coupons by admiring gorgeous outdoor stone carvings at ${dest.topAttractions[(d - 1) % 5]}.`;
          morningCost = 'Free';
        } else { // Luxury
          morningTitle = `V.I.P. Premiere: ${dest.topAttractions[(d - 1) % 5]}`;
          morningDesc = `${getRandomItem(poolLuxury.sightseeing)}. Private chauffeured greeting to explore ${dest.topAttractions[(d - 1) % 5]} with skip-the-line clearances.`;
          morningCost = '$180';
        }
      }
      dayActivities.push({ time: '09:00 AM', title: morningTitle, desc: morningDesc, cost: morningCost });

      // Slot 2: AFTERNOON
      let afternoonTitle = '';
      let afternoonDesc = '';
      let afternoonCost = 'Free';

      if (d === daysNum) {
        afternoonTitle = `Last Minute Gifts & Pack bags`;
        afternoonDesc = `Roam the local market rows of ${dest.name} to purchase traditional souvenirs, spices, and chocolate. Pack your luggage coordinate maps.`;
        afternoonCost = '$20';
      } else {
        if (style === 'adventure') {
          afternoonTitle = `High Altitude Challenge`;
          afternoonDesc = `${getRandomItem(poolAdventure.outdoor)}. Take on outdoor activity tracks with dynamic elevation changes. High-energy afternoon guaranteed!`;
          afternoonCost = budgetTier === 'Budget' ? '$15' : budgetTier === 'Luxury' ? '$220' : '$45';
        } else if (style === 'relaxation') {
          afternoonTitle = `Scenic Viewpoint Excursion: ${dest.topAttractions[(d + 1) % 5]}`;
          afternoonDesc = `Visit the quiet view overlooks around ${dest.topAttractions[(d + 1) % 5]}. ${getRandomItem(poolRelaxation.sightseeing)}. Bring a polaroid camera or notebook to write notes.`;
          afternoonCost = 'Free';
        } else if (style === 'cultural') {
          afternoonTitle = `UNESCO Deep Dive: ${dest.topAttractions[(d + 1) % 5]}`;
          afternoonDesc = `Visit the mesmerizing complex structures of ${dest.topAttractions[(d + 1) % 5]}. ${getRandomItem(poolCultural.sightseeing)}. Learn historical context of this land.`;
          afternoonCost = budgetTier === 'Budget' ? '$4' : budgetTier === 'Luxury' ? '$95' : '$20';
        } else if (style === 'foodie') {
          afternoonTitle = `Culinary Hands-On: ${dest.topAttractions[(d + 1) % 5]}`;
          afternoonDesc = `Head close to ${dest.topAttractions[(d + 1) % 5]}. Participate on an ${getRandomItem(poolFoodie.food)}. Craft three native curries or desserts with home cooks.`;
          afternoonCost = budgetTier === 'Budget' ? '$12' : budgetTier === 'Luxury' ? '$130' : '$38';
        } else if (style === 'backpacker') {
          afternoonTitle = `Lanes & Commutes traversal`;
          afternoonDesc = `${getRandomItem(poolBackpacker.transit)}. Travel seamlessly on local old-school trains or scooters around the backlanes of ${dest.name}.`;
          afternoonCost = '$2';
        } else { // Luxury
          afternoonTitle = `Plush Personal Retreat`;
          afternoonDesc = `${getRandomItem(poolLuxury.leisure)}. Indulge in an incredibly tranquil bespoke afternoon that melts physical tension completely.`;
          afternoonCost = '$250';
        }
      }
      dayActivities.push({ time: '02:00 PM', title: afternoonTitle, desc: afternoonDesc, cost: afternoonCost });

      // Slot 3: EVENING
      let eveningTitle = '';
      let eveningDesc = '';
      let eveningCost = 'Free';

      if (style === 'adventure') {
        eveningTitle = `Recharge Trail Feast`;
        eveningDesc = `${getRandomItem(poolAdventure.food)}. Dine at a rustic cliff-edge tavern recommended by mountain trackers. Order traditional roasted dishes.`;
        eveningCost = budgetTier === 'Budget' ? '$10' : budgetTier === 'Luxury' ? '$70' : '$22';
      } else if (style === 'relaxation') {
        eveningTitle = `Coastal Sunset Dining`;
        eveningDesc = `${getRandomItem(poolRelaxation.food)}. Bask under magnificent crimson sunset skies while trying freshly rolled breads or seafood specialties.`;
        eveningCost = budgetTier === 'Budget' ? '$12' : budgetTier === 'Luxury' ? '$120' : '$30';
      } else if (style === 'cultural') {
        eveningTitle = `Palace Heritage Banquet`;
        eveningDesc = `${getRandomItem(poolCultural.food)}. Rest your feet by a historical vintage dining hall decorated in traditional wood carvings and brass lamps.`;
        eveningCost = budgetTier === 'Budget' ? '$8' : budgetTier === 'Luxury' ? '$90' : '$25';
      } else if (style === 'foodie') {
        eveningTitle = `Sensory Chef Curation`;
        eveningDesc = `${getRandomItem(poolFoodie.food)}. Gastronomic culinary tasting showcasing amazing ingredients. Deep rich authentic tastes.`;
        eveningCost = budgetTier === 'Budget' ? '$15' : budgetTier === 'Luxury' ? '$190' : '$45';
      } else if (style === 'backpacker') {
        eveningTitle = `Street market Food Crawl`;
        eveningDesc = `${getRandomItem(poolBackpacker.food)}. Try steaming hot savory street pies, fresh broths, and hand-milled wheat pastries in crowded city alleys.`;
        eveningCost = '$4';
      } else { // Luxury
        eveningTitle = `Bespoke Waterfront Table`;
        eveningDesc = `${getRandomItem(poolLuxury.food)}. Dine in a private beach marquee or palace balcony with your dedicated private concierge waiter.`;
        eveningCost = '$300';
      }
      dayActivities.push({ time: '06:00 PM', title: eveningTitle, desc: eveningDesc, cost: eveningCost });

      // Slot 4: NIGHT
      let nightTitle = '';
      let nightDesc = '';
      let nightCost = 'Free';

      if (d === daysNum) {
        nightTitle = `Bon Voyage & Airport Transit ✈️`;
        nightDesc = `Checkout of lodging. Board your pre-arranged airport transit. Cherish the beautiful ${style} memories of ${dest.name}!`;
        nightCost = budgetTier === 'Budget' ? '$5' : budgetTier === 'Luxury' ? '$45' : '$15';
      } else {
        if (style === 'adventure') {
          nightTitle = `Stargazing base camp`;
          nightDesc = `${getRandomItem(poolAdventure.rest)}. Share warm wilderness travel logs and hear interesting folklore beneath twinkling clear sky stars.`;
          nightCost = 'Free';
        } else if (style === 'relaxation') {
          nightTitle = `Zen Sound therapy relaxation`;
          nightDesc = `${getRandomItem(poolRelaxation.leisure)}. Wrap up the day with deep calming warm mineral water baths or cozy aromatherapy bed setups.`;
          nightCost = 'Free';
        } else if (style === 'cultural') {
          nightTitle = `Ancient Folklore Theater`;
          nightDesc = `${getRandomItem(poolCultural.leisure)}. Witness traditional shadow pupetry, fire dancers, or acoustic string recitals that capture local spirits.`;
          nightCost = budgetTier === 'Budget' ? '$5' : budgetTier === 'Luxury' ? '$60' : '$15';
        } else if (style === 'foodie') {
          nightTitle = `Draft Nightcap & River breeze`;
          nightDesc = `${getRandomItem(poolFoodie.leisure)}. End the gourmet day with a slow walk on breezy boardwalks holding warm cardamom-infused spice tea.`;
          nightCost = '$5';
        } else if (style === 'backpacker') {
          nightTitle = `Night Bazaar Navigation`;
          nightDesc = `${getRandomItem(poolBackpacker.sightseeing)}. Explore busy, lively nighttime streets glowing with warm light bulbs. Shop antique coins.`;
          nightCost = 'Free';
        } else { // Luxury
          nightTitle = `Elite Cabana Lounge`;
          nightDesc = `${getRandomItem(poolLuxury.leisure)}. Relaxed luxury in custom plush seating with custom crafted late-night drinks.`;
          nightCost = '$80';
        }
      }
      dayActivities.push({ time: '09:00 PM', title: nightTitle, desc: nightDesc, cost: nightCost });

      days.push({
        dayNumber: d,
        theme: dayTheme,
        activities: dayActivities
      });
    }

    // Wrap Into Itinerary payload
    const draft: Itinerary = {
      title: `${dest.emoji} Custom ${style.toUpperCase()} odyssey in ${dest.name}`,
      summary: `A carefully curated ${daysNum}-day exploration designed to perfectly match your ${style} interests and ${budgetTier} budget tiers. Highlighting pristine locations, native street bites, and unforgettable sightseeing checkpoints.`,
      budgetBreakdown: {
        accommodation: budgetTier === 'Budget' ? `$18/night (Hostel/Homestay)` : budgetTier === 'Luxury' ? `$350/night (Exclusive Luxury Resort)` : `$75/night (Comfort Boutique Hotel)`,
        food: budgetTier === 'Budget' ? `$10/day (Street food & local tables)` : budgetTier === 'Luxury' ? `$120/day (Fine-Dining & Private chefs)` : `$35/day (Cozy Cafes & bistro houses)`,
        activities: budgetTier === 'Budget' ? `$5/day (Free walks & temple steps)` : budgetTier === 'Luxury' ? `$150/day (Private yachts & exclusive locks)` : `$25/day (Buses & standard passes)`,
        transport: budgetTier === 'Budget' ? `$4/day (Shared autos & commuter trains)` : budgetTier === 'Luxury' ? `$60/day (Chauffeured cars & priority boats)` : `$15/day (Scooter rental & local cabs)`
      },
      insiderTips: [
        `Ditch standard crowded schedules — try starting morning loops by 08:00 AM to preserve serenity.`,
        `Rely on the local currency (${dest.currency}) for streetside bakeries and vintage rickshaw tips.`,
        `Always consult native guides before arranging outer terrain trekking. Keep communication active.`
      ],
      days
    };

    return draft;
  };

  // ---------------------------------------------------------------------------
  // 2. STEREOTYPE AI MATCH SUGGESTION LOOPS
  // ---------------------------------------------------------------------------
  const getAISuggestedDestination = (): Destination => {
    if (!userProfile) return destinations[0];
    const style = (userProfile.travelStyle || 'cultural').toLowerCase();
    const userInterests = (userProfile.interests || []).map((x: string) => x.toLowerCase());

    let bestScore = -1;
    let selectedSuggestion = destinations[0];

    destinations.forEach(dest => {
      let score = 0;

      // 1. Primary style category alignment
      if (style === 'adventure' && dest.category === 'Mountain') score += 5;
      if (style === 'relaxation' && dest.category === 'Beach') score += 5;
      if (style === 'cultural' && dest.category === 'Cultural') score += 5;
      if (style === 'foodie' && dest.vibeTags.some(t => t.toLowerCase().includes('food') || t.toLowerCase() === 'seafood' || t.toLowerCase() === 'cafes')) score += 7;
      if (style === 'backpacker' && dest.avgDailyBudgetUSD < 60) score += 5;
      if (style === 'luxury' && dest.avgDailyBudgetUSD > 120) score += 5;

      // 2. Vibe tags matching user interests
      const tagsLower = dest.vibeTags.map(t => t.toLowerCase());
      userInterests.forEach(uInt => {
        // Direct category map
        if (dest.category.toLowerCase() === uInt) score += 4;
        
        // Tag overlap check
        if (tagsLower.includes(uInt)) score += 3;
        else if (tagsLower.some(t => t.includes(uInt) || uInt.includes(t))) score += 1.5;
      });

      // 3. Indian vs International diversity check (Avoid getting stuck on index 0)
      if (dest.name === 'Goa' && style === 'relaxation') score += 1;
      if (dest.name === 'Ladakh' && style === 'adventure') score += 1;
      if (dest.name === 'Paris' && style === 'cultural') score += 1;

      if (score > bestScore) {
        bestScore = score;
        selectedSuggestion = dest;
      }
    });

    return selectedSuggestion;
  };

  const suggestedDestination = getAISuggestedDestination();

  // Filtered array of targets
  const filteredDestinations = destinations.filter(dest => {
    // 1. Category chip logic
    if (filterCategory !== 'All' && dest.category !== filterCategory) return false;
    // 2. Search query logic
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = dest.name.toLowerCase().includes(q);
      const matchCountry = dest.country.toLowerCase().includes(q);
      const matchTags = dest.vibeTags.some(t => t.toLowerCase().includes(q));
      return matchName || matchCountry || matchTags;
    }
    return true;
  });

  // ---------------------------------------------------------------------------
  // 3. EVENT ACTION HANDLERS
  // ---------------------------------------------------------------------------
  
  // Launching the generator screen
  const handleOpenGenerator = (dest: Destination) => {
    // Read cached plan first or generate a fresh one
    const draft = runAIItineraryEngine(dest);
    const planObj = {
      destId: dest.id,
      destinationName: dest.name,
      emoji: dest.emoji,
      durationDays: draft.days.length,
      style: userProfile?.travelStyle || 'Cultural',
      budgetTier: userProfile?.budgetTier || 'Mid-range',
      itinerary: draft
    };
    setCurrentTripPlan(planObj);
    setSelectedDest(dest);
    setActiveView('generator');
  };

  const handleRegeneratePlan = (durationDaysValue: string) => {
    if (!selectedDest) return;
    const draft = runAIItineraryEngine(selectedDest, durationDaysValue);
    const planObj = {
      destId: selectedDest.id,
      destinationName: selectedDest.name,
      emoji: selectedDest.emoji,
      durationDays: draft.days.length,
      style: userProfile?.travelStyle || 'Cultural',
      budgetTier: userProfile?.budgetTier || 'Mid-range',
      itinerary: draft
    };
    setCurrentTripPlan(planObj);
    showAlert('Regenerated a fresh alternative schedule!', 'success');
  };

  // Convert Generator draft or direct card selection into an Active Trip
  const handleStartTrip = (plan: any) => {
    if (!plan) return;

    const budgetBreakdownsSum = userProfile?.dailyBudget ? parseInt(userProfile.dailyBudget.replace(/\D/g, '')) : 150;
    const daysMultiplier = plan.durationDays || plan.days || 5;

    const newActiveState = {
      destId: plan.destId || plan.id,
      destinationName: plan.destinationName || plan.name,
      emoji: plan.emoji,
      durationDays: daysMultiplier,
      currentDay: 1,
      completedSlots: {}, // stores completed states like {'1-morning': true}
      itinerary: plan.itinerary || runAIItineraryEngine(plan),
      startDate: new Date().toISOString().split('T')[0],
      budgetLimit: budgetBreakdownsSum * daysMultiplier,
      initialSpent: liveSpent,
      placesVisited: plan.itinerary?.days?.flatMap((d: any) => d.activities.slice(0, 2).map((a: any) => a.title)) || []
    };

    setActiveTrip(newActiveState);
    setActiveTripViewDay(1);
    setActiveView('active');
    showAlert('Bon Voyage! Your active trip has officially begun.', 'success');
  };

  // Toggle checklist inside Active itinerary daily card
  const handleToggleActiveSlot = (dayNum: number, slotName: string) => {
    if (!activeTrip) return;
    const key = `${dayNum}-${slotName}`;
    const copyCompleted = { ...activeTrip.completedSlots };
    copyCompleted[key] = !copyCompleted[key];
    
    const updated = {
      ...activeTrip,
      completedSlots: copyCompleted
    };
    setActiveTrip(updated);
  };

  // Day navigation controls inside Active screen
  const handleNextDayActive = () => {
    if (!activeTrip) return;
    if (activeTripViewDay < activeTrip.durationDays) {
      setActiveTripViewDay(prev => prev + 1);
    }
  };

  const handlePrevDayActive = () => {
    if (activeTripViewDay > 1) {
      setActiveTripViewDay(prev => prev - 1);
    }
  };

  // Save edit of slots
  const handleOpenEditDay = () => {
    if (!activeTrip) return;
    const dayData = activeTrip.itinerary.days.find((d: any) => d.dayNumber === activeTripViewDay);
    if (!dayData) return;

    setEditingDay(activeTripViewDay);
    setEditedMorningText(dayData.activities[0]?.title || '');
    setEditedAfternoonText(dayData.activities[1]?.title || '');
    setEditedEveningText(dayData.activities[2]?.title || '');
    setEditedNightText(dayData.activities[3]?.title || '');
  };

  const handleSaveEditDay = () => {
    if (!activeTrip || editingDay === null) return;

    const copyItinerary = { ...activeTrip.itinerary };
    const dayIdx = copyItinerary.days.findIndex((d: any) => d.dayNumber === editingDay);
    if (dayIdx !== -1) {
      const copyActivities = [...copyItinerary.days[dayIdx].activities];
      if (copyActivities[0]) copyActivities[0].title = editedMorningText;
      if (copyActivities[1]) copyActivities[1].title = editedAfternoonText;
      if (copyActivities[2]) copyActivities[2].title = editedEveningText;
      if (copyActivities[3]) copyActivities[3].title = editedNightText;
      
      copyItinerary.days[dayIdx].activities = copyActivities;
    }

    setActiveTrip({
      ...activeTrip,
      itinerary: copyItinerary
    });

    setEditingDay(null);
    showAlert('Day schedule modified!', 'success');
  };

  // Skip day progression simply incrementing active view
  const handleSkipDay = () => {
    if (!activeTrip) return;
    if (activeTrip.currentDay < activeTrip.durationDays) {
      const updated = {
        ...activeTrip,
        currentDay: activeTrip.currentDay + 1
      };
      setActiveTrip(updated);
      setActiveTripViewDay(updated.currentDay);
      showAlert('Day advanced without finishing slots.', 'info');
    } else {
      showAlert('You are already on the final day, check-out and end trip!', 'info');
    }
  };

  // Checkout process trigger
  const handleTriggerEndTrip = () => {
    // Show End of Trip summary panel
    setCheckoutRating(5);
    setCheckoutFeedback('');
    setCheckoutStatus(true);
  };

  // Submit and archive Active Trip into standard TripHistory list
  const handleSaveToHistory = () => {
    if (!activeTrip) return;

    const budgetSymbolMap: Record<string, string> = { USD: '$', INR: '₹', EUR: '€', GBP: '£' };
    const preferredSymbol = budgetSymbolMap[userProfile?.currency || 'USD'] || '$';

    // Calculate completed slots count out of total slots
    let slotsCompletedSum = 0;
    Object.values(activeTrip.completedSlots).forEach((v) => {
      if (v === true) slotsCompletedSum++;
    });

    const calculatedSpent = Math.max(10, Math.round(slotsCompletedSum * 15 + Math.random() * 20));

    // Combine places actually visited
    const placesCollected: string[] = [];
    activeTrip.itinerary.days.forEach((day: any) => {
      day.activities.forEach((act: any) => {
        // Collect checked slots
        const labelKey = `${day.dayNumber}-${act.time.includes('09:00') ? 'morning' : act.time.includes('02:00') ? 'afternoon' : act.time.includes('06:00') ? 'evening' : 'night'}`;
        if (activeTrip.completedSlots[labelKey]) {
          placesCollected.push(act.title.substring(0, 24));
        }
      });
    });

    if (placesCollected.length === 0) {
      placesCollected.push(activeTrip.destinationName + ' local walk');
    }

    const completedAdventuresRecord = {
      id: 'hist_' + Date.now().toString(),
      destinationName: activeTrip.destinationName,
      emoji: activeTrip.emoji,
      startDate: activeTrip.startDate,
      durationDays: activeTrip.durationDays,
      spentAmount: calculatedSpent,
      currencySymbol: preferredSymbol,
      rating: checkoutRating,
      note: checkoutFeedback.trim() || `Amazing ${activeTrip.durationDays} days spent wandering around beautiful tracks. Highly recommended!`,
      placesVisited: placesCollected.slice(0, 4)
    };

    setTripHistory(prev => [completedAdventuresRecord, ...prev]);
    
    // Wipe active state
    setActiveTrip(null);
    setCheckoutStatus(false);
    setActiveView('home');

    showAlert('Adventure logged to history log sheets! Active slot cleared.', 'success');
  };

  // ---------------------------------------------------------------------------
  // 4. HISTORIC STATISTICS ACCUMULATOR
  // ---------------------------------------------------------------------------
  const getWanderStats = () => {
    const totalTripsCount = tripHistory.length;
    let accumulatedJourneyDays = 0;
    let totalSpentUSD = 0;

    tripHistory.forEach(item => {
      accumulatedJourneyDays += item.durationDays;
      // Convert different currencies into abstract metric for standard displays
      let itemCost = item.spentAmount;
      if (item.currencySymbol === '₹') itemCost = Math.round(itemCost / 85);
      if (item.currencySymbol === '€') itemCost = Math.round(itemCost * 1.08);
      if (item.currencySymbol === '£') itemCost = Math.round(itemCost * 1.25);
      totalSpentUSD += itemCost;
    });

    // Calculate consecutive month streak logic
    let currentStreakCount = 1;
    if (tripHistory.length > 0) {
      const datesCollected: string[] = tripHistory
        .map(h => h.startDate)
        .filter(Boolean)
        .map((str: any) => {
          const parts = String(str).split('-');
          return parts[0] + '-' + parts[1]; // Get YYYY-MM
        });

      const uniqueMonths: string[] = Array.from(new Set(datesCollected)).sort().reverse() as string[];
      
      if (uniqueMonths.length >= 1) {
        let streak = 0;
        let lastDate = new Date();
        const currentYearMonth = lastDate.getFullYear() + '-' + String(lastDate.getMonth() + 1).padStart(2, '0');

        let matchedIndex = uniqueMonths.indexOf(currentYearMonth);
        if (matchedIndex === -1) {
          // Check if previous month matches
          const lastMonthDate = new Date();
          lastMonthDate.setMonth(lastMonthDate.getMonth() - 1);
          const prevYearMonth = lastMonthDate.getFullYear() + '-' + String(lastMonthDate.getMonth() + 1).padStart(2, '0');
          matchedIndex = uniqueMonths.indexOf(prevYearMonth);
        }

        if (matchedIndex !== -1) {
          streak = 1;
          for (let i = matchedIndex; i < uniqueMonths.length - 1; i++) {
            const currentParts = uniqueMonths[i].split('-');
            const nextParts = uniqueMonths[i + 1].split('-');

            const currYear = parseInt(currentParts[0]);
            const currMonth = parseInt(currentParts[1]);
            const nextYear = parseInt(nextParts[0]);
            const nextMonth = parseInt(nextParts[1]);

            const diffMonths = (currYear - nextYear) * 12 + (currMonth - nextMonth);
            if (diffMonths === 1) {
              streak++;
            } else if (diffMonths > 1) {
              break;
            }
          }
        }
        currentStreakCount = streak > 0 ? streak : 1;
      }
    }

    return {
      trips: totalTripsCount,
      days: accumulatedJourneyDays,
      spent: totalSpentUSD,
      streak: currentStreakCount
    };
  };

  const cumulativeStats = getWanderStats();

  return (
    <div className="space-y-8 animate-fade-in font-sans relative">
      
      {/* Toast alert system block */}
      {alertMsg && (
        <div className={`fixed bottom-5 right-5 p-4 rounded-xl flex items-center gap-3 text-xs font-bold shadow-xl border z-50 animate-slide-in ${
          alertType === 'success' 
            ? 'bg-emerald-950/90 text-emerald-250 border-emerald-500/20' 
            : 'bg-[#1A1A2E]/90 text-cyan-200 border-cyan-500/20'
        }`}>
          <CheckCircle2 className="w-4 h-4 text-[#14B8A6] animate-pulse" />
          <span>{alertMsg}</span>
        </div>
      )}

      {/* -----------------------------------------------------------------------
          ACTIVE TRIP TOP RESUME BANNER IN THE HEADER IF EXISTS
          ----------------------------------------------------------------------- */}
      {activeTrip && activeView !== 'active' && (
        <div 
          onClick={() => {
            setActiveTripViewDay(activeTrip.currentDay);
            setActiveView('active');
          }}
          className="bg-gradient-to-r from-[#1A1A2E] to-[#0e3a34] text-white p-4 rounded-xl border border-[#14B8A6]/30 shadow-lg flex items-center justify-between cursor-pointer transform hover:scale-[1.006] transition-all"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#14B8A6]/10 border border-[#14B8A6]/30 rounded-lg flex items-center justify-center text-xl">
              {activeTrip.emoji || '✈️'}
            </div>
            <div>
              <span className="text-[10px] bg-[#14B8A6] text-white px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                Active Odyssey
              </span>
              <h4 className="font-display font-black text-xs sm:text-sm mt-0.5">
                Exploring {activeTrip.destinationName} — Day {activeTrip.currentDay} of {activeTrip.durationDays}
              </h4>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-[#14B8A6] font-bold">
            <span>Resume Control</span>
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>
      )}

      {/* -----------------------------------------------------------------------
          VIEW CONTAINER 1: TRIPS HOME
          ----------------------------------------------------------------------- */}
      {activeView === 'home' && (
        <div className="space-y-8 animate-fade-in">
          
          {/* Header row search/title block */}
          <div className="bg-white rounded-xl p-6 border border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-sm">
            <div>
              <h2 className="text-2xl font-display font-black text-[#1A1A2E]" id="itit-sec-title">
                Trip Explorer & Planner
              </h2>
              <p className="text-xs text-gray-400 mt-1 font-light">
                Discover curated destinations, review details, and trigger day-by-day rules planners.
              </p>
            </div>

            {/* Simple Search Bar Input */}
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Search beach, peaks, tag..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-4 py-2 text-xs border border-gray-200 bg-gray-50/50 rounded-lg focus:bg-white focus:outline-none focus:border-[#14B8A6]"
              />
              <Compass className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* 1. TOP AI HIGHLIGHTED RECOMMENDATION CARD */}
          {userProfile && !searchQuery && (
            <div className="bg-cyan-950/6 bg-gradient-to-br from-white to-[#14B8A6]/5 border border-[#14B8A6]/20 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] bg-[#14B8A6]/10 text-[#14B8A6] px-3 py-1 rounded-full font-extrabold uppercase tracking-widest flex items-center gap-1.5 border border-[#14B8A6]/25">
                  <Sparkles className="w-3 h-3 text-[#14B8A6]" />
                  <span>Personalized AI Pick For You</span>
                </span>
                <span className="text-[10px] text-gray-400 font-medium">Based on Travel Style & Interests</span>
              </div>

              <div className="flex flex-col md:flex-row justify-between gap-6">
                <div className="flex gap-4 items-start">
                  <div className="w-16 h-16 rounded-xl flex items-center justify-center text-4xl shadow-md cursor-pointer"
                       style={{ background: suggestedDestination.image }}
                       onClick={() => {
                         setSelectedDest(suggestedDestination);
                         setActiveView('detail');
                       }}
                  >
                    {suggestedDestination.emoji}
                  </div>
                  <div className="space-y-1 text-left">
                    <h3 className="font-display font-black text-slate-800 text-lg sm:text-xl flex items-center gap-1.5">
                      <span>{suggestedDestination.name}</span>
                      <span className="text-sm select-none">{suggestedDestination.flag}</span>
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed font-light max-w-xl">
                      {suggestedDestination.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {suggestedDestination.vibeTags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-[10px] bg-slate-100 text-gray-600 px-2 py-0.5 rounded-md font-semibold">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-row md:flex-col justify-between md:justify-center gap-4 border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6 min-w-[200px]">
                  <div className="text-left md:text-right">
                    <span className="text-[10px] text-gray-400 uppercase tracking-widest block">Average Budget</span>
                    <span className="font-display font-black text-cyan-700 text-base">
                      ${suggestedDestination.avgDailyBudgetUSD} / daily
                    </span>
                  </div>

                  <button
                    onClick={() => handleOpenGenerator(suggestedDestination)}
                    className="bg-[#14B8A6] hover:bg-[#14B8A6]/90 text-white font-bold py-2 px-4 rounded-lg text-xs flex items-center justify-center gap-1.5 shadow-md shadow-[#14B8A6]/10 cursor-pointer self-start md:self-end"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-white animate-pulse" />
                    <span>Generate My Trip Plan</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 2. FILTER CHIPS AND WISHLIST STAT */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5 bg-gray-100 p-1 rounded-xl border border-gray-200/50">
              {(['All', 'Beach', 'Mountain', 'City', 'Cultural'] as const).map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    filterCategory === cat
                      ? 'bg-[#1A1A2E] text-white shadow-xs'
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {cat === 'All' ? '🎨 All Sights' : cat === 'Beach' ? '🏖️ Beach' : cat === 'Mountain' ? '🏔️ Mountain' : cat === 'City' ? '🏙️ City' : '🕌 Cultural'}
                </button>
              ))}
            </div>

            <div className="text-xs text-gray-400 flex items-center gap-2">
              <span>View preference: {filteredDestinations.length} matching</span>
              {wishlist.length > 0 && (
                <span className="bg-red-50 text-red-500 px-2 py-0.5 rounded-full font-bold flex items-center gap-1 border border-red-100">
                  <Heart className="w-3 h-3 fill-red-500" />
                  <span>{wishlist.length} Wishlisted</span>
                </span>
              )}
            </div>
          </div>

          {/* 3. GRID OF DESTINATION CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredDestinations.map(dest => {
              const isWish = wishlist.includes(dest.id);
              return (
                <div
                  key={dest.id}
                  onClick={() => {
                    setSelectedDest(dest);
                    setActiveView('detail');
                  }}
                  className="bg-white border border-gray-200/70 rounded-xl overflow-hidden hover:shadow-md hover:border-[#14B8A6]/20 transition-all duration-300 flex flex-col group cursor-pointer"
                >
                  {/* CSS Gradient banner image card top */}
                  <div 
                    className="h-32 relative flex items-center justify-center group-hover:opacity-95 transition-opacity"
                    style={{ background: dest.image }}
                  >
                    <span className="text-5xl transform group-hover:scale-110 transition-transform duration-300 drop-shadow-md select-none">
                      {dest.emoji}
                    </span>

                    {/* Category Badge absolute */}
                    <span className="absolute top-3 left-3 bg-white/95 text-xs text-slate-800 px-3 py-1 rounded-full font-extrabold shadow-2xs">
                      {dest.category === 'Beach' && '🏖️ '}
                      {dest.category === 'Mountain' && '🏔️ '}
                      {dest.category === 'City' && '🏙️ '}
                      {dest.category === 'Cultural' && '🕌 '}
                      {dest.category}
                    </span>

                    {/* Favorite Heart absolute toggle */}
                    <button
                      onClick={(e) => handleToggleWishlist(dest.id, e)}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-white transition-all shadow-2xs"
                    >
                      <Heart className={`w-4 h-4 ${isWish ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                    </button>
                  </div>

                  {/* Body textual list items */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-4 text-left">
                    <div className="space-y-1">
                      <div className="flex justify-between items-baseline gap-2">
                        <h4 className="font-display font-black text-[#1A1A2E] text-base group-hover:text-[#14B8A6] transition-colors leading-tight">
                          {dest.name}
                        </h4>
                        <span className="text-xs text-gray-400 flex items-center gap-1 select-none">
                          <span>{dest.flag}</span>
                          <span>{dest.country}</span>
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-400 font-light leading-relaxed line-clamp-2">
                        {dest.description}
                      </p>
                    </div>

                    {/* Specifications grid for seasons / pricing */}
                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-100 text-[10px] leading-tight text-gray-500 font-semibold">
                      <div>
                        <span className="block text-gray-400 text-[9px] uppercase tracking-wider font-bold mb-0.5">Best Season</span>
                        <span className="truncate block font-bold text-slate-700">{dest.bestSeason}</span>
                      </div>
                      <div>
                        <span className="block text-gray-400 text-[9px] uppercase tracking-wider font-bold mb-0.5">Daily Spend</span>
                        <span className="block font-bold text-cyan-700 font-mono">${dest.avgDailyBudgetUSD} / day</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 pt-1">
                      {dest.vibeTags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-[9px] bg-gray-50 border border-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* -----------------------------------------------------------------------
              TRIP HISTORY ARCHIVES & STATS BOARD ROW
              ----------------------------------------------------------------------- */}
          <div className="border-t border-gray-200 pt-8 space-y-6">
            <div>
              <h3 className="text-lg font-display font-black text-[#1A1A2E] flex items-center gap-2">
                <Award className="text-[#14B8A6] w-5 h-5" />
                <span>Historic Wander-Logs & Stats</span>
              </h3>
              <p className="text-xs text-gray-400">Track cumulative stats and journal notes of completed voyages</p>
            </div>

            {/* Scorecard panel bento boxes */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-4 border border-gray-100 rounded-xl shadow-2xs space-y-2 text-left">
                <span className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest block">Total Escapes</span>
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-black text-slate-800">{cumulativeStats.trips}</span>
                  <div className="p-1 px-1.5 bg-[#14B8A6]/10 text-[#14B8A6] text-[9px] font-bold rounded">Voyages</div>
                </div>
              </div>

              <div className="bg-white p-4 border border-gray-100 rounded-xl shadow-2xs space-y-2 text-left">
                <span className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest block">Days Walked</span>
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-black text-slate-800">{cumulativeStats.days}</span>
                  <div className="p-1 px-1.5 bg-cyan-100 text-cyan-700 text-[9px] font-bold rounded">Completed</div>
                </div>
              </div>

              <div className="bg-white p-4 border border-gray-100 rounded-xl shadow-2xs space-y-2 text-left">
                <span className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest block">Total Spend (USD)</span>
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-black text-cyan-700 font-mono">${cumulativeStats.spent}</span>
                  <div className="p-1 px-1.5 bg-emerald-50 text-emerald-600 text-[9px] font-bold rounded">Estimated</div>
                </div>
              </div>

              <div className="bg-white p-4 border border-[#14B8A6]/25 rounded-xl shadow-2xs space-y-2 text-left bg-gradient-to-br from-white to-[#14B8A6]/2">
                <span className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest block flex items-center gap-1 text-[#14B8A6]">
                  <Flame className="w-3.5 h-3.5 fill-[#14B8A6]" />
                  <span>Month Streak</span>
                </span>
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-black text-[#1A1A2E]">{cumulativeStats.streak}</span>
                  <div className="p-1 px-1.5 bg-[#FF8E72]/15 text-[#FF8E72] text-[9px] font-bold rounded">Consecutive</div>
                </div>
              </div>
            </div>

            {/* List sorted newest first (destination, dates, days, budget used, stars, note) */}
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-xs">
              <div className="p-4 border-b border-gray-50 flex justify-between items-center bg-gray-50/40">
                <h4 className="text-xs font-extrabold text-[#1A1A2E] uppercase tracking-wider">Historical Logs ({tripHistory.length})</h4>
                <span className="text-[10px] text-gray-450">Decending chronological order</span>
              </div>

              {tripHistory.length === 0 ? (
                <div className="p-12 text-center text-xs text-gray-400 italic">
                  No adventures registered in memory yet. Complete an active trip to see logs!
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {tripHistory.map(hist => (
                    <div key={hist.id} className="p-5 flex flex-col md:flex-row gap-4 items-start justify-between hover:bg-gray-50/50 transition-colors">
                      <div className="space-y-2 text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-lg select-none">{hist.emoji || '🎒'}</span>
                          <h5 className="font-display font-extrabold text-sm text-[#1A1A2E]">
                            {hist.destinationName}
                          </h5>
                          <span className="text-[10px] bg-slate-100 text-gray-500 px-2 py-0.5 rounded font-bold">
                            {hist.durationDays} Days completed
                          </span>
                        </div>

                        <p className="text-xs text-gray-600 leading-relaxed max-w-xl italic font-light">
                          "{hist.note}"
                        </p>

                        <div className="flex flex-wrap gap-1 text-[10px] text-gray-450">
                          {hist.placesVisited?.map((pStr: string, idx: number) => (
                            <span key={idx} className="bg-gray-50 text-gray-600 border border-gray-100 px-1.5 py-0.5 rounded">
                              ✓ {pStr}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex md:flex-col justify-between items-baseline md:items-end w-full md:w-auto border-t md:border-t-0 pt-3 md:pt-0 border-gray-50 gap-4">
                        <div className="text-left md:text-right font-semibold">
                          <span className="text-[9px] text-gray-400 block uppercase font-bold text-[9px] tracking-widest mb-0.5">Logged Cost</span>
                          <span className="text-xs font-bold text-slate-800 font-mono">
                            {hist.currencySymbol || '$'}{hist.spentAmount} total
                          </span>
                        </div>

                        <div className="space-y-1 text-right mt-1">
                          <span className="text-[9px] text-gray-400 block uppercase font-bold text-[9px] tracking-widest mb-0.5">Rating</span>
                          <div className="flex gap-0.5">
                            {Array.from({ length: 5 }).map((_, idx) => (
                              <Star 
                                key={idx} 
                                className={`w-3.5 h-3.5 ${idx < hist.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} 
                              />
                            ))}
                          </div>
                          <span className="text-[9px] text-gray-400 block font-light mt-0.5">{hist.startDate}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* -----------------------------------------------------------------------
          VIEW CONTAINER 2: DESTINATION DETAIL VIEW
          ----------------------------------------------------------------------- */}
      {activeView === 'detail' && selectedDest && (
        <div className="bg-white rounded-2xl border border-gray-200/80 p-6 md:p-8 shadow-md space-y-8 animate-slide-in">
          
          {/* Header Back bar */}
          <div className="flex justify-between items-center select-none">
            <button
              onClick={() => setActiveView('home')}
              className="text-xs font-bold text-gray-500 hover:text-[#14B8A6] flex items-center gap-1 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Library</span>
            </button>

            <button
              onClick={() => handleToggleWishlist(selectedDest.id)}
              className="px-4 py-1.5 rounded-lg border border-gray-100 text-xs font-bold hover:bg-gray-50 transition-all flex items-center gap-1.5 cursor-pointer text-gray-600"
            >
              <Heart className={`w-4 h-4 ${wishlist.includes(selectedDest.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
              <span>{wishlist.includes(selectedDest.id) ? 'Saved' : 'Save for Later'}</span>
            </button>
          </div>

          {/* Hero Banner header with matching gradients */}
          <div 
            className="rounded-2xl h-48 md:h-60 relative flex items-center justify-center p-6 text-center shadow-inner overflow-hidden border border-black/5"
            style={{ background: selectedDest.image }}
          >
            {/* Soft decorative background circles */}
            <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-4 right-1/4 w-40 h-40 bg-black/10 rounded-full blur-3xl"></div>

            <div className="relative z-10 space-y-2 text-white">
              <span className="text-6xl drop-shadow-md block select-none transform hover:scale-105 transition-transform duration-300">
                {selectedDest.emoji}
              </span>
              <div>
                <h1 className="text-3xl md:text-4xl font-display font-black tracking-tight drop-shadow-xs">
                  {selectedDest.name}
                </h1>
                <span className="text-sm font-bold opacity-90 drop-shadow-xs flex items-center justify-center gap-1 select-none">
                  <span>{selectedDest.flag}</span>
                  <span>{selectedDest.country} &bull; {selectedDest.category} Destination</span>
                </span>
              </div>
            </div>
          </div>

          {/* Core overview details */}
          <div className="flex flex-col lg:flex-row justify-between gap-8 pt-2">
            <div className="lg:col-span-8 space-y-6 text-left flex-1">
              <div className="space-y-2">
                <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-widest block">Introduction Description</h3>
                <p className="text-sm text-gray-600 leading-relaxed font-light">
                  {selectedDest.description} All local accommodations, transportation routes, and neighborhood spots match standard travel matrices.
                </p>
              </div>

              {/* Vibe Tags Pills */}
              <div className="space-y-2">
                <span className="text-xs font-extrabold text-gray-400 uppercase tracking-widest block">Aesthetic Vibes & Atmosphere</span>
                <div className="flex flex-wrap gap-2">
                  {selectedDest.vibeTags.map(v => (
                    <span key={v} className="bg-slate-50 border border-slate-150 text-slate-700 text-xs px-3.5 py-1.5 rounded-lg font-bold">
                      #{v}
                    </span>
                  ))}
                </div>
              </div>

              {/* Top 5 Attractions Bullet List */}
              <div className="space-y-3.5 bg-gray-50/40 border border-gray-100 p-5 rounded-2xl">
                <h4 className="text-xs font-extrabold text-gray-400 uppercase tracking-widest block">Top Attractions To Behold (5)</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold">
                  {selectedDest.topAttractions.map((attr, index) => (
                    <div key={index} className="flex gap-3 items-start p-3 bg-white border border-gray-100 rounded-xl hover:shadow-2xs transition-shadow">
                      <span className="w-6 h-6 rounded-full bg-[#14B8A6] text-white flex items-center justify-center font-bold text-xs flex-shrink-0 animate-pulse">
                        {index + 1}
                      </span>
                      <p className="font-bold text-[#1A1A2E] leading-normal pt-0.5">
                        {attr}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Metadata grid facts card */}
            <div className="lg:col-span-4 bg-[#1A1A2E] text-white p-6 rounded-2xl shadow-lg border border-[#14B8A6]/20 flex flex-col justify-between max-w-sm w-full mx-auto md:mx-0 self-start">
              <h4 className="text-[10px] text-[#14B8A6] font-black uppercase tracking-widest mb-4">Survival Board Facts</h4>
              
              <div className="divide-y divide-white/5 text-xs font-semibold space-y-3 pb-4">
                <div className="flex justify-between py-2 items-center">
                  <span className="text-slate-400">Best Season</span>
                  <span className="text-white text-right">{selectedDest.bestSeason}</span>
                </div>
                <div className="flex justify-between py-2 items-center">
                  <span className="text-slate-400">Survival Spend</span>
                  <span className="text-[#14B8A6] font-mono text-sm">${selectedDest.avgDailyBudgetUSD} / daily limit</span>
                </div>
                <div className="flex justify-between py-2 items-center">
                  <span className="text-slate-400">Spoken Language</span>
                  <span className="text-white">{selectedDest.language}</span>
                </div>
                <div className="flex justify-between py-2 items-center">
                  <span className="text-slate-400">Native Currency</span>
                  <span className="text-white font-mono">{selectedDest.currency}</span>
                </div>
                <div className="flex justify-between py-2 items-center text-left">
                  <span className="text-slate-400">Primary Commutes</span>
                  <span className="text-white text-[11px] font-light italic truncate max-w-[150px]">{selectedDest.transport}</span>
                </div>
              </div>

              {/* "Why You’d Love It" Highlight Teal Box */}
              <div className="bg-teal-900/30 border border-teal-500/20 p-4 rounded-xl text-left space-y-1.5 mb-6">
                <h5 className="text-[10px] text-[#14B8A6] font-bold uppercase tracking-wider flex items-center gap-1.5 leading-none">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Why you would love it</span>
                </h5>
                <p className="text-[11px] text-teal-100/90 leading-relaxed font-light">
                  Perfect match for traveler exploring with premium style presets. Excellent native {selectedDest.vibeTags[0]} spots and beautiful pathways. Zero tourist bottlenecks!
                </p>
              </div>

              {/* Detail buttons: Start voyage vs custom generator plan */}
              <div className="space-y-2 select-none">
                <button
                  onClick={() => handleStartTrip(selectedDest)}
                  className="w-full bg-[#14B8A6] hover:bg-[#14B8A6]/90 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-[#14B8A6]/10 transform active:scale-98 transition-all cursor-pointer"
                >
                  <Plane className="w-4 h-4 text-white animate-pulse" />
                  <span>Start Instant Trip</span>
                </button>

                <button
                  onClick={() => handleOpenGenerator(selectedDest)}
                  className="w-full bg-white/5 hover:bg-white/10 text-[#14B8A6] border border-[#14B8A6]/30 font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#14B8A6]" />
                  <span>Generate Custom Itinerary</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* -----------------------------------------------------------------------
          VIEW CONTAINER 3: AI ITINERARY GENERATOR SCREEN
          ----------------------------------------------------------------------- */}
      {activeView === 'generator' && selectedDest && currentTripPlan && (
        <div className="bg-white rounded-2xl border border-gray-150 p-6 md:p-8 shadow-md space-y-8 animate-slide-in">
          
          {/* Header bar controls */}
          <div className="flex justify-between items-center border-b border-gray-100 pb-5 flex-wrap gap-4 text-left select-none">
            <button
              onClick={() => setActiveView('detail')}
              className="text-xs font-bold text-gray-500 hover:text-[#14B8A6] flex items-center gap-1 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to {selectedDest.name} View</span>
            </button>

            <div className="flex items-center gap-3">
              {/* Trip duration override select box */}
              <div className="flex items-center gap-2 text-xs">
                <span className="text-gray-400 font-semibold font-sans">Overwrite Duration:</span>
                <select
                  value={currentTripPlan.durationDays === 3 ? 'weekend' : currentTripPlan.durationDays === 7 ? '1week' : currentTripPlan.durationDays === 14 ? '2weeks' : 'month'}
                  onChange={(e) => handleRegeneratePlan(e.target.value)}
                  className="border border-gray-200 rounded px-2 py-1 bg-gray-50 text-xs font-bold focus:outline-none focus:border-[#14B8A6]"
                >
                  <option value="weekend">Weekend (3 Days)</option>
                  <option value="1week">1 Week (7 Days)</option>
                  <option value="2weeks">2 Weeks (14 Days)</option>
                </select>
              </div>

              <button
                onClick={() => handleRegeneratePlan(currentTripPlan.durationDays === 3 ? 'weekend' : currentTripPlan.durationDays === 7 ? '1week' : currentTripPlan.durationDays === 14 ? '2weeks' : 'month')}
                className="p-1 px-2.5 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50 transition-all flex items-center gap-1 text-xs font-bold cursor-pointer"
                title="Shuffle activity alternatives"
              >
                <RefreshCw className="w-3.5 h-3.5 text-[#14B8A6]" />
                <span>Shuffle Plan</span>
              </button>
            </div>
          </div>

          <div className="text-left space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl select-none">{selectedDest.emoji}</span>
              <span className="text-[10px] text-[#FF8E72] font-black uppercase tracking-widest">
                AI RULE-BASED SYNTHESIZER
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-display font-black text-[#1A1A2E]">
              {currentTripPlan.itinerary.title}
            </h2>
            <p className="text-xs text-slate-500 font-light leading-relaxed max-w-3xl">
              {currentTripPlan.itinerary.summary} (Based on travel style: <span className="font-bold text-[#14B8A6]">{currentTripPlan.style}</span>, spend level: <span className="font-bold text-[#14B8A6]">{currentTripPlan.budgetTier}</span>)
            </p>
          </div>

          {/* Vertical Day Timeline Display */}
          <div className="space-y-8 max-w-2xl mx-auto border-l border-gray-105 pl-4 md:pl-6 text-left relative">
            
            {currentTripPlan.itinerary.days.map((dayObj: any, dayIdx: number) => (
              <div key={dayObj.dayNumber} className="space-y-4 relative">
                
                {/* Timeline node icon */}
                <div className="absolute -left-8 md:-left-10 top-0.5 w-8 h-8 rounded-full bg-[#1A1A2E] text-white font-display font-black text-xs flex items-center justify-center shadow-md shadow-[#1A1A2E]/10 select-none">
                  D{dayObj.dayNumber}
                </div>

                <div className="space-y-1 pl-2">
                  <h4 className="text-sm font-display font-extrabold text-[#1A1A2E] flex flex-wrap items-baseline gap-2">
                    <span>Day {dayObj.dayNumber} : theme overview</span>
                    <span className="text-xs text-gray-400 font-light normal-case font-sans">&bull; {dayObj.theme}</span>
                  </h4>
                </div>

                {/* Slots morning-afternoon-evening-night */}
                <div className="grid grid-cols-1 gap-3.5 pl-2 select-none">
                  {dayObj.activities.map((act: any, actIdx: number) => {
                    const slotEmojiMap: Record<string, string> = {
                      '09:00 AM': '🌅 Morning',
                      '02:00 PM': '☀️ Afternoon',
                      '06:00 PM': '🌆 Evening',
                      '09:00 PM': '🌙 Night'
                    };
                    const label = slotEmojiMap[act.time] || act.time;

                    return (
                      <div 
                        key={actIdx}
                        className="bg-gray-50 border border-gray-150 rounded-xl p-4 flex gap-4 items-start hover:bg-white hover:border-[#14B8A6]/25 hover:shadow-2xs transition-all duration-200"
                      >
                        <div className="min-w-[90px] font-mono text-[10px] font-black text-[#14B8A6] uppercase tracking-wider bg-[#14B8A6]/10 px-2 py-1 rounded text-center">
                          {label}
                        </div>
                        <div className="space-y-1 flex-1 leading-normal">
                          <h5 className="font-bold text-slate-800 text-xs">
                            {act.title}
                          </h5>
                          <p className="text-[11px] text-gray-500 font-light leading-relaxed">
                            {act.desc}
                          </p>
                          {act.cost && act.cost !== 'Free' && (
                            <span className="text-[9px] bg-red-50 text-[#FF8E72] font-semibold font-mono px-1.5 py-0.5 rounded block w-max mt-1">
                              Estimated Local Cost: {act.cost}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Budget category breakdown and tip sheets */}
          <div className="pt-6 border-t border-gray-100 max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6 text-left select-none">
            <div className="space-y-3.5">
              <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest">
                Local Estimates Model
              </h4>
              <div className="space-y-2 text-xs font-semibold text-slate-700">
                <div className="flex justify-between p-2.5 bg-gray-50 rounded-lg border border-gray-150/50">
                  <span className="text-gray-400">Accommodations:</span>
                  <span>{currentTripPlan.itinerary.budgetBreakdown.accommodation}</span>
                </div>
                <div className="flex justify-between p-2.5 bg-gray-50 rounded-lg border border-gray-150/50">
                  <span className="text-gray-400">Dining Index:</span>
                  <span>{currentTripPlan.itinerary.budgetBreakdown.food}</span>
                </div>
                <div className="flex justify-between p-2.5 bg-gray-50 rounded-lg border border-gray-150/50">
                  <span className="text-gray-400">Activity index:</span>
                  <span>{currentTripPlan.itinerary.budgetBreakdown.activities}</span>
                </div>
              </div>
            </div>

            <div className="space-y-3.5">
              <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest">
                Survival Expert Tips
              </h4>
              <ul className="space-y-2.5 text-[11px] text-gray-500 font-light leading-relaxed">
                {currentTripPlan.itinerary.insiderTips.map((t: string, idx: number) => (
                  <li key={idx} className="flex gap-2 items-start">
                    <Compass className="w-4 h-4 text-[#14B8A6] flex-shrink-0 mt-0.5" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Final generate controls bar */}
          <div className="pt-6 border-t border-gray-100 flex justify-between items-center max-w-2xl mx-auto select-none">
            <button
              onClick={() => setActiveView('detail')}
              className="text-xs font-bold text-gray-400 hover:text-gray-600 transition-colors"
            >
              Alter Choice
            </button>

            <button
              onClick={() => handleStartTrip(currentTripPlan)}
              className="bg-[#14B8A6] hover:bg-[#14B8A6]/90 text-white font-bold py-3 px-6 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-[#14B8A6]/10 transform active:scale-97 transition-all cursor-pointer"
            >
              <Plane className="w-4 h-4 text-white animate-spin-slow" />
              <span>Begin Active Journey Room</span>
            </button>
          </div>
        </div>
      )}

      {/* -----------------------------------------------------------------------
          VIEW CONTAINER 4: ACTIVE TRIP SCREEN
          ----------------------------------------------------------------------- */}
      {activeView === 'active' && activeTrip && (
        <div className="bg-white rounded-2xl border border-gray-150 p-6 md:p-8 shadow-md space-y-8 animate-slide-in text-left">
          
          {/* Header control board */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-100 pb-5 gap-3.5">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-2xl select-none">{activeTrip.emoji || '🏝️'}</span>
                <span className="text-[10px] bg-[#14B8A6] text-white px-2 py-0.5 rounded font-extrabold uppercase tracking-widest">
                  Live Adventure Tracker
                </span>
              </div>
              <h2 className="text-xl md:text-2xl font-display font-black text-[#1A1A2E]">
                Exploring {activeTrip.destinationName}
              </h2>
              <p className="text-xs text-gray-400 font-light">
                Mark each slot finished as you complete. Your statistics automatically update.
              </p>
            </div>

            {/* Close button that returns to Home but preserves state */}
            <button
              onClick={() => {
                setActiveView('home');
                showAlert('Preserving active trip state. Return any time!', 'info');
              }}
              className="text-xs font-bold text-gray-405 hover:text-slate-800 border border-gray-150 px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer"
            >
              <span>Back to Dashboard</span>
            </button>
          </div>

          {/* Summary status and remaining countdown timer row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-50 border border-gray-100 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#14B8A6]/10 text-[#14B8A6] flex items-center justify-center font-black">
                D{activeTrip.currentDay}
              </div>
              <div>
                <span className="block text-[10px] text-gray-400 uppercase font-black">Current progress</span>
                <span className="text-xs font-extrabold text-slate-800 leading-none">
                  Day {activeTrip.currentDay} of {activeTrip.durationDays}
                </span>
              </div>
            </div>

            <div className="bg-slate-50 border border-gray-100 rounded-xl p-4 flex items-center gap-3">
              <Clock className="w-6 h-6 text-[#FF8E72]" />
              <div>
                <span className="block text-[10px] text-gray-400 uppercase font-black">Time remaining</span>
                <span className="text-xs font-extrabold text-slate-800 leading-none">
                  {Math.max(0, activeTrip.durationDays - activeTrip.currentDay)} Days left
                </span>
              </div>
            </div>

            <div className="bg-slate-50 border border-gray-100 rounded-xl p-4 flex items-center gap-3">
              <Coins className="w-6 h-6 text-emerald-500" />
              <div>
                <span className="block text-[10px] text-gray-400 uppercase font-black">Overall Spent</span>
                {/* pulls checkouts or ww_spent */}
                <span className="text-xs font-extrabold text-emerald-500 font-mono leading-none">
                  {userProfile?.currency === 'INR' ? '₹' : userProfile?.currency === 'EUR' ? '€' : userProfile?.currency === 'GBP' ? '£' : '$'}
                  {Math.round(Object.values(activeTrip.completedSlots).filter(Boolean).length * 15 + activeTrip.currentDay * 8)} Spent
                </span>
                <span className="block text-[9px] text-gray-450 italic mt-0.5">Budget Cap: ${activeTrip.budgetLimit}</span>
              </div>
            </div>
          </div>

          {/* Horizontal scrollable Day-Strip bar */}
          <div className="space-y-2">
            <span className="text-xs font-black text-gray-400 uppercase tracking-widest font-sans">Sequence Pacing Strip</span>
            
            <div className="flex gap-2 pb-2 overflow-x-auto select-none">
              {Array.from({ length: activeTrip.durationDays }).map((_, index) => {
                const dayNum = index + 1;
                const isCurrent = activeTripViewDay === dayNum;
                const isPassed = activeTrip.currentDay > dayNum;
                
                // Calculate checked slots count for this day
                const slots = ['morning', 'afternoon', 'evening', 'night'];
                const completedForThisDay = slots.every(s => activeTrip.completedSlots[`${dayNum}-${s}`]);

                return (
                  <button
                    key={dayNum}
                    onClick={() => {
                      setEditingDay(null);
                      setActiveTripViewDay(dayNum);
                    }}
                    className={`flex-shrink-0 px-4 py-2.5 rounded-xl border font-extrabold text-xs transition-all flex items-center gap-2 cursor-pointer ${
                      isCurrent 
                        ? 'bg-[#1A1A2E] text-white border-transparent ring-2 ring-[#14B8A6]/40 shadow-md' 
                        : isPassed 
                          ? 'bg-emerald-50/70 text-emerald-700 border-emerald-100' 
                          : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <span>Day {dayNum}</span>
                    {completedForThisDay && (
                      <Check className="w-3.5 h-3.5 text-emerald-600 font-black flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Today's schedule slots view */}
          <div className="bg-gray-50 border border-gray-150 rounded-2xl p-4 md:p-6 space-y-4">
            
            <div className="flex justify-between items-center flex-wrap gap-2">
              <div className="space-y-0.5">
                <span className="text-[10px] text-gray-400 uppercase tracking-widest font-black leading-none">DAY AGENDA DETAILS</span>
                <h4 className="text-base font-display font-black text-[#1A1A2E]">
                  Day {activeTripViewDay} : {activeTrip.itinerary.days[activeTripViewDay - 1]?.theme || 'Local Wander'}
                </h4>
              </div>

              {/* Dynamic Action Day editing trigger */}
              {editingDay === null && (
                <button
                  onClick={handleOpenEditDay}
                  className="px-3 py-1.5 bg-white border border-gray-200 text-[#14B8A6] text-xs font-bold rounded-lg hover:border-[#14B8A6] flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Customize Slots</span>
                </button>
              )}
            </div>

            {editingDay === activeTripViewDay ? (
              /* Custom Edit Fields Panel */
              <div className="bg-white border rounded-xl p-4 space-y-4">
                <h5 className="text-[11px] font-black text-gray-400 uppercase tracking-wider block">Modify activities texts</h5>
                
                <div className="space-y-3.5 text-xs">
                  <div className="space-y-1 text-left">
                    <label className="text-[10px] font-bold text-gray-450 block uppercase">1. Morning Slot</label>
                    <input 
                      type="text" 
                      value={editedMorningText} 
                      onChange={e => setEditedMorningText(e.target.value)}
                      className="w-full border rounded px-3 py-1.5 bg-gray-50 focus:bg-white text-xs"
                    />
                  </div>
                  <div className="space-y-1 text-left">
                    <label className="text-[10px] font-bold text-gray-450 block uppercase">2. Afternoon Slot</label>
                    <input 
                      type="text" 
                      value={editedAfternoonText} 
                      onChange={e => setEditedAfternoonText(e.target.value)}
                      className="w-full border rounded px-3 py-1.5 bg-gray-50 focus:bg-white text-xs"
                    />
                  </div>
                  <div className="space-y-1 text-left">
                    <label className="text-[10px] font-bold text-gray-450 block uppercase">3. Evening Slot</label>
                    <input 
                      type="text" 
                      value={editedEveningText} 
                      onChange={e => setEditedEveningText(e.target.value)}
                      className="w-full border rounded px-3 py-1.5 bg-gray-50 focus:bg-white text-xs"
                    />
                  </div>
                  <div className="space-y-1 text-left">
                    <label className="text-[10px] font-bold text-gray-450 block uppercase">4. Night Slot</label>
                    <input 
                      type="text" 
                      value={editedNightText} 
                      onChange={e => setEditedNightText(e.target.value)}
                      className="w-full border rounded px-3 py-1.5 bg-gray-50 focus:bg-white text-xs"
                    />
                  </div>
                </div>

                <div className="flex gap-2 justify-end pt-2">
                  <button
                    onClick={() => setEditingDay(null)}
                    className="px-3 py-1.5 border hover:bg-gray-50 rounded text-xs font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveEditDay}
                    className="px-4 py-1.5 bg-[#14B8A6] text-white rounded text-xs font-bold"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            ) : (
              /* Slots Display Checklist layout */
              <div className="grid grid-cols-1 gap-3.5">
                {activeTrip.itinerary.days[activeTripViewDay - 1]?.activities.map((act: any, actIdx: number) => {
                  const slotEmojiMap: Record<string, string> = {
                    '09:00 AM': 'morning',
                    '02:00 PM': 'afternoon',
                    '06:00 PM': 'evening',
                    '09:00 PM': 'night'
                  };
                  const labelKey = slotEmojiMap[act.time] || 'morning';
                  const isChecked = activeTrip.completedSlots[`${activeTripViewDay}-${labelKey}`] || false;

                  return (
                    <div 
                      key={actIdx}
                      onClick={() => handleToggleActiveSlot(activeTripViewDay, labelKey)}
                      className={`bg-white border rounded-xl p-4 flex gap-4 items-center cursor-pointer hover:border-[#14B8A6]/30 transition-all ${
                        isChecked ? 'bg-emerald-50/20 border-emerald-500/20 shadow-2xs' : 'border-gray-100'
                      }`}
                    >
                      {/* Interactive checkbox */}
                      <button className="text-[#14B8A6] flex-shrink-0 hover:scale-105 transition-transform">
                        {isChecked ? (
                          <CheckSquare className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <Square className="w-5 h-5 text-gray-400" />
                        )}
                      </button>

                      <div className="space-y-0.5 flex-1 leading-normal">
                        <div className="flex justify-between items-baseline">
                          <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
                            {act.time}
                          </span>
                          {isChecked && (
                            <span className="text-[10px] text-emerald-600 font-extrabold font-sans">
                              Completed Tag
                            </span>
                          )}
                        </div>
                        <h5 className={`font-extrabold text-xs ${isChecked ? 'line-through text-gray-400' : 'text-slate-800'}`}>
                          {act.title}
                        </h5>
                        <p className={`text-[11px] font-light leading-relaxed ${isChecked ? 'text-gray-300' : 'text-gray-500'}`}>
                          {act.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* CONTROL STRIP BUTTONS */}
          <div className="flex justify-between gap-3 flex-wrap pt-4 border-t border-gray-150 select-none">
            <div className="flex gap-2">
              <button 
                onClick={handlePrevDayActive}
                disabled={activeTripViewDay === 1}
                className="px-3 py-2 border border-gray-200 text-gray-500 hover:text-black rounded-lg disabled:opacity-30 text-xs font-semibold"
              >
                ← Prev Day
              </button>
              <button 
                onClick={handleNextDayActive}
                disabled={activeTripViewDay === activeTrip.durationDays}
                className="px-3 py-2 border border-gray-200 text-gray-500 hover:text-black rounded-lg disabled:opacity-30 text-xs font-semibold"
              >
                Next Day →
              </button>
            </div>

            <div className="flex gap-2 ml-auto">
              {/* Skip day coordinates */}
              <button
                onClick={handleSkipDay}
                className="px-4 py-2 border border-[#FF8E72]/40 text-[#FF8E72] hover:bg-red-50 text-xs font-bold rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
              >
                <SkipForward className="w-3.5 h-3.5" />
                <span>Skip Active Day</span>
              </button>

              {/* End Trip parameters */}
              <button
                onClick={handleTriggerEndTrip}
                className="px-5 py-2.5 bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-md shadow-rose-500/10"
              >
                <Trash2 className="w-4 h-4 text-white" />
                <span>Complete & End Trip</span>
              </button>
            </div>
          </div>

          {/* -----------------------------------------------------------------------
              CHECKOUT SCREEN MODAL/POPUP OVERLAY ON END TRIP
              ----------------------------------------------------------------------- */}
          {checkoutStatus && (
            <div className="fixed inset-0 bg-[#1A1A2E]/70 backdrop-blur-md flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-2xl p-6 md:p-8 max-w-lg w-full border border-gray-200 shadow-2xl space-y-6 text-left animate-slide-in">
                
                <div className="space-y-1 text-center">
                  <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center text-3xl mx-auto shadow-inner border border-emerald-100">
                    🥂
                  </div>
                  <h3 className="font-display font-black text-[#1A1A2E] text-xl">
                    Welcome Back, Adventurer!
                  </h3>
                  <p className="text-xs text-gray-500">
                    You have successfully completed your epic {activeTrip.destinationName} odyssey. Let's write down the memories.
                  </p>
                </div>

                {/* Scorecard particulars */}
                <div className="bg-gray-50 border border-gray-150 rounded-xl p-4 space-y-3.5 text-xs font-semibold">
                  <h4 className="text-[10px] text-gray-400 uppercase tracking-widest font-black block">Wander-record Summary</h4>
                  
                  <div className="grid grid-cols-3 gap-2 text-center text-slate-800">
                    <div className="bg-white p-2.5 rounded border border-gray-150">
                      <span className="text-[9px] text-gray-400 block uppercase font-bold">Days Wandered</span>
                      <span className="font-black font-display text-[#14B8A6] text-sm">{activeTrip.durationDays} Days</span>
                    </div>
                    <div className="bg-white p-2.5 rounded border border-gray-150">
                      <span className="text-[9px] text-gray-400 block uppercase font-bold">Checklist Done</span>
                      <span className="font-black font-display text-[#14B8A6] text-sm">
                        {Object.values(activeTrip.completedSlots).filter(Boolean).length} slots
                      </span>
                    </div>
                    <div className="bg-white p-2.5 rounded border border-gray-150">
                      <span className="text-[9px] text-gray-400 block uppercase font-bold">Estimated Cost</span>
                      <span className="font-black font-display text-emerald-500 text-sm font-mono leading-none">
                        ${Math.round(Object.values(activeTrip.completedSlots).filter(Boolean).length * 15 + activeTrip.currentDay * 8)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 5 Star Interactive rating row */}
                <div className="space-y-2 text-center select-none">
                  <label className="text-[11px] font-black text-gray-400 uppercase tracking-wider block">Rate this destination</label>
                  <div className="flex gap-2 justify-center">
                    {([1, 2, 3, 4, 5] as const).map(num => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setCheckoutRating(num)}
                        className="p-1 hover:scale-110 transition-transform"
                      >
                        <Star className={`w-8 h-8 cursor-pointer ${num <= checkoutRating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Diary note box */}
                <div className="space-y-1">
                  <label className="text-[11px] font-black text-gray-400 uppercase tracking-wider block">Adventure Diary Memory Note</label>
                  <textarea
                    rows={3}
                    placeholder="E.g. Met fantastic hikers on Day 2, loved the cliff-side sunrise paragliding. Seafood was super fresh!"
                    value={checkoutFeedback}
                    onChange={e => setCheckoutFeedback(e.target.value)}
                    className="w-full text-xs border border-gray-200 bg-gray-50 rounded-lg p-3 focus:bg-white focus:outline-none focus:border-[#14B8A6]"
                  />
                </div>

                {/* Action log triggers */}
                <div className="flex gap-2.5 pt-2 select-none">
                  <button
                    type="button"
                    onClick={() => setCheckoutStatus(false)}
                    className="flex-1 py-3 text-xs font-bold text-gray-500 hover:text-black hover:bg-gray-50 rounded-xl border border-gray-200 transition-colors cursor-pointer text-center"
                  >
                    Keep Tracking
                  </button>

                  <button
                    type="button"
                    onClick={handleSaveToHistory}
                    className="flex-1 py-3 text-xs font-bold bg-[#14B8A6] hover:bg-[#14B8A6]/90 text-white rounded-xl shadow-lg shadow-[#14B8A6]/10 transition-all cursor-pointer text-center"
                  >
                    Log to Wander-History
                  </button>
                </div>

              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}

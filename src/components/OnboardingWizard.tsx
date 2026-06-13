import React, { useState } from 'react';
import { 
  ArrowLeft, ArrowRight, Compass, Check, Sparkles, User, 
  MapPin, Calendar, Coins, Heart, CheckCircle2, ShieldAlert
} from 'lucide-react';

interface OnboardingWizardProps {
  initialName: string;
  onFinish: (profile: any) => void;
}

export default function OnboardingWizard({ initialName, onFinish }: OnboardingWizardProps) {
  const [step, setStep] = useState<number>(1);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Step 1: Basics
  const [fullName, setFullName] = useState(initialName || '');
  const [dob, setDob] = useState(() => {
    // default 25 years ago
    const d = new Date();
    d.setFullYear(d.getFullYear() - 25);
    return d.toISOString().split('T')[0];
  });
  const [homeCity, setHomeCity] = useState('');
  const [currency, setCurrency] = useState<'INR' | 'USD' | 'EUR' | 'GBP'>('USD');

  const popularCities = ['Mumbai', 'Delhi', 'Bengaluru', 'New York', 'London', 'Tokyo', 'Paris', 'Sydney'];

  // Step 2: Travel Style
  const [travelStyle, setTravelStyle] = useState<'adventure' | 'relaxation' | 'cultural' | 'foodie' | 'backpacker' | 'luxury'>('cultural');
  const [tripDuration, setTripDuration] = useState<'weekend' | '1week' | '2weeks' | 'month'>('1week');

  const travelStylesList = [
    { key: 'adventure', name: 'Adventure', icon: '🏔️', desc: 'Thrill-seeking expeditions, outdoor trekking, and high action' },
    { key: 'relaxation', name: 'Relaxation', icon: '🏖️', desc: 'Leisurely walks, calming spas, and reading in cozy seaside cafés' },
    { key: 'cultural', name: 'Cultural', icon: '🕌', desc: 'Historic landmarks, museum explorations, and local heritage guides' },
    { key: 'foodie', name: 'Foodie', icon: '🍛', desc: 'Street eats, organic local markets, food crawls and cooking lessons' },
    { key: 'backpacker', name: 'Backpacker', icon: '🎒', desc: 'Hostels, spontaneous trekking, and budget-friendly wandering' },
    { key: 'luxury', name: 'Luxury', icon: '👑', desc: 'Top-tier hotels, concierge premium setups, and high-end dining' },
  ] as const;

  const durationsList = [
    { key: 'weekend', name: 'Weekend (2-3 Days)' },
    { key: '1week', name: '1 Week (7-9 Days)' },
    { key: '2weeks', name: '2 Weeks' },
    { key: 'month', name: '1 Month+' },
  ] as const;

  // Step 3: Budget & Stay
  const [budgetTier, setBudgetTier] = useState<'Budget' | 'Mid-range' | 'Luxury'>('Mid-range');
  const [accommodation, setAccommodation] = useState<string[]>(['Hotel', 'Airbnb']);
  const [companions, setCompanions] = useState<'Solo' | 'Couple' | 'Family' | 'Friends'>('Solo');

  const budgetList = [
    { key: 'Budget', label: 'Budget Saving', emoji: '🧳', desc: 'Hostels, public transit, and delicious casual street foods' },
    { key: 'Mid-range', label: 'Mid-range Comfort', emoji: '🏢', desc: 'Cozy boutique hotels, local cafes, and guided sight-seeing' },
    { key: 'Luxury', label: 'Premium Luxury', emoji: '💎', desc: 'High-end luxury resorts, stellar private tours, and fine dining' },
  ] as const;

  const getBudgetValue = (tier: 'Budget' | 'Mid-range' | 'Luxury', curr: typeof currency) => {
    const values = {
      USD: { Budget: { num: 40, str: '$40 / day' }, 'Mid-range': { num: 150, str: '$150 / day' }, Luxury: { num: 450, str: '$450 / day' } },
      INR: { Budget: { num: 3000, str: '₹3,000 / day' }, 'Mid-range': { num: 12000, str: '₹12,000 / day' }, Luxury: { num: 35000, str: '₹35,000 / day' } },
      EUR: { Budget: { num: 40, str: '€40 / day' }, 'Mid-range': { num: 140, str: '€140 / day' }, Luxury: { num: 400, str: '€400 / day' } },
      GBP: { Budget: { num: 30, str: '£30 / day' }, 'Mid-range': { num: 100, str: '£100 / day' }, Luxury: { num: 350, str: '£350 / day' } },
    };
    return values[curr][tier];
  };

  const accommodationList = ['Hostel', 'Hotel', 'Airbnb', 'Resort', 'Homestay'];
  const companionsList = ['Solo', 'Couple', 'Family', 'Friends'] as const;

  // Step 4: Preferences & Restrictions
  const [foodPrefs, setFoodPrefs] = useState<string[]>(['No Preference']);
  const [interests, setInterests] = useState<string[]>(['History', 'Food', 'Mountains']);
  const [languages, setLanguages] = useState<string[]>(['English']);
  const [mobility, setMobility] = useState<'Low' | 'Moderate' | 'High'>('Moderate');

  const foodPrefsList = ['No Preference', 'Vegetarian', 'Vegan', 'Halal', 'Kosher', 'Gluten-Free'];
  const interestsList = ['Beaches', 'Mountains', 'History', 'Nightlife', 'Food', 'Shopping', 'Wildlife', 'Adventure Sports'];
  const languagesList = ['English', 'Hindi', 'Spanish', 'French', 'German', 'Japanese', 'Italian', 'Mandarin'];

  const handleToggleAccommodation = (item: string) => {
    if (accommodation.includes(item)) {
      setAccommodation(prev => prev.filter(x => x !== item));
    } else {
      setAccommodation(prev => [...prev, item]);
    }
  };

  const handleToggleFoodPref = (item: string) => {
    if (item === 'No Preference') {
      setFoodPrefs(['No Preference']);
      return;
    }
    const filtered = foodPrefs.filter(x => x !== 'No Preference');
    if (filtered.includes(item)) {
      const result = filtered.filter(x => x !== item);
      setFoodPrefs(result.length === 0 ? ['No Preference'] : result);
    } else {
      setFoodPrefs([...filtered, item]);
    }
  };

  const handleToggleInterest = (item: string) => {
    if (interests.includes(item)) {
      setInterests(prev => prev.filter(x => x !== item));
    } else {
      setInterests(prev => [...prev, item]);
    }
  };

  const handleToggleLanguage = (item: string) => {
    if (languages.includes(item)) {
      setLanguages(prev => prev.filter(x => x !== item));
    } else {
      setLanguages(prev => [...prev, item]);
    }
  };

  // Validations & Navigation
  const validateAndNext = () => {
    setErrorMsg(null);
    if (step === 1) {
      if (!fullName.trim()) {
        setErrorMsg('Please specify your fullname or nickname.');
        return;
      }
      if (!dob) {
        setErrorMsg('Please specify your date of birth.');
        return;
      }
      if (!homeCity.trim()) {
        setErrorMsg('Please specify your home city (or tap one of the popular suggestions).');
        return;
      }
    }
    if (step === 2) {
      if (!travelStyle) {
        setErrorMsg('Please pick a Travel Style card.');
        return;
      }
    }
    if (step === 3) {
      if (accommodation.length === 0) {
        setErrorMsg('Please select at least one lodging preference.');
        return;
      }
    }
    if (step === 4) {
      if (interests.length === 0) {
        setErrorMsg('Please select at least one interest chip.');
        return;
      }
      if (languages.length === 0) {
        setErrorMsg('Please choose at least one language.');
        return;
      }
    }
    // Advance
    setStep(prev => prev + 1);
  };

  const handleBack = () => {
    setErrorMsg(null);
    setStep(prev => Math.max(1, prev - 1));
  };

  // Calculations for Final Summary
  const currencySymbols = { USD: '$', INR: '₹', EUR: '€', GBP: '£' };
  const getTravelPersonaString = () => {
    const styleSuffixMap = {
      adventure: 'Adventurer',
      relaxation: 'Lounger',
      cultural: 'Explorer',
      foodie: 'Connoisseur',
      backpacker: 'Nomad',
      luxury: 'Elite Seeker',
    };
    const styleLabel = styleSuffixMap[travelStyle] || 'Wanderer';
    return `${styleLabel} ${budgetTier} Traveler`;
  };

  const getComputedDailyBudgetValue = () => {
    const val = getBudgetValue(budgetTier, currency);
    return val.num;
  };

  const budgetSplitPercentages = {
    stay: 40,
    food: 25,
    transport: 15,
    activities: 15,
    shopping: 5,
  };

  const calculateOnboardingResults = () => {
    const persona = getTravelPersonaString();
    const dailyBudgetNum = getComputedDailyBudgetValue();
    const dailyBudgetStr = `${currencySymbols[currency]}${dailyBudgetNum}`;

    const split = {
      stay: Math.round(dailyBudgetNum * (budgetSplitPercentages.stay / 100)),
      food: Math.round(dailyBudgetNum * (budgetSplitPercentages.food / 100)),
      transport: Math.round(dailyBudgetNum * (budgetSplitPercentages.transport / 100)),
      activities: Math.round(dailyBudgetNum * (budgetSplitPercentages.activities / 100)),
      shopping: Math.round(dailyBudgetNum * (budgetSplitPercentages.shopping / 100)),
    };

    return {
      persona,
      dailyBudgetNum,
      dailyBudgetStr,
      split,
    };
  };

  const handleFinishOnboarding = () => {
    const results = calculateOnboardingResults();
    const profile = {
      name: fullName.trim(),
      dob,
      homeCity: homeCity.trim(),
      currency,
      travelStyle,
      tripDuration,
      budgetTier,
      accommodation,
      companions,
      foodPrefs,
      interests,
      languages,
      mobility,
      travelPersona: results.persona,
      dailyBudget: results.dailyBudgetStr,
      budgetSplit: results.split,
      completed: true,
    };

    // Save full package to localStorage
    localStorage.setItem('ww_user_profile', JSON.stringify(profile));
    
    // Also update parent states directly
    onFinish(profile);
  };

  const progressPercentage = Math.round((Math.min(4, step) / 4) * 100);

  return (
    <div className="min-h-screen w-full bg-[#F8F9FA] flex flex-col items-center px-4 py-8 md:py-16 text-slate-800 font-sans">
      <div className="w-full max-w-3xl space-y-6">
        
        {/* Progress Bar & Header Box */}
        {step <= 4 && (
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm space-y-4">
            <div className="flex justify-between items-center text-xs">
              <div>
                <span className="text-[#14B8A6] font-bold uppercase tracking-wider">Onboarding Wizard</span>
                <h4 className="text-sm font-bold text-gray-700">Customize Your Trip Profiling</h4>
              </div>
              <span className="font-mono font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded">
                Step {step} of 4 ({progressPercentage}%)
              </span>
            </div>

            {/* Visual Bar line */}
            <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#14B8A6] transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>

            {/* Error banner */}
            {errorMsg && (
              <div className="p-3 bg-red-50 text-red-700 text-xs rounded-lg font-medium flex items-center gap-2 border border-red-100">
                <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>
        )}

        {/* Dynamic Step Panels */}
        <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-150 shadow-md">
          
          {/* STEP 1: BASICS */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-display font-extrabold text-[#1A1A2E] flex items-center gap-2">
                  <User className="text-[#14B8A6] w-5 h-5" />
                  <span>Tell us about yourself</span>
                </h2>
                <p className="text-xs text-gray-400 font-light mt-0.5">Let's set up the core details to personalize names & flight pricing indices</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Full Name / Nickname</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full text-xs border border-gray-200 rounded-lg px-3.5 py-2.5 bg-gray-50 focus:bg-white focus:outline-none focus:border-[#14B8A6] font-semibold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Date of Birth</label>
                  <input
                    type="date"
                    value={dob}
                    onChange={e => setDob(e.target.value)}
                    className="w-full text-xs border border-gray-200 rounded-lg px-3.5 py-2.5 bg-gray-50 focus:bg-white focus:outline-none focus:border-[#14B8A6] font-semibold"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Home City</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      value={homeCity}
                      onChange={e => setHomeCity(e.target.value)}
                      placeholder="e.g., London, Mumbai"
                      className="w-full text-xs border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 bg-gray-50 focus:bg-white focus:outline-none focus:border-[#14B8A6] font-semibold"
                    />
                  </div>
                </div>

                {/* Popular suggestions chips */}
                <div className="space-y-1.5">
                  <span className="text-[9px] font-bold text-gray-400 uppercase block tracking-wider">Or select popular suggestion:</span>
                  <div className="flex flex-wrap gap-2">
                    {popularCities.map(city => (
                      <button
                        key={city}
                        type="button"
                        onClick={() => setHomeCity(city)}
                        className={`text-[10px] px-2.5 py-1 rounded-full font-semibold border transition-all cursor-pointer ${
                          homeCity.toLowerCase() === city.toLowerCase()
                            ? 'bg-[#14B8A6] text-white border-transparent'
                            : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                        }`}
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Currency Select */}
              <div className="space-y-2 pt-4 border-t border-gray-100">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Preferred Accounting Currency</label>
                <div className="grid grid-cols-4 gap-2 bg-gray-50 p-1 rounded-xl border border-gray-200/60 max-w-sm">
                  {(['USD', 'INR', 'EUR', 'GBP'] as const).map(curr => {
                    const symbols = { USD: '$ USD', INR: '₹ INR', EUR: '€ EUR', GBP: '£ GBP' };
                    return (
                      <button
                        key={curr}
                        type="button"
                        onClick={() => setCurrency(curr)}
                        className={`py-2 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                          currency === curr
                            ? 'bg-[#14B8A6] text-white shadow-xs'
                            : 'text-gray-500 hover:text-gray-900'
                        }`}
                      >
                        {symbols[curr]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: TRAVEL STYLE */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-display font-extrabold text-[#1A1A2E] flex items-center gap-2">
                  <Compass className="text-[#14B8A6] w-5 h-5 animate-spin-slow" />
                  <span>Choose Your Travel Style</span>
                </h2>
                <p className="text-xs text-gray-400 font-light mt-0.5">Which statement best mirrors your dream exploring pacing & interest fields?</p>
              </div>

              {/* Six Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {travelStylesList.map(style => (
                  <button
                    key={style.key}
                    type="button"
                    onClick={() => setTravelStyle(style.key)}
                    className={`p-4 border rounded-xl text-left transition-all hover:shadow-sm cursor-pointer relative ${
                      travelStyle === style.key
                        ? 'border-[#14B8A6] bg-[#14B8A6]/5'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className="text-2xl mb-2">{style.icon}</div>
                    <h4 className="font-bold text-xs text-slate-800 flex justify-between items-center">
                      <span>{style.name}</span>
                      {travelStyle === style.key && (
                        <span className="w-4 h-4 bg-[#14B8A6] rounded-full flex items-center justify-center">
                          <Check className="w-2.5 h-2.5 text-white" />
                        </span>
                      )}
                    </h4>
                    <p className="text-[10px] text-gray-400 font-light mt-1.5 leading-relaxed">
                      {style.desc}
                    </p>
                  </button>
                ))}
              </div>

              {/* Trip Duration Segment */}
              <div className="pt-4 border-t border-gray-100 space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Typical/Desired Trip Duration</label>
                <div className="flex flex-wrap gap-2">
                  {durationsList.map(dur => (
                    <button
                      key={dur.key}
                      type="button"
                      onClick={() => setTripDuration(dur.key)}
                      className={`text-xs px-4 py-2 border rounded-lg font-bold transition-all cursor-pointer ${
                        tripDuration === dur.key
                          ? 'border-[#14B8A6] bg-[#14B8A6]/5 text-[#14B8A6]'
                          : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {dur.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: BUDGET & STAY */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-display font-extrabold text-[#1A1A2E] flex items-center gap-2">
                  <Coins className="text-[#14B8A6] w-5 h-5" />
                  <span>Budget Setup & Lodging</span>
                </h2>
                <p className="text-xs text-gray-400 font-light mt-0.5">Plan your spending thresholds, stay types, and companionship limits.</p>
              </div>

              {/* Budget Cards */}
              <div className="space-y-2.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Spending Tier Card</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {budgetList.map(tier => {
                    const spendHintObj = getBudgetValue(tier.key, currency);
                    const isSelected = budgetTier === tier.key;
                    return (
                      <button
                        key={tier.key}
                        type="button"
                        onClick={() => setBudgetTier(tier.key)}
                        className={`p-4 border rounded-xl text-left transition-all hover:bg-gray-50/50 cursor-pointer ${
                          isSelected
                            ? 'border-[#14B8A6] bg-[#14B8A6]/5 ring-1 ring-[#14B8A6]/30'
                            : 'border-gray-200 bg-white'
                        }`}
                      >
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs font-bold text-[#1A1A2E] flex items-center gap-1.5">
                            <span className="text-lg">{tier.emoji}</span>
                            <span>{tier.label}</span>
                          </span>
                          {isSelected && <Check className="w-4 h-4 text-[#14B8A6]" />}
                        </div>
                        <p className="text-[10px] text-gray-400 leading-normal mb-2.5">{tier.desc}</p>
                        <span className="block text-xs font-bold text-[#14B8A6] bg-[#14B8A6]/10 px-2 py-1 rounded text-center">
                          Est. value: {spendHintObj.str}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Accommodation Preference Chips (Multi-select) */}
              <div className="pt-4 border-t border-gray-100 space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Accommodation Preferences (Multichoice)</label>
                <div className="flex flex-wrap gap-2">
                  {accommodationList.map(item => {
                    const isChecked = accommodation.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => handleToggleAccommodation(item)}
                        className={`text-xs px-3.5 py-1.5 rounded-lg border font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                          isChecked
                            ? 'bg-[#14B8A6]/10 text-[#14B8A6] border-[#14B8A6]/30'
                            : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5 text-[#14B8A6]" />}
                        <span>{item}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Companions Single Toggle */}
              <div className="pt-2 space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Typical Travel Companions</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {companionsList.map(item => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setCompanions(item)}
                      className={`py-2 text-xs font-bold border rounded-lg transition-all cursor-pointer ${
                        companions === item
                          ? 'border-[#14B8A6] bg-[#14B8A6]/5 text-[#14B8A6]'
                          : 'border-gray-200 text-gray-500 hover:bg-gray-55'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: PREFERENCES & RESTRICTIONS */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-display font-extrabold text-[#1A1A2E] flex items-center gap-2">
                  <Heart className="text-[#14B8A6] w-5 h-5 animate-pulse" />
                  <span>Preferences & Activity Filters</span>
                </h2>
                <p className="text-xs text-gray-400 font-light mt-0.5">Configure dietary parameters, interest filters, mobility, and languages.</p>
              </div>

              {/* Food Prefs */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Dietary Preferences</label>
                <div className="flex flex-wrap gap-1.5">
                  {foodPrefsList.map(diet => {
                    const isSelected = foodPrefs.includes(diet);
                    return (
                      <button
                        key={diet}
                        type="button"
                        onClick={() => handleToggleFoodPref(diet)}
                        className={`text-[11px] px-3 py-1.5 rounded-lg border font-semibold transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#14B8A6] text-white border-transparent'
                            : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        {diet}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Interests Multi-select */}
              <div className="pt-4 border-t border-gray-100 space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Core Trip Interests (Select all that apply)</label>
                <div className="flex flex-wrap gap-1.5">
                  {interestsList.map(interest => {
                    const isSelected = interests.includes(interest);
                    return (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => handleToggleInterest(interest)}
                        className={`text-[11px] px-3 py-1.5 rounded-lg border font-semibold transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#FF8E72] text-white border-transparent'
                            : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        {interest}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Languages Spoken */}
              <div className="pt-4 border-t border-gray-100 space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Spoken Languages</label>
                <div className="flex flex-wrap gap-1.5">
                  {languagesList.map(lang => {
                    const isSelected = languages.includes(lang);
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => handleToggleLanguage(lang)}
                        className={`text-[11px] px-3 py-1.5 rounded-lg border font-semibold transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#1a1a2e] text-white border-transparent'
                            : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        {lang}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mobility Level Options (Segmented) */}
              <div className="pt-4 border-t border-gray-100 space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Mobility & Accessibility Intensity Level</label>
                <div className="grid grid-cols-3 gap-2 bg-gray-50 p-1 rounded-xl border border-gray-200 max-w-sm">
                  {(['Low', 'Moderate', 'High'] as const).map(lev => (
                    <button
                      key={lev}
                      type="button"
                      onClick={() => setMobility(lev)}
                      className={`text-xs py-2 font-bold rounded-lg transition-all cursor-pointer ${
                        mobility === lev
                          ? 'bg-[#14B8A6] text-white shadow-xs'
                          : 'text-gray-500 hover:text-gray-900'
                      }`}
                    >
                      {lev}
                    </button>
                  ))}
                </div>
                <span className="text-[10px] text-gray-400 block font-light leading-relaxed">
                  {mobility === 'Low' && '✓ Low: Wheelchair accessible checkpoints, flat terrains, and short walking buffers.'}
                  {mobility === 'Moderate' && '✓ Moderate: Standard cobblestones, normal stairs, and museum schedules (2-4km walk).'}
                  {mobility === 'High' && '✓ High: Vertical hiking paths, rapid transit jumps, and intense packing timetables.'}
                </span>
              </div>
            </div>
          )}

          {/* STEP 5: FINAL PERSONALIZED PROFILE SUMMARY VIEW */}
          {step === 5 && (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <div className="w-14 h-14 bg-green-50 text-green-500 mx-auto flex items-center justify-center rounded-full border border-green-200 shadow-md">
                  <CheckCircle2 className="w-8 h-8 text-[#14B8A6]" />
                </div>
                <h2 className="text-xl font-display font-extrabold text-[#1A1A2E]">
                  Your Adventure Profile Is Ready!
                </h2>
                <p className="text-xs text-gray-500 max-w-md mx-auto">
                  We've initialized a dedicated traveler dataset mapping your custom choices into our AI-prompt engine.
                </p>
              </div>

              {/* Profile Bento Summary Sheet */}
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 space-y-6">
                
                {/* Travel Persona Title */}
                <div className="flex flex-col sm:flex-row justify-between items-center border-b border-gray-200/60 pb-4 gap-3">
                  <div className="text-center sm:text-left">
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">PERSONALIZED LEVEL</span>
                    <h3 className="text-[#14B8A6] font-display font-black text-lg">
                      {getTravelPersonaString()}
                    </h3>
                  </div>
                  <span className="bg-[#1A1A2E] text-[#14B8A6] text-xs font-black px-4 py-1.5 rounded-full uppercase border border-[#14B8A6]/20">
                    {currency} Tier Account
                  </span>
                </div>

                {/* Personal particulars details box */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div className="bg-white p-3.5 border border-gray-150 rounded-lg shadow-2xs">
                    <span className="text-[10px] text-gray-400 uppercase block font-semibold mb-1">Traveler</span>
                    <span className="font-bold text-slate-800">{fullName}</span>
                  </div>

                  <div className="bg-white p-3.5 border border-gray-150 rounded-lg shadow-2xs">
                    <span className="text-[10px] text-gray-400 uppercase block font-semibold mb-1">Home Station</span>
                    <span className="font-bold text-slate-800">{homeCity}</span>
                  </div>

                  <div className="bg-white p-3.5 border border-gray-150 rounded-lg shadow-2xs">
                    <span className="text-[10px] text-gray-400 uppercase block font-semibold mb-1">Trip Duration</span>
                    <span className="font-bold text-slate-800 capitalize">
                      {tripDuration === 'weekend' && 'Weekend Trip'}
                      {tripDuration === '1week' && '1 Week'}
                      {tripDuration === '2weeks' && '2 Weeks'}
                      {tripDuration === 'month' && '1 Month+'}
                    </span>
                  </div>
                </div>

                {/* Core Choices */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
                  <div className="bg-white p-4 border border-gray-150 rounded-lg shadow-2xs space-y-3">
                    <h5 className="font-bold text-slate-700 uppercase tracking-wider text-[10px]">Lifestyle Choices</h5>
                    <ul className="space-y-2">
                      <li className="flex justify-between">
                        <span className="text-gray-400">Pacing style:</span>
                        <span className="font-bold capitalize text-slate-800">{travelStyle}</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-400">Accommodations:</span>
                        <span className="font-bold text-slate-800 text-[11px] flex flex-wrap gap-1 justify-end">{accommodation.join(', ')}</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-400">Companions:</span>
                        <span className="font-bold text-slate-800">{companions}</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-white p-4 border border-gray-150 rounded-lg shadow-2xs space-y-3">
                    <h5 className="font-bold text-slate-700 uppercase tracking-wider text-[10px]">Filters & Tags</h5>
                    <ul className="space-y-2">
                      <li className="flex justify-between">
                        <span className="text-gray-400">Food preference:</span>
                        <span className="font-bold text-slate-800">{foodPrefs.join(', ')}</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-400">Core Interests:</span>
                        <span className="font-bold text-slate-800">{interests.slice(0, 3).join(', ')}</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-400">Accessibility:</span>
                        <span className="font-bold text-slate-800">{mobility} mobility</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Estimated Budget Breakdowns */}
                <div className="pt-2">
                  <h5 className="font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-3">Daily Budget Split Guidelines</h5>
                  
                  <div className="bg-white border border-gray-150 rounded-xl p-4 md:p-5 space-y-4">
                    <div className="flex justify-between items-baseline mb-2">
                      <span className="text-xs text-gray-500">Estimated Daily Cost Limit:</span>
                      <span className="text-xl font-black text-[#14B8A6]">
                        {currencySymbols[currency]}{getComputedDailyBudgetValue()} / day
                      </span>
                    </div>

                    {/* Progress bars representation */}
                    <div className="space-y-3 text-xs leading-relaxed text-slate-800">
                      {Object.entries(budgetSplitPercentages).map(([category, percentage]) => {
                        const calculatedCost = Math.round(getComputedDailyBudgetValue() * (percentage / 100));
                        return (
                          <div key={category} className="space-y-1">
                            <div className="flex justify-between text-[11px] font-semibold text-gray-600">
                              <span className="capitalize">{category} ({percentage}%)</span>
                              <span className="font-mono text-[#14B8A6] font-bold">{currencySymbols[currency]}{calculatedCost}</span>
                            </div>
                            <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-[#14B8A6]" 
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

              </div>

              {/* Start exploring launch button */}
              <button
                onClick={handleFinishOnboarding}
                className="w-full bg-[#14B8A6] hover:bg-[#14B8A6]/90 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-[#14B8A6]/10 cursor-pointer transform hover:scale-[1.01] transition-transform duration-200"
              >
                <Sparkles className="w-4 h-4 text-white hover:rotate-12 transition-transform" />
                <span>Start Exploring With WanderWise</span>
              </button>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex justify-between pt-6 border-t border-gray-100 mt-6 select-none">
            {step > 1 && step <= 4 && (
              <button
                type="button"
                onClick={handleBack}
                className="px-4 py-2 text-xs font-bold text-gray-500 hover:text-gray-800 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous Step</span>
              </button>
            )}
            
            {/* Filler placeholder so button pulls right */}
            {step === 1 && <div></div>}
            
            {step <= 4 && (
              <button
                type="button"
                onClick={validateAndNext}
                className="bg-[#14B8A6] text-white hover:bg-[#14B8A6]/90 px-5 py-2 rounded-lg text-xs font-bold transition-all ml-auto flex items-center gap-1 cursor-pointer shadow-xs shadow-[#14B8A6]/10"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}

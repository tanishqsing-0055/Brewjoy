import React, { useState, useEffect } from 'react';
import { 
  Calendar, MapPin, Cloudy, Sun, CheckCircle, Clock, 
  TrendingUp, CreditCard, Award, HelpCircle, ChevronRight, Check
} from 'lucide-react';
import { TravelPersona } from '../types';

interface DashboardTabProps {
  displayName: string;
  travelPersona: TravelPersona;
  onChangePersona: (persona: TravelPersona) => void;
  savedTripsCount: number;
}

export default function DashboardTab({ 
  displayName, 
  travelPersona, 
  onChangePersona,
  savedTripsCount
}: DashboardTabProps) {
  // Budget stats state
  const [spent, setSpent] = useState<number>(() => {
    const cached = localStorage.getItem('ww_spent');
    return cached ? parseFloat(cached) : 1550;
  });

  const [profile] = useState<any>(() => {
    const cached = localStorage.getItem('ww_user_profile');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (e) {}
    }
    return null;
  });

  const getCurrencySymbol = () => {
    if (profile && profile.currency) {
      const symbols: Record<string, string> = { USD: '$', INR: '₹', EUR: '€', GBP: '£' };
      return symbols[profile.currency] || '$';
    }
    return '$';
  };

  const getBudgetLimit = () => {
    if (profile && profile.budgetSplit) {
      const dailySum = Object.values(profile.budgetSplit).reduce((a: any, b: any) => a + b, 0) as number;
      let multiplier = 5;
      if (profile.tripDuration === 'weekend') multiplier = 3;
      if (profile.tripDuration === '1week') multiplier = 7;
      if (profile.tripDuration === '2weeks') multiplier = 14;
      if (profile.tripDuration === 'month') multiplier = 30;
      return (dailySum > 0 ? dailySum : 150) * multiplier;
    }
    return 4000;
  };

  const budgetLimit = getBudgetLimit();
  
  // Quick expense form states
  const [expenseAmount, setExpenseAmount] = useState('');
  const [expenseCategory, setExpenseCategory] = useState('Food');
  const [loggedNotification, setLoggedNotification] = useState(false);

  // Quiz states
  const [quizStep, setQuizStep] = useState(0); // 0 = not started, 1 = pace, 2 = stay, 3 = taste
  const [quizAnswers, setQuizAnswers] = useState({ pace: '', stay: '', taste: '' });

  // Checklist items
  const [checks, setChecks] = useState([
    { id: 1, text: 'Renew travel insurance', done: true },
    { id: 2, text: 'Activate global e-SIM card', done: false },
    { id: 3, text: 'Pack structural walking shoes', done: true },
    { id: 4, text: 'Confirm lodging reservations', done: false },
  ]);

  useEffect(() => {
    localStorage.setItem('ww_spent', spent.toString());
  }, [spent]);

  // Handle circular ring calculation
  const remaining = Math.max(0, budgetLimit - spent);
  const percentage = Math.min(100, Math.round((spent / budgetLimit) * 100));
  const strokeDashoffset = 251.2 - (251.2 * percentage) / 100;

  const toggleCheck = (id: number) => {
    setChecks(prev => prev.map(c => c.id === id ? { ...c, done: !c.done } : c));
  };

  const handleLogExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(expenseAmount);
    if (!isNaN(parsed) && parsed > 0) {
      setSpent(prev => prev + parsed);
      setExpenseAmount('');
      setLoggedNotification(true);
      setTimeout(() => setLoggedNotification(false), 3000);
    }
  };

  const handleQuizAnswer = (key: 'pace' | 'stay' | 'taste', value: string, nextStep: number) => {
    const updated = { ...quizAnswers, [key]: value };
    setQuizAnswers(updated);
    
    if (nextStep > 3) {
      // Calculate resulting persona
      let finalPersona: TravelPersona = 'Cultural Explorer';
      if (updated.pace === 'fast' && updated.stay === 'budget') {
        finalPersona = 'Backpacker Nomad';
      } else if (updated.taste === 'gourmet' || updated.stay === 'luxury') {
        finalPersona = 'Luxury Seeker';
      } else if (updated.stay === 'local' && updated.taste === 'street') {
        finalPersona = 'Culinary Connoisseur';
      } else {
        finalPersona = 'Cultural Explorer';
      }
      
      onChangePersona(finalPersona);
      setQuizStep(4); // Finished step
    } else {
      setQuizStep(nextStep);
    }
  };

  const resetQuiz = () => {
    setQuizStep(1);
    setQuizAnswers({ pace: '', stay: '', taste: '' });
  };

  return (
    <div className="space-y-8 animate-fade-in font-sans">
      {/* Top Welcome Title Grid Header */}
      <div className="bg-white rounded-xl p-6 border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm">
        <div>
          <h2 className="text-2xl font-display font-bold text-[#1A1A2E]" id="dashboard-title">
            Dashboard
          </h2>
          <p className="text-sm text-gray-500 font-light">
            Welcome back, <span className="font-semibold text-[#14B8A6]">{displayName}</span>. Your upcoming adventure starts in <span className="font-bold text-[#FF8E72]">4 days</span>!
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="bg-[#14B8A6]/10 text-[#14B8A6] border border-[#14B8A6]/20 px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 animate-bounce" />
            <span>{travelPersona} Status</span>
          </span>
        </div>
      </div>

      {/* Main Grid Configuration */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Card 1: Upcoming Travel Summary */}
        <div className="lg:col-span-7 bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] text-[#FF8E72] font-bold uppercase tracking-widest block">
                  NEXT TRIP COMING UP
                </span>
                <h3 className="text-lg font-bold text-[#1A1A2E] flex items-center gap-1.5 mt-0.5">
                  Tokyo & Kyoto Cultural Discovery 🇯🇵
                </h3>
              </div>
              <span className="bg-[#1A1A2E] text-white text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider flex items-center gap-1">
                <Clock className="w-3 h-3 text-[#14B8A6]" />
                <span>4 Days Left</span>
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-gray-50 rounded-lg flex items-center gap-3">
                <Calendar className="w-5 h-5 text-[#14B8A6]" />
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">departure date</p>
                  <p className="text-xs font-bold text-gray-700">June 17, 2026</p>
                </div>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg flex items-center gap-3">
                <Cloudy className="w-5 h-5 text-[#FF8E72]" />
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">expected weather</p>
                  <p className="text-xs font-bold text-gray-700">22°C — Light Clouds</p>
                </div>
              </div>
            </div>
            
            {/* Quick action todo list */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                Pre-departure Checklist:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {checks.map(check => (
                  <button
                    key={check.id}
                    onClick={() => toggleCheck(check.id)}
                    className="flex items-center gap-2 px-3 py-2 border rounded-lg hover:bg-gray-50 text-left transition-colors text-xs text-gray-600 w-full"
                  >
                    <CheckCircle className={`w-4 h-4 flex-shrink-0 ${check.done ? 'text-[#14B8A6] fill-[#14B8A6]/10' : 'text-gray-300'}`} />
                    <span className={check.done ? 'line-through text-gray-400' : ''}>
                      {check.text}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-50 flex items-center justify-between text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#14B8A6]" />
              <span>Japan (7 locations mapped)</span>
            </span>
            <span className="font-semibold text-[#14B8A6]">Managed offline</span>
          </div>
        </div>

        {/* Card 2: Interactive Smart Budget Watcher Progress Ring */}
        <div className="lg:col-span-5 bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest">
              Budget Snapshot
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">Visualizing spent ratio dynamically</p>
          </div>

          <div className="flex items-center justify-around py-4">
            {/* SVG custom progress ring */}
            <div className="relative flex items-center justify-center">
              <svg className="w-24 h-24 transform -rotate-90">
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  className="stroke-gray-100 stroke-[8px] fill-transparent"
                />
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  className="stroke-[#14B8A6] stroke-[8px] fill-transparent transition-all duration-500"
                  strokeDasharray="251.2"
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute text-center">
                <span className="text-xl font-black text-[#1A1A2E]">{percentage}%</span>
                <p className="text-[9px] text-gray-400 uppercase font-bold">spent</p>
              </div>
            </div>

            <div className="space-y-1.5 text-right">
              <p className="text-xs text-gray-400 font-semibold">Remaining Limit</p>
              <p className="text-2xl font-black text-[#1A1A2E]">
                {getCurrencySymbol()}{remaining.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
              <p className="text-[10px] text-gray-500">
                Spent: <span className="font-bold text-[#FF8E72]">{getCurrencySymbol()}{spent.toLocaleString('en-US')}</span> of {getCurrencySymbol()}{budgetLimit.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Quick Expense logger formulation */}
          <form onSubmit={handleLogExpense} className="border-t border-[#F8F9FA]/10 md:border-t-slate-100 pt-4 space-y-2">
            <p className="text-[10px] text-gray-400 uppercase font-bold">LOG AN INSTANT PAYMENT</p>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-gray-400 font-bold">{getCurrencySymbol()}</span>
                <input
                  type="number"
                  placeholder="0.00"
                  value={expenseAmount}
                  onChange={e => setExpenseAmount(e.target.value)}
                  className="w-full pl-6 pr-2 py-1.5 border border-gray-100 rounded-lg text-xs bg-gray-50 focus:bg-white focus:outline-none focus:border-[#14B8A6] font-mono"
                  required
                />
              </div>
              <select
                value={expenseCategory}
                onChange={e => setExpenseCategory(e.target.value)}
                className="text-xs px-2 py-1.5 border border-gray-100 rounded-lg bg-gray-50 focus:bg-white focus:outline-none"
              >
                <option value="Food">Food 🍔</option>
                <option value="Shelter">Lodging 🏨</option>
                <option value="Transit">Transit 🚇</option>
                <option value="Event">Sights 🎟️</option>
              </select>
              <button
                type="submit"
                className="bg-[#14B8A6] text-white hover:bg-[#14B8A6]/90 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors"
              >
                Log
              </button>
            </div>
            {loggedNotification && (
              <p className="text-[10px] text-green-500 animate-pulse text-center font-semibold">
                ✓ Expense added! Dashboard numbers refreshed.
              </p>
            )}
          </form>
        </div>

        {/* Card 3: Traveler Persona Interactive Quiz */}
        <div className="lg:col-span-6 bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest">
              Traveler Persona
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">Determine your customizable AI profiling</p>
          </div>

          <div className="py-6 flex-1 flex flex-col justify-center">
            {quizStep === 0 ? (
              <div className="text-center space-y-3">
                <HelpCircle className="w-12 h-12 text-[#14B8A6] mx-auto animate-bounce" />
                <h4 className="text-xs font-bold text-gray-700 uppercase">Interactive Persona Quiz</h4>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  Take a swift 3-question lifestyle quiz and we'll automatically adjust Globi AI packing tips.
                </p>
                <button
                  type="button"
                  onClick={() => setQuizStep(1)}
                  className="mt-2 text-xs font-bold text-[#14B8A6] hover:underline flex items-center gap-1 mx-auto"
                >
                  <span>Start Quiz Selection</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ) : quizStep === 1 ? (
              <div className="space-y-4">
                <p className="text-xs font-bold text-gray-600 uppercase text-center">
                  Question 1/3: What is your preferred pacing?
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => handleQuizAnswer('pace', 'fast', 2)}
                    className="p-3 border rounded-lg hover:border-[#14B8A6] hover:bg-[#14B8A6]/5 text-xs font-semibold text-[#1A1A2E]"
                  >
                    🚀 FAST-PACED (I want to see everything!)
                  </button>
                  <button
                    onClick={() => handleQuizAnswer('pace', 'slow', 2)}
                    className="p-3 border rounded-lg hover:border-[#14B8A6] hover:bg-[#14B8A6]/5 text-xs font-semibold text-[#1A1A2E]"
                  >
                    🏖️ SLOW WALK (Relaxed coffees & bookshops)
                  </button>
                </div>
              </div>
            ) : quizStep === 2 ? (
              <div className="space-y-4">
                <p className="text-xs font-bold text-gray-600 uppercase text-center">
                  Question 2/3: Where do you prefer staying?
                </p>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => handleQuizAnswer('stay', 'budget', 3)}
                    className="p-2 border rounded-lg flex flex-col items-center gap-1 hover:border-[#14B8A6] text-center text-xs"
                  >
                    <span>🎒</span>
                    <span className="font-semibold">Hostel/Nomad</span>
                  </button>
                  <button
                    onClick={() => handleQuizAnswer('stay', 'local', 3)}
                    className="p-2 border rounded-lg flex flex-col items-center gap-1 hover:border-[#14B8A6] text-center text-xs"
                  >
                    <span>🏡</span>
                    <span className="font-semibold">Boutique Villa</span>
                  </button>
                  <button
                    onClick={() => handleQuizAnswer('stay', 'luxury', 3)}
                    className="p-2 border rounded-lg flex flex-col items-center gap-1 hover:border-[#14B8A6] text-center text-xs"
                  >
                    <span>👑</span>
                    <span className="font-semibold">Luxury Resort</span>
                  </button>
                </div>
              </div>
            ) : quizStep === 3 ? (
              <div className="space-y-4">
                <p className="text-xs font-bold text-gray-600 uppercase text-center">
                  Question 3/3: How do you choose local meals?
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => handleQuizAnswer('taste', 'street', 4)}
                    className="p-3 border rounded-lg hover:border-[#14B8A6] text-xs font-semibold"
                  >
                    🍜 STREET MARKET (Raw authenticity)
                  </button>
                  <button
                    onClick={() => handleQuizAnswer('taste', 'gourmet', 4)}
                    className="p-3 border rounded-lg hover:border-[#14B8A6] text-xs font-semibold"
                  >
                    ⭐️ RESTAURANTS (Michelin stars / reservation)
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-green-50 text-green-500 mx-auto flex items-center justify-center border border-green-200">
                  <Check className="w-5 h-5" />
                </div>
                <h4 className="text-xs font-bold text-gray-700 uppercase">Quiz Complete!</h4>
                <p className="text-xs text-gray-500">
                  Your travel profile has been dynamically updated to:
                </p>
                <span className="inline-block bg-[#14B8A6]/10 text-[#14B8A6] font-extrabold text-sm px-3 py-1 rounded-md">
                  {travelPersona}
                </span>
                <p className="text-[10px] text-gray-400 block pt-1">
                  Concierge prompts and custom itinerary generators have adjusted.
                </p>
                <div className="pt-2">
                  <button
                    onClick={resetQuiz}
                    className="text-[11px] font-bold text-gray-400 hover:text-gray-600 underline"
                  >
                    Retake quiz
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-gray-50 pt-3 flex justify-between items-center text-xs">
            <span className="text-gray-400">Current Profile:</span>
            <span className="font-bold text-[#1A1A2E] bg-gray-50 px-2 py-0.5 rounded text-[11px]">
              {travelPersona}
            </span>
          </div>
        </div>

        {/* Card 4: Historical Visited Places Passport stamps */}
        <div className="lg:col-span-6 bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest">
              Globetrotter Stamps
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">Passport stamps earned through historical logs</p>
          </div>

          {/* Stamp elements representation */}
          <div className="grid grid-cols-4 gap-3 py-4">
            <div className="flex flex-col items-center text-center p-2 rounded-xl bg-gray-50 border border-transparent hover:border-[#14B8A6]/20 transition-all group">
              <span className="text-2xl filter drop-shadow hover:scale-110 transition-transform select-none">🇯🇵</span>
              <span className="text-[9px] font-bold text-gray-600 mt-1">Kyoto</span>
              <span className="text-[8px] font-mono text-[#14B8A6] uppercase mt-0.5 font-bold">2026</span>
            </div>
            <div className="flex flex-col items-center text-center p-2 rounded-xl bg-gray-50 border border-transparent hover:border-[#14B8A6]/20 transition-all group">
              <span className="text-2xl filter drop-shadow hover:scale-110 transition-transform select-none">🇫🇷</span>
              <span className="text-[9px] font-bold text-gray-600 mt-1">Paris</span>
              <span className="text-[8px] font-mono text-[#14B8A6] uppercase mt-0.5 font-bold">2025</span>
            </div>
            <div className="flex flex-col items-center text-center p-2 rounded-xl bg-gray-50 border border-transparent hover:border-[#14B8A6]/20 transition-all group">
              <span className="text-2xl filter drop-shadow hover:scale-110 transition-transform select-none">🇮🇩</span>
              <span className="text-[9px] font-bold text-gray-600 mt-1">Bali</span>
              <span className="text-[8px] font-mono text-[#14B8A6] uppercase mt-0.5 font-bold">2024</span>
            </div>
            <div className="flex flex-col items-center text-center p-2 rounded-xl bg-gray-50 border border-dashed border-gray-200 justify-center">
              <span className="text-gray-300 text-lg font-black">+</span>
              <span className="text-[8px] font-bold text-gray-400 uppercase mt-0.5">Locked</span>
            </div>
          </div>

          <div className="border-t border-gray-50 pt-3 flex justify-between items-center text-xs">
            <span className="text-gray-400">Total Savored Spots:</span>
            <span className="font-bold text-[#1A1A2E] bg-gray-50 px-2 py-0.5 rounded text-[11px]">
              14 unique cities
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

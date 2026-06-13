import { useState } from 'react';
import { 
  Globe, Sparkles, Compass, DollarSign, Bot, BarChart3, 
  Mail, ArrowRight, Play, Check, Star, Smile, ChevronRight, Lock
} from 'lucide-react';

interface LandingViewProps {
  onLaunchApp: () => void;
}

export default function LandingView({ onLaunchApp }: LandingViewProps) {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A2E] font-sans selection:bg-[#14B8A6] selection:text-white">
      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#14B8A6] rounded-lg flex items-center justify-center shadow-md shadow-[#14B8A6]/20">
              <Globe className="w-5 h-5 text-white animate-pulse" />
            </div>
            <span className="font-display font-extrabold text-xl tracking-tight text-[#1A1A2E]">
              WanderWise
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 font-medium text-gray-600 text-sm">
            <a href="#features" className="hover:text-[#14B8A6] transition-colors">Plan</a>
            <a href="#features" className="hover:text-[#14B8A6] transition-colors">Destinations</a>
            <a href="#pricing" className="hover:text-[#14B8A6] transition-colors">Pricing</a>
            <a href="#testimonials" className="hover:text-[#14B8A6] transition-colors">Community</a>
          </div>

          <div>
            <button 
              onClick={onLaunchApp}
              className="bg-[#14B8A6] text-white hover:bg-[#14B8A6]/90 px-5 py-2.5 rounded-lg text-sm font-semibold cursor-pointer transition-all duration-200 shadow-sm shadow-[#14B8A6]/10 active:scale-95"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="bg-gradient-to-br from-[#1A1A2E] to-[#0d3b36] py-16 md:py-24 px-6 text-white relative overflow-hidden">
        {/* Abstract design elements matching the background art descriptor */}
        <div className="absolute top-1/4 right-[10%] w-96 h-96 bg-gradient-to-b from-[#14B8A6]/10 to-transparent rounded-full filter blur-3xl pointer-events-none"></div>
        <div className="absolute -top-10 right-[5%] w-72 h-72 bg-radial from-[#FF8E72]/20 to-transparent rounded-full filter blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-[#14B8A6]">
              <Sparkles className="w-3.5 h-3.5 text-[#FF8E72]" />
              <span>Smart Travel Companion</span>
            </div>
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-tight">
              Your AI-Powered <br />
              <span className="bg-gradient-to-r from-[#14B8A6] via-teal-300 to-[#FF8E72] bg-clip-text text-transparent">
                Travel Companion
              </span>
            </h1>
            <p className="text-gray-300 text-lg sm:text-xl font-light leading-relaxed max-w-xl">
              Stop searching, start experiencing. WanderWise uses advanced AI to craft itineraries perfectly tailored to your budget and wanderlust.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button 
                onClick={onLaunchApp}
                className="px-8 py-3.5 rounded-lg font-bold bg-[#14B8A6] text-white hover:bg-[#14B8A6]/95 transition-all duration-200 shadow-xl shadow-[#14B8A6]/20 flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
              >
                <span>Plan Your Trip</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a 
                href="#how-it-works"
                className="px-8 py-3.5 rounded-lg font-bold border border-white/30 text-white hover:bg-white/10 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 text-[#FF8E72] fill-[#FF8E72]" />
                <span>How it Works</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            {/* Elegant Hero Art - Mountain Emoji Concept */}
            <div className="w-full max-w-sm aspect-video sm:aspect-square bg-gradient-to-b from-transparent to-[#14B8A6]/20 radial-gradient(circle_at_70%_30%,_#FF8E72_0%,_transparent_40%) rounded-[24px] border border-white/10 hover:border-white/20 transition-all duration-500 shadow-2xl p-8 flex flex-col justify-between relative group">
              <div className="absolute inset-0 bg-[#1A1A2E]/40 rounded-[23px] -z-10 backdrop-blur-[2px]"></div>
              
              <div className="flex justify-between items-start">
                <span className="text-[80px] leading-none select-none filter drop-shadow-md group-hover:scale-110 transition-transform duration-300">
                  🏔️✈️
                </span>
                <span className="bg-[#14B8A6]/20 text-[#14B8A6] border border-[#14B8A6]/30 text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider backdrop-blur-sm">
                  Smart Agent
                </span>
              </div>

              <div className="space-y-2 relative z-10 bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <Bot className="w-4 h-4 text-[#14B8A6]" />
                  <span className="text-xs font-bold text-[#14B8A6]">AI Travel Concierge</span>
                </div>
                <p className="text-xs text-gray-300 font-mono italic">
                  "I've optimized your schedules! Weather radar expects rain at 4 PM, swapping your pagoda tour with sake tasting."
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Features Grid & Concept */}
      <section id="features" className="py-20 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-[#14B8A6] uppercase text-xs font-bold tracking-widest">
              APP CAPABILITIES
            </h2>
            <p className="font-display font-black text-3xl sm:text-4xl text-[#1A1A2E]">
              Custom Travel Toolkit
            </p>
            <p className="text-gray-500 font-light text-sm sm:text-base">
              Say goodbye to stressful tabs and scattered sticky notes. Our modular features organize everything in a unified AI dashboard.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="p-6 rounded-xl border border-gray-100 hover:border-[#14B8A6]/30 bg-white shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-10 h-10 bg-[#14B8A6]/10 text-[#14B8A6] rounded-lg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-5 h-5 text-[#14B8A6]" />
                </div>
                <h4 className="font-bold text-[#1a1a2e] text-base mb-1.5">AI Trip Planner</h4>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Bespoke schedules in seconds. Specify your destination, style, and budget for customized day-by-day itineraries.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-xl border border-gray-100 hover:border-[#14B8A6]/30 bg-white shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-10 h-10 bg-[#14B8A6]/10 text-[#14B8A6] rounded-lg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Compass className="w-5 h-5 text-[#14B8A6]" />
                </div>
                <h4 className="font-bold text-[#1a1a2e] text-base mb-1.5">City Explorer</h4>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Unlock hidden local gems. Skip tourist traps with crowd-sourced local spots and custom sightseeing guides.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-xl border border-gray-100 hover:border-[#14B8A6]/30 bg-white shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-10 h-10 bg-[#14B8A6]/10 text-[#14B8A6] rounded-lg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <DollarSign className="w-5 h-5 text-[#14B8A6]" />
                </div>
                <h4 className="font-bold text-[#1a1a2e] text-base mb-1.5">Smart Budget</h4>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Stay on track effortlessly. Visualize expenses across food, accommodation, transit, and events perfectly.
                </p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-xl border border-gray-100 hover:border-[#14B8A6]/30 bg-white shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-10 h-10 bg-[#14B8A6]/10 text-[#14B8A6] rounded-lg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Bot className="w-5 h-5 text-[#14B8A6]" />
                </div>
                <h4 className="font-bold text-[#1a1a2e] text-base mb-1.5">Globi AI</h4>
                <p className="text-gray-500 text-xs leading-relaxed">
                  24/7 travel concierge. Instantly ask questions about packing, translations, safety alerts, or transit schedules.
                </p>
              </div>
            </div>

            {/* Feature 5 */}
            <div className="p-6 rounded-xl border border-gray-100 hover:border-[#14B8A6]/30 bg-white shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-10 h-10 bg-[#14B8A6]/10 text-[#14B8A6] rounded-lg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <BarChart3 className="w-5 h-5 text-[#14B8A6]" />
                </div>
                <h4 className="font-bold text-[#1a1a2e] text-base mb-1.5">Insights</h4>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Real-time travel data. Track your travel persona profile, countries visited, and earn custom explore stamps.
                </p>
              </div>
            </div>

            {/* Feature 6 */}
            <div className="p-6 rounded-xl border border-gray-100 hover:border-[#14B8A6]/30 bg-white shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-10 h-10 bg-[#14B8A6]/10 text-[#14B8A6] rounded-lg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5 text-[#14B8A6]" />
                </div>
                <h4 className="font-bold text-[#1a1a2e] text-base mb-1.5">Itineraries</h4>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Sync to your inbox. Take your plan completely offline on mobile or export custom-formatted PDF summaries.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works timeline */}
      <section id="how-it-works" className="py-20 bg-[#F8F9FA] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-[#FF8E72] uppercase text-xs font-bold tracking-widest">
              THE WORKFLOW
            </h2>
            <p className="font-display font-black text-3xl sm:text-4xl text-[#1A1A2E]">
              Four Steps to Freedom
            </p>
            <p className="text-gray-500 font-light text-sm sm:text-base">
              How WanderWise coordinates your dream vacation roadmap effortlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-[28px] left-[12%] right-[12%] h-[2px] bg-gray-200 -z-0"></div>

            <div className="flex flex-col items-center text-center relative z-10 group">
              <div className="w-14 h-14 rounded-full bg-white border-2 border-[#14B8A6] text-[#14B8A6] flex items-center justify-center font-display font-bold text-lg shadow-sm group-hover:bg-[#14B8A6] group-hover:text-white transition-all duration-300">
                01
              </div>
              <h5 className="font-bold text-[#1A1A2E] mt-4 mb-1">Set Your Profile</h5>
              <p className="text-gray-500 text-xs max-w-xs px-2">
                Choose your destination dates, travel style matching your persona, and overall budget tiers.
              </p>
            </div>

            <div className="flex flex-col items-center text-center relative z-10 group">
              <div className="w-14 h-14 rounded-full bg-white border-2 border-[#FF8E72] text-[#FF8E72] flex items-center justify-center font-display font-bold text-lg shadow-sm group-hover:bg-[#FF8E72] group-hover:text-white transition-all duration-300">
                02
              </div>
              <h5 className="font-bold text-[#1A1A2E] mt-4 mb-1">Generate AI Drafts</h5>
              <p className="text-gray-500 text-xs max-w-xs px-2">
                Our custom backend uses Gemini to output structured itineraries packed with localized gems.
              </p>
            </div>

            <div className="flex flex-col items-center text-center relative z-10 group">
              <div className="w-14 h-14 rounded-full bg-white border-2 border-[#14B8A6] text-[#14B8A6] flex items-center justify-center font-display font-bold text-lg shadow-sm group-hover:bg-[#14B8A6] group-hover:text-white transition-all duration-300">
                03
              </div>
              <h5 className="font-bold text-[#1A1A2E] mt-4 mb-1">Interactive Customization</h5>
              <p className="text-gray-500 text-xs max-w-xs px-2">
                Swap activities, adjust expense tracking targets, and ask Globi AI concierge for quick custom packs.
              </p>
            </div>

            <div className="flex flex-col items-center text-center relative z-10 group">
              <div className="w-14 h-14 rounded-full bg-white border-2 border-[#FF8E72] text-[#FF8E72] flex items-center justify-center font-display font-bold text-lg shadow-sm group-hover:bg-[#FF8E72] group-hover:text-white transition-all duration-300">
                04
              </div>
              <h5 className="font-bold text-[#1A1A2E] mt-4 mb-1">Travel & PDF Sync</h5>
              <p className="text-gray-500 text-xs max-w-xs px-2">
                Take your trip companion mobile on the go, download PDF exports, and log achievements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
            <h2 className="text-[#14B8A6] uppercase text-xs font-bold tracking-widest">
              MEMBERSHIPS
            </h2>
            <p className="font-display font-black text-3xl sm:text-4xl text-[#1A1A2E]">
              Flexible plans for any budget
            </p>
            <div className="flex items-center justify-center gap-4 pt-2">
              <span className={`text-sm ${!isAnnual ? 'text-[#1A1A2E] font-bold' : 'text-gray-400'}`}>Monthly</span>
              <button 
                onClick={() => setIsAnnual(!isAnnual)}
                className="w-12 h-6 rounded-full bg-[#1A1A2E] p-1 flex items-center transition-all cursor-pointer"
              >
                <div className={`w-4 h-4 rounded-full bg-[#14B8A6] transition-transform duration-200 ${isAnnual ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
              <span className={`text-sm flex items-center gap-2 ${isAnnual ? 'text-[#1a1a2e]' : 'text-gray-400 font-semibold'}`}>
                <span>Annually</span>
                <span className="bg-[#FF8E72]/10 border border-[#FF8E72]/20 text-[#FF8E72] text-[10px] uppercase font-bold px-2 py-0.5 rounded-full">
                  Save 20%
                </span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Tier */}
            <div className="bg-white border border-gray-100 rounded-2xl p-8 flex flex-col justify-between hover:shadow-lg transition-all duration-300 relative">
              <div className="space-y-4">
                <h4 className="font-display font-bold text-lg text-[#1A1A2E]">Free</h4>
                <p className="text-gray-400 text-xs">Standard basic trip outlines for casual trips</p>
                <div className="flex items-baseline gap-1 text-[#1A1A2E]">
                  <span className="text-4xl font-extrabold tracking-tight">$0</span>
                  <span className="text-gray-500 text-xs">/month</span>
                </div>
                <div className="border-t border-gray-100 pt-5 space-y-3 text-xs text-gray-600">
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#14B8A6]" />
                    <span>Basic itinerary generator (Up to 3 days)</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#14B8A6]" />
                    <span>Basic expense logger</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-gray-300 line-through">
                    <X className="w-4 h-4" />
                    <span>24/7 AI chat with Concierge Globi</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={onLaunchApp}
                className="mt-8 w-full py-2.5 rounded-xl border border-gray-200 text-gray-700 font-semibold hover:border-[#14B8A6] hover:text-[#14B8A6] transition-colors cursor-pointer"
              >
                Get Started
              </button>
            </div>

            {/* Pro Tier (Explorer) */}
            <div className="bg-white border-2 border-[#14B8A6] rounded-2xl p-8 flex flex-col justify-between hover:shadow-xl transition-all duration-300 relative transform md:scale-105 shadow-md">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#14B8A6] to-[#0d3b36] text-white text-[10px] uppercase font-bold tracking-widest px-4 py-1.5 rounded-full">
                Most Popular
              </div>
              <div className="space-y-4">
                <h4 className="font-display font-bold text-lg text-[#1A1A2E]">Explorer</h4>
                <p className="text-gray-400 text-xs">Unchained AI generation and offline companion support.</p>
                <div className="flex items-baseline gap-1 text-[#1A1A2E]">
                  <span className="text-5xl font-extrabold tracking-tight">
                    ${isAnnual ? '9' : '12'}
                  </span>
                  <span className="text-gray-500 text-xs">/month</span>
                </div>
                <div className="border-t border-gray-200 pt-5 space-y-3 text-xs text-gray-700">
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#14B8A6]" />
                    <span><strong>Unlimited</strong> AI suggested custom trips</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#14B8A6]" />
                    <span>Interactive Globi AI Assistant in real time</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#14B8A6]" />
                    <span>Smart budget analytics & category charts</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#14B8A6]" />
                    <span>Personalized Travel Persona badges</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={onLaunchApp}
                className="mt-8 w-full py-2.5 rounded-xl bg-[#14B8A6] text-white hover:bg-[#14B8A6]/90 font-bold transition-all duration-200 shadow-md shadow-[#14B8A6]/10 active:scale-95 cursor-pointer"
              >
                Go Explorer
              </button>
            </div>

            {/* Premium Tier (Wanderer) */}
            <div className="bg-white border border-gray-100 rounded-2xl p-8 flex flex-col justify-between hover:shadow-lg transition-all duration-300 relative">
              <div className="space-y-4">
                <h4 className="font-display font-bold text-lg text-[#1A1A2E]">Wanderer</h4>
                <p className="text-gray-400 text-xs">Absolute luxury and custom group itinerary collaboration</p>
                <div className="flex items-baseline gap-1 text-[#1A1A2E]">
                  <span className="text-4xl font-extrabold tracking-tight">
                    ${isAnnual ? '19' : '24'}
                  </span>
                  <span className="text-gray-500 text-xs">/month</span>
                </div>
                <div className="border-t border-gray-100 pt-5 space-y-3 text-xs text-gray-600">
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#14B8A6]" />
                    <span>Everything in Explorer plan</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#14B8A6]" />
                    <span>Offline offline maps with GPS backup</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#14B8A6]" />
                    <span>24/7 dedicated local advisor help desk</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={onLaunchApp}
                className="mt-8 w-full py-2.5 rounded-xl border border-[#1A1A2E] text-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white font-semibold transition-all cursor-pointer"
              >
                Go Premium
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-[#14B8A6] uppercase text-xs font-bold tracking-widest">
              REVIEWS
            </h2>
            <p className="font-display font-black text-3xl sm:text-4xl text-[#1A1A2E]">
              Vetted by Actual Globetrotters
            </p>
            <p className="text-gray-500 font-light text-sm sm:text-base">
              Discover why over 50,000 smart tourists coordinate their journeys on WanderWise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl border border-gray-100 flex flex-col justify-between shadow-sm hover:scale-[1.01] transition-transform">
              <div className="space-y-4">
                <div className="flex text-amber-400 gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-gray-600 text-xs italic leading-relaxed">
                  "Globi literally saved my trip in Tokyo! Found an incredible hidden sushi spot in Ginza that was entirely local, and translated the menu smoothly. WanderWise is an absolute game-changer!"
                </p>
              </div>
              <div className="flex items-center gap-3.5 pt-4 mt-6 border-t border-gray-50">
                <div className="w-10 h-10 rounded-full bg-cover bg-center border border-gray-100" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80')` }} />
                <div>
                  <h6 className="text-[13px] font-bold text-[#1A1A2E]">Sarah Jenkins</h6>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Solo Backpacker</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-100 flex flex-col justify-between shadow-sm hover:scale-[1.01] transition-transform">
              <div className="space-y-4">
                <div className="flex text-amber-400 gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-gray-600 text-xs italic leading-relaxed">
                  "Planning a 10-day Eurotrip for a family of five is stressful. WanderWise did the heavy lifting in seconds and kept our activities perfectly synchronized without exhausting my kids!"
                </p>
              </div>
              <div className="flex items-center gap-3.5 pt-4 mt-6 border-t border-gray-50">
                <div className="w-10 h-10 rounded-full bg-cover bg-center border border-gray-100" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80')` }} />
                <div>
                  <h6 className="text-[13px] font-bold text-[#1A1A2E]">David Chen</h6>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Family Coordinator</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-100 flex flex-col justify-between shadow-sm hover:scale-[1.01] transition-transform">
              <div className="space-y-4">
                <div className="flex text-amber-400 gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-gray-600 text-xs italic leading-relaxed">
                  "The pocket budget tracking and customizable destination map is amazing. I've been using the Travel Persona badge setup to filter spots matching my nomad style, it is very precise."
                </p>
              </div>
              <div className="flex items-center gap-3.5 pt-4 mt-6 border-t border-gray-50">
                <div className="w-10 h-10 rounded-full bg-cover bg-center border border-gray-100" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80')` }} />
                <div>
                  <h6 className="text-[13px] font-bold text-[#1A1A2E]">Elena Rostova</h6>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Digital Nomad</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Wrap */}
      <section className="bg-gradient-to-br from-[#1A1A2E] to-[#0d3b36] py-16 px-6 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[#14B8A6]/5 pointer-events-none"></div>
        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <Sparkles className="w-10 h-10 text-[#FF8E72] mx-auto animate-pulse" />
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
            Ready to wander wiser?
          </h2>
          <p className="text-gray-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-light">
            Coordinate with your private AI concierge instantly. Build pristine, localized day schedules in 3 seconds.
          </p>
          <div className="pt-4">
            <button 
              onClick={onLaunchApp}
              className="px-8 py-4 bg-[#14B8A6] hover:bg-[#14B8A6]/95 text-white font-bold rounded-lg transition-all shadow-lg shadow-[#14B8A6]/10 active:scale-95 cursor-pointer inline-flex items-center gap-2"
            >
              <span>Launch Custom App</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Elegant Footer */}
      <footer className="bg-[#1A1A2E] py-12 px-6 border-t border-white/10 text-gray-400 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-white">
            <div className="w-6 h-6 bg-[#14B8A6] rounded flex items-center justify-center">
              <Globe className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-display font-black tracking-tight text-sm">WanderWise</span>
          </div>
          <div>
            <p>© 2026 WanderWise. Real-time travel intelligence dashboard prototype.</p>
          </div>
          <div className="flex items-center gap-6 font-medium">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
            <span className="hover:text-white cursor-pointer">Support Help Desk</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Simple placeholder fallback helper for non-imported files
const X = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

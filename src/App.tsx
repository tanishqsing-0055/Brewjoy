import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Map, Compass, MessageSquareCode, 
  Settings, LogOut, Globe, Sparkles, Navigation
} from 'lucide-react';
import LandingView from './components/LandingView';
import DashboardTab from './components/DashboardTab';
import TripsTab from './components/TripsTab';
import ExploreTab from './components/ExploreTab';
import GlobiChatTab from './components/GlobiChatTab';
import ProfileTab from './components/ProfileTab';
import LoginScreen from './components/LoginScreen';
import OnboardingWizard from './components/OnboardingWizard';
import { ActiveTab, TravelPersona, Trip } from './types';

export default function App() {
  // Navigation / Shell view states
  const [view, setView] = useState<'landing' | 'app'>(() => {
    const cached = localStorage.getItem('ww_active_view');
    return (cached === 'app') ? 'app' : 'landing';
  });

  const [activeTab, setActiveTab] = useState<ActiveTab>(() => {
    const cached = localStorage.getItem('ww_active_tab');
    return (cached as ActiveTab) || 'dashboard';
  });

  // Auth / Onboarding states
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string; isGuest?: boolean } | null>(() => {
    const cached = localStorage.getItem('ww_current_user');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  const [userProfile, setUserProfile] = useState<any>(() => {
    const cached = localStorage.getItem('ww_user_profile');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  // User details state (synced with userProfile if available)
  const [displayName, setDisplayName] = useState(() => {
    const cachedProfile = localStorage.getItem('ww_user_profile');
    if (cachedProfile) {
      try {
        const prof = JSON.parse(cachedProfile);
        if (prof.name) return prof.name;
      } catch (e) {}
    }
    return localStorage.getItem('ww_user_name') || 'Alex Nomad';
  });

  const [travelerPersona, setTravelerPersona] = useState<TravelPersona>(() => {
    const cachedProfile = localStorage.getItem('ww_user_profile');
    if (cachedProfile) {
      try {
        const prof = JSON.parse(cachedProfile);
        if (prof.travelPersona) return prof.travelPersona;
      } catch (e) {}
    }
    return (localStorage.getItem('ww_traveler_persona') as TravelPersona) || 'Cultural Explorer';
  });

  // Keep a count of saved trips to show dynamic badges on the sidebar
  const [savedTripsCount, setSavedTripsCount] = useState(0);

  useEffect(() => {
    localStorage.setItem('ww_active_view', view);
  }, [view]);

  useEffect(() => {
    localStorage.setItem('ww_active_tab', activeTab);
  }, [activeTab]);

  useEffect(() => {
    localStorage.setItem('ww_user_name', displayName);
  }, [displayName]);

  useEffect(() => {
    localStorage.setItem('ww_traveler_persona', travelerPersona);
  }, [travelerPersona]);

  // Read saved trips count directly on mount or tab changes
  useEffect(() => {
    const updateCount = () => {
      const cached = localStorage.getItem('ww_saved_trips');
      if (cached) {
        try {
          const list: Trip[] = JSON.parse(cached);
          setSavedTripsCount(list.length);
        } catch (err) {
          console.error(err);
        }
      }
    };
    updateCount();
    window.addEventListener('storage', updateCount);
    return () => window.removeEventListener('storage', updateCount);
  }, [activeTab, view]);

  const handleLaunchApp = () => {
    setView('app');
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    if (confirm('Are you sure you would like to sign out? This will clear your local active login and onboarding profile.')) {
      localStorage.removeItem('ww_current_user');
      localStorage.removeItem('ww_user_profile');
      setCurrentUser(null);
      setUserProfile(null);
      setDisplayName('Guest Traveller');
      setTravelerPersona('Cultural Explorer');
      setView('landing');
    }
  };

  const handleLoginSuccess = (userData: { name: string; email: string; isGuest?: boolean }) => {
    setCurrentUser(userData);
    setDisplayName(userData.name);
    // If they already have a full user profile stored from a previous login session, load it!
    const cachedProfile = localStorage.getItem('ww_user_profile');
    if (cachedProfile) {
      try {
        const prof = JSON.parse(cachedProfile);
        if (prof.completed) {
          setUserProfile(prof);
          setDisplayName(prof.name);
          setTravelerPersona(prof.travelPersona);
        }
      } catch (e) {}
    }
  };

  const handleOnboardingFinish = (profile: any) => {
    setUserProfile(profile);
    setDisplayName(profile.name);
    setTravelerPersona(profile.travelPersona);
  };

  if (view === 'landing') {
    return <LandingView onLaunchApp={handleLaunchApp} />;
  }

  // Under the APP view, check login session
  if (!currentUser) {
    return <LoginScreen onSuccess={handleLoginSuccess} />;
  }

  // Check Onboarding completion status
  if (!userProfile) {
    return <OnboardingWizard initialName={currentUser.name} onFinish={handleOnboardingFinish} />;
  }

  return (
    <div className="flex h-screen w-full bg-[#F8F9FA] overflow-hidden text-slate-800 font-sans select-none">
      {/* Sidebar with the navy blueprint background */}
      <aside className="w-64 bg-[#1A1A2E] text-slate-350 flex flex-col justify-between py-6 flex-shrink-0 animate-slide-in border-r border-[#14B8A6]/10 shadow-[2px_0_12px_rgba(0,0,0,0.15)] relative z-20">
        
        <div className="space-y-6">
          {/* Logo container block */}
          <div className="px-6 flex items-center gap-3">
            <div className="w-8 h-8 bg-[#14B8A6] rounded-lg flex items-center justify-center shadow-lg shadow-[#14B8A6]/20">
              <Globe className="w-4.5 h-4.5 text-white animate-pulse" />
            </div>
            <span className="font-display font-extrabold text-white text-lg tracking-tight">
              WanderWise
            </span>
          </div>

          {/* Navigation Links with custom active state colors/borders */}
          <div className="space-y-1">
            <button
              onClick={() => setActiveTab('dashboard')}
              id="sidebar-dashboard-btn"
              className={`w-full px-6 py-3 flex items-center gap-3.5 text-xs font-bold transition-all ${activeTab === 'dashboard' ? 'text-white bg-[#14B8A6]/10 border-l-4 border-[#14B8A6]' : 'text-slate-400 hover:text-white hover:bg-white/5 border-l-4 border-transparent'}`}
            >
              <LayoutDashboard className={`w-4.5 h-4.5 ${activeTab === 'dashboard' ? 'text-[#14B8A6]' : 'text-slate-400'}`} />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab('trips')}
              id="sidebar-trips-btn"
              className={`w-full px-6 py-3 flex items-center gap-3.5 justify-between text-xs font-bold transition-all ${activeTab === 'trips' ? 'text-white bg-[#14B8A6]/10 border-l-4 border-[#14B8A6]' : 'text-slate-400 hover:text-white hover:bg-white/5 border-l-4 border-transparent'}`}
            >
              <div className="flex items-center gap-3.5">
                <Map className={`w-4.5 h-4.5 ${activeTab === 'trips' ? 'text-[#14B8A6]' : 'text-slate-400'}`} />
                <span>My Trips</span>
              </div>
              {savedTripsCount > 0 && (
                <span className="bg-[#FF8E72] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {savedTripsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('explore')}
              id="sidebar-explore-btn"
              className={`w-full px-6 py-3 flex items-center gap-3.5 text-xs font-bold transition-all ${activeTab === 'explore' ? 'text-white bg-[#14B8A6]/10 border-l-4 border-[#14B8A6]' : 'text-slate-400 hover:text-white hover:bg-white/5 border-l-4 border-transparent'}`}
            >
              <Compass className={`w-4.5 h-4.5 ${activeTab === 'explore' ? 'text-[#14B8A6]' : 'text-slate-400'}`} />
              <span>Explore Cities</span>
            </button>

            <button
              onClick={() => setActiveTab('chat')}
              id="sidebar-chat-btn"
              className={`w-full px-6 py-3 flex items-center gap-3.5 text-xs font-bold transition-all ${activeTab === 'chat' ? 'text-white bg-[#14B8A6]/10 border-l-4 border-[#14B8A6]' : 'text-slate-400 hover:text-white hover:bg-white/5 border-l-4 border-transparent'}`}
            >
              <MessageSquareCode className={`w-4.5 h-4.5 ${activeTab === 'chat' ? 'text-[#14B8A6]' : 'text-slate-400'}`} />
              <span>Globi AI Butler</span>
            </button>

            <button
              onClick={() => setActiveTab('profile')}
              id="sidebar-profile-btn"
              className={`w-full px-6 py-3 flex items-center gap-3.5 text-xs font-bold transition-all ${activeTab === 'profile' ? 'text-white bg-[#14B8A6]/10 border-l-4 border-[#14B8A6]' : 'text-slate-400 hover:text-white hover:bg-white/5 border-l-4 border-transparent'}`}
            >
              <Settings className={`w-4.5 h-4.5 ${activeTab === 'profile' ? 'text-[#14B8A6]' : 'text-slate-400'}`} />
              <span>Settings</span>
            </button>
          </div>
        </div>

        {/* User Account / Signout Row */}
        <div className="px-5 pt-4 border-t border-white/10 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#FF8E72]/15 text-[#FF8E72] flex items-center justify-center font-bold border border-[#FF8E72]/20">
              {displayName.charAt(0)}
            </div>
            <div className="text-left">
              <h5 className="text-xs font-bold text-white leading-none whitespace-nowrap overflow-hidden text-ellipsis max-w-[120px]">
                {displayName}
              </h5>
              <span className="text-[10px] text-[#14B8A6] font-semibold">
                Pro Explorer
              </span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2 bg-white/5 hover:bg-red-500/10 hover:text-red-400 text-slate-400 rounded-lg text-xs font-bold border-none transition-all cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-1 overflow-y-auto px-6 py-8 md:px-8 space-y-8 h-screen relative z-10">
        {/* Dynamic component mounting per tab selection */}
        {activeTab === 'dashboard' && (
          <DashboardTab 
            displayName={displayName} 
            travelPersona={travelerPersona}
            onChangePersona={setTravelerPersona}
            savedTripsCount={savedTripsCount}
          />
        )}
        {activeTab === 'trips' && (
          <TripsTab 
            displayName={displayName}
            travelerPersona={travelerPersona}
          />
        )}
        {activeTab === 'explore' && (
          <ExploreTab />
        )}
        {activeTab === 'chat' && (
          <GlobiChatTab />
        )}
        {activeTab === 'profile' && (
          <ProfileTab 
            displayName={displayName}
            setDisplayName={setDisplayName}
            travelerPersona={travelerPersona}
            setTravelerPersona={setTravelerPersona}
          />
        )}
      </main>
    </div>
  );
}

import React, { useState } from 'react';
import { Globe, Mail, Lock, User, ArrowRight, AlertCircle, X } from 'lucide-react';

interface LoginScreenProps {
  onSuccess: (userData: { name: string; email: string; isGuest?: boolean }) => void;
}

export default function LoginScreen({ onSuccess }: LoginScreenProps) {
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');
  
  // Sign In values
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');

  // Sign Up values
  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [signUpConfirmPassword, setSignUpConfirmPassword] = useState('');

  // Toast / alert state
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'error' | 'success'>('error');

  const showToast = (message: string, type: 'error' | 'success' = 'error') => {
    setToastMessage(message);
    setToastType(type);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signInEmail || !signInPassword) {
      showToast('Please fill in all fields.');
      return;
    }

    const rawUsers = localStorage.getItem('ww_auth_users');
    let users = [];
    if (rawUsers) {
      try {
        users = JSON.parse(rawUsers);
      } catch (err) {
        users = [];
      }
    }

    const matchedUser = users.find(
      (u: any) => u.email.toLowerCase() === signInEmail.trim().toLowerCase() && u.password === signInPassword
    );

    if (matchedUser) {
      // Set current session
      const sessionUser = { name: matchedUser.name, email: matchedUser.email };
      localStorage.setItem('ww_current_user', JSON.stringify(sessionUser));
      showToast('Welcome back! Loading custom session...', 'success');
      setTimeout(() => {
        onSuccess(sessionUser);
      }, 800);
    } else {
      showToast('Invalid email or password. Please verify your credentials or sign up.');
    }
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signUpName || !signUpEmail || !signUpPassword || !signUpConfirmPassword) {
      showToast('All sign up fields are required.');
      return;
    }

    if (signUpPassword !== signUpConfirmPassword) {
      showToast('Passwords do not match. Please verify.');
      return;
    }

    if (signUpPassword.length < 6) {
      showToast('Password should be at least 6 characters long.');
      return;
    }

    const rawUsers = localStorage.getItem('ww_auth_users');
    let users = [];
    if (rawUsers) {
      try {
        users = JSON.parse(rawUsers);
      } catch (err) {
        users = [];
      }
    }

    const emailExists = users.some(
      (u: any) => u.email.toLowerCase() === signUpEmail.trim().toLowerCase()
    );

    if (emailExists) {
      showToast('An account with this email address already exists.');
      return;
    }

    // Save and sign in
    const newUser = {
      name: signUpName.trim(),
      email: signUpEmail.trim(),
      password: signUpPassword,
    };

    users.push(newUser);
    localStorage.setItem('ww_auth_users', JSON.stringify(users));

    const sessionUser = { name: newUser.name, email: newUser.email };
    localStorage.setItem('ww_current_user', JSON.stringify(sessionUser));
    
    showToast('Account created successfully! Preparing onboarding...', 'success');
    setTimeout(() => {
      onSuccess(sessionUser);
    }, 1000);
  };

  const handleGuestContinue = () => {
    const guestUser = { name: 'Guest Traveller', email: 'guest@wanderwise.com', isGuest: true };
    localStorage.setItem('ww_current_user', JSON.stringify(guestUser));
    onSuccess(guestUser);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#1A1A2E] to-[#0d3b36] flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden font-sans">
      
      {/* Visual background accents */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#14B8A6]/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#FF8E72]/10 rounded-full blur-3xl -z-10"></div>

      {/* Brand Header */}
      <div className="text-center mb-8 flex flex-col items-center max-w-sm">
        <div className="w-12 h-12 bg-[#14B8A6] rounded-xl flex items-center justify-center shadow-lg shadow-[#14B8A6]/20 mb-3">
          <Globe className="w-6 h-6 text-white animate-spin-slow" />
        </div>
        <h1 className="text-3xl font-display font-extrabold text-white tracking-tight">
          WanderWise
        </h1>
        <p className="text-slate-350 text-xs mt-1 text-center select-none">
          Your AI Travel Companion — Smarter itineraries, simpler budgets.
        </p>
      </div>

      {/* Main card */}
      <div className="w-full max-w-md bg-slate-900/45 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl space-y-6 relative z-10 text-white">
        
        {/* Custom Toast Alert */}
        {toastMessage && (
          <div className={`absolute top-4 left-4 right-4 p-3 rounded-lg flex items-center gap-2 text-xs font-bold shadow-lg transition-transform duration-300 animate-slide-in ${
            toastType === 'error' ? 'bg-red-500/20 border border-red-500/30 text-red-100' : 'bg-green-500/20 border border-green-500/30 text-green-100'
          }`}>
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span className="flex-1">{toastMessage}</span>
            <button onClick={() => setToastMessage(null)} className="hover:opacity-75">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Tab Header Selector */}
        <div className="flex bg-slate-950/65 p-1 rounded-lg border border-white/5">
          <button
            onClick={() => {
              setActiveTab('signin');
              setToastMessage(null);
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-md transition-all ${
              activeTab === 'signin'
                ? 'bg-[#14B8A6] text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => {
              setActiveTab('signup');
              setToastMessage(null);
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-md transition-all ${
              activeTab === 'signup'
                ? 'bg-[#14B8A6] text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Tab Forms */}
        {activeTab === 'signin' ? (
          <form onSubmit={handleSignIn} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={signInEmail}
                  onChange={(e) => setSignInEmail(e.target.value)}
                  className="w-full bg-slate-950/50 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#14B8A6]"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Password
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={signInPassword}
                  onChange={(e) => setSignInPassword(e.target.value)}
                  className="w-full bg-slate-950/50 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#14B8A6]"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#14B8A6] hover:bg-[#14B8A6]/90 text-white font-bold py-2.5 rounded-lg text-xs flex items-center justify-center gap-2 shadow-lg shadow-[#14B8A6]/10 transform active:scale-95 transition-all cursor-pointer mt-2"
            >
              <span>Sign In to WanderWise</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          <form onSubmit={handleSignUp} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Full Name
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  placeholder="Alex Nomad"
                  value={signUpName}
                  onChange={(e) => setSignUpName(e.target.value)}
                  className="w-full bg-slate-950/50 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#14B8A6]"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={signUpEmail}
                  onChange={(e) => setSignUpEmail(e.target.value)}
                  className="w-full bg-slate-950/50 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#14B8A6]"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Password
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  placeholder="Min. 6 characters"
                  value={signUpPassword}
                  onChange={(e) => setSignUpPassword(e.target.value)}
                  className="w-full bg-slate-950/50 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#14B8A6]"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Confirm Password
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={signUpConfirmPassword}
                  onChange={(e) => setSignUpConfirmPassword(e.target.value)}
                  className="w-full bg-slate-950/50 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#14B8A6]"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#14B8A6] hover:bg-[#14B8A6]/90 text-white font-bold py-2.5 rounded-lg text-xs flex items-center justify-center gap-2 shadow-lg shadow-[#14B8A6]/10 transform active:scale-95 transition-all cursor-pointer mt-2"
            >
              <span>Build WanderWise Account</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* Divider */}
        <div className="flex items-center gap-3 my-2 text-slate-500 text-xs select-none">
          <div className="flex-1 h-[1px] bg-white/10"></div>
          <span className="uppercase tracking-widest text-[9px] font-bold">or</span>
          <div className="flex-1 h-[1px] bg-white/10"></div>
        </div>

        {/* Guest Setup trigger */}
        <button
          onClick={handleGuestContinue}
          className="w-full bg-white/5 hover:bg-white/10 text-white font-bold py-2.5 rounded-lg text-xs flex items-center justify-center gap-2 border border-white/10 transform active:scale-95 transition-all cursor-pointer"
        >
          <span>Continue as Guest Traveller</span>
        </button>

      </div>
    </div>
  );
}

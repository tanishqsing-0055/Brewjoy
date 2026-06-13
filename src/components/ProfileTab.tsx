import React, { useState } from 'react';
import { User, Award, Shield, Compass, Camera, Sparkles, Check, CheckCircle2 } from 'lucide-react';
import { TravelPersona } from '../types';

interface ProfileTabProps {
  displayName: string;
  setDisplayName: (name: string) => void;
  travelerPersona: TravelPersona;
  setTravelerPersona: (persona: TravelPersona) => void;
}

export default function ProfileTab({
  displayName,
  setDisplayName,
  travelerPersona,
  setTravelerPersona,
}: ProfileTabProps) {
  const [tempName, setTempName] = useState(displayName);
  const [success, setSuccess] = useState(false);

  const handleUpdateName = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempName.trim()) {
      setDisplayName(tempName.trim());
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  const personaDescriptions: Record<TravelPersona, string> = {
    'Cultural Explorer': 'Deeply curious about historic landmarks, sacred temples, and localized regional stories.',
    'Luxury Seeker': 'Cherishes luxury wellness resorts, exquisite Michelin hospitality, and absolute leisure.',
    'Backpacker Nomad': 'Enjoys high-paced schedules, shared dormitories, outdoor hiking, and budget optimization.',
    'Culinary Connoisseur': 'Prioritizes local street eats, wine gardens, food markets, and organic spices.'
  };

  const badges = [
    { name: 'Kyoto Pioneer', desc: 'Explored Fushimi Inari torii gates', done: true },
    { name: 'Globi Buddy', desc: 'Exchanged 5+ concierge messages', done: true },
    { name: 'Budget Architect', desc: 'Logged first custom expense card', done: false },
    { name: 'Itinerary Maestro', desc: 'Generated 3+ custom multi-day drafts', done: false }
  ];

  return (
    <div className="space-y-8 animate-fade-in font-sans">
      {/* Header Bar */}
      <div className="bg-white rounded-xl p-6 border border-gray-100 flex justify-between items-center shadow-sm">
        <div>
          <h2 className="text-2xl font-display font-bold text-[#1A1A2E]" id="profile-title">
            Profile Settings
          </h2>
          <p className="text-sm text-gray-400 font-light">
            Manage your user nickname, adjust your travel persona badge, and track earned achievements
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Settings Column */}
        <div className="lg:col-span-7 bg-white rounded-xl p-6 border border-gray-100 shadow-sm space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#1A1A2E] text-[#14B8A6] flex items-center justify-center border-2 border-[#14B8A6]/20 relative group">
              <User className="w-8 h-8" />
              <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                <Camera className="w-4 h-4 text-white" />
              </div>
            </div>
            <div>
              <h3 className="font-bold text-lg text-[#1A1A2E]">{displayName}</h3>
              <p className="text-xs text-gray-400 flex items-center gap-1">
                <Shield className="w-3.5 h-3.5 text-[#14B8A6]" />
                <span>Pro Explorer (Premium Tier Access)</span>
              </p>
            </div>
          </div>

          <form onSubmit={handleUpdateName} className="space-y-4 pt-4 border-t border-gray-100">
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-2">
                Traveler Nickname
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={tempName}
                  onChange={e => setTempName(e.target.value)}
                  className="max-w-xs w-full text-xs border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 focus:bg-white focus:outline-none focus:border-[#14B8A6] font-medium"
                  required
                />
                <button
                  type="submit"
                  className="bg-[#1A1A2E] text-white hover:bg-[#1A1A2E]/90 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer shadow-sm shadow-[#1A1A2E]/5"
                >
                  Update Name
                </button>
              </div>
              {success && (
                <p className="text-[11px] text-green-500 font-bold mt-2 animate-bounce flex items-center gap-1 justify-start">
                  ✓ Nickname saved! Welcomes updated on your dashboard.
                </p>
              )}
            </div>

            <div className="pt-4 border-t border-gray-50">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-2">
                Select Active Persona Model
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(['Cultural Explorer', 'Luxury Seeker', 'Backpacker Nomad', 'Culinary Connoisseur'] as TravelPersona[]).map(per => (
                  <button
                    key={per}
                    type="button"
                    onClick={() => {
                      setTravelerPersona(per);
                      alert(`WanderWise persona updated to ${per}! Globi concierge prompts adjusted.`);
                    }}
                    className={`p-3 border rounded-xl text-left transition-all cursor-pointer ${per === travelerPersona ? 'border-[#14B8A6] bg-[#14B8A6]/5' : 'border-gray-100 hover:bg-gray-50'}`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-bold text-[#1A1A2E]">{per}</span>
                      {per === travelerPersona && <Check className="w-3.5 h-3.5 text-[#14B8A6]" />}
                    </div>
                    <span className="text-[10px] text-gray-400 font-light block leading-relaxed">
                      {personaDescriptions[per]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </form>
        </div>

        {/* Badges / Passport stamps Column */}
        <div className="lg:col-span-5 bg-white rounded-xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest flex items-center gap-1">
                <Award className="w-4 h-4 text-[#FF8E72]" />
                <span>Achievement Badges</span>
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">Passport stamps unlocked during journeys</p>
            </div>

            <div className="space-y-3 pt-2">
              {badges.map((b, idx) => (
                <div key={idx} className="flex gap-3 items-center p-3 rounded-lg border border-gray-50/60 bg-gray-50/20">
                  <CheckCircle2 className={`w-5 h-5 flex-shrink-0 ${b.done ? 'text-[#14B8A6]' : 'text-gray-300'}`} />
                  <div>
                    <h5 className="font-bold text-xs text-[#1A1A2E]">{b.name}</h5>
                    <p className="text-[10px] text-gray-400">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-gray-50 flex justify-between items-center text-xs mt-4">
            <span className="text-gray-400">Streak Logs:</span>
            <span className="font-bold text-[#14B8A6]">3 consecutive trip records</span>
          </div>
        </div>

      </div>
    </div>
  );
}

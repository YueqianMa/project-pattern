import React, { useState } from 'react';
import { Sparkles, Compass, Clock, Heart, Globe, Radio, Layers } from 'lucide-react';
import PatternHeader from './components/pattern/PatternHeader.jsx';
import YourPatternTab from './components/pattern/YourPatternTab.jsx';
import TimingTab from './components/pattern/TimingTab.jsx';
import BondsTab from './components/pattern/BondsTab.jsx';
import WorldTab from './components/pattern/WorldTab.jsx';
import ChartWheelModal from './components/pattern/ChartWheelModal.jsx';
import AddPersonModal from './components/pattern/AddPersonModal.jsx';
import { calculateCelestialPositions } from './engine/astrologyEngine.js';

// Pre-seeded initial user profiles
const INITIAL_PROFILES = [
  {
    id: 'user-main',
    name: 'Nick (You)',
    birthDate: '1996-08-18',
    birthTime: '14:30',
    city: 'San Francisco, CA',
    lat: 37.7749,
    lng: -122.4194,
    isMain: true,
    positions: calculateCelestialPositions('1996-08-18', '14:30', 37.7749, -122.4194),
  },
  {
    id: 'user-partner',
    name: 'Sophia (Soulmate)',
    birthDate: '1998-11-04',
    birthTime: '08:15',
    city: 'New York, NY',
    lat: 40.7128,
    lng: -74.0060,
    isMain: false,
    positions: calculateCelestialPositions('1998-11-04', '08:15', 40.7128, -74.0060),
  },
  {
    id: 'user-friend',
    name: 'Alex (Best Friend)',
    birthDate: '1995-03-22',
    birthTime: '19:45',
    city: 'London, UK',
    lat: 51.5074,
    lng: -0.1278,
    isMain: false,
    positions: calculateCelestialPositions('1995-03-22', '19:45', 51.5074, -0.1278),
  },
];

export default function App() {
  const [patternTab, setPatternTab] = useState('pattern'); // 'pattern' | 'timing' | 'bonds' | 'world'
  const [allProfiles, setAllProfiles] = useState(INITIAL_PROFILES);
  const [currentUser, setCurrentUser] = useState(INITIAL_PROFILES[0]);
  
  const [isChartModalOpen, setIsChartModalOpen] = useState(false);
  const [isAddPersonModalOpen, setIsAddPersonModalOpen] = useState(false);

  const handleAddPerson = (newProfile) => {
    setAllProfiles(prev => [...prev, newProfile]);
  };

  return (
    <div className="min-h-screen bg-[#070810] text-slate-100 font-sans selection:bg-indigo-500 selection:text-white flex flex-col justify-between">
      
      {/* Top App Header */}
      <div>
        <PatternHeader
          currentUser={currentUser}
          allProfiles={allProfiles}
          onSelectUser={setCurrentUser}
          onOpenChartModal={() => setIsChartModalOpen(true)}
          onOpenAddPersonModal={() => setIsAddPersonModalOpen(true)}
        />

        {/* Main Content Area */}
        <main className="max-w-6xl mx-auto px-4 py-6 pb-28">
          {patternTab === 'pattern' && (
            <YourPatternTab userProfile={currentUser} />
          )}

          {patternTab === 'timing' && (
            <TimingTab userProfile={currentUser} />
          )}

          {patternTab === 'bonds' && (
            <BondsTab
              currentUser={currentUser}
              allProfiles={allProfiles}
              onOpenAddPersonModal={() => setIsAddPersonModalOpen(true)}
            />
          )}

          {patternTab === 'world' && (
            <WorldTab />
          )}
        </main>
      </div>

      {/* Floating Bottom Glass Navigation Bar (The Pattern Signature Style) */}
      <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-[#0E0F1E]/80 backdrop-blur-2xl border border-white/15 px-3 py-2 rounded-full shadow-2xl shadow-indigo-950/50 flex items-center space-x-1 sm:space-x-3">
        
        <button
          onClick={() => setPatternTab('pattern')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-full text-xs font-bold transition-all duration-300 ${
            patternTab === 'pattern'
              ? 'bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white shadow-lg shadow-purple-500/30 scale-105'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span className="hidden sm:inline">Your Pattern</span>
        </button>

        <button
          onClick={() => setPatternTab('timing')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-full text-xs font-bold transition-all duration-300 ${
            patternTab === 'timing'
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-indigo-500/30 scale-105'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span className="hidden sm:inline">Timing & Cycles</span>
        </button>

        <button
          onClick={() => setPatternTab('bonds')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-full text-xs font-bold transition-all duration-300 ${
            patternTab === 'bonds'
              ? 'bg-gradient-to-r from-amber-500 to-rose-500 text-slate-950 shadow-lg shadow-amber-500/30 scale-105'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Heart className="w-4 h-4 fill-current" />
          <span className="hidden sm:inline">Bonds & Compatibility</span>
        </button>

        <button
          onClick={() => setPatternTab('world')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-full text-xs font-bold transition-all duration-300 ${
            patternTab === 'world'
              ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/30 scale-105'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Globe className="w-4 h-4" />
          <span className="hidden sm:inline">World Pattern</span>
        </button>

      </nav>

      {/* Modals */}
      {isChartModalOpen && (
        <ChartWheelModal
          userProfile={currentUser}
          onClose={() => setIsChartModalOpen(false)}
        />
      )}

      {isAddPersonModalOpen && (
        <AddPersonModal
          onClose={() => setIsAddPersonModalOpen(false)}
          onAddPerson={handleAddPerson}
        />
      )}

    </div>
  );
}

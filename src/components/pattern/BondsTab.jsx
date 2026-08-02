import React, { useState } from 'react';
import { Heart, Sparkles, UserPlus, Users, ArrowRightLeft, ShieldCheck, Flame, MessageCircle, Scale, ChevronRight } from 'lucide-react';
import { calculateBond } from '../../engine/bondEngine.js';

export default function BondsTab({ currentUser, allProfiles, onOpenAddPersonModal }) {
  const [partnerId, setPartnerId] = useState(
    allProfiles.find(p => p.id !== currentUser.id)?.id || ''
  );
  const [activePerspective, setActivePerspective] = useState('shared'); // 'shared' | 'userA' | 'userB'

  const partnerProfile = allProfiles.find(p => p.id === partnerId);

  // Compute live Bond analysis using synastry matrix engine
  const bond = partnerProfile
    ? calculateBond(currentUser.positions, partnerProfile.positions, currentUser.name, partnerProfile.name)
    : null;

  return (
    <div className="space-y-6">

      {/* Bond Check Selector Header */}
      <div className="bg-gradient-to-r from-amber-950/40 via-purple-950/40 to-slate-950/60 border border-amber-500/20 rounded-3xl p-6 shadow-xl backdrop-blur-xl space-y-4">
        <div className="flex items-center space-x-2 text-amber-400 text-xs font-semibold uppercase tracking-widest">
          <Heart className="w-3.5 h-3.5 fill-amber-400" />
          <span>The Pattern Bond Check</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-white">Relationship & Compatibility Matrix</h2>
            <p className="text-xs text-slate-400 mt-1">
              Select any friend, partner, or colleague to compute their exact synastry bond index and relationship dynamics.
            </p>
          </div>

          <button
            onClick={onOpenAddPersonModal}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all hover:scale-105 active:scale-95 shrink-0"
          >
            <UserPlus className="w-4 h-4" />
            <span>Add New Person</span>
          </button>
        </div>

        {/* User Selection Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
          <div className="flex items-center space-x-3 bg-white/5 border border-white/10 p-3 rounded-2xl">
            <div className="w-9 h-9 rounded-full bg-indigo-600/40 border border-indigo-400/50 flex items-center justify-center font-bold text-white text-xs">
              {currentUser.name.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Person A (You)</span>
              <span className="text-sm font-bold text-white">{currentUser.name}</span>
            </div>
          </div>

          <div className="flex items-center space-x-3 bg-white/5 border border-white/10 p-3 rounded-2xl">
            <div className="w-9 h-9 rounded-full bg-rose-600/40 border border-rose-400/50 flex items-center justify-center font-bold text-white text-xs">
              {partnerProfile ? partnerProfile.name.substring(0, 2).toUpperCase() : '?'}
            </div>
            <div className="flex-1">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Person B (Bond Partner)</span>
              <select
                value={partnerId}
                onChange={(e) => setPartnerId(e.target.value)}
                className="bg-transparent text-sm font-bold text-amber-300 focus:outline-none w-full cursor-pointer"
              >
                <option value="" disabled className="bg-[#12131F] text-slate-400">Select a person...</option>
                {allProfiles.filter(p => p.id !== currentUser.id).map(p => (
                  <option key={p.id} value={p.id} className="bg-[#12131F] text-white">
                    {p.name} ({p.positions?.sun?.sign || 'Astrology'})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Bond Results Display */}
      {bond ? (
        <div className="space-y-6">

          {/* Animated Rating Badge & Overall Score */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-white/10 via-white/5 to-transparent border border-white/15 p-8 text-center backdrop-blur-2xl shadow-2xl space-y-4">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-purple-500/20 border border-amber-500/40 shadow-inner">
              <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
              <span className={`text-sm font-extrabold bg-gradient-to-r ${bond.rating.gradient} bg-clip-text text-transparent uppercase tracking-wider`}>
                {bond.rating.badge}
              </span>
            </div>

            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {bond.nameA} & {bond.nameB}
            </h3>

            <div className="flex items-center justify-center space-x-2">
              <span className="text-5xl font-black text-white font-mono">{bond.overallScore}</span>
              <span className="text-sm font-bold text-amber-400 font-mono">/ 100 Synastry Index</span>
            </div>

            <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
              Based on {bond.aspectsCount} active planetary alignments across emotional, chemistry, and spiritual houses.
            </p>

            {/* Perspective Filter */}
            <div className="flex items-center justify-center space-x-2 pt-4">
              <button
                onClick={() => setActivePerspective('shared')}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  activePerspective === 'shared'
                    ? 'bg-amber-400 text-slate-950 shadow-md'
                    : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                Shared Dynamics
              </button>
              <button
                onClick={() => setActivePerspective('userA')}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  activePerspective === 'userA'
                    ? 'bg-indigo-500 text-white shadow-md'
                    : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                How {bond.nameA} Feels
              </button>
              <button
                onClick={() => setActivePerspective('userB')}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  activePerspective === 'userB'
                    ? 'bg-purple-500 text-white shadow-md'
                    : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                How {bond.nameB} Feels
              </button>
            </div>
          </div>

          {/* 5-Dimension Synergy Matrix Bars */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Synergy Breakdown</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {/* Emotional Connection */}
              <div className="space-y-1.5 bg-black/20 p-3 rounded-2xl border border-white/5">
                <div className="flex justify-between text-xs font-bold text-slate-200">
                  <span className="flex items-center space-x-1.5"><Heart className="w-3.5 h-3.5 text-rose-400" /><span>Emotional Sanctuary</span></span>
                  <span className="font-mono text-rose-400">{bond.dimensionScores.emotional}%</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-rose-500 to-pink-400" style={{ width: `${bond.dimensionScores.emotional}%` }} />
                </div>
              </div>

              {/* Chemistry */}
              <div className="space-y-1.5 bg-black/20 p-3 rounded-2xl border border-white/5">
                <div className="flex justify-between text-xs font-bold text-slate-200">
                  <span className="flex items-center space-x-1.5"><Flame className="w-3.5 h-3.5 text-amber-400" /><span>Magnetic Chemistry</span></span>
                  <span className="font-mono text-amber-400">{bond.dimensionScores.chemistry}%</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-amber-500 to-orange-400" style={{ width: `${bond.dimensionScores.chemistry}%` }} />
                </div>
              </div>

              {/* Communication */}
              <div className="space-y-1.5 bg-black/20 p-3 rounded-2xl border border-white/5">
                <div className="flex justify-between text-xs font-bold text-slate-200">
                  <span className="flex items-center space-x-1.5"><MessageCircle className="w-3.5 h-3.5 text-cyan-400" /><span>Intellectual Flow</span></span>
                  <span className="font-mono text-cyan-400">{bond.dimensionScores.communication}%</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-400" style={{ width: `${bond.dimensionScores.communication}%` }} />
                </div>
              </div>

              {/* Stability */}
              <div className="space-y-1.5 bg-black/20 p-3 rounded-2xl border border-white/5">
                <div className="flex justify-between text-xs font-bold text-slate-200">
                  <span className="flex items-center space-x-1.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /><span>Karmic Stability</span></span>
                  <span className="font-mono text-emerald-400">{bond.dimensionScores.stability}%</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400" style={{ width: `${bond.dimensionScores.stability}%` }} />
                </div>
              </div>

            </div>
          </div>

          {/* Bond Dynamics Cards */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Key Relationship Dynamics</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bond.dynamics.map((dyn, idx) => (
                <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-amber-500/30 transition-all space-y-2 backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      {dyn.category}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">{dyn.aspectInfo}</span>
                  </div>
                  <h5 className="text-base font-bold text-white">{dyn.title}</h5>
                  <p className="text-slate-300 text-xs leading-relaxed">{dyn.summary}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      ) : (
        <div className="text-center p-12 bg-white/5 border border-white/10 rounded-3xl space-y-3">
          <Users className="w-12 h-12 text-slate-500 mx-auto animate-pulse" />
          <h3 className="text-lg font-bold text-white">No Partner Selected</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Please add or select a partner above to unlock their complete synastry bond breakdown.
          </p>
        </div>
      )}

    </div>
  );
}

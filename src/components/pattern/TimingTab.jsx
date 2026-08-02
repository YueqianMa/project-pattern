import React, { useState } from 'react';
import { Clock, Zap, Calendar, Sparkles, ChevronRight, CheckCircle2, Globe, Flame } from 'lucide-react';
import { PERSONAL_TIMING_CYCLES, WORLD_CYCLES } from '../../data/patternDataEngine.js';

export default function TimingTab({ userProfile }) {
  const [subTab, setSubTab] = useState('personal'); // 'personal' | 'world'
  const [selectedCycle, setSelectedCycle] = useState(null);

  return (
    <div className="space-y-6">

      {/* Sub-tab Switcher: Personal Cycles vs World Cycles */}
      <div className="flex items-center justify-between bg-white/5 p-1.5 rounded-2xl border border-white/10 max-w-md mx-auto">
        <button
          onClick={() => setSubTab('personal')}
          className={`flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-xl text-xs font-bold transition-all ${
            subTab === 'personal'
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/30'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Zap className="w-4 h-4" />
          <span>Personal Timing</span>
        </button>

        <button
          onClick={() => setSubTab('world')}
          className={`flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-xl text-xs font-bold transition-all ${
            subTab === 'world'
              ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-600/30'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Globe className="w-4 h-4" />
          <span>World Timing</span>
        </button>
      </div>

      {/* Personal Timing View */}
      {subTab === 'personal' && (
        <div className="space-y-6">
          
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-purple-900/30 via-indigo-900/20 to-slate-900/50 border border-purple-500/20 rounded-3xl p-6 backdrop-blur-xl">
            <div className="flex items-center space-x-2 text-purple-400 text-xs font-semibold uppercase tracking-widest mb-1">
              <Clock className="w-3.5 h-3.5" />
              <span>Real-Time Planetary Transits</span>
            </div>
            <h3 className="text-2xl font-bold text-white">Active Life Cycles for {userProfile.name}</h3>
            <p className="text-xs text-slate-400 mt-1">
              Tracking current energetic influences, peak impact windows, and upcoming spiritual milestones.
            </p>
          </div>

          {/* Timing Cards List */}
          <div className="space-y-5">
            {PERSONAL_TIMING_CYCLES.map(cycle => {
              const isDirectImpact = cycle.status === 'direct_impact';
              const isPeak = cycle.status === 'peak';

              return (
                <div
                  key={cycle.id}
                  onClick={() => setSelectedCycle(cycle)}
                  className={`relative overflow-hidden rounded-3xl p-6 border transition-all duration-300 cursor-pointer backdrop-blur-xl hover:scale-[1.01] ${
                    isDirectImpact
                      ? 'bg-gradient-to-r from-amber-950/40 via-indigo-950/40 to-purple-950/40 border-amber-500/40 shadow-xl shadow-amber-500/10'
                      : isPeak
                      ? 'bg-gradient-to-r from-indigo-950/40 via-purple-950/40 to-slate-950/40 border-indigo-500/30'
                      : 'bg-white/5 border-white/10 hover:border-white/20'
                  }`}
                >
                  {/* Status Badge */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      {isDirectImpact && (
                        <span className="flex items-center space-x-1 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold uppercase tracking-wider animate-pulse">
                          <Flame className="w-3 h-3 text-amber-400" />
                          <span>Direct Impact (Peak Window)</span>
                        </span>
                      )}
                      {isPeak && (
                        <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 text-[10px] font-bold uppercase tracking-wider">
                          Active Peak
                        </span>
                      )}
                      {cycle.status === 'building' && (
                        <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-[10px] font-bold uppercase tracking-wider">
                          Building Energy
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-mono text-slate-400">{cycle.cycleName}</span>
                  </div>

                  <h4 className="text-xl font-extrabold text-white">{cycle.title}</h4>
                  <p className="text-xs text-indigo-300 font-medium mt-0.5">{cycle.category}</p>
                  <p className="text-slate-300 text-xs mt-2 leading-relaxed">{cycle.summary}</p>

                  {/* Cycle Timeline & Progress Bar */}
                  <div className="mt-5 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                      <span>Start: {cycle.startDate}</span>
                      <span className="text-amber-300 font-bold">Peak: {cycle.peakStartDate} — {cycle.peakEndDate}</span>
                      <span>End: {cycle.endDate}</span>
                    </div>

                    <div className="relative w-full h-2.5 bg-black/40 rounded-full overflow-hidden p-0.5 border border-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-amber-400 transition-all duration-500"
                        style={{ width: `${cycle.progress}%` }}
                      />
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* World Timing View */}
      {subTab === 'world' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-cyan-950/40 via-blue-950/30 to-slate-950/50 border border-cyan-500/20 rounded-3xl p-6 backdrop-blur-xl">
            <div className="flex items-center space-x-2 text-cyan-400 text-xs font-semibold uppercase tracking-widest mb-1">
              <Globe className="w-3.5 h-3.5" />
              <span>Collective Planetary Shifts</span>
            </div>
            <h3 className="text-2xl font-bold text-white">Global Cycles & Macro Trends</h3>
            <p className="text-xs text-slate-400 mt-1">
              How outer planetary alignments influence society, cultural evolutions, and collective consciousness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {WORLD_CYCLES.map(w => (
              <div key={w.id} className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-cyan-500/40 transition-all space-y-3 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-cyan-300 uppercase tracking-widest">{w.event}</span>
                  <span className="text-[10px] font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 px-2 py-0.5 rounded-full">{w.duration}</span>
                </div>
                <h4 className="text-lg font-bold text-white">{w.title}</h4>
                <p className="text-slate-300 text-xs leading-relaxed">{w.summary}</p>
                <div className="pt-3 border-t border-white/10 text-[11px] text-slate-400">
                  <strong className="text-slate-200">Collective Impact: </strong>{w.impact}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Timing Cycle Detail Modal */}
      {selectedCycle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-[#0F101E] border border-white/20 rounded-3xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-300 bg-amber-500/20 px-3 py-1 rounded-full border border-amber-500/30">
                {selectedCycle.cycleName}
              </span>
              <button
                onClick={() => setSelectedCycle(null)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                ✕
              </button>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{selectedCycle.title}</h2>
              <p className="text-sm text-indigo-300 font-medium mt-1">{selectedCycle.category}</p>
            </div>

            <div className="space-y-3 border-t border-white/10 pt-4">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest">Cycle Exploration</h4>
              {selectedCycle.description.map((d, idx) => (
                <p key={idx} className="text-slate-200 text-sm leading-relaxed">{d}</p>
              ))}
            </div>

            <div className="space-y-3 bg-white/5 border border-white/10 p-4 rounded-2xl">
              <h4 className="text-xs font-bold text-amber-300 uppercase tracking-widest flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Actionable Guidance Points</span>
              </h4>
              <ul className="space-y-2">
                {selectedCycle.guidance.map((g, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

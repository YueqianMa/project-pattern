import React from 'react';
import { Globe, Sparkles, Moon, Sun, Flame, Radio, Activity } from 'lucide-react';
import { WORLD_CYCLES } from '../../data/patternDataEngine.js';

export default function WorldTab() {
  return (
    <div className="space-y-6">

      {/* Cosmic Radar Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-cyan-950/60 via-indigo-950/40 to-slate-950/80 border border-cyan-500/30 p-6 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center space-x-2 text-cyan-400 text-xs font-semibold uppercase tracking-widest mb-1">
          <Radio className="w-3.5 h-3.5 animate-pulse text-cyan-300" />
          <span>Live Planetary Broadcast</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white">World Pattern & Collective Cycles</h2>
        <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-xl">
          Real-time global astronomical transits affecting societal moods, innovation trends, and spiritual climate.
        </p>

        {/* Global Vibe Gauge */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="bg-white/5 border border-white/10 p-3 rounded-2xl">
            <span className="text-[10px] text-slate-400 font-mono block uppercase">Current Sun Sign</span>
            <span className="text-base font-bold text-amber-300 flex items-center space-x-1.5 mt-0.5">
              <Sun className="w-4 h-4 text-amber-400" />
              <span>Leo (10° 24')</span>
            </span>
          </div>

          <div className="bg-white/5 border border-white/10 p-3 rounded-2xl">
            <span className="text-[10px] text-slate-400 font-mono block uppercase">Lunar Phase</span>
            <span className="text-base font-bold text-indigo-300 flex items-center space-x-1.5 mt-0.5">
              <Moon className="w-4 h-4 text-indigo-300" />
              <span>Waxing Crescent (82%)</span>
            </span>
          </div>

          <div className="bg-white/5 border border-white/10 p-3 rounded-2xl col-span-2 sm:col-span-1">
            <span className="text-[10px] text-slate-400 font-mono block uppercase">Collective Vibe Index</span>
            <span className="text-base font-bold text-emerald-400 flex items-center space-x-1.5 mt-0.5">
              <Activity className="w-4 h-4 text-emerald-400" />
              <span>High Creative Spark</span>
            </span>
          </div>
        </div>
      </div>

      {/* World Cycles List */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Major Macro Shifts</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {WORLD_CYCLES.map((cycle) => (
            <div
              key={cycle.id}
              className="bg-white/5 border border-white/10 hover:border-cyan-500/40 rounded-3xl p-6 transition-all space-y-3 backdrop-blur-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-cyan-300 uppercase tracking-wider bg-cyan-500/20 px-2.5 py-1 rounded-full border border-cyan-500/30">
                    {cycle.event}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">{cycle.duration}</span>
                </div>

                <h4 className="text-xl font-bold text-white mt-3">{cycle.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed mt-2">{cycle.summary}</p>
              </div>

              <div className="pt-3 border-t border-white/10">
                <span className="text-[11px] text-slate-400 block font-semibold">Societal Impact:</span>
                <p className="text-xs text-slate-200 mt-0.5">{cycle.impact}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

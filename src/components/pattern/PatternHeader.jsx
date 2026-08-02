import React from 'react';
import { Sparkles, Compass, Moon, UserPlus, SlidersHorizontal } from 'lucide-react';

export default function PatternHeader({ 
  currentUser, 
  onOpenChartModal, 
  onOpenAddPersonModal, 
  allProfiles, 
  onSelectUser 
}) {
  return (
    <header className="sticky top-0 z-40 bg-[#0A0B10]/80 backdrop-blur-xl border-b border-white/10 px-4 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        
        {/* Brand & Active User Selector */}
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 p-[2px] shadow-lg shadow-indigo-500/20">
              <div className="w-full h-full bg-[#0A0B10] rounded-full flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
              </div>
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-[#0A0B10] rounded-full" />
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs uppercase tracking-widest text-slate-400 font-semibold">The Pattern</span>
              <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30 px-1.5 py-0.5 rounded-full font-mono">PRO</span>
            </div>

            {/* Profile Dropdown */}
            <select
              value={currentUser.id}
              onChange={(e) => {
                const sel = allProfiles.find(p => p.id === e.target.value);
                if (sel) onSelectUser(sel);
              }}
              className="bg-transparent text-white font-bold text-lg focus:outline-none cursor-pointer pr-4 hover:text-indigo-300 transition-colors"
            >
              {allProfiles.map(p => (
                <option key={p.id} value={p.id} className="bg-[#12131F] text-white">
                  {p.name} {p.isMain ? '(You)' : ''}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          {/* View Natal Chart Wheel Button */}
          <button
            onClick={onOpenChartModal}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-200 transition-all hover:scale-105 active:scale-95"
            title="View Natal Chart Wheel"
          >
            <Compass className="w-4 h-4 text-indigo-400" />
            <span className="hidden sm:inline">Natal Chart</span>
          </button>

          {/* Add Friend / Partner Button */}
          <button
            onClick={onOpenAddPersonModal}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-xs font-medium text-white shadow-md shadow-indigo-600/20 transition-all hover:scale-105 active:scale-95"
          >
            <UserPlus className="w-4 h-4" />
            <span className="hidden sm:inline">Add Bond</span>
          </button>
        </div>

      </div>
    </header>
  );
}

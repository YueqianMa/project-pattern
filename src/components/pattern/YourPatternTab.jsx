import React, { useState } from 'react';
import { Sparkles, Play, Pause, ChevronRight, Volume2, X, Share2, Bookmark, Check } from 'lucide-react';
import { PATTERN_CATEGORIES, PATTERN_CARDS_DATABASE } from '../../data/patternDataEngine.js';

export default function YourPatternTab({ userProfile }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeCardModal, setActiveCardModal] = useState(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [savedCards, setSavedCards] = useState({});

  const filteredCards = selectedCategory === 'all'
    ? PATTERN_CARDS_DATABASE
    : PATTERN_CARDS_DATABASE.filter(c => c.category === selectedCategory);

  const toggleSaveCard = (cardId, e) => {
    e.stopPropagation();
    setSavedCards(prev => ({ ...prev, [cardId]: !prev[cardId] }));
  };

  return (
    <div className="space-y-6">

      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950/60 via-purple-950/40 to-slate-950/80 border border-indigo-500/20 p-6 shadow-xl backdrop-blur-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full filter blur-3xl -z-10" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-semibold uppercase tracking-widest mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Personal Pattern Spectrum</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {userProfile.name}'s Unique Blueprint
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-xl">
              Calculated from your Sun in {userProfile.positions?.sun?.sign || 'Leo'}, Moon in {userProfile.positions?.moon?.sign || 'Pisces'} & Ascendant in {userProfile.positions?.ascendant?.sign || 'Scorpio'}.
            </p>
          </div>
          <div className="flex items-center space-x-3 bg-white/5 border border-white/10 px-4 py-2.5 rounded-2xl text-xs text-slate-300">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span>5 Core Patterns Active</span>
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        {PATTERN_CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 ${
              selectedCategory === cat.id
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25 scale-105'
                : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
            }`}
          >
            <span>{cat.icon}</span>
            <span>{cat.name}</span>
          </button>
        ))}
      </div>

      {/* Pattern Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCards.map((card) => {
          const isSaved = savedCards[card.id];
          return (
            <div
              key={card.id}
              onClick={() => setActiveCardModal(card)}
              className="group relative flex flex-col justify-between bg-gradient-to-b from-white/10 via-white/5 to-transparent hover:from-indigo-900/30 hover:via-purple-900/20 border border-white/10 hover:border-indigo-500/40 rounded-3xl p-6 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-2xl hover:-translate-y-1 backdrop-blur-xl"
            >
              <div>
                {/* Category & Save */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    {card.category.replace('_', ' ')}
                  </span>
                  <button
                    onClick={(e) => toggleSaveCard(card.id, e)}
                    className="p-1.5 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                  >
                    <Bookmark className={`w-4 h-4 ${isSaved ? 'text-amber-400 fill-amber-400' : ''}`} />
                  </button>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs text-indigo-300 font-medium mt-1">
                  {card.subtitle}
                </p>

                <p className="text-slate-300 text-xs mt-3 leading-relaxed line-clamp-3">
                  {card.summary}
                </p>
              </div>

              {/* Card Footer */}
              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-1.5 text-xs text-slate-400">
                  <Volume2 className="w-3.5 h-3.5 text-purple-400" />
                  <span>{card.duration} Audio</span>
                </div>
                <div className="flex items-center text-xs font-semibold text-indigo-400 group-hover:text-indigo-300 group-hover:translate-x-1 transition-all">
                  <span>Explore Deep Dive</span>
                  <ChevronRight className="w-4 h-4 ml-0.5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pattern Detail Modal */}
      {activeCardModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-[#0F101E] border border-white/20 rounded-3xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl space-y-6">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/20 px-3 py-1 rounded-full border border-indigo-500/30">
                {activeCardModal.category.replace('_', ' ')}
              </span>
              <button
                onClick={() => {
                  setActiveCardModal(null);
                  setIsPlayingAudio(false);
                }}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Title & Astrological Basis */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {activeCardModal.title}
              </h2>
              <p className="text-sm text-indigo-300 font-medium mt-1">
                {activeCardModal.subtitle}
              </p>
              <div className="mt-3 inline-flex items-center space-x-2 text-[11px] font-mono text-amber-300/90 bg-amber-500/10 px-3 py-1 rounded-lg border border-amber-500/20">
                <Sparkles className="w-3 h-3" />
                <span>Astrological Marker: {activeCardModal.astrologicalBasis}</span>
              </div>
            </div>

            {/* Audio Insight Player */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-900/40 via-indigo-900/40 to-slate-900/60 border border-purple-500/30 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                  className="w-11 h-11 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/30 hover:scale-105 active:scale-95 transition-transform"
                >
                  {isPlayingAudio ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
                </button>
                <div>
                  <h4 className="text-xs font-bold text-white">{activeCardModal.audioTitle}</h4>
                  <span className="text-[10px] text-slate-400 font-mono">{activeCardModal.duration} • Guided Reflection</span>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <div className={`w-1 bg-indigo-400 rounded-full transition-all ${isPlayingAudio ? 'h-5 animate-pulse' : 'h-2'}`} />
                <div className={`w-1 bg-purple-400 rounded-full transition-all ${isPlayingAudio ? 'h-8 animate-pulse delay-75' : 'h-3'}`} />
                <div className={`w-1 bg-pink-400 rounded-full transition-all ${isPlayingAudio ? 'h-4 animate-pulse delay-150' : 'h-2'}`} />
              </div>
            </div>

            {/* Deep Dive Body Paragraphs */}
            <div className="space-y-4 text-slate-200 text-sm sm:text-base leading-relaxed border-t border-white/10 pt-4">
              {activeCardModal.body.map((para, idx) => (
                <p key={idx} className="first-letter:text-2xl first-letter:font-bold first-letter:text-indigo-400">
                  {para}
                </p>
              ))}
            </div>

            {/* Tags & Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
              <div className="flex flex-wrap gap-1.5">
                {activeCardModal.tags.map(t => (
                  <span key={t} className="text-[10px] bg-white/5 border border-white/10 px-2.5 py-1 rounded-full text-slate-300">
                    #{t}
                  </span>
                ))}
              </div>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText?.(window.location.href);
                  alert('Pattern Insight Link copied to clipboard!');
                }}
                className="flex items-center space-x-1.5 text-xs text-indigo-300 hover:text-white px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share Insight</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

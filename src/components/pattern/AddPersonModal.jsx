import React, { useState } from 'react';
import { X, UserPlus, Calendar, Clock, MapPin, Sparkles } from 'lucide-react';
import { calculateCelestialPositions } from '../../engine/astrologyEngine.js';

export default function AddPersonModal({ onClose, onAddPerson }) {
  const [name, setName] = useState('');
  const [birthDate, setBirthDate] = useState('1998-08-18');
  const [birthTime, setBirthTime] = useState('14:30');
  const [city, setCity] = useState('New York, USA');
  const [lat, setLat] = useState(40.7128);
  const [lng, setLng] = useState(-74.0060);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    // Calculate celestial positions on the fly using ephemeris math
    const positions = calculateCelestialPositions(birthDate, birthTime, parseFloat(lat), parseFloat(lng));

    const newProfile = {
      id: `person-${Date.now()}`,
      name: name.trim(),
      birthDate,
      birthTime,
      city,
      lat,
      lng,
      isMain: false,
      positions,
    };

    onAddPerson(newProfile);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#0F101E] border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-indigo-400">
            <UserPlus className="w-5 h-5" />
            <h3 className="text-xl font-bold text-white">Add Bond Partner Profile</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-widest mb-1.5">
              Full Name or Nickname
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Alex, Sarah, Partner"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-widest mb-1.5 flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                <span>Birth Date</span>
              </label>
              <input
                type="date"
                required
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-widest mb-1.5 flex items-center space-x-1">
                <Clock className="w-3.5 h-3.5 text-purple-400" />
                <span>Exact Birth Time</span>
              </label>
              <input
                type="time"
                required
                value={birthTime}
                onChange={(e) => setBirthTime(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-widest mb-1.5 flex items-center space-x-1">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>Birth City / Location</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. San Francisco, London, Shanghai"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 text-white font-bold text-sm shadow-xl shadow-purple-600/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center space-x-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate Natal Chart & Bond Matrix</span>
          </button>

        </form>

      </div>
    </div>
  );
}

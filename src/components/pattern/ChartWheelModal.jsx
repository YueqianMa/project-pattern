import React from 'react';
import { X, Sparkles, Compass } from 'lucide-react';
import { ZODIAC_SIGNS, calculateAspects } from '../../engine/astrologyEngine.js';

export default function ChartWheelModal({ userProfile, onClose }) {
  const positions = userProfile.positions || {};
  const aspects = calculateAspects(positions);

  const size = 500;
  const center = size / 2;
  const outerRadius = 220;
  const zodiacRadius = 180;
  const innerRadius = 130;
  const centerRadius = 40;

  // Convert degree to SVG Cartesian X, Y
  const getCoords = (degree, radius) => {
    // Standard astrology wheels start 0° Aries at Left (9-o-clock or Ascendant)
    // Adjust by Ascendant angle to rotate wheel with Ascendant on left horizon
    const ascDeg = positions.ascendant?.totalDegree || 0;
    const adjustedAngle = (degree - ascDeg + 180) * (Math.PI / 180);

    return {
      x: center + radius * Math.cos(adjustedAngle),
      y: center + radius * Math.sin(adjustedAngle),
    };
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-[#0B0C16] border border-white/20 rounded-3xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Compass className="w-5 h-5 text-amber-300" />
            <h3 className="text-xl font-bold text-white">Natal Chart Wheel: {userProfile.name}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chart Wheel Canvas SVG */}
        <div className="flex justify-center my-4">
          <div className="relative p-4 rounded-3xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 shadow-2xl backdrop-blur-xl">
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="max-w-full h-auto">
              
              {/* Outer Glow Circle */}
              <circle cx={center} cy={center} r={outerRadius} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
              <circle cx={center} cy={center} r={zodiacRadius} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
              <circle cx={center} cy={center} r={innerRadius} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
              <circle cx={center} cy={center} r={centerRadius} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

              {/* 12 Zodiac Sign Ring Sectors */}
              {ZODIAC_SIGNS.map((sign, idx) => {
                const startDeg = sign.startDegree;
                const endDeg = startDeg + 30;
                const midDeg = startDeg + 15;
                const p1 = getCoords(startDeg, zodiacRadius);
                const p2 = getCoords(startDeg, outerRadius);
                const textPos = getCoords(midDeg, (zodiacRadius + outerRadius) / 2);

                return (
                  <g key={sign.name}>
                    {/* Sector Spokes */}
                    <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
                    
                    {/* Zodiac Symbol Text */}
                    <text
                      x={textPos.x}
                      y={textPos.y}
                      fill="#FCD34D"
                      fontSize="14"
                      fontWeight="bold"
                      textAnchor="middle"
                      dominantBaseline="central"
                    >
                      {sign.symbol}
                    </text>
                  </g>
                );
              })}

              {/* Aspect Chords in Wheel Center */}
              {aspects.slice(0, 15).map((item, idx) => {
                const c1 = getCoords(item.planet1.totalDegree, innerRadius - 10);
                const c2 = getCoords(item.planet2.totalDegree, innerRadius - 10);
                const isHarmonious = item.aspect.nature === 'harmonious';

                return (
                  <line
                    key={idx}
                    x1={c1.x}
                    y1={c1.y}
                    x2={c2.x}
                    y2={c2.y}
                    stroke={isHarmonious ? 'rgba(99, 102, 241, 0.4)' : 'rgba(244, 63, 94, 0.4)'}
                    strokeWidth={item.orb <= 2 ? '2' : '1'}
                    strokeDasharray={isHarmonious ? 'none' : '3,3'}
                  />
                );
              })}

              {/* Planetary Position Glyphs */}
              {Object.values(positions).map((planet) => {
                const pos = getCoords(planet.totalDegree, (innerRadius + zodiacRadius) / 2);
                const tickInner = getCoords(planet.totalDegree, innerRadius);
                const tickOuter = getCoords(planet.totalDegree, zodiacRadius);

                return (
                  <g key={planet.id}>
                    <line x1={tickInner.x} y1={tickInner.y} x2={tickOuter.x} y2={tickOuter.y} stroke="#818CF8" strokeWidth="1.5" />
                    <circle cx={pos.x} cy={pos.y} r="11" fill="#0F101E" stroke="#6366F1" strokeWidth="1.5" />
                    <text
                      x={pos.x}
                      y={pos.y}
                      fill="#FFFFFF"
                      fontSize="10"
                      fontWeight="bold"
                      textAnchor="middle"
                      dominantBaseline="central"
                    >
                      {planet.symbol}
                    </text>
                  </g>
                );
              })}

              {/* Ascendant / Descendant Horizon Line */}
              <line
                x1={center - outerRadius}
                y1={center}
                x2={center + outerRadius}
                y2={center}
                stroke="#F59E0B"
                strokeWidth="2"
                strokeDasharray="4,4"
              />

            </svg>
          </div>
        </div>

        {/* Positions Table Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-xs">
          {Object.values(positions).map(p => (
            <div key={p.id} className="bg-white/5 border border-white/10 p-2.5 rounded-xl flex items-center justify-between">
              <span className="font-bold text-amber-300 flex items-center space-x-1">
                <span>{p.symbol}</span>
                <span>{p.name}</span>
              </span>
              <span className="font-mono text-slate-300">{p.formattedDegree}</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

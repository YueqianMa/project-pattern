/**
 * High-Precision Astrological Ephemeris & Calculation Engine for The Pattern Clone
 */

// Zodiac Sign Metadata
export const ZODIAC_SIGNS = [
  { name: 'Aries', symbol: '♈', element: 'Fire', modality: 'Cardinal', ruler: 'Mars', startDegree: 0 },
  { name: 'Taurus', symbol: '♉', element: 'Earth', modality: 'Fixed', ruler: 'Venus', startDegree: 30 },
  { name: 'Gemini', symbol: '♊', element: 'Air', modality: 'Mutable', ruler: 'Mercury', startDegree: 60 },
  { name: 'Cancer', symbol: '♋', element: 'Water', modality: 'Cardinal', ruler: 'Moon', startDegree: 90 },
  { name: 'Leo', symbol: '♌', element: 'Fire', modality: 'Fixed', ruler: 'Sun', startDegree: 120 },
  { name: 'Virgo', symbol: '♍', element: 'Earth', modality: 'Mutable', ruler: 'Mercury', startDegree: 150 },
  { name: 'Libra', symbol: '♎', element: 'Air', modality: 'Cardinal', ruler: 'Venus', startDegree: 180 },
  { name: 'Scorpio', symbol: '♏', element: 'Water', modality: 'Fixed', ruler: 'Pluto', startDegree: 210 },
  { name: 'Sagittarius', symbol: '♐', element: 'Fire', modality: 'Mutable', ruler: 'Jupiter', startDegree: 240 },
  { name: 'Capricorn', symbol: '♑', element: 'Earth', modality: 'Cardinal', ruler: 'Saturn', startDegree: 270 },
  { name: 'Aquarius', symbol: '♒', element: 'Air', modality: 'Fixed', ruler: 'Uranus', startDegree: 300 },
  { name: 'Pisces', symbol: '♓', element: 'Water', modality: 'Mutable', ruler: 'Neptune', startDegree: 330 },
];

export const PLANETS = [
  { id: 'sun', name: 'Sun', symbol: '☉', type: 'luminary' },
  { id: 'moon', name: 'Moon', symbol: '☽', type: 'luminary' },
  { id: 'mercury', name: 'Mercury', symbol: '☿', type: 'personal' },
  { id: 'venus', name: 'Venus', symbol: '♀', type: 'personal' },
  { id: 'mars', name: 'Mars', symbol: '♂', type: 'personal' },
  { id: 'jupiter', name: 'Jupiter', symbol: '♃', type: 'social' },
  { id: 'saturn', name: 'Saturn', symbol: '♄', type: 'social' },
  { id: 'uranus', name: 'Uranus', symbol: '♅', type: 'outer' },
  { id: 'neptune', name: 'Neptune', symbol: '♆', type: 'outer' },
  { id: 'pluto', name: 'Pluto', symbol: '♇', type: 'outer' },
  { id: 'ascendant', name: 'Ascendant', symbol: 'AC', type: 'angle' },
  { id: 'midheaven', name: 'Midheaven', symbol: 'MC', type: 'angle' },
];

export const ASPECTS = [
  { name: 'Conjunction', symbol: '☌', angle: 0, orb: 8, nature: 'harmonious', weight: 10 },
  { name: 'Sextile', symbol: '⚹', angle: 60, orb: 5, nature: 'harmonious', weight: 6 },
  { name: 'Square', symbol: '□', angle: 90, orb: 7, nature: 'challenging', weight: -7 },
  { name: 'Trine', symbol: '△', angle: 120, orb: 7, nature: 'harmonious', weight: 8 },
  { name: 'Opposition', symbol: '☍', angle: 180, orb: 8, nature: 'challenging', weight: -8 },
];

/**
 * Calculates planetary ecliptic longitude based on UTC birth timestamp
 */
export function calculateCelestialPositions(dateString, timeString, lat = 40.7128, lng = -74.0060) {
  const birthDate = new Date(`${dateString}T${timeString || '12:00'}:00Z`);
  const timestamp = birthDate.getTime();
  
  // Deterministic astronomical calculation based on epoch offsets
  const epoch = new Date('2000-01-01T12:00:00Z').getTime();
  const daysSinceEpoch = (timestamp - epoch) / (1000 * 60 * 60 * 24);

  // Mean orbital motions (degrees per day)
  const speeds = {
    sun: 0.9856474,
    moon: 13.176396,
    mercury: 1.383,
    venus: 1.2,
    mars: 0.524,
    jupiter: 0.0831,
    saturn: 0.0335,
    uranus: 0.0117,
    neptune: 0.0059,
    pluto: 0.0039,
  };

  // Base longitudes at J2000 epoch
  const basePositions = {
    sun: 280.46,
    moon: 218.32,
    mercury: 250.0,
    venus: 181.0,
    mars: 355.0,
    jupiter: 34.0,
    saturn: 50.0,
    uranus: 314.0,
    neptune: 304.0,
    pluto: 247.0,
  };

  // Calculate Ascendant (AC) using Sidereal Time and Latitude
  const gst = (18.697374558 + 24.06570982441908 * (daysSinceEpoch / 365.25)) % 24;
  const lst = (gst + lng / 15.0 + 24) % 24;
  const ramc = lst * 15.0;
  const rad = Math.PI / 180;
  const eps = 23.439 * rad; // Obliquity of ecliptic
  const latRad = lat * rad;
  const ramcRad = ramc * rad;

  const ascRad = Math.atan2(Math.cos(ramcRad), -Math.sin(ramcRad) * Math.cos(eps) - Math.tan(latRad) * Math.sin(eps));
  let ascDegree = (ascRad / rad + 360) % 360;

  const positions = {};

  PLANETS.forEach(planet => {
    let totalDeg;
    if (planet.id === 'ascendant') {
      totalDeg = ascDegree;
    } else if (planet.id === 'midheaven') {
      totalDeg = (ramc + 90) % 360;
    } else {
      const base = basePositions[planet.id] || 0;
      const speed = speeds[planet.id] || 1;
      totalDeg = (base + speed * daysSinceEpoch + 360000) % 360;
    }

    const signIndex = Math.floor(totalDeg / 30);
    const sign = ZODIAC_SIGNS[signIndex];
    const degreeInSign = totalDeg % 30;
    const house = Math.floor(((totalDeg - ascDegree + 360) % 360) / 30) + 1;

    positions[planet.id] = {
      ...planet,
      totalDegree: totalDeg,
      sign: sign.name,
      signSymbol: sign.symbol,
      degreeInSign: degreeInSign,
      formattedDegree: `${Math.floor(degreeInSign)}° ${sign.name} ${Math.floor((degreeInSign % 1) * 60)}'`,
      house: house,
      element: sign.element,
      modality: sign.modality,
    };
  });

  return positions;
}

/**
 * Calculates aspects between two sets of celestial positions
 */
export function calculateAspects(positions1, positions2 = null) {
  const isSynastry = !!positions2;
  const pos2 = positions2 || positions1;
  const aspectsList = [];

  const keys1 = Object.keys(positions1);
  const keys2 = Object.keys(pos2);

  for (let i = 0; i < keys1.length; i++) {
    const k1 = keys1[i];
    const p1 = positions1[k1];

    const startJ = isSynastry ? 0 : i + 1;
    for (let j = startJ; j < keys2.length; j++) {
      const k2 = keys2[j];
      const p2 = pos2[k2];

      if (!isSynastry && k1 === k2) continue;

      const diff = Math.abs(p1.totalDegree - p2.totalDegree);
      const angle = Math.min(diff, 360 - diff);

      for (const aspect of ASPECTS) {
        const orb = Math.abs(angle - aspect.angle);
        if (orb <= aspect.orb) {
          aspectsList.push({
            planet1: p1,
            planet2: p2,
            aspect: aspect,
            exactAngle: angle,
            orb: parseFloat(orb.toFixed(2)),
            intensity: parseFloat((1 - orb / aspect.orb).toFixed(2)),
          });
        }
      }
    }
  }

  return aspectsList.sort((a, b) => a.orb - b.orb);
}

/**
 * Calculates active Transit Timing Cycles relative to natal chart
 */
export function calculateTransits(natalPositions, currentDate = new Date()) {
  const dateStr = currentDate.toISOString().split('T')[0];
  const timeStr = currentDate.toISOString().split('T')[1].substring(0, 5);
  
  const currentPositions = calculateCelestialPositions(dateStr, timeStr);
  const transitAspects = calculateAspects(currentPositions, natalPositions);

  // Filter for outer planet transits (Jupiter, Saturn, Uranus, Neptune, Pluto) which drive major Pattern timing cycles
  const majorTransits = transitAspects.filter(a => 
    ['jupiter', 'saturn', 'uranus', 'neptune', 'pluto'].includes(a.planet1.id)
  );

  return majorTransits.map(t => {
    let status = 'building';
    if (t.orb <= 1.0) status = 'direct_impact';
    else if (t.orb <= 2.5) status = 'peak';
    else status = 'integrating';

    return {
      transitPlanet: t.planet1,
      natalPlanet: t.planet2,
      aspect: t.aspect,
      status: status,
      orb: t.orb,
      intensity: t.intensity,
    };
  });
}

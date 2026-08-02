/**
 * Bond & Synastry Compatibility Matrix Engine for The Pattern Clone
 */
import { calculateAspects } from './astrologyEngine.js';

export const BOND_RATINGS = [
  { id: 'soulmate', name: 'Soulmate', badge: '✨ Soulmate', gradient: 'from-amber-400 via-rose-400 to-purple-500', minScore: 85 },
  { id: 'extraordinary', name: 'Extraordinary', badge: '🌟 Extraordinary', gradient: 'from-purple-400 via-indigo-400 to-pink-500', minScore: 75 },
  { id: 'powerful', name: 'Powerful Magnetism', badge: '⚡ Powerful', gradient: 'from-blue-400 via-teal-400 to-emerald-400', minScore: 65 },
  { id: 'dynamic', name: 'Dynamic & Catalytic', badge: '🔥 Dynamic', gradient: 'from-orange-400 via-amber-500 to-red-500', minScore: 55 },
  { id: 'meaningful', name: 'Meaningful Connection', badge: '💫 Meaningful', gradient: 'from-sky-400 via-indigo-400 to-violet-400', minScore: 45 },
  { id: 'complex', name: 'Complex & Deep', badge: '🌀 Complex', gradient: 'from-indigo-500 via-purple-600 to-slate-400', minScore: 35 },
  { id: 'challenging', name: 'Challenging Growth', badge: '⚔️ Challenging', gradient: 'from-rose-500 via-slate-600 to-zinc-700', minScore: 0 },
];

/**
 * Calculates complete Bond analysis between User A and User B
 */
export function calculateBond(userAPositions, userBPositions, nameA = 'You', nameB = 'Partner') {
  const synastryAspects = calculateAspects(userAPositions, userBPositions);

  let emotionalScore = 50;
  let chemistryScore = 50;
  let communicationScore = 50;
  let stabilityScore = 50;
  let frictionScore = 20;

  const dynamics = [];

  synastryAspects.forEach(item => {
    const p1 = item.planet1.id;
    const p2 = item.planet2.id;
    const aspect = item.aspect.name;
    const isHarmonious = item.aspect.nature === 'harmonious';

    // 1. Emotional Connection (Sun, Moon, Neptune)
    if (['sun', 'moon', 'neptune'].includes(p1) && ['sun', 'moon', 'neptune'].includes(p2)) {
      if (isHarmonious) {
        emotionalScore += 12 * item.intensity;
        dynamics.push({
          title: 'Emotional Sanctuary & Deep Resonance',
          category: 'Emotional',
          perspective: 'shared',
          summary: `${nameA} and ${nameB} experience a rare, intuitive emotional understanding where words are often unnecessary.`,
          aspectInfo: `${item.planet1.name} ${item.aspect.symbol} ${item.planet2.name}`,
        });
      } else {
        frictionScore += 8 * item.intensity;
        dynamics.push({
          title: 'Vulnerability & Emotional Waves',
          category: 'Emotional',
          perspective: 'shared',
          summary: `Navigating mood fluctuations requires active patience. Unspoken expectations can lead to temporary withdrawal.`,
          aspectInfo: `${item.planet1.name} ${item.aspect.symbol} ${item.planet2.name}`,
        });
      }
    }

    // 2. Romantic & Sexual Chemistry (Venus, Mars, Pluto)
    if (['venus', 'mars', 'pluto'].includes(p1) && ['venus', 'mars', 'pluto'].includes(p2)) {
      if (isHarmonious) {
        chemistryScore += 15 * item.intensity;
        dynamics.push({
          title: 'Magnetic Attraction & Passion Cycle',
          category: 'Chemistry',
          perspective: 'shared',
          summary: `There is an undeniable physical and energetic pull. You effortlessly spark each other's romantic enthusiasm.`,
          aspectInfo: `${item.planet1.name} ${item.aspect.symbol} ${item.planet2.name}`,
        });
      } else {
        chemistryScore += 8 * item.intensity;
        frictionScore += 10 * item.intensity;
        dynamics.push({
          title: 'Intense Magnetism & Power Dynamics',
          category: 'Chemistry',
          perspective: 'userA',
          summary: `High passion meets periodic struggle for control. Learning to drop defenses unlocks profound intimacy.`,
          aspectInfo: `${item.planet1.name} ${item.aspect.symbol} ${item.planet2.name}`,
        });
      }
    }

    // 3. Intellectual & Communication (Mercury, Jupiter, Uranus)
    if (['mercury', 'jupiter', 'uranus'].includes(p1) && ['mercury', 'jupiter', 'uranus'].includes(p2)) {
      if (isHarmonious) {
        communicationScore += 12 * item.intensity;
        dynamics.push({
          title: 'Telepathic Intellectual Flow',
          category: 'Communication',
          perspective: 'shared',
          summary: `Conversations can last for hours. You naturally inspire new ideas and expand each other's vision for life.`,
          aspectInfo: `${item.planet1.name} ${item.aspect.symbol} ${item.planet2.name}`,
        });
      }
    }

    // 4. Long-Term Stability (Saturn, Ascendant, Sun)
    if (['saturn', 'ascendant', 'sun'].includes(p1) && ['saturn', 'ascendant', 'sun'].includes(p2)) {
      if (isHarmonious) {
        stabilityScore += 14 * item.intensity;
        dynamics.push({
          title: 'Karmic Anchor & Long-Term Commitment',
          category: 'Stability',
          perspective: 'shared',
          summary: `This bond possesses immense staying power. You build a solid foundation of mutual trust and responsibility.`,
          aspectInfo: `${item.planet1.name} ${item.aspect.symbol} ${item.planet2.name}`,
        });
      }
    }
  });

  // Clamp scores between 0 and 100
  const clamp = (val) => Math.min(100, Math.max(10, Math.round(val)));
  const finalEmotional = clamp(emotionalScore);
  const finalChemistry = clamp(chemistryScore);
  const finalCommunication = clamp(communicationScore);
  const finalStability = clamp(stabilityScore);
  const finalFriction = clamp(frictionScore);

  // Overall Bond Index calculation
  const totalRaw = (finalEmotional * 0.3) + (finalChemistry * 0.25) + (finalCommunication * 0.2) + (finalStability * 0.25) - (finalFriction * 0.15);
  const overallScore = clamp(totalRaw * 1.1);

  // Determine Rating
  const rating = BOND_RATINGS.find(r => overallScore >= r.minScore) || BOND_RATINGS[BOND_RATINGS.length - 1];

  // Provide default dynamics if few planetary aspects present
  if (dynamics.length < 3) {
    dynamics.push(
      {
        title: 'Spiritual Alignment & Growth',
        category: 'Growth',
        perspective: 'shared',
        summary: `Your shared journey encourages self-discovery and breaking past emotional habits.`,
        aspectInfo: `Sun ✨ Ascendant Synergy`,
      },
      {
        title: 'Complementary Life Paths',
        category: 'Stability',
        perspective: 'userB',
        summary: `${nameB} brings stabilizing grounding energy, allowing ${nameA} to express creative freedom safely.`,
        aspectInfo: `Moon ⚹ Saturn Harmonic`,
      }
    );
  }

  return {
    nameA,
    nameB,
    overallScore,
    rating,
    dimensionScores: {
      emotional: finalEmotional,
      chemistry: finalChemistry,
      communication: finalCommunication,
      stability: finalStability,
      friction: finalFriction,
    },
    dynamics,
    aspectsCount: synastryAspects.length,
  };
}

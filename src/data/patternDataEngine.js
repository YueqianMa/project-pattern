/**
 * Pattern Insights Content & Cycle Data Engine for The Pattern Clone
 */

export const PATTERN_CATEGORIES = [
  { id: 'all', name: 'All Insights', icon: '✦' },
  { id: 'identity', name: 'Identity & Core', icon: '⚡' },
  { id: 'emotional_depth', name: 'Emotional Depth', icon: '🌊' },
  { id: 'ideal_partner', name: 'Ideal Partner', icon: '💞' },
  { id: 'life_path', name: 'Life Path & Fate', icon: '🌌' },
  { id: 'worldview', name: 'Worldview', icon: '👁️' },
];

export const PATTERN_CARDS_DATABASE = [
  {
    id: 'pat-1',
    category: 'identity',
    title: 'Depth & Intensity',
    subtitle: 'You require profound truth and authenticity in all areas of life',
    summary: 'You are wired to look past superficialities. People are naturally drawn to your quiet intensity, but your hyper-awareness can feel heavy at times.',
    body: [
      'You are someone who instinctively senses what lies beneath the surface. Small talk rarely satisfies you; you crave genuine, raw vulnerability from yourself and others.',
      'Because of your emotional sensitivity, you may have learned early in life to keep your guard up until you feel completely safe. Once trust is earned, your loyalty is unshakeable.',
      'Your growth phase involves learning that vulnerability is not a liability—it is your greatest source of wisdom and personal magnetic power.'
    ],
    astrologicalBasis: 'Pluto in 1st/7th House or Sun-Pluto Aspect',
    audioTitle: 'Audio Reflection: Embracing Your Quiet Power',
    duration: '3:42',
    tags: ['Core Trait', 'High Sensitivity', 'Authenticity'],
  },
  {
    id: 'pat-2',
    category: 'emotional_depth',
    title: 'Intuitive Sanctuary',
    subtitle: 'Your internal emotional world is vast and deeply reflective',
    summary: 'You process emotions through deep internal reflection. You absorb environmental energies easily, making solitude essential for recharge.',
    body: [
      'You possess an innate emotional antenna. Before someone even speaks, you often pick up on their unexpressed mood, anxiety, or intentions.',
      'While this makes you an extraordinarily empathetic friend and partner, it can also lead to emotional exhaustion if you do not establish healthy energetic boundaries.',
      'Creating a sanctuary space in your daily routine—where you can disconnect from external noise—is vital for keeping your spirit grounded.'
    ],
    astrologicalBasis: 'Moon in Pisces / 8th House Placement',
    audioTitle: 'Audio Meditation: Cleansing External Energies',
    duration: '4:15',
    tags: ['Empathy', 'Solitude', 'Intuition'],
  },
  {
    id: 'pat-3',
    category: 'ideal_partner',
    title: 'Magnetic Anchor',
    subtitle: 'You need a partner who offers grounding stability without stifling growth',
    summary: 'You are drawn to partners who possess quiet strength, emotional maturity, and a strong sense of purpose.',
    body: [
      'In relationships, you are not interested in games or unpredictable drama. You value consistency, reliable action, and someone who honors their commitments.',
      'Your ideal partner is someone who can hold space for your deep thoughts without trying to "fix" you or judge your emotional intensity.',
      'When you find a partner who feels like a steady anchor, your own creative and professional potential multiplies exponentially.'
    ],
    astrologicalBasis: 'Venus in Earth Sign / 7th House Ruler in 10th',
    audioTitle: 'Audio Guide: Recognizing Real Emotional Safety',
    duration: '5:01',
    tags: ['Relationships', 'Partnership', 'Stability'],
  },
  {
    id: 'pat-4',
    category: 'life_path',
    title: 'Awakening & Transformation',
    subtitle: 'Your life trajectory is marked by powerful rebirth cycles',
    summary: 'You are destined to outgrow old structures multiple times in life, reinventing your purpose with greater clarity each time.',
    body: [
      'Your path is not a straight line. Periodically, you encounter moments where the status quo no longer fits, calling you to step out of comfortable routines.',
      'While change can feel daunting initially, you possess an extraordinary inner resilience. What feels like an ending is always the doorway to your next level of personal mastery.',
      'Trusting the timing of your life will allow you to navigate transitions with grace rather than resistance.'
    ],
    astrologicalBasis: 'North Node in Scorpio / Saturn-Uranus Dynamics',
    audioTitle: 'Audio Story: Navigating Life Transitions',
    duration: '4:48',
    tags: ['Evolution', 'Rebirth', 'Purpose'],
  },
  {
    id: 'pat-5',
    category: 'worldview',
    title: 'Visionary Horizon',
    subtitle: 'You see long-term possibilities that others often overlook',
    summary: 'Your mind operates on a grand scale. You naturally connect distant concepts and foresee emerging trends before they enter mainstream awareness.',
    body: [
      'You are gifted with a strategic, forward-thinking mind. You are constantly asking "what if?" and seeking higher meaning behind daily events.',
      'Your challenge is staying present in the current moment while your mind is already mapping out future possibilities.',
      'Sharing your vision through writing, leadership, or creative projects will inspire those around you to expand their own horizons.'
    ],
    astrologicalBasis: 'Jupiter in 9th House / Mercury-Uranus Aspect',
    audioTitle: 'Audio Insight: Grounding Your Visionary Ideas',
    duration: '3:55',
    tags: ['Vision', 'Wisdom', 'Future Trends'],
  },
];

export const PERSONAL_TIMING_CYCLES = [
  {
    id: 'time-1',
    title: 'Expect the Unexpected',
    cycleName: 'Uranus Square Natal Sun',
    category: 'Breakthrough & Freedom',
    status: 'direct_impact',
    startDate: '2026-06-15',
    peakStartDate: '2026-07-20',
    peakEndDate: '2026-09-10',
    endDate: '2026-11-04',
    progress: 68,
    summary: 'A powerful period of personal liberation. Old habits and restrictive situations are breaking away to make room for your authentic voice.',
    description: [
      'During this cycle, you may feel a sudden urge to break free from roles, jobs, or expectations that no longer resonate with who you truly are.',
      'Unexpected opportunities or sudden shifts in perspective are likely. Rather than clinging to old predictability, lean into flexibility and self-expression.',
      'Key focus: Honor your need for autonomy while keeping your core values grounded.'
    ],
    guidance: [
      'Question obligations that feel draining',
      'Experiment with new creative outlets or career directions',
      'Embrace spontaneous insights without fear'
    ],
  },
  {
    id: 'time-2',
    title: 'Building Inner Foundations',
    cycleName: 'Saturn Trine Natal Moon',
    category: 'Emotional Maturity',
    status: 'peak',
    startDate: '2026-04-01',
    peakStartDate: '2026-07-01',
    peakEndDate: '2026-10-15',
    endDate: '2026-12-20',
    progress: 45,
    summary: 'A period of stabilization where your emotional boundaries and personal life gain structural strength.',
    description: [
      'This supportive timing cycle helps you solidify long-term plans, home life, and self-care practices.',
      'You will find it easier to set healthy boundaries with family and friends without feeling guilty.',
      'Key focus: Invest in long-term stability and celebrate your emotional resilience.'
    ],
    guidance: [
      'Establish a grounding daily wellness ritual',
      'Make practical decisions regarding home or family',
      'Trust your steady, incremental progress'
    ],
  },
  {
    id: 'time-3',
    title: 'Expansion of Opportunity',
    cycleName: 'Jupiter Conjunction Natal Ascendant',
    category: 'Growth & Visibility',
    status: 'building',
    startDate: '2026-09-01',
    peakStartDate: '2026-10-10',
    peakEndDate: '2026-11-30',
    endDate: '2027-01-15',
    progress: 20,
    summary: 'An optimistic phase bringing heightened personal aura, confidence, and new beginnings.',
    description: [
      'You are stepping into a radiant 12-year renewal cycle. Your presence is magnetic and people are naturally eager to collaborate with you.',
      'Key focus: Say yes to opportunities that stretch your comfort zone.'
    ],
    guidance: [
      'Update your public image or personal branding',
      'Launch new projects with confidence',
      'Travel or explore new fields of study'
    ],
  },
];

export const WORLD_CYCLES = [
  {
    id: 'world-1',
    title: 'The Age of Cosmic Innovation',
    event: 'Pluto in Aquarius Transit',
    duration: '2024 - 2044',
    summary: 'A collective 20-year era transforming global technology, AI human collaboration, and decentralized community power.',
    impact: 'Re-evaluating how technology serves humanity, encouraging authentic individuality over rigid institutions.',
  },
  {
    id: 'world-2',
    title: 'Intuitive & Creative Awakening',
    event: 'Neptune entering Aries',
    duration: '2025 - 2039',
    summary: 'A global shift igniting bold artistic expression, spiritual courage, and pioneering idealism.',
    impact: 'Inspiring individuals worldwide to champion causes with passion and authentic personal bravery.',
  },
  {
    id: 'world-3',
    title: 'Communication & Intellectual Speed',
    event: 'Mercury Direct in Gemini',
    duration: 'Active Now',
    summary: 'Clearing mental fog, enhancing clarity for contracts, creative writing, and decisive conversations.',
    impact: 'Ideal window for sharing ideas, resolving misunderstandings, and starting new learning endeavors.',
  },
];

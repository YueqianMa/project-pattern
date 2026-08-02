import { getHexagramData } from '../data/hexagramsData.js';

/**
 * Deterministic I-Ching Calculation Engine
 * Pure mathematical simulation of traditional 3-Coin and Yarrow Stalk methods.
 */

// Binary string to King Wen hexagram number lookup map
const BINARY_TO_HEXAGRAM_NUMBER = {
  "111111": 1,  "000000": 2,  "100010": 3,  "010001": 4,
  "111010": 5,  "010111": 6,  "010000": 7,  "000010": 8,
  "111011": 9,  "110111": 10, "000111": 11, "111000": 12,
  "101111": 13, "111101": 14, "000100": 15, "001000": 16,
  "100110": 17, "011001": 18, "110000": 19, "000011": 20,
  "100101": 21, "101001": 22, "000001": 23, "100000": 24,
  "100111": 25, "111001": 26, "100001": 27, "011110": 28,
  "010010": 29, "101101": 30, "001110": 31, "011100": 32,
  "001111": 33, "111100": 34, "000101": 35, "101000": 36,
  "101011": 37, "110101": 38, "001010": 39, "010100": 40,
  "110001": 41, "100011": 42, "111110": 43, "011111": 44,
  "000011": 45, "110000": 46, "010110": 47, "011010": 48,
  "101110": 49, "011101": 50, "100100": 51, "001001": 52,
  "001011": 53, "110100": 54, "101100": 55, "001101": 56,
  "011011": 57, "110110": 58, "010011": 59, "110010": 60,
  "110011": 61, "001100": 62, "010101": 63, "101010": 64
};

/**
 * Toss 3 coins (Single line generation)
 * Coin Values: Heads (Yang/背) = 3, Tails (Yin/字) = 2
 * Sum: 
 *   6 = Old Yin (变爻 -> Young Yang 7)
 *   7 = Young Yang (不变)
 *   8 = Young Yin (不变)
 *   9 = Old Yang (变爻 -> Young Yin 8)
 */
export function tossCoins() {
  const c1 = Math.random() < 0.5 ? 2 : 3;
  const c2 = Math.random() < 0.5 ? 2 : 3;
  const c3 = Math.random() < 0.5 ? 2 : 3;
  const sum = c1 + c2 + c3;

  return {
    coins: [c1, c2, c3],
    value: sum,
    isYin: sum === 6 || sum === 8,
    isYang: sum === 7 || sum === 9,
    isChanging: sum === 6 || sum === 9,
    label: sum === 6 ? 'Old Yin (6)' : sum === 7 ? 'Young Yang (7)' : sum === 8 ? 'Young Yin (8)' : 'Old Yang (9)'
  };
}

/**
 * Generate full Hexagram calculation given 6 line values [line1..line6] (bottom to top)
 */
export function calculateHexagram(lineObjects) {
  // Line values: 6, 7, 8, 9
  // Original binary: Yang (7, 9) = '1', Yin (6, 8) = '0'
  // Top line is lineObjects[5], bottom line is lineObjects[0]
  let originalBinaryArray = [];
  let transformedBinaryArray = [];
  let changingLineIndices = [];

  // Note: Binary string order is top to bottom (Line 6 -> Line 1)
  for (let i = 5; i >= 0; i--) {
    const line = lineObjects[i];
    const val = line.value;

    const isOrigYang = (val === 7 || val === 9);
    originalBinaryArray.push(isOrigYang ? '1' : '0');

    if (val === 6) {
      // Old Yin changes to Yang ('1')
      transformedBinaryArray.push('1');
      changingLineIndices.push(i + 1); // 1-indexed line position
    } else if (val === 9) {
      // Old Yang changes to Yin ('0')
      transformedBinaryArray.push('0');
      changingLineIndices.push(i + 1);
    } else {
      transformedBinaryArray.push(isOrigYang ? '1' : '0');
    }
  }

  const origBinaryStr = originalBinaryArray.join('');
  const transBinaryStr = transformedBinaryArray.join('');

  const origHexNum = BINARY_TO_HEXAGRAM_NUMBER[origBinaryStr] || 1;
  const transHexNum = BINARY_TO_HEXAGRAM_NUMBER[transBinaryStr] || 1;

  const originalHexagram = getHexagramData(origHexNum, origBinaryStr);
  const transformedHexagram = changingLineIndices.length > 0 ? getHexagramData(transHexNum, transBinaryStr) : null;

  return {
    lines: lineObjects,
    changingLineIndices,
    originalHexagram,
    transformedHexagram,
    timestamp: new Date().toISOString()
  };
}

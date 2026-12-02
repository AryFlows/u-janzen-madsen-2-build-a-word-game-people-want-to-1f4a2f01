// letters.js — letter values, the weighted letter bag, heat multipliers,
// and rack dealing/refill. Pure data + helpers; no game rules live here.

export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1, M: 3,
  N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10,
};

export const BAG_WEIGHTS = {
  A: 9, B: 2, C: 2, D: 4, E: 12, F: 2, G: 3, H: 2, I: 9, J: 1, K: 1, L: 4, M: 2,
  N: 6, O: 8, P: 2, Q: 1, R: 6, S: 4, T: 6, U: 4, V: 2, W: 2, X: 1, Y: 2, Z: 1,
};

export const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);

export const HEAT_MULTIPLIERS = [1, 2, 3, 4];
export const HEAT_NAMES = ['Cool', 'Warm', 'Hot', 'White-hot'];
export const MAX_HEAT = 3;
export const RACK_SIZE = 8;

export function heatMultiplier(heat) {
  return HEAT_MULTIPLIERS[Math.max(0, Math.min(MAX_HEAT, heat))];
}

export function heatLabel(heat) {
  const clamped = Math.max(0, Math.min(MAX_HEAT, heat));
  return `${HEAT_NAMES[clamped]} (×${HEAT_MULTIPLIERS[clamped]})`;
}

export function letterScore(letter, heat) {
  return (LETTER_VALUES[letter] || 1) * heatMultiplier(heat);
}

// mulberry32 — small deterministic RNG so ?seed= replays the same duel.
export function makeRng(seed) {
  let a = (seed >>> 0) || 1;
  return function next() {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const BAG = [];
for (const [letter, weight] of Object.entries(BAG_WEIGHTS)) {
  for (let i = 0; i < weight; i++) BAG.push(letter);
}
const VOWEL_BAG = BAG.filter((l) => VOWELS.has(l));

let nextTileId = 1;
export function makeTile(letter, heat = 0) {
  return { id: nextTileId++, letter, heat, cracked: false };
}

export function drawLetter(rng) {
  return BAG[Math.floor(rng() * BAG.length)];
}

export function drawVowel(rng) {
  return VOWEL_BAG[Math.floor(rng() * VOWEL_BAG.length)];
}

export function countVowels(tiles) {
  return tiles.filter((t) => VOWELS.has(t.letter)).length;
}

// Deal a fresh rack of 8 with at least two vowels so words are always formable.
export function dealRack(rng) {
  const tiles = [];
  for (let i = 0; i < RACK_SIZE; i++) tiles.push(makeTile(drawLetter(rng)));
  let guard = 0;
  while (countVowels(tiles) < 2 && guard++ < 20) {
    const idx = tiles.findIndex((t) => !VOWELS.has(t.letter));
    if (idx < 0) break;
    tiles[idx] = makeTile(drawVowel(rng));
  }
  return tiles;
}

// Top a rack back up to 8 fresh heat-0 tiles, keeping at least two vowels.
export function refillRack(tiles, rng) {
  const out = tiles.filter((t) => !t.cracked);
  while (out.length < RACK_SIZE) out.push(makeTile(drawLetter(rng)));
  let guard = 0;
  while (countVowels(out) < 2 && guard++ < 20) {
    const fresh = out.findIndex((t) => t.heat === 0 && !VOWELS.has(t.letter));
    if (fresh < 0) break;
    out[fresh] = makeTile(drawVowel(rng));
  }
  return out;
}

export function shuffleTiles(tiles, rng) {
  const out = tiles.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

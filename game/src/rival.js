// rival.js — Rival Smith, the bot duelist: picks real dictionary words from
// its own rack, scores them with the same heat rules, and forges on a timer.

import { wordsFromRack } from './wordlist.js';
import { scoreWord, applyRivalForge } from './game-state.js';
import { MAX_HEAT } from './letters.js';

export const RIVAL_MIN_DELAY = 4;
export const RIVAL_MAX_DELAY = 7;

export function nextRivalDelay(rng) {
  return RIVAL_MIN_DELAY + rng() * (RIVAL_MAX_DELAY - RIVAL_MIN_DELAY);
}

function tilesForWord(word, rack) {
  const pool = rack.slice();
  const chosen = [];
  for (const ch of word) {
    // Prefer the coolest copy of a letter so Rival Smith avoids cracks too.
    let bestIdx = -1;
    for (let i = 0; i < pool.length; i++) {
      if (pool[i].letter !== ch) continue;
      if (bestIdx < 0 || pool[i].heat < pool[bestIdx].heat) bestIdx = i;
    }
    if (bestIdx < 0) return null;
    chosen.push(pool[bestIdx]);
    pool.splice(bestIdx, 1);
  }
  return chosen;
}

export function chooseRivalWord(state) {
  const letters = state.rivalRack.map((t) => t.letter);
  const candidates = wordsFromRack(letters, 3);
  if (candidates.length === 0) return null;

  const scored = candidates
    .map((word) => {
      const tiles = tilesForWord(word, state.rivalRack);
      if (!tiles) return null;
      const { total } = scoreWord(tiles, state.rivalStreak);
      const crackRisk = tiles.some((t) => t.heat >= MAX_HEAT)
        ? (state.rivalScore > state.score ? 40 : 25) // protect a lead: avoid cracks
        : 0;
      return { word, tiles, value: total - crackRisk + word.length * 2 };
    })
    .filter(Boolean)
    .sort((a, b) => b.value - a.value);

  if (scored.length === 0) return null;
  // Pick from the top few with seeded randomness — strong, but not perfect.
  const topN = Math.min(5, scored.length);
  const pick = Math.floor(Math.pow(state.rng(), 1.6) * topN);
  return scored[pick];
}

export function rivalTurn(state) {
  if (state.phase !== 'playing') return null;
  const choice = chooseRivalWord(state);
  if (!choice) return null;
  return applyRivalForge(state, choice.tiles);
}

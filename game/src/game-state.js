// game-state.js — the duel's rules: round state, forge scoring with a readable
// breakdown, heat gain, white-hot cracks, streaks, and the win check.

import { dealRack, refillRack, heatMultiplier, letterScore, LETTER_VALUES, MAX_HEAT, makeRng } from './letters.js';
import { isWord } from './wordlist.js';

export const TARGET_SCORE = 400;
export const ROUND_SECONDS = 90;
export const CRACK_PENALTY = 15;
export const LENGTH_BONUS = { 3: 0, 4: 5, 5: 12, 6: 20, 7: 30, 8: 45 };

export function streakMultiplier(streak) {
  return Math.min(2.0, 1 + 0.1 * streak);
}

export function createDuel(seed) {
  const rng = makeRng(seed);
  return {
    seed,
    rng,
    phase: 'menu', // menu | playing | ended
    timeLeft: ROUND_SECONDS,
    rack: dealRack(rng),
    rivalRack: dealRack(rng),
    tray: [], // tile ids, in word order
    score: 0,
    rivalScore: 0,
    streak: 0,
    rivalStreak: 0,
    feedback: '',
    feedbackKind: '',
    breakdown: '',
    popup: '',
    popupNeg: false,
    feed: [], // {who: 'me'|'rival', text}
    stats: {
      wordsForged: 0,
      attempts: 0,
      bestWord: '',
      bestWordScore: 0,
      lettersCracked: 0,
      longestStreak: 0,
    },
    rivalStats: { wordsForged: 0, bestWord: '', bestWordScore: 0, lettersCracked: 0 },
    winner: null,
    lastForgedIds: [],
    crackFlashIds: [],
  };
}

export function trayTiles(state) {
  return state.tray.map((id) => state.rack.find((t) => t.id === id)).filter(Boolean);
}

export function trayWord(state) {
  return trayTiles(state).map((t) => t.letter).join('');
}

export function scoreWord(tiles, streak) {
  const parts = tiles.map((t) => {
    const mult = heatMultiplier(t.heat);
    const base = LETTER_VALUES[t.letter] || 1;
    return { letter: t.letter, base, mult, value: base * mult };
  });
  const letterSum = parts.reduce((s, p) => s + p.value, 0);
  const bonus = LENGTH_BONUS[tiles.length] || 0;
  const mult = streakMultiplier(streak);
  const total = Math.round((letterSum + bonus) * mult);
  return { parts, letterSum, bonus, mult, total };
}

export function formatBreakdown(word, scored) {
  const bits = scored.parts.map((p) => (p.mult > 1 ? `${p.letter}${p.base}×${p.mult}` : `${p.letter}${p.base}`));
  let text = `${word} ${scored.total} = ${bits.join(' + ')}`;
  if (scored.bonus > 0) text += ` + len ${scored.bonus}`;
  if (scored.mult > 1) text += ` · streak ×${scored.mult.toFixed(1)}`;
  return text;
}

function pushFeed(state, who, text) {
  state.feed.unshift({ who, text });
  state.feed = state.feed.slice(0, 3);
}

// Resolve a forge for either duelist. tiles: the rack tiles forming the word.
// Returns a result object describing score, cracks, and the breakdown line.
export function resolveForge(state, tiles, streak) {
  const word = tiles.map((t) => t.letter).join('');
  const scored = scoreWord(tiles, streak);
  const cracked = tiles.filter((t) => t.heat >= MAX_HEAT);
  const penalty = cracked.length * CRACK_PENALTY;
  return { word, scored, cracked, penalty, net: scored.total - penalty };
}

export function applyForgeToRack(rack, tiles, rng) {
  const usedIds = new Set(tiles.map((t) => t.id));
  for (const t of rack) {
    if (!usedIds.has(t.id)) continue;
    if (t.heat >= MAX_HEAT) t.cracked = true;
    else t.heat = Math.min(MAX_HEAT, t.heat + 1);
  }
  return refillRack(rack, rng);
}

export function forgeTray(state) {
  if (state.phase !== 'playing') return { ok: false, reason: 'not-playing' };
  const tiles = trayTiles(state);
  const word = tiles.map((t) => t.letter).join('');
  if (word.length < 3) {
    state.feedback = 'Words need at least 3 letters — keep building!';
    state.feedbackKind = 'bad';
    state.breakdown = '';
    return { ok: false, reason: 'short', shake: true };
  }
  state.stats.attempts += 1;
  if (!isWord(word)) {
    state.streak = 0;
    state.feedback = `"${word}" is not in the forge dictionary — streak lost`;
    state.feedbackKind = 'bad';
    state.breakdown = '';
    state.popup = '';
    return { ok: false, reason: 'invalid', shake: true };
  }

  const result = resolveForge(state, tiles, state.streak);
  state.score += result.net;
  state.stats.wordsForged += 1;
  if (result.scored.total > state.stats.bestWordScore) {
    state.stats.bestWordScore = result.scored.total;
    state.stats.bestWord = word;
  }
  state.breakdown = formatBreakdown(word, result.scored);
  state.lastForgedIds = tiles.map((t) => t.id);
  state.tray = [];

  if (result.cracked.length > 0) {
    const names = result.cracked.map((t) => t.letter).join(' and ');
    state.stats.lettersCracked += result.cracked.length;
    state.crackFlashIds = result.cracked.map((t) => t.id);
    state.streak = 0;
    state.feedback = `CRACKED! The white-hot ${names} shattered (−${result.penalty}) — streak lost`;
    state.feedbackKind = 'crack';
    state.popup = `+${result.scored.total} −${result.penalty}`;
    state.popupNeg = true;
  } else {
    state.streak += 1;
    state.stats.longestStreak = Math.max(state.stats.longestStreak, state.streak);
    state.crackFlashIds = [];
    state.feedback = `Forged ${word} for ${result.scored.total} points!`;
    state.feedbackKind = 'good';
    state.popup = `+${result.scored.total}`;
    state.popupNeg = false;
  }

  state.rack = applyForgeToRack(state.rack, tiles, state.rng);
  pushFeed(state, 'me', `You forged <b>${word}</b> +${result.net}`);
  checkWin(state);
  return { ok: true, result };
}

export function applyRivalForge(state, tiles) {
  const result = resolveForge(state, tiles, state.rivalStreak);
  state.rivalScore += result.net;
  state.rivalStats.wordsForged += 1;
  if (result.scored.total > state.rivalStats.bestWordScore) {
    state.rivalStats.bestWordScore = result.scored.total;
    state.rivalStats.bestWord = result.word;
  }
  if (result.cracked.length > 0) {
    state.rivalStats.lettersCracked += result.cracked.length;
    state.rivalStreak = 0;
    pushFeed(state, 'rival', `Rival Smith forged <b>${result.word}</b> +${result.net} — a letter cracked!`);
  } else {
    state.rivalStreak += 1;
    pushFeed(state, 'rival', `Rival Smith forged <b>${result.word}</b> +${result.net}`);
  }
  state.rivalRack = applyForgeToRack(state.rivalRack, tiles, state.rng);
  checkWin(state);
  return result;
}

export function checkWin(state) {
  if (state.phase === 'ended') return state.winner;
  if (state.score >= TARGET_SCORE || state.rivalScore >= TARGET_SCORE || state.timeLeft <= 0) {
    state.phase = 'ended';
    state.winner = state.score >= state.rivalScore ? 'you' : 'rival';
  }
  return state.winner;
}

export function accuracyPercent(state) {
  if (state.stats.attempts === 0) return 100;
  return Math.round((state.stats.wordsForged / state.stats.attempts) * 100);
}

export { letterScore };

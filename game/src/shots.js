// shots.js — deterministic ?shot= scenes for screenshots. Each scene builds an
// exact mid-duel state synchronously on load, so headless renders never depend
// on real timers.

import { makeTile } from './letters.js';
import { createDuel } from './game-state.js';

function rackFrom(spec) {
  return spec.map(([letter, heat]) => makeTile(letter, heat));
}

function coverState(seed) {
  const state = createDuel(seed);
  state.phase = 'playing';
  state.score = 212;
  state.rivalScore = 186;
  state.timeLeft = 47;
  state.streak = 4;
  state.rack = rackFrom([
    ['Q', 2], ['U', 0], ['A', 1], ['R', 0], ['T', 1], ['Z', 3], ['E', 1], ['S', 0],
  ]);
  state.rivalRack = rackFrom([
    ['B', 1], ['L', 0], ['A', 2], ['Z', 1], ['E', 0], ['N', 1], ['V', 0], ['I', 2],
  ]);
  state.tray = state.rack.slice(0, 5).map((t) => t.id); // QUART… one letter from QUARTZ
  state.feedback = 'Forged EMBER for 96 points!';
  state.feedbackKind = 'good';
  state.breakdown = 'EMBER 96 = E1×2 + M3×3 + B3×2 + E1 + R1×3 + len 12 · streak ×1.4';
  state.popup = '+96';
  state.popupNeg = false;
  state.feed = [
    { who: 'rival', text: 'Rival Smith forged <b>BLAZE</b> +58' },
    { who: 'me', text: 'You forged <b>EMBER</b> +96' },
    { who: 'rival', text: 'Rival Smith forged <b>ANVIL</b> +41' },
  ];
  state.stats = { wordsForged: 7, attempts: 8, bestWord: 'EMBER', bestWordScore: 96, lettersCracked: 0, longestStreak: 4 };
  return state;
}

function helpState(seed) {
  const state = coverState(seed);
  state.tray = [];
  state.popup = '';
  state.feedback = 'Race Rival Smith to 400 — mind your heat!';
  state.feedbackKind = '';
  state.breakdown = '';
  return state;
}

function playState(seed) {
  const state = createDuel(seed);
  state.phase = 'playing';
  state.score = 168;
  state.rivalScore = 204;
  state.timeLeft = 32;
  state.streak = 0;
  state.rack = rackFrom([
    ['J', 2], ['A', 0], ['Z', 3], ['E', 1], ['R', 0], ['S', 1], ['T', 0], ['O', 1],
  ]);
  state.rack[2].cracked = true; // the shattered white-hot Z, still on screen
  state.crackFlashIds = [state.rack[2].id];
  state.rivalRack = rackFrom([
    ['H', 0], ['A', 1], ['M', 2], ['M', 0], ['E', 1], ['R', 2], ['P', 0], ['K', 1],
  ]);
  state.tray = [];
  state.feedback = 'CRACKED! The white-hot Z shattered (−15) — streak lost';
  state.feedbackKind = 'crack';
  state.breakdown = 'JAZZ 118 = J8×3 + A1 + Z10×4 + Z10×2 + len 5 · streak ×1.3';
  state.popup = '+118 −15';
  state.popupNeg = true;
  state.feed = [
    { who: 'rival', text: 'Rival Smith forged <b>HAMMER</b> +72' },
    { who: 'me', text: 'You forged <b>JAZZ</b> +103 — a letter cracked!' },
    { who: 'rival', text: 'Rival Smith forged <b>SPARK</b> +49' },
  ];
  state.stats = { wordsForged: 6, attempts: 9, bestWord: 'JAZZ', bestWordScore: 118, lettersCracked: 1, longestStreak: 3 };
  return state;
}

function endState(seed) {
  const state = createDuel(seed);
  state.phase = 'ended';
  state.winner = 'you';
  state.score = 412;
  state.rivalScore = 388;
  state.timeLeft = 9;
  state.streak = 2;
  state.rack = rackFrom([
    ['F', 1], ['O', 0], ['R', 2], ['G', 1], ['E', 0], ['S', 1], ['T', 0], ['A', 1],
  ]);
  state.rivalRack = rackFrom([
    ['S', 2], ['T', 1], ['E', 0], ['E', 1], ['L', 0], ['X', 1], ['A', 0], ['N', 1],
  ]);
  state.feedback = 'You reached 400 first — the forge is yours!';
  state.feedbackKind = 'good';
  state.breakdown = 'QUARTZ 96 = Q10×3 + U1 + A1×2 + R1 + T1×2 + Z10×2 + len 20 · streak ×1.2';
  state.popup = '+96';
  state.feed = [
    { who: 'me', text: 'You forged <b>QUARTZ</b> +96' },
    { who: 'rival', text: 'Rival Smith forged <b>STEEL</b> +44' },
    { who: 'me', text: 'You forged <b>FORGE</b> +51' },
  ];
  state.stats = { wordsForged: 14, attempts: 17, bestWord: 'QUARTZ', bestWordScore: 96, lettersCracked: 2, longestStreak: 6 };
  state.rivalStats = { wordsForged: 12, bestWord: 'BLAZE', bestWordScore: 74, lettersCracked: 1 };
  return state;
}

export function buildShotState(scene, seed) {
  switch (scene) {
    case 'cover': return { state: coverState(seed), helpOpen: false };
    case 'help': return { state: helpState(seed), helpOpen: true };
    case 'play': return { state: playState(seed), helpOpen: false };
    case 'end': return { state: endState(seed), helpOpen: false };
    default: return null;
  }
}

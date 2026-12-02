// main.js — boots Wordforge Duel: reads ?seed= and ?shot=, wires input to the
// rules, and runs the duel clock plus Rival Smith's forge timer.

import { createDuel, forgeTray, checkWin, ROUND_SECONDS } from './game-state.js';
import { shuffleTiles } from './letters.js';
import { rivalTurn, nextRivalDelay } from './rival.js';
import { render } from './render.js';
import { bindInput, addLetterToTray, toggleTile } from './input.js';
import { buildShotState } from './shots.js';

const params = new URLSearchParams(window.location.search);
const seed = Number(params.get('seed') || 7) || 7;
const shot = params.get('shot');

const ui = { helpOpen: false, shake: false };
let state;
let rivalCountdown = 5;
let popupTimer = null;
let shakeTimer = null;
let crackTimer = null;

const shotBuild = shot ? buildShotState(shot, seed) : null;
if (shotBuild) {
  state = shotBuild.state;
  ui.helpOpen = shotBuild.helpOpen;
} else {
  state = createDuel(seed);
  ui.helpOpen = true; // normal play opens on the how-to-play / start screen
}

function draw() {
  render(state, ui);
}

function flashShake() {
  ui.shake = true;
  draw();
  clearTimeout(shakeTimer);
  shakeTimer = setTimeout(() => { ui.shake = false; draw(); }, 420);
}

function schedulePopupHide() {
  clearTimeout(popupTimer);
  popupTimer = setTimeout(() => { state.popup = ''; draw(); }, 1500);
}

function scheduleCrackClear() {
  if (state.crackFlashIds.length === 0) return;
  clearTimeout(crackTimer);
  crackTimer = setTimeout(() => { state.crackFlashIds = []; draw(); }, 1200);
}

function startDuel() {
  state = createDuel(seed);
  state.phase = 'playing';
  state.feedback = 'Forge your first word — Rival Smith is already heating up!';
  rivalCountdown = nextRivalDelay(state.rng);
  ui.helpOpen = false;
  draw();
}

function announceEnd() {
  if (state.phase !== 'ended') return;
  if (state.score >= 400) state.feedback = 'You reached 400 first — the forge is yours!';
  else if (state.rivalScore >= 400) state.feedback = 'Rival Smith reached 400 first.';
  else state.feedback = state.winner === 'you' ? 'Time! You out-forged Rival Smith!' : 'Time! Rival Smith takes this duel.';
  state.feedbackKind = state.winner === 'you' ? 'good' : 'bad';
}

const handlers = {
  onLetter(letter) {
    if (state.phase !== 'playing' || ui.helpOpen) return;
    if (addLetterToTray(state, letter)) draw();
    else flashShake();
  },
  onTile(tileId) {
    if (state.phase !== 'playing' || ui.helpOpen) return;
    if (toggleTile(state, tileId)) draw();
  },
  onBackspace() {
    if (state.phase !== 'playing' || ui.helpOpen) return;
    state.tray.pop();
    draw();
  },
  onClear() {
    if (state.phase !== 'playing' || ui.helpOpen) return;
    state.tray = [];
    draw();
  },
  onShuffle() {
    if (state.phase !== 'playing' || ui.helpOpen) return;
    state.rack = shuffleTiles(state.rack, state.rng);
    draw();
  },
  onForge() {
    if (state.phase === 'menu') { startDuel(); return; }
    if (state.phase !== 'playing' || ui.helpOpen) return;
    const result = forgeTray(state);
    if (!result.ok && result.shake) flashShake();
    if (result.ok) { schedulePopupHide(); scheduleCrackClear(); }
    announceEnd();
    draw();
  },
  onHelp() { ui.helpOpen = true; draw(); },
  onCloseHelp() { ui.helpOpen = false; draw(); },
  onStart() { startDuel(); },
};

bindInput(handlers);
draw();

// The duel clock only runs in real play — shot scenes stay frozen and exact.
if (!shotBuild) {
  let last = performance.now();
  setInterval(() => {
    const now = performance.now();
    const dt = (now - last) / 1000;
    last = now;
    if (state.phase !== 'playing' || ui.helpOpen) return;
    state.timeLeft = Math.max(0, state.timeLeft - dt);
    rivalCountdown -= dt;
    if (rivalCountdown <= 0) {
      rivalTurn(state);
      rivalCountdown = nextRivalDelay(state.rng);
    }
    checkWin(state);
    announceEnd();
    draw();
  }, 100);
}

export { ROUND_SECONDS };

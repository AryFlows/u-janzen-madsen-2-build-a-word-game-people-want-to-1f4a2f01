// render.js — draws the whole duel from state: rack tiles with heat colors,
// the word tray, race bars, timer, streak badge, feedback, feed, and panels.

import { LETTER_VALUES, HEAT_NAMES } from './letters.js';
import { TARGET_SCORE, ROUND_SECONDS, streakMultiplier, trayTiles, trayWord, scoreWord, accuracyPercent } from './game-state.js';
import { isWord } from './wordlist.js';

const $ = (id) => document.getElementById(id);

function pips(heat) {
  return '●'.repeat(heat) + '○'.repeat(3 - heat);
}

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function tileHtml(tile, used, flashIds) {
  const classes = ['tile', `h${tile.heat}`];
  if (used) classes.push('used');
  if (tile.cracked || flashIds.includes(tile.id)) classes.push('cracked');
  return `<button type="button" class="${classes.join(' ')}" data-tile="${tile.id}" title="${tile.letter} — ${HEAT_NAMES[tile.heat]} (×${tile.heat + 1})">
    <span class="tl">${tile.letter}</span>
    <span class="tv">${LETTER_VALUES[tile.letter]} pts ×${tile.heat + 1}</span>
    <span class="pips">${pips(tile.heat)}</span>
  </button>`;
}

export function render(state, ui) {
  // Timer + streak + race bars
  $('timer').textContent = formatTime(state.timeLeft);
  $('timerfill').style.width = `${Math.max(0, (state.timeLeft / ROUND_SECONDS) * 100)}%`;
  const mult = streakMultiplier(state.streak);
  const badge = $('streakbadge');
  badge.textContent = `STREAK ×${mult.toFixed(1)}`;
  badge.classList.toggle('hot', state.streak >= 3);
  $('youscore').textContent = state.score;
  $('rivalscore').textContent = state.rivalScore;
  $('youbar').style.width = `${Math.min(100, (state.score / TARGET_SCORE) * 100)}%`;
  $('rivalbar').style.width = `${Math.min(100, (state.rivalScore / TARGET_SCORE) * 100)}%`;

  // Tray: selected tiles big, empty slots dashed
  const chosen = trayTiles(state);
  const tray = $('tray');
  tray.classList.toggle('shake', Boolean(ui.shake));
  let trayHtml = chosen.map((t) => `<div class="traytile tile h${t.heat}" style="width:62px;height:62px"><span class="tl">${t.letter}</span><span class="tv">${LETTER_VALUES[t.letter]}×${t.heat + 1}</span></div>`).join('');
  for (let i = chosen.length; i < 8; i++) trayHtml += `<div class="trayslot">${i === chosen.length ? '·' : ''}</div>`;
  tray.innerHTML = trayHtml;

  const word = trayWord(state);
  if (word.length >= 3 && isWord(word)) {
    const preview = scoreWord(chosen, state.streak);
    $('trayvalue').textContent = `${word} would forge for ${preview.total} pts (letters ${preview.letterSum}${preview.bonus ? ` + len ${preview.bonus}` : ''}${preview.mult > 1 ? ` × streak ${preview.mult.toFixed(1)}` : ''})`;
  } else if (word.length >= 3) {
    const partial = scoreWord(chosen, state.streak);
    $('trayvalue').textContent = `${word} — letters worth ${partial.letterSum} so far, keep building toward a word`;
  } else if (word.length > 0) {
    $('trayvalue').textContent = `${word} — ${3 - word.length} more letter${3 - word.length === 1 ? '' : 's'} to forge`;
  } else {
    $('trayvalue').textContent = '';
  }

  // Rack
  const usedIds = new Set(state.tray);
  $('rack').innerHTML = state.rack.map((t) => tileHtml(t, usedIds.has(t.id), state.crackFlashIds)).join('');

  // Feedback, breakdown, popup
  const fb = $('feedback');
  fb.textContent = state.feedback;
  fb.className = state.feedbackKind;
  $('breakdown').textContent = state.breakdown;
  const popup = $('popup');
  popup.textContent = state.popup;
  popup.className = state.popup ? `show${state.popupNeg ? ' neg' : ''}` : '';

  // Rival mini rack + feed
  $('rivalrack').innerHTML = state.rivalRack.map((t) => `<div class="minitile h${t.heat}"><span class="tl">${t.letter}</span><span class="pips">${pips(t.heat)}</span></div>`).join('');
  $('feed').innerHTML = state.feed.length
    ? state.feed.map((f) => `<div class="feeditem ${f.who}">${f.text}</div>`).join('')
    : '<div class="feeditem">The duel is about to begin…</div>';

  // Panels
  $('helppanel').classList.toggle('hidden', !ui.helpOpen);
  $('startbtn').style.display = state.phase === 'menu' ? '' : 'none';
  $('closehelpbtn').style.display = state.phase === 'menu' ? 'none' : '';
  const endPanel = $('endpanel');
  if (state.phase === 'ended') {
    endPanel.classList.remove('hidden');
    const banner = $('endbanner');
    banner.textContent = state.winner === 'you' ? '🏆 YOU WIN!' : 'RIVAL SMITH WINS';
    banner.classList.toggle('lose', state.winner !== 'you');
    $('endscore').textContent = `${state.score}–${state.rivalScore}`;
    const s = state.stats;
    $('endstats').innerHTML = [
      ['WORDS FORGED', s.wordsForged],
      ['BEST WORD', s.bestWord ? `${s.bestWord} (${s.bestWordScore})` : '—'],
      ['LETTERS CRACKED', s.lettersCracked],
      ['LONGEST STREAK', s.longestStreak],
      ['ACCURACY', `${accuracyPercent(state)}%`],
      ['RIVAL BEST', state.rivalStats.bestWord ? `${state.rivalStats.bestWord} (${state.rivalStats.bestWordScore})` : '—'],
    ].map(([label, value]) => `<div class="statcell"><div class="statlabel">${label}</div><div class="statvalue">${value}</div></div>`).join('');
  } else {
    endPanel.classList.add('hidden');
  }
}

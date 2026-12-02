// input.js — keyboard and mouse: type letters or click tiles to build a word,
// Enter forges, Backspace undoes a letter, Escape clears the tray.

export function addLetterToTray(state, letter) {
  const used = new Set(state.tray);
  const candidates = state.rack.filter((t) => t.letter === letter && !used.has(t.id) && !t.cracked);
  if (candidates.length === 0) return false;
  // Prefer the coolest copy so typing does not accidentally burn a white-hot tile.
  candidates.sort((a, b) => a.heat - b.heat);
  state.tray.push(candidates[0].id);
  return true;
}

export function toggleTile(state, tileId) {
  const idx = state.tray.indexOf(tileId);
  if (idx >= 0) {
    state.tray.splice(idx, 1);
    return true;
  }
  const tile = state.rack.find((t) => t.id === tileId);
  if (!tile || tile.cracked || state.tray.length >= 8) return false;
  state.tray.push(tileId);
  return true;
}

export function bindInput(handlers) {
  document.addEventListener('keydown', (event) => {
    const key = event.key;
    if (key === 'Enter') {
      event.preventDefault();
      handlers.onForge();
    } else if (key === 'Backspace') {
      event.preventDefault();
      handlers.onBackspace();
    } else if (key === 'Escape') {
      handlers.onClear();
    } else if (key === ' ') {
      event.preventDefault();
      handlers.onShuffle();
    } else if (/^[a-zA-Z]$/.test(key)) {
      handlers.onLetter(key.toUpperCase());
    }
  });

  document.getElementById('rack').addEventListener('click', (event) => {
    const btn = event.target.closest('[data-tile]');
    if (btn) handlers.onTile(Number(btn.dataset.tile));
  });
  document.getElementById('tray').addEventListener('click', () => handlers.onBackspace());
  document.getElementById('forgebtn').addEventListener('click', () => handlers.onForge());
  document.getElementById('clearbtn').addEventListener('click', () => handlers.onClear());
  document.getElementById('shufflebtn').addEventListener('click', () => handlers.onShuffle());
  document.getElementById('helpbtn').addEventListener('click', () => handlers.onHelp());
  document.getElementById('closehelpbtn').addEventListener('click', () => handlers.onCloseHelp());
  document.getElementById('startbtn').addEventListener('click', () => handlers.onStart());
  document.getElementById('againbtn').addEventListener('click', () => handlers.onStart());
}

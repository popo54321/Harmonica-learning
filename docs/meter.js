// The big display while the app listens. Decides which hole is meant and draws the bend as a moving line.
import { label } from './notes.js';

// Follows one hole while its note slides down, so the display doesn't jump about during a bend.
// p is the exact height of the sound: 73.5 is half-way between two neighbouring notes.
export function follow() {
  let now = null, next = '', seen = 0;
  const range = (all, h) => { const m = all.filter(x => x.hole === h.hole && x.dir === h.dir && !!x.slide === !!h.slide).map(x => x.midi); return [Math.min(...m) - .6, Math.max(...m) + .6]; };
  return {
    reset() { now = null; next = ''; seen = 0; },
    // want: the note asked for, used only to choose between two holes that make the same note
    at(p, all, want) {
      if (now) { const [lo, hi] = range(all, now); if (p > lo && p < hi) { next = ''; if (!want || now.midi !== want.midi || now.hole === want.hole) return now; } }
      const same = all.filter(x => x.midi === Math.round(p)), full = same.filter(x => !x.bend);
      const pick = (want && same.find(x => x.hole === want.hole && x.dir === want.dir)) || full[0] || same[0];
      if (!pick) return now;
      const top = all.find(x => x.hole === pick.hole && x.dir === pick.dir && !!x.slide === !!pick.slide && !x.bend), k = label(top);
      seen = k === next ? seen + 1 : 1; next = k;
      if (seen >= 2 || !now) { now = top; next = ''; }
      return now;
    },
  };
}

// How close counts as in tune, as part of a step. One step is the distance to the very next note.
export const CLOSE = .2;
// How far off a note is, in words. off is in steps: below 0 is too low.
export function offBy(off, bend) {
  const n = Math.max(5, Math.round(Math.abs(off) * 20) * 5);
  if (Math.abs(off) <= CLOSE) return Math.abs(off) < .075 ? 'In tune' : `In tune, a touch ${off < 0 ? 'low' : 'high'}`;
  const how = bend ? (off < 0 ? 'Too far' : 'Not far enough') : off < 0 ? 'Too low' : 'Too high';
  return how + (n > 100 ? ', by more than a step' : `, by ${n}% of a step`);
}

// The notes one hole and one breath can make, highest first.
export const steps = (h, all) => all.filter(x => x.hole === h.hole && x.dir === h.dir && !!x.slide === !!h.slide).sort((a, b) => b.midi - a.midi);

// Which of those notes is reached now , or the next one down.
export function reached(p, list) {
  const on = list.find(x => Math.abs(p - x.midi) <= CLOSE);
  return { on, next: list.find(x => x.midi < p - CLOSE), above: p > list[0].midi + CLOSE };
}

const INK = { back: '#071a20', lane: '#1b3a43', text: '#ffffff', good: '#7ef0b2', line: '#ffd48a', soft: '#b9ced2' };
// trail: heights of the last few seconds, newest last
export function paint(cv, trail, list, aim, names) {
  const d = Math.min(3, devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
  if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
  const g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); if (!list.length) return;
  const n = list.length, hi = list[0].midi + .7, lo = list[n - 1].midi - .7, y = m => (hi - Math.max(lo, Math.min(hi, m))) / (hi - lo) * h;
  const p = trail.at(-1), size = Math.min(28, h / n * .66), left = size * 5.4;
  g.textBaseline = 'middle'; g.lineJoin = g.lineCap = 'round';
  list.forEach((x, i) => {
    const here = p != null && Math.abs(p - x.midi) <= CLOSE, target = aim && aim.midi === x.midi, t = y(x.midi + CLOSE), b = y(x.midi - CLOSE);
    g.fillStyle = here ? INK.good : INK.lane; g.beginPath(); g.roundRect(0, t, w, b - t, 8); g.fill();
    if (target) { g.strokeStyle = INK.line; g.lineWidth = 4; g.beginPath(); g.roundRect(2, t + 2, w - 4, b - t - 4, 7); g.stroke(); }
    g.fillStyle = here ? INK.back : INK.text; g.font = `800 ${size}px Signs, Rokkitt, serif`; g.fillText(label(x).replace(' with the slide in', ''), 12, (t + b) / 2);
    g.font = `600 ${size * .72}px Signs, Figtree, sans-serif`; g.fillText(names[i], 12 + size * 3.3, (t + b) / 2 + 1);
  });
  if (p == null) return;
  const dot = 13, x0 = left + 8, x1 = w - dot - 6, dx = (x1 - x0) / 80;
  for (const [c, lw] of [[INK.back, 11], [INK.line, 6]]) {
    g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); trail.forEach((m, i) => { const x = x1 - (trail.length - 1 - i) * dx; i ? g.lineTo(x, y(m)) : g.moveTo(x, y(m)); }); g.stroke();
  }
  g.beginPath(); g.arc(x1, y(p), dot, 0, 7); g.fillStyle = INK.line; g.fill(); g.lineWidth = 4; g.strokeStyle = INK.back; g.stroke();
}

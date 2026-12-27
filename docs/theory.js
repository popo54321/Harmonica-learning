// Music theory for the Music section: names, chords, finding a key from sound, and the ear exercises. Pure, so tests can check it.
import { SCALES, real as realSteps } from './scales.js';
import { fft } from './listen.js';
import { KEYS, pcOf, keyAt } from './keys.js';
export { KEYS, pcOf, keyAt };
const FL = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'], SH = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
const mod = n => ((n % 12) + 12) % 12;
// the home note of the bright key that uses the same notes
export const partner = (pc, minor) => minor ? mod(pc + 3) : mod(pc + 9);
export const spell = (n, pc, minor) => (['G', 'D', 'A', 'E', 'B', 'F♯'].includes(keyAt(minor ? partner(pc, true) : pc)) ? SH : FL)[mod(n)];
export const keyName = (pc, minor) => minor ? spell(pc, pc, true) + ' minor' : keyAt(mod(pc)) + ' major';

// Chords by number. root is the distance from home in steps.
export const NUM = { 1: [0, ''], 2: [2, 'm'], 3: [4, 'm'], 4: [5, ''], 5: [7, ''], 6: [9, 'm'] };
const SADNUM = { 1: [0, 'm'], 3: [3, ''], 4: [5, 'm'], 5: [7, 'm'], 6: [8, ''], 7: [10, ''] };
export const numbers = minor => Object.keys(minor ? SADNUM : NUM);
export function chord(n, pc, minor = false) {
  const [d, q] = (minor ? SADNUM : NUM)[n], r = mod(pc + d), tones = [0, q ? 3 : 4, 7].map(x => mod(r + x));
  return { n: +n, root: r, minor: !!q, name: spell(r, pc, minor) + q, tones, notes: tones.map(t => spell(t, pc, minor)) };
}
export const LOOPS = [
  ['1 5 6 4', 'Pop, everywhere', 'A great many pop songs, bright but a little wistful.'], ['1 4 5 1', 'Folk and country', 'The oldest pattern. Many folk songs use only these three chords.'],
  ['6 4 1 5', 'Sad pop', 'The same four chords as the first one, starting from the sad chord.'], ['1 6 4 5', 'Slow old love songs', 'Common in songs from the 1950s and slow ballads.'], ['1 1 1 1 4 4 1 1 5 4 1 5', 'Blues, 12 bars', 'The pattern of nearly every blues.'],
];

// ---- finding the key from sound
// One look at the sound: how strong each of the 12 notes is, and the lowest clear note.
export function chroma(x, rate) {
  let sum = 0; for (const v of x) sum += v * v; if (Math.sqrt(sum / x.length) < .002) return null;
  const n = x.length, re = new Float64Array(n), im = new Float64Array(n), step = rate / n;
  for (let i = 0; i < n; i++) re[i] = x[i] * (.5 - .5 * Math.cos(2 * Math.PI * i / n));
  fft(re, im);
  const c = new Float64Array(12), lo = Math.floor(60 / step), hi = Math.ceil(1800 / step), mag = new Float64Array(hi + 2); let max = 0;
  for (let i = lo - 1; i <= hi + 1; i++) { mag[i] = Math.hypot(re[i], im[i]); if (mag[i] > max) max = mag[i]; }
  let bass = null;
  for (let i = lo; i <= hi; i++) if (mag[i] > mag[i - 1] && mag[i] >= mag[i + 1] && mag[i] > .02 * max) {
    const a = Math.log(mag[i - 1] + 1e-9), b = Math.log(mag[i] + 1e-9), d = Math.log(mag[i + 1] + 1e-9), f = (i + .5 * (a - d) / (a - 2 * b + d)) * step, m = 69 + 12 * Math.log2(f / 440), r = Math.round(m);
    if (Math.abs(m - r) > .4) continue;
    // high sounds are mostly overtones, so they count for less
    c[mod(r)] += Math.sqrt(mag[i] / max) * (f < 1000 ? 1 : .5); if (bass == null && mag[i] > .12 * max && f < 260) bass = mod(r);
  }
  const top = Math.max(...c); return top ? { c: c.map(v => v / top), bass } : null;
}
export function chordOf({ c, bass }) {
  let best = null;
  for (let r = 0; r < 12; r++) for (const m of [0, 1]) {
    const t = [r, mod(r + (m ? 3 : 4)), mod(r + 7)], inside = c[t[0]] * 1.1 + c[t[1]] + c[t[2]], s = inside - .45 * (c.reduce((a, b) => a + b, 0) - c[t[0]] - c[t[1]] - c[t[2]]) + (bass === r ? .7 : t.includes(bass) ? .15 : 0);
    if (!best || s > best.s) best = { root: r, minor: !!m, s };
  }
  return best;
}
const MAJ = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88], MIN = [6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
const corr = (a, b, k) => { const ma = a.reduce((x, y) => x + y) / 12, mb = b.reduce((x, y) => x + y) / 12; let n = 0, p = 0, q = 0; for (let i = 0; i < 12; i++) { const x = a[mod(i + k)] - ma, y = b[i] - mb; n += x * y; p += x * x; q += y * y; } return n / Math.sqrt(p * q || 1); };
// Listens for a while and keeps a running opinion.
export function keyFinder() {
  const sum = new Float64Array(12), chords = {}; let looks = 0, now = null, last = '', same = 0;
  return {
    feed(ch) {
      if (!ch) return; looks++;
      for (let i = 0; i < 12; i++) sum[i] = sum[i] * .9985 + ch.c[i] + (ch.bass === i ? .8 : 0);
      const c = chordOf(ch), k = c.root + (c.minor ? 'm' : ''); same = k === last ? same + 1 : 1; last = k; if (same >= 3) now = { ...c, k }; chords[k] = (chords[k] || 0) + 1;
    },
    get looks() { return looks; },
    get chord() { return now; },
    // the best keys, most likely first. sure: 0 to 1
    guess() {
      if (looks < 12) return null; const total = Object.values(chords).reduce((a, b) => a + b, 0), all = [];
      for (let k = 0; k < 12; k++) for (const m of [false, true]) {
        const own = numbers(m).map(n => chord(n, k, m)), share = r => (chords[r.root + (r.minor ? 'm' : '')] || 0) / total;
        const five = m ? (chords[mod(k + 7)] || 0) / total : 0; // sad songs often use a bright 5 chord
        all.push({ pc: k, minor: m, s: corr(sum, m ? MIN : MAJ, k) + .5 * (own.reduce((a, r) => a + share(r), 0) + five) + .25 * share(own[0]) });
      }
      all.sort((a, b) => b.s - a.s); const notes = x => x.minor ? partner(x.pc, true) : x.pc, other = all.find(x => notes(x) !== notes(all[0]));
      return { ...all[0], next: other, sure: Math.max(0, Math.min(1, (all[0].s - other.s) / .3)) * Math.min(1, looks / 60) };
    },
    top(n = 4) { return Object.entries(chords).filter(([, v]) => v > .06 * looks).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k]) => ({ root: parseInt(k), minor: k.endsWith('m') })); },
  };
}
// Which harmonica fits a key, and which note to start from.
export function harps(pc, minor) {
  return minor
    ? [[keyAt(pc + 3), '6↓', 'Plain and sad. The easiest one.'], [keyAt(pc + 10), '4↓', 'Darker, with a folk or blues feel.']]
    : [[keyAt(pc), '4↑', 'For the tune itself.'], [keyAt(pc + 5), '2↓', 'For blues, rock and riffs.']];
}

// ---- ear exercises. play: [what, seconds from the start, how long]. what is a list of notes, 'b' marks the bass.
const pick = (a, rnd) => a[Math.floor(rnd() * a.length)], mix = (a, rnd) => a.map(x => [rnd(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const near = (pc, lo) => lo + mod(pc - lo);
export const voice = ch => ch.tones.map(t => near(t, 55)).sort((a, b) => a - b);
export function band(nums, pc, minor = false, bar = 1.5, at = 0, quietChords = false) {
  const out = [];
  nums.forEach((n, i) => { const c = chord(n, pc, minor), t = at + i * bar, r = near(c.root, 41); for (const b of [0, 2]) out.push({ m: [r], t: t + b * bar / 4, d: bar / 2.2, bass: true }); if (!quietChords) for (const b of [0, 1, 2, 3]) out.push({ m: voice(c), t: t + b * bar / 4, d: bar / 5, soft: b % 2 === 0 }); });
  return out;
}
const note = (m, t, d = .7) => ({ m: [].concat(m), t, d });
const HOLE = ['', '4↑', '4↓', '5↑', '5↓', '6↑', '6↓', '7↓'], DEG = [0, 0, 2, 4, 5, 7, 9, 11];
export const DRILLS = {
  home: { n: 'Hear which note is home', say: ['Three notes, one of them clearly home', 'Notes that nearly fit', 'Songs that stop in the middle'], how: 'A short piece plays. Tap a note to hear it. Which one feels like the end of the song?',
    make(l, rnd) { const pc = Math.floor(rnd() * 12), p = pick(l === 1 ? ['1 4 5 1', '1 5 4 1'] : l === 2 ? ['1 4 5 1', '1 6 4 5', '4 5 1 1'] : ['4 5 1 4', '4 1 5 4', '2 5 1 4'], rnd), d = l === 1 ? [0, 2, 11] : l === 2 ? [0, 7, 2] : [0, 5, 7, 9]; const o = mix(d, rnd); return { play: band(p.split(' '), pc), options: o.map((x, i) => ['Note ' + 'ABCD'[i], near(pc + x, 60)]), answer: o.indexOf(0), why: `Home was ${keyAt(pc)}. The chords were ${p.split(' ').map(n => chord(n, pc).name).join(', ')}.` }; } },
  mood: { n: 'Bright or sad?', say: ['One chord at a time', 'Shorter, and lower or higher', 'A whole line of a song'], how: 'Major sounds bright and settled. Minor sounds darker or sadder. Which one is this?',
    make(l, rnd) { const pc = Math.floor(rnd() * 12), m = rnd() < .5, c = chord(1, pc, m), up = l === 2 ? pick([-12, 0, 12], rnd) : 0; return { play: l === 3 ? band(pick(m ? ['1 4 1 5', '1 4 5 1'] : ['1 4 1 5', '1 6 4 5'], rnd).split(' '), pc, m) : [note(voice(c).map(x => x + up), 0, l === 1 ? 1.8 : .7)], options: [['Bright (major)'], ['Sad (minor)']], answer: +m, why: `It was ${keyName(pc, m)}.` }; } },
  steps: { n: 'Name the note by its number', say: ['Notes 1, 3 and 5', 'Notes 1, 2, 3, 5 and 6', 'All seven notes'], how: 'First you hear home. Then one more note. Which number is it? This is how people play by ear: the number tells you the hole.',
    make(l, rnd) { const pc = Math.floor(rnd() * 12), set = [[1, 3, 5], [1, 2, 3, 5, 6], [1, 2, 3, 4, 5, 6, 7]][l - 1], a = pick(set, rnd), h = near(pc, 57); return { play: [note([h, h + 4, h + 7], 0, .9), note(h, 1, .5), note(h + DEG[a], 1.9, 1.2)], options: set.map(x => [`${x}`, null, HOLE[x]]), answer: set.indexOf(a), why: `It was ${a}. On any diatonic, that is ${HOLE[a]}.` }; } },
  bass: { n: 'Follow the bass', say: ['Did it stay, or go to 4 or 5?', 'With chord 6 too', 'Name a loop of four chords'], how: 'The lowest sound usually plays the name of the chord. Two bars of home first, then listen to where the bass goes.',
    make(l, rnd) { const pc = Math.floor(rnd() * 12); if (l === 3) { const o = LOOPS.slice(0, 4).map(x => x[0]), a = pick(o, rnd); return { play: band(a.split(' '), pc, false, 1.7), options: o.map(x => [x.replaceAll(' ', ', ')]), answer: o.indexOf(a), why: `It was ${a.replaceAll(' ', ', ')}: ${a.split(' ').map(n => chord(n, pc).name).join(', ')}.` }; } const set = l === 1 ? [1, 4, 5] : [1, 4, 5, 6], a = pick(set, rnd); return { play: band([1, 1, a, a], pc, false, 1.3), options: set.map(x => [x === 1 ? 'Stayed on 1' : 'Went to ' + x]), answer: set.indexOf(a), why: `It went from ${chord(1, pc).name} to ${chord(a, pc).name}, which is chord ${a}.` }; } },
  names: { n: 'Name the chords in a key', say: ['Chords 1, 4 and 5 in easy keys', 'With chord 6, in more keys', 'Chords 1 to 6, in every key'], how: 'Someone says “it’s in G, go to the 4”. You need the name at once. No sound here, only thinking.',
    make(l, rnd) { const k = pick(l === 1 ? ['C', 'G', 'D', 'A'] : l === 2 ? ['C', 'G', 'D', 'A', 'F', 'E', 'B♭'] : KEYS, rnd), pc = pcOf(k), n = pick(l === 1 ? [4, 5] : l === 2 ? [4, 5, 6] : [2, 3, 4, 5, 6], rnd), c = chord(n, pc), wrong = mix([1, 2, 3, 4, 5, 6].filter(x => x !== n).map(x => chord(x, pc).name), rnd).slice(0, 3), o = mix([c.name, ...wrong], rnd); return { ask: `The song is in ${k} major. What is chord ${n}?`, options: o.map(x => [x]), answer: o.indexOf(c.name), why: `Count up from ${k}: chord ${n} is ${c.name}, made of ${c.notes.join(', ')}.` }; } },
  harp: { n: 'Choose the harmonica', say: ['Bright songs', 'Blues and rock too', 'Sad songs too'], how: 'You know the song’s key. Which diatonic do you pick up?',
    make(l, rnd) { const kind = pick(['bright', 'blues', 'sad'].slice(0, l), rnd), pc = Math.floor(rnd() * 12), a = kind === 'bright' ? keyAt(pc) : kind === 'blues' ? keyAt(pc + 5) : keyAt(pc + 3), o = mix([a, ...mix(KEYS.filter(k => k !== a), rnd).slice(0, 3)], rnd), song = kind === 'sad' ? spell(pc, pc, true) + ' minor' : keyAt(pc); return { ask: kind === 'bright' ? `A bright song in ${song}. You want to play the tune, starting from 4↑.` : kind === 'blues' ? `A blues in ${song}. You want 2↓ as your home note.` : `A sad song in ${song}. You want 6↓ as your home note.`, options: o.map(x => [x]), answer: o.indexOf(a), why: kind === 'bright' ? 'For the tune, use the harmonica with the same name as the song.' : kind === 'blues' ? `Count 4 up from the song’s key: ${song} up to ${a}. On a ${a} harmonica, 2↓ is ${song}.` : `Go up three small steps from ${song} to its bright partner, ${a}. On a ${a} harmonica, 6↓ is the home note.` }; } },
  jam: { n: 'Find home on your harmonica', mic: true, say: ['Bright songs, hear them as often as you like', 'Bright and sad songs', 'Only one listen, then play'], how: 'The band plays, then stops. Find the home note on your harmonica and hold it. This is the first thing to do in a real jam.',
    make(l, rnd, can = [0, 2, 4, 5, 7, 9, 11]) { const pc = pick(can, rnd), m = l > 1 && rnd() < .5, p = pick(m ? ['1 4 1 5', '1 6 7 1', '1 4 5 1'] : ['1 4 5 1', '1 5 6 4', '1 6 4 5'], rnd); return { play: band(p.split(' '), pc, m, l === 3 ? 1.2 : 1.5), home: pc, options: [], why: `It was in ${keyName(pc, m)}. Pick up ${harps(pc, m).map(h => `a ${h[0]} harmonica and start from ${h[1]}`).join(', or ')}.` }; } },
  scale: { n: 'Which scale is it?', say: ['Major, minor, five-note and blues', 'With Irish, Spanish and Middle Eastern ones', 'Close ones, and rarer ones'], how: 'You hear a scale go up and come back down, over its home note. Which one is it?',
    make(l, rnd) { const L = [['major', 'minor', 'pentamaj', 'blues'], ['major', 'mixo', 'dorian', 'phrygian', 'hijaz', 'insc'], ['harmonic', 'lydian', 'double', 'hungmin', 'ukrdorian', 'whole', 'hirajoshi', 'ryukyu', 'bayati', 'hijaz']][l - 1], id = pick(L, rnd), o = mix([id, ...mix(L.filter(x => x !== id), rnd).slice(0, 3)], rnd), h = 57 + Math.floor(rnd() * 10), s = [...realSteps(id), 12], q = [...s, ...s.slice(0, -1).reverse()]; return { play: [{ m: [h - 12], t: 0, d: q.length * .36 + .5, soft: true }, ...q.map((x, i) => note(h + x, .2 + i * .36, .34))], options: o.map(x => [SCALES[x][0]]), answer: o.indexOf(id), why: `It was ${SCALES[id][0]}. ${SCALES[id][2]}` }; } },
};
export const ROUND = k => k === 'jam' ? 5 : 10, PASS = k => k === 'jam' ? 4 : 8;

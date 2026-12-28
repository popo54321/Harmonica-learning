// What each key sounds like and suits. Pure: used by the key finder.
import { places, label } from './notes.js';
export const KEYS = ['G', 'A♭', 'A', 'B♭', 'B', 'C', 'D♭', 'D', 'E♭', 'E', 'F', 'F♯'];
const FL = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'], SH = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
export const pcOf = k => { const i = FL.indexOf(k); return i < 0 ? SH.indexOf(k) : i; };
export const keyAt = pc => KEYS.find(k => pcOf(k) === (pc + 12) % 12);

// Diatonic: sound, mood, how it plays, best music (ids from MUSIC), other uses. soft: 5 is gentlest in a quiet room. bend: 5 is easiest to control.
export const DKEY = {
  G: { tone: 'Low and warm', mood: 'Calm, close, a little sleepy', feel: 'Needs slow, gentle breath. The low draw notes answer late at first.', fits: ['irish', 'thai', 'chinese', 'japanese', 'korean'], use: 'Quiet evenings, slow songs, Irish tunes in G, many guitar songs.', soft: 5, bend: 3, own: 'One of the first four to own' },
  'A♭': { tone: 'Low and mellow', mood: 'Soft and dark', feel: 'Much like G.', fits: ['blues'], use: 'Playing with horns, and with guitars tuned a small step low.', soft: 5, bend: 3, own: 'Only when a song needs it' },
  A: { tone: 'Low to middle, full', mood: 'Earthy and strong', feel: 'Bends feel deep and are easy to steer.', fits: ['blues', 'american', 'celtic'], use: 'Blues and rock in E with a guitar.', soft: 4, bend: 5, own: 'One of the first four to own' },
  'B♭': { tone: 'Middle, round', mood: 'Smooth and mellow', feel: 'Easy breath, easy bends.', fits: ['blues', 'pop'], use: 'Playing with saxophone and trumpet, soul and jazz songs.', soft: 4, bend: 5, own: 'After C, A, D, G and F' },
  B: { tone: 'Middle', mood: 'Close to C, slightly darker', feel: 'Much like C.', fits: [], use: 'Songs that are already in B, or blues in F♯.', soft: 3, bend: 4, own: 'Only when a song needs it' },
  C: { tone: 'Middle, clear', mood: 'Open and plain, neither dark nor sharp', feel: 'The easiest breath to learn on.', fits: ['thai', 'english', 'american', 'pop', 'classical'], use: 'Lessons, singing along, playing with a piano.', soft: 3, bend: 4, own: 'The first one to own' },
  'D♭': { tone: 'Middle to high', mood: 'A slightly brighter C', feel: 'Much like C, with smaller bends.', fits: [], use: 'Songs that are already in D♭.', soft: 3, bend: 3, own: 'Only when a song needs it' },
  D: { tone: 'Bright', mood: 'Lively and cheerful', feel: 'Quick to answer, so good for fast tunes.', fits: ['irish', 'celtic', 'american', 'blues'], use: 'Irish sessions, fiddle tunes, blues in A.', soft: 2, bend: 3, own: 'One of the first four to own' },
  'E♭': { tone: 'High and sweet', mood: 'Light and shining', feel: 'Quick, with small bends.', fits: ['blues', 'pop'], use: 'Playing with horns, soul songs.', soft: 2, bend: 2, own: 'After the first six' },
  E: { tone: 'High and cutting', mood: 'Excited and bold', feel: 'Quick. The top holes need very little breath.', fits: ['blues', 'american'], use: 'Loud bands, fast country and rock.', soft: 1, bend: 2, own: 'After the first six' },
  F: { tone: 'Very high and crisp', mood: 'Bright, playful, sometimes sharp', feel: 'Tiny bends that are hard to steer.', fits: ['blues'], use: 'Blues in C, and songs in F.', soft: 1, bend: 1, own: 'Fifth, after C, A, D and G' },
  'F♯': { tone: 'The highest', mood: 'Thin and piercing', feel: 'Very quick, with very small bends.', fits: [], use: 'Songs that are already in F♯.', soft: 1, bend: 1, own: 'Only when a song needs it' },
};
export const diatonic = k => { const pc = pcOf(k); return { ...DKEY[k], high: KEYS.indexOf(k), blues: keyAt(pc + 7), sad: keyAt(pc + 9), dark: keyAt(pc + 2) }; };

// Chromatic: the key you play in, on a C chromatic. fits and use by judgement, the slide count is worked out from the notes.
export const CKEY = {
  C: { mood: 'Open and plain', fits: ['thai', 'chinese', 'japanese', 'korean', 'classical'], use: 'First songs, children’s tunes, five-note tunes.' },
  G: { mood: 'Warm and friendly', fits: ['irish', 'celtic', 'american', 'english'], use: 'Folk songs and most guitar songs.' },
  D: { mood: 'Lively', fits: ['irish', 'celtic', 'american'], use: 'Irish and American fiddle tunes.' },
  A: { mood: 'Bright', fits: ['celtic', 'american'], use: 'Fiddle tunes and songs with guitar.' },
  E: { mood: 'Bright and tense', fits: ['pop'], use: 'Rock and pop songs written on guitar.' },
  B: { mood: 'Edgy', fits: [], use: 'Songs that are already in B.' },
  'F♯': { mood: 'Dark and smooth', fits: [], use: 'Songs that are already in F♯.' },
  'D♭': { mood: 'Soft and full', fits: ['pop'], use: 'Slow ballads. It is C with the slide held in.' },
  'A♭': { mood: 'Soft and warm', fits: ['pop', 'classical'], use: 'Slow ballads and jazz.' },
  'E♭': { mood: 'Round and gentle', fits: ['classical'], use: 'Jazz, and playing with horns.' },
  'B♭': { mood: 'Round and smooth', fits: ['pop', 'classical'], use: 'Jazz, and playing with horns.' },
  F: { mood: 'Calm and singing', fits: ['pop', 'english', 'classical'], use: 'Slow pop songs, hymns, singing along.' },
};
const SCALE = [0, 2, 4, 5, 7, 9, 11, 12], P = places('c').filter(x => x.hole < 11);
export function chromatic(k, harp = 'C') { // harp: the key of the chromatic itself
  const pc = (pcOf(k) - pcOf(harp) + 12) % 12, root = pc < 5 ? 72 + pc : 60 + pc; let near = 0;
  const holes = SCALE.map(s => { const a = P.filter(x => x.midi === root + s), x = [...a].sort((x, y) => !!x.slide - !!y.slide || (near ? Math.abs(x.hole - near) - Math.abs(y.hole - near) : y.hole - x.hole))[0]; near = x.hole; return x; });
  const n = holes.slice(0, 7).filter(x => x.slide).length;
  return { ...CKEY[k], holes: holes.map(x => label(x).replace(' with the slide in', '*')), slides: n, high: pc, ...(harp !== 'C' && k === 'D♭' ? { use: 'Slow ballads.' } : {}), feel: pc === 1 ? 'Hold the slide in for almost every note' : n === 0 ? 'No slide at all' : n < 3 ? `${n} slide note${n > 1 ? 's' : ''}: comfortable` : n === 3 ? '3 slide notes: needs practice' : `${n} slide notes: hard work`, sad: keyAt(pcOf(k) + 9) };
}

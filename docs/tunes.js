// One whole tune for each stage. All are old and out of copyright. Written as notes and beats; the holes are worked out here.
// A line is a list of note/beats(word). A word appears only under tunes that have friendly words.
import { places, label } from './notes.js';

export const TUNES = {
  mary: { n: 'Mary Had a Little Lamb', lines: ['E5/1(Ma) D5/1(ry) C5/1(had) D5/1(a) E5/1(lit) E5/1(tle) E5/2(lamb)', 'D5/1(lit) D5/1(tle) D5/2(lamb) E5/1(lit) G5/1(tle) G5/2(lamb)', 'E5/1(Ma) D5/1(ry) C5/1(had) D5/1(a) E5/1(lit) E5/1(tle) E5/1(lamb) E5/1(its)', 'D5/1(fleece) D5/1(was) E5/1(white) D5/1(as) C5/4(snow)'] },
  ode: { n: 'Ode to Joy', lines: ['E5/1 E5/1 F5/1 G5/1 G5/1 F5/1 E5/1 D5/1', 'C5/1 C5/1 D5/1 E5/1 E5/1.5 D5/0.5 D5/2', 'E5/1 E5/1 F5/1 G5/1 G5/1 F5/1 E5/1 D5/1', 'C5/1 C5/1 D5/1 E5/1 D5/1.5 C5/0.5 C5/2', 'D5/1 D5/1 E5/1 C5/1 D5/1 E5/0.5 F5/0.5 E5/1 C5/1', 'D5/1 E5/0.5 F5/0.5 E5/1 D5/1 C5/1 D5/1 G4/2', 'E5/1 E5/1 F5/1 G5/1 G5/1 F5/1 E5/1 D5/1', 'C5/1 C5/1 D5/1 E5/1 D5/1.5 C5/0.5 C5/2'] },
  susanna: { n: 'Oh! Susanna', lines: ['C5/0.5 D5/0.5 E5/1 G5/1 G5/1.5 A5/0.5 G5/1 E5/1 C5/1.5 D5/0.5 E5/1 E5/1 D5/1 C5/1 D5/3', 'C5/0.5 D5/0.5 E5/1 G5/1 G5/1.5 A5/0.5 G5/1 E5/1 C5/1.5 D5/0.5 E5/1 E5/1 D5/1 D5/1 C5/4', 'F5/2 F5/2 A5/1 A5/2 A5/1 G5/1 G5/1 E5/1 C5/1 D5/3', 'C5/0.5 D5/0.5 E5/1 G5/1 G5/1.5 A5/0.5 G5/1 E5/1 C5/1.5 D5/0.5 E5/1 E5/1 D5/1 D5/1 C5/3'] },
  amazing: { n: 'Amazing Grace', low: true, lines: ['D4/1(A) G4/2(maz) B4/0.5(ing) G4/0.5 B4/2(grace) A4/1(how) G4/2(sweet) E4/1(the) D4/2(sound)', 'D4/1(that) G4/2(saved) B4/0.5(a) G4/0.5 B4/2(wretch) A4/1(like) D5/5(me)', 'B4/1(I) D5/2(once) B4/0.5(was) G4/0.5 B4/2(lost) A4/1(but) G4/2(now) E4/1(am) D4/2(found)', 'D4/1(was) G4/2(blind) B4/0.5(but) G4/0.5 B4/2(now) A4/1(I) G4/5(see)'] },
  auld: { n: 'Auld Lang Syne', lines: ['G4/1 C5/1.5 C5/0.5 C5/1 E5/1 D5/1.5 C5/0.5 D5/1 E5/1', 'C5/1.5 C5/0.5 E5/1 G5/1 A5/3', 'A5/1 G5/1.5 E5/0.5 E5/1 C5/1 D5/1.5 C5/0.5 D5/1 E5/1', 'C5/1.5 A4/0.5 A4/1 G4/1 C5/3', 'A5/1 G5/1.5 E5/0.5 E5/1 C5/1 D5/1.5 C5/0.5 D5/1 A5/1', 'G5/1.5 E5/0.5 E5/1 G5/1 A5/3', 'C6/1 G5/1.5 E5/0.5 E5/1 C5/1 D5/1.5 C5/0.5 D5/1 E5/1', 'C5/1.5 A4/0.5 A4/1 G4/1 C5/3'] },
  londonderry: { n: 'Londonderry Air', lines: ['B4/0.5 C5/0.5 D5/0.5 E5/1.5 D5/0.5 E5/0.5 A5/0.5 G5/0.5 E5/0.5 D5/0.5 C5/0.5 A4/1.5', 'C5/0.5 E5/0.5 F5/0.5 G5/1.5 A5/0.5 G5/0.5 E5/0.5 C5/0.5 E5/0.5 D5/2.5', 'B4/0.5 C5/0.5 D5/0.5 E5/1.5 D5/0.5 E5/0.5 A5/0.5 G5/0.5 E5/0.5 D5/0.5 C5/0.5 A4/1.5', 'B4/0.5 C5/0.5 D5/0.5 E5/1.5 F5/0.5 E5/0.5 D5/0.5 C5/0.5 D5/0.5 C5/2.5', 'G5/0.5 A5/0.5 B5/0.5 C6/1.5 B5/0.5 B5/0.5 A5/0.5 G5/0.5 A5/0.5 G5/0.5 E5/0.5 C5/1.5', 'G5/0.5 A5/0.5 B5/0.5 C6/1.5 B5/0.5 B5/0.5 A5/0.5 G5/0.5 E5/0.5 D5/2.5', 'G5/0.5 G5/0.5 G5/0.5 E6/1.5 D6/0.5 D6/0.5 C6/0.5 A5/0.5 C6/0.5 G5/0.5 E5/0.5 C5/1.5', 'B4/0.5 C5/0.5 D5/0.5 E5/1.5 A5/0.5 G5/0.5 E5/0.5 D5/0.5 C5/0.5 A4/1 B4/1 C5/2'] },
};
// For each stage: the tune, what to know about it, and the ways to play it: [button, steps up or down, its own words]. hide: find it by ear first.
export const WHOLE = {
  d: [
    { id: 'mary', say: 'Your first whole tune. It uses holes 4 to 6.', ways: [['', 0]] },
    { id: 'ode', say: 'One dip down to 3↑, near the end of line 6.', ways: [['', 0]] },
    { id: 'susanna', say: 'Get the tune steady first. Then add a soft chord between the lines.', ways: [['', 0]] },
    { id: 'amazing', say: 'Start on 1↓. Home is 2↓. It has one bent note: 3↓ bent two steps.', ways: [['Low, with a bend', 0], ['High, no bends', 12, 'The same tune, higher. Start on 4↓. Home is 6↑.']] },
    { id: 'auld', say: 'You can probably hum this one. Start on 3↑, work it out by ear, then check yourself. The low 3↓ is bent two steps.', ways: [['', 0]], hide: true },
    { id: 'londonderry', say: 'Slow, for a steady, singing sound. 3↓ is bent two steps, three times.', ways: [['', 0]] },
  ],
  c: [
    { id: 'mary', say: 'Your first whole tune. It uses holes 1 to 3, with no slide.', ways: [['', -12]] },
    { id: 'ode', say: 'In D, so it needs the slide on some notes.', ways: [['', 2]] },
    { id: 'auld', say: 'The same tune from three places. You can probably hum it, so find it by ear first.', ways: [['In C', 0], ['In G', -5], ['In F', 5]], hide: true },
    { id: 'londonderry', say: 'In E♭, a common key for it, with the slide on many notes.', ways: [['', 3]] },
    { id: 'amazing', say: 'In A♭, a singer’s key you might not choose yourself.', ways: [['', 1]] },
  ],
};
const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
export const read = id => TUNES[id].lines.map(l => l.split(' ').map(t => { const [, n, o, b, w] = t.match(/^([A-G])(\d)\/([\d.]+)(?:\((.+)\))?$/); return { midi: STEP[n] + 12 * (+o + 1), beats: +b, word: w || '' }; }));
// → lines of { hole: '4↑', beats, word }. A slide note ends in *.
export function holes(mode, id, up = 0) {
  const P = places(mode).filter(p => mode === 'd' || p.hole < 12 || p.dir === '↑'); let was = null;
  return read(id).map(l => l.map(({ midi, beats, word }) => {
    const all = P.filter(p => p.midi === midi + up), cost = p => (p.bend ? 9 : 0) + (p.slide ? 6 : 0) + (was ? Math.abs(p.hole - was.hole) : 0) + (mode === 'd' && p.midi === 67 && (p.dir === '↓') !== !!TUNES[id].low ? 20 : 0);
    const p = all.sort((a, b) => cost(a) - cost(b))[0]; if (!p) throw Error(`${id}: no hole for ${midi + up}`); was = p;
    return { hole: label(p).replace(' with the slide in', '*'), beats, word };
  }));
}

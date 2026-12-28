// Scales of the world, and where they sit on each harmonica. Pure: used by the Scales pages, both key pickers and the ear practice.
import { places, label } from './notes.js';
import { KEYS, pcOf, keyAt } from './keys.js';

// id: [plain name, steps above home, what it sounds like, real pitches where they fall between the steps]
// Ids are what saved progress points at. Never rename or reuse one.
export const SCALES = {
  major: ['Major', [0, 2, 4, 5, 7, 9, 11], 'Bright and settled. The one most people learn first.'],
  minor: ['Minor', [0, 2, 3, 5, 7, 8, 10], 'Dark and calm.'],
  harmonic: ['Harmonic minor', [0, 2, 3, 5, 7, 8, 11], 'Minor with a high seventh note, so it pulls strongly home.'],
  melodic: ['Melodic minor', [0, 2, 3, 5, 7, 9, 11], 'Minor at the bottom, major at the top.'],
  pentamaj: ['Five-note major', [0, 2, 4, 7, 9], 'Open and friendly. Hard to play a wrong note.'],
  pentamin: ['Five-note minor', [0, 3, 5, 7, 10], 'Earthy and simple. Works for blues, rock and much folk music.'],
  mixo: ['Mixolydian', [0, 2, 4, 5, 7, 9, 10], 'Major with a relaxed, lower seventh note.'],
  dorian: ['Dorian', [0, 2, 3, 5, 7, 9, 10], 'Minor, but with some light in it.'],
  lydian: ['Lydian', [0, 2, 4, 6, 7, 9, 11], 'Major that seems to float, because the fourth note is raised.'],
  phrygian: ['Phrygian', [0, 1, 3, 5, 7, 8, 10], 'Dark and heavy. The second note leans down on home.'],
  locrian: ['Locrian', [0, 1, 3, 5, 6, 8, 10], 'Restless. It never feels finished.'],
  blues: ['Blues', [0, 3, 5, 6, 7, 10], 'Five-note minor with one extra rubbing note.'],
  bluesmaj: ['Major blues', [0, 2, 3, 4, 7, 9], 'Sweet, with one sad note passing through.'],
  hijaz: ['Phrygian dominant', [0, 1, 4, 5, 7, 8, 10], 'A wide jump after the second note. The sound many people think of as Middle Eastern.'],
  double: ['Double harmonic', [0, 1, 4, 5, 7, 8, 11], 'Two wide jumps. Dramatic and rich.'],
  hungmin: ['Hungarian minor', [0, 2, 3, 6, 7, 8, 11], 'Minor with two wide jumps. Fiery and sad at once.'],
  hungmaj: ['Hungarian major', [0, 3, 4, 6, 7, 9, 10], 'Bright, bumpy and surprising.'],
  ukrdorian: ['Ukrainian Dorian', [0, 2, 3, 6, 7, 9, 10], 'Minor with a raised fourth note that aches.'],
  romanian: ['Romanian major', [0, 1, 4, 6, 7, 9, 10], 'Bright but uneasy.'],
  istrian: ['Istrian', [0, 1, 3, 4, 6, 7], 'Six notes packed close together. It sounds sour until you know it.', [], 'near'],
  lydom: ['Lydian dominant', [0, 2, 4, 6, 7, 9, 10], 'Bright, floating and a little bluesy.'],
  rast: ['Rast', [0, 2, 4, 5, 7, 9, 11], 'Between major and minor. The third and seventh notes fall between two notes on a harmonica.', [0, 2, 3.5, 5, 7, 9, 10.5]],
  bayati: ['Bayati', [0, 2, 3, 5, 7, 8, 10], 'Warm and human. The second note falls between two notes on a harmonica.', [0, 1.5, 3, 5, 7, 8, 10]],
  saba: ['Saba', [0, 2, 3, 4, 7, 8, 10], 'Aching. The notes close in on each other.', [0, 1.5, 3, 4, 7, 8, 10]],
  sikah: ['Sikah', [0, 1, 3, 5, 7, 8, 10], 'Tender. Even home is a little lower than the note on a harmonica.', [-.5, 1, 3, 5, 6.5, 8, 10]],
  huzam: ['Huzam', [0, 1, 3, 4, 7, 8, 10], 'Like Sikah, with a wide jump in the middle.', [-.5, 1, 3, 4, 6.5, 8, 10]],
  homayun: ['Homayun', [0, 1, 4, 5, 7, 8, 10], 'Grand and stately.', [0, 1.5, 4, 5, 7, 8, 10]],
  chahargah: ['Chahargah', [0, 1, 4, 5, 7, 8, 11], 'Heroic and dramatic.', [0, 1.5, 4, 5, 7, 8.5, 11]],
  segah: ['Segah', [0, 1, 3, 5, 6, 8, 10], 'Thoughtful and unresolved.', [-.5, 1, 3, 4.5, 6, 8, 10]],
  sus: ['Open five-note', [0, 2, 5, 7, 10], 'Neither bright nor sad.'],
  yo: ['Yo', [0, 2, 5, 7, 9], 'Bright and airy, with no small steps.'],
  jue: ['Jue', [0, 3, 5, 8, 10], 'Dark, with no small steps.'],
  insc: ['In', [0, 1, 5, 7, 8], 'Quiet and sad. The sound of Sakura Sakura.'],
  hirajoshi: ['Hirajoshi', [0, 2, 3, 7, 8], 'Sad and still, with two wide jumps.'],
  insen: ['Insen', [0, 1, 5, 7, 10], 'Cool and open, with one tense note next to home.'],
  iwato: ['Iwato', [0, 1, 5, 6, 10], 'The tensest of the Japanese scales.'],
  ryukyu: ['Ryukyu', [0, 4, 5, 7, 11], 'Sunny, with small steps that sparkle.'],
  todi: ['Todi', [0, 1, 3, 6, 7, 8, 11], 'Intense and serious.'],
  marwa: ['Marwa', [0, 1, 4, 6, 9, 11], 'Uneasy, because the fifth note is missing.'],
  charukeshi: ['Charukeshi', [0, 2, 4, 5, 7, 8, 10], 'Major at the bottom, minor at the top.'],
  anchihoye: ['Anchihoye', [0, 1, 5, 6, 9], 'Strange and hypnotic.'],
  slendro: ['Slendro', [0, 2, 5, 7, 10], 'Five steps of about the same size, so no note pulls home.', [0, 2.4, 4.8, 7.2, 9.6], 'near'],
  pelog: ['Pelog', [0, 1, 3, 7, 8], 'Small steps, then a big gap.', [0, 1.33, 2.67, 6.67, 8], 'near'],
  whole: ['Whole tone', [0, 2, 4, 6, 8, 10], 'Dreamlike. All steps are equal, so there is no home.'],
  dimhw: ['Diminished, small step first', [0, 1, 3, 4, 6, 7, 9, 10], 'Tense and symmetrical.'],
  dimwh: ['Diminished, big step first', [0, 2, 3, 5, 6, 8, 9, 11], 'Film-music suspense.'],
  altered: ['Altered', [0, 1, 3, 4, 6, 8, 10], 'As much tension as possible before you go home.'],
  bebop: ['Bebop', [0, 2, 4, 5, 7, 9, 10, 11], 'Eight notes, so the strong ones land on the beat.'],
  halfdim: ['Half diminished', [0, 2, 3, 5, 6, 8, 10], 'Dark and unsettled.'],
  harmaj: ['Harmonic major', [0, 2, 4, 5, 7, 8, 11], 'Bright, with one sad note.'],
  lydaug: ['Lydian augmented', [0, 2, 4, 6, 8, 9, 11], 'Bright and very strange.'],
  augmented: ['Augmented', [0, 3, 4, 7, 8, 11], 'Small step, wide step, three times over.'],
  neamin: ['Neapolitan minor', [0, 1, 3, 5, 7, 8, 11], 'Dark, with a strong pull home from both sides.'],
  neamaj: ['Neapolitan major', [0, 1, 3, 5, 7, 9, 11], 'Dark below, bright above.'],
  enigmatic: ['Enigmatic', [0, 1, 4, 6, 8, 10, 11], 'A puzzle scale. It climbs without settling.'],
  prometheus: ['Prometheus', [0, 2, 4, 6, 9, 10], 'Shimmering and mysterious.'],
  tritone: ['Tritone', [0, 1, 4, 6, 7, 10], 'Two clashing chords in one scale.'],
  twosemi: ['Two-semitone tritone', [0, 1, 2, 6, 7, 8], 'Two little clusters far apart. About as odd as it gets.'],
  persian: ['The “Persian” scale of scale books', [0, 1, 4, 5, 6, 8, 11], 'Tense and exotic. Real Persian music uses the scales listed under Persian.'],
};
export const steps = id => SCALES[id][1], real = id => SCALES[id][3]?.length ? SCALES[id][3] : SCALES[id][1];
export const between = id => real(id).some((x, i) => x !== steps(id)[i]) || SCALES[id][4] === 'near';

// Kind of music → usual home notes, a note about tuning, and its scales: [id, the name players use, what it is used for]
export const WORLD = {
  irish: [['D', 'G', 'A', 'E'], '', [['major', 'Major', 'Most jigs, reels and songs.'], ['dorian', 'Dorian', 'Nearly every Irish tune that sounds minor.'], ['mixo', 'Mixolydian', 'Pipe tunes and many reels.'], ['minor', 'Minor (Aeolian)', 'Less common than Dorian.']]],
  celtic: [['A', 'D', 'G'], 'Bagpipes have a tuning of their own, so expect small differences.', [['pentamaj', 'Five-note major', 'Many Scottish songs, such as Auld Lang Syne.'], ['mixo', 'Mixolydian', 'Bagpipe tunes.'], ['dorian', 'Dorian', 'Darker tunes and songs.'], ['pentamin', 'Five-note minor', 'Old songs.']]],
  english: [['G', 'C', 'D'], '', [['major', 'Major', 'Most songs and dances.'], ['dorian', 'Dorian', 'Scarborough Fair and other old songs.'], ['mixo', 'Mixolydian', 'Some old songs.'], ['minor', 'Minor (Aeolian)', 'Sad songs.']]],
  american: [['G', 'D', 'A', 'C'], '', [['pentamaj', 'Five-note major', 'Gospel, country and campfire songs.'], ['major', 'Major', 'Fiddle tunes and hymns.'], ['mixo', 'Mixolydian', 'Mountain tunes.'], ['bluesmaj', 'Major blues', 'Country and bluegrass licks.'], ['pentamin', 'Five-note minor', 'Darker mountain songs.']]],
  blues: [['E', 'A', 'G', 'C'], 'Singers slide between these notes. Bend by ear.', [['blues', 'Blues scale', 'Blues and rock solos.'], ['pentamin', 'Minor pentatonic', 'Rock riffs. Start here.'], ['bluesmaj', 'Major blues', 'Sweeter blues and country rock.'], ['mixo', 'Mixolydian', 'Over a chord that stays.'], ['dorian', 'Dorian', 'Minor blues and funk.']]],
  pop: [['C', 'G', 'D', 'A'], '', [['major', 'Major', 'Bright songs.'], ['minor', 'Minor', 'Sad songs.'], ['pentamaj', 'Five-note major', 'Safe notes for joining in on bright songs.'], ['pentamin', 'Five-note minor', 'Safe notes for joining in on sad songs.'], ['mixo', 'Mixolydian', 'Many rock songs.']]],
  jazz: [['F', 'B♭', 'E♭', 'C'], '', [['mixo', 'Mixolydian', 'Over a 7 chord, such as G7.'], ['dorian', 'Dorian', 'Over a minor chord.'], ['bebop', 'Bebop', 'Fast lines over a 7 chord.'], ['lydian', 'Lydian', 'Over a major chord, for a modern sound.'], ['lydom', 'Lydian dominant', 'Over a 7 chord that doesn’t go home.'], ['altered', 'Altered', 'Over a 7 chord just before home.'], ['melodic', 'Melodic minor', 'The parent of the altered scale and Lydian dominant.'], ['dimhw', 'Diminished', 'Over a tense 7 chord.'], ['halfdim', 'Half diminished', 'Over a half-diminished chord.'], ['whole', 'Whole tone', 'Dreamy passages.']]],
  classical: [['C', 'G', 'F', 'D'], '', [['major', 'Major', 'Most of it.'], ['harmonic', 'Harmonic minor', 'Minor pieces, where the tune wants to go home.'], ['melodic', 'Melodic minor', 'Minor tunes on the way up.'], ['minor', 'Natural minor', 'Minor tunes on the way down.'], ['whole', 'Whole tone', 'Debussy and other French music around 1900.']]],
  thai: [['C', 'G', 'F'], 'Traditional Thai instruments aren’t tuned like a harmonica. Books often say they use seven equal steps, but researchers disagree. Match each note by ear. Modern songs with guitar or keyboard fit.', [['pentamaj', 'Five notes: 1 2 3 5 6', 'Most traditional tunes.'], ['pentamin', 'Lai yai and lai noi (Isan)', 'The sadder khaen patterns, from the bamboo mouth organ of Isan.'], ['yo', 'Lai sutsanaen, po sai and soi (Isan)', 'The brighter khaen patterns.'], ['minor', 'Minor', 'Modern sad songs.'], ['major', 'Major', 'Modern bright songs.']]],
  chinese: [['C', 'G', 'D', 'F'], '', [['pentamaj', 'Gong', 'The basic one. Mo Li Hua uses these five notes.'], ['sus', 'Shang', 'The same five notes, with the second as home.'], ['jue', 'Jue', 'The third as home. The rarest of the five.'], ['yo', 'Zhi', 'The fifth as home. Common in folk songs.'], ['pentamin', 'Yu', 'The sixth as home. The sad one.']]],
  japanese: [['E', 'A', 'D'], '', [['insc', 'In', 'Sakura Sakura, koto and shamisen music.'], ['yo', 'Yo', 'Folk songs.'], ['hirajoshi', 'Hirajoshi', 'A koto tuning, also borrowed by rock guitarists.'], ['insen', 'Insen', 'A koto tuning.'], ['iwato', 'Iwato', 'Tense and rare.'], ['ryukyu', 'Ryukyu', 'Songs from Okinawa.']]],
  korean: [['G', 'C'], 'Korean singers shake and slide some notes on purpose.', [['yo', 'Pyeongjo', 'Bright pieces: sol la do re mi.'], ['pentamin', 'Five-note minor', 'A simple version of the sad style, gyemyeonjo.']]],
  arabic: [['D', 'C', 'G'], 'Many Arabic scales, called maqams, use notes that fall between two notes on a harmonica. They move a little from place to place: the third note of Rast is lower in Egypt than in Syria.', [['hijaz', 'Hijaz', 'Songs, calls to prayer and dance. The easiest to recognise, and a harmonica comes close to every note.'], ['bayati', 'Bayati', 'Very popular songs and folk dances.'], ['rast', 'Rast', 'The first one many Arab musicians learn.'], ['saba', 'Saba', 'Sad pieces.'], ['minor', 'Nahawand', 'The minor of Arabic music. The seventh is often raised.'], ['phrygian', 'Kurd', 'Many modern songs.'], ['major', 'Ajam', 'The major of Arabic music.'], ['ukrdorian', 'Nikriz', 'Rich and proud.'], ['double', 'Hijaz Kar', 'Hijaz twice over.'], ['hungmin', 'Nawa Athar', 'Rare and dramatic.'], ['sikah', 'Sikah', 'The family that Huzam belongs to.'], ['huzam', 'Huzam', 'The most common of the Sikah family.'], ['sus', '“Egyptian” five-note scale', 'Western scale books use this name. Songs from Egypt mostly use the scales above.']]],
  turkish: [['A', 'G', 'D'], 'Turkish music divides one big step into nine parts, so many notes are slightly higher or lower than the ones on a harmonica.', [['hijaz', 'Hicaz', 'Songs and religious music.'], ['bayati', 'Uşşak', 'A close relative of Bayati, with its own tuning.'], ['rast', 'Rast', 'Closer to major than the Arabic one.'], ['minor', 'Buselik', 'Close to minor.'], ['phrygian', 'Kürdi', 'Close to Phrygian.'], ['hungmin', 'Neveser', 'Two wide jumps.']]],
  persian: [['G', 'C', 'D'], 'The lowered notes, called koron, fall between two notes on a harmonica. Each player tunes them slightly differently.', [['bayati', 'Shur', 'The source of many other Persian melodies. Often sorrowful.'], ['major', 'Mahur', 'Bright and festive.'], ['homayun', 'Homayun', 'Stately pieces.'], ['chahargah', 'Chahargah', 'Heroic pieces.'], ['segah', 'Segah', 'Thoughtful pieces.'], ['harmonic', 'Esfahan', 'Tender and sad. This is close to it.']]],
  jewish: [['D', 'E', 'G'], '', [['hijaz', 'Freygish, or Ahava Raba', 'Klezmer dances and prayers.'], ['ukrdorian', 'Mi Sheberach', 'Slow free pieces called doina, and klezmer tunes.'], ['mixo', 'Adonoy Moloch', 'The lighter part of a piece.'], ['minor', 'Mogen Ovos', 'Greeting pieces and dance tunes.']]],
  balkan: [['D', 'A', 'E'], '', [['hijaz', 'Hijaz, or Greek hitzaz', 'Dances from Greece to Bulgaria.'], ['ukrdorian', 'Ukrainian or Romanian minor', 'Ballads and dances from Ukraine and Romania.'], ['hungmin', 'Hungarian minor', 'Hungarian and Romani styles.'], ['double', 'Byzantine', 'The tune Misirlou.'], ['lydom', 'Lydian dominant', 'Folk music around the Carpathians.'], ['romanian', 'Romanian major', 'Romanian colour.'], ['hungmaj', 'Hungarian major', 'Rare and bright.'], ['istrian', 'Istrian', 'Singing in Istria, Croatia. Its real notes are a little different from a harmonica’s.'], ['dorian', 'Dorian', 'Many dances.']]],
  spanish: [['E', 'A'], '', [['phrygian', 'Phrygian', 'The usual flamenco notes.'], ['hijaz', 'Spanish Phrygian', 'The strong flamenco ending. Players switch between the two third notes.'], ['harmonic', 'Harmonic minor', 'Dramatic songs.'], ['double', 'Double harmonic', 'A stronger colour.']]],
  indian: [['C', 'D'], 'A raga is more than its notes: it has its own phrases, slides and time of day. This is only the row of notes.', [['pentamaj', 'Bhupali', 'An evening raga, simple and peaceful.'], ['lydian', 'Yaman', 'An early-night raga, often taught first.'], ['double', 'Bhairav', 'A dawn raga. Its second and sixth notes sway.'], ['phrygian', 'Bhairavi', 'A morning raga, often the last piece of a concert.'], ['jue', 'Malkauns', 'Deep and heavy, with no fifth note.'], ['dorian', 'Kafi', 'Light songs.'], ['yo', 'Durga', 'Clear and calm.'], ['todi', 'Todi', 'Intense.'], ['marwa', 'Marwa', 'Uneasy. It avoids resting on home.'], ['charukeshi', 'Charukeshi', 'Bittersweet.'], ['hijaz', 'Basant Mukhari', 'A bright bottom half and a dark top.']]],
  ethiopian: [['C', 'D', 'G'], 'Traditional players tune by ear, so notes can be slightly higher or lower than the ones on a harmonica.', [['pentamaj', 'Tizita', 'Songs of memory and longing.'], ['hirajoshi', 'Tizita minor', 'The sadder form.'], ['pentamin', 'Bati minor', 'Songs and dance tunes.'], ['ryukyu', 'Bati major', 'The brighter form.'], ['insc', 'Ambassel', 'Old story songs.'], ['anchihoye', 'Anchihoye', 'Traditional songs and Ethiopian jazz.']]],
  indonesian: [['C', 'D'], 'Every gamelan, the Indonesian orchestra of gongs and metal bars, has its own tuning. No two match, and none matches a harmonica. This gives you the flavour only.', [['pelog', 'Pelog', 'Small steps and a big gap.'], ['slendro', 'Slendro', 'Five nearly equal steps.']]],
  latin: [['A', 'E', 'G', 'D'], '', [['pentamin', 'Andean five-note', 'Huayno and panpipe tunes from Peru and Bolivia.'], ['pentamaj', 'Andean bright five-note', 'The brighter Andean songs.'], ['mixo', 'Nordestina', 'Baião and frevo from north-east Brazil.'], ['lydom', 'Nordestina with a raised fourth', 'The rarer, brighter form.'], ['dorian', 'Nordestina minor', 'Its minor form.'], ['harmonic', 'Harmonic minor', 'Tango and dramatic songs.']]],
  strange: [['C', 'D'], '', [['enigmatic', 'Enigmatic', 'A puzzle that Verdi set to music.'], ['prometheus', 'Prometheus', 'Named after a piece by Scriabin.'], ['whole', 'Whole tone', 'Dreams and flashbacks.'], ['dimwh', 'Diminished', 'Suspense.'], ['augmented', 'Augmented', 'Two chords locked together.'], ['tritone', 'Tritone', 'Two clashing chords.'], ['twosemi', 'Two-semitone tritone', 'Two small clusters.'], ['locrian', 'Locrian', 'Home that won’t settle.'], ['harmaj', 'Harmonic major', 'Bright with a shadow.'], ['lydaug', 'Lydian augmented', 'Very bright, very odd.'], ['neamin', 'Neapolitan minor', 'Old opera colour.'], ['neamaj', 'Neapolitan major', 'Dark below, bright above.'], ['persian', '“Persian”', 'A name from Western scale books.'], ['altered', 'Altered', 'Maximum tension.']]],
};
export const aka = id => Object.entries(WORLD).flatMap(([w, x]) => x[2].filter(s => s[0] === id).map(s => [w, s[1], s[2]]));

const base = places('d'), CH = places('c').filter(p => p.hole < 12 || p.dir === '↑');
const price = p => !p.bend ? 0 : p.dir === '↑' ? 1.5 : 1 + .3 * (p.bend - 1);
// one note on a diatonic: the hole for a pitch, or the bend that stops between two steps, or the nearest hole
function spot(want, play) {
  const at = m => base.filter(p => p.midi === m).sort((a, b) => price(a) - price(b) || (a.dir === '↓' ? -1 : 1))[0];
  if (want !== play) {
    const up = base.find(p => p.midi - 1 < want && p.midi > want && Math.abs(p.midi - want - .5) < .01 && base.some(q => q.hole === p.hole && q.dir === p.dir && q.midi === p.midi - 1));
    if (up) return { ...up, half: true, pitch: want, cost: price(up) + 1.2 };
    const p = at(play); return p && { ...p, near: true, pitch: play, cost: price(p) + 1.6 };
  }
  const p = at(play); return p && { ...p, pitch: play, cost: price(p) };
}
const say = p => p ? label(p).replace(' with the slide in', '*') + (p.half ? '½' : '') : '–';
const LIKE = [0, 7, 2, 9, 5, 4, 11, 10, 3, 8, 1, 6], cache = {};
// Every way to start a scale on a C diatonic, easiest first. pc: how far home is above the harmonica's own key.
export function starts(id) {
  if (cache[id]) return cache[id];
  const S = steps(id), Q = real(id), out = [];
  for (let pc = 0; pc < 12; pc++) {
    let best = null;
    for (const h of [60 + pc, 72 + pc, 84 + pc]) {
      const notes = [...S, 12].map((s, i) => spot(h + (i < Q.length ? Q[i] : 12 + Q[0]), h + s));
      if (!notes[0]) continue;
      const gone = notes.filter(x => !x).length, cost = notes.reduce((a, n) => a + (n ? n.cost : 6), 0) + (h >= 79 ? .8 : h < 65 ? .3 : 0) + price(notes[0]);
      if (!best || cost < best.cost) best = { pc, notes, gone, cost, bends: notes.filter(n => n?.bend || n?.half).length };
    }
    if (best) out.push(best);
  }
  // blues players start on 2↓, whatever is easiest on paper
  const like = x => x.cost + LIKE.indexOf(x.pc) * .01 - (['blues', 'pentamin', 'bluesmaj'].includes(id) && x.pc === 7 ? 4 : 0);
  return cache[id] = out.sort((a, b) => like(a) - like(b)).map(x => ({ ...x, holes: x.notes.map(say) }));
}
export const top = id => { const a = starts(id), ok = a.filter((x, i) => !i || !x.gone && x.cost < Math.max(3.5, a[0].cost + 1.6)); return ok.slice(0, 3); };
export const homeOf = (harp, pc) => keyAt(pcOf(harp) + pc), harpFor = (home, pc) => keyAt(pcOf(home) - pc + 12);

// The same scale from any home note on a chromatic. harp is the key of the chromatic itself.
export function chromaticAt(id, home, harp = 'C') {
  if (harp !== 'C') { const up = KEYS.indexOf(harp) - KEYS.indexOf('C'), x = chromaticAt(id, keyAt(pcOf(home) - pcOf(harp) + 12)); return { ...x, home, notes: x.notes.map(n => ({ ...n, midi: n.midi + up, pitch: n.pitch + up })) }; }
  const pc = pcOf(home), h = pc < 5 ? 72 + pc : 60 + pc, S = steps(id), Q = real(id); let near = 0;
  const notes = [...S, 12].map((s, i) => { const a = CH.filter(p => p.midi === h + s).sort((x, y) => !!x.slide - !!y.slide || (near ? Math.abs(x.hole - near) - Math.abs(y.hole - near) : y.hole - x.hole))[0]; near = a.hole; const w = h + (i < Q.length ? Q[i] : 12 + Q[0]); return { ...a, pitch: h + s, near: w !== h + s }; });
  return { home, notes, holes: notes.map(say), slides: notes.slice(0, -1).filter(n => n.slide).length };
}
const easy = {};
export const easyHomes = (id, harp = 'C') => harp === 'C' ? base12(id) : base12(id).map(x => chromaticAt(id, keyAt(pcOf(x.home) + pcOf(harp)), harp));
const base12 = id => easy[id] ||= KEYS.map(k => chromaticAt(id, k)).sort((a, b) => a.slides - b.slides || LIKE.indexOf(pcOf(a.home)) - LIKE.indexOf(pcOf(b.home)));

// Can each kind of harmonica play it? Counts for the easiest start: clean bends, half bends, notes that are only close, notes that are missing.
export function answers(id) {
  const n = top(id)[0].notes.slice(0, -1), Q = real(id), S = steps(id), rough = SCALES[id][4] === 'near';
  return { d: { bends: n.filter(x => x?.bend && !x.half).length, half: n.filter(x => x?.half).length, near: n.filter(x => x?.near).length, gone: n.filter(x => !x).length, rough }, c: { bends: 0, half: 0, near: S.filter((x, i) => x !== Q[i]).length, gone: 0, rough } };
}

// What a harmonica key is good for. usual: played from the home note that music normally uses. free: no bends, whatever the music.
export function suits(mode, key, harp = 'C') {
  const usual = [], seen = new Set();
  for (const [w, [homes, , list]] of Object.entries(WORLD)) for (const [id, name] of list) {
    if (w === 'strange') continue;
    if (mode === 'c') { const c = chromaticAt(id, key, harp), least = easyHomes(id)[0].slides; if (homes.includes(key) && c.slides <= Math.max(2, least)) usual.push({ w, id, name, home: key, start: c.holes[0], bends: 0, slides: c.slides }); continue; }
    for (const s of top(id)) { const home = homeOf(key, s.pc); if (homes.includes(home) && !s.gone) { usual.push({ w, id, name, home, start: s.holes[0], bends: s.bends }); break; } }
  }
  const free = Object.keys(SCALES).flatMap(id => mode === 'c' ? [chromaticAt(id, key, harp)].filter(c => c.slides === 0).map(c => ({ id, home: key, start: c.holes[0] })) : starts(id).filter(s => !s.bends && !s.gone).map(s => ({ id, home: homeOf(key, s.pc), start: s.holes[0] }))).filter(x => { const k = x.id + x.home; return !seen.has(k) && seen.add(k); });
  return { usual, free };
}

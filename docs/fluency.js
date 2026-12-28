// Skills measured by how well you play, not by whether you did it once. Teaching and judging only: no page, no microphone.
// Skill ids are what saved progress points at: never rename or reuse one.
export const LEVELS = ['Not tried yet', 'Can do it', 'Smooth', 'Without thinking'];

// kind run: play the line at your own speed. call: one note at a time. chord: whole chords. beat: keep time. ear: copy by ear.
// fast: a new line, one go, at a set speed. songs, self: you judge.   speed: notes a minute for smooth and without thinking
export const SKILLS = {
  d: {
    move: { n: 'Move between neighbouring holes', kind: 'run', speed: [90, 160], why: 'Most tunes move one step at a time.', lines: ['4↑ 4↓ 5↑ 5↓ 6↑ 6↓ 7↓ 7↑ 7↓ 6↓ 6↑ 5↓ 5↑ 4↓ 4↑', '4↑ 5↑ 4↓ 5↓ 5↑ 6↑ 5↓ 6↓ 6↑ 7↓ 6↓ 7↑', '7↑ 7↓ 6↓ 6↑ 7↓ 6↓ 6↑ 5↓ 6↓ 6↑ 5↓ 5↑ 4↓ 4↑'] },
    jump: { n: 'Jump to a far hole', kind: 'run', speed: [70, 130], why: 'Tunes jump at the exciting moments, and that is where people miss.', lines: ['4↑ 6↑ 5↑ 7↑ 6↑ 4↑ 7↑ 5↑ 4↑ 7↑ 4↑', '4↓ 6↓ 4↑ 6↑ 5↓ 7↓ 5↑ 7↑ 4↓ 6↓ 5↑ 7↑', '7↑ 4↑ 6↓ 4↓ 7↓ 5↓ 6↑ 4↑ 5↑ 7↑ 4↑'] },
    call: { n: 'Find any hole at once', kind: 'call', speed: [40, 75], why: 'If you have to work out where a note is, you are late.' },
    beat: { n: 'Keep time on your own', kind: 'beat', pair: ['4↑', '4↓'], why: 'Other players forgive a wrong note. They can’t follow wrong timing.' },
    ear: { n: 'Copy what you hear', kind: 'ear', why: 'This is playing by ear: a sound goes in and the right hole comes out.' },
    fast: { n: 'Jump into a fast line', kind: 'fast', why: 'Speeding up one song trains that song. A new line every time trains you for the next song.' },
    chord: { n: 'Chord rhythm', kind: 'chord', speed: [80, 140], why: 'It lets you back someone else while they sing or play.', lines: ['123↓ 123↑ 123↓ 123↑ 123↓ 123↑ 123↓ 123↑', '234↓ 123↑ 234↓ 123↑ 234↓ 123↑ 234↓ 123↑'] },
    bend: { n: 'Bend in tune', kind: 'run', speed: [40, 75], why: 'Blues and sad tunes use the lower notes you reach by bending.', lines: ['4↓ 4↓′ 4↓ 4↓′ 4↓ 4↓′ 4↓', '3↓ 3↓′ 3↓ 4↑ 4↓ 4↓′ 4↓', '2↓ 2↓′′ 2↓ 3↓ 3↓′ 3↓ 2↓'] },
    riff: { n: 'Riffs around 2↓', kind: 'run', speed: [80, 140], why: 'Blues and rock players use 2↓ as the home note.', lines: ['2↓ 3↓′ 4↑ 4↓ 5↓ 4↓ 4↑ 3↓′ 2↓', '2↓ 3↓ 4↓ 5↑ 5↓ 5↑ 4↓ 3↓ 2↓', '5↓ 4↓ 4↑ 3↓′ 2↓ 3↓′ 4↑ 2↓'] },
    songs: { n: 'Songs you know by heart', kind: 'songs', why: 'Songs you know are where riffs, endings and confidence come from.' },
    newsong: { n: 'Work out a new song', kind: 'self', why: 'It shows that your ear and your hands work together.', say: ['One line, in 20 minutes or less', 'A whole chorus, in 15 minutes or less', 'A chorus after hearing it two or three times'] },
    makeup: { n: 'Make something up', kind: 'self', track: true, why: 'Riffs and new tunes start here.', say: ['One minute over a track without stopping, using any of 4↑ 4↓ 5↑ 6↑ 6↓', 'One short idea, played, repeated and then changed, for two minutes', 'Five minutes over a track, thinking of the sound and not of hole numbers'] },
  },
  c: {
    move: { n: 'Move between neighbouring holes', kind: 'run', speed: [90, 160], why: 'Most tunes move one step at a time.', lines: ['5↑ 5↓ 6↑ 6↓ 7↑ 7↓ 8↓ 8↑ 8↓ 7↓ 7↑ 6↓ 6↑ 5↓ 5↑', '5↑ 6↑ 5↓ 6↓ 6↑ 7↑ 6↓ 7↓ 7↑ 8↓ 7↓ 8↑', '1↑ 1↓ 2↑ 2↓ 3↑ 3↓ 4↓ 4↑ 4↓ 3↓ 3↑ 2↓ 2↑ 1↓ 1↑'] },
    jump: { n: 'Jump to a far hole', kind: 'run', speed: [60, 120], why: 'The chromatic is wide, so a jump is a real movement of the hands.', lines: ['5↑ 7↑ 6↑ 8↑ 7↑ 5↑ 8↑ 6↑ 5↑ 8↑ 5↑', '5↓ 7↓ 5↑ 7↑ 6↓ 8↓ 6↑ 8↑ 5↓ 7↓ 6↑ 8↑', '8↑ 5↑ 7↓ 5↓ 8↓ 6↓ 7↑ 5↑ 6↑ 8↑ 5↑'] },
    call: { n: 'Find any hole at once', kind: 'call', speed: [35, 70], why: 'If you have to work out where a note is, you are late.' },
    beat: { n: 'Keep time on your own', kind: 'beat', pair: ['5↑', '5↓'], why: 'Other players forgive a wrong note. They can’t follow wrong timing.' },
    ear: { n: 'Copy what you hear', kind: 'ear', why: 'This is playing by ear: a sound goes in and the right hole comes out.' },
    fast: { n: 'Jump into a fast line', kind: 'fast', why: 'Speeding up one song trains that song. A new line every time trains you for the next song.' },
    slide: { n: 'Use the slide without a bump', kind: 'run', speed: [60, 120], why: 'The slide has to move with your breath, not after it.', lines: ['5↑ 5↑* 5↓ 5↓* 6↑ 6↓ 6↓* 7↑ 7↑* 7↓ 7↓* 8↓ 8↑', '5↓ 5↓* 5↓ 6↑ 6↓ 6↓* 6↓ 6↑', '7↑ 6↓* 7↑ 7↓ 7↑* 7↓ 8↓ 8↑'] },
    keys: { n: 'Play in other keys', kind: 'run', speed: [70, 130], why: 'One chromatic plays in every key, but only if your hands know them.', lines: ['3↑ 3↓ 4↓ 4↑ 5↓ 6↑ 6↓* 7↑ 6↓* 6↑ 5↓ 4↑ 4↓ 3↓ 3↑', '2↓ 3↑ 3↓ 3↓* 4↑ 5↓ 6↑ 6↓ 6↑ 5↓ 4↑ 3↓* 3↓ 3↑ 2↓', '5↓ 6↑ 6↓* 7↑ 7↓ 8↓ 9↑* 9↓ 9↑* 8↓ 7↓ 7↑ 6↓* 6↑ 5↓'] },
    songs: { n: 'Songs you know by heart', kind: 'songs', why: 'Songs you know are where riffs, endings and confidence come from.' },
    newsong: { n: 'Work out a new song', kind: 'self', why: 'It shows that your ear and your hands work together.', say: ['One line, in 20 minutes or less', 'A whole chorus, in 15 minutes or less', 'A chorus after hearing it two or three times'] },
    makeup: { n: 'Make something up', kind: 'self', track: true, why: 'Riffs and new tunes start here.', say: ['One minute over a track without stopping, using any of 5↑ 5↓ 6↑ 7↑ 7↓', 'One short idea, played, repeated and then changed, for two minutes', 'Five minutes over a track, thinking of the sound and not of hole numbers'] },
  },
};

// need: skill → level. also: things the app can’t measure.
const LISTEN = 'Listen more than you play. Play softly under a singer, and fill the gaps when they stop.';
export const GOALS = {
  d: {
    anyone: { n: 'Jam with anyone, straight away', say: 'Someone starts a song you have never heard, and you join in within a minute.', need: { move: 3, call: 3, beat: 3, ear: 3, jump: 2, fast: 2, bend: 2, riff: 2, newsong: 3, makeup: 2 }, also: ['Harmonicas in at least C, A, D and G, because one can’t match every singer.', 'Finding a song’s key by ear.', LISTEN] },
    pop: { n: 'Join a pop or Thai singalong', say: 'Play the tune, or quiet notes behind the singer. You don’t need bends.', need: { move: 2, beat: 2, ear: 2, chord: 1, newsong: 1, songs: 1 }, also: ['The harmonica that matches the singer’s key.', LISTEN] },
    folk: { n: 'Join a folk or Irish session', say: 'Everyone plays the same tune together, often fast. You don’t need bends for most of them.', need: { move: 3, jump: 2, beat: 2, fast: 2, ear: 2, songs: 2 }, also: ['Harmonicas in D and G.', 'Go once just to listen, and note which tunes they play.'] },
    blues: { n: 'Join a blues or rock jam', say: 'Play riffs around 2↓, leave space, and know where you are in the 12 bars.', need: { beat: 2, riff: 2, bend: 2, chord: 1, ear: 1, makeup: 2 }, also: ['A harmonica in A, for blues in E.', 'Count the 12 bars without help.', 'Ask to sit in on a slow one first.'] },
    ear: { n: 'Play songs by ear', say: 'You hear a tune and find it without looking up the notes.', need: { move: 2, call: 2, jump: 2, ear: 2, newsong: 2 }, also: ['Hum the tune first. If you can’t hum it, you can’t find it.'] },
    riffs: { n: 'Come up with your own riffs', say: 'A riff is a short idea that you can repeat. It needs few notes and good timing.', need: { move: 2, beat: 2, ear: 2, riff: 2, makeup: 2 }, also: ['Record yourself. Good ideas are gone in a minute.'] },
    tune: { n: 'Make up a whole tune', say: 'Several ideas that belong together, with a clear beginning and end.', need: { move: 2, jump: 2, ear: 3, songs: 2, newsong: 2, makeup: 3 }, also: ['Know which note is home, and finish there.', 'Borrow the shape of a song you know: idea, same idea, new idea, first idea.'] },
  },
  c: {
    anyone: { n: 'Jam with anyone, straight away', say: 'Someone starts a song you have never heard, and you join in within a minute.', need: { move: 3, call: 3, beat: 3, ear: 3, keys: 3, slide: 2, jump: 2, fast: 2, newsong: 3, makeup: 2 }, also: ['Finding a song’s key by ear. Your chromatic then plays in it.', LISTEN] },
    pop: { n: 'Join a pop or Thai singalong', say: 'Play the tune, or long quiet notes behind the singer.', need: { move: 2, beat: 2, ear: 2, slide: 1, keys: 1, newsong: 1, songs: 1 }, also: [LISTEN] },
    folk: { n: 'Join a folk or Irish session', say: 'Everyone plays the same tune together, often fast.', need: { move: 3, jump: 2, beat: 2, fast: 2, ear: 2, keys: 2, songs: 2 }, also: ['Learn G and D first. Sessions use them most.', 'Go once just to listen, and note which tunes they play.'] },
    classical: { n: 'Play classical tunes with others', say: 'Long lines, even tone, and sharps and flats in the middle of a line.', need: { move: 3, jump: 2, slide: 3, keys: 2, beat: 2, songs: 1 }, also: ['Agree the speed and who starts before you begin.'] },
    ear: { n: 'Play songs by ear', say: 'You hear a tune and find it without looking up the notes.', need: { move: 2, call: 2, jump: 2, slide: 2, ear: 2, newsong: 2 }, also: ['Hum the tune first. If you can’t hum it, you can’t find it.'] },
    riffs: { n: 'Come up with your own riffs', say: 'A riff is a short idea that you can repeat. It needs few notes and good timing.', need: { move: 2, beat: 2, ear: 2, slide: 2, makeup: 2 }, also: ['Record yourself. Good ideas are gone in a minute.'] },
    tune: { n: 'Make up a whole tune', say: 'Several ideas that belong together, with a clear beginning and end.', need: { move: 2, jump: 2, ear: 3, slide: 2, songs: 2, newsong: 2, makeup: 3 }, also: ['Know which note is home, and finish there.', 'Borrow the shape of a song you know: idea, same idea, new idea, first idea.'] },
  },
};
export const EARNOTES = [0, 3, 4, 6], FASTSPEED = [0, 60, 100, 150];
export const RULE = {
  run: s => ['Play a line to the end with 3 slips or fewer', `Three goes in a row at ${s.speed[0]} notes a minute, 1 slip at most and no long pause`, `The same at ${s.speed[1]} notes a minute, on 3 different days`],
  beat: () => ['Stay within a quarter of a beat', 'Within 15% of a beat, three goes in a row', 'Within 9% of a beat, on 3 different days'],
  ear: () => ['Copy 3 notes, 4 times out of 5', 'Copy 4 notes at the first try, 4 times out of 5, twice in a row', 'Copy 6 notes at the first try, 4 times out of 5, on 3 different days'],
  fast: () => ['A new line at 60 notes a minute, with 80% of the notes', 'A new line at 100 notes a minute, three in a row', 'A new line at 150 notes a minute, on 3 different days'],
  songs: () => ['3 songs, once through', '5 songs without stopping', '10 songs you can start at any moment'],
  self: s => s.say,
};
RULE.call = RULE.chord = RULE.run;

// ---- judging one go. Pure, so tests can feed it made-up playing.
const median = a => [...a].sort((x, y) => x - y)[a.length >> 1];
// items: [{ midis: [..], bend }]. Feed it (seconds, heard) about 30 times a second; heard is null or { midi, cents, also }.
export function newRun(items) {
  let last = '', same = 0; const wrong = new Set();
  const r = { items, i: 0, at: [], slips: [], done: false, stopped: false, hit: false };
  const fits = (h, it) => it && (it.midis.length > 1 ? h.also.length && [h.midi, ...h.also].every(m => it.midis.includes(m)) : Math.abs(h.midi + h.cents / 100 - it.midis[0]) <= (it.bend ? .25 : .45));
  r.feed = (t, h) => {
    r.hit = false; if (r.done || r.stopped) return r;
    if (r.at.length && t - r.at.at(-1) > 6) { r.stopped = true; return r; }
    const k = h ? h.midi + '|' + h.also : ''; same = k === last ? same + 1 : 1; last = k; if (!h) return r;
    const it = items[r.i], was = items[r.i - 1], all = [h.midi, ...h.also], one = it.midis.length === 1;
    if (fits(h, it) && (!one || !h.also.length) && same >= 2) { r.at.push(t); r.i++; r.hit = true; wrong.clear(); same = 0; last = ''; r.done = r.i === items.length; return r; }
    if (!r.at.length || fits(h, was)) return r; // not started, or still holding the last note
    const lo = Math.min(it.midis[0], was.midis[0]) - .6, hi = Math.max(it.midis[0], was.midis[0]) + .6, p = h.midi + h.cents / 100;
    if (one && !h.also.length && (it.bend || was.bend) && p > lo && p < hi) return r; // on the way through a bend
    if (h.also.length && all.every(m => [...it.midis, ...was.midis].includes(m)) && same < 7) return r; // two notes overlap for a moment
    if (same >= (one ? 4 : 8)) { const w = r.i + ':' + (h.also.length ? 'two' : h.midi); if (!wrong.has(w)) { wrong.add(w); r.slips.push({ i: r.i, two: h.also.length > 0, midi: h.midi }); } }
    return r;
  };
  return r;
}
export function result(r) {
  const gaps = r.at.slice(1).map((t, i) => t - r.at[i]), mid = median(gaps), big = Math.max(...gaps), i = gaps.indexOf(big);
  return { npm: Math.round(60 / (gaps.reduce((a, b) => a + b, 0) / gaps.length)), slips: r.slips.length, two: r.slips.filter(s => s.two).length, pause: big > Math.max(1.9 * mid, mid + .15) ? { i, sec: big } : null, gaps };
}
export function gradeRun(x, speed) {
  if (x.slips > 3) return 0;
  if (x.slips > 1 || x.pause || x.npm < speed[0]) return 1;
  return x.npm < speed[1] ? 2 : 3;
}
export function gradeBeat(gaps, beat, slips) {
  const off = gaps.reduce((a, g) => a + Math.abs(g - beat), 0) / gaps.length / beat, mean = gaps.reduce((a, b) => a + b, 0) / gaps.length;
  return { off, drift: (mean - beat) / beat, grade: slips > 3 || off > .25 ? 0 : off > .15 || slips > 1 ? 1 : off > .09 ? 2 : 3 };
}
// One go at a line that moves on by itself. slot: seconds for each note. t0: when the first note is due.
export function newSprint(items, slot, t0, only = 1) {
  const s = { items, got: items.map(() => false), now: -1, done: false };
  s.feed = (t, h) => {
    s.now = Math.floor((t - t0) / slot);
    if (h && !h.also.length) { const p = h.midi + h.cents / 100, u = t - .07; // the sound reaches the app a little late
      for (let i = Math.max(0, s.now - 1); i <= Math.min(items.length - 1, s.now + 1); i++) { const d = t0 + i * slot; if (u >= d - .4 * slot && u <= d + slot && Math.abs(p - items[i].midis[0]) <= .45) s.got[i] = true; } }
    if (s.now > items.length) s.done = true;
    return s;
  };
  s.score = () => { const a = s.got.filter((_, i) => i % only === 0); return a.filter(Boolean).length / a.length; };
  return s;
}

// What a graded go does to the saved record. need: goes in a row for smooth. Without thinking needs three different days.
export function advance(rec, grade, date, need = 3) {
  const x = { lv: 0, streak: 0, days: [], best: 0, ...rec, days: [...(rec?.days || [])] };
  x.streak = grade >= 2 ? x.streak + 1 : 0;
  if (grade >= 1) x.lv = Math.max(x.lv, 1);
  if (x.streak >= need) x.lv = Math.max(x.lv, 2);
  if (grade >= 3 && !x.days.includes(date)) x.days.push(date);
  if (x.lv >= 2 && x.days.length >= 3) x.lv = 3;
  return x;
}
// Songs list → level
export const songLevel = list => { const n = l => list.filter(x => x.n.trim() && x.lv >= l).length; return n(3) >= 10 ? 3 : n(2) >= 5 ? 2 : n(1) >= 3 ? 1 : 0; };

// ---- new lines, never the same twice
const LADDER = { d: '4↑ 4↓ 5↑ 5↓ 6↑ 6↓ 7↓ 7↑ 8↓ 8↑'.split(' '), c: '5↑ 5↓ 6↑ 6↓ 7↑ 7↓ 8↓ 8↑ 9↓ 10↑'.split(' ') };
export const SHAPES = [['Run up', [0, 1, 2, 3]], ['Run down', [3, 2, 1, 0]], ['Turn', [1, 2, 1, 0]], ['Skip and step', [0, 2, 1, 3]], ['Skip down', [3, 1, 2, 0]], ['Broken chord', [0, 2, 4, 2]]];
export function fastLine(mode, groups = 4, rnd = Math.random) {
  const L = LADDER[mode], out = []; let at = Math.floor(rnd() * 5);
  while (out.length < groups * 4) {
    const s = SHAPES[Math.floor(rnd() * SHAPES.length)][1], top = Math.max(...s), b = Math.max(0, Math.min(L.length - 1 - top, at + Math.floor(rnd() * 5) - 2)), g = s.map(x => L[b + x]);
    if (g[0] === out.at(-1)) continue;
    out.push(...g); at = b;
  }
  return out;
}
export function callLine(mode, n = 12, rnd = Math.random) {
  const all = mode === 'd' ? '1↑ 1↓ 2↑ 2↓ 3↓ 4↑ 4↓ 5↑ 5↓ 6↑ 6↓ 7↑ 7↓'.split(' ') : '1↑ 1↓ 2↑ 2↓ 3↑ 3↓ 4↓ 5↑ 5↓ 6↑ 6↓ 7↑ 7↓ 8↓ 8↑ 1↓* 3↑* 5↓* 6↓* 7↑*'.split(' '), out = [];
  while (out.length < n) { const x = all[Math.floor(rnd() * all.length)]; if (x !== out.at(-1)) out.push(x); }
  return out;
}
export function earLine(mode, n, rnd = Math.random) {
  const L = LADDER[mode]; let i = [0, 2, 4][Math.floor(rnd() * 3)]; const out = [L[i]];
  while (out.length < n) { const d = [-1, 1, -1, 1, 2, -2, 4][Math.floor(rnd() * (n > 3 ? 7 : 5))], j = i + d; if (j >= 0 && j < 8) { i = j; out.push(L[i]); } }
  return out;
}

// ---- goals and the daily plan
export const missing = (mode, goal, lv) => Object.entries(GOALS[mode][goal].need).filter(([k, n]) => lv(k) < n);
// Five skills for today: furthest from what the goal needs first, taking turns so that the same two don’t come up every day.
export function pickToday(mode, goal, lv, turn = 0) {
  const need = GOALS[mode][goal].need, gap = k => (need[k] || 0) - lv(k), play = Object.keys(SKILLS[mode]).filter(k => !['songs', 'newsong', 'makeup'].includes(SKILLS[mode][k].kind) && !['newsong', 'makeup'].includes(k));
  const open = play.filter(k => gap(k) > 0).sort((a, b) => gap(b) - gap(a)), rest = play.filter(k => gap(k) <= 0).sort((a, b) => lv(a) - lv(b)), top = open.slice(0, 4), start = top.length ? turn % top.length : 0;
  const order = [...top.slice(start), ...top.slice(0, start), ...open.slice(4), ...rest], two = order.filter(k => k !== 'ear').slice(0, 2);
  return [...two, 'ear', ['newsong', 'makeup', 'songs'][turn % 3]];
}

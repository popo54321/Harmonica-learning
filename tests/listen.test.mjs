import test from 'node:test'; import assert from 'node:assert/strict';
import { analyse, judge } from '../docs/listen.js'; import { places } from '../docs/notes.js'; import { play } from './sound.mjs';
const KEYS = ['G', 'A♭', 'A', 'B♭', 'B', 'C', 'D♭', 'D', 'E♭', 'E', 'F', 'F♯'];
// bright, dull, and a phone microphone that loses the lowest part of the sound
const TONES = { even: [1, .8, .6, .35, .25, .15], bright: [.4, 1, .9, .7, .5, .3], phone: [.12, .8, 1, .6, .4, .2], dull: [1, .3, .1, .04] };
for (const mode of ['d', 'c']) for (const [t, tone] of Object.entries(TONES)) {
  test(`${mode} ${t}: every note in every key is named correctly and alone`, () => {
    const bad = [];
    KEYS.forEach((k, i) => { const P = places(mode, i - 5); for (const m of new Set(P.map(x => x.midi))) for (const rate of i == 5 ? [48000, 44100] : [48000]) for (const detune of [-15, 15]) {
      const h = analyse(play([m], { tone, rate, detune }), rate, P); if (!h || h.midi !== m || h.also.length) bad.push([k, m, rate, detune, JSON.stringify(h)].join(' ')); } });
    assert.deepEqual(bad.slice(0, 8), []);
  });
  test(`${mode} ${t}: two neighbouring holes are both heard`, () => {
    const bad = [];
    [0, 5, 7].forEach(i => { const P = places(mode, i - 5).filter(x => !x.bend && !x.slide); for (const a of P) { const b = P.find(x => x.dir === a.dir && x.hole === a.hole + 1); if (!b || b.midi === a.midi) continue; for (const mix of [[1, 1], [1, .5], [.5, 1]]) {
      const h = analyse(play([a.midi, b.midi], { tone, mix }), 48000, places(mode, i - 5)); if (judge(h, [a.midi]) !== 'double' || judge(h, [b.midi]) !== 'double') bad.push([KEYS[i], a.hole, a.dir, mix, JSON.stringify(h)].join(' ')); } } });
    assert.deepEqual(bad.slice(0, 8), []);
  });
}
test('silence, breath and hum are ignored', () => {
  const P = places('d', 0);
  assert.equal(analyse(play([]), 48000, P), null); assert.equal(analyse(play([], { noise: .1 }), 48000, P), null);
  assert.equal(analyse(play([60], { level: .003, noise: .0005 }), 48000, P), null);
});
test('a chord is accepted when it is asked for', () => {
  const h = analyse(play([60, 64, 67]), 48000, places('d', 0)); assert.equal(judge(h, [60, 64, 67]), 'clean'); assert.equal(judge(h, [60]), 'double');
});
test('a wrong breath is wrong', () => assert.equal(judge(analyse(play([74]), 48000, places('d', 0)), [72]), 'wrong'));

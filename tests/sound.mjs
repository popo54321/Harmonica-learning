// Makes harmonica-like sound for the tests: several overtones, breath noise, slight wobble.
let seed = 7; const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
export function play(midis, { rate = 48000, n = 8192, level = .2, noise = .004, detune = 0, tone = [1, .8, .6, .35, .25, .15], mix = [] } = {}) {
  const out = new Float32Array(n);
  midis.forEach((m, j) => {
    const f = 440 * 2 ** ((m - 69 + detune / 100) / 12), g = level * (mix[j] ?? 1);
    tone.forEach((a, k) => { const ph = rand() * 3; for (let i = 0; i < n; i++) out[i] += g * a / 3 * Math.sin(2 * Math.PI * f * (k + 1) * i / rate + ph + .02 * Math.sin(30 * i / rate)); });
  });
  for (let i = 0; i < n; i++) out[i] += noise * rand();
  return out;
}

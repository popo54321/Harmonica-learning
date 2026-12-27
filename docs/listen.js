// Turns a short stretch of sound into "which hole is this, and is a neighbour sounding too?"
// Pure functions: no page, no microphone, so tests can feed them made-up sound.

export const SIZE = 8192;

// In-place FFT (radix 2). re and im are Float64Arrays whose length is a power of two.
export function fft(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const a = -2 * Math.PI / len, wr = Math.cos(a), wi = Math.sin(a);
    for (let i = 0; i < n; i += len) {
      let cr = 1, ci = 0;
      for (let k = 0; k < len / 2; k++) {
        const p = i + k, q = p + len / 2;
        const xr = re[q] * cr - im[q] * ci, xi = re[q] * ci + im[q] * cr;
        re[q] = re[p] - xr; im[q] = im[p] - xi; re[p] += xr; im[p] += xi;
        const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
      }
    }
  }
}

const cents = (a, b) => 1200 * Math.log2(a / b);
const hz = m => 440 * 2 ** ((m - 69) / 12);

// samples: a power of two of them. SIZE is the careful choice, half of that follows quick notes better. places: [{midi, hole, dir}] for every note the harmonica can make.
// Returns null for silence or noise, otherwise {midi, cents, also: [midi...]}.
export function analyse(samples, rate, places) {
  let sum = 0;
  for (const x of samples) sum += x * x;
  if (Math.sqrt(sum / samples.length) < 0.004) return null;

  const n = samples.length, re = new Float64Array(n), im = new Float64Array(n);
  for (let i = 0; i < n; i++) re[i] = samples[i] * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / n));
  fft(re, im);
  const step = rate / n, lo = Math.floor(120 / step), hi = Math.min(n / 2 - 2, Math.ceil(7200 / step));
  const mag = new Float64Array(hi + 2);
  let max = 0;
  for (let i = lo; i <= hi + 1; i++) { mag[i] = Math.hypot(re[i], im[i]); if (mag[i] > max) max = mag[i]; }
  const mid = [...mag.slice(lo, hi)].sort((a, b) => a - b)[(hi - lo) >> 1];
  if (max < 12 * mid) return null; // breath, talking over noise, traffic

  const peaks = [];
  for (let i = lo + 1; i <= hi; i++) {
    if (mag[i] > mag[i - 1] && mag[i] >= mag[i + 1] && mag[i] > 0.006 * max && mag[i] > 5 * mid) {
      const a = Math.log(mag[i - 1]), b = Math.log(mag[i]), c = Math.log(mag[i + 1]);
      peaks.push({ f: (i + 0.5 * (a - c) / (a - 2 * b + c)) * step, m: mag[i] });
    }
  }
  const near = (f, tol = 30) => peaks.find(p => Math.abs(cents(p.f, f)) < tol);

  const found = [];
  const strength = f => [1, 2, 3, 4].reduce((s, k) => s + (near(k * f)?.m || 0), 0);
  for (const p of peaks) {
    if (p.f > 3500) break;
    if (found.some(q => { const k = Math.round(p.f / q.f); return k >= 2 && Math.abs(cents(p.f, k * q.f)) < 30; })) continue;
    const s = strength(p.f);
    // a very faint low peak only counts when its own overtones are there
    if (p.m < 0.05 * max && !(near(2 * p.f) && near(3 * p.f) && s > 0.3 * max)) continue;
    const midi = Math.round(69 + 12 * Math.log2(p.f / 440));
    if (found.some(q => q.midi === midi)) continue;
    found.push({ f: p.f, midi, cents: cents(p.f, hz(midi)), s });
  }
  const known = found.filter(q => places.some(x => x.midi === q.midi));
  if (!known.length) return null;
  const main = known.reduce((a, b) => (b.s > a.s ? b : a));
  const mine = places.filter(x => x.midi === main.midi);
  // another note counts only if one breath could make both
  const also = known.filter(q => q !== main && q.s > 0.18 * main.s &&
    places.some(x => x.midi === q.midi && !x.bend && mine.some(y => y.dir === x.dir && !!y.slide === !!x.slide && Math.abs(y.hole - x.hole) <= 2)));
  return { midi: main.midi, cents: main.cents, also: also.map(q => q.midi) };
}

// Compares what was heard with what was asked for: 'clean', 'double', 'wrong' or null.
export function judge(heard, want) {
  if (!heard) return null;
  const all = [heard.midi, ...heard.also];
  if (want.length > 1) return all.every(m => want.includes(m)) && all.length >= Math.min(2, want.length) ? 'clean' : 'wrong';
  if (heard.midi === want[0] && !heard.also.length) return 'clean';
  return all.includes(want[0]) ? 'double' : 'wrong';
}

// Only believes a reading once it has stayed the same for a few looks in a row.
export function steady(need = 4) {
  let last = '', count = 0;
  return h => {
    const k = h ? h.midi + '|' + h.also.join() : '';
    count = k === last ? count + 1 : 1; last = k;
    return { key: k, count, sure: count >= need };
  };
}

// Where every note sits on each harmonica. off = steps above or below a C harmonica.
const C = { d: { '↑': [60, 64, 67, 72, 76, 79, 84, 88, 91, 96], '↓': [62, 67, 71, 74, 77, 81, 83, 86, 89, 93] },
  c: { '↑': [60, 64, 67, 72, 72, 76, 79, 84, 84, 88, 91, 96], '↓': [62, 65, 69, 71, 74, 77, 81, 83, 86, 89, 93, 95] } };
// lower notes reached by bending: [hole, breath, how many]
const BENDS = [[1, '↓', 1], [2, '↓', 2], [3, '↓', 3], [4, '↓', 1], [6, '↓', 1], [8, '↑', 1], [9, '↑', 1], [10, '↑', 2]];
export function places(mode, off = 0) {
  const out = [];
  for (const dir of ['↑', '↓']) C[mode][dir].forEach((m, i) => {
    out.push({ midi: m + off, hole: i + 1, dir });
    if (mode === 'c') out.push({ midi: (i === 11 && dir === '↓' ? 98 : m + 1) + off, hole: i + 1, dir, slide: true });
  });
  if (mode === 'd') for (const [h, dir, n] of BENDS) for (let b = 1; b <= n; b++) out.push({ midi: C.d[dir][h - 1] - b + off, hole: h, dir, bend: b });
  return out;
}
export const label = p => p.hole + p.dir + '′'.repeat(p.bend || 0) + (p.slide ? ' with the slide in' : '');

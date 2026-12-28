// The Scales pages: every scale by kind of music, its holes, the harmonica to pick up, and practice with the microphone.
import { SCALES, WORLD, steps, real, between, aka, starts, top, chromaticAt, easyHomes, answers, homeOf, harpFor } from './scales.js';
import { KEYS, pcOf } from './keys.js';
import { spell } from './theory.js';
import { newRun, result, gradeRun, advance, LEVELS } from './fluency.js';
import { places } from './notes.js';
import { analyse } from './listen.js';
import { MUSIC } from './content.js';

const some = n => `${n} note${n > 1 ? 's' : ''}`;
export const verdict = ({ bends, half, near, gone, rough }) => rough ? 'only a rough match.' : half || near || gone ? [half && `${some(half)} by bending halfway`, near && `${some(near)} only close`, gone && `${some(gone)} missing`].filter(Boolean).join(', ') + '.' : `every note${bends ? `, with ${bends} bend${bends > 1 ? 's' : ''}` : ''}.`;
export const kind = w => w === 'strange' ? 'Strange and invented' : MUSIC[w][0];
const SPEED = [60, 110];
// A is what the app lends, play() is the Music section's own player
export function scalesUI(A, play, hush) {
  const { $ } = A, buf = new Float32Array(4096); let w = 'irish', id = 'major', at = 0, home = 'C', run = null, res = null, anim = null, busy = '';
  const c = () => A.inst === 'c', rec = k => A.S.skills['m-s' + k] || {}, lv = k => rec(k).lv || 0;
  const bar = n => `<span class="lv" role="img" aria-label="${LEVELS[n]}">${[1, 2, 3].map(i => `<i class="${n >= i ? 'on' : ''}"></i>`).join('')}</span>`;
  const T = () => top(id), pick = () => T()[Math.min(at, T().length - 1)], harp = () => harpFor(home, pick().pc);
  // the notes on the harmonica in hand, one octave up, with real pitches
  function notes() {
    if (c()) return chromaticAt(id, home, A.key).notes;
    const off = KEYS.indexOf(harp()) - 5; return pick().notes.map(n => n && ({ ...n, midi: n.midi + off, pitch: n.pitch + off }));
  }
  const text = n => !n ? '–' : `${n.hole}${n.dir}${'′'.repeat(n.bend || 0)}${n.half ? '½' : ''}`, minor = () => { const s = steps(id); return s.includes(3) && !s.includes(4); };
  const name = i => { const s = steps(id), n = pcOf(home); return spell(n + (i < s.length ? s[i] : 12), n, minor()); };
  // a note reached by bending halfway has no name of its own
  const both = i => { const q = real(id), v = i < q.length ? q[i] : 12 + q[0], n = pcOf(home); return `between ${spell(n + Math.floor(v) + 12, n, minor())} and ${spell(n + Math.ceil(v) + 12, n, minor())}`; };
  const local = () => WORLD[w]?.[2].find(s => s[0] === id), title = () => local()?.[1] || SCALES[id][0];
  const colour = () => { const s = steps(id), Q = real(id), off = s.map((x, i) => i && Q[i] % 1 ? i : 0).filter(Boolean); if (off.length) return [off, 'between']; const M = [0, 2, 4, 5, 7, 9, 11], m = [0, 2, 3, 5, 7, 8, 10], odd = x => s.map((v, i) => x.includes(v) ? -1 : i).filter(i => i >= 0), a = odd(M), b = odd(m); return a.length <= b.length ? [a, 'major'] : [b, 'minor']; };
  const go = (k, music, h, i = 0) => { stop(); id = k; if (WORLD[music]) w = music; if (!local()) w = aka(id)[0][0]; at = i; res = null; home = h || (c() ? easyHomes(id, A.key)[0].home : homeOf(A.key, pick().pc)); };
  function stop() { clearInterval(anim); anim = null; run = null; busy = ''; }

  function list() {
    const [homes, tune, L] = WORLD[w];
    return `<div class="wrap"><section><h1>Scales of the world</h1><p>A scale is the row of notes a kind of music is built from. Choose the music, then open a scale to hear it, see its holes and find the harmonica for it.</p><div class="pickw">${Object.keys(WORLD).filter(k => k !== 'strange').map(k => `<button class="pick" data-sw="${k}" aria-pressed="${k === w}">${kind(k)}</button>`).join('')}</div><details class="faq" ${w === 'strange' ? 'open' : ''}><summary>Strange and invented scales</summary><p>Film music, puzzles and scales made up by composers.</p><div class="pickw"><button class="pick" data-sw="strange" aria-pressed="${w === 'strange'}">Show them below</button></div></details></section></div>
<div class="wrap two"><section><h2>${kind(w)}</h2>${tune ? `<div class="say warn"><b>About the tuning</b><span>${tune}</span></div>` : ''}<ul class="steps">${L.map(([k, n, t]) => `<li class="tl sk"><div><b>${n}</b><span class="soft">${t}</span>${fits(k)}</div>${lv(k) ? bar(lv(k)) : '<span></span>'}<button class="open" data-so="${k}" aria-label="Open ${n}">Open</button></li>`).join('')}</ul></section>
<section>${w === 'strange' ? '' : `<h2>Harmonica for this music</h2>${kinds()}<p>${c() ? `${L.some(([k]) => between(k)) ? 'A chromatic plays the closest note where a scale falls between its notes.' : 'A chromatic plays all of these.'} Players often use the home note${homes.length > 1 ? 's' : ''} ${homes.join(', ')}.` : `Players often use the home note${homes.length > 1 ? 's' : ''} ${homes.join(', ')}. For the first scale here, that means:`}</p>${c() ? '' : `<table class="kft"><thead><tr><th scope="col">Home</th><th scope="col">Diatonic</th><th scope="col">Start on</th></tr></thead><tbody>${homes.map(h => { const s = top(L[0][0])[0]; return `<tr><th scope="row">${h}</th><td>${harpFor(h, s.pc)}${A.own.d.includes(harpFor(h, s.pc)) ? ' <b class="have">yours</b>' : ''}</td><td>${s.holes[0]}</td></tr>`; }).join('')}</tbody></table><p class="soft">Each scale page shows this for any home note.</p>`}`}
<h2>Not sure where to start?</h2><p>Learn <b>five-note major</b> and <b>five-note minor</b> first. They turn up all over the world, and it is hard to play a wrong note in them.</p><div class="row"><button class="go" data-sgo="pentamaj,thai">Five-note major</button><button class="go" data-sgo="pentamin,blues">Five-note minor</button></div><h2 style="margin-top:22px">Tell them apart by ear</h2><p>A scale plays. Which one was it?</p><button class="alt" data-mdrill="scale">Start the exercise</button></section></div>`;
  }
  // can it be played? One line for each kind of harmonica
  const fits = k => { const a = answers(k); return `<b class="fits">Diatonic: ${verdict(a.d)}</b><b class="fits">Chromatic: ${verdict(a.c)}</b>`; };
  // which kind of harmonica the page shows
  const kinds = () => `<div class="pickw" role="group" aria-label="Show it for">${[['d', 'Diatonic'], ['c', 'Chromatic']].map(([m, n]) => `<button class="pick" data-sfor="${m}" aria-pressed="${A.inst === m}">${n}</button>`).join('')}</div>`;
  // the player's own harmonicas, and how each one plays this scale
  function mine() {
    const s = top(id)[0], row = (m, k, h, t) => `<li><button class="pick" data-suse="${m},${k}" aria-pressed="${A.inst === m && (m === 'c' ? A.key === k : harp() === k && pick().pc === s.pc)}">${m === 'c' ? 'Chromatic' : 'Diatonic'} in ${k}<small> home note ${h}, from ${t}</small></button></li>`;
    const L = [...A.own.d.map(k => row('d', k, homeOf(k, s.pc), s.holes[0])), ...A.own.c.map(k => { const x = easyHomes(id, k)[0]; return row('c', k, x.home, x.holes[0].replace('*', ' with the slide in')); })];
    return `<h2>On your harmonicas</h2>${L.length ? `<p>The easiest place for this scale on each one. Tap one to use it.</p><ul class="own">${L.join('')}</ul>` : '<p>The app doesn’t know yet which harmonicas you have. Add them, and it shows this scale on each one.</p>'}<div class="row"><button class="alt" data-mine>${L.length ? 'Change my harmonicas' : 'Add my harmonicas'}</button></div>`;
  }
  // a song in this key: do you own something that plays it?
  function owned() {
    if (!A.own.d.length && !A.own.c.length) return '';
    if (A.own.d.includes(harp())) return `<p><b class="have">You have this one.</b></p>`;
    const s = top(id).find(s => !s.gone && A.own.d.includes(harpFor(home, s.pc))), ch = A.own.c[0];
    return `<p>A diatonic in ${harp()} isn’t on your list. ${s ? `Your diatonic in ${harpFor(home, s.pc)} also works: start on ${s.holes[0]}${s.bends ? `, with ${s.bends} bend${s.bends > 1 ? 's' : ''}` : ''}.` : ch ? `Your chromatic in ${ch} plays it: start on ${chromaticAt(id, home, ch).holes[0].replace('*', ' with the slide in')}.` : 'Choose another home note, or borrow one.'}</p>`;
  }
  function page() {
    const [n, , say] = SCALES[id], N = notes(), l = local(), t = T(), half = N.some(x => x?.half), near = N.some(x => x?.near), gone = N.some(x => !x), others = aka(id).filter(([m, nm]) => nm !== title() || m !== w), [odd, of] = colour(), e = c() ? easyHomes(id, A.key) : null, slides = c() ? chromaticAt(id, home, A.key).slides : 0, h = c() ? '' : harp();
    return `<div class="wrap two"><section><div class="row"><button class="alt" data-go="m-scales">All scales</button><span class="soft">${kind(w)}</span></div><h1>${title()}</h1><p>${l && l[1] !== n ? `In scale books: ${n}. ` : ''}${say}${l ? ' ' + l[2] : ''}</p>
${kinds()}<div class="say"><b>${c() ? `Chromatic in ${A.key}, home note ${home}, ${slides || 'no'} slide note${slides === 1 ? '' : 's'}` : `Diatonic in ${h}, home note ${N[0] ? text(N[0]) : ''} (${home})`}</b></div>
<div class="tab" id="sline">${N.map((x, i) => `<span class="${run ? run.map[i] === run.r.i || run.back?.[i] === run.r.i ? 'now' : '' : ''}">${text(x)}${x?.near ? ' ≈' : ''}<small>${x?.slide ? 'slide, ' : ''}${x?.half ? both(i) : name(i)}</small>${x?.half ? '<small>bend halfway</small>' : x?.near ? '<small>closest note</small>' : ''}</span>`).join('')}</div>
${half || near ? `<div class="say"><b>Some notes fall between the notes of a ${c() ? 'chromatic' : 'diatonic'}</b><span>This scale has notes that fall between two notes on a harmonica. ${half ? 'Where you see <b class="sign">½</b>, bend halfway to reach the real note. ' : ''}${near ? 'Where you see <b class="sign">≈</b>, the app shows the closest note, which is not the real one. ' : ''}Tap “Hear the real notes” to hear the difference.</span><span>Diatonic: ${verdict(answers(id).d)}<br>Chromatic: ${verdict(answers(id).c)}</span></div>` : ''}${gone ? '<p><b>–</b> means this harmonica doesn’t have the note. Leave it out.</p>' : ''}
<div class="row"><button class="go" data-shear="you">${busy === 'you' ? 'Stop' : 'Hear it'}</button>${between(id) ? `<button class="alt" data-shear="real">${busy === 'real' ? 'Stop' : 'Hear the real notes'}</button>` : ''}<button class="alt" data-shear="home">${busy === 'home' ? 'Stop' : 'Hold the home note'}</button></div>
<h2 style="margin-top:20px">Play it</h2>${res ? `<div class="say ${res.good ? 'good' : ''}" role="status"><b>${res.t}</b><span>${res.s}</span></div>` : ''}<p id="sstat" role="status">${run ? 'Play up to the top, then back down. Go at your own speed.' : `Up and back down, with the app listening. Your level: ${LEVELS[lv(id)].toLowerCase()}. Smooth is ${SPEED[0]} notes a minute with no long pause, three times in a row.`}</p><div class="row">${run ? '<button class="alt" data-sstop>Stop</button>' : `<button class="go" data-srun>${res ? 'Go again' : 'Start'}</button>`}</div></section>
<section>${mine()}${c() ? `<h2>Choose the home note</h2><p>A chromatic plays it from any note. The easiest for this scale: ${e.slice(0, 3).map(x => `<b>${x.home}</b> (${x.slides || 'no'} slide note${x.slides === 1 ? '' : 's'})`).join(', ')}.</p>` : `<h2>Playing with a song?</h2><p>Pick the home note of the song or singer. The app tells you what to pick up.</p>`}
<div class="kfs">${KEYS.map(k => `<button data-shome="${k}" aria-pressed="${k === home}">${k}</button>`).join('')}</div>${c() ? '' : `<p class="big3">Song in ${home}: diatonic in ${h}</p>${owned()}${t.length > 1 ? `<h3>Other holes you can start from</h3><div class="pickw">${t.map((s, i) => `<button class="pick" data-sat="${i}" aria-pressed="${i === Math.min(at, t.length - 1)}">From ${s.holes[0]}, ${s.bends ? s.bends + (s.bends > 1 ? ' bends' : ' bend') : 'no bends'}</button>`).join('')}</div><p class="soft">Same scale, a different feel. Each one changes which harmonica fits the song.</p>` : `<p class="soft">This is the one good place to start it on a diatonic. ${pick().bends ? between(id) ? 'If the bends are too hard, a chromatic gives you the closest notes, but not the real ones in between.' : 'If the bends are too hard, a chromatic plays every note cleanly.' : ''}</p>`}`}
<h2>Make music with it</h2><ol class="why"><li>Tap “Hold the home note” and play slowly over it. Hear how each note pulls or rests.</li>${odd.length && odd.length < 5 ? `<li>${of === 'between' ? odd.map(i => N[i]?.half ? `Listen for <b>${text(N[i])}</b>, ${both(i)}.` : `The real note is a little ${real(id)[i] < steps(id)[i] ? 'lower' : 'higher'} than ${text(N[i])} (${name(i)}).`).join(' ') + ' That gives the scale its sound. Tap “Hear the real notes” to hear it.' : `Listen for ${odd.map(i => `<b>${text(N[i])}</b> (${name(i)})`).join(' and ')}. ${odd.length > 1 ? 'Those notes make' : 'That note makes'} it different from ordinary ${of}.`}</li>` : ''}<li>Make a line of four or five notes, and end it on home.</li><li>Find a recording of this music and copy one short phrase.</li></ol>${others.length ? `<h3>The same notes elsewhere</h3><div class="pickw">${others.map(([m, nm]) => `<button class="pick" data-sgo="${id},${m}">${kind(m)}: ${nm}</button>`).join('')}</div>` : ''}</section></div>`;
  }
  function hear(what) {
    const was = busy; hush(); stop(); if (was === what) return A.draw();
    const N = notes(), h0 = N[0].pitch, h = c() || !N[0].half && !N[0].near ? Math.round(h0) : h0, Q = real(id), up = what === 'real' ? [...Q, 12 + Q[0]].map(x => N[0].midi + x) : N.map(x => x && x.pitch), low = (what === 'real' ? up[0] : h) - (h > 66 ? 24 : 12);
    if (what === 'home') { play([{ m: [low, low + 12], t: 0, d: 30, soft: true }], () => { busy = ''; A.draw(); }); busy = what; return A.draw(); }
    const seq = [...up.map((m, i) => [m, i]), ...up.map((m, i) => [m, i]).slice(0, -1).reverse()].filter(x => x[0] != null), ev = [{ m: [low], t: 0, d: seq.length * .42 + .6, soft: true }, ...seq.map(([m], j) => ({ m: [m], t: .3 + j * .42, d: j === seq.length - 1 ? .8 : .4 }))];
    play(ev, () => { stop(); A.draw(); }); busy = what; A.draw();
    const t0 = A.audio().currentTime + .4; anim = setInterval(() => { const j = Math.floor((A.audio().currentTime - t0) / .42); document.querySelectorAll('#sline span').forEach((e, i) => e.classList.toggle('now', seq[j]?.[1] === i)); }, 50);
  }
  async function begin() {
    hush(); stop(); if (!A.mic.on) { await A.micOn(); if (!A.mic.on) return; }
    const N = notes(), up = N.map((n, i) => [n, i]).filter(x => x[0]), seq = [...up, ...up.slice(0, -1).reverse()], map = {}, back = {};
    seq.forEach(([, i], j) => { if (j < up.length) map[i] = j; else back[i] = j; });
    run = { r: newRun(seq.map(([n]) => ({ midis: [n.pitch], bend: n.half ? 1 : n.bend || 0 }))), map, back, P: places(c() ? 'c' : 'd', KEYS.indexOf(c() ? A.key : harp()) - 5) }; res = null; A.draw();
  }
  function end() {
    const r = run.r; stop();
    if (r.at.length < 3 || !r.done) { res = { t: 'You stopped on the way', s: 'Play it once with no hurry, then go again.' }; return A.draw(); }
    const x = result(r), g = gradeRun(x, SPEED), was = lv(id), next = advance(rec(id), g, A.today());
    A.S.skills['m-s' + id] = { ...next, best: Math.max(next.best || 0, g ? x.npm : 0) }; A.keep();
    res = { good: g > 1, t: `${x.npm} notes a minute, ${x.slips || 'no'} slip${x.slips === 1 ? '' : 's'}`, s: `${lv(id) > was ? `New level: ${LEVELS[lv(id)].toLowerCase()}. ` : ''}${x.pause ? 'One change made you pause. Slow down until it goes evenly.' : 'No long pause.'}` }; A.draw();
  }
  function look(an, rate, now) {
    if (!run) return; an.getFloatTimeDomainData(buf); const was = run.r.i, r = run.r.feed(now, analyse(buf, rate, run.P));
    if (r.done || r.stopped) return end();
    if (r.i !== was) document.querySelectorAll('#sline span').forEach((e, i) => e.classList.toggle('now', run.map[i] === r.i || run.back[i] === r.i));
    const s = $('#sstat'), t = r.slips.length ? `${r.slips.length} slip${r.slips.length > 1 ? 's' : ''}. Keep going.` : r.i ? 'Clean so far.' : ''; if (s && t && s.textContent !== t) s.textContent = t;
  }
  function click(d) {
    if (d.sw) { w = d.sw; A.draw(); $(`[data-sw="${w}"]`)?.focus({ preventScroll: true }); }
    else if (d.so) { go(d.so, w); A.go('m-scale'); }
    else if (d.sgo) { const [k, m, h, mode] = d.sgo.split(','); go(k, m, h && KEYS.includes(h) ? h : null, mode ? Math.max(0, top(k).findIndex(s => homeOf(mode, s.pc) === h)) : 0); A.go('m-scale'); scrollTo(0, 0); }
    else if (d.shome) { hush(); stop(); home = d.shome; res = null; A.draw(); $(`[data-shome="${home}"]`)?.focus({ preventScroll: true }); }
    else if (d.sfor || d.suse) { hush(); stop(); const [m, k] = (d.sfor || d.suse).split(','); A.hold(m, k); at = 0; res = null; home = c() ? easyHomes(id, A.key)[0].home : homeOf(A.key, pick().pc); A.draw(); $(d.sfor ? `[data-sfor="${m}"]` : `[data-suse="${d.suse}"]`)?.focus({ preventScroll: true }); }
    else if (d.sat) { hush(); stop(); const h = harp(); at = +d.sat; home = homeOf(h, pick().pc); res = null; A.draw(); $(`[data-sat="${at}"]`)?.focus({ preventScroll: true }); }
    else if (d.shear) hear(d.shear);
    else if ('srun' in d) begin();
    else if ('sstop' in d) { stop(); A.draw(); }
    else return false; return true;
  }
  return { views: { 'm-scales': list, 'm-scale': page }, click, look, stop, music(m) { if (WORLD[m]) w = m; }, hash: () => 'm-scale-' + id, has: k => !!SCALES[k], open: k => { if (k !== id || !home) go(k); else { run = null; busy = ''; } }, init() { go(id); } };
}

// ---- blocks shown inside the two harmonica modes
export function keyBlock(mode, key, suits, harp) {
  const { usual, free } = suits(mode, key, harp), by = {}, homes = {}, c = mode === 'c'; usual.forEach(x => (by[x.w] ??= []).push(x)); free.forEach(x => (homes[x.home] ??= []).push(x));
  const b = (x, w, n) => `<button class="pick" data-sgo="${x.id},${w},${x.home}${c ? '' : ',' + key}">${n}<small> ${c ? '' : x.home + ', '}from ${x.start}${x.slides ? `, ${x.slides} slide` : x.bends ? `, ${x.bends} bend${x.bends > 1 ? 's' : ''}` : ''}</small></button>`;
  return `<h2 style="margin-top:22px">Scales ${c ? `that sit well in ${key}` : `on a ${key} harmonica`}</h2>${usual.length ? `<p>These start on a home note that players of the music really use. Tap a kind of music.</p>${Object.entries(by).map(([w, l]) => `<details class="faq"><summary>${kind(w)}: ${l.length} scale${l.length > 1 ? 's' : ''}</summary><div class="pickw">${l.map(x => b(x, w, x.name)).join('')}</div></details>`).join('')}` : ''}${free.length ? `<h3>${c ? 'With no slide at all' : 'With no bends at all'}</h3>${c ? `<div class="pickw">${free.map(x => b(x, aka(x.id)[0]?.[0] || 'strange', SCALES[x.id][0])).join('')}</div>` : Object.entries(homes).map(([h, l]) => `<details class="faq"><summary>Home note ${h}: ${l.length} scale${l.length > 1 ? 's' : ''}</summary><div class="pickw">${l.map(x => b(x, aka(x.id)[0]?.[0] || 'strange', SCALES[x.id][0])).join('')}</div></details>`).join('')}` : ''}`;
}
export const musicBlock = (w, mode, key) => !WORLD[w] ? '' : `<h3>Scales for this music</h3>${WORLD[w][1] ? `<p>${WORLD[w][1]}</p>` : ''}<div class="pickw">${WORLD[w][2].map(([id, n]) => { const s = mode === 'c' ? easyHomes(id)[0].holes[0] : starts(id)[0].holes[0]; return `<button class="pick" data-sgo="${id},${w}">${n}<small> from ${s}${between(id) ? ', some notes fall between' : ''}</small></button>`; }).join('')}</div>`;

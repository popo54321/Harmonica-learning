// The Goals page, the skill checks, and the daily practice built from them.
// A is what the app lends: the page, the saved progress, sound and microphone.
import { SKILLS, GOALS, LEVELS, RULE, EARNOTES, FASTSPEED, SHAPES, newRun, result, gradeRun, gradeBeat, newSprint, advance, songLevel, fastLine, callLine, earLine, missing, pickToday } from './fluency.js';
import { places } from './notes.js';
import { analyse } from './listen.js';

import { DRILLS } from './theory.js';
// which exercises from the Music section each goal leans on
const MUSIC = { anyone: { jam: 2, harp: 2, bass: 2 }, pop: { home: 1, harp: 1 }, folk: { home: 1, mood: 1 }, blues: { bass: 1, harp: 2 }, classical: { mood: 1 }, ear: { home: 2, steps: 2 }, riffs: { home: 1, steps: 1, scale: 1 }, tune: { home: 1, mood: 1, names: 1 } };

export function goalsUI(A) {
  const { $, esc } = A; let picked = null, K = null, buf = new Float32Array(4096);
  const skills = () => SKILLS[A.inst], id = k => A.inst + '-' + k, rec = k => A.S.skills[id(k)] || {}, lv = k => rec(k).lv || 0;
  const bar = (n, need) => `<span class="lv" role="img" aria-label="${LEVELS[n]}${need ? ', needs ' + LEVELS[need] : ''}">${[1, 2, 3].map(i => `<i class="${n >= i ? 'on' : ''}${need === i ? ' need' : ''}"></i>`).join('')}</span>`;
  const row = (k, need) => `<li class="tl sk"><div><b>${skills()[k].n}</b><span class="soft">${LEVELS[lv(k)]}${need && lv(k) >= need ? '. Ready' : ''}</span></div>${lv(k) ? bar(lv(k)) : '<span></span>'}<button class="open" data-skill="${k}" aria-label="${lv(k) ? 'Practise' : 'Check'}: ${skills()[k].n}">${lv(k) ? 'Practise' : 'Check'}</button></li>`;
  const mlv = k => A.S.skills['m-' + k]?.lv || 0; let shown = null;
  const inOrder = () => { const { anyone, ...rest } = GOALS[A.inst]; return { ...rest, anyone }; }; // the hardest goal goes last
  const ready = g => { const n = Object.keys(GOALS[A.inst][g].need).length; return [n - missing(A.inst, g, lv).length, n]; };

  function goals() {
    const G = inOrder(), g = picked && G[picked] ? picked : A.S.goal[A.inst] || Object.keys(G)[0], x = G[g], [r, n] = ready(g), first = missing(A.inst, g, lv)[0], mine = A.S.goal[A.inst] === g, M = Object.entries(MUSIC[g]), mr = M.filter(([k, need]) => mlv(k) >= need).length; shown = g;
    return `<div class="wrap"><section><h1>What do you want to do?</h1><p>Ticking a step means you did it once. To play with people it has to be smooth, and then happen without thinking. Choose a goal to see how good each skill has to be.</p>
<div class="goals">${Object.entries(G).map(([k, v]) => { const [a, b] = ready(k); return `<button data-goal="${k}" aria-pressed="${k === g}"><b>${v.n}</b><span>${a} of ${b} ready</span><i style="width:${a / b * 100}%"></i></button>`; }).join('')}</div></section></div>
<div class="wrap two"><section><h2>${x.n}</h2><p>${x.say}</p><p class="big2" role="status">${r === n && mr === M.length ? 'You have every skill for this. Go and do it.' : `Harmonica skills ready: ${r} of ${n}. Music skills ready: ${mr} of ${M.length}.`}</p>${g === 'folk' && r === n ? '<p>This gets you ready for a slow session. Full speed is about twice as fast.</p>' : ''}<ul class="steps">${Object.entries(x.need).map(([k, v]) => row(k, v)).join('')}</ul>
<div class="row">${first ? `<button class="go" data-skill="${first[0]}">${lv(first[0]) ? 'Practise' : 'Check'} the next one</button>` : ''}${mine ? '<button class="alt" data-ungoal>Go back to practice by stage</button>' : `<button class="alt" data-setgoal="${g}">Make this my daily practice</button>`}</div>${mine ? '<p class="soft">Your daily practice is built from what this goal still needs.</p>' : ''}</section>
<section><h2>You also need</h2><ul class="why">${x.also.map(t => `<li>${t}</li>`).join('')}</ul><h2 style="margin-top:20px">Ear and music skills for this</h2><ul class="steps">${M.map(([k, need]) => { const l = mlv(k); return `<li class="tl sk"><div><b>${DRILLS[k].n}</b><span class="soft">${LEVELS[l]}${l >= need ? '. Ready' : ''}</span></div>${l ? bar(l) : '<span></span>'}<button class="open" data-mdrill="${k}" aria-label="Open ${DRILLS[k].n}">Open</button></li>`; }).join('')}</ul><p class="soft">Open a skill to see what each level needs.</p>
<h2 style="margin-top:20px">Your other skills</h2><ul class="steps">${Object.keys(skills()).filter(k => !x.need[k]).map(k => row(k)).join('')}</ul></section></div>`;
  }

  // ---- one skill
  const item = t => { const P = places(A.inst, A.off()), dir = t.match(/[↑↓]/)[0], bend = (t.match(/′/g) || []).length, n = t.match(/^\d+/)[0], h = n.length > 2 ? [...n].map(Number) : [+n]; return { t, bend, midis: h.map(x => P.find(p => p.hole === x && p.dir === dir && (p.bend || 0) === bend && !!p.slide === t.includes('*')).midi) }; };
  const show = t => t.replace('*', '') + (t.includes('*') ? '<small>slide</small>' : '');
  function open(k, part = null) { A.stopAll(); K = { k, part, phase: 'ready', n: 0, res: null, left: part == null ? 0 : A.plan()[part][1] * 60 }; next(); A.go('skill'); }
  function next(line) {
    const s = skills()[K.k]; clearInterval(K.timer); K.n++; K.run = null; K.phase = 'ready'; K.custom = !!line; K.quiet = false;
    if (line) K.line = line;
    else if (s.lines) K.line = s.lines[(K.n + (rec(K.k).days || []).length) % s.lines.length].split(' ');
    else if (s.kind === 'call') K.line = callLine(A.inst);
    else if (s.kind === 'beat') K.line = Array.from({ length: 17 }, (_, i) => s.pair[i % 2]);
    else if (s.kind === 'fast') { K.speed = K.speed || Math.max(60, rec(K.k).best || 0); K.line = fastLine(A.inst); }
    else if (s.kind === 'ear') { K.round = K.round || { at: 0, ok: 0, tries: 0 }; K.line = earLine(A.inst, EARNOTES[Math.min(3, lv(K.k) + 1)]); }
    K.items = K.line?.map(item);
  }
  function arm() { K.run = newRun(K.items); K.phase = 'go'; }
  function save(k, grade, extra = {}) {
    const was = lv(k); A.S.skills[id(k)] = { ...advance(rec(k), grade, A.today(), k === 'ear' ? 2 : 3), ...extra }; const r = rec(k); extra.best = Math.max(r.best || 0, extra.best || 0); r.best = extra.best;
    if (!A.S.days[A.inst].includes(A.today())) A.S.days[A.inst].push(A.today());
    A.keep(); return lv(k) > was ? `New level: ${LEVELS[lv(k)].toLowerCase()}.` : '';
  }
  const togo = () => { const r = rec(K.k), l = r.lv || 0, need = K.k === 'ear' ? 2 : 3; return l < 2 ? r.streak ? `${need - r.streak} more smooth ${need - r.streak > 1 ? 'goes' : 'go'} in a row for “Smooth”.` : '' : l < 3 && r.days?.length ? `Fast enough on ${r.days.length} of 3 days for “Without thinking”.` : ''; };

  async function start() {
    const s = skills()[K.k]; if (!A.mic.on) { await A.micOn(); if (!A.mic.on) return; }
    if (s.kind === 'ear') { K.phase = 'play'; sing(); return; }
    if (s.kind === 'beat') { const ac = A.audio(), b = 60 / 80, t0 = ac.currentTime + .3; for (let i = 0; i < 4; i++) A.click(t0 + i * b, i === 0); K.beat = b; K.t0 = t0; arm(); A.draw(); pulse(t0, b, -4); return; }
    if (s.kind === 'fast') { const ac = A.audio(), b = 60 / K.speed, big = Math.max(b, .5), t0 = ac.currentTime + .3; for (let i = 0; i < 4; i++) A.click(t0 + i * big, i === 0); K.slot = b; K.run = newSprint(K.items, b, t0 + 4 * big, K.only || 1); K.phase = 'go'; K.count = [t0, big]; A.draw(); return; }
    arm(); A.draw();
  }
  function pulse(t0, b) { clearInterval(K.timer); K.timer = setInterval(() => { const e = $('#beat'); if (!e || K.phase !== 'go') return clearInterval(K.timer); const n = Math.floor((A.audio().currentTime - t0) / b); e.textContent = n < 0 ? '' : n < 4 ? n + 1 : 'Play'; }, 40); }
  function sing() { const ac = A.audio(), t = ac.currentTime + .15; K.items.forEach((x, i) => A.tone(x.midis[0], t + i * .55, .5)); K.run = newRun(K.items); K.phase = 'go'; K.said = 'Listen'; A.draw(); }

  // called about 30 times a second while the microphone is on
  function look(an, rate, now, silentUntil) {
    if (!K || !K.items || !['go', 'done'].includes(K.phase)) return; const s = skills()[K.k];
    if (s.kind !== 'fast' && now < silentUntil + .12) return;
    an.getFloatTimeDomainData(buf); const h = now < silentUntil + .12 ? null : analyse(buf, rate, places(A.inst, A.off()));
    if (K.phase === 'done') { // hands free: a rest, then the first note, starts the next go
      if (!h) K.rest = (K.rest || 0) + 1; else if (K.rest > 12 && s.kind !== 'ear' && s.kind !== 'fast' && s.kind !== 'beat') { const r = newRun(K.items); r.feed(now, h); K.probe = K.probe || r; K.probe.feed(now, h); if (K.probe.i) { K.run = K.probe; K.probe = null; K.phase = 'go'; A.draw(); } }
      return;
    }
    if (s.kind === 'fast') { K.run.feed(now, h); const n = K.run.now; if (n !== K.last) { K.last = n; const [t0, big] = K.count, c = Math.floor((now - t0) / big); $('#beat') && ($('#beat').textContent = n >= 0 ? '' : c < 0 ? '' : c < 4 ? c + 1 : ''); paintRun(); } else if (n < 0) { const c = Math.floor((now - K.count[0]) / K.count[1]); $('#beat') && ($('#beat').textContent = c < 0 ? '' : Math.min(4, c + 1)); } if (K.run.done) finish(); return; }
    const r = K.run.feed(now, h); K.run = r;
    if (r.hit || r.slips.length !== K.seen) { K.seen = r.slips.length; paintRun(); }
    if (s.kind === 'ear' && r.slips.length) { K.round.tries++; K.run = null; K.phase = 'wait'; K.said = 'Not that one. Listen again'; A.draw(); const me = K; setTimeout(() => { if (K !== me || K.phase !== 'wait' || A.view !== 'skill') return; if (K.round.tries >= [3, 3, 1, 1][lv(K.k)] ) phraseDone(false); else sing(); }, 900); return; }
    if (r.done || r.stopped) finish();
  }
  function phraseDone(ok) {
    const R = K.round; R.at++; if (ok) R.ok++; R.tries = 0;
    if (R.at < 5) { K.said = ok ? 'Right' : `It was ${K.line.join(' ')}`; K.phase = 'wait'; A.draw(); const me = K; setTimeout(() => { if (K !== me || A.view !== 'skill' || !A.mic.on) return; next(); K.phase = 'play'; sing(); }, ok ? 900 : 2600); return; }
    const goal = Math.min(3, lv('ear') + 1), up = save('ear', R.ok >= 4 ? goal : 0); K.res = { good: R.ok >= 4, t: `${R.ok} of 5 copied`, s: [up, R.ok >= 4 ? togo() : 'You need 4. Sing the notes back before you play them.'].filter(Boolean).join(' ') }; K.round = null; next(); K.phase = 'done'; A.draw();
  }
  function finish() {
    const s = skills()[K.k], r = K.run; K.rest = 0; K.probe = null; K.seen = 0; K.fix = null;
    if (s.kind === 'ear') return r.stopped ? (K.round.tries++, sing()) : phraseDone(true);
    if (s.kind === 'fast') {
      const sc = r.score(), ok = sc >= .8, sp = K.speed, full = !K.only || K.only === 1, up = full ? save('fast', ok ? FASTSPEED.filter(x => x && sp >= x).length : 0, { best: ok ? sp : 0 }) : '';
      K.speed = Math.max(40, sp + (ok ? 10 : sc < .6 ? -10 : -5)); K.res = { good: ok, t: `${Math.round(sc * 100)}% of the notes, at ${sp} a minute`, s: [up, ok ? `Next line at ${K.speed}.` : `You need 80%. Next line at ${K.speed}.`, full ? togo() : ''].filter(Boolean).join(' '), marks: K.line.map((t, i) => [t, r.got[i], full || i % K.only === 0]) }; next(); K.phase = 'done'; A.draw(); return;
    }
    if (r.stopped || r.at.length < 3) { const at = K.line[r.i]; K.res = { t: 'You stopped before ' + at, s: 'Play it once with no hurry. Then go again from the start.' }; if (!K.custom && rec(K.k).streak) save(K.k, 0); K.fix = r.i ? [K.line[r.i - 1], at] : null; const l = K.line; next(l); K.custom = false; K.phase = 'done'; A.draw(); return; }
    const x = result(r);
    if (s.kind === 'beat') { const g = gradeBeat(x.gaps, K.beat, x.slips), up = save('beat', g.grade); K.res = { good: g.grade > 1, t: `Off by ${Math.round(g.off * 100)}% of a beat`, s: [up, Math.abs(g.drift) > .04 ? g.drift < 0 ? 'You speeded up. Most people do. Tap your foot through it.' : 'You slowed down. Tap your foot through it.' : 'Your speed held steady.', togo()].filter(Boolean).join(' ') }; next(); K.phase = 'done'; A.draw(); return; }
    const g = gradeRun(x, s.speed), up = K.custom ? '' : save(K.k, g, { best: g ? x.npm : 0 }), slip = r.slips[0], two = x.two ? `${x.two} time${x.two > 1 ? 's' : ''} two holes sounded.` : '';
    const where = x.pause ? [K.line[x.pause.i], K.line[x.pause.i + 1]] : slip ? [K.line[slip.i - 1], K.line[slip.i]] : null;
    K.res = { good: g > 1, t: `${x.npm} notes a minute, ${x.slips || 'no'} slip${x.slips === 1 ? '' : 's'}`, s: [up, x.pause ? `Longest pause: from ${where[0]} to ${where[1]}, ${x.pause.sec.toFixed(1)} seconds.` : slip ? `First slip: going to ${where[1]}.` : 'No long pause.', two, g < 2 && !x.pause && x.slips < 2 && x.npm < s.speed[0] ? `Smooth starts at ${s.speed[0]}.` : '', K.custom ? '' : togo()].filter(Boolean).join(' ') };
    K.fix = where && where[0] !== where[1] ? where : null; next(); K.phase = 'done'; A.draw();
  }
  function paintRun() {
    const r = K.run, s = skills()[K.k]; if (!r) return;
    document.querySelectorAll('#line span').forEach((e, i) => { const fast = s.kind === 'fast', cur = fast ? r.now === i : r.i === i; e.classList.toggle('now', cur); e.classList.toggle('hit', fast ? r.got[i] : i < r.i); e.classList.toggle('miss', fast && i < r.now && !r.got[i] && i % (K.only || 1) === 0); if (cur && e.offsetTop) e.scrollIntoView({ block: 'nearest', behavior: 'auto' }); });
    const c = $('#called'); if (c && K.line[r.i]) c.innerHTML = show(K.line[r.i]) + `<small>${r.i + 1} of ${K.line.length}</small>`;
    const n = $('#slips'); if (n) n.textContent = s.kind === 'fast' ? '' : r.slips.length ? `${r.slips.length} slip${r.slips.length > 1 ? 's' : ''}. ${r.slips.at(-1).two ? 'Two holes sounded.' : 'Wrong note.'} Keep going.` : 'Clean so far.';
  }
  const HOW = {
    run: 'Play the whole line at your own speed. If you slip, keep going. The app times each note and finds where you hesitate.', call: 'A hole appears. Play it, and the next one appears.', chord: 'Play the whole line. Let all the holes in each chord sound.',
    beat: 'You hear four clicks. Then they stop, and you carry on: one note on every beat, changing between the two holes.', ear: 'The app plays a few notes. The first hole is shown. Copy them with no other help. If you miss, it plays again.',
    fast: 'You see a line you have never played, and get four clicks. Then it runs, with or without you. One go only. Missed a note? Jump to the next one and stay with it.',
  };
  function skill() {
    const s = skills()[K.k], l = lv(K.k), r = rec(K.k), rules = RULE[s.kind](s), res = K.res, busy = K.phase === 'go' || K.phase === 'wait' || K.phase === 'play', part = K.part != null; let h = '';
    if (s.kind === 'songs') { const L = r.list?.length ? r.list : [{ n: '', lv: 1 }]; h = `<p>Write each song you can play. Be honest: nobody sees this but you.</p><ul class="songs">${L.map((x, i) => `<li><label>Song name<input type="text" id="kn${i}" data-ks="${i}" value="${esc(x.n)}" placeholder="Write the name here"></label><div class="pickw" role="group" aria-label="How well">${['Once through', 'Without stopping', 'Any time'].map((t, j) => `<button class="pick" data-kl="${i},${j + 1}" aria-pressed="${x.lv === j + 1}">${t}</button>`).join('')}</div></li>`).join('')}</ul><div class="row"><button class="alt" data-kadd>Add a song</button></div>`; }
    else if (s.kind === 'self') h = `<p>The app can’t judge this one, so you do. Tick what you have done.</p><ul class="steps">${s.say.map((t, i) => `<li><button data-self="${i + 1}" aria-pressed="${l > i}">${A.tick}<span><b>${LEVELS[i + 1]}</b><span class="soft">${t}</span></span><span></span></button></li>`).join('')}</ul><div class="row">${s.track ? `<button class="go" data-back>${A.playing ? 'Stop the track' : 'Play a track'}</button><button class="alt" data-go="tools">Choose another track</button>` : `<button class="go" data-lesson="song">How to find the notes</button>`}</div>`;
    else {
      const line = s.kind === 'call' ? `<div class="big" id="called">${busy ? show(K.line[K.run?.i || 0]) : '?'}<small>${busy ? (K.run?.i || 0) + 1 : 1} of ${K.line.length}</small></div>` : s.kind === 'ear' ? `<div class="big">${show(K.line[0])}<small>${busy ? K.said || 'Listen' : 'The first note'}. Phrase ${(K.round?.at || 0) + 1} of 5, ${K.line.length} notes</small></div><div class="tab" id="line">${K.line.map((t, i) => `<span>${i ? '?' : show(t)}</span>`).join('')}</div>` : s.kind === 'beat' ? `<div class="big">${s.pair.join(' ')}<small>One note on every beat, 16 beats</small></div>` : `<div class="tab ${s.kind === 'fast' ? 'four' : ''}" id="line">${K.line.map((t, i) => `<span class="${K.only > 1 && i % K.only ? 'dim' : ''}">${show(t)}</span>`).join('')}</div>`;
      h = `${res && !busy ? `<div class="say ${res.good ? 'good' : ''}" role="status"><b>${res.t}</b><span>${res.s}</span>${res.marks ? `<span class="marks">${res.marks.map(([t, ok, on]) => `<i class="${!on ? '' : ok ? 'y' : 'n'}">${t.replace('*', ' slide')}</i>`).join(' ')}</span>` : ''}</div>${K.fix ? `<div class="row"><button class="alt" data-fix>Practise only ${K.fix.join(' to ')}</button></div>` : ''}<h2>${K.custom ? 'Just this change' : 'Next go'}</h2>` : busy ? '' : `<p>${HOW[s.kind]}</p>`}
${s.kind === 'fast' ? `<p><b>Speed: ${K.speed} notes a minute</b></p>` : ''}${busy ? '<p class="count" id="beat" aria-hidden="true"></p>' : ''}${line}${busy ? '<p id="slips" class="soft"></p>' : ''}
<div class="row">${busy ? '<button class="alt" data-kstop>Stop</button>' : `<button class="go" data-kstart>${K.phase === 'done' && A.mic.on ? 'Go again' : 'Start'}</button>`}${s.kind === 'ear' && K.phase === 'go' ? '<button class="alt" data-kagain>Hear it again</button>' : ''}${['run', 'chord'].includes(s.kind) && !busy ? '<button class="alt" data-khear>Hear it</button>' : ''}${K.custom && !busy ? '<button class="alt" data-kwhole>Back to whole lines</button>' : ''}</div>
${K.phase === 'done' && A.mic.on && ['run', 'call', 'chord'].includes(s.kind) ? `<p class="soft">Hands full? Wait a moment, then play ${s.kind === 'call' ? 'or press Go again' : K.line[0] + ' to go again'}.</p>` : ''}
${s.kind === 'fast' ? fastHelp(busy) : ''}`;
    }
    return `<div class="wrap two"><section><div class="row"><button class="alt" data-go="${part ? 'today' : 'goals'}">${part ? 'Leave practice' : 'Back to goals'}</button>${part ? `<span class="soft">Part ${K.part + 1} of 5, about ${A.plan()[K.part][1]} minutes</span><button class="alt" data-kdone>Done, next part</button>` : ''}</div><h1>${s.n}</h1>${h}</section>
<section><h2>Your level: ${LEVELS[l].toLowerCase()}</h2>${wants()}${r.best ? `<p>Best so far: ${r.best} notes a minute.</p>` : ''}<ol class="levels">${rules.map((t, i) => `<li class="${l > i ? 'on' : l === i ? 'next' : ''}"><b>${LEVELS[i + 1]}</b><span>${t}</span></li>`).join('')}</ol><p>${s.why}</p>${K.k === 'bend' ? '<div class="row"><button class="alt" data-lesson="bending">How to bend</button></div>' : ''}${!['songs', 'self'].includes(s.kind) ? `<details class="faq"><summary>I can’t use the microphone</summary><p>Judge it yourself, honestly.</p><div class="pickw">${LEVELS.map((t, i) => `<button class="pick" data-klv="${i}" aria-pressed="${l === i}">${t}</button>`).join('')}</div></details>` : ''}</section></div>`;
  }
  // what the chosen goal asks of this skill, shown only here
  const wants = () => { const g = A.S.goal[A.inst] || shown, need = g && GOALS[A.inst][g]?.need[K.k]; return need ? `<p>For “${GOALS[A.inst][g].n}” you need: <b>${LEVELS[need].toLowerCase()}</b>.</p>` : ''; };
  const fastHelp = busy => busy ? '' : `<div class="row"><button class="pick" data-only="1" aria-pressed="${(K.only || 1) === 1}">Every note</button><button class="pick" data-only="4" aria-pressed="${K.only === 4}">First of every four</button></div>
<h2>How to get fast on the spot</h2><ol class="why"><li><b>Keep going.</b> A missed note is small. A stop loses the band. Drop notes, never the beat.</li><li><b>Start with the first of every four.</b> Play only those at full speed, then fill in the rest. In a real fast song, do the same: long notes first.</li><li><b>See groups, not single notes.</b> Nearly every fast tune is made of the shapes below. Good readers take in several notes at once and look ahead.</li><li><b>Look one group ahead</b> of the one you are playing.</li><li><b>Never repeat a line.</b> The second go is memory. The first go is the skill you want.</li><li><b>Small and light.</b> Less breath, loose lips, tiny movements. Speed fails first where you squeeze.</li></ol>
<h3>The shapes</h3><p>Learn these until you don’t have to think. Tap one to practise it.</p><div class="play">${SHAPES.map(([n, s], i) => `<button data-shape="${i}"><b>${s.map(x => shapeRow()[x]).join(' ')}</b>${n}</button>`).join('')}</div>`;
  const shapeRow = () => A.inst === 'c' ? ['5↑', '5↓', '6↑', '6↓', '7↑'] : ['4↑', '4↓', '5↑', '5↓', '6↑'];

  function click(d) {
    if (d.goal) { picked = d.goal; A.draw(); $(`[data-goal="${d.goal}"]`)?.focus({ preventScroll: true }); }
    else if (d.setgoal) { A.S.goal[A.inst] = d.setgoal; A.replan(); A.say('Daily practice now works towards: ' + GOALS[A.inst][d.setgoal].n + (A.behind() ? '. It starts tomorrow, because you have begun today’s.' : '.')); A.draw(); }
    else if ('ungoal' in d) { A.S.goal[A.inst] = null; A.replan(); A.draw(); }
    else if (d.skill) open(d.skill);
    else if ('kstart' in d) start();
    else if ('kstop' in d) { A.stopAll(); K.round = null; const l = K.line; next(['run', 'chord'].includes(skills()[K.k].kind) && K.custom ? l : undefined); A.draw(); }
    else if ('kagain' in d) sing();
    else if ('khear' in d) { const ac = A.audio(); K.items.forEach((x, i) => x.midis.forEach(m => A.tone(m, ac.currentTime + .05 + i * .4, .36))); }
    else if ('fix' in d) { const f = K.fix; next(Array.from({ length: 10 }, (_, i) => f[i % 2])); K.res = null; K.fix = null; if (A.mic.on) { arm(); } A.draw(); }
    else if ('kwhole' in d) { next(); K.res = null; A.draw(); }
    else if (d.only) { K.only = +d.only; A.draw(); $(`[data-only="${d.only}"]`)?.focus(); }
    else if (d.shape) { const s = SHAPES[+d.shape][1].map(x => shapeRow()[x]), a = s[0] === s.at(-1) ? s.slice(0, -1) : s; const c = K.part; K = { ...K, k: 'move', part: c, res: null, fix: null }; next([...a, ...a, ...a, ...a]); A.draw(); scrollTo(0, 0); }
    else if (d.self) { const n = +d.self, r = rec(K.k); A.S.skills[id(K.k)] = { ...advance(r, 0, A.today()), lv: (r.lv || 0) === n ? n - 1 : n }; A.keep(); A.draw(); }
    else if (d.klv) { A.S.skills[id(K.k)] = { ...advance(rec(K.k), 0, A.today()), lv: +d.klv }; A.keep(); A.draw(); }
    else if (d.kl) { const [i, n] = d.kl.split(',').map(Number); list()[i].lv = n; songsSave(); A.draw(); }
    else if ('kadd' in d) { list().push({ n: '', lv: 1 }); songsSave(); A.draw(); $(`#kn${list().length - 1}`)?.focus(); }
    else if ('kdone' in d) A.partDone(K.part);
    else return false; return true;
  }
  const list = () => { const k = id('songs'); A.S.skills[k] = { lv: 0, streak: 0, days: [], best: 0, ...A.S.skills[k] }; A.S.skills[k].list = A.S.skills[k].list?.length ? A.S.skills[k].list : [{ n: '', lv: 1 }]; return A.S.skills[k].list; };
  const songsSave = () => { const l = list(); A.S.skills[id('songs')].lv = songLevel(l); A.keep(); };
  return {
    goals, skill, click, look, open, ready, name: g => GOALS[A.inst][g]?.n, current: () => K && A.inst + '-' + K.k, reset() { if (K) clearInterval(K.timer); }, has: k => !!skills()[k],
    typed(i, v) { list()[i].n = v; songsSave(); },
    extra: goal => { const e = Object.entries(MUSIC[goal] || {}).sort((a, b) => (mlv(a[0]) - a[1]) - (mlv(b[0]) - b[1]))[0]; return e && mlv(e[0]) < e[1] ? [e[0], DRILLS[e[0]].n] : null; },
    today: (goal, turn) => pickToday(A.inst, goal, lv, turn), part: k => [skills()[k].n, 5, skills()[k].why.replace(/\.$/, ''), [], k],
  };
}

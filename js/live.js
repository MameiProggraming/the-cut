/* Live session mode: the warm-up, then one move full-screen, sets as large tap marks, the rest timer as a film
   leader counting down to the next set, the next move previewed, the screen kept awake. Paired moves alternate
   (A1, rest, A2, rest, A1 again); the back routine closes every session with press-and-release holds run by
   the leader. Nothing is saved but the last weight and whether every set reached the top of the range. */
import { h, add, $, qs, qsa, t, tr, ex, exName, weekNo, dow, CHECK, bus, toast, sound, SESSIONS, BACK, ALTS, plan, restOf, pairOf, phaseOf } from './core.js';
import { lifts, today as day, week as wk, weights, ymd } from './store.js';
import { openLayer, closeTop } from './sheet.js';
import { play } from './figure.js';
import { moveEx, repsText, loadLabel, loadUnit, loadStep, sessName, sessLabel, openExercise, blkLabel, topRep, nextStep, suggestion } from './train.js';
import { WARMUP, RULES } from './data/program.js';
import { shareCanvas } from './card.js';
import { watchChip, watchMini, filmsOf, NOTE } from './video.js';

const PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>', MINUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>';
let lock = null, redraw = null;
bus.on('today', () => { if (redraw) redraw(); });
async function wake(on) {
  try {
    if (on && 'wakeLock' in navigator) { lock = await navigator.wakeLock.request('screen'); }
    else if (!on && lock) { await lock.release(); lock = null; }
  } catch (e) { lock = null; }
}
/* The "Watch how" chip sits in the top bar beside End, and changes with the move */
function chip(st, e) { const r = st.layer && qs('.lbar-r', st.layer); if (r) r.replaceChildren(...[e ? watchChip(e) : null].filter(Boolean)); }
/* Floor moves (mobility and the back routine) run on taps and holds, with no weight and no rest */
const isFloor = (s, m, e) => !!(s.mob || m.br || (e && e.kind === 'mobility'));
const left = (st, k) => st.sets[k].some(v => !v);
/* What comes after this move: its partner while the pair still has sets, then the next unfinished move */
function upNext(s, st, i) {
  const p = pairOf(s.moves, i);
  if (p >= 0 && left(st, p)) return p;
  for (let k = Math.max(i, p) + 1; k < s.moves.length; k++) if (left(st, k)) return k;
  for (let k = 0; k < s.moves.length; k++) if (k !== i && k !== p && left(st, k)) return k;
  return -1;
}
/* After a set: the partner if it is behind, this move again if it has sets left, otherwise the next block */
function afterSet(s, st, i) {
  const p = pairOf(s.moves, i), dn = (k) => st.sets[k].filter(Boolean).length;
  /* Strict alternation: the partner goes next while it is behind, or level and first in the pair (A1 before A2) */
  if (p >= 0 && left(st, p) && (dn(p) < dn(i) || (dn(p) === dn(i) && p < i) || !left(st, i))) return p;
  if (left(st, i)) return i;
  return upNext(s, st, i);
}
function effort(s, m, e) {
  const ph = s.phase || phaseOf(ymd());
  if (isFloor(s, m, e)) return null;
  if (e.kind === 'power') return t('Fast and crisp, full rest');
  if (ph.id === 'learn') return t('Stop 3–4 reps short');
  if (ph.id === 'light' || ph.id === 'check') return t('Light week: easy weights');
  return e.kind === 'isolation' ? t('Stop 1–2 reps short') : t('Stop 2–3 reps short');
}

export function startLive(s0) {
  const s = s0 && s0.phase ? s0 : plan(s0);
  const phone = $('phone');
  const gym = !s.mob;
  const state = { i: 0, sets: s.moves.map(m => new Array(m.sets * (isFloor(s, m, ex(m.ex)) && m.per && !m.pulse ? 2 : 1)).fill(false)), t0: Date.now(), timer: null, stopFig: () => {}, layer: null };
  const first = state.sets.findIndex(x => x.some(v => !v));
  state.i = gym && first === 0 ? -1 : Math.max(0, first);
  const onVis = () => { if (document.visibilityState === 'visible' && phone.classList.contains('live-on')) wake(true); };
  openLayer({ cls: 'live' + (s.mob ? '.mobl' : ''), label: s.back ? t('Back routine, live') : s.mob ? t('Mobility {s}, live', { s: s.id }) : t('Session {s}, live', { s: s.id }), closeText: t('End'),
    onClose: () => { redraw = null; state.stopFig(); clearInterval(state.timer); wake(false); phone.classList.remove('live-on'); document.removeEventListener('visibilitychange', onVis); bus.emit('today'); },
    build: (b, layer) => {
      state.layer = layer;
      layer.style.setProperty('--li', s.light); layer.style.setProperty('--lic', s.lic);
      phone.classList.add('live-on');
      wake(true); document.addEventListener('visibilitychange', onVis);
      draw(b, s, state);
      redraw = () => { if (state.i >= 0 && !qs('.leader.on', b) && !qs('.fin', b)) { const k = moveEx(s, state.i).id; if (k !== state.ex) draw(b, s, state); } };
    } });
}

/* The warm-up: eight minutes, ticked off by tapping, never in the way */
function drawWarm(b, s, st) {
  const go = () => { st.i = Math.max(0, st.sets.findIndex(x => x.some(v => !v))); draw(b, s, st); };
  chip(st, null);
  const items = WARMUP.map(w => h('div.wur', null, h('button.wu', { type: 'button', 'aria-pressed': 'false', onclick: (ev) => { const on = ev.currentTarget.getAttribute('aria-pressed') !== 'true'; ev.currentTarget.setAttribute('aria-pressed', String(on)); sound('click'); } },
    h('span', { html: CHECK }), h('span.wt', { text: t(w.text) }), h('span.num', { text: t(w.dose) })),
    w.video ? watchMini(w.video, t(w.text)) : h('span.wmini', null, h('span.wthumb.none'))));
  add(b, h('div.lv.lvwarm', null,
    h('div.lvbg', null, h('img', { src: 'art/gym-p0.webp', alt: '' })),
    h('div.lvprog', null, h('i.now'), ...s.moves.map(m => h('i' + (m.br ? '.br' : '')))),
    h('div.lvhead', null,
      h('span.lab', { text: sessLabel(s) + '  ·  ' + t('Before the first set') }),
      h('h2', { text: t('Warm-up') }),
      h('div.meta', null, h('span.num', { text: '8 min' }), h('span.lab', { text: t('Easy, then build') }))),
    h('div.wul', null, ...items),
    h('p.wurule', null, h('span', { text: tr('rules', 'back', 'v', RULES.back) }), ' ', h('span', { text: t(NOTE) })),
    h('div.lvacts', null, h('button.ghost', { type: 'button', text: t('Skip'), onclick: go }), h('button.go', { type: 'button', html: '<span>' + t('First move') + '</span>', onclick: go }))));
}

function draw(b, s, st) {
  st.stopFig();
  b.innerHTML = '';
  if (st.i < 0) { drawWarm(b, s, st); return; }
  const m = s.moves[st.i], e = moveEx(s, st.i), sets = st.sets[st.i];
  st.ex = e.id;
  chip(st, e);
  const floor = isFloor(s, m, e), inBr = m.br && !s.back;
  if (st.layer) { st.layer.style.setProperty('--li', inBr ? BACK.light : s.light); st.layer.style.setProperty('--lic', inBr ? BACK.lic : s.lic); }
  const lw = lifts.get(e.id);
  let kg = lw && lw.kg != null ? lw.kg : null;
  const prog = h('div.lvprog', null, s.mob ? null : h('i.done'), ...s.moves.map((x, n) => h('i' + (st.sets[n].every(Boolean) ? '.done' : n === st.i ? '.now' : '') + (x.br && !s.back ? '.br' : ''))));
  const fig = h('div.lvfig');
  const cues = tr('exercises', e.id, 'cues', e.cues); let ci = 0;
  const cue = h('button.lvcue', { type: 'button', 'aria-label': t('Next cue'), text: cues[0], onclick: () => { ci = (ci + 1) % cues.length; cue.textContent = cues[ci]; } });
  const two = floor && m.per && !m.pulse;
  const side = (n) => !two ? null : m.sides ? t(m.sides[n % 2]) : n % 2 ? t('Right') : t('Left');
  const sideName = (n) => m.sides ? t(m.sides[n % 2]) : n % 2 ? t('Right side') : t('Left side');
  const round = (n) => two ? Math.floor(n / 2) + 1 : n + 1;
  const markLab = (n) => floor ? (side(n) || (m.hold ? t('seconds') : m.pulse ? t('round') : t('set'))) : t('set');
  const setBtns = sets.map((on, n) => h('button.set', { type: 'button', 'aria-pressed': String(on),
    'aria-label': (floor && m.hold ? t('Hold {n} of {of}', { n: n + 1, of: sets.length }) : t('Set {n} of {of}', { n: n + 1, of: sets.length })) + (side(n) ? ', ' + side(n) : ''),
    html: '<span class="num">' + (floor && m.hold ? m.hold : round(n)) + '</span><span class="lab">' + markLab(n) + '</span>' + CHECK, onclick: () => tapSet(n) }));
  const val = h('span.num', { html: kg == null ? '–' : loadLabel(e, kg).replace(' kg', '<small> kg</small>') });
  const vlab = h('span.lab', { text: kg == null ? t('Tap + to set the weight') : t('Last lifted, {u}', { u: loadUnit(e) }) });
  const sug = !floor ? suggestion(e, m) : null;
  const sugEl = sug ? h('span.lab.up', { text: t('Every set reached {r} last time. Try {w}.', { r: topRep(m), w: loadLabel(e, sug.to) }) }) : null;
  const bump = (d) => {
    kg = Math.max(0, Math.round(((kg == null ? (e.load === 'each' ? 10 : e.load === 'body' ? 0 : 20) - d : kg) + d) * 10) / 10);
    lifts.set(e.id, kg); val.innerHTML = loadLabel(e, kg).replace(' kg', '<small> kg</small>'); vlab.textContent = t('Last lifted, {u}', { u: loadUnit(e) }); sound('click');
    if (sugEl) sugEl.remove();
    if (topB) topB.setAttribute('aria-pressed', 'false');
  };
  /* Double progression: in the build and push weeks, a tap records that every set reached the top of the range */
  const ph = s.phase || phaseOf(ymd()), topR = topRep(m);
  const canTop = !floor && e.load !== 'none' && e.kind !== 'power' && topR != null && ['build', 'push', 'after'].includes(ph.id);
  const topB = canTop ? h('button.lvtop', { type: 'button', 'aria-pressed': String(!!(lw && lw.top && lw.date === ymd())), html: CHECK + '<span>' + t('Every set reached {r}', { r: topR }) + '</span>', onclick: (ev) => {
    const on = ev.currentTarget.getAttribute('aria-pressed') !== 'true';
    lifts.top(e.id, on); ev.currentTarget.setAttribute('aria-pressed', String(on)); sound('click');
    const k = lifts.get(e.id).kg, stp = k != null ? nextStep(e, k) : null;
    if (on && stp) toast(t('Next time: {w}.', { w: loadLabel(e, Math.max(0, Math.round((k + stp) * 10) / 10)) }));
  } }) : null;
  const nx = upNext(s, st, st.i);
  const allDone = sets.every(Boolean);
  const go = (k) => { st.i = k; draw(b, s, st); };
  const nextBtn = h('button.go', { type: 'button', 'aria-pressed': String(allDone), html: '<span>' + (nx < 0 ? t('Finish') : t('Next move')) + '</span>', onclick: () => { if (nx < 0) finish(b, s, st); else go(nx); } });
  const leader = buildLeader(b, s, st);
  const pIdx = pairOf(s.moves, st.i);
  const tag = !floor && m.blk ? (pIdx >= 0 ? m.blk + ' · ' + t('paired with {b}', { b: s.moves[pIdx].blk }) : m.blk === 'X' ? t('Core') : m.power || m.blk[0] === 'P' ? t('Power block') : blkLabel(m)) : inBr ? t('Back routine') : null;
  const restLab = floor ? (m.hold ? t('Tap a mark to start the hold') : m.pulse ? t('Tap a round: the timer calls press and release') : t('Slow reps')) : pIdx >= 0 ? (m.power ? t('Rest {n} s, then {b}', { n: restOf(m, e), b: s.moves[pIdx].blk }) : t('Rest 45–60 s, then {b}', { b: s.moves[pIdx].blk })) : restOf(m, e) >= 120 ? t('Rest {n} min', { n: restOf(m, e) / 60 }) : t('Rest {n} s', { n: restOf(m, e) });
  const eff = effort(s, m, e);
  const count = s.moves.filter(x => !!x.br === !!m.br || s.back).length, pos = s.moves.slice(0, st.i + 1).filter(x => !!x.br === !!m.br || s.back).length;
  add(b,
    h('div.lv', null,
      h('div.lvbg', null, h('img', { src: 'art/gym-p0.webp', alt: '' })),
      prog,
      h('div.lvhead', null,
        h('span.lab', { text: (inBr ? t('Back routine') : sessLabel(s)) + '  ·  ' + t('{n} of {of}', { n: pos, of: count }) + (tag && !inBr ? '  ·  ' + tag : '') }),
        h('h2', { text: exName(e) }),
        h('div.meta', null, h('span.num', { text: repsText(m, true) }), h('span.lab', { text: restLab }), eff ? h('span.lab', { text: eff }) : null, m.hint && e.id === m.ex ? h('span.lab', { text: t(m.hint) }) : null)),
      fig, h('div.lvcuew', null, cue, filmsOf(e).length ? h('p.lvwnote', { text: t(NOTE) }) : null),
      h('div.lvsets', null, ...setBtns),
      floor || e.load === 'none' ? null : h('div.lvweight', null, h('button', { type: 'button', 'aria-label': t('Less weight'), html: MINUS, onclick: () => bump(-loadStep(e)) }), h('div.v', null, val, vlab, sugEl, topB), h('button', { type: 'button', 'aria-label': t('More weight'), html: PLUS, onclick: () => bump(loadStep(e)) })),
      nx >= 0 ? h('button.lvnext', { type: 'button', onclick: () => go(nx) }, h('span.lab', { text: s.moves[nx].br && !m.br && !s.back ? t('Then the back routine') : pIdx === nx ? t('Then {b}', { b: s.moves[nx].blk }) : t('Next') }), h('b', { text: exName(moveEx(s, nx)) }), h('span.num', { text: repsText(s.moves[nx]) })) : h('div.lvnext', null, h('span.lab', { text: t('Last move. Then the session is done.') })),
      h('div.lvacts', null, h('button.ghost', { type: 'button', text: ALTS[m.ex] ? t('Swap') : t('How to'), onclick: (ev) => openExercise(e.id, ev.currentTarget, { session: s, idx: st.i }) }), nextBtn)),
    leader.el);
  st.stopFig = play(fig, e.id);
  st.showLeader = leader.show;
  function mark(n, on) {
    sets[n] = on; setBtns[n].setAttribute('aria-pressed', String(on));
    qsa('i', prog)[st.i + (s.mob ? 0 : 1)].className = (sets.every(Boolean) ? 'done' : 'now') + (inBr ? ' br' : '');
    nextBtn.setAttribute('aria-pressed', String(sets.every(Boolean)));
  }
  /* When the move is done: a short set-up leader, then the next move */
  function onward() {
    const k = upNext(s, st, st.i);
    if (k >= 0) leader.show(10, s.moves[k].br && !m.br ? t('Next: the back routine') : t('Next: {n}', { n: exName(moveEx(s, k)) }), () => go(k), { title: t('Set up'), go: t('Go now') });
  }
  /* Press and release: the leader calls each rep, softly, and pocks once at the end of the round */
  function pulse(n) {
    const [on, off] = m.pulse, reps = parseInt(m.reps, 10) || 10;
    let r = 0;
    const end = () => { mark(n, true); sound('pock'); then(n); };
    const step = (press) => leader.show(press ? on : off, t('Rep {n} of {of}', { n: r + 1, of: reps }), () => {
      if (press) step(false); else if (++r < reps) step(true); else end();
    }, { title: press ? t('Press') : t('Release'), go: t('End round'), soft: true, skip: end });
    step(true);
  }
  function then(n) {
    const nx2 = sets.findIndex(x => !x);
    if (nx2 < 0) { onward(); return; }
    if (m.hold) { leader.show(6, side(nx2) ? t('Next: {n}', { n: sideName(nx2) }) : t('Next: round {n}', { n: round(nx2) }), () => tapSet(nx2), { title: side(nx2) ? t('Switch sides') : t('Reset'), go: t('Go now') }); return; }
    if (m.brk && round(nx2) !== round(n)) { leader.show(m.brk, t('Next: round {n}', { n: round(nx2) }), m.pulse ? () => pulse(nx2) : null, { title: t('Break'), go: m.pulse ? t('Go now') : t('Done') }); return; }
  }
  function tapFloor(n) {
    if (sets[n]) { mark(n, false); sound('click'); return; }
    if (m.pulse) { sound('click'); pulse(n); return; }
    if (m.hold) { leader.show(m.hold, side(n) ? sideName(n) : exName(e), () => { mark(n, true); then(n); }, { title: t('Hold'), go: t('End hold') }); sound('click'); return; }
    mark(n, true); sound('click'); then(n);
  }
  function tapSet(n) {
    if (floor) { tapFloor(n); return; }
    const on = !sets[n];
    mark(n, on); sound('click'); lifts.touch(e.id);
    if (!on) return;
    const k = afterSet(s, st, st.i), r = restOf(m, e);
    if (k === st.i) leader.show(r, t('Set {n} next', { n: sets.findIndex(x => !x) + 1 }));
    else if (k >= 0 && s.moves[k].br && !m.br) leader.show(Math.min(r, 60), t('Next: the back routine'), () => go(k), { title: t('Set up') });
    else if (k >= 0) leader.show(r, k === pIdx ? t('{b} next: {n}, set {s}', { b: s.moves[k].blk, n: exName(moveEx(s, k)), s: st.sets[k].findIndex(x => !x) + 1 }) : t('Next: {n}', { n: exName(moveEx(s, k)) }), () => go(k));
  }
}

/* The film leader. A soft leader (press and release) ticks instead of pocking and does not flash. */
function buildLeader(b, s, st) {
  const R = 46;
  const goB = h('button.go', { type: 'button', text: t('Go now') });
  const wedge = document.createElementNS('http://www.w3.org/2000/svg', 'path'); wedge.setAttribute('class', 'wedge');
  const hand = document.createElementNS('http://www.w3.org/2000/svg', 'line'); hand.setAttribute('class', 'hand'); hand.setAttribute('x1', 50); hand.setAttribute('y1', 50);
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('viewBox', '0 0 100 100'); svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = '<line class="cross" x1="0" y1="50" x2="100" y2="50"/><line class="cross" x1="50" y1="0" x2="50" y2="100"/><circle class="ring2" cx="50" cy="50" r="40"/><circle class="ring" cx="50" cy="50" r="' + R + '"/>';
  svg.prepend(wedge); svg.append(hand);
  const n = h('span.n', { text: '90' });
  const what = h('span.lab', { text: '' }), ttl = h('b', { text: t('Rest') });
  const more = h('button.ghost', { type: 'button', text: t('+15 s'), onclick: () => { end += 15000; total += 15; } });
  const el = h('div.leader', { role: 'timer', 'aria-live': 'off' },
    h('div.ldial', null, svg, n),
    h('div.lt', null, ttl, what),
    h('div.lacts', null, more, goB));
  goB.onclick = () => stop(true);
  let end = 0, total = 90, after = null, cur = {}, raf = 0;
  function frame() {
    const lft = Math.max(0, end - Date.now()), sec = Math.ceil(lft / 1000);
    const k = 1 - lft / (total * 1000), a = k * 2 * Math.PI;
    const x = 50 + R * Math.sin(a), y = 50 - R * Math.cos(a);
    wedge.setAttribute('d', k <= 0 ? '' : k >= 1 ? 'M50 50m-' + R + ' 0a' + R + ' ' + R + ' 0 1 0 ' + (2 * R) + ' 0a' + R + ' ' + R + ' 0 1 0 -' + (2 * R) + ' 0' : 'M50 50L50 ' + (50 - R) + 'A' + R + ' ' + R + ' 0 ' + (k > .5 ? 1 : 0) + ' 1 ' + x.toFixed(2) + ' ' + y.toFixed(2) + 'Z');
    hand.setAttribute('x2', x.toFixed(2)); hand.setAttribute('y2', y.toFixed(2));
    if (n.textContent !== String(sec)) n.textContent = String(sec);
    if (lft <= 0) { stop(false); return; }
    raf = requestAnimationFrame(frame);
  }
  function show(sec, label, next, o = {}) {
    total = sec; end = Date.now() + sec * 1000; after = next || null; cur = o;
    what.textContent = label || '';
    ttl.textContent = o.title || t('Rest'); goB.textContent = o.go || t('Go now');
    more.hidden = !!o.soft;
    el.classList.toggle('soft', !!o.soft);
    el.classList.add('on');
    cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
    clearInterval(st.timer); st.timer = setInterval(() => { if (end && Date.now() >= end && el.classList.contains('on')) stop(false); }, 500);
  }
  function stop(skipped) {
    cancelAnimationFrame(raf); clearInterval(st.timer); end = 0;
    const soft = !!cur.soft, f = skipped && cur.skip ? cur.skip : after;
    after = null;
    if (!skipped) {
      if (soft) sound('click');
      else { sound('pock'); try { navigator.vibrate && navigator.vibrate(180); } catch (e) {} el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); }
    }
    setTimeout(() => { el.classList.remove('on'); if (f) f(); }, skipped || soft ? 0 : 520);
  }
  return { el, show };
}

function finish(b, s, st) {
  st.stopFig(); clearInterval(st.timer); chip(st, null);
  const n = weekNo();
  day.patch(d => { d.done = s.id; });
  const w = wk.mark(n, s.mob ? s.id + ':' + dow() : s.id);
  const sets = st.sets.flat().filter(Boolean).length, moves = st.sets.filter(x => x.some(Boolean)).length;
  const mins = Math.max(1, Math.round((Date.now() - st.t0) / 60000));
  bus.emit('today');
  if (s.id === 'C') { closeTop(); sealWeek(n, w); return; }
  add(b, h('div.fin', null,
    h('b.ft', { text: s.back ? t('End of the back routine') : t('End of {s}', { s: sessName(s) }) }),
    h('div.fs', null,
      h('div', null, h('span.num', { text: String(moves) }), h('span.lab', { text: t('moves') })),
      s.mob ? null : h('div', null, h('span.num', { text: String(sets) }), h('span.lab', { text: t('sets') })),
      h('div', null, h('span.num', { text: String(mins) }), h('span.lab', { text: t('minutes') }))),
    h('p.sdesc', { style: { marginTop: 'calc(var(--u)*18)', textAlign: 'center' }, text: s.back ? t('Twelve easy minutes. The same again tomorrow.') : s.mob ? t('Time on the floor that pays you back on court.') : t('Protein within the hour. The weights you used are saved for next time.') }),
    h('button.go', { type: 'button', html: '<span>' + t('Back to today') + '</span>', onclick: () => { closeTop(); bus.emit('go', { view: 'today' }); } })));
}

/* Week sealed: finishing Session C ends the week's film */
export function sealWeek(n, w) {
  /* The film counts Programme 2's ten weeks, as Train does; the store keeps its own week key in w */
  const ph = phaseOf(ymd()); if (ph.n >= 1 && ph.n <= 10) n = ph.n;
  const done = Object.keys(w.done).filter(k => SESSIONS[k]).length;
  const moves = Object.values(SESSIONS).reduce((a, x) => a + plan(x).moves.filter(m => !m.br).length, 0);
  openLayer({ cls: 'sealed', label: t('Week {n}, done', { n }), build: (b, layer) => {
    layer.style.setProperty('--li', SESSIONS.C.light); layer.style.setProperty('--lic', SESSIONS.C.lic);
    const sl = h('div.sl.grained', null,
      h('div.slpic', null, h('img', { src: 'art/gym-p1.webp', alt: '' })), h('div.grain'),
      h('b.w1', { text: t('Week {n}', { n }) }),
      h('b.w2', { text: t('done.') }),
      h('div.fs', null,
        h('div', null, h('span.num', { text: done + '/3' }), h('span.lab', { text: t('sessions') })),
        h('div', null, h('span.num', { text: String(moves) }), h('span.lab', { text: t('moves a week') }))),
      h('div.acts2', null,
        h('button.go', { type: 'button', html: '<span>' + t('Share the card') + '</span>', onclick: async () => shareCanvas(await sealCard(n, done), 'week-' + n + '-done.png', t('Week {n}, done', { n })) })));
    add(b, sl);
    if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
      qs('.slpic', sl).animate([{ opacity: 0, transform: 'scale(1.08)' }, { opacity: 1, transform: 'none' }], { duration: 1600, easing: 'cubic-bezier(.16,1,.3,1)' });
      qs('.w1', sl).animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 900, delay: 300, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
      qs('.w2', sl).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 900, fill: 'backwards' });
    }
    sound('pock');
  } });
}
/* The 9:16 story card */
async function sealCard(n, done) {
  const W = 1080, H = 1920, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d');
  try { await Promise.all(['900 300px "Bodoni Moda"', 'italic 800 140px "Bodoni Moda"', '500 40px Jost'].map(f => document.fonts.load(f))); } catch (e) {}
  const img = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = 'art/gym-p1.webp'; });
  c.fillStyle = '#04060A'; c.fillRect(0, 0, W, H);
  if (img) { const k = Math.max(W / img.naturalWidth, 1300 / img.naturalHeight); const w = img.naturalWidth * k, hh = img.naturalHeight * k; c.drawImage(img, (W - w) / 2, -40, w, hh); }
  const g = c.createLinearGradient(0, 700, 0, 1400); g.addColorStop(0, 'rgba(4,6,10,0)'); g.addColorStop(1, '#04060A'); c.fillStyle = g; c.fillRect(0, 700, W, 1220);
  c.textAlign = 'center'; c.fillStyle = '#F1F5FA';
  c.font = '900 280px "Bodoni Moda", serif'; c.lineWidth = 5; c.strokeStyle = '#F1F5FA';
  const w1 = t('Week {n}', { n }); c.fillText(w1, W / 2, 1460); c.strokeText(w1, W / 2, 1460);
  c.fillStyle = '#B9A8FF'; c.font = 'italic 800 140px "Bodoni Moda", serif'; c.fillText(t('done.'), W / 2, 1620);
  c.fillStyle = '#AEBCCD'; c.font = '500 40px Jost, sans-serif'; c.fillText(t('{d} of 3 sessions. 140 g of protein a day.', { d: done }), W / 2, 1730);
  c.fillStyle = '#F1F5FA'; c.font = 'italic 800 46px "Bodoni Moda", serif'; c.fillText('The Cut', W / 2, 1840);
  return cv;
}

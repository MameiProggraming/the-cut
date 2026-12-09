/* Train: today's session up front, where he is in the ten weeks, the week, every session with its pairs and
   the back routine, the rules, and every move's card. The first programme stays readable at the foot. */
import { h, add, qs, qsa, t, tr, fmt1, ex, exName, SESSIONS, MOBILITY, BACK, WEEK, ALTS, EQUIPMENT, hasEquipment, weekNo, dow, trainingFor, mobMinutes, sessById, nextSession, dayName, dayShort, dateShort, CHECK, bus, toast, sound, plan, restOf, pairOf, phaseOf, weekOpts, setWeekOpts } from './core.js';
import { lifts, today as day, week as wk, settings, ymd, addDays } from './store.js';
import { openLayer } from './sheet.js';
import { pair, still } from './figure.js';
import { muscleMap, sessionMuscles } from './muscle.js';
import { PLAN, PHASES, RULES, DOCTOR, WARMUP, V1, GYM_TIME } from './data/program.js';
import { watchBlock, watchMini, NOTE } from './video.js';

let root, ctx, sel = null;
const PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>', MINUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>';
export const restFor = (e) => e && e.kind === 'mobility' ? 0 : e && e.kind === 'isolation' ? 60 : 90;
export const sessName = (s) => tr('sessions', s.id, 'title', s.title);
const isFloor = (m, e) => !!(m.br || (e && e.kind === 'mobility'));
export function repsText(m, short) {
  const e = ex(m.ex), mob = isFloor(m, e);
  if (m.pulse) return (m.sets > 1 && !short ? t('{n} rounds of', { n: m.sets }) + ' ' : '') + m.reps + ' × ' + m.pulse[0] + ' s' + (m.per ? ' / ' + t(m.per) : '');
  const v = m.hold ? m.hold + ' s' : m.reps + (m.unit === 'm' ? ' m' : m.unit === 's' ? ' s' : '');
  return (mob ? (m.sets > 1 ? m.sets + ' × ' : '') : m.sets + ' × ') + v + (m.per ? ' / ' + t(m.per) : '');
}
/* The rest line for a move: a pair rests 45–60 s after each move, the leg press 2 minutes, power in full */
export function restText(s, i, e) {
  const m = s.moves[i];
  if (isFloor(m, e)) return m.hold ? t('Hold') : m.pulse ? (m.sets > 1 ? t('{n} rounds, press and release', { n: m.sets }) : t('Press and release')) : t('Slow reps');
  if (pairOf(s.moves, i) >= 0) return m.power ? t('Rest {n} s', { n: restOf(m, e) }) : t('Rest 45–60 s');
  const r = restOf(m, e);
  return r >= 120 ? t('Rest {n} min', { n: r / 60 }) : t('Rest {n} s', { n: r });
}
export const blkLabel = (m) => m.blk === 'X' ? t('Core') : m.blk || '';
/* 'Session A', 'Mobility M1' or 'Back routine'. In Arabic the Latin letter is isolated, so a number after it
   ("M2 · 1 of 8") is not pulled into its left-to-right run and read in the wrong order. */
const iso = (x) => document.documentElement.dir === 'rtl' ? '⁨' + x + '⁩' : x;
export const sessLabel = (s) => s.back ? t('Back routine') : s.mob ? t('Mobility {s}', { s: iso(s.id) }) : t('Session {s}', { s: iso(s.id) });
export function moveEx(s, i) { const sw = day.get().swaps[s.id + ':' + i]; return ex(sw || s.moves[i].ex); }
export const loadStep = (e) => e.load === 'each' || (e.equipment || []).includes('medicine-ball') ? 1 : 2.5;
export function loadLabel(e, kg) {
  if (kg == null) return t('Not set');
  if (e.load === 'body') return kg ? '+' + fmt1(kg).replace('.0', '') + ' kg' : t('Bodyweight');
  return fmt1(kg).replace('.0', '') + ' kg';
}
export function loadUnit(e) { return { each: t('each hand'), assist: t('assistance'), stack: t('on the stack'), total: t('total'), body: t('added') }[e.load] || ''; }
/* Double progression: in the build and push weeks, once every set reached the top of the range, the next step up */
export const topRep = (m) => { const r = String(m.reps || '').match(/(\d+)\D*$/); return r && !m.unit ? +r[1] : null; };
export function nextStep(e, kg) {
  if (kg == null || e.kind === 'power') return null;
  if (e.load === 'each') return kg < 10 ? 1 : 2;
  if (e.load === 'stack') return 5;
  if (e.load === 'total') return e.equipment && e.equipment.includes('leg-press') ? 10 : 5;
  if (e.load === 'assist') return -5;
  return null;
}
export function suggestion(e, m) {
  const ph = phaseOf(ymd()), lw = lifts.get(e.id);
  if (!lw || !lw.top || lw.kg == null || !m || topRep(m) == null) return null;
  if (ph.id !== 'build' && ph.id !== 'push' && ph.id !== 'after') return null;
  const st = nextStep(e, lw.kg); if (!st) return null;
  return { step: st, to: Math.max(0, Math.round((lw.kg + st) * 10) / 10) };
}

export function mountTrain(el, c) {
  root = el; ctx = c;
  bus.on('today', () => { if (document.getElementById('phone').dataset.view === 'train') render(); });
  bus.on('lang', render);
  render();
}
export function showTrain() { render(); }

function featured() {
  const s = trainingFor();
  if (s) return { s, when: t('Today, {d}', { d: dayName(dow()) }), today: true };
  const n = nextSession(addDays(ymd(), 1));
  return n ? { s: n.s, when: n.in === 0 ? t('Tomorrow') : dayName(dow(n.day)), today: false } : { s: SESSIONS.A, when: '', today: false };
}

/* Ten weeks on a strip of film: the frame he is in lit, the phases named under it */
function phaseStrip(ph) {
  const n = Math.min(Math.max(ph.n, 1), 10), after = ph.n > 10;
  const cells = [];
  for (let i = 1; i <= 10; i++) {
    const p = PHASES.find(x => i >= x.from && i <= x.to);
    cells.push(h('i.' + p.id + (after || i < n ? '.past' : i === n ? '.now' : ''), null, h('span.num', { text: String(i) })));
  }
  return h('div.phase', null,
    h('div.pweeks', { role: 'img', 'aria-label': after ? t('The ten weeks are done') : t('Week {n} of 10', { n }) }, ...cells),
    h('div.plabs', { 'aria-hidden': 'true' }, ...PHASES.map(p => h('span.lab', { style: { gridColumn: p.from + ' / ' + (p.to + 1) }, text: tr('phases', p.id, 'short', p.short) }))),
    h('div.ptxt', null,
      h('h3.sh2', { text: tr('phases', ph.id, 'title', ph.title) }),
      h('p.sdesc', { text: tr('phases', ph.id, 'rule', ph.rule) })));
}

/* This week: a heavy or light tennis week, and a back that flared. Both change the sets the sessions show. */
function weekAdjust() {
  const o = weekOpts();
  const opts = [['', t('Normal')], ['heavy', t('Heavy')], ['light', t('Light')]];
  const seg = h('div.seg.wseg', { role: 'radiogroup', 'aria-label': t('Tennis this week') }, ...opts.map(([v, l]) => h('button', { type: 'button', role: 'radio', 'aria-checked': String((o.tennis || '') === v), text: l, onclick: () => {
    setWeekOpts({ tennis: v || null }); sound('click'); bus.emit('today'); render();
    toast(v === 'heavy' ? t('Heavy week: one set fewer on the legs, no jumps.') : v === 'light' ? t('Light week: one more set on the leg press, split squat and Romanian deadlift.') : t('A normal tennis week.'));
  } })));
  const note = o.tennis === 'heavy' ? tr('rules', 'heavy', 'v', RULES.heavy) : o.tennis === 'light' ? tr('rules', 'light', 'v', RULES.light) : t('Five evenings of tennis. Pick Heavy for five or more with singles, Light for three or fewer.');
  const flare = h('button.set-r.wflare', { type: 'button', role: 'switch', 'aria-checked': String(o.flare), onclick: (e) => {
    const f = !weekOpts().flare; setWeekOpts({ flare: f }); e.currentTarget.setAttribute('aria-checked', String(f)); sound('click'); bus.emit('today'); render();
    toast(f ? t('Power block and Romanian deadlift are out this week. Tell the doctor.') : t('Back to the full sessions.'));
  } }, h('span', null, h('b', { text: t('My back flared') }), h('span.lab', { text: t('4 out of 10 or more, or worse the next morning. Drops the power block and the Romanian deadlift for the week.') })), h('span.tog'));
  return h('div.wadj', null, h('h3.sh2', { text: t('This week') }), h('span.lab.wlab', { text: t('Tennis this week') }), seg, h('p.sdesc.wnote', { text: note }), flare);
}

/* One row per move. Pairs are bracketed; the back routine closes the list under its own heading. */
function moveRows(rs) {
  const rows = [], gym = !rs.mob;
  let brHead = false;
  rs.moves.forEach((m, i) => {
    if (m.br && !rs.back && !brHead) {
      brHead = true;
      rows.push(h('div.brhead', null, h('span.lab', { text: t('Then the back routine') }), h('span.lab', { text: t('About {n} min', { n: mobMinutes(plan(BACK)) }) })));
    }
    const e = moveEx(rs, i), swapped = e.id !== m.ex, lw = lifts.get(e.id), floor = isFloor(m, e), p = pairOf(rs.moves, i);
    const ix = gym && !m.br ? blkLabel(m) : String(rs.moves.slice(0, i + 1).filter(x => !!x.br === !!m.br).length).padStart(2, '0');
    const sug = !floor ? suggestion(e, m) : null;
    const right = floor ? restText(rs, i, e) : sug ? t('Ready for {w}', { w: loadLabel(e, sug.to) }) : lw && lw.kg != null ? t('Last {w}', { w: loadLabel(e, lw.kg) }) : restText(rs, i, e);
    const b = h('button.mvrow' + (m.br ? '.br' : '') + (p >= 0 ? (p > i ? '.pa' : '.pb') : '') + (m.power ? '.pw' : ''), { type: 'button', onclick: () => openExercise(e.id, b, { session: rs, idx: i }) },
      h('span.num.ix', { text: ix }),
      h('span', null, h('span.nm', { text: exName(e) }), h('span.lab', { html: swapped ? '<span class="sw">' + t('Swapped today') + '</span>' : (m.hint ? t(m.hint) : floor ? tr('exercises', e.id, 'cues', e.cues)[0] : t(e.pattern === 'rotation' ? 'Rotation' : e.pattern[0].toUpperCase() + e.pattern.slice(1))) })),
      h('span.rp', null, h('span.num', { text: repsText(m, true) }), h('span.lab' + (sug ? '.up' : ''), { text: right })));
    rows.push(b);
  });
  return rows;
}
function warmBlock() {
  return h('details.warm', null,
    h('summary', null, h('span.num.ix', { text: 'W' }), h('span', null, h('span.nm', { text: t('Warm-up') }), h('span.lab', { text: t('Before every gym session') })), h('span.rp', null, h('span.num', { text: '8 min' }))),
    h('ol', null, ...WARMUP.map(w => h('li' + (w.video ? '.wv' : ''), null,
      w.video ? watchMini(w.video, t(w.text), h('span.wt', null, h('span', { text: t(w.text) }), h('span.wsub', { text: t('Watch how') + ' · ' + w.video.by })))
        : h('span.wmini', null, h('span.wthumb.none'), h('span.wt', null, h('span', { text: t(w.text) }))),
      h('span.num', { text: t(w.dose) })))),
    h('p.wnote.wlist', { text: t(NOTE) }));
}

function render() {
  const f = featured(), s = plan(f.s), st = day.get(), w = wk.get(weekNo()), ph = phaseOf(ymd());
  if (!sel) sel = s.id;
  root.innerHTML = '';
  root.style.setProperty('--sl', s.light);
  const done = st.done === s.id, own = s.back ? s.moves.length : s.moves.filter(m => !m.br).length;
  const hero = h('header.hero.train-hero', { style: { '--li': s.light, '--lic': s.lic } },
    h('div.pic', null, h('img', { src: 'art/gym-w0.webp', alt: '' }), h('img', { src: 'art/gym-w1.webp', alt: '', style: { opacity: done ? 1 : .35 } })),
    h('div.grain'),
    h('div.vtop', null, h('span.lab', { text: ph.n > 10 ? t('Programme done') : t('Week {n} of 10', { n: Math.max(1, ph.n) }) }), h('span.lab', { text: sessLabel(s) })),
    h('span.sletter' + (s.id.length > 1 ? '.two' : ''), { 'aria-hidden': 'true', text: s.id }),
    h('div.ht', null,
      h('h1.vttl', { text: sessName(s) }),
      h('div.twhen', null, h('span.lab', { text: f.when }),
        h('span.lab', { text: s.back ? t('{n} moves', { n: own }) : t('{n} moves, then the back routine', { n: own }) }),
        h('span.lab', { text: s.mob ? t('About {n} min', { n: mobMinutes(s) }) : tr('phases', ph.id, 'title', ph.title) }))));
  const go = h('button.go', { type: 'button', 'aria-pressed': String(done), html: CHECK + '<span>' + (done ? t('Done today') : f.today ? t('Start') : s.mob ? t('Start {s}', { s: s.id }) : t('Start Session {s}', { s: s.id })) + '</span>', onclick: () => ctx.startLive(s) });
  const lit = sessionMuscles(s), wkM = new Set();
  Object.keys(w.done).forEach(id => { if (SESSIONS[id]) sessionMuscles(plan(SESSIONS[id])).forEach(m => wkM.add(m)); });
  const intro = h('section.sec', { style: { paddingTop: 'calc(var(--u)*18)', '--li': s.light, '--lic': s.lic } },
    h('p.sdesc', { text: tr('sessions', s.id, 'note', s.note) }),
    h('div.acts2', null, go),
    phaseStrip(ph),
    weekAdjust(),
    h('h2.sh2', { style: { marginTop: 'calc(var(--u)*34)' }, text: s.mob ? t('What it loosens') : t('What it works') }),
    h('div.mmap', { html: muscleMap(lit, wkM, [t('Front of the body'), t('Back of the body'), t('Front'), t('Back')]) }),
    h('div.mkey.lab', null, h('span', null, h('i'), sessLabel(s)), h('span', null, h('i.wk'), t('Done this week')), h('span', null, h('i.off'), t('Rested'))));

  const today = dow();
  const wkRows = WEEK.map((d, i) => {
    const sessDone = (d.gym && w.done[d.gym]) || (d.mob && w.done[d.mob + ':' + i]) || (d.rest && w.done[BACK.id + ':' + i]);
    const first = d.gym ? t('Session {s}', { s: d.gym }) : d.mob ? t('Mobility {s}', { s: d.mob }) : null;
    return h('div.wd' + (i === today ? '.now' : ''), null,
      h('span.dn', { text: dayShort(i) }),
      h('span.ev', null, d.rest ? [t('Rest'), h('span.lab', { text: t('Back routine') })] : [first, first && d.tennis ? h('span.lab', { text: t('then tennis') }) : null]),
      h('span.st', { html: sessDone ? CHECK + t('Done') : d.hardest ? t('Push hardest') : d.gym ? GYM_TIME : d.tennis ? (settings.get().tennis || '18:30') : '' }));
  });
  const weekSec = h('section.sec', null, h('h2.sh2', { text: t('The week') }), h('p.sdesc', { text: t('Three gym sessions at 06:00, five evenings of tennis, mobility on the three days between, and the back routine to close every day, Saturday included.') }), h('div.wk7', null, ...wkRows));

  const reel = h('section.sec', null, h('h2.sh2', { text: t('The sessions') }));
  const mobDays = (id) => WEEK.map((d, n) => d.mob === id ? dayShort(n) : null).filter(Boolean).join(' · ');
  const tabs = Object.values(SESSIONS).concat(Object.values(MOBILITY), [BACK]);
  const seg = h('div.reelseg.six', { role: 'tablist', 'aria-label': t('Sessions') }, ...tabs.map(x => h('button' + (x.mob ? '.mob' : ''), { type: 'button', role: 'tab', 'aria-selected': String(x.id === sel), style: { '--sl': x.light }, onclick: () => { sel = x.id; render(); } }, h('b', { text: x.id }), h('span', { text: x.back ? t('Every day') : x.mob ? mobDays(x.id) : dayName(x.day) }))));
  const rs = plan(sessById(sel) || SESSIONS.A);
  add(reel, seg,
    h('div.rhead', { style: { '--li': rs.light } }, h('h3.sh2', { style: { fontSize: 'calc(var(--u)*26)' }, text: sessName(rs) }), h('p.sdesc', { text: tr('sessions', rs.id, 'note', rs.note) })),
    h('div.mvl', { style: { '--li': rs.light, '--lic': rs.lic, '--bl': BACK.light } }, rs.mob ? null : warmBlock(), ...moveRows(rs)),
    rs.id !== s.id || !f.today ? h('div.acts2', null, h('button.ghost', { type: 'button', text: rs.back ? t('Start the back routine') : rs.mob ? t('Start {s}', { s: rs.id }) : t('Start Session {s}', { s: rs.id }), onclick: () => ctx.startLive(rs) })) : null);

  const docDue = ymd() <= DOCTOR.date;
  const rules = h('section.sec.rules', null,
    h('h2.sh2', { text: t('The rules') }),
    h('div.callout.lead', null, h('b', { text: t('Every set') }), h('p', { text: tr('rules', 'effort', 'v', RULES.effort) }), h('p.backrule', { text: tr('rules', 'back', 'v', RULES.back) })),
    h('div.callout', null, h('b', { text: t('If the back hurts') }), h('p', { text: tr('rules', 'pain', 'v', RULES.pain) })),
    h('div.callout', null, h('b', { text: t('Heavy and light tennis weeks') }), h('p', { text: tr('rules', 'heavy', 'v', RULES.heavy) }), h('p', { text: tr('rules', 'light', 'v', RULES.light) })),
    h('div.callout', null, h('b', { text: t('Not for now') }), h('p', { text: tr('rules', 'avoid', 'v', RULES.avoid) })),
    docDue ? h('div.callout.doc', null, h('b', { text: t('For the doctor, {d}', { d: dateShort(DOCTOR.date) }) }), h('ol', null, ...DOCTOR.qs.map((q, i) => h('li', { text: tr('doctor', 'q' + i, 'v', q) })))) : null,
    h('h2.sh2', { style: { marginTop: 'calc(var(--u)*38)' }, text: t('What this does for tennis') }), h('p.sdesc', { text: tr('plan', 'tennis', 'v', PLAN.tennis) }));

  /* The first programme, as it was: names, sets and the last weight on each move */
  const v1 = h('section.sec.v1', null, h('details', null,
    h('summary', null, h('span', null, h('b.sh2', { text: t('Programme 1') }), h('span.lab', { text: dateShort(V1.from) + ' – ' + dateShort(V1.to) })), h('span.chev', { 'aria-hidden': 'true', html: PLUS })),
    h('p.sdesc', { text: t('The sessions you trained from 3 November, kept as they were. Your last weights carry over wherever a move is still in the programme.') }),
    h('div.v1g', null, ...V1.sessions.map(vs => h('div.v1s', null,
      h('h3', null, h('span.num', { text: vs.letter }), h('span', { text: tr('sessions', vs.id, 'title', vs.title) }), h('span.lab', { text: vs.mob ? t('Mobility') : dayName(vs.day) })),
      h('ul', null, ...vs.moves.map(m => { const e = ex(m.ex), lw = lifts.get(m.ex); return h('li', null, h('span', { text: exName(e) }), h('span.num', { text: repsText(m) + (lw && lw.kg != null && e.load !== 'none' ? ' · ' + loadLabel(e, lw.kg) : '') })); })))))));
  root.append(h('div.vs', null, h('div.vin', null, hero, intro, weekSec, reel, rules, v1)));
}

/* The exercise card */
export function openExercise(id, from, o = {}) {
  openLayer({ from, cls: 'exs', label: exName(ex(id)), build: (b) => fill(b, id, o) });
}
function fill(b, id, o) {
  const e = ex(id); if (!e) return;
  const s = o.session, i = o.idx, move = s ? s.moves[i] : null, orig = move ? move.ex : id;
  b.innerHTML = '';
  if (s) b.style.setProperty('--li', s.light), b.style.setProperty('--lic', s.lic);
  const lw = lifts.get(e.id), floor = e.load === 'none' || (move && isFloor(move, e));
  let kg = lw && lw.kg != null ? lw.kg : null;
  const val = h('span.num', { html: kg == null ? '–' : loadLabel(e, kg).replace(' kg', '<small> kg</small>') });
  const lab = h('span.lab', { text: kg == null ? t('Set your working weight') : t('Last lifted, {u}', { u: loadUnit(e) }) });
  const setKg = (d) => {
    kg = Math.max(0, Math.round(((kg == null ? (e.load === 'each' ? 10 : e.load === 'body' ? 0 : 20) - d : kg) + d) * 10) / 10);
    lifts.set(e.id, kg); val.innerHTML = loadLabel(e, kg).replace(' kg', '<small> kg</small>'); lab.textContent = t('Last lifted, {u}', { u: loadUnit(e) });
    sound('click'); bus.emit('lifts');
  };
  const sug = move && !floor ? suggestion(e, move) : null;
  const cues = tr('exercises', e.id, 'cues', e.cues);
  const eq = (e.equipment || []).map(q => { const x = EQUIPMENT.find(y => y.id === q); return x ? t(x.name) : q; }).join(', ');
  add(b,
    h('div', { html: pair(e.id) }),
    h('div.exhead', null,
      h('h2', { text: exName(e) }),
      h('div.exmeta', null,
        move ? h('span.num', { text: repsText(move, true) }) : null,
        move ? h('span.lab', { text: restText(s, i, e) }) : e.kind === 'mobility' ? null : h('span.lab', { text: t('Rest {n} s', { n: restFor(e) }) }),
        move && move.blk && !move.br ? h('span.lab', { text: pairOf(s.moves, i) >= 0 ? t('Pair {a} and {b}', { a: move.blk[0] + '1', b: move.blk[0] + '2' }) : blkLabel(move) === 'P' || move.power ? t('Power block') : blkLabel(move) }) : null,
        h('span.lab', { text: t(e.pattern[0].toUpperCase() + e.pattern.slice(1)) }),
        eq ? h('span.lab', { text: eq }) : null),
      move && move.hint && orig === e.id ? h('p.estn', { text: t(move.hint) }) : null),
    e.load === 'none' || floor ? null : h('div.lw', null,
      h('button', { type: 'button', 'aria-label': t('Less weight'), html: MINUS, onclick: () => setKg(-loadStep(e)) }),
      h('div.v', null, val, lab),
      h('button', { type: 'button', 'aria-label': t('More weight'), html: PLUS, onclick: () => setKg(loadStep(e)) })),
    sug ? h('p.upnote', { text: t('Every set reached {r} last time. Ready for {w}.', { r: topRep(move), w: loadLabel(e, sug.to) }) }) : null,
    h('ol.cues', null, ...cues.map((c, n) => h('li', null, h('b.num', { text: String(n + 1) }), h('span', { text: c })))),
    watchBlock(e),
    h('div.exnote', null, h('span.lab', { text: t('The most common mistake') }), h('p', { text: tr('exercises', e.id, 'mistake', e.mistake) })),
    h('div.exnote', null, h('span.lab', { text: t('On court') }), h('p', { text: tr('exercises', e.id, 'tennis', e.tennis) })),
    move && ALTS[orig] ? alts(b, e, o) : null);
}
function alts(b, cur, o) {
  const s = o.session, i = o.idx, orig = s.moves[i].ex;
  const list = [orig].concat(ALTS[orig] || []).filter(x => x !== cur.id);
  const yest = addDays(ymd(), -1);
  const box = h('section.alts', null, h('h3.sh2', { style: { fontSize: 'calc(var(--u)*24)' }, text: cur.id === orig ? t('Swap it') : t('Swapped from {n}', { n: exName(ex(orig)) }) }),
    h('p.sdesc', { text: t('Same movement pattern. Pick one and it replaces this move for today.') }));
  list.forEach(aid => {
    const a = ex(aid); if (!a) return;
    const ok = hasEquipment(a), lw = lifts.get(aid);
    const flags = [];
    if (aid === orig) flags.push(t('The original'));
    if (!ok) flags.push(t('Your gym lacks the kit'));
    if (lw && lw.date === yest) flags.push('<span class="flag">' + t('Done yesterday') + '</span>');
    const btn = h('button.alt', { type: 'button', 'aria-disabled': String(!ok), onclick: () => {
      day.patch(d => { if (aid === orig) delete d.swaps[s.id + ':' + i]; else d.swaps[s.id + ':' + i] = aid; });
      sound('click'); bus.emit('today'); fill(b, aid, o); b.scrollTop = 0;
      toast(aid === orig ? t('Back to {n}.', { n: exName(a) }) : t('{n} replaces it today.', { n: exName(a) }));
    } }, h('span.thumb', { html: still(aid, 'b') }), h('span', null, h('span.nm', { text: exName(a) }), h('span.lab', { html: (flags.join(' · ') || (a.equipment || []).map(q => { const x = EQUIPMENT.find(y => y.id === q); return x ? t(x.name) : q; }).join(', ') || t('No kit needed')) })));
    add(box, btn);
  });
  return box;
}

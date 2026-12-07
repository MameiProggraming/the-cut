/* Claude: he tells Claude what he ate and it lands in his day here. The phone pairs once, with a six-digit code he
   reads to Claude. After that, whenever the app is open it pulls what Claude added and sends back its own day, so
   Claude's totals match this screen. The app never needs any of it: with no pairing, no signal or no server it
   simply waits. The token lives in flags, which the backup file does not include. */
import { bus, toast, t, h, add, sound } from './core.js';
import { bank, today as day, flags, settings } from './store.js';
import { applyOp } from './daymath.js';

/* The server's address (the Worker in Training/server); flags 'claude.server' overrides it for testing */
const SERVER = 'https://the-cut.rshwd911.workers.dev';
const server = () => String(flags.get('claude.server') || SERVER).replace(/\/$/, '');
const state = () => Object.assign({ token: null, cursor: 0, at: null, lost: false }, flags.get('claude') || {});
const save = (patch) => flags.set('claude', Object.assign(state(), patch));
export const paired = () => !!state().token;

async function call(path, opts = {}, token = state().token) {
  const headers = { 'content-type': 'application/json' };
  if (token) headers.authorization = 'Bearer ' + token;
  const r = await fetch(server() + '/api/' + path, Object.assign({ cache: 'no-store', mode: 'cors' }, opts, { headers }));
  if (r.status === 401 && token && token === state().token) { save({ token: null, lost: true }); bus.emit('claude'); }
  if (!r.ok) { const e = new Error('http ' + r.status); e.status = r.status; throw e; }
  return r.json();
}

/* Pull what Claude added, land it, then send the day back */
let busy = false, again = false, quiet = false;
export async function sync() {
  if (!paired() || navigator.onLine === false) return;
  if (busy) { again = true; return; }
  busy = true;
  try {
    let s = state(), r = await call('ops?after=' + s.cursor);
    /* A server that lost its memory starts counting again: read it from the top */
    if (r.seq < s.cursor) { save({ cursor: 0 }); r = await call('ops?after=0'); }
    if (r.ops.length) land(r.ops);
    save({ cursor: Math.max(r.seq, 0) });
    await push();
  } catch (e) { /* offline or the server is down: try again next time */ }
  busy = false;
  if (again) { again = false; sync(); }
}

function land(ops) {
  const st = { bank: bank.get(), today: day.get() };
  const names = []; let meals = false;
  for (const op of ops) {
    applyOp(st, op);
    if (op.op === 'meal') meals = true;
    if (op.date === st.today.date && (op.op === 'extra' || (op.op === 'eat' && op.on)) && op.name) names.push((op.n > 1 ? op.n + ' × ' : '') + op.name);
  }
  quiet = true;
  bank.save(st.bank); day.save(st.today);
  if (meals) bus.emit('meals');
  bus.emit('today');
  quiet = false;
  if (names.length) {
    const shown = names.length > 2 ? names.slice(0, 2).join(', ') + ' ' + t('and {n} more', { n: names.length - 2 }) : names.join(t(' and '));
    toast(t('From Claude: {m}', { m: shown }));
    sound('click');
    bus.emit('flare');
  }
}

async function push(keepalive) {
  if (!paired()) return;
  const body = JSON.stringify({ cursor: state().cursor, bank: bank.get(), today: day.get(), tennis: settings.get().tennis || '18:30',
    tz: (Intl.DateTimeFormat().resolvedOptions().timeZone) || 'Asia/Dubai' });
  try { await call('state', { method: 'POST', body, keepalive: !!keepalive && body.length < 60000 }); save({ at: Date.now() }); bus.emit('claude'); } catch (e) {}
}
let pushT = null;
function later() { if (quiet || !paired()) return; clearTimeout(pushT); pushT = setTimeout(() => { pushT = null; push(); }, 1200); }

export function initClaude() {
  bus.on('today', later);
  bus.on('meals', later);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') sync();
    else if (pushT) { clearTimeout(pushT); pushT = null; push(true); }
  });
  window.addEventListener('online', sync);
  setInterval(() => { if (document.visibilityState === 'visible') sync(); }, 30000);
  sync();
}

/* Pairing: the phone makes a secret token and a short code, the server holds them for fifteen minutes,
   and only Claude (with the connector key) can turn the code into a paired phone */
const b64 = (u8) => btoa(String.fromCharCode(...u8)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
let pairing = null;
async function startPairing() {
  const token = b64(crypto.getRandomValues(new Uint8Array(32)));
  for (let i = 0; i < 3; i++) {
    const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1e6).padStart(6, '0');
    try { await call('pair', { method: 'POST', body: JSON.stringify({ code, token }) }, null); return { code, token, until: Date.now() + 15 * 60e3 }; }
    catch (e) { if (e.status !== 409) throw e; }
  }
  throw new Error('busy');
}
async function waitFor(p) {
  while (pairing === p && Date.now() < p.until) {
    await new Promise(r => setTimeout(r, 2500));
    if (pairing !== p) return false;
    if (document.visibilityState !== 'visible') continue;
    try { await call('me', {}, p.token); save({ token: p.token, cursor: 0, at: null, lost: false }); return true; }
    catch (e) { /* not yet */ }
  }
  return false;
}
async function unpair() {
  try { await call('me', { method: 'DELETE' }); } catch (e) {}
  flags.set('claude', { token: null, cursor: 0, at: null, lost: false });
}

function ago(ms) {
  const m = Math.round((Date.now() - ms) / 60000);
  if (m < 1) return t('just now');
  if (m < 60) return t('{n} min ago', { n: m });
  const hrs = Math.round(m / 60);
  return hrs < 24 ? t('{n} h ago', { n: hrs }) : t('over a day ago');
}

/* The Settings block: pair, the code while it waits, then the quiet connected state */
export function claudeSec() {
  const box = h('div.cl');
  const draw = () => {
    box.innerHTML = '';
    const s = state();
    if (pairing) {
      const p = pairing, code = p.code.slice(0, 3) + ' ' + p.code.slice(3);
      const say = t('Pair The Cut, code {c}', { c: p.code });
      const copy = h('button.ghost', { type: 'button', text: t('Copy'), onclick: async () => {
        try { await navigator.clipboard.writeText(say); toast(t('Copied. Paste it to Claude.')); } catch (e) { toast(say); }
      } });
      add(box, h('div.clpair', { role: 'group', 'aria-label': t('Pairing code') },
        h('span.lab', { text: t('Say to Claude') }),
        h('p.clsay', { text: t('Pair The Cut, code') }),
        h('b.clcode.num', { text: code, 'aria-label': p.code.split('').join(' ') }),
        h('p.clwait', { role: 'status' }, h('i', { 'aria-hidden': 'true' }), h('span', { text: t('Waiting for Claude. The code works for fifteen minutes.') }))),
        h('div.acts2', null, h('button.ghost', { type: 'button', text: t('Cancel'), onclick: () => { pairing = null; draw(); } }), copy));
      return;
    }
    if (s.token) {
      add(box, h('div.set-l', null, h('div.set-r', null,
        h('span', null, h('b', { text: t('Paired with Claude') }), h('span.lab', { text: s.at ? t('Up to date, {when}', { when: ago(s.at) }) : t('Waiting for the first update') })),
        h('button.ghost.sm', { type: 'button', text: t('Unpair'), onclick: async (e) => { e.currentTarget.disabled = true; await unpair(); toast(t('Unpaired. Claude can no longer add to your day.')); draw(); } }))));
      return;
    }
    if (s.lost) add(box, h('p.sdesc.clwarn', { text: t('This phone was unpaired. Pair it again to keep adding through Claude.') }));
    const go = h('button.go', { type: 'button', html: '<span>' + t('Pair with Claude') + '</span>', onclick: async () => {
      go.disabled = true;
      try {
        pairing = await startPairing(); draw();
        const p = pairing, okd = await waitFor(p);
        if (pairing !== p) return;
        pairing = null; draw();
        if (okd) { sound('pock'); bus.emit('flare'); toast(t('Paired. Tell Claude what you eat and it lands here.')); sync(); }
        else toast(t('The code ran out. Pair again when you are ready.'));
      } catch (e) {
        go.disabled = false;
        toast(navigator.onLine === false ? t('No signal. Pair when you are online.') : t('Could not reach the server. Try again in a minute.'));
      }
    } });
    add(box, h('div.acts2', null, go));
  };
  draw();
  bus.on('claude', () => { if (box.isConnected && !pairing) draw(); });
  return h('div.clsec', null,
    h('h3.sh2', { style: { marginTop: 'calc(var(--u)*30)', fontSize: 'calc(var(--u)*22)' }, text: t('Claude') }),
    h('p.sdesc', { text: t('Tell Claude what you ate, by voice or text, and it lands in your day here. Pair this phone once.') }),
    box);
}

/* The day's arithmetic, shared by the app and its server. Claude reads the same totals the phone shows because
   both run this file. Pure: no storage, no DOM, no clock. Dates are 'YYYY-MM-DD' in his own time zone. */
import { WEEK, SLOTS, PRE_GYM, TARGET } from './data/program.js';
import { MEALS } from './data/meals.js';

export const blankBank = () => ({ added: [], edits: {}, removed: [] });
export const blankDay = (d) => ({ date: d, eaten: {}, picks: {}, extras: [], via: {}, ticks: {}, done: null, swaps: {} });

export const hm = (s) => { const [a, b] = s.split(':').map(Number); return a * 60 + b; };
export const minToHm = (m) => { m = (m + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
export function weekday(d) { const [y, m, dd] = d.split('-').map(Number); return new Date(Date.UTC(y, m - 1, dd)).getUTCDay(); }

/* The bank as he sees it: the starter meals with his edits and removals, plus what he added */
export function mealsOf(b) {
  const list = MEALS.filter(m => !b.removed.includes(m.id)).map(m => b.edits[m.id] ? Object.assign({}, m, b.edits[m.id], { id: m.id, starter: true, edited: true }) : Object.assign({ starter: true }, m));
  return list.concat(b.added.map(m => Object.assign({ added: true }, m)));
}
export function mealOf(b, id) {
  if (id === PRE_GYM.id) return PRE_GYM;
  const s = MEALS.find(m => m.id === id);
  if (s) return b.edits[id] ? Object.assign({}, s, b.edits[id], { id, starter: true, edited: true }) : Object.assign({ starter: true }, s);
  return b.added.find(m => m.id === id) || null;
}

/* The slots of a day, with the meal picked for each */
export function slotsOf(d, day, b, tennis) {
  const w = WEEK[weekday(d)];
  tennis = tennis || '18:30';
  return SLOTS.filter(s => (!s.gymOnly || w.gym) && (!s.tennisOnly || w.tennis) && (!s.noTennisOnly || !w.tennis)).map(s => {
    const time = s.id === 'fuel' ? minToHm(hm(tennis) - 90) : s.time;
    let note = s.note;
    if (s.id === 'breakfast' && !w.gym) note = s.noteRest;
    if (s.id === 'dinner' && !w.tennis) note = s.noteRest;
    if (s.id === 'lunch' && !w.tennis) note = 'Your biggest carb portion';
    const pick = mealOf(b, day.picks[s.id]) || mealOf(b, s.meal) || mealsOf(b).find(m => m.cat === s.cat) || null;
    return Object.assign({}, s, { time, note, mealObj: pick, eaten: !!day.eaten[s.id] });
  });
}
export function totalsOf(d, day, b, tennis) {
  let p = 0, k = 0;
  for (const s of slotsOf(d, day, b, tennis)) if (s.eaten && s.mealObj) { p += s.mealObj.p; k += s.mealObj.k; }
  for (const id of day.extras) { const m = mealOf(b, id); if (m) { p += m.p; k += m.k; } }
  return { p, k, left: Math.max(0, TARGET.kcal - k), over: Math.max(0, k - TARGET.kcal) };
}

/* What Claude changes, as small operations both sides apply the same way:
   meal (a new meal saved to the bank for good), extra (a bank meal counted today, n times),
   eat (a planned slot ticked or unticked), unextra (one extra taken back off today).
   Food ops carry their date and do nothing on any other day: nothing is ever recorded against the past. */
export function applyOp(st, op) {
  const day = st.today;
  day.via = day.via || {};
  if (op.op === 'meal') {
    if (op.meal && op.meal.id && !st.bank.added.some(m => m.id === op.meal.id)) st.bank.added.push(op.meal);
    return st;
  }
  if (op.date !== day.date) return st;
  if (op.op === 'extra') {
    const n = Math.max(1, Math.min(6, op.n || 1));
    for (let i = 0; i < n; i++) day.extras.push(op.id);
    day.via[op.id] = (day.via[op.id] || 0) + n;
  } else if (op.op === 'eat') {
    day.eaten[op.slot] = !!op.on;
  } else if (op.op === 'unextra') {
    const i = day.extras.lastIndexOf(op.id);
    if (i >= 0) { day.extras.splice(i, 1); if (day.via[op.id] > 0) day.via[op.id]--; }
  }
  return st;
}

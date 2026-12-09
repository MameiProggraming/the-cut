/* The programme, from training-brief.html. This file is the source of truth for the week, the sessions,
   the template day, the supplements and the reference pages. Exercise content lives in exercises.js and the
   meals in meals.js. */

export const START = '2026-11-03';          // first day of the cut; week 1 runs from the Sunday before
export const TARGET = { protein: 140, kcal: 2200, maint: 2550, lo: 66, hi: 69, startKg: 72, rate: [0.4, 0.5], weeks: [8, 10] };
export const CAFFEINE_CUT = '14:00';
export const TENNIS_TIME = '18:30';         // default; changeable in settings
export const GYM_TIME = '06:00';

/* Programme 2 (approved 7 Dec 2026), ten weeks from Monday 7 December. Each gym move has its place in the
   session: blk P is the power block, A1 and A2 a pair (do A1, rest, A2, rest, repeat), a lone letter straight
   sets. sets are the build weeks (3–5); planFor() below sets them for the week. Flags on a move:
     push   sets in the push weeks (7–9)        jump   a jump or bound: out in light weeks and heavy tennis weeks
     leg    one set fewer in a heavy tennis week    more   one set more in a light tennis week
     power  the power block                       rdl    dropped with the power block when the back flares
     rest   seconds of rest, when not the default (pairs 60, power 90)
   core is the extra core move for after the all-clear; it stays off until he turns it on in Settings. */
export const V2 = '2026-12-07';

export const SESSIONS = {
  A: {
    id: 'A', title: 'Single Leg & Lateral', day: 1, light: '#8CC4FF', lic: '96,160,255', tint: 'Ice',
    when: 'Monday, early morning', note: 'Tennis tonight, so keep the leg work controlled and leave reps in the tank.',
    moves: [
      { ex: 'med-ball-scoop-toss', blk: 'P', sets: 3, reps: '5', per: 'side', power: true, hint: 'Into a wall, power from the hips' },
      { ex: 'bulgarian-split-squat', blk: 'A1', sets: 3, reps: '8–10', per: 'leg', leg: true, more: true, hint: 'Slight forward lean' },
      { ex: 'chest-supported-db-row', blk: 'A2', sets: 3, reps: '10–12', push: 4, hint: 'Bench at 30–45°' },
      { ex: 'flat-db-press', blk: 'B1', sets: 3, reps: '8–12' },
      { ex: 'goblet-side-lunge', blk: 'B2', sets: 3, reps: '8', per: 'side', leg: true },
      { ex: 'lat-pulldown', blk: 'C1', sets: 3, reps: '10–12', push: 4, hint: 'Neutral grip, lean back 10° at most' },
      { ex: 'cable-external-rotation', blk: 'C2', sets: 3, reps: '12–15', per: 'arm', hint: 'Towel under the elbow' },
      { ex: 'lateral-raise', blk: 'D1', sets: 3, reps: '12–15', push: 4 },
      { ex: 'farmers-carry', blk: 'D2', sets: 3, reps: '30', unit: 'm', hint: 'Tall posture' }
    ],
    core: { ex: 'dead-bug', blk: 'X', sets: 3, reps: '6–8', per: 'side', hint: 'Back pressed to the floor' }
  },
  B: {
    id: 'B', title: 'Upper Body, Legs Fresh', day: 3, light: '#7EE3D6', lic: '96,224,206', tint: 'Mercury',
    when: 'Wednesday, early morning', note: 'Upper body today, so the legs arrive fresh for tennis tonight.',
    moves: [
      { ex: 'med-ball-chest-pass', blk: 'P1', sets: 3, reps: '6', power: true, hint: 'Half-kneeling, into a wall' },
      { ex: 'skater-hop', blk: 'P2', sets: 3, reps: '4', per: 'side', power: true, jump: true, hint: 'Hold each landing 2 s' },
      { ex: 'landmine-press', blk: 'A1', sets: 3, reps: '8–10', per: 'arm', hint: 'Back-knee glute squeezed, ribs down' },
      { ex: 'single-arm-cable-row', blk: 'A2', sets: 3, reps: '10–12', per: 'arm', push: 4, hint: 'Split stance, no twisting' },
      { ex: 'incline-db-press', blk: 'B1', sets: 3, reps: '10–12', hint: 'Bench at 30°' },
      { ex: 'face-pull', blk: 'B2', sets: 3, reps: '12–15', hint: 'Rope, elbows high' },
      { ex: 'leg-curl', blk: 'C1', sets: 3, reps: '10–12', leg: true, hint: 'Seated or lying' },
      { ex: 'hammer-curl', blk: 'C2', sets: 3, reps: '10–12' },
      { ex: 'triceps-rope-pulldown', blk: 'D1', sets: 3, reps: '10–12' },
      { ex: 'db-wrist-extension', blk: 'D2', sets: 2, reps: '15', hint: '3 s down, then 15 rotations each way' }
    ],
    core: { ex: 'half-kneeling-pallof', blk: 'X', sets: 2, reps: '10', per: 'side', hint: 'Hold 2 s at arm’s length' }
  },
  C: {
    id: 'C', title: 'Heavy Legs & Pull', day: 5, light: '#B9A8FF', lic: '170,150,255', tint: 'Arc',
    when: 'Friday, no tennis after', note: 'Your hardest session. Nothing follows it, so this is the one to push.',
    moves: [
      { ex: 'side-bound', blk: 'P', sets: 3, reps: '4', per: 'side', power: true, jump: true, hint: 'Land on one leg, hold 2 s' },
      { ex: 'leg-press', blk: 'A', sets: 4, reps: '8–10', rest: 120, leg: true, more: true, hint: 'Feet mid-platform, lower back on the pad' },
      { ex: 'db-romanian-deadlift', blk: 'B1', sets: 3, reps: '8–10', leg: true, more: true, rdl: true, hint: 'Squeeze the glutes to finish, no lean-back' },
      { ex: 'pull-up', blk: 'B2', sets: 3, reps: '6–10', hint: 'Neutral grip, assisted if needed' },
      { ex: 'hip-thrust', blk: 'C1', sets: 3, reps: '10–12', leg: true, hint: 'Stop at neutral hips' },
      { ex: 'push-up', blk: 'C2', sets: 3, reps: '10–15', hint: 'Plank posture, glutes squeezed' },
      { ex: 'copenhagen-plank', blk: 'D1', sets: 3, reps: '15–25', unit: 's', per: 'side', leg: true, hint: 'Top knee on the bench' },
      { ex: 'prone-y-raise', blk: 'D2', sets: 2, reps: '10', hint: 'Light dumbbells' },
      { ex: 'single-leg-calf-raise', blk: 'E', sets: 3, reps: '12–15', per: 'leg', leg: true, hint: 'Hold a support' }
    ],
    core: { ex: 'side-plank', blk: 'X', sets: 2, reps: '20–30', unit: 's', per: 'side' }
  }
};

/* The back routine: five moves every day, the last block of every session and Saturday on its own.
   The doses are exactly as prescribed. pulse [on, off] runs a press-and-release count; brk is the break
   between rounds. Its tint, Sage, is the build's choice and open to his change. */
export const BACK = {
  id: 'BR', mob: true, back: true, title: 'Back Routine', light: '#9FE0B0', lic: '140,222,170', tint: 'Sage',
  when: 'Every day, last', note: 'Five slow moves on the floor and against a wall, every day. Breathe out as you press the lower back down. Easy effort, never into pain.',
  moves: [
    { ex: 'knee-hug-extension', sets: 1, reps: '10', per: 'leg' },
    { ex: 'lying-pelvic-tilt', sets: 1, reps: '10', pulse: [5, 5] },
    { ex: 'reverse-crunch', sets: 3, reps: '10', brk: 20, hint: 'Knees together, short breaks' },
    { ex: 'wall-pelvic-tilt', sets: 2, reps: '10', pulse: [5, 5], brk: 30, hint: 'A longer break between the two rounds' },
    { ex: 'supine-hamstring-stretch', sets: 2, hold: 30, per: 'leg', hint: 'Towel or strap' }
  ]
};

/* Mobility: floor work on the days without the gym, about 25–30 minutes with the back routine to close.
   A move has either reps or a hold in seconds; per doubles it. Tints are the first build's: M1 Rose, M2 Orchid. */
export const MOBILITY = {
  M1: {
    id: 'M1', mob: true, title: 'Hips & Upper Back', light: '#FFA3B8', lic: '255,150,175', tint: 'Rose',
    when: 'Sunday and Tuesday', note: 'Hips open, upper back turning, the back routine to close. Slow, breathing out into each stretch, never into pain.',
    moves: [
      { ex: 'half-kneeling-hip-flexor', sets: 2, hold: 40, per: 'side', hint: 'The stretch comes from the tuck, not leaning forward' },
      { ex: 'figure-4-stretch', sets: 2, hold: 30, per: 'side' },
      { ex: 'adductor-rock-back', sets: 2, reps: '8', per: 'side' },
      { ex: 'quadruped-rotation', sets: 2, reps: '8', per: 'side', hint: 'Hips back towards the heels' },
      { ex: 'cross-body-stretch', sets: 2, hold: 30, per: 'side', hint: 'Hitting arm first' },
      { ex: 'wall-slide', sets: 2, reps: '10', hint: 'Back and ribs flat on the wall' }
    ]
  },
  M2: {
    id: 'M2', mob: true, title: 'Hamstrings, Ankles & Shoulders', light: '#EFA6E8', lic: '235,150,230', tint: 'Orchid',
    when: 'Thursday', note: 'The back of the legs, the ankles and the serving shoulder, then the back routine. Slow and controlled: easier on the last rep than the first.',
    moves: [
      { ex: 'split-stance-hip-flexor', sets: 2, hold: 40, per: 'side', hint: 'Glute squeezed, no leaning back' },
      { ex: 'hip-90-90', sets: 2, reps: '6', per: 'side', hint: 'Hands behind for support' },
      { ex: 'ankle-rocks', sets: 2, reps: '10', per: 'side' },
      { ex: 'thread-the-needle', sets: 2, reps: '8', per: 'side' },
      { ex: 'dowel-overhead-reach', sets: 2, reps: '10', hint: 'Lower back flat on the floor' },
      { ex: 'doorway-chest-stretch', sets: 2, hold: 30, per: 'side', hint: 'Staggered stance, ribs down' },
      { ex: 'wrist-stretches', sets: 2, hold: 30, per: 'each', sides: ['Flexors', 'Extensors'] }
    ]
  }
};

/* 0 = Sunday. Gym is early morning, tennis is evening. The back routine closes every day. */
export const WEEK = [
  { gym: null, tennis: true, mob: 'M1' },
  { gym: 'A', tennis: true },
  { gym: null, tennis: true, mob: 'M1' },
  { gym: 'B', tennis: true },
  { gym: null, tennis: true, mob: 'M2' },
  { gym: 'C', tennis: false, hardest: true },
  { gym: null, tennis: false, rest: true }
];

/* The 8-minute warm-up before every gym session. video is a YouTube video ID and its channel (ADD-EXERCISE-VIDEOS.md);
   the bike and the light sets need none. */
export const WARMUP = [
  { text: 'Bike or incline walk', dose: '3 min' },
  { text: 'Lunge with a twist', dose: '4 per side', video: { id: 'RQuVfnQA9eU', by: 'intosport' } },
  { text: 'Band side walk', dose: '10 per side', video: { id: 'A12uKYg-Kuo', by: 'Horton Barbell' } },
  { text: 'Leg swings', dose: '10 per side', video: { id: 'D17eUtUt0zQ', by: 'MyPhysioRehab' } },
  { text: 'Band pull-apart', dose: '15', video: { id: 'pASXdGKh-nc', by: 'OPEX Fitness' } },
  { text: 'Band external rotation', dose: '10 per arm', video: { id: 'ybNV36DoRfY', by: 'Rehab My Patient' } },
  { text: 'Split-step and 2 side shuffles', dose: '5', video: { id: '3F5td3J6yEA', by: 'NBTennisAcademy' } },
  { text: 'Light sets of the first lift', dose: '1–2' }
];

/* The ten weeks, counted Monday to Sunday from V2 */
export const PHASES = [
  { id: 'learn', from: 1, to: 2, short: 'Learn', title: 'Learn the moves', rule: 'Keep the back calm. 2 sets in week 1, 3 in week 2, all lighter: 3–4 reps left. 2 sets of the power block with a 3 kg ball.' },
  { id: 'build', from: 3, to: 5, short: 'Build', title: 'Build', rule: '3 sets as written. When every set reaches the top of the rep range, add the smallest step next time: 1–2 kg a hand on dumbbells, one plate on a machine, 5–10 kg on the leg press.' },
  { id: 'light', from: 6, to: 6, short: 'Light', title: 'Light week', rule: '2 sets, easier weights, no jumps or bounds.' },
  { id: 'push', from: 7, to: 9, short: 'Push', title: 'Push', rule: 'A 4th set on the rows, the pulldown and the lateral raises. The medicine ball goes up to 4–5 kg if the back is quiet.' },
  { id: 'check', from: 10, to: 10, short: 'Light', title: 'Light week, then check in', rule: 'Light like week 6. Then check in: weekly average weight, waist, photos and the key lifts.' }
];
export const AFTER = { id: 'after', title: 'Programme done', short: 'Done', rule: 'The ten weeks are done. Check in, then plan the next block. Until then, train as in the build weeks.' };

export const RULES = {
  effort: 'Finish each set with 2–3 reps left on compounds and 1–2 on isolation. Never to failure on a tennis day. Lower every weight over 2–3 s.',
  back: 'Ribs down, light brace, no arching at the top. On every move.',
  pain: 'Back pain of 0–3 out of 10 that settles by the next morning is fine. 4 or more, or worse the next morning: drop the power block and the Romanian deadlift for the week, and tell the doctor.',
  heavy: 'Heavy tennis week (5 or more sessions, or singles matches): one set fewer on every leg move and no jumps or bounds; the upper body stays as normal. A long singles night or a tight back the next morning turns that morning into mobility and the back routine.',
  light: 'Light tennis week (3 sessions or fewer): one extra set on the leg press, the split squat and the Romanian deadlift.',
  avoid: 'Not for now, and never offered as swaps: back extensions, supermans, barbell back squats, standing overhead presses with a barbell or dumbbells, standing overhead triceps extensions, cobra, sphinx, cat-cow, the couch stretch with an arched back, and back bends.'
};

/* Questions for the doctor at the follow-up; shown on that date */
export const DOCTOR = { date: '2026-12-21', qs: ['Extra core work', 'The Romanian deadlift, and how heavy', 'The hip thrust', 'Which overhead press', 'Medicine-ball throws and jumps', 'Leg press depth', 'When barbell squats can come back', 'Changes to the serve', 'What comes after the four exercises'] };

/* Programme week (1 from Monday 7 December), the phase it is in, and the sets each move gets that day */
const dnum = (s) => { const [y, m, d] = s.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
export function v2Week(d) { return Math.floor((dnum(d) - dnum(V2)) / 7) + 1; }
export function phaseOf(d) {
  const n = v2Week(d);
  if (n < 1) return Object.assign({ n: 1 }, PHASES[0]);
  return Object.assign({ n }, PHASES.find(p => n >= p.from && n <= p.to) || AFTER);
}
/* A pair is two moves that share a letter: A1 and A2 */
export function pairOf(moves, i) {
  const b = moves[i] && moves[i].blk; if (!b || !/^[A-Z]\d$/.test(b)) return -1;
  const j = moves.findIndex((m, k) => k !== i && m.blk && m.blk[0] === b[0] && /^[A-Z]\d$/.test(m.blk));
  return j;
}
/* The session as it runs on day d. o: { tennis: 'heavy' | 'light' | null, flare: bool, core: bool } */
export function planFor(s, d, o = {}) {
  const ph = phaseOf(d), wk = ph.n;
  const br = BACK.moves.map(m => Object.assign({}, m, { br: true }));
  if (s.back) return Object.assign({}, s, { moves: br, phase: ph });
  if (s.mob) return Object.assign({}, s, { moves: s.moves.concat(br), phase: ph });
  const light = ph.id === 'light' || ph.id === 'check';
  const setsOf = (m) => {
    let n = m.sets;
    if (ph.id === 'learn') n = m.power ? 2 : Math.min(n, wk <= 1 ? 2 : 3);
    else if (light) n = Math.min(n, 2);
    else if (ph.id === 'push') n = m.push || n;
    if (o.tennis === 'heavy' && m.leg) n = Math.max(1, n - 1);
    if (o.tennis === 'light' && m.more) n += 1;
    return n;
  };
  let moves = s.moves.filter(m => !(m.jump && (light || o.tennis === 'heavy')) && !(o.flare && (m.power || m.rdl)));
  if (o.core && s.core) moves = moves.concat([s.core]);
  moves = moves.map(m => Object.assign({}, m, { sets: setsOf(m) }));
  moves.forEach((m, i) => { if (!m.rest) m.rest = pairOf(moves, i) >= 0 ? 60 : m.power ? 90 : null; });
  return Object.assign({}, s, { moves: moves.concat(br), phase: ph });
}

/* Programme 1 (3 Nov to 6 Dec 2026), kept so its sessions stay readable. Read-only: no swaps, no live mode. */
export const V1 = {
  from: '2026-11-03', to: '2026-12-06',
  sessions: [
    { id: 'v1A', letter: 'A', title: 'Squat & Push', day: 1, moves: [
      { ex: 'leg-press', sets: 3, reps: '8' }, { ex: 'incline-db-press', sets: 3, reps: '8–10' }, { ex: 'lat-pulldown', sets: 3, reps: '10' },
      { ex: 'db-shoulder-press', sets: 3, reps: '10' }, { ex: 'lateral-raise', sets: 3, reps: '15' }, { ex: 'pallof-press', sets: 3, reps: '12', per: 'side' },
      { ex: 'farmers-carry', sets: 3, reps: '40', unit: 'm' }] },
    { id: 'v1B', letter: 'B', title: 'Hinge & Pull', day: 3, moves: [
      { ex: 'romanian-deadlift', sets: 3, reps: '8' }, { ex: 'seated-cable-row', sets: 3, reps: '10' }, { ex: 'flat-db-press', sets: 3, reps: '8–10' },
      { ex: 'leg-curl', sets: 3, reps: '12' }, { ex: 'face-pull', sets: 3, reps: '15' }, { ex: 'cable-woodchop', sets: 3, reps: '12', per: 'side' },
      { ex: 'hanging-leg-raise', sets: 3, reps: '10' }] },
    { id: 'v1C', letter: 'C', title: 'Single Leg & Overhead', day: 5, moves: [
      { ex: 'bulgarian-split-squat', sets: 3, reps: '8', per: 'leg' }, { ex: 'pull-up', sets: 3, reps: '8' }, { ex: 'overhead-press', sets: 3, reps: '8' },
      { ex: 'single-arm-db-row', sets: 3, reps: '10', per: 'side' }, { ex: 'db-curl', sets: 3, reps: '12' }, { ex: 'triceps-rope-pulldown', sets: 3, reps: '12' },
      { ex: 'suitcase-carry', sets: 3, reps: '30', unit: 'm', per: 'side' }] },
    { id: 'v1M1', letter: 'M1', mob: true, title: 'Hips & Legs', moves: [
      { ex: 'hip-90-90', sets: 2, reps: '8' }, { ex: 'worlds-greatest-stretch', sets: 1, reps: '5', per: 'side' }, { ex: 'couch-stretch', sets: 1, hold: 45, per: 'side' },
      { ex: 'cossack-squat', sets: 2, reps: '6', per: 'side' }, { ex: 'deep-squat-hold', sets: 2, hold: 45 }, { ex: 'ankle-rocks', sets: 1, reps: '10', per: 'side' },
      { ex: 'supine-hamstring-stretch', sets: 1, hold: 45, per: 'side' }, { ex: 'pigeon-stretch', sets: 1, hold: 45, per: 'side' }] },
    { id: 'v1M2', letter: 'M2', mob: true, title: 'Back & Shoulders', moves: [
      { ex: 'cat-cow', sets: 1, reps: '10' }, { ex: 'thread-the-needle', sets: 1, reps: '8', per: 'side' }, { ex: 'open-book', sets: 1, reps: '8', per: 'side' },
      { ex: 'child-pose-side-reach', sets: 1, hold: 30, per: 'side' }, { ex: 'sphinx', sets: 1, hold: 60 }, { ex: 'wall-slide', sets: 2, reps: '10' },
      { ex: 'sleeper-stretch', sets: 1, hold: 30, per: 'side' }, { ex: 'supine-twist', sets: 1, hold: 45, per: 'side' }] }
  ]
};

/* The template day. Meals are picked from the bank; these are the defaults for each slot. */
export const PRE_GYM = { id: 'coffee-banana', name: 'Black coffee + 1 banana', cat: 'snack', p: 1, k: 105, c: 27, f: 0, est: true, builtin: true,
  ing: [{ q: 1, u: '', item: 'banana', aisle: 'produce' }, { q: null, u: '', item: 'black coffee', aisle: 'pantry' }],
  steps: ['Drink the coffee and eat the banana before the gym.'], tip: 'Optional. Training fasted is fine too; just get protein in within an hour after.' };

export const SLOTS = [
  { id: 'pre', time: '05:30', label: 'Pre-gym', note: 'Optional, or train fasted', meal: 'coffee-banana', gymOnly: true, optional: true },
  { id: 'breakfast', time: '09:00', label: 'Breakfast', note: 'Straight after the gym', noteRest: 'Breakfast', meal: 'greek-yogurt-power-bowl', cat: 'breakfast' },
  { id: 'lunch', time: '13:00', label: 'Lunch', note: 'Main carb load of the day', meal: 'chicken-shawarma-bowl', cat: 'lunch' },
  { id: 'fuel', time: '17:00', label: 'Pre-tennis', note: '90 min before court', meal: 'cottage-cheese-dates', cat: 'snack', tennisOnly: true },
  { id: 'snack', time: '16:30', label: 'Snack', note: 'The 16:00 decision, made', meal: 'eggs-labneh', cat: 'snack', noTennisOnly: true },
  { id: 'dinner', time: '20:30', label: 'Dinner', note: 'Post-tennis recovery', noteRest: 'Dinner', meal: 'grilled-salmon-freekeh', cat: 'dinner' }
];

export const SUPPLEMENTS = {
  take: [
    { id: 'creatine', name: 'Creatine monohydrate', dose: '5 g daily, any time', text: 'The best evidence of anything on the market. No loading phase. Expect 1–1.5 kg of scale weight in week one: water inside the muscle, not fat.' },
    { id: 'protein', name: 'NXT beef protein isolate', dose: '1–2 servings of 30 g, top-up only', text: '27 g of protein for 110 kcal. Lower in leucine than whey, so take it alongside meals, not as one, and let whole food carry the 140 g.' },
    { id: 'lmnt', name: 'LMNT electrolytes', dose: '1 packet before tennis', text: '1,000 mg of sodium is right for Dubai heat. Start drinking before you walk on court. Add carbs for sessions over 90 minutes: LMNT has none.' },
    { id: 'caffeine', name: 'Caffeine', dose: '150–250 mg before 14:00', text: 'Genuinely performance-enhancing. 14:00 is the hard cut-off, and Coke Zero counts.' }
  ],
  skip: [
    { id: 'bcaa', name: 'BCAAs', text: 'Three of nine essential amino acids. At 140 g of protein they add nothing.' },
    { id: 'glutamine', name: 'Glutamine', text: 'Your body makes it and your diet supplies it. The research was in burn and trauma patients.' },
    { id: 'burners', name: 'Fat burners', text: 'Caffeine plus filler at ten times the price.' },
    { id: 'tboost', name: 'Testosterone boosters', text: 'They don’t raise testosterone in men with normal levels.' }
  ],
  notes: [
    { id: 'coke', title: 'The caffeine leak', text: 'Coke Zero has about 34 mg of caffeine per 355 ml can. Caffeine’s half-life is 5–6 hours, so a can at 20:00 leaves half of it circulating at 02:00. Sleep outranks every supplement here. After 14:00: sparkling water.' },
    { id: 'peptides', title: 'Peptides: on hold', text: 'GHK-Cu and the “Wolverine stack” are held until after 8 weeks of creatine, 140 g of protein and consistent training. Revisit with a doctor and bloodwork.' }
  ]
};

export const PLAN = {
  objective: 'A body-fat outcome, not a muscle one. At 170 cm you already carry enough muscle; visible abs arrive at roughly 10–12 % body fat. This is fat loss with muscle preservation.',
  reality: 'The reference photos are lit, pumped and posed. The real-world version is slightly less dramatic, and still achievable inside eight to ten weeks.',
  numbers: [
    { v: '140', u: 'g', l: 'Protein a day', n: 'The single non-negotiable. It protects muscle in a deficit.' },
    { v: '2,200', u: 'kcal', l: 'A day', n: 'Maintenance is near 2,550 with this training load. A modest deficit only.' },
    { v: '0.4–0.5', u: 'kg', l: 'Loss a week', n: 'Faster than this and you lose the muscle you are keeping.' },
    { v: '8–10', u: 'weeks', l: 'Timeline', n: 'Without crashing energy or court performance.' }
  ],
  calibrate: 'Track for three weeks, then stop. You need to calibrate once, not count forever.',
  measuring: [
    { id: 'garmin', name: 'Garmin Cirqa', text: 'Check Training Readiness every morning before the gym. A low score means dial the session back a set, not skip it.' },
    { id: 'weight', name: 'Weight', text: 'Weigh in every morning, same conditions, and judge only the weekly average. Daily numbers are mostly water and food in transit.' },
    { id: 'photos', name: 'Photos', text: 'Same spot, same light, same time of day, every two weeks. At 0.5 kg a week the mirror lies and the scale under-reports.' }
  ],
  hierarchy: 'Hit 140 g of protein. Sleep seven to eight hours. Show up to all three sessions. Stay in a modest deficit. Then creatine, caffeine and electrolytes. Supplements are maybe five per cent of the result.',
  timing: 'Eat the biggest carb portion at lunch so it fuels the evening court session. After tennis, protein and fluid matter more than speed.',
  tennis: 'Tennis is played on one leg and sideways, so the strength is too: split squats, side lunges and the Copenhagen plank. Throws and bounds, done fresh, build the first step and the swing. The rotator cuff, Y-raises and face pulls protect the serving shoulder, and the wrist and grip work looks after the elbow. The trunk is trained to brace without arching, so the lower back stays quiet after long sessions on court.'
};

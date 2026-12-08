/* Line drawings for Gym B (upper body, legs fresh), its swaps, the half-kneeling Pallof press and the prone Y-raise (Programme 2). figure.js merges POSES and PROPS;
   a prop gets the solved joints j, the pose m and the drawing helpers H from figure.js. */
/* ---------- Drawings ---------- */

const KNEEL = { l1: [88, 88, 0], l2: [-4, 106, -100] };       /* half-kneeling: near leg forward, far knee down, toes tucked */
const STAND = { t: 0, l1: [3, 0, 0], l2: [-3, 0, 0], a1: [5, 6], a2: [-4, 6] };
const S = (o) => Object.assign({}, STAND, o);
const SEAT = { t: -6, l1: [90, 90, 0], l2: [86, 88, 0], ground: false, y: 69 };
/* Seated on a bench end, leaning onto the thigh: the forearm lies along the near thigh, wrist just past the knee */
const WRIST = Object.assign({}, SEAT, { x: 40, y: 73, t: 44, l1: [90, 72, 0], l2: [86, 70, 0], a1: [-27.5, 117.5], a2: [-29.5, 119.5] });

export const POSES = {
  'med-ball-chest-pass': { props: ['g2-wall', 'g2-medball'],
    a: Object.assign({ x: 34, t: 0, a1: [-22, 128], a2: [-26, 128] }, KNEEL),
    b: Object.assign({ x: 34, t: 4, a1: [84, 4], a2: [80, 4] }, KNEEL) },
  'fast-cable-press': { props: ['g2-cableback'],
    a: S({ x: 46, t: 8, l1: [26, 30, 0], l2: [-18, 20, -24], a1: [-40, 128, .9], a2: [-44, 128, .9] }),
    b: S({ x: 46, t: 10, l1: [26, 30, 0], l2: [-18, 20, -24], a1: [82, 4, 1], a2: [78, 4, 1] }) },
  /* Front view: landed on one leg, the other trailing to the side; frame 2 is the mirror, a long hop to the right */
  'skater-hop': { view: 'front',
    a: { x: 34, lean: -9, torso: .9, legsL: [14, 34, .72, 1], legsR: [44, 4, 1, .8], arms: [40, 30] },
    b: { x: 66, lean: 9, torso: .9, legsR: [14, 34, .72, 1], legsL: [44, 4, 1, .8], arms: [40, 30] } },
  'line-hop': { view: 'front', props: ['g2-floorline'],
    a: { x: 40, lean: -4, torso: .96, legsL: [9, 20, .84, 1], legsR: [14, 6, .92, .7], arms: [26, 26] },
    b: { x: 60, lean: 4, torso: .96, legsR: [9, 20, .84, 1], legsL: [14, 6, .92, .7], arms: [26, 26] } },
  /* Near leg is the down knee, on the pressing side; the far leg is forward */
  'landmine-press': { props: ['g2-landmine'],
    a: { x: 34, t: 4, l1: [-4, 106, -100], l2: [88, 88, 0], a1: [22, 150], a2: [-14, 40] },
    b: { x: 34, t: 6, l1: [-4, 106, -100], l2: [88, 88, 0], a1: [124, 6], a2: [-14, 40] } },
  'incline-press-machine': { props: ['seatback', 'handle1'],
    a: Object.assign({}, SEAT, { t: -30, a1: [-36, 140, .9], a2: [-40, 140, .9] }),
    b: Object.assign({}, SEAT, { t: -30, a1: [122, 4, 1], a2: [118, 4, 1] }) },
  /* Arms pointing straight at the eye cannot be drawn face-on, so frame 1 shows them foreshortened, hands in front of the chest */
  'band-pull-apart': { view: 'front', props: ['g2-fband'],
    a: { arms: [72, 0], ua: .1 },
    b: { arms: [88, 4], ua: 1 } },
  'single-leg-cable-curl': { props: ['g2-anklecable'],
    a: S({ x: 62, t: 6, l1: [6, 8, 0], l2: [-2, 0, 0], a1: [76, 10], a2: [72, 10] }),
    b: S({ x: 62, t: 6, l1: [-2, 104, -100], l2: [-2, 0, 0], a1: [76, 10], a2: [72, 10] }) },
  'cable-rope-curl': { props: ['g2-ropelow'],
    a: S({ x: 46, a1: [4, 4], a2: [0, 4] }),
    b: S({ x: 46, a1: [6, 146], a2: [2, 146] }) },
  /* wrist: [start, end] fist angle for the wrist props; x differs by 0.01 so the prop can tell where the frame is */
  'db-wrist-extension': { props: ['g2-benchend', 'g2-wristdb'], wrist: [-65, 45],
    a: Object.assign({}, WRIST), b: Object.assign({}, WRIST, { x: 40.01 }) },
  'band-wrist-extension': { props: ['g2-benchend', 'g2-wristband'], wrist: [-65, 45],
    a: Object.assign({}, WRIST), b: Object.assign({}, WRIST, { x: 40.01 }) },
  'half-kneeling-pallof': { props: ['cablemid1'],
    a: Object.assign({ t: 0, a1: [36, 110, .8], a2: [32, 110, .8] }, KNEEL),
    b: Object.assign({ t: 0, a1: [88, 2, 1], a2: [84, 2, 1] }, KNEEL) },
  'prone-y-raise': { props: ['proneincline', 'db1', 'db2'],
    a: { x: 40, t: 58, l1: [-38, 12, -30], l2: [-42, 12, -30], a1: [0, 0, 1, 1], a2: [-4, 0, 1, 1] },
    b: { x: 40, t: 58, l1: [-38, 12, -30], l2: [-42, 12, -30], a1: [106, 0, .9, .9], a2: [102, 0, .9, .9] } },
  'cable-y-raise': { view: 'front', props: ['g2-fcables'],
    a: { ls: .93, arms: [8, 4] },
    b: { ls: .93, arms: [134, 4] } }
};

const unit = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; return [dx / d, dy / d]; };
const add = (p, d, k) => [p[0] + d[0] * k, p[1] + d[1] * k];
const pulley = (p, f) => '<circle class="kit" cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="2.4" stroke-width="1.4" fill="none"/>';
/* The figure has no wrist joint, so the wrist props draw the fist. The move carries wrist: [start, end], the fist's
   angle in degrees from the forearm line (+ = back of the hand up); the frame's place in the move is read from x. */
function wristDir(j, m) {
  const k = m.b.x === m.a.x ? 0 : Math.min(1, Math.max(0, (j.hip[0] - m.a.x) / (m.b.x - m.a.x)));
  const th = (m.wrist[0] + (m.wrist[1] - m.wrist[0]) * k) * Math.PI / 180, fd = unit(j.a1.el, j.a1.hand);
  return [fd[0] * Math.cos(th) + fd[1] * Math.sin(th), -fd[0] * Math.sin(th) + fd[1] * Math.cos(th)];
}

export const PROPS = {
  /* A wall in front, for throws */
  'g2-wall': (j, m, H) => ({ back: '<path class="kit" d="M100 18V' + (H.FLOOR + 1.6) + '" stroke-width="2.4"/>' }),
  /* Medicine ball between the hands; it leaves them as the arms reach straight and meets the wall at full reach */
  'g2-medball': (j, m, H) => {
    const h = j.a1.hand, ext = Math.hypot(h[0] - j.sh[0], h[1] - j.sh[1]) / 32;
    const k = Math.min(1, Math.max(0, (ext - .94) / .06)), bx = h[0] + 4, by = h[1] - 1.5, cx = bx + k * (100 - 1.2 - 6 - bx);
    return { back: '<g transform="translate(' + H.f(cx) + ' ' + H.f(by) + ')"><circle class="kit w" r="6"/><path class="kit hole" d="M-5.8 -.6Q0 2.6 5.8 -.6Q0 1.2 -5.8 -.6Z"/></g>' };
  },
  /* Cable from a pulley behind, at chest height, for pressing away from the stack */
  'g2-cableback': (j, m, H) => {
    const h = j.a1.hand, py = j.sh[1] + 9;
    return { back: H.line(h, [-4, py], 1.2, 'kit cable') + pulley([-5, py], H.f), fr: H.line([h[0], h[1] - 3], [h[0], h[1] + 3], 2.6, 'kit') };
  },
  /* A line on the floor running away from the eye, front view */
  'g2-floorline': (j, m, H) => ({ back: '<path class="kit w" d="M49.2 ' + (H.FLOOR + 1.6) + 'H50.8L52.2 102H47.8Z"/>' }),
  /* Landmine: bar pivoting in a floor sleeve in front, a plate seen edge-on just below the hand */
  'g2-landmine': (j, m, H) => {
    const P = [100, H.FLOOR - 1.5], h = j.a1.hand, d = unit(P, h), E = add(h, d, 3), C = add(h, d, -9);
    const ang = Math.atan2(d[1], d[0]) * 180 / Math.PI;
    return {
      back: H.line(P, E, 2.2, 'kit') + H.line(P, add(P, d, 6), 4, 'kit') + '<path class="kit" d="M' + H.f(P[0] - 6) + ' ' + (H.FLOOR + 1) + 'H' + H.f(P[0] + 5) + '" stroke-width="2.6"/>',
      fr: '<g class="kit w" transform="translate(' + H.f(C[0]) + ' ' + H.f(C[1]) + ') rotate(' + H.f(ang) + ')"><rect x="-2" y="-8" width="4" height="16" rx="1.2"/></g>'
    };
  },
  /* Band between the hands, front view. Drawn as a thin light strip so it shows across the body */
  'g2-fband': (j, m, H) => {
    const a = j.r.hand, b = j.l.hand, d = unit(a, b), n = [-d[1] * .8, d[0] * .8];
    return { fr: '<path class="kit w" d="M' + [add(a, n, 1), add(b, n, 1), add(b, n, -1), add(a, n, -1)].map(p => H.f(p[0]) + ' ' + H.f(p[1])).join('L') + 'Z"/>' };
  },
  /* Cable column in front: ankle strap on the near leg to the low pulley; the hands hold the upright */
  'g2-anklecable': (j, m, H) => {
    const a = j.l1.ank, P = [98, H.FLOOR - 6], s = unit(j.l1.knee, a), n = [-s[1], s[0]];
    return { back: '<path class="kit" d="M101.5 14V' + (H.FLOOR + 1.6) + '" stroke-width="2.4"/>' + H.line(a, P, 1.2, 'kit cable') + pulley(P, H.f),
      fr: H.line(add(a, n, 3), add(a, n, -3), 2.4, 'kit') };
  },
  /* Rope on a low pulley in front */
  'g2-ropelow': (j, m, H) => {
    const h = j.a1.hand, P = [98, H.FLOOR - 6], c = add(h, unit(h, P), 5);
    return { back: H.line(c, P, 1.2, 'kit cable') + pulley(P, H.f), fr: H.line(h, c, 1.8, 'kit') };
  },
  /* Seated on the end of a flat bench that runs back behind the hips */
  'g2-benchend': (j, m, H) => ({ back: '<path class="kit pad" d="M' + H.f(j.hip[0] - 36) + ' ' + H.f(j.hip[1] + 5) + 'H' + H.f(j.hip[0] + 6) + '" stroke-width="4.4"/><path class="kit" d="M' + H.f(j.hip[0] - 30) + ' ' + H.f(j.hip[1] + 7) + 'V' + (H.FLOOR + 1) + 'M' + H.f(j.hip[0]) + ' ' + H.f(j.hip[1] + 7) + 'V' + (H.FLOOR + 1) + '" stroke-width="1.6"/>' }),
  /* The fist bent at the wrist, holding a light dumbbell */
  'g2-wristdb': (j, m, H) => {
    const h = j.a1.hand, hd = wristDir(j, m), k = add(h, hd, 5.4), c = add(h, hd, 8.6);
    return { fr: H.line(h, k, 4.8, 'lb') + H.dbH(c, Math.atan2(hd[1], hd[0]) * 180 / Math.PI).replace('w"', 'w small"') };
  },
  /* The fist bent at the wrist, holding a band anchored under the ball of the near foot */
  'g2-wristband': (j, m, H) => {
    const h = j.a1.hand, hd = wristDir(j, m), k = add(h, hd, 6), ft = [j.l1.toe[0] - 1, H.FLOOR - .5];
    return { back: H.line(k, ft, 1.6, 'kit band'), fr: H.line(h, k, 5, 'lb') + '<circle class="kit w" cx="' + H.f(k[0]) + '" cy="' + H.f(k[1]) + '" r="2"/>' };
  },
  /* Two low pulleys, cables crossed: each hand holds the far one. Front view */
  'g2-fcables': (j, m, H) => {
    const L = [8, H.FLOOR - 4], Rt = [92, H.FLOOR - 4];
    const grip = (h, P) => { const d = unit(h, P), n = [-d[1], d[0]]; return H.line(add(h, n, 2.6), add(h, n, -2.6), 2.4, 'kit'); };
    return { back: H.line(j.r.hand, L, 1.2, 'kit cable') + H.line(j.l.hand, Rt, 1.2, 'kit cable') + pulley(L, H.f) + pulley(Rt, H.f),
      fr: grip(j.r.hand, L) + grip(j.l.hand, Rt) };
  }
};

/* Muscle map: ids from muscle.js */

/* New UI strings this group relies on: the three new pattern names and the kit it uses that the lead is adding */

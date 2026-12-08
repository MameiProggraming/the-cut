/* Line drawings for the back routine and the two mobility sessions (Programme 2). figure.js merges POSES and PROPS;
   a prop gets the solved joints j, the pose m and the drawing helpers H from figure.js. */
/* Drawing notes:
   - 'g4-arm1' draws the near arm again over the body with a background-coloured outline ('kit hole'), so an arm that
     lies across the torso or a leg still reads. Used where the hands are under the back or round a knee.
   - 'cross-body-stretch' is a front view whose arms are drawn by 'g4-crossbody': the figure's own arms fold away
     behind the torso, and their upper-arm scale (ua 0.6 to 0.7) carries the progress of the move into the prop.
   - 'quadruped-rotation' frame 2 uses a negative upper-arm scale: the elbow swings out towards the viewer, so in
     this view it passes through the shoulder to point at the ceiling. The scale never lands on 0 in the 60 steps.
   - 'doorway-chest-stretch' carries jx, the fixed x of the door frame, read by 'g4-jamb'. */
/* What each move stretches or works, on the muscle map */

/* No new UI strings: the pattern, kind and the 'dowel' equipment name already exist. */

export const POSES = {
  'knee-hug-extension': { props: ['mat', 'g4-arm1'], a: { ground: false, y: 93.5, t: -90, hd: 8, x: 56, l2: [190, 102, 70], l1: [230, 152, 74], a1: [114.4, 30.2, 0.6, 0.83], a2: [107.3, 35.4, 0.63, 0.85] }, b: { ground: false, y: 93.5, t: -90, hd: 8, x: 56, l2: [130, 0, 118], l1: [230, 152, 74], a1: [114.4, 30.2, 0.6, 0.83], a2: [107.3, 35.4, 0.63, 0.85] } },
  'lying-pelvic-tilt': { props: ['mat', 'g4-arm1'], a: { ground: false, y: 93.5, t: -90, hd: 8, x: 58, l1: [134.9, 103.4, 0], l2: [137.3, 109.5, 0], sp: -2.6, a1: [77.9, 14.2, 0.87, 0.37], a2: [76.6, 15.3, 0.79, 0.4] }, b: { ground: false, y: 93.5, t: -90, hd: 8, x: 58, l1: [134.9, 103.4, 0], l2: [137.3, 109.5, 0], sp: 0.4, a1: [77.9, 14.2, 0.87, 0.37], a2: [76.6, 15.3, 0.79, 0.4] } },
  'wall-pelvic-tilt': { props: ['g4-wall'], a: { x: 40, t: -2, hd: 5, sp: -2.3, l1: [17, 8, 0], l2: [13, 8, 0], a1: [4, 12], a2: [0, 12] }, b: { x: 40, t: -2, hd: 5, sp: 0, l1: [21, 17, 0], l2: [17, 17, 0], a1: [4, 12], a2: [0, 12] } },
  'half-kneeling-hip-flexor': { props: ['mat'], a: { ground: false, x: 44, y: 72.2, t: 0, sp: -0.6, l2: [88, 88, 0], l1: [2, 104.5, -141], a1: [23.4, -63.9], a2: [-24.6, 64.3] }, b: { ground: false, x: 50.6, y: 72.9, t: 0, sp: 1.2, l2: [87.3, 104.1, 0], l1: [-14, 88.5, -141], a1: [23.4, -63.9], a2: [-24.6, 64.3] } },
  'figure-4-stretch': { props: ['mat', 'g4-arm1'], a: { ground: false, y: 93.5, t: -90, hd: 8, x: 58, l1: [103, -94, 25, 0.83, 0.76], l2: [138.5, 112.5, 0], a1: [88, 0], a2: [86, 0] }, b: { ground: false, y: 93.5, t: -90, hd: 8, x: 58, l1: [135, -122.9, 120, 0.77, 0.93], l2: [196, 101, 70], a1: [121.3, -7.1], a2: [115.6, 0] } },
  'adductor-rock-back': { view: 'front', props: ['mat'], a: { ground: false, x: 40, y: 72.5, torso: 0.26, neck: 0.75, arms: [10, 0], ua: 1, legsL: [0, 0, 1, 0.05], legsR: [59, 0, 1, 1] }, b: { ground: false, x: 40, y: 78.1, torso: 0.33, neck: 0.7, arms: [10, 0], ua: 0.79, legsL: [0, 0, 0.77, 0.05], legsR: [65.2, 0, 0.945, 0.945] } },
  'quadruped-rotation': { props: ['mat'], a: { ground: false, x: 24.7, y: 79.6, t: 72, l1: [46, 136, 180], l2: [44, 134, 180], hd: 14, a1: [14, 146.9, 0.78, 1.07], a2: [37.6, 0] }, b: { ground: false, x: 24.7, y: 79.6, t: 72, l1: [46, 136, 180], l2: [44, 134, 180], hd: -30, a1: [-4, 27.4, -0.9, 0.5], a2: [37.6, 0] } },
  'cross-body-stretch': { view: 'front', props: ['g4-crossbody'], a: { arms: [-12, -110], ua: 0.6 }, b: { arms: [-12, -110], ua: 0.7 } },
  'split-stance-hip-flexor': { props: [], a: { ground: false, x: 46, y: 55, t: 0, sp: -0.4, l1: [-13.3, 40.8, -40], l2: [37.6, 39.2, 0], a1: [23.4, -63.9], a2: [-24.6, 64.3] }, b: { ground: false, x: 48.8, y: 58.6, t: 0, sp: 1.2, l1: [-15.1, 48.9, -40], l2: [47.2, 63.4, 0], a1: [23.4, -63.9], a2: [-24.6, 64.3] } },
  'dowel-overhead-reach': { props: ['mat', 'g4-dowel'], a: { ground: false, y: 93.5, t: -90, hd: 8, x: 66, l1: [134.9, 103.4, 0], l2: [137.3, 109.5, 0], sp: 0.3, a1: [180, 0], a2: [178, 0] }, b: { ground: false, y: 93.5, t: -90, hd: 8, x: 66, l1: [134.9, 103.4, 0], l2: [137.3, 109.5, 0], sp: 0.3, a1: [250, 0], a2: [248, 0] } },
  'doorway-chest-stretch': { props: ['g4-jamb'], jx: 33.4, a: { ground: false, x: 40, y: 51.2, t: 2, l1: [22.5, 15.5, 0], l2: [-11.5, 9.5, 0], a1: [-90, -90, 0.59, 0.97], a2: [-4, 10] }, b: { ground: false, x: 43.7, y: 53.2, t: 7, l1: [31.7, 42.6, 0], l2: [-10.4, 22.1, 0], a1: [-97.7, -82.3, 0.97, 0.97], a2: [-8, 12] } },
  'wrist-stretches': { props: ['g4-hand'], a: { t: 0, l1: [3, 0, 0], l2: [-3, 0, 0], ground: false, x: 42, y: 50.1, a1: [88, 0], a2: [85.2, 32.9] }, b: { t: 0, l1: [3, 0, 0], l2: [-3, 0, 0], ground: false, x: 42, y: 50.1, a1: [88, 0], a2: [63.2, 26] } }
};

/* Kit and drawing helpers for g4. Halo: a background-coloured outline (existing 'kit hole' class) laid under a limb that
   passes in front of the body, so the limb reads against the torso of the same colour. */
const g4seg = (a, b, r, f) => { const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1, nx = -dy / n * r, ny = dx / n * r; return '<path d="M' + f(a[0] + nx) + ' ' + f(a[1] + ny) + 'L' + f(b[0] + nx) + ' ' + f(b[1] + ny) + 'L' + f(b[0] - nx) + ' ' + f(b[1] - ny) + 'L' + f(a[0] - nx) + ' ' + f(a[1] - ny) + 'Z"/>'; };
const g4dot = (p, r, f) => '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + r + '"/>';
/* halo along a polyline of points, each segment with its own radius; skip trims the first segment's start */
function g4halo(pts, rs, f, skip) {
  let s = '';
  for (let i = 0; i < pts.length - 1; i++) {
    let a = pts[i]; const b = pts[i + 1];
    if (i === 0 && skip) a = [a[0] + (b[0] - a[0]) * skip, a[1] + (b[1] - a[1]) * skip];
    s += g4seg(a, b, rs[i], f) + g4dot(b, rs[i], f) + (i ? '' : g4dot(a, rs[i], f));
  }
  return '<g class="kit hole">' + s + '</g>';
}
const g4lerp = (a, b, k) => a + (b - a) * k;
const g4pt = (o, len, ang) => [o[0] + len * Math.sin(ang * Math.PI / 180), o[1] + len * Math.cos(ang * Math.PI / 180)];

export const PROPS = {
  /* A wall just behind the back, for the standing wall moves. The hip x stays put, so the wall does too. */
  'g4-wall': (j, m, H) => ({ back: '<path class="kit" d="M' + H.f(j.hip[0] - 6.2) + ' 14V' + (H.FLOOR + 1.6) + '" stroke-width="2.4"/>' }),
  /* The near arm drawn again over the body with a halo, for an arm lying across the torso or a leg */
  'g4-arm1': (j, m, H) => ({ fr: g4halo([j.sh, j.a1.el, j.a1.hand], [4.6, 4.3], H.f, .35) + H.line(j.sh, j.a1.el, 6.4, 'lb') + H.line(j.a1.el, j.a1.hand, 5.8, 'lb') }),
  /* A dowel held in both hands, seen end-on */
  'g4-dowel': (j, m, H) => ({ fr: '<circle class="kit w" cx="' + H.f(j.a1.hand[0]) + '" cy="' + H.f(j.a1.hand[1]) + '" r="2.6"/>' }),
  /* The side of a door frame: a slab of wall at a fixed x (m.jx), the forearm pressed on its near face */
  'g4-jamb': (j, m, H) => ({ back: '<rect class="kit pad2" x="' + (m.jx || 30) + '" y="4" width="6" height="' + (H.FLOOR + 1 - 4) + '" stroke-width="1.2"/>' }),
  /* The near hand for the wrist stretches: fingers up and back when the other hand is above, down when it is below */
  'g4-hand': (j, m, H) => {
    const h = j.a1.hand, dy = Math.max(-6.8, Math.min(6.8, j.a2.hand[1] - h[1])), a = 90 - dy * 105 / 6.8;
    return { fr: H.line(h, g4pt(h, 7.5, a), 5, 'lb') };
  },
  /* Front view: both arms for the cross-body stretch. The figure's own arms fold away behind the torso; the upper-arm
     scale (ua 0.6 to 0.7) carries the progress of the move into this prop. Screen-left arm (his right, the hitting arm)
     swings across the chest; the other forearm comes up and holds it above the elbow. */
  'g4-crossbody': (j, m, H) => {
    const ua = Math.hypot(j.r.el[0] - j.r.sh[0], j.r.el[1] - j.r.sh[1]) / 17, k = Math.max(0, Math.min(1, (ua - .6) / .1));
    const L = j.l.sh, Rr = j.r.sh;
    const elL = g4pt(L, 17, g4lerp(-9, 76, k)), hL = g4pt(elL, 15, g4lerp(-12, 88, k));
    const grip = [L[0] + (elL[0] - L[0]) * .84, L[1] + (elL[1] - L[1]) * .84 - 1];
    const elR = g4pt(Rr, 17 * g4lerp(1, .85, k), g4lerp(9, 10, k));
    const fEnd = Math.atan2(grip[0] - elR[0], grip[1] - elR[1]) * 180 / Math.PI;
    const hR = g4pt(elR, 15, g4lerp(12, fEnd < 0 ? fEnd : fEnd - 360, k));
    const hw = Math.max(.35, Math.min(1, k * 2.2));
    let s = '';
    if (hw > 0) s += g4halo([L, elL, hL], [2.8 + 1.5 * hw, 2.5 + 1.5 * hw], H.f, .3);
    s += H.line(L, elL, 5.6, 'lb') + H.line(elL, hL, 5, 'lb');
    if (hw > 0) s += g4halo([Rr, elR, hR], [2.8 + 1.5 * hw, 2.5 + 1.5 * hw], H.f, .5);
    s += H.line(Rr, elR, 5.6, 'lb') + H.line(elR, hR, 5, 'lb');
    return { fr: s };
  }
};

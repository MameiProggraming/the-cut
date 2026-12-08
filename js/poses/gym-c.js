/* Line drawings for Gym C (heavy legs and pull), its swaps and the side plank (Programme 2). figure.js merges POSES and PROPS;
   a prop gets the solved joints j, the pose m and the drawing helpers H from figure.js. */
const RD = Math.PI / 180;

/* Notes for the merge: side-bound and box-jump keep ground:false so the in-between frames leave the floor;
   box-jump frame 2 is the tuck over the box, because a straight path onto the box top would pass the feet
   through its front edge. single-leg-calf-raise carries post: the x of its upright, read by the g3-post prop. */
export const POSES = {
  'side-bound': { view: 'front', a: { ground: false, x: 34, y: 58.5, lean: 10, legsL: [20, 0, .8, .95], legsR: [14, 50, .35, .75], arms: [30, 30] }, b: { ground: false, x: 66, y: 57.1, lean: 6, legsR: [10, 0, .78, .95], legsL: [14, 50, .35, .75], arms: [44, 16] } },
  'box-jump': { props: ['g3-box'], a: { ground: false, x: 18, y: 61.4, t: 42, l1: [48, 80, 0], l2: [44, 78, 0], a1: [-80, 10], a2: [-84, 10] }, b: { ground: false, x: 56, y: 48, t: 28, l1: [80, 118, 40], l2: [76, 116, 40], a1: [74, 14], a2: [70, 14] } },
  'hack-squat': { props: ['g3-hack'], a: { ground: false, x: 44, y: 50, t: -32, hd: 10, l1: [20, 4, 14], l2: [18, 4, 14], a1: [16, 150, .9], a2: [12, 150, .9] }, b: { ground: false, x: 56.7, y: 70.4, t: -32, hd: 10, l1: [61.1, 117.6, 14], l2: [56.8, 116.4, 14], a1: [16, 150, .9], a2: [12, 150, .9] } },
  'single-leg-rdl': { props: ['db1'], a: { t: 0, l1: [-6, 56, -40], l2: [0, 6, 0], a1: [2, 0], a2: [-4, 6] }, b: { t: 76, l1: [-76, 0, -76], l2: [20, 22, 0], a1: [-4, 0], a2: [-8, 0] } },
  'wide-lat-pulldown': { view: 'front', props: ['fseat', 'g3-widebar'], a: { sit: true, arms: [156, 0] }, b: { sit: true, arms: [31.8, 132.6] } },
  'hip-thrust': { props: ['g3-thrustbench', 'g3-dbhips'], a: { ground: false, x: 46.5, y: 88.1, t: -62, hd: 30, l1: [122.5, 104.1, 0], l2: [124.5, 112.7, 0], a1: [75, 4], a2: [71, 4] }, b: { ground: false, x: 50, y: 74, t: -90, hd: 22, l1: [90, 90, 0], l2: [89.5, 97, 0], a1: [103, 4], a2: [99, 4] } },
  'glute-bridge': { props: ['g3-dbhips'], a: { ground: false, x: 46, y: 93.5, t: -90, hd: 8, l1: [141.7, 127.9, 0], l2: [143.5, 135.9, 0], a1: [104, 4], a2: [100, 4] }, b: { ground: false, x: 44, y: 82.7, t: -111.2, hd: 29.2, l1: [111.1, 111.2, 0], l2: [110.7, 118.6, 0], a1: [125, 4], a2: [121, 4] } },
  'cable-kickback': { props: ['g3-kickback'], a: { x: 40, t: 26, l1: [10, 22, 10], l2: [-2, 6, 0], a1: [74, 20], a2: [70, 20] }, b: { x: 40, t: 26, l1: [-30, 4, -30], l2: [-2, 6, 0], a1: [74, 20], a2: [70, 20] } },
  'single-leg-calf-raise': { props: ['g3-post', 'db1'], post: 77.3, a: { x: 44, t: 2, l1: [0, 0, 0], l2: [-6, 70, -40], a1: [2, 0], a2: [64, 30] }, b: { x: 47.8, t: 2, l1: [0, 0, -58], l2: [-6, 70, -40], a1: [2, 0], a2: [46.9, 63.4] } },
  'seated-calf-raise': { props: ['g3-calfseat'], a: { ground: false, x: 40, y: 66, t: -2, l1: [90, 90, 22], l2: [86, 86, 22], a1: [40, 30], a2: [36, 30] }, b: { ground: false, x: 40, y: 66, t: -2, l1: [106.8, 103, -30], l2: [102.8, 100.2, -30], a1: [52, 20], a2: [48, 20] } },
  'leg-press-calf-raise': { props: ['g3-lpcalf'], a: { x: 34, y: 76, ground: false, t: -48, l1: [134, 6, 146], l2: [130, 6, 142], a1: [30, 30], a2: [26, 30] }, b: { x: 34, y: 76, ground: false, t: -48, l1: [134, 6, 91], l2: [130, 6, 87], a1: [30, 30], a2: [26, 30] } },
  'side-plank': { props: [], a: { ground: false, x: 45.4, y: 94, t: -57.8, hd: 0, l1: [90, 0, 90], l2: [88, 0, 90], a1: [0, 90, 1, .25], a2: [62, 8] }, b: { ground: false, x: 49.3, y: 84.6, t: -77.25, hd: 0, l1: [77.25, 0, 77.25], l2: [76, 0, 77.25], a1: [0, 90, 1, .25], a2: [180, 0] } }
};

/* Kit for group 3. Each returns { back, fr } like the props in figure.js. */
export const PROPS = {
  /* A plyo box, fixed on the floor ahead of the take-off */
  'g3-box': (j, m, H) => ({ back: '<rect class="kit pad2" x="62" y="81" width="28" height="' + H.f(H.FLOOR + 1 - 81) + '" stroke-width="1.6"/>' }),
  /* Hack squat: back pad along the torso, rails behind it, shoulder pad, angled footplate */
  'g3-hack': (j, m, H) => {
    const t = j.t * RD, u = [Math.sin(t), -Math.cos(t)], bk = [-Math.cos(t), -Math.sin(t)];
    const P = (o, a, b) => [o[0] + u[0] * a + bk[0] * b, o[1] + u[1] * a + bk[1] * b];
    const p1 = P(j.hip, -4, 6.4), p2 = P(j.sh, 2, 6.4);
    const r0 = P(j.hip, 0, 12), k0 = (H.FLOOR + 1 - r0[1]) / u[1], k1 = (14 - r0[1]) / u[1];
    const rb = [r0[0] + u[0] * k0, H.FLOOR + 1], rt = [r0[0] + u[0] * k1, 14];
    const s1 = P(j.sh, 4.6, 5), s2 = P(j.sh, 4.6, -5);
    const a = j.l1.ank, to = j.l1.toe, fd = [to[0] - a[0], to[1] - a[1]], fl = Math.hypot(fd[0], fd[1]), fu = [fd[0] / fl, fd[1] / fl], fn = [-fu[1], fu[0]];
    const f1 = [a[0] - fu[0] * 4 + fn[0] * 3.4, a[1] - fu[1] * 4 + fn[1] * 3.4], f2 = [to[0] + fu[0] * 3 + fn[0] * 3.4, to[1] + fu[1] * 3 + fn[1] * 3.4];
    return {
      back: H.line(p1, p2, 4.4, 'kit pad') + H.line(rb, rt, 1.6, 'kit') + H.line(s1, s2, 3.6, 'kit pad') +
        H.line(f1, f2, 3, 'kit') + '<path class="kit" d="M' + H.f(f1[0]) + ' ' + H.f(f1[1]) + 'L' + H.f(rb[0]) + ' ' + (H.FLOOR + 1) + 'M' + H.f(f2[0]) + ' ' + H.f(f2[1]) + 'V' + (H.FLOOR + 1) + '" stroke-width="1.4"/>'
    };
  },
  /* Front view: wide bar held at both hands, cable up to the pulley, knee pad over the thighs */
  'g3-widebar': (j, m, H) => {
    const y = (j.r.hand[1] + j.l.hand[1]) / 2, x1 = j.l.hand[0] - 7, x2 = j.r.hand[0] + 7, cx = (x1 + x2) / 2;
    const ky = Math.min(j.r.knee[1], j.l.knee[1]) - 4.5;
    return {
      back: '<path class="kit cable" d="M' + H.f(cx) + ' ' + H.f(y) + 'V-8" stroke-width="1.2"/>' + '<path class="kit pad" d="M' + H.f(j.l.knee[0] - 5) + ' ' + H.f(ky) + 'H' + H.f(j.r.knee[0] + 5) + '" stroke-width="3.6"/>',
      fr: '<path class="kit" d="M' + H.f(x1) + ' ' + H.f(y + 2.5) + 'L' + H.f(x1 + 2) + ' ' + H.f(y) + 'H' + H.f(x2 - 2) + 'L' + H.f(x2) + ' ' + H.f(y + 2.5) + '" stroke-width="2.2"/>'
    };
  },
  /* Flat bench under the shoulder blades for the hip thrust */
  'g3-thrustbench': (j, m, H) => {
    const x = j.sh[0], y = 81;
    return { back: '<path class="kit pad" d="M' + H.f(x - 22) + ' ' + y + 'H' + H.f(x + 2) + '" stroke-width="4.4"/><path class="kit" d="M' + H.f(x - 18) + ' ' + (y + 2) + 'V' + (H.FLOOR + 1) + 'M' + H.f(x - 2) + ' ' + (y + 2) + 'V' + (H.FLOOR + 1) + '" stroke-width="1.6"/>' };
  },
  /* A dumbbell lying across the hip crease, held by the hands */
  'g3-dbhips': (j, m, H) => {
    const t = j.t * RD, n = [Math.cos(t), Math.sin(t)];
    const p = [j.hip[0] + n[0] * 8.6, j.hip[1] + n[1] * 8.6];
    return { fr: H.dbH(p, j.t + 90) };
  },
  /* Cable column ahead: hands on the frame, low pulley, cable to an ankle cuff */
  'g3-kickback': (j, m, H) => {
    const px = j.a1.hand[0] + 2.6, a = j.l1.ank;
    return {
      back: '<path class="kit" d="M' + H.f(px) + ' 14V' + (H.FLOOR + 1) + 'M' + H.f(px - 6) + ' ' + (H.FLOOR + 1) + 'H' + H.f(px + 8) + '" stroke-width="2.4"/>' + '<circle class="kit" cx="' + H.f(px - 1.5) + '" cy="' + (H.FLOOR - 5) + '" r="2.4" stroke-width="1.4" fill="none"/>' + H.line(a, [px - 1.5, H.FLOOR - 7.4], 1.2, 'kit cable'),
      fr: '<circle class="kit w" cx="' + H.f(a[0]) + '" cy="' + H.f(a[1] - 1.5) + '" r="2.4"/>'
    };
  },
  /* An upright to hold for balance, fixed at m.post (or just ahead of the far hand) */
  'g3-post': (j, m, H) => { const x = m.post || j.a2.hand[0] + 2; return { back: '<path class="kit" d="M' + H.f(x) + ' 30V' + (H.FLOOR + 1) + 'M' + H.f(x - 6) + ' ' + (H.FLOOR + 1) + 'H' + H.f(x + 6) + '" stroke-width="2.4"/>' }; },
  /* Seated calf machine: seat, knee pad on the lower thighs, a block under the balls of the feet */
  'g3-calfseat': (j, m, H) => {
    const sx = j.hip[0], sy = j.hip[1], k = j.l1.knee, to = j.l1.toe;
    return {
      back: '<path class="kit pad" d="M' + H.f(sx - 10) + ' ' + H.f(sy + 5) + 'H' + H.f(sx + 12) + '" stroke-width="4.4"/><path class="kit" d="M' + H.f(sx) + ' ' + H.f(sy + 7) + 'V' + (H.FLOOR + 1) + 'M' + H.f(sx - 9) + ' ' + (H.FLOOR + 1) + 'H' + H.f(sx + 9) + '" stroke-width="1.6"/>' +
        '<rect class="kit pad2" x="' + H.f(to[0] - 3) + '" y="' + H.f(to[1] + 2.6) + '" width="12" height="' + H.f(H.FLOOR + 1 - to[1] - 2.6) + '" stroke-width="1.6"/><path class="kit" d="M' + H.f(sx + 9) + ' ' + (H.FLOOR + 1) + 'H' + H.f(to[0] - 3) + '" stroke-width="1.6"/>',
      fr: '<path class="kit pad" d="M' + H.f(k[0] - 14) + ' ' + H.f(k[1] - 5.5) + 'H' + H.f(k[0] + 1) + '" stroke-width="4.4"/>'
    };
  },
  /* Leg press with only the balls of the feet on the lower edge of the platform */
  'g3-lpcalf': (j, m, H) => {
    const to = j.l1.toe, an = j.l1.ank, d = [Math.SQRT1_2, Math.SQRT1_2];
    const c = [to[0] + (an[0] - to[0]) * .2, to[1] + (an[1] - to[1]) * .2];
    const p1 = [c[0] + d[0] * 2.6, c[1] + d[1] * 2.6], p2 = [c[0] - d[0] * 11, c[1] - d[1] * 11];
    return {
      fr: H.line(p1, p2, 3, 'kit'),
      back: '<path class="kit pad" d="M' + H.f(j.hip[0] - 2) + ' ' + H.f(j.hip[1] + 5) + 'L' + H.f(j.sh[0] - 6) + ' ' + H.f(j.sh[1] + 2) + '" stroke-width="4.4"/><path class="kit" d="M' + H.f(j.hip[0]) + ' ' + H.f(j.hip[1] + 7) + 'V' + (H.FLOOR + 1) + 'M' + H.f(j.hip[0] + 6) + ' ' + (H.FLOOR + 1) + 'L' + H.f(c[0] + 18) + ' ' + H.f(c[1] + 10) + '" stroke-width="1.4" stroke-dasharray="2 2.4"/>'
    };
  }
};

/* New UI strings these moves bring: two of the new pattern names, and the two new machines they need */

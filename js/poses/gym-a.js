/* Line drawings for Gym A (single leg and lateral), its swaps, the dead bug and the Copenhagen plank with its swaps (Programme 2). figure.js merges POSES and PROPS;
   a prop gets the solved joints j, the pose m and the drawing helpers H from figure.js. */
export const POSES = {
  'med-ball-scoop-toss': { props: ['g1-wall', 'g1-medball'],
    a: { x: 40, t: 20, hd: -10, l1: [-14, 20, 0], l2: [30, 10, 0], a1: [-32, 8], a2: [-36, 8] },
    b: { x: 40, t: 4, hd: 0, l1: [-22, 12, -40], l2: [12, 4, 0], a1: [86, 4], a2: [82, 4] } },
  'cable-lift': { props: ['cablelow1'],
    a: { x: 50, t: 26, hd: -8, l1: [36, 44, 0], l2: [-16, 16, 0], a1: [-26, 6], a2: [-30, 6] },
    b: { x: 50, t: 2, hd: 0, l1: [14, 4, 0], l2: [-22, 12, -40], a1: [128, 4], a2: [124, 4] } },
  'single-leg-leg-press': { props: ['lpress'],
    a: { x: 34, y: 76, ground: false, t: -48, l1: [134, 8, 132], l2: [100, 100, 0], a1: [30, 30], a2: [26, 30] },
    b: { x: 34, y: 76, ground: false, t: -48, l1: [168, 98, 160], l2: [100, 100, 0], a1: [30, 30], a2: [26, 30] } },
  'row-machine': { props: ['g1-rowmachine'],
    a: { x: 42, y: 71, ground: false, t: 6, l1: [86, 84, 0], l2: [82, 82, 0], a1: [80, 6, 1], a2: [76, 6, 1] },
    b: { x: 42, y: 71, ground: false, t: 6, l1: [86, 84, 0], l2: [82, 82, 0], a1: [-52, 114, .9], a2: [-56, 114, .9] } },
  'goblet-side-lunge': { view: 'front', props: ['g1-goblet'],
    a: { x: 36, torso: 1, lean: 0, legsR: [4, 0, 1], legsL: [4, 0, 1], arms: [10, -136] },
    b: { x: 70.4, torso: .92, lean: 4, legsR: [69, 69, .58], legsL: [53.4, 0, 1], arms: [10, -136] } },
  'side-step-up': { view: 'front', props: ['g1-fbox', 'fdb'],
    a: { x: 40, y: 50.11, ground: false, torso: .95, neck: .92, legsR: [22, 22, .647, 1], legsL: [4, 0, 1, 1], arms: [6, 4] },
    b: { x: 49.1, y: 40.61, ground: false, torso: .95, neck: .92, legsR: [-4, 0, 1, 1], legsL: [10, 0, 1, .82], arms: [6, 4] } },
  'cable-external-rotation': { view: 'front', props: ['g1-ercable'],
    a: { x: 54, one: true, arms: [18, -108] },
    b: { x: 54, one: true, arms: [18, 72] } },
  'side-lying-external-rotation': { props: ['mat', 'g1-towel', 'g1-dbside'],
    a: { ground: false, x: 56, y: 90, t: -90, hd: 0, l1: [88, -24, -30, .7], l2: [66, -55, -30, .7], a1: [116, -116, 1, .7], a2: [-84, 0] },
    b: { ground: false, x: 56, y: 90, t: -90, hd: 0, l1: [88, -24, -30, .7], l2: [66, -55, -30, .7], a1: [116, -116, 1, -1], a2: [-84, 0] } },
  'db-hold': { props: ['db1', 'db2'],
    a: { x: 44, t: 50, hd: -6, l1: [94, 128, 0], l2: [90, 126, 0], a1: [-6, 0], a2: [-8, 0] },
    b: { x: 44, t: 0, hd: 0, l1: [3, 0, 0], l2: [-3, 0, 0], a1: [1, 0], a2: [-2, 0] } },
  'dead-bug': { props: ['mat'],
    a: { ground: false, x: 54, y: 90, t: -90, hd: 0, l1: [180, 90, 90], l2: [176, 90, 90], a1: [180, 0], a2: [176, 0] },
    b: { ground: false, x: 54, y: 90, t: -90, hd: 0, l1: [96, 0, 80], l2: [176, 90, 90], a1: [180, 0], a2: [250, 0] } },
  'copenhagen-plank': { props: ['mat', 'g1-cbench'],
    a: { ground: false, x: 51.44, y: 88.19, t: -74.7, hd: 0, l1: [138.2, 48.2, -10], l2: [83.5, 0, -10], a1: [-30, 120, 1, .35], a2: [180, 0] },
    b: { ground: false, x: 43.7, y: 73.7, t: -98.2, hd: 0, l1: [98.2, 8.2, -10], l2: [64.4, 0, -10], a1: [0, 90, 1, .35], a2: [180, 0] } },
  'adductor-machine': { view: 'front', props: ['fseat', 'g1-adductor'],
    a: { sit: true, arms: [14, -4], legsR: [55, 55, .78, 1], legsL: [55, 55, .78, 1] },
    b: { sit: true, arms: [14, -4], legsR: [8, 8, .45, 1], legsL: [8, 8, .45, 1] } },
  'cable-adduction': { view: 'front', props: ['g1-adcable'],
    a: { x: 44, one: true, arms: [62, 6], legsR: [26, 0], legsL: [4, 0] },
    b: { x: 44, one: true, arms: [62, 6], legsR: [-14, 0], legsL: [4, 0] } }
};

/* New kit, drawn from the solved joints. Side view: hip, sh, head, l1/l2, a1/a2. Front view: shC, hipC, head, r/l. */
export const PROPS = {
  /* A wall to throw into, fixed in front of the thrower */
  'g1-wall': (j, m, H) => ({ back: '<path class="kit" d="M99 16V' + (H.FLOOR + 1.6) + '" stroke-width="2.4"/>' }),
  /* Medicine ball held in both hands, just beyond the palms */
  'g1-medball': (j, m, H) => {
    const h = j.a1.hand, e = j.a1.el, dx = h[0] - e[0], dy = h[1] - e[1], n = Math.hypot(dx, dy) || 1;
    /* as the arms come up past 50° the ball leaves the hands towards the wall */
    const up = Math.atan2(e[0] - j.sh[0], e[1] - j.sh[1]) / H.R, go = Math.min(1, Math.max(0, (up - 50) / 36)) * 9;
    const c = [h[0] + dx / n * (3.2 + go), h[1] + dy / n * (3.2 + go)], r = 5.8;
    return { fr: '<circle class="kit w" cx="' + H.f(c[0]) + '" cy="' + H.f(c[1]) + '" r="' + r + '"/><path class="kit" d="M' + H.f(c[0] - r) + ' ' + H.f(c[1]) + 'Q' + H.f(c[0]) + ' ' + H.f(c[1] + 3.4) + ' ' + H.f(c[0] + r) + ' ' + H.f(c[1]) + '" stroke-width=".9" fill="none"/>' };
  },
  /* Chest-supported seated row machine: seat, chest pad on its column, footplate, handle on a lever from a low pivot */
  'g1-rowmachine': (j, m, H) => {
    const { f } = H, hp = j.hip, sh = j.sh, t = Math.atan2(sh[0] - hp[0], hp[1] - sh[1]);
    const fw = [Math.cos(t), Math.sin(t)], dn = [-Math.sin(t), Math.cos(t)];
    const P = (d, o) => [sh[0] + dn[0] * d + fw[0] * o, sh[1] + dn[1] * d + fw[1] * o];
    const p1 = P(3, 7.6), p2 = P(19, 7.6), st = P(14, 9.8), col = 91, py = sh[1] + 4, h = j.a1.hand, F = H.FLOOR + 1;
    const back = '<path class="kit pad" d="M' + f(hp[0] - 10) + ' ' + f(hp[1] + 5) + 'H' + f(hp[0] + 8) + '" stroke-width="4.4"/>' +
      '<path class="kit pad" d="M' + f(p1[0]) + ' ' + f(p1[1]) + 'L' + f(p2[0]) + ' ' + f(p2[1]) + '" stroke-width="4.4"/>' +
      '<path class="kit" d="M' + f(hp[0] - 1) + ' ' + f(hp[1] + 7) + 'V' + F + 'M' + f(hp[0] - 12) + ' ' + F + 'H' + (col + 5) + 'M' + f(st[0] + 2) + ' ' + f(st[1]) + 'V' + F +
      'M' + col + ' ' + F + 'V' + f(sh[1] - 12) + '" stroke-width="1.6"/>' +
      '<rect class="kit pad2" x="' + (col - 3.5) + '" y="' + f(F - 22) + '" width="7" height="22" stroke-width="1.2"/>' +
      '<circle class="kit" cx="' + col + '" cy="' + f(py) + '" r="2.4" stroke-width="1.4" fill="none"/>';
    const fr = H.line([col - 2.4, py], h, 1.2, 'kit cable') + '<path class="kit" d="M' + f(h[0]) + ' ' + f(h[1] - 4.5) + 'V' + f(h[1] + 4.5) + '" stroke-width="2.6"/>';
    return { back, fr };
  },
  /* Front view: one dumbbell held vertically at the chest by its top end */
  'g1-goblet': (j, m, H) => {
    const c = [(j.r.hand[0] + j.l.hand[0]) / 2, (j.r.hand[1] + j.l.hand[1]) / 2 + 7.4];
    return { fr: '<g class="kit w" transform="translate(' + H.f(c[0]) + ' ' + H.f(c[1]) + ')"><rect x="-4.4" y="-9.6" width="8.8" height="5.6" rx="1.6"/><rect x="-1.4" y="-4.6" width="2.8" height="9.2"/><rect x="-4.4" y="4" width="8.8" height="5.6" rx="1.6"/></g>' };
  },
  /* Front view: a low box under the right foot, fixed in place */
  'g1-fbox': (j, m, H) => ({ back: '<rect class="kit pad2" x="44.3" y="89.1" width="20" height="' + H.f(H.FLOOR + 1 - 89.1) + '" stroke-width="1.6"/>' }),
  /* Front view: cable from a pulley on the far side at elbow height, D-handle, towel rolled under the elbow */
  'g1-ercable': (j, m, H) => {
    const { f } = H, h = j.r.hand, e = j.r.el, py = e[1];
    return {
      back: '<path class="kit" d="M2 12V' + (H.FLOOR + 1.6) + '" stroke-width="2.4"/>',
      fr: H.line(h, [4, py], 1.2, 'kit cable') + '<circle class="kit" cx="4" cy="' + f(py) + '" r="2.4" stroke-width="1.4" fill="none"/>' +
        H.dbH(h, 90).replace('w"', 'w small"') +
        '<rect class="kit w" x="' + f(e[0] - 5.4) + '" y="' + f(e[1] - 6) + '" width="3.4" height="7" rx="1.6"/>'
    };
  },
  /* Side view, lying: a rolled towel between the top elbow and the side */
  'g1-towel': (j, m, H) => ({ fr: '<rect class="kit w" x="' + H.f(j.a1.el[0] - 3.5) + '" y="' + H.f(j.a1.el[1] + 1.2) + '" width="7" height="3.4" rx="1.6"/>' }),
  /* Side view: a dumbbell in the top hand, turned end-on */
  'g1-dbside': (j, m, H) => ({ fr: H.dbH(j.a1.hand, 90) }),
  /* Side-lying view: a flat bench under the top knee */
  'g1-cbench': (j, m, H) => {
    const { f } = H, x0 = 60, x1 = 98, y = 76.2;
    return { back: '<path class="kit pad" d="M' + x0 + ' ' + y + 'H' + x1 + '" stroke-width="4.4"/><path class="kit" d="M' + (x0 + 4) + ' ' + (y + 2) + 'V' + (H.FLOOR + 1) + 'M' + (x1 - 4) + ' ' + (y + 2) + 'V' + (H.FLOOR + 1) + '" stroke-width="1.6"/>' };
  },
  /* Front view: adductor machine. Back pad, pads on the inside of the knees on levers from a pivot under the seat, side handles */
  'g1-adductor': (j, m, H) => {
    const { f } = H, c = j.hipC, s = j.shC;
    let back = '<rect class="kit pad2" x="' + f(s[0] - 15) + '" y="' + f(s[1] - 6) + '" width="30" height="' + f(c[1] - s[1] + 8) + '" rx="3" stroke-width="1.4"/>';
    let fr = '';
    for (const [k, sg] of [['r', 1], ['l', -1]]) {
      const kn = j[k].knee, px = kn[0] - sg * 5.6;
      fr += '<path class="kit pad" d="M' + f(px) + ' ' + f(kn[1] - 6) + 'V' + f(kn[1] + 7) + '" stroke-width="4.4"/>';
      back += '<path class="kit" d="M' + f(px) + ' ' + f(kn[1] + 6) + 'L' + f(c[0] + sg * 2) + ' ' + f(c[1] + 22) + '" stroke-width="1.6"/>';
      const h = j[k].hand; fr += '<path class="kit" d="M' + f(h[0]) + ' ' + f(h[1] - 3.5) + 'V' + f(h[1] + 4) + '" stroke-width="2.6"/>';
    }
    return { back, fr };
  },
  /* Front view: cable tower to the right, low pulley, ankle cuff on the right leg, right hand holding the tower */
  'g1-adcable': (j, m, H) => {
    const { f } = H, a = j.r.ank, X = 85;
    return {
      back: '<path class="kit" d="M' + X + ' 10V' + (H.FLOOR + 1.6) + '" stroke-width="2.4"/>',
      fr: H.line([a[0] + 1, a[1] - 1], [X - 1, 91.5], 1.2, 'kit cable') + '<circle class="kit" cx="' + (X - 1) + '" cy="91.5" r="2.4" stroke-width="1.4" fill="none"/>' +
        '<rect class="kit w" x="' + f(a[0] - 3.2) + '" y="' + f(a[1] - 5.5) + '" width="6.4" height="4" rx="1.4"/>'
    };
  }
};

/* The map has no inner-thigh region: adductor work is shown on the front of the thigh (quads). */

/* Pattern names the train tab shows, new in Programme 2 */

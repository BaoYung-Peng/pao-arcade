/*
 * PAO Arcade / 港都入夜 • motion edition
 * One camera, one transparent layer. Never samples or deforms the illustration.
 * Coordinates below are natural image pixels. No access to audio or game state.
 */
(() => {
  'use strict';
  const plate = document.querySelector('.harbor img');
  const glass = document.querySelector('#glass');
  const surface = document.querySelector('#studio');
  const wipe = document.querySelector('#wipe');
  if (!plate || !surface || !glass || !wipe) return;
  const ctx = surface.getContext('2d', { alpha: true });
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const portrait = matchMedia('(max-aspect-ratio: 1/1)');
  const tune = {
    blink: true,
    first: 2.15,
    minGap: 3.3,
    maxGap: 6.7,
    pairChance: 0.12,
    breeze: 1,
    steam: 1,
    lamps: 1,
    ambientFPS: 30,
  };
  const wide = {
    size: [1672, 941],
    screen: [304, 110, 1063, 510],
    eye: [878, 214],
    cup: [301, 664, 122, -0.29],
    lights: [
      // x, y, width, tint (1 = warm, 0 = pale), depth
      [49, 407, 3, 1, 0],
      [93, 441, 3, 1, 1],
      [78, 460, 3, 1, 1],
      [170, 428, 3, 1, 0],
      [163, 449, 2, 0, 0],
      [177, 465, 3, 1, 1],
      [233, 461, 3, 1, 1],
      [247, 448, 3, 0, 0],
      [260, 461, 3, 1, 1],
      [273, 456, 2, 1, 0],
      [285, 438, 3, 1, 0],
      [1397, 428, 2, 0, 0],
      [1407, 456, 3, 1, 0],
      [1425, 414, 2, 1, 0],
      [1444, 436, 2, 1, 0],
      [1456, 428, 2, 1, 1],
      [1464, 471, 4, 1, 1],
      [1491, 282, 2, 0, 0],
      [1512, 254, 2, 1, 0],
      [1518, 302, 2, 1, 0],
      [1509, 324, 4, 1, 0],
      [1488, 363, 2, 1, 0],
      [1530, 391, 2, 0, 0],
      [1508, 370, 3, 1, 0],
      [1484, 431, 4, 1, 1],
      [1527, 470, 3, 1, 1],
      [1544, 481, 4, 1, 1],
      [1567, 468, 3, 1, 1],
    ],
    water: [
      [177, 482, 35, 6],
      [245, 479, 28, 4],
      [260, 480, 38, 5],
      [269, 480, 24, 3],
      [1436, 498, 31, 5],
      [1465, 496, 44, 13],
      [1498, 500, 21, 4],
      [1526, 494, 20, 4],
    ],
    // Cubic control points in screen coordinates, ribbon width, end excursion, phase.
    hair: [
      [887, 344, 873, 398, 768, 362, 747, 441, 1.9, 14, 0.2],
      [889, 351, 856, 402, 779, 362, 763, 426, 0.86, 20, 0.42],
      [905, 396, 881, 482, 721, 455, 688, 535, 2.5, 17, 1.4],
      [904, 402, 856, 477, 730, 472, 694, 524, 0.85, 21, 1.7],
      [887, 514, 807, 478, 777, 485, 735, 550, 1.4, 13, 2.1],
      [868, 207, 832, 234, 795, 318, 837, 337, 0.92, 8, 0.95],
      [1069, 297, 1049, 334, 976, 370, 1022, 409, 1.3, 8, 1.25],
      [1084, 375, 1080, 484, 1201, 509, 1297, 471, 2.05, 15, 2.8],
      [1084, 379, 1080, 482, 1200, 517, 1317, 475, 0.78, 17, 3.05],
      [1143, 363, 1198, 443, 1303, 466, 1392, 424, 2.4, 22, 0.35],
      [1260, 201, 1323, 218, 1353, 147, 1392, 147, 1.6, 15, 1.5],
    ],
  };
  const tall = {
    size: [910, 1729],
    screen: [0, 488, 910, 558],
    eye: [455, 604],
    cup: [210, 1245, 152, -0.24],
    lights: [
      [56, 438, 3, 1, 0],
      [86, 421, 3, 0, 0],
      [173, 439, 4, 1, 1],
      [196, 414, 2, 1, 0],
      [231, 435, 3, 1, 1],
      [279, 442, 3, 1, 0],
      [329, 440, 3, 1, 1],
      [363, 426, 2, 0, 0],
      [421, 432, 3, 1, 1],
      [497, 410, 2, 1, 0],
      [532, 432, 3, 1, 1],
      [589, 397, 2, 0, 0],
      [635, 383, 3, 1, 0],
      [658, 430, 3, 1, 1],
      [688, 417, 3, 1, 0],
      [721, 435, 3, 1, 1],
      [752, 407, 2, 0, 0],
      [773, 379, 2, 1, 0],
      [803, 425, 4, 1, 1],
      [824, 334, 2, 1, 0],
      [840, 387, 4, 1, 1],
      [862, 349, 2, 0, 0],
      [880, 438, 4, 1, 1],
      [896, 425, 3, 1, 0],
    ],
    water: [
      [175, 445, 17, 5],
      [235, 445, 15, 6],
      [330, 445, 16, 6],
      [425, 444, 15, 7],
      [532, 443, 17, 7],
      [619, 444, 18, 4],
      [720, 443, 18, 6],
      [803, 447, 17, 14],
      [874, 446, 17, 6],
    ],
    hair: [
      [472, 735, 456, 800, 342, 771, 316, 836, 2.2, 18, 0.2],
      [471, 741, 434, 800, 352, 759, 335, 827, 1.05, 24, 0.42],
      [490, 796, 460, 884, 305, 852, 253, 940, 2.8, 20, 1.4],
      [486, 801, 430, 886, 312, 865, 262, 932, 0.92, 22, 1.7],
      [464, 919, 371, 869, 315, 904, 299, 961, 1.55, 13, 2.1],
      [448, 562, 390, 631, 368, 715, 414, 730, 1.05, 10, 0.95],
      [655, 676, 625, 725, 552, 773, 610, 810, 1.6, 9, 1.25],
      [669, 761, 669, 878, 783, 921, 904, 865, 2.2, 17, 2.8],
      [669, 763, 676, 879, 788, 931, 921, 872, 0.9, 19, 3.05],
      [742, 765, 807, 855, 907, 861, 950, 810, 2.6, 24, 0.35],
      [846, 586, 891, 585, 905, 558, 953, 552, 1.9, 15, 1.5],
    ],
  };

  const PI = Math.PI,
    sin = Math.sin,
    cos = Math.cos;
  const mix = (a, b, f) => a + (b - a) * f;
  const sat = (x) => Math.max(0, Math.min(1, x));
  const smooth = (x) => sat(x) ** 2 * (3 - 2 * sat(x));
  let map = wide,
    elapsed = 0,
    nextBlink = tune.first,
    second = false;
  function eyelid(t) {
    if (!tune.blink || t < nextBlink) return 0;
    const dt = (t - nextBlink) / (second ? 0.83 : 1);
    if (dt < 0.098) return smooth(dt / 0.098);
    if (dt < 0.146) return 1;
    if (dt < 0.327) return 1 - smooth((dt - 0.146) / 0.181);
    second = !second && Math.random() < tune.pairChance;
    nextBlink = t + (second ? 0.145 : mix(tune.minGap, tune.maxGap, Math.random()));
    return 0;
  }

  // Eyelids are two new cel drawings. Coordinates are at 4x for sub-pixel lash control.
  function eyes(amount) {
    if (amount <= 0) return;
    const mobile = map === tall;
    const [x, y] = map.eye;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(0.25, 0.25);
    ctx.globalAlpha = smooth(amount / 0.15);
    ctx.save();
    if (mobile) ctx.transform(1.036, 0, 0, 1.041, 23, -7);
    const A = (a, b) => mix(a, b, amount);
    // The upper contour stops under the fringe. The moving edge occludes only the iris.
    const ex = A(375, 391),
      ey = A(202, 263);
    const x1 = A(399, 483),
      y1 = A(85, 262);
    const x2 = A(510, 569),
      y2 = A(106, 223);
    const ox = A(644, 611),
      oy = A(128, 165);
    const skin = ctx.createLinearGradient(468, 75, 527, 252);
    skin.addColorStop(0, mobile ? '#844638' : '#9f6151');
    skin.addColorStop(0.34, mobile ? '#b4634f' : '#bc7865');
    skin.addColorStop(0.76, mobile ? '#df8c6c' : '#d6937b');
    skin.addColorStop(1, mobile ? '#e99677' : '#d7947f');
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.moveTo(ex, ey);
    ctx.bezierCurveTo(x1, y1, x2, y2, ox, oy);
    ctx.quadraticCurveTo(646, 148, 660, 121);
    ctx.quadraticCurveTo(612, 100, 574, 63);
    ctx.quadraticCurveTo(503, 55, 405, 87);
    ctx.bezierCurveTo(335, 97, 319, 163, 349, 217);
    ctx.quadraticCurveTo(355, 230, ex, ey);
    ctx.fill();
    ctx.save();
    ctx.clip();
    const shade = ctx.createRadialGradient(482, 193, 53, 482, 193, 170);
    shade.addColorStop(0, '#964c2400');
    shade.addColorStop(0.65, '#8943311c');
    shade.addColorStop(1, '#59271f6b');
    ctx.fillStyle = shade;
    ctx.fillRect(309, 40, 372, 268);
    const glint = ctx.createRadialGradient(373, 207, 0, 373, 207, 66);
    glint.addColorStop(0, '#ffb48159');
    glint.addColorStop(1, '#ffbf8a00');
    ctx.fillStyle = glint;
    ctx.fillRect(289, 122, 172, 153);
    ctx.restore();
    // Lid fold, soft contact shadow and a small warm rim.
    ctx.strokeStyle = '#7333268c';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(366, A(161, 183));
    ctx.quadraticCurveTo(431, A(49, 85), 586, A(104, 110));
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(ex, ey - 13);
    ctx.bezierCurveTo(x1, y1 - 24, x2, y2 - 19, ox, oy - 4);
    ctx.bezierCurveTo(x2, y2 + 16, x1, y1 + 9, ex, ey);
    ctx.fillStyle = '#9e392431';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(ex, ey);
    ctx.bezierCurveTo(x1, y1, x2, y2, ox + 29, oy - 15);
    ctx.quadraticCurveTo(ox + 4, oy + 12, ox - 21, oy + 20);
    ctx.bezierCurveTo(x2 - 12, y2 + 23, x1, y1 + 4, ex, ey);
    const lash = ctx.createLinearGradient(385, 235, 617, 149);
    lash.addColorStop(0, '#78331c');
    lash.addColorStop(0.35, '#3a170e');
    lash.addColorStop(0.8, '#2b100e');
    lash.addColorStop(1, '#522116');
    ctx.fillStyle = lash;
    ctx.fill();
    for (let i = 0; i < 6; i++) {
      const q = 0.43 + i * 0.093,
        p = 1 - q;
      const lx = p * p * p * ex + 3 * p * p * q * x1 + 3 * p * q * q * x2 + q * q * q * ox;
      const ly = p * p * p * ey + 3 * p * p * q * y1 + 3 * p * q * q * y2 + q * q * q * oy;
      ctx.beginPath();
      ctx.moveTo(lx - 5, ly + 10);
      ctx.quadraticCurveTo(lx + 8, ly + 17, lx + 12 + i * 6, ly + A(-19, 30 - i * 5));
      ctx.quadraticCurveTo(lx + 16, ly + 8, lx + 4, ly + 4);
      ctx.fill();
    }
    // Re-establish the fine foreground strand crossing the fold.
    ctx.beginPath();
    ctx.moveTo(371, 60);
    ctx.quadraticCurveTo(424, 92, 479, 85);
    ctx.quadraticCurveTo(439, 98, 371, 60);
    ctx.fillStyle = '#ae572bce';
    ctx.fill();
    ctx.restore();
    // Narrow, partially hidden far eye. The rim light along the nose remains clear.
    if (mobile) ctx.transform(1.08, 0, 0, 1.038, 13, -1);
    const far = ctx.createLinearGradient(122, 333, 184, 339);
    far.addColorStop(0, '#78321e');
    far.addColorStop(0.6, '#a85e3c');
    far.addColorStop(1, '#e18253');
    const fy = A(322, 339),
      fx = A(197, 200);
    ctx.fillStyle = far;
    ctx.beginPath();
    ctx.moveTo(94, 384);
    ctx.quadraticCurveTo(87, 348, 120, 316);
    ctx.quadraticCurveTo(149, 288, 181, 303);
    ctx.lineTo(fx, fy);
    ctx.quadraticCurveTo(A(135, 164), A(300, 376), 94, 384);
    ctx.fill();
    ctx.fillStyle = '#40170f';
    ctx.beginPath();
    ctx.moveTo(79, 374);
    ctx.quadraticCurveTo(108, 392, 135, A(345, 370));
    ctx.quadraticCurveTo(171, A(303, 359), fx + 1, fy - 5);
    ctx.quadraticCurveTo(171, A(335, 373), 104, 388);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(138, 370);
    ctx.quadraticCurveTo(117, 390, 83, 384);
    ctx.quadraticCurveTo(103, 397, 138, 370);
    ctx.fill();
    ctx.restore();
  }

  // Draw a pinned, tapered ribbon. A travelling wave reaches the tip last.
  const samples = 37;
  const left = new Float32Array(samples * 2),
    right = new Float32Array(samples * 2);
  function locks(t) {
    if (!tune.breeze) return;
    ctx.save();
    ctx.beginPath();
    ctx.rect(...map.screen);
    ctx.clip();
    for (let i = 0; i < map.hair.length; i++) {
      const [ax, ay, bx, by, cx, cy, dx, dy, w, swing, phase] = map.hair[i];
      const back = i >= 6;
      const tone = ctx.createLinearGradient(ax, ay, dx, dy);
      tone.addColorStop(0, back ? '#73281500' : '#ffc56200');
      tone.addColorStop(0.26, back ? '#b64921ee' : '#ff9f4bf5');
      tone.addColorStop(0.49, back ? '#e77839ed' : '#ffdf8af2');
      tone.addColorStop(0.8, back ? '#af4b2bc0' : '#f68840ce');
      tone.addColorStop(1, back ? '#a9553310' : '#fe732511');
      for (let j = 0; j < samples; j++) {
        const u = j / (samples - 1),
          v = 1 - u;
        const wind = t * 1.55 + phase - 2.9 * u;
        const flex = tune.breeze * swing * u * u * (0.84 + 0.16 * sin(t * 0.71));
        const xx =
          ax * v ** 3 +
          3 * bx * v * v * u +
          3 * cx * v * u * u +
          dx * u ** 3 +
          flex * (0.42 * sin(wind * 1.08) + 0.21 * cos(2.17 * wind + phase));
        const yy =
          ay * v ** 3 +
          3 * by * v * v * u +
          3 * cy * v * u * u +
          dy * u ** 3 +
          flex * (0.85 * sin(wind) + 0.29 * sin(wind * 1.76 + 1.3));
        const tx = (bx - ax) * v * v + 2 * (cx - bx) * v * u + (dx - cx) * u * u;
        const ty = (by - ay) * v * v + 2 * (cy - by) * v * u + (dy - cy) * u * u;
        const half = (w * 0.57 * Math.pow(sin(u * PI), 0.64)) / Math.max(1, Math.hypot(tx, ty));
        left[2 * j] = xx - ty * half;
        left[2 * j + 1] = yy + tx * half;
        right[2 * j] = xx + ty * half;
        right[2 * j + 1] = yy - tx * half;
      }
      ctx.beginPath();
      ctx.moveTo(left[0], left[1]);
      for (let j = 1; j < samples; j++) ctx.lineTo(left[j * 2], left[j * 2 + 1]);
      for (let j = samples - 1; j >= 0; j--) ctx.lineTo(right[j * 2], right[j * 2 + 1]);
      ctx.fillStyle = tone;
      ctx.fill();
      if (w > 1.15) {
        ctx.lineWidth = 0.46;
        ctx.strokeStyle = back ? '#6322117a' : '#80342460';
        ctx.stroke();
        ctx.beginPath();
        for (let j = 6; j < samples - 6; j++) ctx.lineTo(left[j * 2], left[j * 2 + 1]);
        ctx.lineWidth = 0.61;
        ctx.strokeStyle = back ? '#ffb36a82' : '#fff4afc4';
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // Small cached, soft-edged dabs avoid live filters and full-frame blur passes.
  function dab(rgb) {
    const tile = document.createElement('canvas');
    tile.width = tile.height = 64;
    const pen = tile.getContext('2d');
    if (!pen) return null;
    const radial = pen.createRadialGradient(32, 32, 0, 32, 32, 32);
    for (const [r, a] of [
      [0, 1],
      [0.28, 0.66],
      [0.64, 0.17],
      [1, 0],
    ])
      radial.addColorStop(r, 'rgba(' + rgb + ',' + a + ')');
    pen.fillStyle = radial;
    pen.fillRect(0, 0, 64, 64);
    return tile;
  }
  const amber = dab('255,167,72'),
    pale = dab('255,234,189'),
    vapor = dab('255,227,205');
  function glow(image, x, y, rx, ry, a) {
    if (!image || a <= 0) return;
    ctx.globalAlpha = sat(a);
    ctx.drawImage(image, x - rx, y - ry, rx * 2, ry * 2);
  }
  function steam(t) {
    if (!tune.steam) return;
    const [x, y, height, slope] = map.cup;
    const k = height / 126;
    for (let s = 0; s < 3; s++) {
      const p = s * 1.95,
        speed = 1.28 + s * 0.13;
      for (let j = 0; j < 43; j++) {
        const u = j / 42,
          phase = t * speed - 8.1 * u + p;
        const envelope = smooth(u / 0.13) * Math.pow(1 - u, 1.16) * (0.63 + 0.35 * cos(phase * 0.85));
        const drift =
          u * height * slope + k * (5 + u * 21) * (sin(phase) * 0.68 + 0.35 * sin(1.53 * phase + s));
        const x0 = x + (s - 1) * 7 * k * (1 - u) + drift;
        const y0 = y - u * height + u * 4 * cos(phase);
        const r = k * (3 + 17 * u) * (1 + 0.25 * cos(phase * 1.38));
        glow(vapor, x0, y0, r * 1.43, r * 2.1, 0.068 * envelope * tune.steam);
        glow(pale, x0 + k * 2 * sin(phase), y0, r * 0.58, r * 1.62, 0.103 * envelope * tune.steam);
      }
    }
    ctx.globalAlpha = 1;
  }
  function harbor(t) {
    if (!tune.lamps) return;
    map.lights.forEach(([x, y, w, warm, near], i) => {
      const p = i * 2.39996;
      const power = 0.5 + 0.5 * sin(p + t * (0.52 + 0.13 * (i % 5)) + 0.6 * sin(p + t * 0.45));
      const a = tune.lamps * (0.08 + 0.82 * smooth(power));
      const rad = w * (near ? 5.1 : 3.1);
      glow(warm ? amber : pale, x, y, rad, rad * 0.84, a * (near ? 0.62 : 0.42));
      glow(pale, x, y, w * 1.1, w * 0.81, a * 0.98);
      ctx.globalAlpha = sat(0.9 * a);
      ctx.fillStyle = warm ? '#fff5ba' : '#fff4e0';
      ctx.fillRect(x - w * 0.5, y - 0.7, w, near ? 1.9 : 1.45);
    });
    // Thin reflections travel independently under each bank of windows.
    map.water.forEach(([x, y, h, w], i) => {
      for (let j = 0; j < 9; j++) {
        const u = j / 9,
          p = 2.4 * i + 3.8 * j + t * (1.37 + 0.18 * (i % 4));
        const wave = 0.5 + 0.5 * cos(p);
        const a = (1 - u) * (0.13 + 0.63 * wave) * tune.lamps;
        glow(
          j % 3 ? amber : pale,
          x + sin(p * 1.7) * w * 0.34,
          y + u * h + 1.2 * sin(p),
          w * (0.48 + wave),
          1.2 + wave * 0.68,
          a,
        );
      }
    });
    ctx.globalAlpha = 1;
  }

  // Project a unit span at the screen plane. The outside world and the motion
  // surface share a single transform, even when the viewport changes mid-shot.
  const camera = window.THREE ? new THREE.PerspectiveCamera(90, 1, 0.05, 20) : null;
  const edge = camera ? new THREE.Vector3() : null;
  let centerY = 0,
    progress = 0,
    transition = null,
    inside = false;
  let frame = 0,
    previous = null,
    paintAt = -Infinity;
  function project() {
    const z = mix(1, 1 / 1.65, progress);
    let scale = 1 / z;
    if (camera) {
      camera.position.z = z;
      camera.updateMatrixWorld();
      scale = edge.set(1, 0, 0).project(camera).x;
    }
    const offset = (innerHeight / 2 - centerY) * progress * 0.55;
    plate.style.transform = surface.style.transform =
      'scale(' + scale + ') translateY(' + offset + 'px)';
  }
  function layout() {
    map = portrait.matches ? tall : wide;
    const isTall = portrait.matches,
      [iw, ih, x, y, w, h] = [...map.size, ...map.screen];
    const vw = innerWidth,
      vh = innerHeight;
    const scale = isTall
      ? Math.min((1.042 * vw) / iw, Math.max(vw / iw, vh / ih))
      : Math.max(Math.min(vw, vh * 2.23) / iw, vh / ih);
    const left = isTall ? Math.max(-vw * 0.047, (vw - iw * scale) * 0.46) : (vw - iw * scale) / 2,
      top = (vh - ih * scale) * (isTall ? (ih * scale > vh ? 0.405 : 0.49) : 0.18);
    centerY = top + (y + h * 0.5) * scale;
    Object.assign(plate.style, {
      width: iw * scale + 'px',
      height: ih * scale + 'px',
      left: left + 'px',
      top: top + 'px',
      transformOrigin: '50% ' + ((y + h * 0.5) / ih) * 100 + '%',
      maskImage:
        ih * scale < vh - 1
          ? 'linear-gradient(to bottom, transparent, black 8%, black 94%, transparent)'
          : vw > vh * 2.23
            ? 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)'
            : 'none',
    });
    Object.assign(glass.style, {
      width: (isTall ? vw : w * scale) + 'px',
      height: h * scale + 'px',
      left: (isTall ? 0 : left + x * scale) + 'px',
      top: top + y * scale + 'px',
    });
    glass.style.setProperty(
      '--unit',
      (isTall ? scale * 1.12 : Math.max(scale, Math.min(0.69, vw / 1280))) + 'px',
    );
    for (const key of ['width', 'height', 'left', 'top', 'maskImage', 'transformOrigin'])
      surface.style[key] = plate.style[key];
    if (surface.width !== iw || surface.height !== ih) {
      surface.width = iw;
      surface.height = ih;
    }
    project();
    resume();
  }
  function matchesPlate() {
    return plate.complete && plate.naturalWidth === map.size[0] && plate.naturalHeight === map.size[1];
  }
  function visible() {
    return !!ctx && !inside && !reduce.matches && matchesPlate();
  }
  function request() {
    if (!frame && !document.hidden && (transition || visible())) frame = requestAnimationFrame(tick);
  }
  function paint(t) {
    const close = eyelid(t);
    ctx.clearRect(0, 0, surface.width, surface.height);
    harbor(t);
    steam(t);
    locks(t);
    eyes(close);
  }
  function resume() {
    previous = null;
    paintAt = -Infinity;
    surface.hidden = !visible();
    request();
  }
  function finish(open, cb) {
    transition = null;
    inside = open;
    progress = open ? 1 : 0;
    project();
    wipe.style.opacity = '0';
    resume();
    cb?.();
  }
  function tick(now) {
    frame = 0;
    if (document.hidden) return;
    const dt = previous === null ? 0 : Math.min((now - previous) * 0.001, 0.075);
    previous = now;
    if (transition) {
      const { start, open, cb, duration } = transition;
      const s = sat((now - start) / duration);
      if (s >= 1 || reduce.matches) {
        finish(open, cb);
        return;
      }
      const u = s * s * s * (10 - 15 * s + 6 * s * s);
      progress = open ? u : 1 - u;
      wipe.style.opacity = String(open ? sat((s - 0.61) / 0.39) : sat(1 - s * 2.3));
      project();
    }
    surface.hidden = !visible();
    if (!surface.hidden) {
      elapsed += dt;
      const rapid = tune.blink && elapsed > nextBlink - 0.03;
      const gap = 1000 / (rapid ? 60 : tune.ambientFPS);
      if (now - paintAt >= gap - 0.75) {
        paint(elapsed);
        paintAt = now;
      }
    }
    request();
  }
  window.enterStudio = (open, callback, instant = false) => {
    if (instant || reduce.matches) {
      finish(open, callback);
      return;
    }
    wipe.style.background = '#080f1b';
    inside = false;
    transition = { start: performance.now(), open, cb: callback, duration: open ? 1120 : 785 };
    resume();
  };
  plate.addEventListener('load', layout);
  plate.addEventListener('error', resume);
  addEventListener('resize', layout);
  portrait.addEventListener('change', layout);
  reduce.addEventListener('change', resume);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else resume();
  });
  layout();
  document.body.classList.add('rendered');
})();

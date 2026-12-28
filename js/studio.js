/* Pixel studio. All the scenery is drawn locally on a grid, then attached to
   the objects of a Three.js scene. One world unit is a pixel at the desk. */
(() => {
  'use strict';
  const $ = (s) => document.querySelector(s),
    cnv = $('#studio'),
    reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let seed = 127;
  const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296,
    R = (a, b) => a + Math.floor(rand() * (b - a + 1)),
    one = (a) => a[R(0, a.length - 1)];
  const scene = new THREE.Scene(),
    camera = new THREE.PerspectiveCamera(34, 1, 0.5, 4000);
  let gpu = null,
    ctx = null;
  try {
    let gl =
      cnv.getContext('webgl2', { alpha: false, antialias: false }) ||
      cnv.getContext('webgl', { alpha: false, antialias: false });
    if (gl)
      gpu = new THREE.WebGLRenderer({ canvas: cnv, context: gl, antialias: false, alpha: false });
  } catch (e) {}
  if (gpu) {
    gpu.outputColorSpace = THREE.SRGBColorSpace;
    gpu.setClearColor(0x352354);
  } else {
    ctx = cnv.getContext('2d');
  }
  const objects = [],
    D = '#231937',
    dk = '#332040',
    beige = '#ffd9a7',
    plum = '#583254',
    hilite = '#fff2ca';
  let c, w, h, can;
  function sheet(width, height) {
    can = document.createElement('canvas');
    can.width = w = width;
    can.height = h = height;
    c = can.getContext('2d');
    c.imageSmoothingEnabled = false;
    return can;
  }
  function box(x, y, a, b, color) {
    c.fillStyle = color;
    c.fillRect(Math.round(x), Math.round(y), Math.round(a), Math.round(b));
  }
  function grad(top, bot, ...cols) {
    const g = c.createLinearGradient(0, top, 0, bot);
    cols.forEach((col, i) => g.addColorStop(i / (cols.length - 1), col));
    return g;
  }
  function line(x, y, a, b, color, s = 1) {
    let n = Math.max(Math.abs(x - a), Math.abs(y - b), 1);
    for (let i = 0; i <= n; i++) box(x + ((a - x) * i) / n, y + ((b - y) * i) / n, s, s, color);
  }
  function poly(points, col) {
    let ys = points.map((p) => p[1]);
    for (let y = Math.min(...ys); y < Math.max(...ys); y++) {
      let cuts = [];
      points.forEach(([x0, y0], i) => {
        let [x1, y1] = points[(i + 1) % points.length];
        if (y >= Math.min(y0, y1) && y < Math.max(y0, y1))
          cuts.push(x0 + ((x1 - x0) * (y - y0)) / (y1 - y0));
      });
      cuts.sort((a, b) => a - b);
      for (let i = 0; i < cuts.length; i += 2)
        box(Math.round(cuts[i]), y, Math.round(cuts[i + 1]) - Math.round(cuts[i]), 1, col);
    }
  }
  function oval(x, y, rx, ry, col) {
    for (let i = -ry; i <= ry; i++) {
      let a = Math.round(rx * Math.sqrt(1 - (i / ry) ** 2));
      box(x - a, y + i, 2 * a + 1, 1, col);
    }
  }
  function rr(x, y, a, b, r, color) {
    for (let i = 0; i < r; i++) {
      let offset = Math.round(r - Math.sqrt(r * r - (r - i - 0.42) ** 2));
      box(x + offset, y + i, a - 2 * offset, 1, color);
      box(x + offset, y + b - i - 1, a - 2 * offset, 1, color);
    }
    box(x, y + r, a, b - 2 * r, color);
  }
  function sprite(map, pal, x, y, k = 1) {
    map.forEach((row, j) =>
      [...row].forEach((id, i) => {
        if (pal[id]) box(x + i * k, y + j * k, k, k, pal[id]);
      }),
    );
  }
  function glow(x, y, r, col) {
    let g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, col);
    g.addColorStop(1, col.slice(0, 7) + '00');
    box(x - r, y - r, r * 2, r * 2, g);
  }
  function object(name, px, py, z, depth = 0, opts = {}) {
    const tex = new THREE.CanvasTexture(can);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.magFilter = tex.minFilter = THREE.NearestFilter;
    tex.generateMipmaps = false;
    const front = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    const side = new THREE.MeshBasicMaterial({
      color: opts.side || '#8a5160',
      transparent: true,
      depthWrite: false,
    });
    let m = new THREE.Mesh(
      depth ? new THREE.BoxGeometry(w, h, depth) : new THREE.PlaneGeometry(w, h),
      depth ? [side, side, side, side, front, side] : front,
    );
    m.name = name;
    m.userData = { px, py, z, depth, canvas: can, width: w, height: h, tex, ...opts };
    m.renderOrder = objects.length * 3;
    m.frustumCulled = false;
    if (depth) {
      side.side = THREE.FrontSide;
      front.side = THREE.FrontSide;
    }
    objects.push(m);
    scene.add(m);
    return m;
  }
  function mountain(y0, base, amp, col, rough) {
    let a = R(1, 200),
      t = 0;
    for (let x = 0; x < w; x++) {
      if (x % 3 === 0) t = t * 0.92 + rand() * rough - rough / 2;
      let y = Math.round(
        y0 + Math.sin(x * 0.028 + a) * amp + Math.cos(x * 0.073 + a) * amp * 0.38 + t,
      );
      box(x, y, 1, base - y, col);
    }
  }
  function buildings(base, maxH, col, windows, sm) {
    let pos = 0;
    while (pos < w) {
      let dx = R(sm ? 5 : 10, sm ? 18 : 31),
        y = base - R(8, maxH);
      box(pos, y, dx, base - y + 5, col);
      if (rand() < 0.75) box(pos + 2, y - R(1, 6), dx / 2, 7, col);
      if (rand() < 0.24) {
        box(pos + 4, y - R(6, 22), 1, 22, col);
        box(pos + 5, y - 8, 3, 7, col);
      }
      let gap = sm ? 3 : 5;
      for (let i = pos + 2; i < pos + dx - 1; i += gap)
        for (let j = y + 3; j < base; j += gap)
          if (rand() < 0.44) box(i, j, sm ? 1 : 2, R(1, 2), one(windows));
      pos += dx + R(0, 2);
    }
  }
  function cloud(x, y, r, colors) {
    let q = [];
    for (let i = 0; i < 12; i++) {
      let s = R(4, r);
      let v = R(-r * 3, r * 3);
      q.push([x + v, y - R(0, Math.floor((r * 3 - Math.abs(v)) * 0.32)), s, (s * 0.55) | 0]);
    }
    for (let k = 0; k < colors.length; k++) {
      q.forEach(([a, b, d, e]) => oval(a, b + k * 3, d, e, colors[k]));
      box(x - r * 3, y + k * 3, r * 6, 2, colors[k]);
    }
    for (let i = 0; i < 5; i++) box(x + R(-r * 4, r * 4), y + R(3, 13), R(3, r * 3), 1, colors[0]);
  }
  function sky() {
    sheet(1200, 660);
    box(
      0,
      0,
      w,
      h,
      grad(65, 418, '#15152f', '#25204d', '#594188', '#b968a1', '#ff947d', '#ffcc87'),
    );
    for (let a = 0; a < 430; a++) {
      let x = R(0, w),
        y = R(8, 342);
      box(x, y, 1, 1, one(['#fff8c7aa', '#f99de3', '#bbc7ed88']));
    }
    glow(823, 351, 136, '#ff875ecc');
    oval(823, 350, 34, 34, '#fff3b0');
    oval(823, 351, 32, 32, '#fff6ce');
    for (let i = 0; i < 22; i++)
      cloud(R(0, w), R(170, 291), R(5, 21), ['#ae69a1', '#765495', '#604581']);
    for (let i = 0; i < 27; i++)
      cloud(R(0, w), R(304, 376), R(4, 17), ['#ffc18e', '#ff998b', '#d97aa1']);
    for (let i = 0; i < 28; i++) box(R(0, w), R(320, 393), R(20, 97), R(1, 2), '#ffd8ad7a');
    mountain(383, h, 12, '#af638e', 5);
    mountain(396, h, 7, '#885184', 4);
    buildings(437, 43, '#885382', ['#ffb590', '#f59386'], true);
    buildings(446, 67, '#573e77', ['#d4809f', '#fecc87', '#c083ad', '#8b648f'], true);
    buildings(460, 72, '#372e5b', ['#ffd987', '#745587', '#ed7787', '#c88499'], false);
    box(0, 454, w, h, '#2a2048');
    object('Dusk • skyline', 0, 176, -930);
  }
  function room() {
    sheet(1040, 600); // Window frame, blind slats and loose power lines
    for (let side of [-1, 1]) {
      let xx = 520 + side * 267;
      box(xx - 5, 0, 13, h, D);
      box(xx, 0, 3, h, '#503050');
      box(xx + (side < 0 ? 6 : -5), 0, 2, h, '#a96275');
      box(side < 0 ? 0 : xx + 8, 0, 244, 600, grad(80, 375, '#1a1734', '#39264e', '#442441'));
      for (let i = 0; i < 11; i++) {
        let x = xx + (side > 0 ? 19 + i * 6 : -19 - i * 6);
        box(x, 0, 4, 600, '#170e293d');
      }
    }
    for (let i = 0; i < 4; i++) {
      let y = 82 + i * 16;
      box(250, y, 540, 10, '#281b40');
      box(250, y + 10, 540, 2, '#9d5576');
      box(250, y + 1, 540, 2, '#392853');
    }
    for (let x of [283, 288, 752, 756]) box(x, 30, 1, 117, dk);
    box(250, 329, 540, 7, '#3b244e');
    box(250, 336, 540, 2, '#c86a77');
    box(245, 366, 550, 16, D);
    box(245, 366, 550, 3, '#db7a7b');
    for (let j = 0; j < 2; j++)
      for (let x = 239; x < 790; x++)
        box(x, 269 + j * 7 + 32 * Math.sin((x - 243) / 87 + j * 0.04), 1, 1, '#392344');
    // Fairy lights on cable
    for (let x = 240; x < 805; x++) {
      let y = 163 + 18 * Math.cos((x - 244) / 53);
      box(x, y, 1, 2, dk);
      if ((x - 240) % 34 === 0) {
        box(x - 1, y, 3, 6, D);
        glow(x, y + 8, 20, '#ff9d5669');
        oval(x, y + 7, 3, 4, '#ff9b63');
        oval(x, y + 6, 2, 3, '#fff7a7');
      }
    }
    object('Studio • window', 0, 180, -250);
  }
  function table() {
    sheet(1160, 540);
    box(0, 6, w, h, grad(8, 148, '#97506a', '#d37d70', '#a45761', '#64354e'));
    box(0, 0, w, 7, '#3d2042');
    box(0, 4, w, 2, '#ef9d7b');
    for (let i = 0; i < 1200; i++) {
      box(R(0, w), R(4, 321), R(1, 40), 1, one(['#ffcca41e', '#a049561f', '#58204724']));
    }
    for (let j of [17, 42, 78, 129, 201, 294]) {
      box(0, j, w, 2, '#54284199');
      box(0, j + 2, w, 1, '#fac08f99');
    }
    for (let x of [350, 685, 932]) line(x, 6, x + (x - 580) * 0.25, 249, '#351a3c5e');
    oval(573, 52, 199, 30, '#35163171');
    oval(582, 70, 165, 23, '#36183792');
    oval(575, 79, 133, 13, '#281637');
    object('Workbench', 0, 504, -65);
  }
  function base() {
    sheet(305, 42);
    rr(7, 9, 291, 32, 9, D);
    rr(11, 8, 283, 27, 7, '#935368');
    rr(12, 8, 281, 23, 4, '#d99480');
    rr(15, 9, 275, 19, 4, '#f3c795');
    box(19, 10, 267, 8, '#b06e72');
    box(18, 29, 266, 2, '#ffdfb0');
    rr(18, 21, 95, 3, 1, '#93536a');
    for (let j = 0; j < 3; j++) box(21 + j * 32, 21, 24, 2, '#583252');
    rr(196, 19, 72, 6, 2, dk);
    box(198, 20, 65, 2, D);
    box(249, 25, 16, 1, '#fff2bd');
    box(180, 21, 7, 3, '#905b68');
    box(181, 21, 5, 2, '#b3f5b8');
    object('Floppy drive', 0, 273, -24, 0, { part: 'foot' });
  }
  function monitor() {
    // Cartridge-cream moulding with rounded steps, inset trim, vent grille
    sheet(320, 230);
    rr(0, 0, 320, 230, 18, D);
    rr(2, 2, 316, 225, 16, '#784861');
    rr(3, 2, 314, 221, 16, '#b37279');
    rr(4, 3, 311, 217, 14, '#e8a988');
    rr(5, 3, 308, 214, 13, grad(1, 218, '#fff2c8', '#ffdfae', '#ffd2a2', '#efb58d'));
    rr(9, 5, 299, 208, 10, grad(0, 212, '#fff9d6', '#ffe2b4', '#ffdda9', '#f6c998'));
    box(13, 9, 288, 201, grad(4, 210, '#ffeac4', '#ffdfb4', '#ffd9a6', '#f3c592'));
    box(20, 6, 275, 2, '#fffada');
    box(8, 17, 2, 174, '#fff1cb');
    box(310, 20, 2, 177, '#cd807b');
    rr(14, 14, 291, 183, 14, '#fff9cf');
    rr(14, 12, 291, 183, 14, '#c98179');
    rr(16, 14, 287, 179, 12, '#8a5366');
    rr(18, 16, 283, 176, 11, '#4d334e');
    rr(20, 18, 279, 172, 10, D);
    for (let i = 0; i < 15; i++) {
      let x = 24 + i * 5;
      box(x, 201, 3, 10, '#ffe7b1');
      box(x, 201, 3, 9, '#ca8075');
      box(x, 201, 2, 8, '#78435a');
      box(x, 201, 2, 3, dk);
    }
    rr(137, 200, 46, 11, 2, '#fce8b7');
    rr(137, 199, 46, 11, 2, '#9e5c63');
    rr(138, 200, 44, 9, 1, '#734655');
    c.fillStyle = '#ffe7b1';
    c.font = 'bold 8px monospace';
    c.textAlign = 'center';
    c.fillText('PAO-98', 160, 207);
    rr(258, 199, 9, 10, 3, '#b37068');
    rr(259, 200, 7, 7, 2, '#503450');
    box(260, 201, 5, 4, '#80f0be');
    box(260, 201, 3, 2, '#eaffbb');
    glow(262, 203, 10, '#88ffad76');
    rr(273, 197, 24, 16, 3, '#fff1bb');
    rr(273, 196, 24, 16, 3, '#7c4860');
    rr(275, 198, 20, 12, 2, '#c05460');
    rr(276, 198, 18, 9, 2, '#ff7868');
    box(278, 199, 14, 2, '#ffb18c');
    box(15, 218, 290, 2, '#dc977f');
    object('Console body', 0, 155, -4, 0, { part: 'cabinet' });
    // Rectangular solid chassis behind the rounded face
    sheet(300, 210);
    box(0, 0, w, h, '#be7674');
    object('Monitor case', 0, 156, -8, 45, { part: 'case', side: '#a56872' }).renderOrder = 7;
  }
  function display() {
    sheet(274, 166);
    box(0, 0, w, h, grad(0, 166, '#100d2c', '#231647', '#422974', '#9e5799', '#ff9286'));
    glow(144, 117, 88, '#9152af50');
    for (let i = 0; i < 140; i++) {
      let x = R(2, w - 2),
        y = R(0, 145);
      box(x, y, 1, 1, one(['#fffdd7a0', '#fba3a7', '#9287d8', '#d9ccf3']));
    }
    for (let i = 0; i < 15; i++) box(R(0, 263), R(117, 140), R(8, 30), 1, '#ffc3b64a');
    mountain(136, 166, 10, '#764a91', 4);
    mountain(143, 166, 9, '#503472', 3);
    box(0, 148, w, 18, grad(149, 166, '#f88f9d', '#7b4f9b', '#44326d'));
    for (let i = 0; i < 56; i++) box(R(12, 258), R(148, 165), R(2, 21), 1, '#ffdfc350');
    for (let i = 0; i < 98; i++) {
      let left = i < 49,
        x = left ? R(0, 77) : 274 - R(0, 77),
        y = Math.floor(128 + Math.min(x, 274 - x) * 0.46) + R(1, 6),
        a = R(3, 11);
      box(x, y, 1, 40, '#211a40');
      for (let j = 0; j < a; j++) {
        let q = Math.floor(j * 0.29);
        box(x - q, y - a + j, q * 2 + 1, 1, '#211a40');
      }
    }
    for (let xx = 0; xx < 78; xx++) {
      let top = 128 + xx * 0.46 + Math.sin(xx * 0.45) * 1.25;
      box(xx, top, 1, 44, '#211a40');
      box(273 - xx, top, 1, 44, '#211a40');
    }
    for (let y = 1; y < 166; y += 2) box(0, y, 274, 1, '#120d260e');
    for (let i = 0; i < 9; i++) {
      let clr = 'rgba(10,8,24,' + (0.25 - 0.026 * i) + ')';
      box(i, 0, 1, h, clr);
      box(w - 1 - i, 0, 1, h, clr);
      box(0, i, w, 1, clr);
    }
    rr(10, 6, 37, 2, 1, '#ede7ff27');
    rr(6, 9, 3, 15, 2, '#ede7ff1c');
    const d = object('Phosphor screen', 0, 144, 0, 0, { part: 'display' });
    return d;
  }
  function keyboard() {
    sheet(254, 59);
    poly(
      [
        [18, 1],
        [235, 1],
        [254, 46],
        [254, 55],
        [248, 59],
        [5, 59],
        [0, 55],
        [0, 46],
      ],
      '#311935',
    );
    poly(
      [
        [20, 3],
        [233, 3],
        [251, 46],
        [251, 54],
        [3, 54],
        [3, 46],
      ],
      '#ab6470',
    );
    poly(
      [
        [20, 3],
        [233, 3],
        [251, 46],
        [250, 50],
        [4, 50],
        [3, 46],
      ],
      '#ffdbab',
    );
    poly(
      [
        [22, 6],
        [231, 6],
        [245, 46],
        [10, 46],
      ],
      '#8a5366',
    );
    for (let r = 0; r < 5; r++) {
      let widths = [
          [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5],
          [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2],
          [1.8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.7],
          [2.2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5, 1.8],
          [1.4, 1.3, 1.3, 6, 1.2, 1.3, 1, 1, 1],
        ][r],
        base = 20 - r * 2.35,
        adj = (254 - 2 * base) / widths.reduce((a, b) => a + b),
        j = base;
      widths.forEach((a, i) => {
        let y = 6 + Math.floor(r * 7.9),
          x = Math.floor(j),
          len = Math.floor(j + a * adj) - x - 1;
        let accent = (r === 0 && i === 0) || (r === 4 && i === 3) || (r === 2 && i === 12),
          alt = a > 1 || i > 12 || r === 4;
        rr(x, y, len, 8, 1, accent ? '#a63a5a' : alt ? '#796199' : '#bc7b77');
        rr(x, y, len, 6, 1, accent ? '#fc807b' : alt ? '#c4a1c5' : '#fff0cc');
        box(x + 1, y, len - 2, 1, accent ? '#ffb381' : alt ? '#ebc9d1' : '#fffbdb');
        if (a < 3) box(x + 3, y + 2, 2, 1, accent ? '#fff0b5' : '#a46570');
        j += adj * a;
      });
    }
    object('Mechanical keyboard', 0, 319, 99, 0, { part: 'keys' });
  }
  function plant() {
    sheet(125, 151);
    oval(67, 140, 55, 7, '#31152f67');
    // stack of well-used books
    for (let i = 0; i < 3; i++) {
      let x = [7, 15, 4][i],
        y = 127 - i * 13,
        a = [107, 103, 105][i];
      rr(x, y, a, 16, 3, D);
      rr(x + 2, y + 2, a - 4, 12, 2, ['#8762ab', '#c76060', '#3f8589'][i]);
      box(x + 9, y + 4, a - 12, 7, '#ffcd9d');
      box(x + 9, y + 8, a - 12, 2, '#d58c7c');
      box(x + 9, y + 4, a - 12, 2, '#ffe1ab');
      box(x + 4, y + 3, 4, 9, '#fff7b53b');
    }
    // jade plant
    for (let i = 0; i < 23; i++) {
      let a = i * 0.73,
        q = R(38, 70),
        dx = Math.cos(a) * q * 0.83,
        dy = -Math.abs(Math.sin(a)) * q - 9,
        px = 57 + dx,
        py = 69 + dy;
      let tx = 57 + dx * 0.27,
        ty = 63 + dy * 0.28;
      line(57, 83, tx, ty, '#35515a', 3);
      let col = one([
        ['#234050', '#3b7b74', '#6fba88'],
        ['#193647', '#27676c', '#57a67e'],
        ['#19404a', '#35857c', '#91c477'],
      ]);
      let shape = [
        [tx, ty],
        [tx + dx * 0.34 + dy * 0.14, ty + dy * 0.28 - dx * 0.14],
        [px - 3, py],
        [px, py],
        [tx + dx * 0.42 - dy * 0.12, ty + dy * 0.27 + dx * 0.13],
      ].map((p) => p.map(Math.round));
      poly(shape, col[1]);
      for (let k = 0; k < 5; k++) line(...shape[k], ...shape[(k + 1) % 5], col[0]);
      line(tx, ty, px, py, col[2]);
      line(...shape[1], ...shape[2], col[2]);
    }
    rr(30, 92, 58, 9, 4, D);
    poly(
      [
        [27, 65],
        [91, 65],
        [85, 99],
        [34, 99],
      ],
      D,
    );
    poly(
      [
        [30, 69],
        [88, 69],
        [83, 97],
        [36, 97],
      ],
      '#c86260',
    );
    poly(
      [
        [33, 70],
        [81, 70],
        [78, 96],
        [38, 96],
      ],
      '#ec8467',
    );
    rr(23, 60, 72, 15, 3, D);
    rr(25, 62, 68, 10, 2, '#dd6b60');
    box(25, 62, 65, 5, '#ffac73');
    box(30, 63, 17, 2, '#ffd793');
    for (let x of [49, 66]) {
      box(x, 80, 3, 5, dk);
      box(x, 80, 1, 1, hilite);
    }
    box(56, 87, 6, 2, dk);
    box(54, 85, 2, 2, dk);
    box(62, 85, 2, 2, dk);
    box(43, 86, 6, 2, '#ffb180');
    box(69, 86, 6, 2, '#ffb180');
    object('Jade & books', -232, 211, 46, 0, { part: 'prop' });
  }
  function cat(blink) {
    sheet(147, 90);
    oval(76, 75, 66, 11, '#2714326b');
    // curled golden cat
    oval(89, 45, 49, 30, D);
    oval(89, 44, 47, 28, '#c86454');
    oval(86, 40, 46, 23, '#ef9356');
    oval(86, 35, 41, 18, '#ffb86b');
    oval(85, 30, 34, 12, '#ffd17c');
    for (let x of [78, 92, 106])
      poly(
        [
          [x, 19],
          [x + 6, 20],
          [x + 8, 35],
          [x + 5, 31],
        ],
        '#da7148',
      );
    oval(60, 56, 43, 22, '#ae5361');
    poly(
      [
        [12, 48],
        [15, 9],
        [37, 23],
        [52, 23],
        [72, 5],
        [76, 48],
      ],
      D,
    );
    poly(
      [
        [15, 48],
        [17, 14],
        [37, 26],
        [53, 26],
        [70, 10],
        [74, 47],
      ],
      '#ffbd72',
    );
    poly(
      [
        [19, 35],
        [20, 20],
        [32, 29],
      ],
      '#c46563',
    );
    poly(
      [
        [57, 25],
        [68, 16],
        [69, 31],
      ],
      '#c46563',
    );
    oval(44, 47, 35, 25, D);
    oval(44, 46, 33, 23, '#ffb56c');
    oval(46, 50, 31, 18, '#ed864f');
    oval(42, 44, 28, 19, '#ffc578');
    oval(44, 56, 25, 12, '#fff1c4');
    for (let x of [36, 43, 50])
      poly(
        [
          [x - 2, 25],
          [x + 2, 25],
          [x, 34],
        ],
        '#d96a49',
      );
    for (let x of [26, 54]) {
      if (blink) {
        box(x, 49, 10, 2, dk);
        box(x + 1, 50, 8, 2, dk);
      } else {
        box(x, 49, 9, 2, D);
        box(x - 1, 47, 2, 3, D);
        box(x + 8, 47, 2, 3, D);
      }
      box(x - 2, 53, 8, 3, '#ff8c7b');
    }
    box(42, 53, 5, 2, '#8e4d57');
    box(44, 55, 1, 2, D);
    box(41, 57, 3, 1, D);
    box(45, 57, 3, 1, D);
    for (let x of [26, 57]) {
      oval(x, 67, 12, 6, dk);
      oval(x, 66, 10, 5, '#ffe7ae');
      box(x - 3, 67, 1, 4, '#cf8468');
      box(x + 3, 67, 1, 4, '#cf8468');
    }
    for (let i = 0; i < 2; i++) {
      line(3, 51 + i * 8, 18, 53 + i * 4, dk);
      line(66, 53 + i * 4, 81, 51 + i * 8, dk);
    }
    // tail
    rr(72, 56, 66, 21, 10, dk);
    rr(73, 56, 63, 18, 9, '#d67054');
    rr(75, 56, 58, 13, 7, '#ffac62');
    rr(75, 56, 22, 14, 7, '#ffdc9a');
    for (let i of [101, 115]) box(i, 56, 5, 11, '#cc5d47');
    object('Sleeping cat', 227, 249, 69, 0, { part: 'cat' });
  }
  function coffee() {
    sheet(75, 75);
    oval(37, 66, 36, 6, '#43223fb4');
    rr(0, 20, 28, 33, 11, D);
    rr(3, 22, 24, 27, 9, '#d3b4bb');
    rr(8, 27, 16, 17, 6, dk);
    rr(14, 12, 55, 55, 10, D);
    rr(16, 12, 51, 53, 8, '#b892a9');
    rr(18, 13, 44, 48, 6, '#e2c6cd');
    rr(20, 14, 34, 45, 5, '#ffe5d1');
    oval(41, 13, 27, 9, D);
    oval(41, 13, 25, 7, '#fff6d7');
    oval(41, 14, 23, 5, '#63384a');
    oval(39, 15, 19, 4, '#945149');
    box(31, 13, 8, 1, '#ecac77');
    box(39, 15, 5, 1, '#ecac77');
    sprite(
      ['.pp..pp.', 'prrpprrp', 'prrrrrrp', 'prrrrrrp', '.prrrrp.', '..prrp..', '...pp...'],
      { p: '#ba5267', r: '#f37a7e' },
      30,
      32,
      3,
    );
    object('Coffee', -187, 302, 120, 0, { part: 'small' });
  }
  function mouse() {
    sheet(86, 78);
    oval(44, 66, 34, 8, '#311a3966');
    rr(24, 21, 42, 49, 15, dk);
    rr(26, 22, 38, 45, 14, '#b17478');
    rr(27, 22, 36, 40, 13, '#eda584');
    rr(28, 23, 32, 36, 12, '#ffdcaf');
    box(44, 22, 2, 20, '#a56868');
    box(28, 42, 34, 2, '#c48871');
    rr(42, 26, 6, 10, 2, dk);
    box(43, 28, 4, 6, '#96617f');
    box(30, 36, 2, 5, '#fff8cd');
    object('Mouse', 174, 309, 99, 0, { part: 'small' });
  }
  function leads() {
    sheet(700, 340);
    function cord(p) {
      for (let i = 0; i < p.length - 1; i++) {
        line(...p[i], ...p[i + 1], '#2c1d3d', 4);
        line(...p[i], ...p[i + 1], '#6e455b', 1);
      }
    }
    cord([
      [435, 255],
      [475, 258],
      [507, 267],
      [520, 274],
      [525, 286],
      [525, 299],
    ]);
    cord([
      [281, 262],
      [247, 263],
      [222, 267],
      [217, 273],
      [217, 279],
      [226, 284],
      [303, 284],
      [324, 295],
    ]);
    object('Cables', 0, 181, 8, 0, { part: 'prop' }).renderOrder = 8;
  }
  sky();
  room();
  table();
  base();
  monitor();
  const glass = display();
  leads();
  plant();
  cat(false);
  keyboard();
  mouse();
  coffee();
  const v = new THREE.Vector3(),
    v2 = new THREE.Vector3();
  let ww,
    hh,
    H,
    W,
    my = 0,
    shift = 0,
    mobile = false,
    sm = 1,
    zoom = 0,
    mx = 0,
    mz = 0,
    dx = 0,
    dy = 0,
    last = 0,
    dirty = true,
    pr = 1,
    frameId;
  const flat = $('#glass'),
    root = document.documentElement,
    origPos = 600;
  // 等比配置主場景，直式螢幕額外調整機殼高度與道具位置。
  function layout() {
    ww = innerWidth;
    hh = innerHeight;
    mobile = ww / hh < 0.94;
    H = Math.max(358, (360 * hh) / ww);
    W = (ww / hh) * H;
    sm = mobile ? Math.min(1.39, 1 + (H - 360) / 840) : 1;
    shift = (sm - 1) * 82;
    pr = Math.min(1.65, window.devicePixelRatio || 1, 2450 / ww, 1760 / hh);
    if (gpu) {
      gpu.setPixelRatio(pr);
      gpu.setSize(ww, hh, false);
    } else {
      cnv.width = ww * pr;
      cnv.height = hh * pr;
      ctx.imageSmoothingEnabled = false;
    }
    camera.fov = (2 * Math.atan((0.5 * H) / origPos) * 180) / Math.PI;
    camera.aspect = ww / hh;
    camera.updateProjectionMatrix();
    objects.forEach((m) => {
      let { px, py, z, depth, width, height, part } = m.userData;
      let k = (origPos - z) / origPos,
        sy = 1,
        sc = 1;
      if (part === 'cabinet' || part === 'display' || part === 'case') {
        sy = sm;
        py = 144 + (py - 144) * sm;
      }
      if (
        part === 'foot' ||
        part === 'keys' ||
        part === 'small' ||
        part === 'cat' ||
        part === 'prop' ||
        m.name === 'Workbench'
      )
        py += shift * 1.46;
      if (m.name === 'Workbench' && H > 590) {
        sy = 1 + (H - 590) / 940;
        py += (sy - 1) * 264;
      }
      if (m.name === 'Dusk • skyline' && H > 630) sy = H / 630;
      if (m.name === 'Studio • window' && H > 590) sy = H / 590;
      if (mobile) {
        if (part === 'small') {
          px *= 0.81;
          sc = 0.67;
          py += 58;
        }
        if (part === 'keys') {
          py += 19;
          sc = 0.82;
        }
        if (part === 'cat') {
          px = 135;
          py += 48;
          sc = 0.66;
        }
        if (m.name === 'Jade & books') {
          px = -150;
          py += 61;
          sc = 0.56;
        }
        if (m.name === 'Cables') sc = 0.85;
      }
      if (width >= 1000 && W > 990) m.scale.x = W / 970;
      else m.scale.x = 1;
      m.scale.x *= k * sc;
      m.scale.y = k * sc * sy;
      m.position.set(px * k, (180 - py) * k, z - depth * 0.5);
    });
    dirty = true;
    draw(performance.now(), true);
  }
  // 將 3D 螢幕四角投影至 DOM，使開始鍵保持清晰且可用鍵盤操作。
  function position(m) {
    let { depth, width, height } = m.userData;
    v.set(-width * 0.5, height * 0.5, depth * 0.5)
      .applyMatrix4(m.matrixWorld)
      .project(camera);
    v2.set(width * 0.5, -height * 0.5, depth * 0.5)
      .applyMatrix4(m.matrixWorld)
      .project(camera);
    return [
      ((v.x + 1) * ww) / 2,
      ((1 - v.y) * hh) / 2,
      ((v2.x - v.x) * ww) / 2,
      ((v.y - v2.y) * hh) / 2,
    ];
  }
  function draw(t, force) {
    if (!force && !dirty) return;
    const d = zoom;
    const dest = Math.max(W / 271, H / (164 * sm)) * 1.05;
    camera.position.set(mx * (1 - d), 36 * d + my * (1 - d), origPos * (1 - d + d / dest));
    camera.setViewOffset(ww, hh, (-mx * (1 - d) * hh) / H, (my * (1 - d) * hh) / H, ww, hh);
    camera.updateMatrixWorld();
    scene.updateMatrixWorld();
    const [x, y, pw, ph] = position(glass);
    flat.style.cssText =
      'left:' +
      x +
      'px;top:' +
      y +
      'px;width:' +
      pw +
      'px;height:' +
      ph +
      'px;--u:' +
      Math.min(pw / 274, ph / 166) +
      'px;';
    if (gpu) {
      gpu.render(scene, camera);
    } else if (ctx) {
      ctx.setTransform(pr, 0, 0, pr, 0, 0);
      ctx.fillStyle = '#1c1531';
      ctx.fillRect(0, 0, ww, hh);
      objects
        .slice()
        .sort((a, b) => a.renderOrder - b.renderOrder)
        .forEach((m) => {
          if (camera.position.z <= m.userData.z) return;
          let a = position(m);
          ctx.drawImage(m.userData.canvas, ...a);
        });
    }
    for (const [id, name] of [
      ['mug', 'Coffee'],
      ['cat', 'Sleeping cat'],
    ]) {
      let [ix, iy, iw, ih] = position(objects.find((m) => m.name === name));
      let o = $('#' + id);
      o.style.cssText = 'left:' + ix + 'px;top:' + iy + 'px;width:' + iw + 'px;height:' + ih + 'px';
    }
    dirty = false;
  }
  let trans = null;
  function tick(now) {
    frameId = 0;
    if (trans) {
      const p = Math.min(1, (now - trans.t) / trans.duration);
      let ease = p * p * p * (p * (p * 6 - 15) + 10);
      zoom = trans.from + (trans.to - trans.from) * ease;
      dirty = true;
      if (p >= 1) {
        let callback = trans.callback;
        trans = null;
        callback?.();
      }
    }
    if (!zoom && Math.abs(mx - dx) + Math.abs(my - dy) > 0.24) {
      mx += (dx - mx) * 0.12;
      my += (dy - my) * 0.12;
      dirty = true;
    }
    if (now - last >= 31 || !trans) {
      draw(now);
      last = now;
    }
    if (trans || dirty || (!zoom && Math.abs(mx - dx) + Math.abs(my - dy) > 0.24)) invalidate();
  }
  function invalidate() {
    if (!frameId) frameId = requestAnimationFrame(tick);
  }
  // 鏡頭從桌外推進 CRT，省略動畫設定開啟時直接顯示選單。
  window.enterStudio = (open, callback, instant = false) => {
    if (instant || reduced.matches) {
      trans = null;
      zoom = +open;
      dirty = true;
      draw(0, true);
      callback?.();
      return;
    }
    trans = { from: zoom, to: +open, t: performance.now(), duration: open ? 1260 : 800, callback };
    invalidate();
  };
  window.addEventListener('resize', layout);
  addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' || zoom || reduced.matches || trans) return;
      dx = (e.clientX / ww - 0.5) * 25;
      dy = (0.5 - e.clientY / hh) * 13;
      invalidate();
    },
    { passive: true },
  );
  layout();
  document.body.classList.add('rendered');
})();

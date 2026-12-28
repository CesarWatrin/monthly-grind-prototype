// The two 3D moments: the logo's bean on the home hero, and the bean fall that closes the page.
import { THREE, beanGeometry, beanMaterial, studio, makeRenderer } from './beans.js';
import { S, RM, scene, small, clamp, lerp, map, io, outE, inE } from './engine.js';

const FOV = 24, DIST = 9, WH = 2 * Math.tan(FOV * Math.PI / 360) * DIST;
const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(77);

function base(canvas, tint) {
  const lite = small(), r = makeRenderer(canvas, lite ? 1.4 : 1.6), sc = new THREE.Scene();
  sc.environment = studio(r, tint);
  const key = new THREE.DirectionalLight(0xfff0dc, 2.2); key.position.set(-3, 5, 6); sc.add(key);
  const cam = new THREE.PerspectiveCamera(FOV, 1, .1, 60); cam.position.z = DIST;
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  size(); const ro = new ResizeObserver(size); ro.observe(canvas);
  const off = () => { ro.disconnect(); r.dispose(); r.forceContextLoss?.(); };
  // If a device struggles, trade a little sharpness for fluid motion.
  let acc = 0, n = 0; const tune = dt => { acc += dt; if (++n < 45) return; const slow = acc / n > 1 / 40, pr = r.getPixelRatio(); acc = n = 0; if (slow && pr > .75) { r.setPixelRatio(Math.max(.7, pr * .8)); size(); } };
  return { lite, r, sc, cam, off, tune };
}

export function heroGL(section, canvas, target, state) {
  const { lite, r, sc, cam, off, tune } = base(canvas);
  const mat = beanMaterial(lite), hi = new THREE.Mesh(beanGeometry(lite ? 120 : 220), mat);
  sc.add(hi);
  // Companions, placed around the lettering. [x, y in half-viewports, z, scale]
  const spots = lite ? [[.92, .06, .5, .17], [.98, -.36, -.8, .12], [-.97, .84, -.4, .12], [-.84, -.6, .4, .14]]
    : [[-.9, .86, .5, .17], [.93, .8, 1.1, .22], [.03, -.62, .2, .1], [-.985, -.16, -1.4, .2], [.72, .66, -2, .13], [.37, -.44, -1.6, .11], [1.0, -.02, -.6, .14], [.1, -.93, 1.2, .15]];
  const g2 = beanGeometry(lite ? 40 : 72);
  const pals = spots.map(([x, y, z, s]) => { const m = new THREE.Mesh(g2, mat); m.scale.setScalar(s); m.userData = { x, y, z, s, a: rnd() * 6, b: rnd() * 6, w: .15 + rnd() * .35 }; sc.add(m); return m; });
  // Coffee grounds
  const N = lite ? 130 : 380, dust = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: 0x6a3018, roughness: .75 }), N);
  const D = Array.from({ length: N }, () => ({ a: rnd() * 6.28, r: .5 + Math.pow(rnd(), .6) * 3.4, y: (rnd() - .5) * 5, z: -4 + rnd() * 8, s: .006 + rnd() * rnd() * .032, w: .1 + rnd() * .3 }));
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E3 = new THREE.Euler(), V = new THREE.Vector3(), Z = new THREE.Vector3();
  sc.add(dust);

  const o = scene(section, ({ pin, vis, dt }) => {
    const p = RM ? 0 : pin; if (!state.hold) tune(dt);
    canvas.style.visibility = vis && p < .995 ? 'visible' : 'hidden';
    if (!vis || p >= .995) return;
    const vw = innerWidth, vh = canvas.clientHeight || innerHeight, u = WH / vh, asp = vw / vh, t = S.t;
    const q = target();                                      // where the logo's O sits, in px
    const land = RM || state.handoff ? 1 : outE(clamp((t - state.t0 - .5) / 1.1));
    const x0 = (q.x - vw / 2) * u, y0 = -(q.y - vh / 2) * u + (1 - land) * 3.2, s0 = q.h * u / 2 * 1.06;
    const x1 = small() ? .18 : WH * asp * .235, y1 = small() ? -.86 : -.05, s1 = small() ? .8 : 1.42;
    const a = map(p, .06, .44, 0, 1, io), b = map(p, .76, .985, 0, 1);
    const be = inE(b), bo = io(clamp(b * 1.5));
    const s = lerp(lerp(s0, s1, a), 15, be);
    hi.position.set(lerp(lerp(x0, x1, a), 0, bo), lerp(lerp(y0, y1, a), 0, bo) + Math.sin(t * .9) * .035 * (.3 + a) * (1 - bo), lerp(0, .2, a));
    hi.scale.setScalar(s);
    const spin = map(p, .06, .48, 0, 1, io) * Math.PI * 2 - map(p, .3, .48) * .45 + map(p, .5, .8) * .7; // crease faces the reader while the headline is up
    hi.rotation.set(
      lerp(.05 + a * -.35 + S.my * .22 + (1 - land) * 5, 0, bo),
      lerp(-.12 + spin + S.mx * .4, Math.PI * 2, bo),
      lerp(.2 + a * .62 + Math.sin(t * .6) * .05, .06, bo));
    pals.forEach((m, i) => {
      const d = m.userData, l = RM ? 1 : outE(clamp((t - state.t0 - .75 - i * .07) / 1.2)), out = map(p, .04, .5, 0, 1, inE);
      const X = d.x * WH * asp * .5, Y = d.y * WH * .5;
      m.position.set(X * (1 + out * 1.6) + S.mx * (d.z + 2) * .07, Y * (1 + out * .9) + (1 - l) * 4 + Math.sin(t * d.w + d.a) * .06 + p * 4 * (d.z + 3) * .22 - S.my * (d.z + 2) * .05, d.z + out * 5);
      m.rotation.set(d.a + t * d.w * .5 + p * 5, d.b + t * d.w * .7, d.a * .5 + p * 4);
      m.visible = out < .98;
    });
    const da = map(p, .2, .4) * (1 - map(p, .86, .96));
    dust.visible = da > .01;
    if (dust.visible) {
      D.forEach((d, i) => {
        const ang = d.a + t * d.w * .35 + p * 5;
        V.set(Math.cos(ang) * d.r * 1.5 + hi.position.x * .5, ((d.y + t * .05 * d.w + p * 6 * d.w + 9) % 5) - 2.5, d.z);
        Q.setFromEuler(E3.set(ang * 2, d.a + t * d.w, ang)); Z.set(d.s, d.s * .7, d.s * 1.2).multiplyScalar(da);
        dust.setMatrixAt(i, M.compose(V, Q, Z));
      });
      dust.instanceMatrix.needsUpdate = true;
    }
    if (state.hold && !state.first) return;   // one warm-up frame behind the loader, then wait for the bean
    r.render(sc, cam);
    if (state.first) { state.first(); state.first = null; }
  });
  o.off = off;
}

export function fallGL(section, canvas) {
  const { lite, r, sc, cam, off, tune } = base(canvas, 0xf26468);
  const N = lite ? 34 : 84, mesh = new THREE.InstancedMesh(beanGeometry(lite ? 36 : 56), beanMaterial(true), N);
  mesh.frustumCulled = false; sc.add(mesh);
  const B = Array.from({ length: N }, () => { const z = -5 + rnd() * 6.4; return { x: rnd() * 2 - 1, y: rnd(), z, s: .13 + rnd() * .15, a: rnd() * 6, b: rnd() * 6, v: .05 + rnd() * .07, w: .3 + rnd() * .9, px: 0, py: 0 }; });
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E3 = new THREE.Euler(), V = new THREE.Vector3(), Z = new THREE.Vector3();
  const o = scene(section, ({ vis, dt }) => {
    if (!vis) return; tune(dt);
    const asp = canvas.clientWidth / canvas.clientHeight, boost = 1 + clamp(Math.abs(S.v) / 900, 0, 5);
    B.forEach((b, i) => {
      const H = 2 * Math.tan(FOV * Math.PI / 360) * (DIST - b.z), W = H * asp;
      if (!RM) b.y -= b.v * dt * boost;
      if (b.y < -.12) { b.y = 1.12; b.x = rnd() * 2 - 1; }
      // Keep the middle readable: beans drift to the sides as they pass the headline.
      const mid = clamp((.5 - Math.abs(b.y - .5)) * 5), k = mid * mid * (3 - 2 * mid), side = b.x < 0 ? -1 : 1, ax = Math.abs(b.x);
      const x = side * lerp(ax, lite ? .93 + ax * .2 : .76 + ax * .34, k) * W * .5, y = (b.y - .5) * H * 1.2;
      const dx = x - S.mx * W / 2, dy = y + S.my * H / 2, d = Math.hypot(dx, dy), f = clamp(1 - d / 1.5) * .7;
      b.px = lerp(b.px, dx / (d || 1) * f, .08); b.py = lerp(b.py, dy / (d || 1) * f, .08);
      V.set(x + b.px, y + b.py, b.z);
      Q.setFromEuler(E3.set(b.a + S.t * b.w * .8, b.b + S.t * b.w * .6, b.a)); Z.setScalar(b.s);
      mesh.setMatrixAt(i, M.compose(V, Q, Z));
    });
    mesh.instanceMatrix.needsUpdate = true;
    r.render(sc, cam);
  });
  o.off = off;
}

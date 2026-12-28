// Scroll engine: one frame loop, scroll position smoothed so scrubbed scenes have inertia
// while the page itself keeps native scrolling.
export const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
export const small = () => innerWidth <= 800;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const map = (p, a, b, c = 0, d = 1, e = x => x) => lerp(c, d, e(clamp((p - a) / (b - a))));
export const io = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export const outE = t => 1 - Math.pow(1 - t, 3);
export const inE = t => t * t * t;
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];

export const S = { y: scrollY, raw: scrollY, v: 0, mx: 0, my: 0, tx: 0, ty: 0, t: 0 };
let scenes = [], io1;
addEventListener('pointermove', e => { S.tx = e.clientX / innerWidth * 2 - 1; S.ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });

export function scene(el, fn, always = false) { const o = { el, fn, always, top: 0, h: 1 }; scenes.push(o); measure(o); return o; }
function measure(o) { const r = o.el.getBoundingClientRect(); o.top = r.top + scrollY; o.h = r.height; }
export const remeasure = () => scenes.forEach(measure);
export function clearScenes() { scenes.forEach(o => o.off?.()); scenes = []; io1?.disconnect(); }
new ResizeObserver(remeasure).observe(document.body);
addEventListener('resize', remeasure);

let last = performance.now();
function tick(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  S.t += dt; S.raw = scrollY;
  const py = S.y; S.y += (S.raw - S.y) * (RM ? 1 : 1 - Math.exp(-dt * 9));
  if (Math.abs(S.raw - S.y) < .15) S.y = S.raw;
  S.v = lerp(S.v, (S.y - py) / Math.max(dt, .001), .2);
  S.mx = lerp(S.mx, S.tx, .06); S.my = lerp(S.my, S.ty, .06);
  const vh = innerHeight;
  for (const o of scenes) {
    const from = S.y + vh - o.top, vis = from > -vh * .4 && S.y < o.top + o.h + vh * .4;
    if (vis || o.always) o.fn({ pin: clamp((S.y - o.top) / Math.max(1, o.h - vh)), pass: clamp(from / (vh + o.h)), vis, dt, vh });
    else if (o.wasVis) o.fn({ pin: clamp((S.y - o.top) / Math.max(1, o.h - vh)), pass: clamp(from / (vh + o.h)), vis, dt, vh });
    o.wasVis = vis;
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

// Headings: each word rises out of its own line.
export function split(el) {
  let k = 0;
  const walk = n => [...n.childNodes].forEach(c => {
    if (c.nodeType === 3) {
      const f = document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach(w => {
        if (!w.trim()) return f.append(w);
        const o = document.createElement('span'), i = document.createElement('span');
        o.className = 'w'; o.style.setProperty('--k', k++); i.textContent = w; o.append(i); f.append(o);
      });
      c.replaceWith(f);
    } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
  });
  walk(el);
}

export function wire(root, when = Promise.resolve()) {
  $$('[data-split]', root).forEach(split);
  io1 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io1.unobserve(e.target); } }), { rootMargin: '0px 0px -9% 0px', threshold: .05 });
  const watch = io1; when.then(() => $$('[data-split],.rise,.unveil,.pop', root).forEach(e => watch.observe(e)));
  if (!RM) $$('[data-par]', root).forEach(el => {
    const k = +el.dataset.par, r = +(el.dataset.rot || 0), par = el.parentElement;
    scene(par, ({ pass }) => { const d = (pass - .5) * 2; el.style.transform = `translate3d(0,${(-d * k * (small() ? 55 : 100)).toFixed(1)}px,0) rotate(${(d * r).toFixed(2)}deg)`; });
  });
  if (FINE && !RM) {
    $$('.btn', root).forEach(b => {
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .34}px)`; });
      b.addEventListener('pointerleave', () => b.style.transform = '');
    });
    $$('[data-tilt]', root).forEach(t => {
      const im = $('img', t);
      t.addEventListener('pointermove', e => { const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; im.style.transform = `rotateY(${x * 34}deg) rotateX(${-y * 20}deg) scale(1.04)`; im.style.transition = 'transform .12s linear'; });
      t.addEventListener('pointerleave', () => { im.style.transition = 'transform .9s cubic-bezier(.3,1.5,.5,1)'; im.style.transform = ''; });
    });
  }
  $$('.rail', root).forEach(dragRail);
}

function dragRail(r) {
  if (FINE) {
    let x0, s0, moved, down = false;
    r.addEventListener('pointerdown', e => { if (e.button) return; down = true; moved = false; x0 = e.clientX; s0 = r.scrollLeft; });
    addEventListener('pointermove', e => { if (!down) return; if (Math.abs(e.clientX - x0) > 6) { moved = true; r.classList.add('drag'); } if (moved) r.scrollLeft = s0 - (e.clientX - x0); });
    addEventListener('pointerup', () => { down = false; setTimeout(() => r.classList.remove('drag'), 30); });
    r.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
    r.addEventListener('dragstart', e => e.preventDefault());
  }
  const go = d => r.scrollBy({ left: d * Math.min(r.clientWidth * .7, 620), behavior: RM ? 'auto' : 'smooth' });
  r.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { go(1); e.preventDefault(); } if (e.key === 'ArrowLeft') { go(-1); e.preventDefault(); } });
  const a = r.closest('section')?.querySelector('.arrows');
  a?.children[0].addEventListener('click', () => go(-1)); a?.children[1].addEventListener('click', () => go(1));
}

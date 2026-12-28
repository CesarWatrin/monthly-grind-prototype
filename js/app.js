import { PLANS, item, money } from './data.js';
import * as V from './views.js';
import { logo, awning, defs, beanIcon, setStage } from './parts.js';
import { $, $$, S, RM, FINE, small, clamp, lerp, map, io, outE, inE, scene, clearScenes, wire, remeasure } from './engine.js';

/* ── Shell ── */
const LINKS = [['subscription', 'Subscription'], ['roaster', 'Roaster of the month'], ['shop', 'Shop'], ['story', 'Our story']];
$('#shell').innerHTML = `${defs}
<header class="nav" id="nav"><a class="brand" href="#home" aria-label="The Monthly Grind, home">${logo()}</a>
 <nav aria-label="Main"><ul>${LINKS.map(([h, t]) => `<li><a href="#${h}">${t}</a></li>`).join('')}</ul></nav>
 <button type="button" class="cartb" id="cartb">Cart <b><i>0</i></b></button><a class="btn sm" href="#subscription">Subscribe</a>
 <button type="button" class="menub" id="menub" aria-label="Open menu"><span></span></button></header>
<div class="menu" id="menu" role="dialog" aria-label="Menu" aria-hidden="true"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:auto"><div style="width:98px">${logo()}</div><button type="button" class="x" data-close>Close</button></div>
 <nav aria-label="Menu">${[['home', 'Home'], ...LINKS.map(([h, t]) => [h, t.replace('Roaster of the month', 'Roaster')])].map(([h, t]) => `<a class="disp" href="#${h}">${t}</a>`).join('')}</nav><a class="btn wide" style="margin-top:26px" href="#subscription">Subscribe from $20 a month${beanIcon}</a>${awning(9)}</div>
<div class="veil" id="veil"></div>
<aside class="drawer" id="drawer" role="dialog" aria-label="Cart" aria-hidden="true">${awning(9)}<header><h2 class="m">Your cart</h2><button type="button" class="x" data-close>Close</button></header><div class="lines"></div><div class="sum"></div></aside>
<div class="bar" id="bar"><a class="btn wide coral" href="#subscription">Subscribe from $20 a month${beanIcon}</a></div>
<div class="wipe" id="wipe" aria-hidden="true">${Array.from({ length: 10 }, (_, k) => `<i style="--k:${k}"></i>`).join('')}</div>
<div class="toast" id="toast" role="status"></div><div class="cur" id="cur" aria-hidden="true"></div>`;
$('#foot').innerHTML = `<div class="g"><div><h2 class="l">Let us tell you more</h2><p style="margin-top:12px">Get some coffee stories from The Monthly Grind.</p><form id="news"><label class="sr" for="news-email">Email address</label><input id="news-email" type="email" placeholder="Your email" autocomplete="email" required><button>Sign up</button></form></div>
 <ul>${LINKS.map(([h, t]) => `<li><a href="#${h}">${t}</a></li>`).join('')}</ul>
 <ul><li><a href="https://www.instagram.com/themonthlygrind">Instagram</a></li><li><a href="https://themonthlygrind.com/pages/contact">Contact</a></li><li><a href="https://themonthlygrind.com/policies/shipping-policy">Shipping</a></li><li><a href="https://themonthlygrind.com/policies/refund-policy">Returns</a></li><li class="mail">hello@themonthlygrind.com</li></ul></div>
 <p class="legal small"><span>© 2026 The Monthly Grind</span><span>Design prototype. Prices and products come from the current store. The roaster of the month is sample content, and checkout is not connected.</span></p>
 <div class="giant" aria-hidden="true">${logo('#F26468', '#250A06')}</div>`;

const nav = $('#nav'), view = $('#view');
let toastT; const toast = t => { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 3400); };

/* ── Cart (mock of the Storefront cart; kept in this browser only) ── */
let cart = []; try { cart = JSON.parse(localStorage.getItem('tmg-cart')) || []; } catch { }
const line = l => l.plan ? { ...PLANS.find(p => p.id === l.plan), sub: true } : item(l.id);
function drawCart() {
  const n = cart.reduce((a, l) => a + l.q, 0), sum = cart.reduce((a, l) => a + l.q * (line(l)?.price || 0), 0), hasSub = cart.some(l => l.plan);
  $('#cartb i').textContent = n; $('#cartb').setAttribute('aria-label', `Cart, ${n} item${n === 1 ? '' : 's'}`);
  $('.lines').innerHTML = cart.length ? cart.map((l, i) => {
    const p = line(l), bag = l.plan || p.roaster;
    return `<div class="line" style="--c:${l.plan ? '#1F5FA6' : p.c}"><div class="th"><img class="${bag ? '' : 'cov'}" src="img/${l.plan ? 'bag-fidel' : p.roaster ? 'bag-' + p.id : (l.img || p.imgs[0])}.webp" alt=""></div><div><b>${p.name}</b><p class="small">${l.plan ? `${p.bags} bag${p.bags > 1 ? 's' : ''}, every month` : p.roaster || (p.opts?.Color ? '' : p.sub)}${l.o ? (p.opts?.Color ? '' : '<br>') + l.o : ''}</p><div class="qty"><button type="button" data-q="${i},-1" aria-label="Remove one">−</button><span>${l.q}</span><button type="button" data-q="${i},1" aria-label="Add one">+</button></div></div><b>${money(p.price * l.q)}</b></div>`;
  }).join('') : `<div style="display:grid;gap:18px;justify-items:center;text-align:center;padding:50px 10px"><img src="img/bean-a.webp" alt="" width="96"><p class="m disp">Nothing brewing yet.</p><a class="btn" href="#subscription">See the subscription</a></div>`;
  $('.sum').innerHTML = cart.length ? `${hasSub ? '' : `<p class="small" style="margin-bottom:14px">Want a new roaster next month too? <a href="#subscription">Subscribe from $20</a>.</p>`}<div class="tot"><span>Subtotal${hasSub ? ', first month' : ''}</span><span class="price" style="font-size:40px">${money(Math.round(sum * 100) / 100)}</span></div><button type="button" class="btn wide coral" id="pay">Go to checkout${beanIcon}</button>` : '';
  $('.sum').style.display = cart.length ? '' : 'none';
  try { localStorage.setItem('tmg-cart', JSON.stringify(cart)); } catch { }
}
function add(l) {
  const f = cart.find(x => x.id === l.id && x.plan === l.plan && x.o === l.o);
  if (l.plan) { cart = cart.filter(x => !x.plan); cart.unshift({ ...l, q: 1 }); } else if (f) f.q++; else cart.push({ ...l, q: 1 });
  drawCart(); const b = $('#cartb'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); open('drawer');
}

/* ── Overlays ── */
let lastFocus;
function open(id) { lastFocus = document.activeElement; close(true); const d = $('#' + id); d.classList.add('on'); d.setAttribute('aria-hidden', 'false'); if (id === 'drawer') $('#veil').classList.add('on'); document.documentElement.style.overflow = 'hidden'; setTimeout(() => $('.x', d).focus({ preventScroll: true }), 60); }
function close(silent) { ['drawer', 'menu'].forEach(i => { const d = $('#' + i); d.classList.remove('on'); d.setAttribute('aria-hidden', 'true'); }); $('#veil').classList.remove('on'); document.documentElement.style.overflow = ''; if (!silent) lastFocus?.focus?.({ preventScroll: true }); }
addEventListener('keydown', e => e.key === 'Escape' && close());

document.addEventListener('click', e => {
  const t = e.target.closest('button,a,#veil'); if (!t) return;
  if (t.id === 'cartb') return open('drawer');
  if (t.id === 'menub') return open('menu');
  if (t.id === 'veil' || 'close' in t.dataset) return close();
  if (t.dataset.q) { const [i, d] = t.dataset.q.split(',').map(Number); cart[i].q += d; if (cart[i].q < 1) cart.splice(i, 1); return drawCart(); }
  if (t.id === 'pay') return toast('In production, this opens Shopify Checkout.');
  if ('addplan' in t.dataset) return add({ plan: t.closest('[data-config]').dataset.plan });
  if (t.dataset.add) { const o = $$('.opt', view).map(x => $('[aria-pressed=true]', x).textContent).join(', '); return add({ id: t.dataset.add, o, img: $('[data-main]', view)?.getAttribute('src').match(/img\/(.*)\.webp/)?.[1] }); }
  const a = t.closest('a[href^="#"]');
  if (a) { close(true); if (a.hash === location.hash || (a.hash === '#home' && !location.hash)) { e.preventDefault(); scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); } }
});
$('#news').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast('Thanks. The live site will connect this to your mailing list.'); });

/* ── Loader ── the page prepares behind it; `go` is the moment the curtain opens */
const root = document.documentElement;
let loading = root.classList.contains('loading');
const go = loading ? new Promise(r => addEventListener('tmg:go', () => { loading = false; r(); }, { once: true })) : Promise.resolve();
const seen = im => im.complete && im.naturalWidth ? im.decode?.().catch(() => { }) : new Promise(r => { im.onload = im.onerror = r; });
async function settle(key, frame) {
  window.TMG?.page(); await window.TMG?.css; await new Promise(r => setTimeout(r, 30));
  const top = $$('img', view).filter(i => { const b = i.getBoundingClientRect(); return b.width && b.top < innerHeight && b.bottom > 0 && b.left < innerWidth && !i.closest('.months'); });
  Promise.all([document.fonts?.ready, frame, ...top.map(seen)]).then(() => window.TMG?.ready());
  // Once the first screen is up, quietly fetch what comes next on the home page.
  go.then(() => setTimeout(() => $$('.months img', view).forEach(i => i.loading = 'eager'), 900));
}

/* ── Page behaviours ── */
const nap = () => document.fonts?.ready || Promise.resolve();
const gl = () => import('./scenes.js');

function config(root) {
  $$('[data-config]', root).forEach(c => {
    const st = $('[data-stage]', c), bs = $$('[data-plan]', c), tk = $('[data-ticket]', c);
    const pick = (id, focus) => {
      const p = PLANS.find(x => x.id === id); c.dataset.plan = id;
      bs.forEach(b => { const on = b.dataset.plan === id; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
      setStage(st, p.bags); $('[data-price]', c).textContent = money(p.price);
      if (tk) { $('[data-pname]', c).textContent = p.name; $('[data-pbags]', c).textContent = p.bags + (p.bags > 1 ? ' bags' : ' bag'); $('[data-pper]', c).textContent = money(Math.round(p.price / p.bags * 100) / 100); tk.classList.remove('printing'); void tk.offsetWidth; tk.classList.add('printing'); }
    };
    bs.forEach((b, i) => { b.onclick = () => pick(b.dataset.plan); b.onkeydown = e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pick(PLANS[(i + d + 3) % 3].id, true); } }; });
    pick('house');
  });
  $$('.swap [data-stage]', root).forEach(s => setStage(s, 3));
}

function homePage(root) {
  const hero = $('#hero', root), L = $$('.mark .L', hero), van = $('.van', hero), ink = $('.ink', hero), copy = $('.hcopy', hero), hl = $$('.hl>span', hero), slit = $('.slit', hero), still = $('.still', hero), oref = $('#oref', hero), state = { t0: loading ? Infinity : S.t, handoff: loading, hold: loading };
  const frame = new Promise(r => state.first = r);
  go.then(() => { if (state.handoff) { state.t0 = S.t; setTimeout(() => state.hold = false, RM ? 0 : 880); } setTimeout(() => $('.drop', hero)?.classList.remove('drop'), 2100); });
  const half = L.length / 2, seed = [[-1, -.9], [-.7, -1.3], [-.4, -1], [-.15, -1.4], [.2, -1.2], [.45, -.95], [.7, -1.35], [.9, -1], [1.1, -.8], [-.9, 1], [-.5, 1.4], [0, 1.1], [.5, 1.5], [.95, 1]];
  let rect = null; const O = () => { const r = oref.getBoundingClientRect(), pr = $('.pin', hero).getBoundingClientRect(); return { x: r.left + r.width / 2 - pr.left, y: r.top + r.height / 2 - pr.top, h: r.height }; };
  if (!RM) scene(hero, ({ pin: p, vh }) => {
    const vw = innerWidth, k = map(p, .03, .42, 0, 1, inE), unit = 1002 / Math.max(1, hero.querySelector('.mark').clientWidth);
    if (k > 0 || L[0].style.transform) L.forEach((g, i) => { const [x, y] = seed[i % half]; g.style.transform = k ? `translate(${(x * vw * .62 * k * unit).toFixed(1)}px,${(y * vh * .95 * k * unit).toFixed(1)}px) rotate(${(x * 74 * k).toFixed(1)}deg)` : ''; });
    van.style.transform = `translate3d(${(map(p, .02, .34, 0, 1, inE) * 75).toFixed(2)}vw,0,0) rotate(${-map(p, .02, .1) * 1.4}deg)`;
    const c = map(p, .02, .15); copy.style.opacity = 1 - c; copy.style.transform = `translateY(${-c * 50}px)`; copy.style.visibility = c > .99 ? 'hidden' : '';
    const o = O(), ka = map(p, .06, .44, 0, 1, io), ix = lerp(o.x, vw * (small() ? .5 : .735), ka), iy = lerp(o.y, vh * .5, ka); ink.style.transform = `translate(${ix}px,${iy}px) rotate(14deg) scale(${map(p, .13, .43, 0, 1, inE) * Math.hypot(vw, vh) / 34})`;
    hl.forEach((s, i) => { const a = map(p, .32 + i * .022, .48 + i * .022, 0, 1, outE), b = map(p, .7 + i * .008, .79 + i * .008, 0, 1, inE); s.style.visibility = a > 0 && b < 1 ? '' : 'hidden'; s.style.transform = `translate3d(0,${((1 - a) * 118 - b * 130).toFixed(2)}%,0) rotate(${((1 - a) * 6).toFixed(2)}deg)`; });
    const s = map(p, .90, 1, 0, 1, inE); slit.style.clipPath = `ellipse(${(s * 82).toFixed(2)}vw ${(s ? 55 + s * 90 : 0).toFixed(2)}vh at 50% 50%)`;
    still.style.opacity = map(p, .36, .46) * (1 - map(p, .7, .79));
    nav.classList.toggle('bare', p < .3);
    hero.dataset.nav = p > .33 && p < .95 ? 'light' : 'dark';
  }); else nav.classList.remove('bare');

  // Months: the wall of bags slides sideways on desktop, stacks on phones.
  const mo = $('.months', root), track = $('.track', mo), arts = $$('.mo', mo), tab = $('.mtabs', mo), dot = $('i', tab);
  if (!RM) scene(mo, ({ pin: p }) => {
    if (small()) { arts.forEach(a => { const r = a.getBoundingClientRect(), d = clamp(r.top / innerHeight, -1, 1); $('.bag', a) && ($('.bag', a).style.transform = `rotate(${d * 16}deg) translateY(${d * 60}px)`); }); return; }
    const n = arts.length, e = map(p, .02, .98), x = e * (n - 1);
    track.style.transform = `translate3d(${-x * innerWidth}px,0,0)`;
    arts.forEach((a, i) => { const d = i - x; if (Math.abs(d) > 1.2) return; const b = $('.bag', a), nm = $('.name', a); if (b) b.style.transform = `translateX(${d * 14}vw) rotate(${d * 22}deg)`; if (nm) nm.style.transform = `translate(${d * -26}vw,-60%)`; });
    const cur = Math.round(x), st = getComputedStyle(arts[cur]);
    tab.style.setProperty('--mi', st.getPropertyValue('--i') || '#2F0D08'); tab.style.setProperty('--mc', cur === n - 1 ? '#F6ECDA' : st.getPropertyValue('--c'));
    dot.style.transform = `translateX(${x / n * tab.clientWidth}px) rotate(${14 + x * 180}deg)`;
  });
  $$('button', tab).forEach(b => b.onclick = () => { const r = mo.getBoundingClientRect(), top = r.top + scrollY, k = .02 + b.dataset.m / (arts.length - 1) * .96; scrollTo({ top: top + k * (r.height - innerHeight), behavior: 'smooth' }); });

  const turn = $('[data-turn]', root);
  if (!RM) scene(turn.closest('section'), ({ pass }) => { turn.style.transform = `rotate(${lerp(-15, 9, pass)}deg) translateY(${lerp(7, -7, pass)}%)`; });

  gl().then(m => { try { m.heroGL(hero, $('#gl', hero), O, state); hero.classList.add('gl-on'); } catch (e) { hero.classList.add('no-gl'); state.first?.(); } }).catch(() => { hero.classList.add('no-gl'); state.first?.(); });
  return frame;
}

function closingFall(root) {
  const e = $('#end', root); if (!e) return;
  const ob = new IntersectionObserver(x => { if (!x[0].isIntersecting) return; ob.disconnect(); gl().then(m => { try { m.fallGL(e, $('canvas', e)); } catch { e.classList.add('no-fall'); } }).catch(() => e.classList.add('no-fall')); }, { rootMargin: '60%' });
  ob.observe(e);
}

function roasterPage(root) {
  const st = $('[data-story]', root), path = $('#route', st), done = $('#routed', st), rider = $('#rider', st), len = path.getTotalLength(); done.style.strokeDasharray = len;
  const ride = k => { const q = path.getPointAtLength(len * k); rider.setAttribute('transform', `translate(${q.x} ${q.y}) rotate(${k * 560})`); done.style.strokeDashoffset = len * (1 - k); };
  ride(RM ? 1 : 0);
  if (!RM) {
    scene(st, ({ pin }) => ride(map(pin, .12, .92, 0, 1, io)));
    const g = $('.grow', root), fr = $('.fr', g), im = $('img', fr), cap = $('.cap', g);
    scene(g, ({ pin }) => { const k = map(pin, 0, .62, 0, 1, io), i = 1 - k; fr.style.clipPath = `inset(${i * 17}% ${i * (small() ? 14 : 34)}% ${i * 17}% ${i * (small() ? 14 : 34)}%)`; im.style.transform = `scale(${lerp(1.3, 1.02, k)})`; cap.style.opacity = map(pin, .5, .7); cap.style.transform = `translateY(${(1 - map(pin, .5, .75, 0, 1, outE)) * 60}px)`; });
  }
}

function storyPage(root) {
  const t = $('[data-talk]', root), ln = $$('.ln', t), bn = $$('.bn', t), n = ln.length;
  if (RM) return;
  scene(t, ({ pin: p }) => {
    ln.forEach((l, i) => { const a = i / n, b = (i + 1) / n, inn = i ? map(p, a - .02, a + .05, 0, 1, outE) : 1, out = i < n - 1 ? map(p, b - .06, b - .01, 0, 1, inE) : 0; l.style.opacity = Math.min(inn, 1 - out); l.style.transform = `translateY(${(1 - inn) * 70 - out * 70}px) scale(${lerp(.94, 1, inn)})`; });
    bn.forEach((b, i) => b.style.transform = `translate3d(${S.mx * (i + 1) * 9}px,${(-p * (i + 1) * 26).toFixed(1)}vh,0) rotate(${p * (140 + i * 90)}deg)`);
  });
}

function shopPage(root) {
  const tabs = $$('[data-tab]', root), secs = $$('[data-shop]', root);
  tabs.forEach(b => b.onclick = () => { tabs.forEach(x => x.setAttribute('aria-pressed', x === b)); const k = b.dataset.tab; const to = secs.find(s => s.dataset.shop === k); if (k === 'all' || k === 'coffee') scrollTo({ top: 0, behavior: 'smooth' }); else to.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); });
}

function productPage(root) {
  const main = $('[data-main]', root), swap = s => { main.style.opacity = 0; setTimeout(() => { main.src = `img/${s}.webp`; main.style.opacity = 1; }, RM ? 0 : 180); };
  $$('.opt', root).forEach(o => $$('button', o).forEach(b => b.onclick = () => { $$('button', o).forEach(x => x.setAttribute('aria-pressed', x === b)); if (o.dataset.opt === 'Color') { const k = [...o.querySelectorAll('button')].indexOf(b); $('.pdp', root).style.setProperty('--c', item('aeropress').grounds[k]); } if (o.dataset.opt === 'Color') swap('sh-aero-' + b.textContent.toLowerCase()); }));
  $$('.thumbs button', root).forEach(b => b.onclick = () => { $$('.thumbs button', root).forEach(x => x.setAttribute('aria-pressed', x === b)); swap(b.dataset.img); });
}

// Shelves get their plank under the bags.
function planks(root) { $$('.rail', root).forEach(r => { const st = $('.st', r); if (!st) return; const s = r.closest('section'), p = document.createElement('div'); p.className = 'plank'; p.setAttribute('aria-hidden', 'true'); s.append(p); const put = () => { p.style.top = st.getBoundingClientRect().bottom - s.getBoundingClientRect().top + 'px'; }; put(); new ResizeObserver(put).observe(s); }); }

/* ── Router ── */
const TITLES = { home: 'The Monthly Grind', subscription: 'Subscription', roaster: 'Roaster of the month', story: 'Our story', shop: 'Shop' };
const SETUP = { home: homePage, roaster: roasterPage, story: storyPage, shop: shopPage };
function render() {
  const h = location.hash.slice(1) || 'home', id = h.startsWith('p-') ? h.slice(2) : null;
  const html = id ? V.product(id) : V[h] && TITLES[h] ? V[h]() : null, key = html ? (id ? 'product' : h) : 'home';
  shown = location.hash; clearScenes(); view.innerHTML = html || V.home(); view.dataset.page = key;
  scrollTo(0, 0); S.y = S.raw = 0;
  nav.classList.toggle('bare', key === 'home'); nav.classList.remove('up');
  $$('nav a', $('#shell')).forEach(a => a.hash === '#' + h ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  planks(view); config(view); const frame = (key === 'product' ? productPage : SETUP[key])?.(view); wire(view, go); closingFall(view); tone();
  if (loading) settle(key, frame);
  $('#foot').hidden = false;
  const it = id && item(id), buyable = it && it.stock !== false;
  $('#bar').innerHTML = buyable ? `<button type="button" class="btn wide coral" data-add="${id}">Add to cart, ${money(it.price)}${beanIcon}</button>` : `<a class="btn wide coral" href="#subscription">Subscribe from $20 a month${beanIcon}</a>`; nap().then(remeasure);
}
let first = true, busy = false, shown;
async function route() {
  if (first || RM) { first = false; render(); return; }
  if (busy) return; busy = true;
  const w = $('#wipe'); w.className = 'wipe in'; await new Promise(r => setTimeout(r, 820)); render();
  await new Promise(r => setTimeout(r, 90)); w.className = 'wipe out'; setTimeout(() => { w.className = 'wipe'; busy = false; if (shown !== location.hash) route(); }, 880);
}
addEventListener('hashchange', route);

/* ── Header tone, hide on scroll down, sticky CTA ── */
let py = 0;
function tone() {
  const y = 34, s = $$('section', view).find(x => { const r = x.getBoundingClientRect(); return r.top <= y && r.bottom > y; }), n = s?.dataset.nav || 'dark';
  const solid = (scrollY > 20 && !(s && s.id === 'hero')) || (small() && !!s?.classList.contains('co')); nav.classList.toggle('solid', solid);
  nav.classList.toggle('light', n === 'light' && !solid); nav.style.color = n === 'own' ? s.dataset.ink : ''; nav.style.setProperty('--cnt', n === 'own' && !solid ? s.style.getPropertyValue('--c') : n === 'light' && !solid ? 'var(--ink)' : 'var(--cream)');
}
setInterval(tone, 140);
addEventListener('scroll', () => { const y = scrollY, d = y - py; if (Math.abs(d) > 6) { nav.classList.toggle('up', d > 0 && y > 120); py = y; }
  const pg = view.dataset.page, e = $('#end', view), nearEnd = e && e.getBoundingClientRect().top < innerHeight * .8;
  $('#bar').classList.toggle('on', y > innerHeight * .9 && !nearEnd && (pg !== 'subscription' || y > innerHeight * 2)); }, { passive: true });

if (FINE && !RM) {
  const c = $('#cur'); let x = 0, y = 0, cx = 0, cy = 0, on = false;
  addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; const t = e.target.closest?.('[data-cursor]'); on = !!t; if (t) c.textContent = t.dataset.cursor; c.classList.toggle('on', on); }, { passive: true });
  (function f() { cx = lerp(cx, x + 34, .2); cy = lerp(cy, y + 40, .2); c.style.transform = `translate(${cx}px,${cy}px) scale(${on ? 1 : .3})`; requestAnimationFrame(f); })();
}
drawCart();

// Keep what someone typed or added when a new version of the page loads.
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ cart, mail: $('#news-email').value }));
const boot = d => { if (d?.cart?.length) { cart = d.cart; drawCart(); } if (d?.mail) $('#news-email').value = d.mail; route(); };
hot?.ready ? hot.ready(boot) : boot(hot?.data);

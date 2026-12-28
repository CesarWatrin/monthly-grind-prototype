import { COFFEES, MERCH, PLANS, FAQ, coffee, item, money } from './data.js';
import { heroMark, awning, lb, sticker, blankBag, packs, arrows, board, stage, beanIcon } from './parts.js';

const go = (href, t, cls = '') => `<a class="btn ${cls}" href="${href}">${t}${beanIcon}</a>`;
const F = coffee('fidel');
const MONTHS = ['February', 'March', 'April', 'May', 'June'];
const PICKS = [coffee('perc'), coffee('color'), coffee('proud'), coffee('onyx'), coffee('stank')];

/* ───────────────────────── HOME ───────────────────────── */
export const home = () => `
<section class="hero" data-nav="dark" id="hero"><div class="pin">
  <div class="mark">${heroMark()}</div>
  <img class="van" src="img/van-side.webp" alt="The Monthly Grind’s turquoise and white Ford Econoline coffee van" fetchpriority="high">
  <div class="ink"></div>
  <canvas id="gl" aria-hidden="true"></canvas><img class="still" src="img/bean-d.webp" alt="" loading="lazy">
  <div class="hcopy"><h1>Better beans. Better stories. Delivered monthly.</h1>
    <div class="row">${go('#subscription', 'Discover the subscription')}<a class="tlink" href="#roaster">Meet this month’s roaster</a></div></div>
  <div class="hnext"><h2 class="xxl"><span class="hl"><span>A new</span></span><br><span class="hl"><span>roaster</span></span><br><span class="hl"><span>every</span></span><br><span class="hl"><span>month.</span></span></h2>
    <p class="lead hl"><span>We find a roaster worth knowing, and you get their fresh whole beans at your door. Next month, someone else entirely.</span></p></div>
  <div class="slit"></div>
</div></section>

<section class="months" data-nav="dark" aria-label="Previous roasters, month by month"><div class="pin"><div class="track">
  ${PICKS.map((c, i) => `<article class="mo" style="--c:${c.c};--i:${c.i};--fs:${[23.5, 31, 35, 30, 38][i]}"><div class="name" aria-hidden="true">${MONTHS[i]}</div><img class="bag" style="--h:${c.h}" src="img/bag-${c.id}.webp" alt="${c.roaster} ${c.name}" loading="lazy">
    <div class="who"><p class="small"><b>${MONTHS[i]}</b></p><h3 class="m">${c.roaster}</h3><p>${c.name}</p></div>
    <div class="taste"><p class="s disp">${c.notes.join(', ')}</p><p class="small">${c.specs.Origin || (c.specs.Roast ? c.specs.Roast + ' roast' : c.specs.Size)}</p></div></article>`).join('')}
  <article class="mo next"><div class="q"><h3 class="xl">Next month is a surprise.</h3><p class="lead">You choose how many bags. We choose the roaster. That is the whole subscription.</p>${go('#subscription', 'Get the next one', 'coral')}</div>${blankBag}</article>
</div><div class="mtabs">${[...MONTHS, 'Next'].map((m, i) => `<button type="button" data-m="${i}">${m}</button>`).join('')}<i></i></div></div></section>

<section class="feat dark" data-nav="light" aria-labelledby="rm">
  <div class="top"><h2 class="m" id="rm">Roaster of the month</h2><p class="s disp">Little Rock, Arkansas</p></div>
  <div class="big"><span class="a" data-par="-.5">Fidel</span><span class="z" data-par=".7">&amp; Co</span>
    <img class="bag" src="img/bag-fidel.webp" alt="Blue pouch of Fidel & Co Cafecito Blend" loading="lazy" data-turn>
    ${sticker('Dark cherry', 'pop', 'style="left:3%;bottom:9%"')}${sticker('Stone fruit', 'pop', 'style="right:4%;top:9%;--k:2"')}${sticker('Caramel', 'pop', 'style="left:30%;top:2%;--k:4"')}</div>
  <div class="cols">
    <div><h3 class="l" data-split>Two friends from El Salvador, one coffee farm.</h3></div>
    <div class="rise"><p class="lead">Fidel Samour and Raul Rivera grew up together. One became a coffee farmer in El Salvador, the other ended up in Arkansas. In 2019 they opened a roastery that joins both ends of the line.</p>
      <div class="row" style="margin-top:28px">${go('#roaster', 'Read their story', 'cream')}<a class="tlink" href="#p-fidel">Get this bag, $18</a></div></div>
    <dl class="label rise" style="--k:1"><div class="t">Cafecito Blend</div><div><dt>Tastes like</dt><dd>${F.notes.join(', ')}</dd></div><div><dt>Variety</dt><dd>${F.specs.Variety}</dd></div><div><dt>Process</dt><dd>${F.specs.Process}</dd></div><div><dt>Origin</dt><dd>${F.specs.Origin}</dd></div></dl>
  </div>
</section>

<section class="sub" data-nav="dark" data-config aria-labelledby="sb">${awning(18)}<h2 class="xl" id="sb" data-split>How much coffee do you drink?</h2>
  <div class="g"><div class="rise">${board(PLANS, 'house')}</div>
    <div>${stage()}
      <div class="row" style="margin-top:34px"><p class="price" aria-live="polite"><span data-price></span><small>a month</small></p><button type="button" class="btn coral" data-addplan>Subscribe${beanIcon}</button></div></div></div>
  <ul class="how"><li class="rise"><h3 class="s">You pick a size</h3><p>One, two or three bags of whole bean coffee.</p></li><li class="rise" style="--k:1"><h3 class="s">We pick the roaster</h3><p>For quality, flavor and the story behind it. Never the same one twice in a row.</p></li><li class="rise" style="--k:2"><h3 class="s">It ships early</h3><p>Every order leaves at the beginning of the month.</p></li><li class="rise" style="--k:3"><h3 class="s">You stay free</h3><p>Skip, pause or cancel from your account.</p></li></ul>
</section>

<section class="sky dark" data-nav="light"><h2 class="xl" data-split>That first sip. The flavor that stops you for a second.</h2><img class="full" src="img/ph-van-awning.webp" alt="The turquoise van parked on grass under a deep blue sky, striped awning open, menu board out" loading="lazy" width="1536" height="2048"></section>
<section class="day" data-nav="dark">
  <figure class="f1"><div class="ph unveil"><img src="img/ph-rom-pull.webp" alt="Pulling an espresso on the machine inside the van" loading="lazy"></div><figcaption class="s disp">That first cup before work.</figcaption></figure>
  <figure class="f2"><div class="ph unveil"><img src="img/ph-rom-noon.webp" style="object-position:50% 76%" alt="Smiling behind the counter with fresh cookies and muffins" loading="lazy"></div><figcaption class="s disp">An espresso in the afternoon, with a small snack.</figcaption></figure>
  <figure class="f3"><div class="ph unveil"><img src="img/ph-van-gold-front.webp" alt="The van in golden evening light, logo across the windshield" loading="lazy"></div><figcaption class="s disp">A coffee and a piece of chocolate to finish the meal.</figcaption></figure>
  <div class="out rise"><p class="lead">We don’t just like coffee, we love everything around it. The ritual, the aesthetic, the moments it creates.</p><a class="tlink" href="#shop">Bring some of it home</a></div>
</section>

<section class="duo" data-nav="dark" aria-labelledby="gr"><div class="txt"><h2 class="xl" id="gr" data-split>She’s American. He’s French. Their first date was at a coffee shop.</h2>
  <p class="lead rise">Gracie was looking for a coffee subscription to give Romain for Christmas. None of them felt right, so she came back with a business idea instead.</p>
  <div class="row rise">${go('#story', 'Read how it started')}</div>
  <div class="orders"><p class="order rise"><b>Gracie</b><span class="s disp">Oat milk latte</span></p><p class="order rise" style="--k:1"><b>Romain</b><span class="s disp">Double espresso</span></p></div></div>
  <img class="cpl" src="img/stk-couple.webp" alt="Gracie and Romain, his arms around her" data-par=".55" data-rot="-3" loading="lazy"></section>

${closing()}`;

export function closing() {
  return `<section class="end" data-nav="dark" id="end"><canvas aria-hidden="true"></canvas><img class="rain" src="img/bean-a.webp" alt="" loading="lazy" style="left:4%;top:12%"><img class="rain" src="img/bean-c.webp" alt="" loading="lazy" style="right:5%;bottom:10%"><img class="rain" src="img/bean-b.webp" alt="" loading="lazy" style="right:14%;top:8%;width:8vw">
  <div><h2 class="xxl" data-split>Your coffee adventure starts here.</h2><p class="lead">From $20 a month. Skip or cancel anytime.</p>${go('#subscription', 'Start with one bag')}</div></section>`;
}

/* ───────────────────────── SUBSCRIPTION ───────────────────────── */
export const subscription = () => `
<section class="cfg" data-nav="dark" data-config><div class="cap-rail"></div>${awning(18)}
  <div class="g"><div><div class="hd"><h1 data-split>A new roaster every month, at your door.</h1><p class="lead">Fresh whole beans from a different specialty roaster each month. You only decide how many bags.</p></div>${board(PLANS, 'house')}</div>
  <div class="till">${stage()}<div class="ticket" data-ticket><h2 class="m" data-pname></h2>
    <dl><div><dt>Coffee</dt><dd>Roaster’s pick, whole bean</dd></div><div><dt>Quantity</dt><dd data-pbags></dd></div><div><dt>Ships</dt><dd>Start of every month</dd></div><div><dt>Per bag</dt><dd data-pper></dd></div></dl>
    <p class="price" aria-live="polite"><span data-price></span><small>a month</small></p><button type="button" class="btn wide coral" data-addplan>Subscribe${beanIcon}</button><p class="small" style="margin-top:12px">Renews on the 1st. Skip or cancel anytime, 15 days before renewal.</p></div></div></div></section>

<section class="why" data-nav="dark">
  <article><h2 class="xl" data-split>Hand curated</h2><p class="lead rise">Each coffee is chosen by Gracie and Romain for its quality, its flavor and the story behind it, because it deserves to be shared.</p></article>
  <article><h2 class="xl" data-split>New adventures</h2><p class="lead rise">For the curious drinker: new flavors, standout roasters, and something unexpected in the rotation.</p></article>
  <article><h2 class="xl" data-split>Storytelling</h2><p class="lead rise">Great coffee starts with great people. Every month comes with the roaster’s story, their craft and what drives them.</p></article>
</section>

<section class="cal dark" data-nav="light"><div><h2 class="l" data-split>One month, two dates to remember.</h2><ul class="key"><li style="--k:var(--coral)"><p><b>The 1st.</b> Your subscription renews and the month’s coffee starts shipping.</p></li><li style="--k:var(--butter)"><p><b>15 days before.</b> Last call to skip, pause or cancel, so we can adjust the order with the roaster.</p></li></ul></div>
  <ol class="beans" aria-label="A 30-day month">${Array.from({ length: 30 }, (_, i) => `<li class="${i === 0 ? 'on' : i === 15 ? 'cut' : ''}"><span>${i + 1}</span></li>`).join('')}</ol></section>

<section class="shelf" data-nav="dark"><div class="shead"><h2 class="l">What past months tasted like</h2>${arrows}</div>${packs(PICKS.concat(coffee('triple'), coffee('milehigh'), coffee('spro')))}</section>
<section class="faq" data-nav="dark"><h2 class="l">Good questions</h2><div>${FAQ.map(([q, a], i) => `<details ${i ? '' : 'open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
${closing()}`;

/* ───────────────────────── ROASTER OF THE MONTH ───────────────────────── */
export const roaster = () => `
<section class="cover dark" data-nav="light"><p class="s disp">Roaster of the month</p><div class="t" data-tilt><h1><span>Fidel</span> <span>&amp; Co</span></h1><img src="img/bag-fidel.webp" alt="Fidel & Co Cafecito Blend pouch"></div>
  <div class="bot"><p class="m disp">How a childhood friendship became a coffee route from El Salvador to Little Rock.</p><p class="lead">Little Rock, Arkansas<br>Cafecito Blend, ${F.notes.join(', ').toLowerCase()}</p></div></section>

<section class="story" data-nav="dark" data-story><div class="map"><svg viewBox="0 0 560 620" aria-hidden="true">
    <circle cx="280" cy="300" r="262" fill="#1F5FA6"/><g fill="none" stroke="#F6D3CC" stroke-opacity=".28" stroke-width="2"><ellipse cx="280" cy="300" rx="90" ry="262"/><ellipse cx="280" cy="300" rx="190" ry="262"/><path d="M18 300h524M52 170h456M52 430h456"/></g>
    <path id="route" d="M372 470C470 330 396 156 196 132" fill="none" stroke="#F6D3CC" stroke-width="5" stroke-dasharray="2 15" stroke-linecap="round"/><path id="routed" d="M372 470C470 330 396 156 196 132" fill="none" stroke="#F26468" stroke-width="7" stroke-linecap="round"/>
    <circle cx="372" cy="470" r="11" fill="#EAD65F"/><circle cx="196" cy="132" r="11" fill="#EAD65F"/><g font-family="Caprasimo,Georgia,serif" font-size="31" fill="#FFFAEF"><text x="352" y="518" text-anchor="end">El Salvador</text><text x="166" y="90">Little Rock</text></g>
    <image id="rider" href="img/bean-a.webp" width="62" height="80" x="-31" y="-40"/></svg></div>
  <div><div class="ch"><h2 class="l" data-split>They grew up together.</h2><p class="lead rise">Fidel Samour and Raul Rivera were kids together in El Salvador, then both studied in the United States. Raul went home afterwards and became a coffee farmer. Fidel stayed.</p></div>
  <div class="ch"><h2 class="l" data-split>Years later, coffee put them back in the same room.</h2><p class="lead rise">Raul was in Arkansas selling his green coffee when the two met again. Fidel and his wife Sarah went down to see the farm, and came back with a plan: grow it there, roast it here, pour it across the counter.</p></div>
  <div class="ch"><h2 class="l" data-split>From the farm to the East Village.</h2><p class="lead rise">Fidel & Co opened in Little Rock in 2019. The three founders work from one belief: everyone who touches the coffee, from farmer to barista, should be treated with dignity and paid fairly.</p></div></div></section>

<section class="grow" data-nav="light"><div class="pin"><div class="fr"><img src="img/sh-fidel.webp" alt="The Cafecito Blend pouch on a dark table in front of a brick wall"></div><p class="cap l disp">This is what shows up at your door.</p></div></section>

<section class="taste3" data-nav="dark"><h2 class="s" style="margin-bottom:26px">What you will taste</h2><ul>${F.notes.map(n => `<li><span class="xxl disp">${n}</span>${sticker(n)}</li>`).join('')}</ul></section>

<section class="pack" data-nav="dark"><div class="im" data-tilt><img src="img/bag-fidel.webp" alt=""></div><div><h2 class="l" data-split>Cafecito Blend</h2><p class="lead rise" style="margin:20px 0 28px">Pacas and Pacamara are two varieties with deep roots in El Salvador. Part of the lot is washed, part is dried in the fruit, which keeps the cup clean and still lets the cherry through.</p><dl class="label rise">${Object.entries(F.specs).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl><div class="row" style="margin-top:28px"><button type="button" class="btn" data-add="fidel">Add this bag, $18${beanIcon}</button><a class="tlink" href="#p-fidel">See the details</a></div></div></section>

<div class="pair"><figure><div class="ph unveil"><img src="img/sh-drum.webp" alt="Freshly roasted beans in a cooling tray" loading="lazy"></div><figcaption class="small">Stand-in photo from the current site. To shoot: the roastery floor in Little Rock.</figcaption></figure><figure><div class="ph unveil"><img src="img/sh-cherries.webp" alt="Ripe coffee cherries held in two hands" loading="lazy"></div><figcaption class="small">Stand-in photo from the current site. To shoot: Raul on the farm.</figcaption></figure></div>

<section class="shelf" data-nav="dark">${awning(18)}<div class="shead"><h2 class="l">The roasters before them</h2>${arrows}</div>${packs(COFFEES.filter(c => c.id !== 'fidel'))}</section>
${closing()}`;

/* ───────────────────────── OUR STORY ───────────────────────── */
export const story = () => `
<section class="talk dark" data-nav="light" data-talk><div class="pin">
  <img class="bn" src="img/bean-a.webp" alt="" style="width:11vw;left:8vw;top:16%"><img class="bn" src="img/bean-c.webp" alt="" style="width:15vw;right:-3vw;bottom:4%"><img class="bn" src="img/bean-b.webp" alt="" style="width:6vw;right:24vw;top:9%">
  <p class="ln l disp">It all began as a Christmas gift idea.</p><p class="ln l disp">Gracie wanted the perfect present for a true coffee lover. Me, Romain.</p><p class="ln l disp">None of the subscriptions she found had the quality, the feeling, the experience.</p><p class="ln xxl disp" style="color:var(--coral)">“I have a business idea.”</p><p class="ln xl disp">I didn’t hesitate for a second. I was in.</p><h1 class="sr">How The Monthly Grind started</h1></div></section>

<section class="paris" data-nav="dark"><div class="ph unveil rise"><img src="img/sh-paris.webp" alt="Gracie and Romain at sunset, the wind in their hair"></div><div><h2 class="xl" data-split>It always comes back to that first sip.</h2><p class="lead rise" style="margin-top:28px">Long hours spent in coffee shops. The first cup before work. An espresso in the afternoon with a small snack. Finishing a meal with a coffee and a piece of chocolate.</p><p class="lead rise">The Monthly Grind is built from our love for coffee and the way it fits into everyday life. And yes, this story was written after two espressos and a flat white.</p></div></section>

<section class="halves" data-nav="dark" aria-label="Meet Gracie and Romain"><article class="half" style="--c:#F7B9AE"><div class="tx"><h2 class="xl">Gracie</h2><h3 class="m">Oat milk latte</h3><p class="lead">American. A professional runner who loves thrift shopping, making her own clothes and creating meaningful moments with the people she cares about.</p></div><div class="im"><img src="img/ph-gracie-van.webp" style="object-position:50% 62%" alt="Gracie smiling in the open door of the van"></div></article>
<article class="half r" style="--c:var(--teal)"><div class="tx"><h2 class="xl">Romain</h2><h3 class="m">Double espresso</h3><p class="lead">French. Also a professional runner. He dials in the perfect shot while watching NBA highlights, and friends keep stopping by his place for “just one coffee”.</p></div><div class="im"><img src="img/ph-rom-pull.webp" style="object-position:40% 45%" alt="Romain locking in a portafilter at the espresso machine"></div></article></section>

<section class="vanride" data-nav="dark"><div class="h"><h2 class="xl" data-split>Then we got a van.</h2><p class="lead rise">A Ford Econoline Travel Wagon with an espresso machine, a striped awning and a table full of stickers. Follow it at @themonthlygrind.</p></div>
  <div class="rail" tabindex="0" role="region" aria-label="Photos of the van, scroll sideways" data-cursor="Drag">${[['ph-van-gold-front', 'The van in evening light', '62vh'], ['ph-interior', 'Inside: espresso machine, grinder and syrups', '46vh'], ['ph-gracie-city', 'The van on a downtown street, light flaring over a brick building', '70vh'], ['ph-gracie-sun', 'Gracie serving from the van', '50vh'], ['ph-van-gold-side', 'The van from the side', '62vh'], ['ph-rom-morning', 'Romain leaning out of the van, tamper in hand', '54vh'], ['ph-gracie-work', 'Setting up cups on the counter', '66vh']].map(([s, a, h]) => `<figure><img src="img/${s}.webp" alt="${a}" style="--ht:${h}" loading="lazy" draggable="false"></figure>`).join('')}</div></section>
${closing()}`;

/* ───────────────────────── SHOP ───────────────────────── */
const lk = (m, i) => `<a class="lk p${i} rise" href="#p-${m.id}" style="--c:${m.c}"><div class="im ${m.white ? 'mul' : ''}">${m.imgs.slice(0, 2).map((s, j) => `<img src="img/${s}.webp" alt="${j ? '' : m.name + ', ' + m.sub}" loading="lazy">`).join('')}</div><div class="cp"><p><b>${m.name}</b>${m.sub}</p><b>${money(m.price)}</b></div></a>`;
export const shop = () => `
<section class="shelf" data-nav="dark" data-shop="coffee"><div class="cap-rail"></div>${awning(18)}<div class="shead"><h1 class="xl">The shelf</h1><div class="row"><div class="tabs" role="group" aria-label="Filter"><button type="button" aria-pressed="true" data-tab="all">Everything</button><button type="button" aria-pressed="false" data-tab="coffee">Coffee</button><button type="button" aria-pressed="false" data-tab="merch">Merch</button><button type="button" aria-pressed="false" data-tab="gear">Brew gear</button></div>${arrows}</div></div>${packs(COFFEES)}</section>
<section class="look" data-nav="dark" data-shop="merch"><h2 class="xl" data-split>Drink better coffee, wear it on your back.</h2>${MERCH.filter(m => m.kind === 'merch').map(lk).join('')}</section>
<section class="gear" data-nav="dark" data-shop="gear"><div class="t"><h2 class="xl" data-split>One minute, one cup.</h2><p class="lead" style="margin:22px 0 26px">The AeroPress, in pink, blue, black or clear. $49.95 each.</p><a class="btn" href="#p-aeropress">Choose a color${beanIcon}</a></div><div class="aeros">${[['pink', 'aeropress', '#F9DCE6'], ['blue', 'aeropress', '#D3E6F6'], ['black', 'aeropress', '#DEDAD6'], ['clear', 'aeropress-clear', '#E3EAE8']].map(([c, id, g]) => `<a style="--g:${g}" href="#p-${id}" aria-label="AeroPress, ${c}"><img src="img/sh-aero-${c}.webp" alt=""></a>`).join('')}</div></section>
${closing()}`;

/* ───────────────────────── PRODUCT ───────────────────────── */
export function product(id) {
  const p = item(id); if (!p) return null;
  const isC = !!p.roaster, out = isC && !p.stock;
  const rel = isC ? COFFEES.filter(c => c.id !== id) : null;
  return `<section class="pdp ${isC ? '' : 'co'}" style="--c:${p.c};--i:${p.i}" data-nav="own" data-ink="${p.i}">
  ${isC ? `<div class="pic" data-tilt style="perspective:1200px"><div class="ghost" aria-hidden="true">${p.roaster.split(' ')[0]}</div><img class="bag" src="img/bag-${id}.webp" alt="${p.roaster} ${p.name} pack" style="${p.h < .85 ? 'height:min(46vh,560px)' : ''}"></div>`
    : `<div class="pic cov ${p.white ? 'mul' : ''} ${p.glass ? 'gl' : ''}"><img src="img/${p.imgs[0]}.webp" alt="${p.name}, ${p.sub}" data-main>${p.imgs.length > 1 && !p.opts.Color ? `<div class="thumbs">${p.imgs.map((s, i) => `<button type="button" aria-pressed="${!i}" aria-label="View ${i + 1}" data-img="${s}"><img src="img/${s}.webp" alt=""></button>`).join('')}</div>` : ''}</div>`}
  <div class="buy"><p class="s disp">${isC ? p.roaster : p.sub}</p><h1>${p.name}</h1>${isC ? `<p class="notes">${p.notes.join(', ')}</p>` : ''}<p class="lead">${p.text}</p>
  ${isC ? '' : Object.entries(p.opts).map(([k, v]) => `<div class="opt" data-opt="${k}"><p>${k}</p><div>${v.map((o, i) => `<button type="button" aria-pressed="${!i}">${o}</button>`).join('')}</div></div>`).join('')}
  <div class="row"><p class="price">${money(p.price)}</p>${out ? `<button type="button" class="btn" disabled>Sold out</button>` : `<button type="button" class="btn" data-add="${id}">Add to cart${beanIcon}</button>`}</div>
  ${isC ? `<a class="tlink" href="${id === 'fidel' ? '#roaster' : '#subscription'}">${id === 'fidel' ? 'Read the roaster’s story' : out ? 'This one is gone. Subscribe so you catch the next.' : 'Or get a new roaster every month from $20'}</a><dl class="spec">${Object.entries({ ...p.specs, ...(p.place ? { 'Roasted in': p.place } : {}), ...(p.month ? { 'Pick of': p.month } : {}), Form: 'Whole bean' }).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}</div></section>
  ${isC ? `<section class="swap" data-nav="dark"><div>${stage()}</div><div><h2 class="l" data-split>Liked the look of this one? There is another next month.</h2><p class="lead" style="margin:22px 0 28px">The subscription sends you a different roaster every month, from $20.</p>${go('#subscription', 'See the subscription', 'coral')}</div></section>
  <section class="shelf" data-nav="dark"><div class="shead"><h2 class="l">Also on the shelf</h2>${arrows}</div>${packs(rel)}</section>`
    : `<section class="look" data-nav="dark"><h2 class="l">Goes well with</h2>${MERCH.filter(m => m.id !== id && m.kind === 'merch').slice(0, 2).map(lk).join('')}</section><section class="shelf" data-nav="dark">${awning(18)}<div class="shead"><h2 class="l">And something to drink</h2>${arrows}</div>${packs(COFFEES)}</section>`}`;
}

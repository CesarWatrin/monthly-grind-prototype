import { VIEW, BEAN, CREASE, SIL, LETTERS } from './logo.js';
import { money } from './data.js';

export const beanIcon = `<svg viewBox="0 0 30 42" aria-hidden="true"><ellipse cx="15" cy="21" rx="14.5" ry="20.5" fill="currentColor"/><path d="M12 6c-4 8 9 14 5 30" fill="none" stroke="var(--b,#4F120C)" stroke-width="4" stroke-linecap="round"/></svg>`;
export const arrow = d => `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d < 0 ? 'M18 11H4m6-6-6 6 6 6' : 'M4 11h14m-6-6 6 6-6 6'}"/></svg>`;

export const logo = (fill = '#F26468', line = '#4F120C') => `<svg viewBox="104 100 1002 420" role="img" aria-label="The Monthly Grind"><path d="${SIL}" fill="${line}"/><g fill="${fill}">${LETTERS.map(l => `<path d="${l.d}"/>`).join('')}<path d="${CREASE}"/></g></svg>`;

// Hero wordmark: outline and fill are separate layers so neighbours never overlap a letter's face.
export function heroMark() {
  const rot = [-14, 9, -7, 12, 10, -9, 7, -12, 14, -10, 8, -5, 9, -12];
  const g = (l, i, body) => `<g class="L" data-i="${i}" style="--k:${i};--r:${rot[i]}deg">${body}</g>`;
  return `<svg viewBox="${VIEW}" aria-hidden="true" class="drop">
    <g fill="#4F120C" stroke="#4F120C" stroke-width="29" stroke-linejoin="round">${LETTERS.map((l, i) => g(l, i, `<path d="${l.o}"/>`)).join('')}</g>
    <g fill="#F26468">${LETTERS.map((l, i) => g(l, i, `<path d="${l.o}" fill="#4F120C"/><path d="${l.d}"/>`)).join('')}</g>
    <image class="obean" href="img/bean-o.webp" x="${BEAN.cx - BEAN.w / 2}" y="${BEAN.cy - BEAN.h / 2}" width="${BEAN.w}" height="${BEAN.h}"/>
    <rect id="oref" x="${BEAN.cx - BEAN.w / 2}" y="${BEAN.cy - BEAN.h / 2}" width="${BEAN.w}" height="${BEAN.h}" fill="none"/></svg>`;
}
export { LETTERS };

export const awning = (n = 16, st = '') => `<div class="awn" style="${st}" aria-hidden="true">${'<i></i>'.repeat(n)}</div>`;

// Letter board: every character sits a little crooked, as on the real menu board by the van.
export const lb = t => `<span class="sr">${t}</span><span class="lb" aria-hidden="true">${[...t].map((c, i) => c === ' ' ? ' ' : `<s style="--y:${((i * 37 + c.charCodeAt(0) * 13) % 7 - 3) * .012}em;--r:${((i * 53 + c.charCodeAt(0) * 7) % 7 - 3) * .32}deg">${c}</s>`).join('')}</span>`;

const L = 'stroke="#35101B" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"';
const SH = {
  'Dark cherry': `<path d="M62 116C70 72 100 42 150 26M130 122c0-32 8-66 20-96" fill="none" ${L}/><path d="M150 26C122 4 92 8 76 28c24 20 54 18 74-2Z" fill="#54B98C" ${L}/><circle cx="60" cy="142" r="39" fill="#A3123A" ${L}/><circle cx="133" cy="150" r="37" fill="#A3123A" ${L}/><path d="M40 134q4-14 18-16M114 142q4-12 16-15" fill="none" stroke="#FFD9E0" stroke-width="8" stroke-linecap="round"/>`,
  'Stone fruit': `<path d="M104 44c8-22 30-34 56-30 0 26-24 40-56 30Z" fill="#54B98C" ${L}/><path d="M100 44c52-14 88 26 82 74-6 44-42 66-82 62-42 4-78-20-82-64-4-48 34-86 82-72Z" fill="#F58B3C" ${L}/><path d="M100 66c36-8 62 18 58 50-4 32-30 46-58 44-30 2-54-14-58-44-4-32 24-58 58-50Z" fill="#FFCB6B"/><ellipse cx="100" cy="114" rx="26" ry="33" fill="#8C4524" ${L} transform="rotate(12 100 114)"/><path d="M96 98c-6 12 12 18 5 32" fill="none" stroke="#C98052" stroke-width="6" stroke-linecap="round"/>`,
  'Caramel': `<rect x="30" y="54" width="140" height="122" rx="26" fill="#C8741F" ${L}/><path d="M30 92V80c0-16 11-26 26-26h88c15 0 26 10 26 26v34c0 10-16 11-16 0v-8c0-10-16-10-16 0v28c0 13-20 13-20 0v-24c0-10-16-10-16 0v10c0 11-18 11-18 0v-14c0-10-16-9-16 0v20c0 12-18 12-18 0V92Z" fill="#FFC465" ${L}/><path d="M56 72h34" stroke="#FFF1D2" stroke-width="9" stroke-linecap="round"/>`,
};
export const sticker = (n, cls = '', at = '') => `<svg class="stk ${cls}" ${at} viewBox="-8 -10 216 212" aria-hidden="true"><g style="filter:url(#cut)">${SH[n]}</g></svg>`;
export const defs = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="cut" x="-15%" y="-15%" width="130%" height="130%"><feMorphology in="SourceAlpha" operator="dilate" radius="9" result="d"/><feGaussianBlur in="d" stdDeviation="1.4" result="b"/><feComponentTransfer in="b" result="e"><feFuncA type="linear" slope="6" intercept="-2.2"/></feComponentTransfer><feFlood flood-color="#FFFCF5"/><feComposite in2="e" operator="in" result="w"/><feMerge><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter></svg>`;

export const blankBag = `<svg class="blank" viewBox="0 0 360 520" fill="none" stroke="#4F120C" stroke-width="13" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M46 92 74 16h212l28 76v388c0 14-10 24-24 24H70c-14 0-24-10-24-24Z" fill="#FFFAEF"/><path d="M46 92h268M74 16v76M286 16v76M150 16v128l30 26 30-26V16"/><g transform="rotate(20 180 340)"><ellipse cx="180" cy="340" rx="62" ry="86" fill="#F26468"/><path d="M168 280c-22 40 40 74 20 122"/></g></svg>`;

export const packs = (list, cls = '') => `<div class="rail" tabindex="0" role="region" aria-label="Coffees, scroll sideways" data-cursor="Drag">${list.map(c => `
  <a class="pk ${c.stock ? '' : 'gone'} ${cls}" href="#p-${c.id}" draggable="false"><div class="st"><img src="img/bag-${c.id}.webp" alt="${c.roaster} ${c.name}, coffee pack" style="--h:${c.h}" loading="lazy" draggable="false"></div>
  <div class="tag"><span>${c.roaster}</span><b>${c.name}</b><span>${c.stock ? money(c.price) : 'Sold out'}</span></div></a>`).join('')}</div>`;
export const arrows = `<div class="arrows"><button type="button" aria-label="Previous">${arrow(-1)}</button><button type="button" aria-label="Next">${arrow(1)}</button></div>`;

export const board = (plans, on) => `<div class="board" role="radiogroup" aria-label="Bags per month"><h3>${lb('Bags a month')}</h3>${plans.map(p => `<button type="button" role="radio" aria-checked="${p.id === on}" data-plan="${p.id}"><span>${lb(p.name)}<em>${lb(p.bags + (p.bags > 1 ? ' bags' : ' bag'))}</em></span>${lb(money(p.price) + '.00')}</button>`).join('')}<div class="bfoot">${lb('Skip or cancel anytime')}</div></div>`;

export const stage = n => `<div class="stage" data-stage>${[0, 1, 2].map(i => `<img src="img/bag-fidel.webp" alt="${i ? '' : 'This month’s coffee bag'}" loading="lazy">`).join('')}</div>`;
export function setStage(el, n) {
  const P = { 1: [[0, 0, 1]], 2: [[-21, -5, .92], [21, 5, .92]], 3: [[-41, -8, .82], [41, 8, .82], [0, 0, .98]] }[n];
  [...el.children].forEach((im, i) => { const p = P[i]; im.style.transform = p ? `translateX(calc(-50% + ${p[0] * (innerWidth < 800 ? .82 : 1)}%)) rotate(${p[1]}deg) scale(${p[2]})` : 'translateX(-50%) translateY(20%) scale(.3)'; im.style.opacity = p ? 1 : 0; im.style.zIndex = p && p[0] === 0 ? 2 : 1; });
}

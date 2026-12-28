// Mock of what Shopify + the CMS will return. Names, prices (USD), options and stock
// were read from themonthlygrind.com on 28 Dec 2026. Replace with Storefront API calls.

export const PLANS = [
  { id: 'single', name: 'Single Brew', bags: 1, price: 20 },
  { id: 'house', name: 'House Brew', bags: 2, price: 38 },
  { id: 'crowd', name: 'Crowd Brew', bags: 3, price: 56 },
];

// CMS: one entry per month. `c` ground, `i` ink. Taste and origin come from the pack itself.
export const COFFEES = [
  { id: 'fidel', month: null, roaster: 'Fidel & Co', name: 'Cafecito Blend', price: 18, stock: true, c: '#1F5FA6', i: '#FBE9E4', h: 1,
    notes: ['Dark cherry', 'Stone fruit', 'Caramel'], specs: { Origin: 'El Salvador', Variety: 'Pacas + Pacamara', Process: 'Washed + natural', Size: '10 oz' }, place: 'Little Rock, Arkansas',
    text: 'A Salvadoran blend, washed and natural, from a roastery started by two childhood friends, one of them a coffee farmer.' },
  { id: 'stank', month: 'June', roaster: 'Portrait Coffee', name: 'Stankonia x Outkast', price: 24, stock: true, c: '#F6CE86', i: '#43102F', h: .98,
    notes: ['Green apple', 'Strawberry', 'Brown sugar'], specs: { Origin: 'Rwanda + Colombia', Process: 'Experimental natural + washed', Roast: 'Medium', Size: '11 oz' }, place: 'Atlanta, Georgia',
    text: 'A limited edition for the 25th anniversary of Stankonia, made by Outkast and Portrait Coffee.' },
  { id: 'holiday', month: null, roaster: 'PERC', name: 'Holiday Blend', price: 28, stock: true, c: '#1E95F2', i: '#2B0A12', h: .74,
    notes: ['Festive coffee'], specs: { Size: '13 oz' }, place: null,
    text: 'Holiday Havoc, PERC’s festive blend, in a box that is already half gift wrap.' },
  { id: 'milehigh', month: null, roaster: 'Look Alive', name: 'Mile High Blend', price: 19, stock: false, c: '#CDE994', i: '#22310A', h: .66,
    notes: ['Chocolate', 'Raisin'], specs: { Origin: 'Colombia', Roast: 'Medium' }, place: null,
    text: 'An everyday cup, currently featuring Yessica Parra and the Women Producer Blend, both from Colombia.' },
  { id: 'spro', month: null, roaster: 'Second Spin', name: 'Crazy Spro', price: 20, stock: false, c: '#FF7E9B', i: '#2B0A12', h: .74,
    notes: ['Bright', 'Expressive'], specs: { Origin: 'Ethiopia + El Salvador', Roast: 'Light', Use: 'Espresso', Size: '10 oz' }, place: null,
    text: 'A seasonal light-roast espresso built around Ethiopian coffees.' },
  { id: 'triple', month: 'June', roaster: 'Portrait Coffee', name: 'Triple Double', price: 22, stock: false, c: '#D9601C', i: '#FFF1D9', h: .94,
    notes: ['Strawberry', 'Cherry', 'Lime'], specs: { Origin: 'Andes, Antioquia, Colombia', Altitude: '1800 – 2000 masl', Variety: 'Castillo, Colombia, Caturra', Process: 'Natural', Roast: 'Light to medium' }, place: 'Atlanta, Georgia',
    text: 'A development lot by Unblended Coffee, made to help young producers build a flavor profile without carrying the risk.' },
  { id: 'onyx', month: 'May', roaster: 'Onyx', name: 'Southern Weather', price: 21.5, stock: false, c: '#A9B7BD', i: '#17130F', h: .9,
    notes: ['Milk chocolate', 'Caramelized citrus'], specs: { Roast: 'Medium', Size: '10 oz' }, place: null,
    text: 'Milk chocolate and caramelized citrus, in the blackest box on the shelf.' },
  { id: 'proud', month: 'April', roaster: 'Proud Mary', name: 'Step Ahead', price: 22, stock: false, c: '#F7C740', i: '#5B0F4B', h: .97,
    notes: ['Curious'], specs: { Origin: 'Fazenda Coqueiro, Brazil', Process: 'Anaerobic natural', Size: '8.8 oz' }, place: 'Portland, Oregon',
    text: 'An anaerobic natural from Fazenda Coqueiro. The pack rates itself “curious”, halfway between mild and wild.' },
  { id: 'color', month: 'March', roaster: 'Color Coffee', name: 'Prism Blend', price: 18, stock: false, c: '#B9C3F4', i: '#1C1B33', h: .8,
    notes: ['Bright fruit', 'Complex sugars'], specs: { Size: '10 oz' }, place: null,
    text: 'Bright fruit and complex sugars, blended from the roaster’s finest coffees.' },
  { id: 'perc', month: 'February', roaster: 'PERC', name: 'Colombia Young Producers', price: 24, stock: false, c: '#FF86C6', i: '#3A0A20', h: 1,
    notes: ['Pink Starburst', 'Frosting'], specs: { Origin: 'Colombia', Process: 'Natural', Size: '12 oz' }, place: null,
    text: 'From PERC’s Young Producers Program. It tastes like pink Starburst and frosting, and says so on the bag.' },
];

const HOOD = { boxy: 'Soft, boxy and oversized, with a loose waistband and a big hood. The front carries an embroidered latte, the back says it all. 13 oz, made in USA.', classic: 'Classic fit with a front pouch and a draw cord. Embroidered latte on the front, big print on the back. 8 oz, true to size.' };
export const MERCH = [
  { id: 'hoodie-rose', kind: 'merch', name: 'Drink Better Coffee hoodie', sub: 'Rose, boxy heavyweight', price: 60, imgs: ['sh-h-rose-b', 'sh-h-rose-f'], opts: { Size: ['Medium', 'Large'], Latte: ['Iced', 'Hot'] }, c: '#F3B9A9', i: '#4A100B', text: HOOD.boxy },
  { id: 'hoodie-tan', kind: 'merch', name: 'Drink Better Coffee hoodie', sub: 'Tan, boxy heavyweight', price: 60, imgs: ['sh-h-tan-b', 'sh-h-tan-f'], opts: { Size: ['Medium', 'Large'], Latte: ['Iced', 'Hot'] }, c: '#E0CBB0', i: '#2A1A3A', text: HOOD.boxy },
  { id: 'hoodie-blue', kind: 'merch', name: 'Drink Better Coffee hoodie', sub: 'Light blue, classic fit', price: 60, imgs: ['sh-h-blue-b', 'sh-h-blue-f'], opts: { Size: ['Small', 'Medium', 'Large'], Latte: ['Iced', 'Hot'] }, c: '#A9C8EE', i: '#12263F', text: HOOD.classic },
  { id: 'hat', kind: 'merch', name: 'Coffee Club hat', sub: 'Embroidered, cream and black', price: 32, imgs: ['sh-hat-a', 'sh-hat-b'], opts: {}, c: '#F2B25C', i: '#2B1208', text: 'Five-panel, high-profile snapback in mid-weight cotton with an embroidered dog who clearly got his coffee. One size, made in the United States.' },
  { id: 'tee-black', kind: 'merch', name: 'Pouring Happiness tee', sub: 'Oversized heavyweight, black', price: 35, imgs: ['cut-tee-black'], opts: { Size: ['S', 'M', 'L', 'XL', '2XL'] }, c: '#E8D45F', i: '#14181A', text: '7.5 oz heavyweight cotton with an oversized fit and a relaxed drop shoulder. Ships only, no local delivery.', white: true },
  { id: 'tee-white', kind: 'merch', name: 'Coffee Cult tee', sub: 'Unisex heavyweight, white', price: 35, imgs: ['cut-tee-white'], opts: { Size: ['XS', 'S', 'M', 'L', 'XL', '2XL'] }, c: '#F26468', i: '#2A0D08', text: '6.1 oz garment-dyed cotton with a relaxed unisex fit. Ships only, no local delivery.', white: true },
  { id: 'aeropress', kind: 'gear', name: 'AeroPress coffee maker', sub: 'Pink, blue or black', price: 49.95, imgs: ['sh-aero-pink', 'sh-aero-blue', 'sh-aero-black'], opts: { Color: ['Pink', 'Blue', 'Black'] }, grounds: ['#F9DCE6', '#D3E6F6', '#DEDAD6'], glass: true, c: '#F9DCE6', i: '#3A0A20', text: 'Hot water, coffee, stir, plunge. About a minute from start to cup, and one rinse to clean.', white: true },
  { id: 'aeropress-clear', kind: 'gear', name: 'AeroPress coffee maker', sub: 'Clear', price: 49.95, imgs: ['sh-aero-clear', 'sh-aero-scene'], opts: {}, glass: true, c: '#E3EAE8', i: '#1A2423', text: 'Hot water, coffee, stir, plunge. About a minute from start to cup, and one rinse to clean.', white: true },
];

export const FAQ = [
  ['When does my coffee ship?', 'At the beginning of each month, whatever your billing date. Your subscription needs to be active before we pack that month’s orders.'],
  ['When am I charged?', 'Subscriptions renew automatically on the first of the month.'],
  ['Can I skip or cancel?', 'Yes. You can cancel, pause or change your subscription at any time from your account, or by writing to hello@themonthlygrind.com. Do it at least 15 days before your next billing date, because that is when we confirm quantities with the roaster.'],
  ['Is the coffee ground?', 'It ships as whole bean.'],
  ['Do I choose the coffee?', 'No, and that is the idea. We pick one roaster a month for quality, flavor and story, so each delivery is something new.'],
  ['Can I return a bag?', 'Coffee is fresh, so one-time orders and subscriptions can’t be returned or refunded.'],
];

export const money = n => '$' + (Number.isInteger(n) ? n : n.toFixed(2));
export const coffee = id => COFFEES.find(c => c.id === id);
export const item = id => coffee(id) || MERCH.find(m => m.id === id);

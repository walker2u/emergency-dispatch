/* js/util.js */
/* Siren City — utilities & icon set */
window.SC = window.SC || {};
(function () {
  const U = (SC.util = {});
  U.clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  U.lerp = (a, b, t) => a + (b - a) * t;
  U.rand = (a = 0, b = 1) => a + Math.random() * (b - a);
  U.randInt = (a, b) => Math.floor(a + Math.random() * (b - a + 1));
  U.pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  U.rng = function (seed) {
    let a = seed >>> 0;
    const f = function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    f.range = (x, y) => x + f() * (y - x);
    f.int = (x, y) => Math.floor(x + f() * (y - x + 1));
    f.pick = (arr) => arr[Math.floor(f() * arr.length)];
    f.chance = (p) => f() < p;
    return f;
  };
  U.weighted = function (items, wfn) {
    let tot = 0;
    for (const it of items) tot += Math.max(0, wfn(it));
    let r = Math.random() * tot;
    for (const it of items) { r -= Math.max(0, wfn(it)); if (r <= 0) return it; }
    return items[items.length - 1];
  };
  U.fmt = (n) => Math.round(n).toLocaleString('en-US');
  U.money = (n) => '$' + U.fmt(n);
  U.fmtTime = (s) => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  U.ease = {
    outCubic: (t) => 1 - Math.pow(1 - t, 3),
    inOut: (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
    outBack: (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
  };
  U.$ = (s, r = document) => r.querySelector(s);
  U.$$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  U.el = function (tag, cls, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };
  const shadeCache = new Map();
  U.shade = function (hex, amt) {
    const key = hex + amt;
    let v = shadeCache.get(key);
    if (v) return v;
    let r, g, b;
    if (hex[0] === '#') { const c = parseInt(hex.slice(1), 16); r = (c >> 16) & 255; g = (c >> 8) & 255; b = c & 255; }
    else { const m = hex.match(/[\d.]+/g) || [0, 0, 0]; r = +m[0]; g = +m[1]; b = +m[2]; } // rgb()/rgba() strings
    if (amt < 0) { r *= 1 + amt; g *= 1 + amt; b *= 1 + amt; }
    else { r += (255 - r) * amt; g += (255 - g) * amt; b += (255 - b) * amt; }
    v = 'rgb(' + (r | 0) + ',' + (g | 0) + ',' + (b | 0) + ')';
    shadeCache.set(key, v);
    return v;
  };
  U.rgba = function (hex, a) {
    const c = parseInt(hex.slice(1), 16);
    return 'rgba(' + ((c >> 16) & 255) + ',' + ((c >> 8) & 255) + ',' + (c & 255) + ',' + a + ')';
  };

  /* ---------- Icons (24x24 viewBox). Each icon: list of [d, mode] where mode f=fill, s=stroke ---------- */
  const I = (SC.ICONS = {
    police: [['M12 2l8 3v6c0 5-3.5 9.3-8 11-4.5-1.7-8-6-8-11V5z M12 6.9L13.12 9.96 16.37 10.08 13.81 12.09 14.7 15.22 12 13.4 9.3 15.22 10.19 12.09 7.63 10.08 10.88 9.96Z', 'f']],
    fire: [['M12 2.2c.7 3 2.8 4.7 4.2 6.7 1.2 1.7 1.9 3.4 1.9 5.3A6.1 6.1 0 0 1 12 20.3a6.1 6.1 0 0 1-6.1-6.1c0-2.6 1.3-4.6 2.9-6 .1 1.8.9 3 2.2 3.6-.5-3.4.2-6.5 1-9.6z M12 13.2c-1.4 1.2-2.3 2.3-2.3 3.6a2.3 2.3 0 0 0 4.6 0c0-1.3-.9-2.4-2.3-3.6z', 'f']],
    medical: [['M9.2 3h5.6v6.2H21v5.6h-6.2V21H9.2v-6.2H3V9.2h6.2z', 'f']],
    phone: [['M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z', 'f']],
    star: [['M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z', 'f']],
    heart: [['M12 21s-7.5-4.6-9.5-9.4C1 8 3.2 4.5 6.8 4.5c2.1 0 3.6 1.2 5.2 3 1.6-1.8 3.1-3 5.2-3 3.6 0 5.8 3.5 4.3 7.1C19.5 16.4 12 21 12 21z', 'f']],
    shield: [['M12 2l8 3v6c0 5-3.5 9.3-8 11-4.5-1.7-8-6-8-11V5z M10.6 15.6l-3.3-3.3 1.4-1.4 1.9 1.9 4.7-4.7 1.4 1.4z', 'f']],
    pause: [['M6 4h4.2v16H6zM13.8 4H18v16h-4.2z', 'f']],
    play: [['M7 4l13 8-13 8z', 'f']],
    lock: [['M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V7a3 3 0 0 0-6 0z', 'f']],
    headset: [['M12 3a8 8 0 0 0-8 8v5a3 3 0 0 0 3 3h1v-7H6v-1a6 6 0 0 1 12 0v1h-2v7h1a3 3 0 0 0 3-3v-5a8 8 0 0 0-8-8z', 'f']],
    wrench: [['M21 6.5a5 5 0 0 1-6.6 4.7L6.3 19.3a2 2 0 0 1-2.8-2.8l8.1-8.1A5 5 0 0 1 17.5 3l-3 3 .5 3 3 .5z', 'f']],
    building: [['M4 21V5l8-3 8 3v16h-6v-5h-4v5zM8 8h2v2H8zm6 0h2v2h-2zM8 12h2v2H8zm6 0h2v2h-2z', 'f']],
    users: [['M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 10c0-3.9 3.1-7 7-7s7 3.1 7 7zm15-10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm1 3c2.5.5 4 2.8 4 5.5V21h-3.4c0-2.6-.9-5-2.4-6.8.6-.1 1.2-.2 1.8-.2z', 'f']],
    map: [['M2 5.5L8.5 3l7 2.5L22 3v15.5L15.5 21l-7-2.5L2 21zM9.5 5.3v11.4l5 1.9V7.2z', 'f']],
    bolt: [['M13 2L4 14h7l-1 8 9-12h-7z', 'f']],
    moon: [['M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z', 'f']],
    sun: [['M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10z M11 1h2v3h-2z M11 20h2v3h-2z M1 11h3v2H1z M20 11h3v2h-3z M4.2 5.6l1.4-1.4 2.1 2.1-1.4 1.4z M16.3 17.7l1.4-1.4 2.1 2.1-1.4 1.4z M4.2 18.4l2.1-2.1 1.4 1.4-2.1 2.1z M16.3 6.3l2.1-2.1 1.4 1.4-2.1 2.1z', 'f']],
    check: [['M9 16.2l-4.2-4.2-1.4 1.4L9 19 21 7l-1.4-1.4z', 'f']],
    alert: [['M12 2.5L1.5 21h21zM11 9h2v6h-2zm0 7.5h2v2h-2z', 'f']],
    ban: [['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M5.6 5.6l12.8 12.8', 's']],
    sound: [['M3 9h4l5-4v14l-5-4H3z', 'f'], ['M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13', 's']],
    mute: [['M3 9h4l5-4v14l-5-4H3z', 'f'], ['M16 9l6 6M22 9l-6 6', 's']],
    music: [['M9 17.5a3 3 0 1 1-2-2.83V5l12-2v11.5a3 3 0 1 1-2-2.83V6.36L9 7.7z', 'f']],
    trophy: [['M7 3h10v3h3v2a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.3 12H8a4 4 0 0 1-4-4V6h3zm0 5V8H6a2 2 0 0 0 1 1.7zm10 0v1.7A2 2 0 0 0 18 8z', 'f']],
    siren: [['M7 13a5 5 0 0 1 10 0v4H7z M4 18h16v3H4z M11 2h2v4h-2z M3.8 6.2l1.4-1.4 2.1 2.1-1.4 1.4z M18.8 4.8l1.4 1.4-2.1 2.1-1.4-1.4z', 'f']],
    gauge: [['M12 5a10 10 0 0 0-8.66 15h17.32A10 10 0 0 0 12 5zm5.3 4.2l-4 6.3a2 2 0 1 1-2.6-1.5z', 'f']],
    megaphone: [['M3 9.5h3l10-5.5v16l-10-5.5H3z M7 16h3l1.2 5H8.2z M18.5 9.2a3.2 3.2 0 0 1 0 5.6', 'f']],
    clock: [['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 7v5l3.5 2', 's']],
    plus: [['M10.8 4h2.4v6.8H20v2.4h-6.8V20h-2.4v-6.8H4v-2.4h6.8z', 'f']],
    arrow: [['M5 11h10.2l-4.6-4.6L12 5l7 7-7 7-1.4-1.4 4.6-4.6H5z', 'f']],
    film: [['M4 4h16v16H4zm2 2v2h2V6zm10 0v2h2V6zM6 10v4h2v-4zm10 0v4h2v-4zM6 16v2h2v-2zm10 0v2h2v-2zM10 8.5v7l5-3.5z', 'f']],
    home: [['M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3z', 'f']],
    close: [['M6 6l12 12M18 6L6 18', 's']],
    target: [['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', 's']],
  });

  SC.icon = function (name, cls) {
    const parts = I[name];
    if (!parts) return '';
    let s = '<svg class="ico' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true">';
    for (const [d, m] of parts) {
      if (m === 'f') s += '<path d="' + d + '" fill="currentColor" fill-rule="evenodd"/>';
      else s += '<path d="' + d + '" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    return s + '</svg>';
  };
  U.hydrateIcons = function (root) {
    (root || document).querySelectorAll('[data-icon]').forEach((e) => {
      if (!e.firstElementChild) e.innerHTML = SC.icon(e.getAttribute('data-icon'));
    });
  };
  const p2d = {};
  /** Draw icon centered at x,y with size sz on canvas. */
  SC.drawIcon = function (ctx, name, x, y, sz, color) {
    const parts = I[name];
    if (!parts) return;
    if (!p2d[name]) p2d[name] = parts.map(([d, m]) => [new Path2D(d), m]);
    ctx.save();
    ctx.translate(x - sz / 2, y - sz / 2);
    ctx.scale(sz / 24, sz / 24);
    ctx.fillStyle = color; ctx.strokeStyle = color;
    ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const [p, m] of p2d[name]) { if (m === 'f') ctx.fill(p, 'evenodd'); else ctx.stroke(p); }
    ctx.restore();
  };
})();

;
/* js/data.js */
/* Siren City — game data & balance */
(function () {
  SC.TILE = 32;
  SC.GW = 61; // tiles
  SC.GH = 41;
  SC.WORLD_W = SC.GW * SC.TILE;
  SC.WORLD_H = SC.GH * SC.TILE;

  SC.SERVICES = {
    P: { key: 'P', name: 'Police', unit: 'Patrol Car', icon: 'police', color: '#4F8DFF' },
    F: { key: 'F', name: 'Fire', unit: 'Fire Engine', icon: 'fire', color: '#FF5A3C' },
    M: { key: 'M', name: 'Medical', unit: 'Ambulance', icon: 'medical', color: '#22D3A0' },
  };
  SC.SVC_KEYS = ['P', 'F', 'M'];

  SC.CAT = {
    fire: { icon: 'fire', color: '#FF5A3C' },
    medical: { icon: 'medical', color: '#22D3A0' },
    crime: { icon: 'police', color: '#4F8DFF' },
    mixed: { icon: 'alert', color: '#FFB020' },
    prank: { icon: 'ban', color: '#9AA3BF' },
  };

  /* Districts: 3x2 layout. Each district is 4x4 blocks. Station slots are local block coords. */
  SC.DISTRICTS = [
    { id: 0, name: 'Old Town', gx: 0, gy: 0, style: 'oldtown', cost: 2200, pay: 1.2,
      blurb: 'Narrow brick streets. Crime hotspot.',
      w: { fire: 1.2, medical: 1, crime: 2.4, mixed: 1, prank: 0.5 },
      st: { P: [2, 1], F: [1, 2], M: [2, 3] } },
    { id: 1, name: 'Downtown', gx: 1, gy: 0, style: 'downtown', cost: 0, pay: 1.0,
      blurb: 'The heart of Siren City.',
      w: { fire: 1, medical: 1.2, crime: 1, mixed: 1.2, prank: 0.6 },
      st: { P: [0, 2], F: [3, 1], M: [2, 3] } },
    { id: 2, name: 'Harbor', gx: 2, gy: 0, style: 'harbor', cost: 1200, pay: 1.15,
      blurb: 'Docks & warehouses. Big fires, water rescues.',
      w: { fire: 2.2, medical: 1, crime: 0.8, mixed: 1, prank: 0.4 },
      st: { P: [0, 1], F: [2, 2], M: [1, 3] } },
    { id: 3, name: 'Maple Heights', gx: 0, gy: 1, style: 'suburb', cost: 5500, pay: 1.35,
      blurb: 'Quiet suburbs. Lots of medical calls.',
      w: { fire: 1, medical: 2.4, crime: 0.8, mixed: 0.8, prank: 0.9 },
      st: { P: [0, 2], F: [3, 1], M: [2, 3] } },
    { id: 4, name: 'Ironworks', gx: 1, gy: 1, style: 'industrial', cost: 3500, pay: 1.3,
      blurb: 'Factories & chemicals. Dangerous fires.',
      w: { fire: 2.4, medical: 1, crime: 0.7, mixed: 1.3, prank: 0.3 },
      st: { P: [3, 1], F: [0, 1], M: [2, 3] } },
    { id: 5, name: 'Skyline', gx: 2, gy: 1, style: 'uptown', cost: 8500, pay: 1.6,
      blurb: 'Glass towers & big money. High stakes.',
      w: { fire: 1, medical: 1.3, crime: 1.6, mixed: 1.3, prank: 0.4 },
      st: { P: [0, 0], F: [3, 2], M: [2, 3] } },
  ];
  SC.START_DISTRICT = 1;

  /* Severity tuning */
  SC.SEV = {
    1: { pay: 55, deadline: 68, work: 5, rep: 9 },
    2: { pay: 90, deadline: 58, work: 7, rep: 13 },
    3: { pay: 140, deadline: 54, work: 9.5, rep: 17 },
  };

  /* Call templates. Keywords: {text|p} police, {text|f} fire, {text|m} medical, {text|x} prank */
  SC.CALLS = [
    // ---- FIRE
    { id: 'kitchen', cat: 'fire', sev: 1, title: 'Kitchen Fire', need: { F: 1 }, lines: [
      "My neighbor's kitchen is on {fire|f}! There's {black smoke|f} coming out of the window!",
      "I left a pan on the stove and now the whole kitchen is in {flames|f}! I got out but it's spreading!",
      "There's {smoke pouring|f} out of the apartment next door and I can hear the {smoke alarm|f}!"] },
    { id: 'cat', cat: 'fire', sev: 1, title: 'Cat Rescue', need: { F: 1 }, pay: 45, lines: [
      "My cat climbed the big oak tree and she's {stuck way up high|f}. She's been crying for an hour!",
      "There's a kitten {stuck on a roof ledge|f}, it's three floors up and it can't get down!"] },
    { id: 'dumpster', cat: 'fire', sev: 1, title: 'Dumpster Fire', need: { F: 1 }, lines: [
      "A dumpster behind the shop is {on fire|f}, the flames are getting close to the wall!",
      "Someone set the trash bins {on fire|f} in the alley, there's {a lot of smoke|f}!"] },
    { id: 'apartment', cat: 'fire', sev: 3, title: 'Apartment Blaze', need: { F: 2, M: 1 }, minDay: 4, lines: [
      "The whole {apartment building is burning|f}! There are {people trapped|m} on the third floor and someone is {coughing badly|m}!",
      "A {huge fire|f} broke out on the top floors! An old man {can't breathe|m} from the smoke!"] },
    { id: 'gas', cat: 'mixed', sev: 2, title: 'Gas Leak', need: { F: 1, P: 1 }, lines: [
      "I can {smell gas|f} all over the street, it's really strong! People keep walking through, someone needs to {block off the road|p}!",
      "There's a {hissing gas pipe|f} at the construction site and a {crowd is gathering|p} to watch!"] },
    { id: 'warehouse', cat: 'fire', sev: 3, title: 'Warehouse Fire', need: { F: 2 }, only: ['harbor', 'industrial'], minDay: 4, lines: [
      "A {massive warehouse fire|f}! The {whole building|f} is going up, I've never seen smoke like this!",
      "The storage depot is {completely ablaze|f}, flames are {jumping to the next building|f}!"] },
    { id: 'chem', cat: 'mixed', sev: 2, title: 'Chemical Spill', need: { F: 1, P: 1 }, only: ['industrial', 'harbor'], lines: [
      "A truck tipped over and it's {leaking chemicals|f} everywhere! Cars keep driving through it, we need {traffic control|p}!",
      "Barrels fell off a forklift and something is {fuming and bubbling|f}. Workers are {panicking|p} at the gate!"] },
    { id: 'elevator', cat: 'fire', sev: 1, title: 'Elevator Rescue', need: { F: 1 }, only: ['uptown', 'downtown'], lines: [
      "I'm {stuck in an elevator|f} between floors with two other people. It's been an hour!",
      "The elevator {jammed on floor 30|f} and the doors won't open. It's getting really hot in here."] },
    { id: 'car_fire', cat: 'fire', sev: 1, title: 'Car Fire', need: { F: 1 }, lines: [
      "A parked car is {on fire|f}! The {whole hood is in flames|f}, nobody's inside I think.",
      "There's a van {burning|f} in the parking lot, {black smoke|f} everywhere!"] },
    // ---- MEDICAL
    { id: 'collapse', cat: 'medical', sev: 2, title: 'Collapsed Person', need: { M: 1 }, lines: [
      "A man just {collapsed|m} at the bus stop! I think he's {not breathing|m}!",
      "A lady {fainted|m} in the store and she's {not waking up|m}! Please hurry!"] },
    { id: 'heart', cat: 'medical', sev: 2, title: 'Chest Pain', need: { M: 1 }, lines: [
      "My dad has {terrible chest pain|m} and his left arm feels numb... he's {sweating|m} a lot!",
      "My husband grabbed his chest and {fell over|m}, he's {really pale|m}!"] },
    { id: 'fall', cat: 'medical', sev: 1, title: 'Bad Fall', need: { M: 1 }, lines: [
      "My grandma {fell down the stairs|m}, she can't move her leg, I think it's {broken|m}.",
      "A worker {fell off a ladder|m} and {hurt his back|m}, he can't get up."] },
    { id: 'allergy', cat: 'medical', sev: 2, title: 'Allergic Reaction', need: { M: 1 }, lines: [
      "My friend ate peanuts and her {face is swelling up|m}, she {can't breathe properly|m}!",
      "A boy got {stung by bees|m} and now he's {wheezing|m} and covered in rashes!"] },
    { id: 'baby', cat: 'medical', sev: 2, title: 'Baby On The Way', need: { M: 1 }, lines: [
      "My wife's {water just broke|m} and the {baby is coming|m} right now! We won't make it to the hospital!"] },
    { id: 'faint', cat: 'medical', sev: 1, title: 'Heatstroke', need: { M: 1 }, lines: [
      "A jogger {fainted|m} on the sidewalk, she's {dizzy and confused|m}.",
      "An old man {passed out|m} on the bench, he's {breathing but not answering|m} me."] },
    { id: 'drown', cat: 'mixed', sev: 3, title: 'Water Rescue', need: { M: 1, F: 1 }, only: ['harbor'], lines: [
      "Someone {fell off the pier|f} into the water! They're {not moving|m}!",
      "A kid {slipped into the harbor|f} and he's {swallowing water|m}!"] },
    { id: 'sports', cat: 'medical', sev: 1, title: 'Sports Injury', need: { M: 1 }, only: ['suburb', 'downtown', 'uptown'], lines: [
      "My son {hit his head|m} at football practice and he's {throwing up|m}.",
      "A player {twisted her knee|m} really bad, she's {screaming in pain|m}."] },
    // ---- CRIME
    { id: 'robbery', cat: 'crime', sev: 2, title: 'Store Robbery', need: { P: 1 }, lines: [
      "Someone just {robbed the store|p}! He {ran off|p} with the cash register!",
      "A guy in a hoodie {grabbed money from the till|p} and {ran down the street|p}!"] },
    { id: 'breakin', cat: 'crime', sev: 1, title: 'Break-In', need: { P: 1 }, lines: [
      "I can hear someone {breaking into|p} my back door right now... please hurry.",
      "There's {a stranger climbing through|p} my neighbor's window, they're on vacation!"] },
    { id: 'bank', cat: 'crime', sev: 3, title: 'Bank Heist', need: { P: 2 }, minDay: 4, lines: [
      "There's a {robbery at the bank|p}! There are {several masked men|p} with bags!",
      "A {gang is robbing the jewelry store|p}! {Four of them|p}, they've got a getaway van!"] },
    { id: 'noise', cat: 'crime', sev: 1, title: 'Disturbance', need: { P: 1 }, lines: [
      "My neighbors have been {blasting music|p} for hours and they {threatened me|p} when I knocked.",
      "There's a guy {shouting and smashing bottles|p} outside my building."] },
    { id: 'theft', cat: 'crime', sev: 1, title: 'Car Theft', need: { P: 1 }, lines: [
      "Someone is {stealing my car|p} right now! I'm watching from the window!",
      "Two guys are {breaking into parked cars|p} down the street!"] },
    { id: 'vandal', cat: 'crime', sev: 1, title: 'Vandalism', need: { P: 1 }, lines: [
      "Some teens are {spray painting|p} the school and {smashing windows|p}!",
      "Someone is {slashing tires|p} in the parking garage!"] },
    { id: 'suspect', cat: 'crime', sev: 1, title: 'Prowler', need: { P: 1 }, lines: [
      "There's a {suspicious man|p} {trying door handles|p} on every car down the street.",
      "Someone in a mask is {sneaking around the warehouse|p} with a crowbar."] },
    // ---- MIXED
    { id: 'crash', cat: 'mixed', sev: 2, title: 'Car Crash', need: { P: 1, M: 1 }, lines: [
      "Two cars {crashed|p} at the intersection, and one driver is {bleeding from the head|m}!",
      "A taxi {rear-ended a bus|p}! Some passengers are {hurt|m} and traffic is a mess!"] },
    { id: 'crash_fire', cat: 'mixed', sev: 3, title: 'Burning Wreck', need: { P: 1, M: 1, F: 1 }, minDay: 3, lines: [
      "A car {slammed into a pole|p} and the {engine is on fire|f}! The driver is {unconscious|m}!",
      "A truck {flipped over on the road|p}, it's {smoking and on fire|f} and the driver is {trapped and hurt|m}!"] },
    { id: 'fight', cat: 'mixed', sev: 2, title: 'Street Fight', need: { P: 1, M: 1 }, lines: [
      "There's a {big fight outside the bar|p}, a guy {got knocked out|m} and he's on the ground!",
      "Two groups are {brawling in the park|p}, someone is {hurt pretty bad|m}!"] },
    { id: 'hitrun', cat: 'mixed', sev: 2, title: 'Hit and Run', need: { P: 1, M: 1 }, lines: [
      "A car {hit a cyclist|m} and {drove away|p}! The cyclist isn't getting up!",
      "A van {knocked someone over|m} at the crosswalk and {sped off|p}!"] },
    { id: 'fireworks', cat: 'mixed', sev: 2, title: 'Fireworks Accident', need: { F: 1, M: 1 }, lines: [
      "Kids were playing with fireworks and {set a shed on fire|f}! One of them {burned his hand|m}!"] },
    { id: 'riot', cat: 'crime', sev: 3, title: 'Riot', need: { P: 2, M: 1 }, minDay: 5, lines: [
      "The game ended and fans are {rioting in the street|p}! {Lots of them|p}, and some people are {injured|m}!"] },
  ];

  SC.PRANKS = [
    "Hello? Yes, I'd like to {order a large pizza|x} with extra cheese, please.",
    "Is your {refrigerator running|x}? Then you'd better go catch it! Hahaha!",
    "My {video game character|x} just died. Can you send an ambulance? ...No? Okay bye.",
    "I {lost my TV remote|x}. Can the police help me find it? It's really important.",
    "Uhh... {wrong number|x}, sorry! I was trying to call my aunt.",
    "Hi, my {goldfish looks a bit bored|x}. Is that an emergency?",
    "Can you tell me {what time the mall closes|x}? I can't find it online.",
    "My {little brother is being annoying|x}! Can you arrest him?",
    "I {can't decide what to wear|x} tonight, it's a total fashion emergency!",
    "{Pizza is cold|x}. Send the fire department to warm it up!",
  ];

  SC.FIRST = ['Alex', 'Maria', 'James', 'Sofia', 'Omar', 'Lena', 'Raj', 'Chloe', 'Daniel', 'Aisha', 'Tom', 'Grace', 'Luis', 'Hana', 'Victor', 'Nora', 'Kenji', 'Emma', 'Ivan', 'Zoe', 'Sam', 'Ruby', 'Leo', 'Mila', 'Ben', 'Ines', 'Theo', 'Ava', 'Felix', 'Iris'];
  SC.LAST = ['Carter', 'Nguyen', 'Patel', 'Rossi', 'Kim', 'Okafor', 'Silva', 'Novak', 'Lopez', 'Muller', 'Haddad', 'Brooks', 'Tanaka', 'Ward', 'Fischer', 'Reyes', 'Singh', 'Moreau', 'Becker', 'Hughes'];
  SC.AVENUES = ['1st Ave', '2nd Ave', '3rd Ave', '4th Ave', '5th Ave', '6th Ave', '7th Ave', '8th Ave', '9th Ave', '10th Ave', '11th Ave', 'Bay Ave', 'Shore Rd'];
  SC.STREETS = ['Ash St', 'Birch St', 'Cedar St', 'Dogwood St', 'Elm St', 'Fir St', 'Grove St', 'Hazel St', 'Ivy St'];

  /* Economy */
  SC.START_MONEY = 250;
  SC.FLEET = {
    P: { base: 300, mult: 1.45, max: 10 },
    F: { base: 450, mult: 1.45, max: 10 },
    M: { base: 350, mult: 1.45, max: 10 },
  };
  SC.STATION_COST = { P: 700, F: 950, M: 850 };

  SC.UPGRADES = [
    { id: 'engine', name: 'Turbo Engines', icon: 'gauge', desc: 'All vehicles drive 12% faster.', max: 6, base: 300, mult: 1.7 },
    { id: 'equip', name: 'Pro Equipment', icon: 'wrench', desc: 'Crews finish jobs 12% faster.', max: 5, base: 350, mult: 1.75 },
    { id: 'hold', name: 'Calm Hold Music', icon: 'music', desc: 'Callers wait 20% longer before hanging up.', max: 5, base: 200, mult: 1.7 },
    { id: 'training', name: 'Operator Training', icon: 'headset', desc: 'Lv1 highlights keywords in calls (free on days 1-2). Each level makes AI operators 8% more accurate.', max: 5, base: 250, mult: 1.85 },
    { id: 'media', name: 'Media Relations', icon: 'megaphone', desc: 'Every resolved incident pays 10% more.', max: 5, base: 450, mult: 1.8 },
    { id: 'trust', name: 'Community Trust', icon: 'heart', desc: 'Reputation losses are 10% smaller.', max: 4, base: 400, mult: 1.9 },
  ];

  SC.OPERATORS = [
    { name: 'Priya', cost: 600, color: '#c084fc' },
    { name: 'Marcus', cost: 1400, color: '#f59e0b' },
    { name: 'Yuki', cost: 2800, color: '#38bdf8' },
    { name: 'Diego', cost: 5000, color: '#f472b6' },
  ];

  /* Ranks: earned by resolving incidents. Each promotion pays cash and unlocks something. */
  SC.RANKS = [
    { at: 0, name: 'Trainee' },
    { at: 10, name: 'Dispatcher', cash: 300, unlock: 'AI call operators (Staff)' },
    { at: 35, name: 'Senior Dispatcher', cash: 500, unlock: 'Interceptor patrol car (Fleet)' },
    { at: 80, name: 'Shift Supervisor', cash: 800, unlock: 'Air Ambulance helicopter (Fleet)' },
    { at: 160, name: 'Dispatch Chief', cash: 1200, unlock: 'Rapid Fire Tender (Fleet)' },
    { at: 300, name: 'Deputy Commissioner', cash: 2000, unlock: '+10% pay on every incident' },
    { at: 500, name: 'Commissioner', cash: 3000, unlock: 'The keys to Siren City' },
  ];
  SC.rankIndex = function (resolved) {
    let r = 0;
    SC.RANKS.forEach((rk, i) => { if (resolved >= rk.at) r = i; });
    return r;
  };
  SC.rankFor = (resolved) => SC.RANKS[SC.rankIndex(resolved)].name;

  /* Special vehicles, unlocked by rank. They count as their service but are faster. */
  SC.SPECIAL = {
    P: { name: 'Interceptor', rank: 2, base: 900, speed: 1.5, max: 2, desc: 'High-speed patrol car. 50% faster than a normal cruiser.' },
    M: { name: 'Air Ambulance', rank: 3, base: 2000, speed: 1.75, max: 2, flies: true, desc: 'Flies straight over the city. Ignores roads and traffic.' },
    F: { name: 'Rapid Fire Tender', rank: 4, base: 1400, speed: 1.35, max: 2, desc: 'Lightweight airport-style tender. 35% faster than a fire engine.' },
  };

  /* Major incidents: multi-stage disasters (from day 3). Needs are capped by your fleet size. */
  SC.MAJORS = [
    { id: 'chem', title: 'Chemical Plant Explosion', text: 'An explosion rocked the plant. Toxic smoke is spreading and workers are hurt!', stages: [
      { label: 'Fight the blaze', need: { F: 2, P: 1 } }, { label: 'Treat the injured workers', need: { M: 2 } }] },
    { id: 'tower', title: 'High-Rise Fire', text: 'Fire is racing up a residential tower. Dozens of people are trapped upstairs!', stages: [
      { label: 'Control the fire', need: { F: 3 } }, { label: 'Rescue trapped residents', need: { F: 1, M: 2 } }] },
    { id: 'train', title: 'Train Derailment', text: 'A commuter train has derailed at the crossing. Cars are crushed and passengers are stuck.', stages: [
      { label: 'Secure the crash site', need: { P: 2 } }, { label: 'Free the passengers', need: { F: 2 } }, { label: 'Treat the injured', need: { M: 2 } }] },
    { id: 'stadium', title: 'Stadium Stampede', text: 'Panic broke out at the stadium exit. The crowd is crushing people against the gates!', stages: [
      { label: 'Control the crowd', need: { P: 2 } }, { label: 'Treat the injured fans', need: { M: 2, P: 1 } }] },
    { id: 'heist', title: 'Armored Truck Heist', text: 'Robbers ambushed an armored truck and set it on fire. A guard is down!', stages: [
      { label: 'Stop the robbers', need: { P: 3 } }, { label: 'Put out the fire and treat the guard', need: { F: 1, M: 1 } }] },
  ];

  SC.SHIFT_LEN = 240; // real seconds
  SC.CLOCK_START = 8; // 08:00
  SC.CLOCK_END = 26; // 02:00 next day
})();

;
/* js/audio.js */
/* Siren City — procedural audio (no files) */
(function () {
  let ctx = null, master, sfx, music, noiseBuf;
  let soundOn = true, musicOn = true, adMuted = false, hidden = false, platMuted = false;
  let musicPlaying = false, musicTimer = null, nextTime = 0, step = 0;

  function init() {
    if (ctx) return;
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.connect(ctx.destination);
      sfx = ctx.createGain(); sfx.connect(master);
      music = ctx.createGain(); music.connect(master);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      apply();
    } catch (e) { ctx = null; }
  }
  function apply() {
    if (!ctx) return;
    const t = ctx.currentTime;
    master.gain.setTargetAtTime(adMuted || hidden || platMuted ? 0 : 1, t, 0.04);
    sfx.gain.setTargetAtTime(soundOn ? 0.55 : 0, t, 0.02);
    music.gain.setTargetAtTime(musicOn ? 0.2 : 0, t, 0.3);
  }
  function resume() {
    init();
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
  }
  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

  function tone(freq, dur, type, vol, when, slide, dest) {
    if (!ctx) return;
    const t = ctx.currentTime + (when || 0);
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.2, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest || sfx);
    o.start(t); o.stop(t + dur + 0.02);
  }
  function noise(dur, vol, freq, when, dest, q) {
    if (!ctx) return;
    const t = ctx.currentTime + (when || 0);
    const s = ctx.createBufferSource(); s.buffer = noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq || 2000; f.Q.value = q || 0.8;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol || 0.1, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(dest || sfx);
    s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.02);
  }

  const S = {
    click() { tone(1100, 0.05, 'triangle', 0.12); },
    hover() { tone(1500, 0.03, 'sine', 0.04); },
    toggleOn() { tone(660, 0.06, 'triangle', 0.14); tone(990, 0.08, 'triangle', 0.12, 0.05); },
    toggleOff() { tone(700, 0.07, 'triangle', 0.1, 0, 420); },
    ring() {
      for (let k = 0; k < 2; k++) for (let i = 0; i < 6; i++) {
        tone(i % 2 ? 1046 : 1318, 0.05, 'sine', 0.09, k * 0.45 + i * 0.055);
      }
    },
    answer() { tone(880, 0.06, 'sine', 0.12); tone(1320, 0.1, 'sine', 0.12, 0.06); noise(0.08, 0.04, 3000); },
    dispatch() {
      noise(0.07, 0.08, 2500); tone(1500, 0.06, 'square', 0.05, 0.02); tone(2000, 0.08, 'square', 0.05, 0.09);
      tone(650, 0.55, 'sawtooth', 0.035, 0.18, 1150); tone(1150, 0.4, 'sawtooth', 0.03, 0.73, 650);
    },
    radio() { noise(0.12, 0.08, 1800, 0, null, 2); tone(1250, 0.07, 'square', 0.05, 0.1); tone(1250, 0.07, 'square', 0.05, 0.22); },
    arrive() { tone(740, 0.06, 'triangle', 0.08); tone(988, 0.08, 'triangle', 0.08, 0.07); },
    success() { [72, 76, 79, 84].forEach((m, i) => tone(mtof(m), 0.18, 'triangle', 0.12, i * 0.07)); },
    cash() { tone(1800, 0.05, 'square', 0.05); tone(2600, 0.16, 'square', 0.045, 0.05); },
    fail() { tone(311, 0.32, 'sawtooth', 0.08, 0, 150); tone(233, 0.4, 'sawtooth', 0.06, 0.12, 110); },
    miss() { tone(500, 0.2, 'sine', 0.1, 0, 250); tone(400, 0.25, 'sine', 0.08, 0.18, 180); },
    alert() { tone(880, 0.08, 'square', 0.06); tone(880, 0.08, 'square', 0.06, 0.14); },
    unlock() { [67, 72, 76, 79, 84].forEach((m, i) => tone(mtof(m), 0.32, 'triangle', 0.12, i * 0.09)); noise(0.6, 0.03, 6000, 0.35); },
    buy() { tone(988, 0.07, 'triangle', 0.12); tone(1318, 0.12, 'triangle', 0.12, 0.07); tone(2600, 0.1, 'square', 0.03, 0.12); },
    deny() { tone(220, 0.12, 'square', 0.06); tone(180, 0.15, 'square', 0.05, 0.1); },
    whoosh() { noise(0.35, 0.05, 900, 0, null, 0.5); },
    star(i) { tone(mtof(76 + i * 4), 0.25, 'triangle', 0.13); tone(mtof(88 + i * 4), 0.2, 'sine', 0.05, 0.02); },
  };

  /* ---------- generative ambient music ---------- */
  const CHORDS = [
    { root: 45, pad: [57, 60, 64, 67] }, // Am7
    { root: 41, pad: [57, 60, 64, 65] }, // Fmaj7
    { root: 48, pad: [55, 59, 60, 64] }, // Cmaj7
    { root: 43, pad: [55, 59, 62, 64] }, // G6
  ];
  const BPM = 84, EIGHTH = 60 / BPM / 2, STEPS_PER_CHORD = 16;
  let lp = null;
  function schedule() {
    if (!ctx) return;
    while (nextTime < ctx.currentTime + 0.15) {
      const ci = Math.floor(step / STEPS_PER_CHORD) % CHORDS.length;
      const ch = CHORDS[ci];
      const s = step % STEPS_PER_CHORD;
      const t = nextTime - ctx.currentTime;
      if (s === 0) {
        // pad
        ch.pad.forEach((m) => padNote(mtof(m), STEPS_PER_CHORD * EIGHTH + 0.6, t));
      }
      if (s === 0 || s === 8) tone(mtof(ch.root - 12 + 12), EIGHTH * 6, 'sine', 0.16, t, null, music);
      if (s % 2 === 1) noise(0.03, 0.025, 8000, t, music, 1);
      if (Math.random() < (s % 4 === 0 ? 0.7 : 0.35)) {
        const m = ch.pad[Math.floor(Math.random() * ch.pad.length)] + 12 + (Math.random() < 0.2 ? 12 : 0);
        pluck(mtof(m), t);
      }
      nextTime += EIGHTH;
      step++;
    }
  }
  function padNote(f, dur, when) {
    const t = ctx.currentTime + when;
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'triangle'; o2.type = 'sine';
    o.frequency.value = f; o2.frequency.value = f * 1.003;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.05, t + 1.2);
    g.gain.setValueAtTime(0.05, t + dur - 0.8);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); o2.connect(g); g.connect(lp);
    o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  }
  function pluck(f, when) {
    const t = ctx.currentTime + when;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.07, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
    o.connect(g); g.connect(lp);
    o.start(t); o.stop(t + 0.75);
  }

  SC.Audio = {
    init, resume,
    play(name, a) { if (!ctx || !soundOn) return; try { S[name] && S[name](a); } catch (e) {} },
    startMusic() {
      resume();
      if (!ctx || musicPlaying) return;
      musicPlaying = true;
      if (!lp) { lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1400; lp.connect(music); }
      nextTime = ctx.currentTime + 0.1;
      musicTimer = setInterval(schedule, 30);
    },
    setSound(v) { soundOn = v; apply(); },
    setMusic(v) { musicOn = v; apply(); },
    get sound() { return soundOn; },
    get music() { return musicOn; },
    adMute(v) { adMuted = v; apply(); },
    /** Portal-level mute (CrazyGames settings), independent of the player's in-game toggles. */
    platformMute(v) { platMuted = v; apply(); },
    setHidden(v) { hidden = v; apply(); },
  };
})();

;
/* js/sdk.js */
/* Siren City — platform layer for Poki / CrazyGames (and a local dev fallback).
 * The build script injects the right SDK <script> tag; this file auto-detects it.
 * Everything degrades gracefully if the SDK is missing or blocked by an adblocker. */
(function () {
  let name = 'local';
  // Set by build.js ('poki' | 'crazygames' | 'web'). Undefined only when running the raw src/ folder.
  const TARGET = window.SC_PLATFORM || 'dev';
  const isDev = TARGET === 'dev';
  let cg = null;
  let inGameplay = false;
  let adActive = false;
  const listeners = { adStart: [], adEnd: [], mute: [] };
  let platformMuted = false;
  const emit = (e) => listeners[e].forEach((f) => { try { f(); } catch (err) {} });

  function adStarted() { if (!adActive) { adActive = true; emit('adStart'); } }
  function adEnded() { if (adActive) { adActive = false; emit('adEnd'); } }

  /* ---------- local dev fake ad ---------- */
  function fakeAd(label, ms) {
    return new Promise((res) => {
      const o = document.getElementById('adOverlay');
      if (!o) return res(true);
      o.querySelector('b').textContent = label;
      o.classList.remove('hidden');
      adStarted();
      setTimeout(() => { o.classList.add('hidden'); adEnded(); res(true); }, ms);
    });
  }

  const P = (SC.Platform = {
    get name() { return name; },
    get adActive() { return adActive; },
    /** True while the portal (CrazyGames settings) asks the game to be silent. */
    get platformMuted() { return platformMuted; },
    /** Rewarded ads can be shown (real SDK present, or the local dev preview). Hide reward buttons otherwise. */
    get adsAvailable() { return name === 'poki' || name === 'crazygames' || isDev; },
    on(evt, fn) { listeners[evt].push(fn); },

    async init() {
      try {
        if (window.PokiSDK) {
          name = 'poki';
          await window.PokiSDK.init().catch(() => {});
        } else if (window.CrazyGames && window.CrazyGames.SDK) {
          name = 'crazygames';
          cg = window.CrazyGames.SDK;
          await cg.init();
        }
      } catch (e) {
        console.warn('[SirenCity] SDK init failed, continuing without ads', e);
      }
      // CrazyGames lets players mute games from the site; follow that setting live
      if (name === 'crazygames' && cg) {
        try {
          const applySettings = (st) => { platformMuted = !!(st && st.muteAudio); emit('mute'); };
          applySettings(cg.game.settings);
          cg.game.addSettingsChangeListener(applySettings);
        } catch (e) { console.warn('[SirenCity] CrazyGames settings unavailable', e); }
      }
      // a blocked SDK on CrazyGames reports 'disabled'
      if (name === 'crazygames' && cg && cg.environment === 'disabled') console.info('[SirenCity] CrazyGames SDK disabled (not on CG domain)');
      this.loadingStart();
    },

    loadingStart() {
      try { if (name === 'crazygames') cg.game.loadingStart(); } catch (e) {}
    },
    loadingDone() {
      try {
        if (name === 'poki') window.PokiSDK.gameLoadingFinished();
        else if (name === 'crazygames') cg.game.loadingStop();
      } catch (e) {}
    },
    gameplayStart() {
      if (inGameplay) return;
      inGameplay = true;
      try {
        if (name === 'poki') window.PokiSDK.gameplayStart();
        else if (name === 'crazygames') cg.game.gameplayStart();
      } catch (e) {}
    },
    gameplayStop() {
      if (!inGameplay) return;
      inGameplay = false;
      try {
        if (name === 'poki') window.PokiSDK.gameplayStop();
        else if (name === 'crazygames') cg.game.gameplayStop();
      } catch (e) {}
    },
    /** Celebrate a big moment (CrazyGames only). */
    happyTime() {
      try { if (name === 'crazygames') cg.game.happytime(); } catch (e) {}
    },

    /** Interstitial at a natural break. Always resolves. */
    commercialBreak() {
      this.gameplayStop();
      try {
        if (name === 'poki') {
          return window.PokiSDK.commercialBreak(adStarted).then(adEnded, adEnded);
        }
        if (name === 'crazygames') {
          return new Promise((res) => {
            const done = () => { adEnded(); res(); };
            try {
              cg.ad.requestAd('midgame', { adStarted, adFinished: done, adError: done });
            } catch (e) { done(); }
          });
        }
      } catch (e) { adEnded(); }
      return Promise.resolve();
    },

    /** Rewarded video. Resolves true if the reward should be granted. */
    rewardedBreak() {
      const wasPlaying = inGameplay;
      this.gameplayStop();
      const finish = (ok) => { adEnded(); if (wasPlaying) this.gameplayStart(); return ok; };
      try {
        if (name === 'poki') {
          return window.PokiSDK.rewardedBreak(adStarted).then((ok) => finish(!!ok), () => finish(false));
        }
        if (name === 'crazygames') {
          return new Promise((res) => {
            try {
              cg.ad.requestAd('rewarded', {
                adStarted,
                adFinished: () => res(finish(true)),
                adError: () => res(finish(false)),
              });
            } catch (e) { res(finish(false)); }
          });
        }
      } catch (e) { return Promise.resolve(finish(false)); }
      // Placeholder ad only while developing; a blocked or missing SDK in a real build grants nothing.
      if (isDev) return fakeAd('Rewarded ad (dev preview)', 1400).then(() => finish(true));
      return Promise.resolve(finish(false));
    },

    /* ---------- storage: CrazyGames data module when present, else localStorage ---------- */
    getItem(key) {
      try { if (name === 'crazygames' && cg && cg.data) return cg.data.getItem(key); } catch (e) {}
      try { return window.localStorage.getItem(key); } catch (e) { return null; }
    },
    setItem(key, val) {
      try { if (name === 'crazygames' && cg && cg.data) { cg.data.setItem(key, val); return; } } catch (e) {}
      try { window.localStorage.setItem(key, val); } catch (e) {}
    },
    removeItem(key) {
      try { if (name === 'crazygames' && cg && cg.data) { cg.data.removeItem(key); return; } } catch (e) {}
      try { window.localStorage.removeItem(key); } catch (e) {}
    },
  });
})();

;
/* js/save.js */
/* Siren City — save data */
(function () {
  const KEY = 'sirencity_save_v1';
  function fresh() {
    const stations = {};
    stations[SC.START_DISTRICT] = { P: true, F: true, M: true };
    return {
      v: 1,
      money: SC.START_MONEY,
      day: 1,
      districts: [SC.START_DISTRICT],
      stations,
      fleet: { P: 1, F: 1, M: 1 },
      upgrades: { engine: 0, equip: 0, hold: 0, training: 0, media: 0, trust: 0 },
      operators: 0,
      tutorialDone: false,
      seen: {},
      special: { P: 0, F: 0, M: 0 },
      rank: 0,
      stats: { resolved: 0, failed: 0, earned: 0, calls: 0, shifts: 0, bestShift: 0 },
      settings: { sound: true, music: true },
    };
  }
  SC.Save = {
    fresh,
    load() {
      try {
        const raw = SC.Platform.getItem(KEY);
        if (!raw) return null;
        const p = JSON.parse(raw);
        if (!p || p.v !== 1) return null;
        // merge with defaults so new fields appear in old saves
        const f = fresh();
        for (const k in f) if (p[k] === undefined) p[k] = f[k];
        for (const k in f.upgrades) if (p.upgrades[k] === undefined) p.upgrades[k] = 0;
        for (const k in f.stats) if (p.stats[k] === undefined) p.stats[k] = 0;
        return p;
      } catch (e) { return null; }
    },
    write(p) { try { SC.Platform.setItem(KEY, JSON.stringify(p)); } catch (e) {} },
    clear() { try { SC.Platform.removeItem(KEY); } catch (e) {} },
  };
})();

;
/* js/draw.js */
/* Siren City — procedural art: buildings, trees, vehicles, stations, markers */
(function () {
  const U = SC.util;
  const D = (SC.Draw = {});
  const PI = Math.PI;

  D.rr = function (ctx, x, y, w, h, r) {
    ctx.beginPath();
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };
  D.circle = function (ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, PI * 2); };

  D.tree = function (ctx, x, y, r, col) {
    ctx.fillStyle = 'rgba(18,28,26,0.26)';
    D.circle(ctx, x + r * 0.5, y + r * 0.55, r * 1.02); ctx.fill();
    ctx.fillStyle = U.shade(col, -0.25);
    D.circle(ctx, x, y + r * 0.1, r); ctx.fill();
    ctx.fillStyle = col;
    D.circle(ctx, x - r * 0.06, y - r * 0.06, r * 0.88); ctx.fill();
    ctx.fillStyle = U.shade(col, 0.25);
    D.circle(ctx, x - r * 0.33, y - r * 0.36, r * 0.42); ctx.fill();
  };
  D.bush = function (ctx, x, y, r, col) {
    ctx.fillStyle = 'rgba(18,28,26,0.2)';
    D.circle(ctx, x + r * 0.35, y + r * 0.4, r); ctx.fill();
    ctx.fillStyle = col; D.circle(ctx, x, y, r); ctx.fill();
    ctx.fillStyle = U.shade(col, 0.2); D.circle(ctx, x - r * 0.3, y - r * 0.3, r * 0.45); ctx.fill();
  };

  function shadow(ctx, x, y, w, d, h) {
    // soft two-layer shadow cast toward the bottom-right
    const poly = (k, a) => {
      const sx = (h * 0.62 + 2) * k, sy = (h * 0.42 + 2) * k;
      ctx.fillStyle = 'rgba(16,22,44,' + a + ')';
      ctx.beginPath();
      ctx.moveTo(x + w, y + 1);
      ctx.lineTo(x + w + sx, y + 1 + sy);
      ctx.lineTo(x + w + sx, y + d + sy);
      ctx.lineTo(x + sx, y + d + sy);
      ctx.lineTo(x, y + d);
      ctx.closePath();
      ctx.fill();
    };
    poly(1.18, 0.1);
    poly(0.92, 0.17);
    // contact shadow hugging the base
    const g = ctx.createLinearGradient(0, y + d, 0, y + d + 4);
    g.addColorStop(0, 'rgba(10,14,30,0.3)'); g.addColorStop(1, 'rgba(10,14,30,0)');
    ctx.fillStyle = g; ctx.fillRect(x - 1, y + d, w + 2, 4);
  }
  D.shadow = shadow;

  const AWNINGS = ['#e85d4a', '#2a9d8f', '#e9c46a', '#3d7fd9', '#8e5bd6', '#f08a3c'];

  /** Generic 3/4-view building. o: {roof, wall, rng, L, lit, glass, details, sign, shop, nested} */
  D.building = function (ctx, x, y, w, d, h, o) {
    const rng = o.rng || Math.random;
    const fh = Math.max(5, Math.min(h, d * 0.5));
    const rd = d - fh;
    const wy = y + rd; // top of the front wall
    if (!o.noShadow) shadow(ctx, x, y, w, d, h);

    /* ---------- front wall ---------- */
    // facades are a lighter tone of the roof so windows and shopfronts read clearly
    const wall = o.wall || U.shade(o.roof, -0.12);
    if (o.glass) {
      const g = ctx.createLinearGradient(x, 0, x + w, 0);
      g.addColorStop(0, U.shade(o.glass, -0.3)); g.addColorStop(0.45, U.shade(o.glass, 0.05)); g.addColorStop(1, U.shade(o.glass, -0.5));
      ctx.fillStyle = g; ctx.fillRect(x, wy, w, fh);
      // sky reflection streak
      ctx.save(); ctx.beginPath(); ctx.rect(x, wy, w, fh); ctx.clip();
      ctx.fillStyle = 'rgba(255,255,255,0.13)';
      ctx.beginPath(); ctx.moveTo(x + w * 0.15, wy + fh); ctx.lineTo(x + w * 0.38, wy); ctx.lineTo(x + w * 0.5, wy); ctx.lineTo(x + w * 0.27, wy + fh); ctx.closePath(); ctx.fill();
      ctx.restore();
      ctx.fillStyle = 'rgba(255,255,255,0.2)';
      for (let yy = wy + 3; yy < y + d - 5; yy += 4.5) ctx.fillRect(x, yy, w, 0.7);
      ctx.fillStyle = 'rgba(0,0,0,0.16)';
      for (let xx = x + 5; xx < x + w; xx += 7) ctx.fillRect(xx, wy, 0.8, fh);
      if (o.L) {
        for (let yy = wy + 1.5; yy < y + d - 7; yy += 4.5)
          for (let xx = x + 1; xx < x + w - 5; xx += 7)
            if (rng() < (o.lit || 0.35)) { o.L.fillStyle = rng() < 0.75 ? '#ffd38a' : '#cfe8ff'; o.L.fillRect(xx + 0.8, yy + 0.6, 5.4, 2.6); }
      }
      // lobby band
      ctx.fillStyle = 'rgba(12,18,32,0.55)'; ctx.fillRect(x, y + d - 5, w, 5);
      ctx.fillStyle = '#e9eef5'; ctx.fillRect(x + w / 2 - 4, y + d - 4.5, 8, 4.5);
      if (o.L) { o.L.fillStyle = '#ffe2a8'; o.L.fillRect(x + 2, y + d - 4.5, w - 4, 3.5); }
    } else {
      const g = ctx.createLinearGradient(0, wy, 0, y + d);
      g.addColorStop(0, U.shade(wall, 0.1)); g.addColorStop(1, U.shade(wall, -0.16));
      ctx.fillStyle = g; ctx.fillRect(x, wy, w, fh);
      // cornice under the roof edge
      ctx.fillStyle = U.shade(wall, 0.28); ctx.fillRect(x, wy, w, 1.4);
      ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(x, wy + 1.4, w, 0.8);
      const shop = o.shop && fh >= 15;
      const shopH = shop ? 6.5 : 0;
      const upperH = fh - shopH - 2.2;
      if (upperH >= 4.5) {
        const rows = Math.max(1, Math.floor((upperH - 1) / 6.5));
        const cols = Math.max(1, Math.floor((w - 3) / 6.5));
        const cw = (w - 4) / cols, chh = upperH / rows;
        for (let r = 0; r < rows; r++) {
          // floor line
          if (r > 0) { ctx.fillStyle = 'rgba(0,0,0,0.08)'; ctx.fillRect(x, wy + 2.2 + r * chh - 0.4, w, 0.6); }
          for (let c = 0; c < cols; c++) {
            const wx = x + 2 + c * cw + cw * 0.2, wyy = wy + 2.2 + r * chh + chh * 0.18;
            const ww = cw * 0.6, wh = chh * 0.6;
            ctx.fillStyle = U.shade(wall, 0.3); ctx.fillRect(wx - 0.5, wyy - 0.5, ww + 1, wh + 1.2); // frame + sill
            const wg = ctx.createLinearGradient(0, wyy, 0, wyy + wh);
            wg.addColorStop(0, '#b9d6ef'); wg.addColorStop(0.5, o.winCol ? U.shade(o.winCol, 0.35) : '#6f93ba'); wg.addColorStop(1, o.winCol || '#45648a');
            ctx.fillStyle = wg; ctx.fillRect(wx, wyy, ww, wh);
            if (o.L && rng() < (o.lit == null ? 0.4 : o.lit)) {
              o.L.fillStyle = rng() < 0.82 ? '#ffd27a' : '#bfe3ff';
              o.L.fillRect(wx, wyy, ww, wh);
            }
          }
        }
      }
      if (shop) {
        const sy = y + d - shopH;
        ctx.fillStyle = U.shade(wall, -0.3); ctx.fillRect(x, sy, w, shopH);
        // display windows + door
        ctx.fillStyle = '#34506f'; ctx.fillRect(x + 2, sy + 2.2, w - 4, shopH - 2.6);
        ctx.fillStyle = 'rgba(190,220,255,0.35)'; ctx.fillRect(x + 2, sy + 2.2, w - 4, 1);
        ctx.fillStyle = U.shade(wall, -0.45); ctx.fillRect(x + w / 2 - 2, sy + 2.2, 4, shopH - 2.2);
        if (o.L) { o.L.fillStyle = '#ffe0a0'; o.L.fillRect(x + 2, sy + 2.2, w - 4, shopH - 2.6); }
        // striped awning
        const ac = AWNINGS[(rng() * AWNINGS.length) | 0];
        for (let xx = x + 1, k = 0; xx < x + w - 1; xx += 3, k++) {
          ctx.fillStyle = k % 2 ? '#f6f1e7' : ac;
          ctx.fillRect(xx, sy - 0.5, Math.min(3, x + w - 1 - xx), 2.6);
        }
        ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x + 1, sy + 2.1, w - 2, 0.7);
      } else if (fh >= 9 && !o.noDoor) {
        ctx.fillStyle = U.shade(wall, -0.45); ctx.fillRect(x + w / 2 - 2, y + d - 4.5, 4, 4.5);
        ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(x + w / 2 - 3, y + d - 0.8, 6, 0.8);
      }
      // corner shading for volume
      ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(x, wy, 1, fh);
      ctx.fillStyle = 'rgba(0,0,0,0.14)'; ctx.fillRect(x + w - 1.6, wy, 1.6, fh);
    }
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(x, y + d - 1, w, 1);
    if (o.sign) {
      ctx.fillStyle = o.sign;
      ctx.fillRect(x + w * 0.22, wy + 2, w * 0.56, Math.min(3.5, fh * 0.25));
    }

    /* ---------- roof with parapet ---------- */
    const rim = 2.4;
    if (o.glass) {
      const g = ctx.createLinearGradient(x, y, x + w, y + rd);
      g.addColorStop(0, U.shade(o.roof, 0.3)); g.addColorStop(1, U.shade(o.roof, -0.12));
      ctx.fillStyle = g; ctx.fillRect(x, y, w, rd);
    } else {
      ctx.fillStyle = U.shade(o.roof, 0.16); ctx.fillRect(x, y, w, rd); // parapet rim
      if (w > 10 && rd > 8) {
        const g = ctx.createLinearGradient(x, y, x + w, y + rd);
        g.addColorStop(0, U.shade(o.roof, 0.04)); g.addColorStop(1, U.shade(o.roof, -0.12));
        ctx.fillStyle = g; ctx.fillRect(x + rim, y + rim, w - rim * 2, rd - rim * 2);
        // the rim casts a thin shadow inside the roof
        ctx.fillStyle = 'rgba(0,0,0,0.16)';
        ctx.fillRect(x + rim, y + rim, w - rim * 2, 1.4); ctx.fillRect(x + rim, y + rim, 1.4, rd - rim * 2);
        // tar speckle texture
        ctx.fillStyle = 'rgba(0,0,0,0.05)';
        const n = Math.floor((w * rd) / 40);
        for (let i = 0; i < n; i++) ctx.fillRect(x + rim + rng() * (w - rim * 2 - 1), y + rim + rng() * (rd - rim * 2 - 1), 1, 1);
      }
    }
    ctx.fillStyle = U.shade(o.roof, 0.3); ctx.fillRect(x, y, w, 1);
    ctx.fillStyle = U.shade(o.roof, -0.25); ctx.fillRect(x, y + rd - 1.2, w, 1.2);
    // setback penthouse on big buildings
    if (!o.nested && o.details !== false && w > 44 && rd > 36 && h > 22 && rng() < 0.55) {
      const pw = w * (0.45 + rng() * 0.2), pd = rd * (0.5 + rng() * 0.15);
      const px = x + (w - pw) * (0.3 + rng() * 0.4), py = y + 4 + rng() * (rd - pd - 8);
      D.building(ctx, px, py, pw, pd, 8 + rng() * 8, Object.assign({}, o, { nested: true, shop: false, sign: null, noDoor: true, roofKind: rng() < 0.3 ? 'helipad' : 'office' }));
      return { roofH: rd };
    }
    if (o.details !== false) roofDetails(ctx, x + rim, y + rim, w - rim * 2, rd - rim * 2, o, rng);
    return { roofH: rd };
  };

  /* rooftop furniture */
  function stairHut(ctx, x, y, rng) {
    ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(x + 2, y + 2, 9, 9);
    ctx.fillStyle = '#c9cdd4'; ctx.fillRect(x, y, 9, 5.5);
    ctx.fillStyle = '#9ea4ae'; ctx.fillRect(x, y + 5.5, 9, 3.5);
    ctx.fillStyle = '#5b6170'; ctx.fillRect(x + 3.2, y + 6, 2.6, 3);
  }
  function acUnit(ctx, x, y) {
    ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(x + 1.5, y + 1.5, 8, 6);
    ctx.fillStyle = '#e1e4ea'; ctx.fillRect(x, y, 8, 6);
    ctx.fillStyle = '#b3b9c3'; ctx.fillRect(x, y + 4.6, 8, 1.4);
    ctx.fillStyle = '#7c8390'; D.circle(ctx, x + 4, y + 2.6, 1.9); ctx.fill();
    ctx.strokeStyle = '#c7ccd4'; ctx.lineWidth = 0.5; ctx.beginPath(); ctx.moveTo(x + 2.1, y + 2.6); ctx.lineTo(x + 5.9, y + 2.6); ctx.moveTo(x + 4, y + 0.7); ctx.lineTo(x + 4, y + 4.5); ctx.stroke();
  }
  function skylight(ctx, x, y, w, h) {
    ctx.fillStyle = '#e8ebf0'; ctx.fillRect(x - 0.6, y - 0.6, w + 1.2, h + 1.2);
    const g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, '#9fd0f0'); g.addColorStop(1, '#3f6f9e');
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.fillRect(x, y, w, 0.8);
  }
  function waterTower(ctx, x, y) {
    ctx.fillStyle = 'rgba(0,0,0,0.22)'; D.circle(ctx, x + 4, y + 4, 5.2); ctx.fill();
    ctx.fillStyle = '#5e3b25';
    for (const [a, b] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) ctx.fillRect(x + a - 0.5, y + b - 0.5, 1, 1);
    ctx.fillStyle = '#9a6a45'; D.circle(ctx, x, y, 4.8); ctx.fill();
    ctx.fillStyle = '#7d5235'; D.circle(ctx, x, y, 3.4); ctx.fill();
    ctx.fillStyle = '#b07d55'; D.circle(ctx, x - 1, y - 1, 1.6); ctx.fill();
  }
  function antenna(ctx, x, y, L) {
    ctx.strokeStyle = '#7a808c'; ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 5, y - 6); ctx.stroke();
    ctx.fillStyle = '#e14b4b'; D.circle(ctx, x + 5, y - 6, 1); ctx.fill();
    if (L) { L.fillStyle = '#ff5050'; D.circle(L, x + 5, y - 6, 1.6); L.fill(); }
  }

  function roofDetails(ctx, x, y, w, rd, o, rng) {
    if (w < 14 || rd < 10) return;
    const kind = o.roofKind || 'office';
    if (kind === 'helipad' && w > 36 && rd > 30) {
      const cx = x + w / 2, cy = y + rd / 2, r = Math.min(w, rd) * 0.36;
      ctx.fillStyle = 'rgba(0,0,0,0.2)'; D.circle(ctx, cx + 1.5, cy + 1.5, r); ctx.fill();
      ctx.fillStyle = '#3a4152'; D.circle(ctx, cx, cy, r); ctx.fill();
      ctx.strokeStyle = '#ffd25a'; ctx.lineWidth = 1.2; D.circle(ctx, cx, cy, r - 2); ctx.stroke();
      ctx.fillStyle = '#f5f5f5'; ctx.font = 'bold ' + (r * 1.1).toFixed(1) + 'px sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('H', cx, cy + 0.5);
      if (o.L) { o.L.fillStyle = '#ff5a5a'; for (let k = 0; k < 4; k++) { const a = k * PI / 2 + PI / 4; D.circle(o.L, cx + Math.cos(a) * r, cy + Math.sin(a) * r, 1.4); o.L.fill(); } }
      return;
    }
    if (kind === 'garden') {
      ctx.fillStyle = '#6f5a44'; D.rr(ctx, x + 2, y + 2, w - 4, rd - 4, 3); ctx.fill();
      ctx.fillStyle = '#86c46f'; D.rr(ctx, x + 3, y + 3, w - 6, rd - 6, 3); ctx.fill();
      ctx.fillStyle = '#d9cdb5'; ctx.fillRect(x + w / 2 - 1.5, y + 3, 3, rd - 6);
      for (let i = 0; i < 5; i++) D.bush(ctx, x + 6 + rng() * (w - 12), y + 6 + rng() * (rd - 12), 2.5 + rng() * 2.2, rng() < 0.5 ? '#3f9b4f' : '#5cb85c');
      if (o.L) { o.L.fillStyle = 'rgba(255,214,140,0.6)'; o.L.fillRect(x + w / 2 - 1, y + 4, 2, rd - 8); }
      return;
    }
    if (kind === 'solar') {
      for (let yy = y + 3; yy < y + rd - 6; yy += 6.5) for (let xx = x + 3; xx < x + w - 9; xx += 9.5) {
        ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(xx + 1, yy + 1, 8.4, 5);
        const g = ctx.createLinearGradient(xx, yy, xx + 8, yy + 5);
        g.addColorStop(0, '#3b62a0'); g.addColorStop(1, '#1d3561');
        ctx.fillStyle = g; ctx.fillRect(xx, yy, 8.4, 5);
        ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(xx + 4, yy, 0.5, 5); ctx.fillRect(xx, yy + 2.5, 8.4, 0.5);
      }
      return;
    }
    // office roof: stair hut + mix of furniture
    stairHut(ctx, x + 3 + rng() * Math.max(1, w - 16), y + 3 + rng() * Math.max(1, rd - 15), rng);
    const n = Math.floor(1 + rng() * Math.min(4, (w * rd) / 240));
    for (let i = 0; i < n; i++) {
      const t = rng();
      const px = x + 3 + rng() * Math.max(1, w - 12), py = y + 3 + rng() * Math.max(1, rd - 10);
      if (t < 0.45) acUnit(ctx, px, py);
      else if (t < 0.7 && w > 22) skylight(ctx, px, py, 7 + rng() * 5, 4);
      else if (t < 0.85 && w > 28 && rd > 22) waterTower(ctx, px + 5, py + 5);
      else antenna(ctx, px, py + 6, o.L);
    }
  }

  /** Small house with gable roof. */
  D.house = function (ctx, x, y, w, d, roof, wallCol, rng, L) {
    const fh = 7.5, rd = d - fh, h = 12;
    shadow(ctx, x, y, w, d, h);
    const wy = y + rd;
    const g = ctx.createLinearGradient(0, wy, 0, y + d);
    g.addColorStop(0, U.shade(wallCol, 0.04)); g.addColorStop(1, U.shade(wallCol, -0.14));
    ctx.fillStyle = g; ctx.fillRect(x, wy, w, fh);
    // eave shadow under the roof
    ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(x, wy, w, 1.2);
    // windows with frames and shutters
    const shutter = ['#3d6b4f', '#2f4f7a', '#7a3b2e', '#5a4a7a'][(rng() * 4) | 0];
    for (const wx of [x + 2.5, x + w - 7.5]) {
      ctx.fillStyle = shutter; ctx.fillRect(wx - 1, wy + 2, 1, 3.4); ctx.fillRect(wx + 5, wy + 2, 1, 3.4);
      ctx.fillStyle = '#f4f1ea'; ctx.fillRect(wx - 0.3, wy + 1.7, 5.6, 4);
      ctx.fillStyle = '#2d3c55'; ctx.fillRect(wx + 0.3, wy + 2.3, 4.4, 2.8);
      ctx.fillStyle = 'rgba(180,210,240,0.4)'; ctx.fillRect(wx + 0.3, wy + 2.3, 4.4, 0.9);
      if (L && rng() < 0.7) { L.fillStyle = '#ffcf73'; L.fillRect(wx + 0.3, wy + 2.3, 4.4, 2.8); }
    }
    // door + step + porch light
    const doorC = ['#8a4b2e', '#2f4f7a', '#c0392b', '#2e6b4f', '#f2c14e'][(rng() * 5) | 0];
    ctx.fillStyle = doorC; ctx.fillRect(x + w / 2 - 2, wy + 2, 4, fh - 2);
    ctx.fillStyle = '#ffd36a'; ctx.fillRect(x + w / 2 + 0.8, wy + 4.5, 0.7, 0.7);
    ctx.fillStyle = '#d9d4c8'; ctx.fillRect(x + w / 2 - 3, y + d - 0.9, 6, 1.4);
    if (L) { L.fillStyle = 'rgba(255,200,110,0.8)'; L.fillRect(x + w / 2 - 1, wy + 1.5, 2, 2); }
    ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(x, y + d - 1, w, 1);
    // gable roof with overhang, tiles and ridge
    const ox = 1.2;
    const top = U.shade(roof, 0.14), bot = U.shade(roof, -0.12);
    ctx.fillStyle = top; ctx.fillRect(x - ox, y, w + ox * 2, rd / 2);
    ctx.fillStyle = bot; ctx.fillRect(x - ox, y + rd / 2, w + ox * 2, rd / 2 + 0.6);
    ctx.fillStyle = 'rgba(0,0,0,0.09)';
    for (let yy = y + 1.6; yy < y + rd; yy += 2.2) ctx.fillRect(x - ox, yy, w + ox * 2, 0.6);
    ctx.fillStyle = 'rgba(0,0,0,0.06)';
    for (let yy = y + 0.5, k = 0; yy < y + rd; yy += 2.2, k++) for (let xx = x - ox + (k % 2) * 1.6; xx < x + w + ox; xx += 3.2) ctx.fillRect(xx, yy, 0.5, 1.7);
    ctx.fillStyle = U.shade(roof, 0.32); ctx.fillRect(x - ox, y + rd / 2 - 1, w + ox * 2, 0.8); // ridge highlight
    ctx.fillStyle = U.shade(roof, -0.35); ctx.fillRect(x - ox, y + rd / 2 - 0.2, w + ox * 2, 0.8);
    ctx.fillStyle = U.shade(roof, -0.3); ctx.fillRect(x - ox, y + rd, w + ox * 2, 0.8); // eave edge
    // gable ends
    ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(x + w + ox - 1.2, y, 1.2, rd + 0.6);
    ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(x - ox, y, 1, rd + 0.6);
    // chimney with its own shadow
    const cx = x + w * (0.2 + rng() * 0.55);
    ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(cx + 1.5, y + 2, 4, 4);
    ctx.fillStyle = '#9c6450'; ctx.fillRect(cx, y + 0.5, 4, 4.4);
    ctx.fillStyle = '#7d4c3b'; ctx.fillRect(cx, y + 3.4, 4, 1.5);
    ctx.fillStyle = '#3d2a22'; ctx.fillRect(cx + 0.7, y + 1, 2.6, 1.3);
    // occasional skylight on the sunny side
    if (rng() < 0.35 && w > 22) skylight(ctx, x + w * 0.62, y + 1.8, 4.5, 3);
  };

  D.warehouse = function (ctx, x, y, w, d, roof, rng, L) {
    const fh = Math.min(14, d * 0.4), rd = d - fh;
    shadow(ctx, x, y, w, d, 16);
    ctx.fillStyle = U.shade(roof, -0.38); ctx.fillRect(x, y + rd, w, fh);
    const doors = Math.max(1, Math.floor(w / 22));
    for (let i = 0; i < doors; i++) {
      const dx = x + (w / doors) * (i + 0.5) - 5;
      ctx.fillStyle = '#a3abb8'; ctx.fillRect(dx, y + rd + 3, 10, fh - 3);
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      for (let yy = y + rd + 4.5; yy < y + d; yy += 2) ctx.fillRect(dx, yy, 10, 0.6);
      if (L && rng() < 0.5) { L.fillStyle = 'rgba(255,214,140,0.9)'; L.fillRect(dx + 3, y + rd + 1, 4, 1.5); }
    }
    ctx.fillStyle = roof; ctx.fillRect(x, y, w, rd);
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    for (let xx = x + 2; xx < x + w; xx += 3) ctx.fillRect(xx, y, 1, rd);
    ctx.fillStyle = U.shade(roof, 0.25); ctx.fillRect(x, y, w, 1.5);
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    for (let i = 0; i < 3; i++) ctx.fillRect(x + w * (0.2 + i * 0.25), y + rd * 0.3, 5, rd * 0.4);
  };

  D.factory = function (ctx, x, y, w, d, rng, L, chimneys) {
    const fh = 14, rd = d - fh;
    shadow(ctx, x, y, w, d, 20);
    ctx.fillStyle = '#6f6a63'; ctx.fillRect(x, y + rd, w, fh);
    ctx.fillStyle = '#3d4250';
    for (let xx = x + 4; xx < x + w - 6; xx += 9) {
      ctx.fillRect(xx, y + rd + 3, 6, 5);
      if (L && rng() < 0.6) { L.fillStyle = '#ffc56a'; L.fillRect(xx, y + rd + 3, 6, 5); }
    }
    // sawtooth roof
    const n = Math.max(2, Math.floor(rd / 9));
    const sh = rd / n;
    for (let i = 0; i < n; i++) {
      const g = ctx.createLinearGradient(0, y + i * sh, 0, y + (i + 1) * sh);
      g.addColorStop(0, '#d8dbe0'); g.addColorStop(0.7, '#9aa0aa'); g.addColorStop(1, '#5d6370');
      ctx.fillStyle = g; ctx.fillRect(x, y + i * sh, w, sh);
      ctx.fillStyle = 'rgba(130,180,230,0.55)'; ctx.fillRect(x, y + (i + 1) * sh - 2, w, 1.5);
    }
    // chimneys
    for (let i = 0; i < 2; i++) {
      const cx = x + w * (0.25 + i * 0.45), cy = y + rd * 0.35;
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; D.circle(ctx, cx + 4, cy + 3, 4.5); ctx.fill();
      ctx.fillStyle = '#9c4a3a'; D.circle(ctx, cx, cy, 4.5); ctx.fill();
      ctx.fillStyle = '#e9e9e9'; ctx.fillRect(cx - 4.5, cy - 1, 9, 1.4);
      ctx.fillStyle = '#2b2b2b'; D.circle(ctx, cx, cy, 2.4); ctx.fill();
      if (chimneys) chimneys.push({ x: cx, y: cy });
    }
  };

  D.tank = function (ctx, x, y, r) {
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; D.circle(ctx, x + r * 0.4, y + r * 0.35, r); ctx.fill();
    const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
    g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#a9b0bb');
    ctx.fillStyle = g; D.circle(ctx, x, y, r); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.2)'; ctx.lineWidth = 0.8;
    D.circle(ctx, x, y, r * 0.65); ctx.stroke();
    ctx.fillStyle = '#e05a3a'; ctx.fillRect(x - 0.7, y - r, 1.4, r);
  };

  D.container = function (ctx, x, y, w, h, col) {
    ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(x + 1.5, y + 1.5, w, h);
    ctx.fillStyle = col; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(0,0,0,0.15)';
    if (w > h) for (let xx = x + 1.5; xx < x + w; xx += 2) ctx.fillRect(xx, y, 0.6, h);
    else for (let yy = y + 1.5; yy < y + h; yy += 2) ctx.fillRect(x, yy, w, 0.6);
    ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(x, y, w, 0.8);
  };

  D.parkedCar = function (ctx, x, y, horiz, col) {
    const L = 13, W = 7;
    ctx.save(); ctx.translate(x, y); if (!horiz) ctx.rotate(PI / 2);
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; D.rr(ctx, -L / 2 + 1, -W / 2 + 1.5, L, W, 2); ctx.fill();
    ctx.fillStyle = col; D.rr(ctx, -L / 2, -W / 2, L, W, 2); ctx.fill();
    ctx.fillStyle = '#26324a'; ctx.fillRect(1.5, -W / 2 + 1, 2.5, W - 2); ctx.fillRect(-4.5, -W / 2 + 1, 1.8, W - 2);
    ctx.fillStyle = U.shade(col, 0.2); ctx.fillRect(-2.7, -W / 2 + 1, 4.2, W - 2);
    ctx.restore();
  };

  /* ---------------- Vehicles ---------------- */
  const VDIM = { civ: [17, 9], P: [18, 9], M: [21, 10.5], F: [26, 10.5] };
  D.VDIM = VDIM;
  D.vehicle = function (ctx, kind, x, y, ang, col, t, siren) {
    const [L, W] = VDIM[kind];
    ctx.save();
    ctx.translate(x, y); ctx.rotate(ang);
    ctx.fillStyle = 'rgba(10,14,28,0.32)';
    D.rr(ctx, -L / 2 + 1.5, -W / 2 + 2, L, W, 3); ctx.fill();
    const hl = L / 2, hw = W / 2;
    if (kind === 'civ') {
      ctx.fillStyle = col; D.rr(ctx, -hl, -hw, L, W, 3); ctx.fill();
      ctx.fillStyle = U.shade(col, 0.22); D.rr(ctx, -3.5, -hw + 1.2, 6, W - 2.4, 1.5); ctx.fill();
      ctx.fillStyle = '#1f2a40'; ctx.fillRect(2.5, -hw + 1.2, 2.8, W - 2.4); ctx.fillRect(-5.5, -hw + 1.4, 2, W - 2.8);
      ctx.fillStyle = '#fff7d6'; ctx.fillRect(hl - 1.2, -hw + 1, 1.2, 1.8); ctx.fillRect(hl - 1.2, hw - 2.8, 1.2, 1.8);
      ctx.fillStyle = '#ff4a4a'; ctx.fillRect(-hl, -hw + 1, 1, 1.6); ctx.fillRect(-hl, hw - 2.6, 1, 1.6);
    } else if (kind === 'P') {
      const spec = col === 'spec';
      ctx.fillStyle = spec ? '#262b3a' : '#f3f6fc'; D.rr(ctx, -hl, -hw, L, W, 3); ctx.fill();
      ctx.fillStyle = spec ? '#11141d' : '#1c3a8c'; D.rr(ctx, hl - 5, -hw, 5, W, 2.5); ctx.fill(); D.rr(ctx, -hl, -hw, 4.5, W, 2.5); ctx.fill();
      ctx.fillStyle = spec ? '#ffcf3a' : '#1c3a8c'; ctx.fillRect(-hl + 4, -hw, L - 9, 1.3); ctx.fillRect(-hl + 4, hw - 1.3, L - 9, 1.3);
      ctx.fillStyle = '#22314f'; ctx.fillRect(2.4, -hw + 1.2, 2.6, W - 2.4); ctx.fillRect(-5.6, -hw + 1.4, 1.8, W - 2.8);
      ctx.fillStyle = spec ? '#353b4d' : '#ffffff'; ctx.fillRect(-3.6, -hw + 1.3, 5.8, W - 2.6);
      lightbar(ctx, -1.6, hw, t, siren, '#ff3048', '#2f7bff');
    } else if (kind === 'M') {
      ctx.fillStyle = '#f7f8fa'; D.rr(ctx, -hl, -hw, L, W, 2.5); ctx.fill();
      ctx.fillStyle = '#e8ebf0'; ctx.fillRect(-hl + 1, -hw + 1, L - 8, W - 2);
      ctx.fillStyle = '#ff3b3b'; ctx.fillRect(-hl, -hw + 0.4, L - 1, 1.6); ctx.fillRect(-hl, hw - 2, L - 1, 1.6);
      ctx.fillStyle = '#22d3a0'; ctx.fillRect(-hl, -hw + 2, L - 8, 0.8); ctx.fillRect(-hl, hw - 2.8, L - 8, 0.8);
      ctx.fillStyle = '#ff3b3b'; ctx.fillRect(-5.5, -1, 5, 2); ctx.fillRect(-4, -2.5, 2, 5);
      ctx.fillStyle = '#22314f'; ctx.fillRect(hl - 4.2, -hw + 1.3, 2.6, W - 2.6);
      lightbar(ctx, hl - 6.6, hw, t, siren, '#ff3048', '#ffffff');
    } else if (kind === 'F') {
      const spec = col === 'spec';
      ctx.fillStyle = spec ? '#d6dd22' : '#e13a2c'; D.rr(ctx, -hl, -hw, L, W, 2.5); ctx.fill();
      ctx.fillStyle = spec ? '#a2a812' : '#b72a1f'; ctx.fillRect(hl - 6.5, -hw, 1, W);
      ctx.fillStyle = '#22314f'; ctx.fillRect(hl - 3.2, -hw + 1.2, 2.2, W - 2.4);
      // ladder
      ctx.fillStyle = '#cfd6de';
      ctx.fillRect(-hl + 1.5, -2.6, L - 9.5, 1); ctx.fillRect(-hl + 1.5, 1.6, L - 9.5, 1);
      for (let lx = -hl + 2; lx < hl - 8; lx += 2.3) ctx.fillRect(lx, -2.6, 0.7, 5.2);
      ctx.fillStyle = '#ffd34a'; ctx.fillRect(-hl, -hw, 1.2, W);
      lightbar(ctx, hl - 5.5, hw, t, siren, '#ff3048', '#ff3048');
    }
    ctx.restore();
  };
  /** Air ambulance (top-down). flying = airborne (shadow offset, rotor blur). */
  D.heli = function (ctx, x, y, ang, t, flying, siren) {
    ctx.fillStyle = 'rgba(10,14,28,' + (flying ? 0.2 : 0.32) + ')';
    ctx.beginPath(); ctx.ellipse(x + (flying ? 14 : 2), y + (flying ? 16 : 2), 11, 5.5, ang, 0, PI * 2); ctx.fill();
    ctx.save();
    ctx.translate(x, y - (flying ? 5 : 0)); ctx.rotate(ang);
    ctx.fillStyle = '#e8ebf0'; ctx.fillRect(-18, -1.3, 12, 2.6);
    ctx.fillStyle = '#ff3b3b'; ctx.fillRect(-20, -3.6, 2.6, 7.2);
    ctx.fillStyle = '#f7f8fa'; ctx.beginPath(); ctx.ellipse(1, 0, 9.5, 5.4, 0, 0, PI * 2); ctx.fill();
    ctx.fillStyle = '#22d3a0'; ctx.fillRect(-7.5, -5, 13, 1.1); ctx.fillRect(-7.5, 3.9, 13, 1.1);
    ctx.fillStyle = '#22314f'; ctx.beginPath(); ctx.ellipse(6.4, 0, 3.4, 4, 0, 0, PI * 2); ctx.fill();
    ctx.fillStyle = '#ff3b3b'; ctx.fillRect(-3.6, -0.9, 4.4, 1.8); ctx.fillRect(-2.3, -2.2, 1.8, 4.4);
    if (siren) { ctx.fillStyle = Math.floor(t * 8) % 2 ? '#ff3048' : '#ffffff'; D.circle(ctx, -6.5, 0, 1.3); ctx.fill(); }
    const a = flying ? t * 28 : 0.5;
    if (flying) { ctx.fillStyle = 'rgba(60,66,84,0.14)'; D.circle(ctx, 0, 0, 15); ctx.fill(); }
    ctx.strokeStyle = flying ? 'rgba(40,44,56,0.5)' : '#2b2f3a'; ctx.lineWidth = 1.7; ctx.lineCap = 'round';
    for (let i = 0; i < 2; i++) {
      const aa = a + (i * PI) / 2;
      ctx.beginPath(); ctx.moveTo(-Math.cos(aa) * 15, -Math.sin(aa) * 15); ctx.lineTo(Math.cos(aa) * 15, Math.sin(aa) * 15); ctx.stroke();
    }
    ctx.fillStyle = '#2b2f3a'; D.circle(ctx, 0, 0, 1.8); ctx.fill();
    ctx.restore();
  };

  function lightbar(ctx, x, hw, t, on, c1, c2) {
    const ph = on ? Math.floor(t * 8) % 2 : -1;
    ctx.fillStyle = '#1b1f2a'; ctx.fillRect(x - 1, -hw + 1, 2.6, hw * 2 - 2);
    ctx.fillStyle = ph === 0 ? c1 : U.shade(c1.length === 7 ? c1 : '#ff3048', -0.45);
    ctx.fillRect(x - 0.6, -hw + 1.4, 1.8, hw - 1.6);
    ctx.fillStyle = ph === 1 ? c2 : (c2 === '#ffffff' ? '#9aa3b5' : U.shade(c2, -0.45));
    ctx.fillRect(x - 0.6, 0.2, 1.8, hw - 1.6);
  }

  /** Additive glows for night (headlights + sirens). Call with globalCompositeOperation 'lighter'. */
  D.vehicleGlow = function (ctx, kind, x, y, ang, t, siren, night) {
    const [L] = VDIM[kind];
    const ca = Math.cos(ang), sa = Math.sin(ang);
    if (night > 0.05) {
      const fx = x + ca * (L / 2 + 12), fy = y + sa * (L / 2 + 12);
      const g = ctx.createRadialGradient(fx, fy, 1, fx, fy, 16);
      g.addColorStop(0, 'rgba(255,240,200,' + 0.42 * night + ')');
      g.addColorStop(1, 'rgba(255,240,200,0)');
      ctx.fillStyle = g; D.circle(ctx, fx, fy, 16); ctx.fill();
    }
    if (siren) {
      const ph = Math.floor(t * 8) % 2;
      const col = kind === 'P' ? (ph ? '47,123,255' : '255,48,72') : kind === 'M' ? (ph ? '255,255,255' : '255,48,72') : '255,60,48';
      const a = (kind === 'F' && ph) ? 0.25 : 0.55;
      const r = 14 + night * 16;
      const g = ctx.createRadialGradient(x, y, 1, x, y, r);
      g.addColorStop(0, 'rgba(' + col + ',' + (a * (0.5 + night * 0.6)) + ')');
      g.addColorStop(1, 'rgba(' + col + ',0)');
      ctx.fillStyle = g; D.circle(ctx, x, y, r); ctx.fill();
    }
  };

  /* ---------------- Stations (pre-rendered sprites) ---------------- */
  // Each station sprite covers the block's inner area: 116 x 116 world px.
  D.STATION_SIZE = 116;
  D.STATION_SPOTS = [[24, 96], [58, 96], [92, 96]]; // parking spots (local coords, vehicle faces down)
  D.makeStation = function (type, scale) {
    const S = D.STATION_SIZE;
    const c = document.createElement('canvas');
    c.width = c.height = Math.ceil(S * scale);
    const ctx = c.getContext('2d');
    ctx.scale(scale, scale);
    const rng = U.rng(type.charCodeAt(0) * 99);
    // apron
    ctx.fillStyle = '#b9bec7'; D.rr(ctx, 0, 0, S, S, 6); ctx.fill();
    ctx.fillStyle = '#a7adb7'; ctx.fillRect(0, 78, S, 38);
    if (type === 'P') {
      ctx.strokeStyle = '#f2f2f2'; ctx.lineWidth = 1.2;
      for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(8 + i * 34, 82); ctx.lineTo(8 + i * 34, 112); ctx.stroke(); }
      D.building(ctx, 8, 6, 100, 66, 22, { roof: '#34548f', wall: '#24375e', rng, lit: 0, details: false, sign: '#e8eefc' });
      const cx = 58, cy = 26;
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; D.circle(ctx, cx + 2, cy + 2, 13); ctx.fill();
      ctx.fillStyle = '#ffd04a'; D.circle(ctx, cx, cy, 13); ctx.fill();
      ctx.fillStyle = '#e0a91f'; D.circle(ctx, cx, cy, 10.5); ctx.fill();
      SC.drawIcon(ctx, 'police', cx, cy, 16, '#1c3a8c');
      ctx.fillStyle = '#1c3a8c'; ctx.font = 'bold 6px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('POLICE', 58, 51.6);
      // flag
      ctx.fillStyle = '#ddd'; ctx.fillRect(100, 52, 1.2, 18);
      ctx.fillStyle = '#4f8dff'; ctx.fillRect(101.2, 52, 7, 4.5);
    } else if (type === 'F') {
      D.building(ctx, 6, 6, 104, 70, 30, { roof: '#b8392d', wall: '#8e2c22', rng, lit: 0, details: false });
      // garage doors over the wall
      for (let i = 0; i < 3; i++) {
        const dx = 12 + i * 33;
        ctx.fillStyle = '#e9e4da'; D.rr(ctx, dx, 50, 26, 26, 3); ctx.fill();
        ctx.fillStyle = 'rgba(0,0,0,0.14)';
        for (let yy = 53; yy < 76; yy += 3) ctx.fillRect(dx, yy, 26, 0.8);
        ctx.fillStyle = '#8fb4d9'; ctx.fillRect(dx + 3, 54, 20, 3);
        // apron stripes
        ctx.fillStyle = 'rgba(230,70,58,0.75)';
        for (let k = 0; k < 4; k++) ctx.fillRect(dx + k * 7, 80, 3.5, 3);
      }
      // tower
      D.building(ctx, 86, 4, 20, 22, 18, { roof: '#9c2f25', wall: '#7a241c', rng, lit: 0, details: false });
      ctx.fillStyle = '#fff'; ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      SC.drawIcon(ctx, 'fire', 40, 22, 16, '#ffd34a');
      ctx.fillText('FIRE  DEPT', 46, 38);
    } else if (type === 'M') {
      ctx.fillStyle = '#c8cdd5'; ctx.fillRect(0, 78, S, 38);
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.2;
      for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(8 + i * 34, 84); ctx.lineTo(8 + i * 34, 112); ctx.stroke(); }
      D.building(ctx, 4, 4, 108, 72, 30, { roof: '#eef2f6', wall: '#c6d0dc', rng, lit: 0, details: false, winCol: '#5b8fc7' });
      ctx.fillStyle = '#e8424a'; ctx.fillRect(24, 48.5, 68, 4);
      // helipad
      ctx.fillStyle = '#4a5162'; D.circle(ctx, 34, 23, 15); ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.2; D.circle(ctx, 34, 23, 12.5); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('H', 34, 23.5);
      // red cross
      ctx.fillStyle = 'rgba(0,0,0,0.12)'; D.rr(ctx, 70, 9, 30, 30, 5); ctx.fill();
      ctx.fillStyle = '#ffffff'; D.rr(ctx, 69, 8, 30, 30, 5); ctx.fill();
      SC.drawIcon(ctx, 'medical', 84, 23, 22, '#e8424a');
      ctx.fillStyle = '#e8424a'; ctx.font = 'bold 5.5px sans-serif'; ctx.fillText('EMERGENCY', 58, 70);
    }
    return c;
  };

  /* ---------------- Markers ---------------- */
  D.marker = function (ctx, x, y, s, color, icon, timerFrac, progFrac, t, highlight) {
    // pulse
    const p = (t * 0.9) % 1;
    ctx.strokeStyle = U.rgba(color, 0.55 * (1 - p));
    ctx.lineWidth = 2.5 * s;
    D.circle(ctx, x, y, (10 + p * 26) * s); ctx.stroke();
    // ground dot
    ctx.fillStyle = U.rgba(color, 0.35);
    ctx.beginPath(); ctx.ellipse(x, y, 7 * s, 3.5 * s, 0, 0, PI * 2); ctx.fill();
    const by = y - 22 * s;
    // stem
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.moveTo(x - 6 * s, by + 8 * s); ctx.lineTo(x + 6 * s, by + 8 * s); ctx.lineTo(x, y - 2 * s); ctx.closePath(); ctx.fill();
    // timer ring
    if (timerFrac != null) {
      ctx.lineWidth = 3.6 * s;
      ctx.strokeStyle = 'rgba(10,14,30,0.55)';
      D.circle(ctx, x, by, 17 * s); ctx.stroke();
      const tc = timerFrac > 0.5 ? '#3ee08f' : timerFrac > 0.25 ? '#ffc94a' : '#ff4d6d';
      ctx.strokeStyle = tc;
      ctx.beginPath(); ctx.arc(x, by, 17 * s, -PI / 2, -PI / 2 + PI * 2 * Math.max(0, timerFrac)); ctx.stroke();
    }
    if (progFrac != null) {
      ctx.lineWidth = 3.6 * s;
      ctx.strokeStyle = 'rgba(10,14,30,0.55)';
      D.circle(ctx, x, by, 17 * s); ctx.stroke();
      ctx.strokeStyle = '#7fd4ff';
      ctx.beginPath(); ctx.arc(x, by, 17 * s, -PI / 2, -PI / 2 + PI * 2 * progFrac); ctx.stroke();
    }
    // head
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; D.circle(ctx, x + 1.2 * s, by + 2 * s, 13 * s); ctx.fill();
    ctx.fillStyle = '#ffffff'; D.circle(ctx, x, by, 13.2 * s); ctx.fill();
    ctx.fillStyle = color; D.circle(ctx, x, by, 11 * s); ctx.fill();
    if (highlight) { ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2 * s; D.circle(ctx, x, by, 22 * s); ctx.stroke(); }
    SC.drawIcon(ctx, icon, x, by, 14 * s, '#ffffff');
    return by;
  };
})();

;
/* js/city.js */
/* Siren City — city generation, pre-rendering and pathfinding */
(function () {
  const T = SC.TILE, GW = SC.GW, GH = SC.GH, U = SC.util, D = SC.Draw;
  const ROAD = 1, LOT = 0, WATER = 2;
  const City = (SC.City = {});

  City.cx = (i) => (i % GW) * T + T / 2;
  City.cy = (i) => ((i / GW) | 0) * T + T / 2;
  City.idx = (x, y) => y * GW + x;

  const MERGES = [
    { bx0: 5, bx1: 6, by0: 1, by1: 2, kind: 'park' },
    { bx0: 1, bx1: 2, by0: 5, by1: 5, kind: 'park' },
    { bx0: 5, bx1: 6, by0: 6, by1: 6, kind: 'factory' },
    { bx0: 9, bx1: 9, by0: 5, by1: 6, kind: 'plaza' },
    { bx0: 0, bx1: 0, by0: 2, by1: 3, kind: 'square' },
  ];

  City.districtAt = function (gx, gy) { return SC.DISTRICTS.find((d) => d.gx === gx && d.gy === gy); };
  City.districtRect = function (d) {
    return { x: d.gx * 20 * T, y: d.gy * 20 * T, w: 20 * T + (d.gx === 2 ? T : 0), h: 20 * T + (d.gy === 1 ? T : 0) };
  };
  City.districtOfPoint = function (x, y) {
    const gx = U.clamp(Math.floor(x / (20 * T)), 0, 2), gy = U.clamp(Math.floor(y / (20 * T)), 0, 1);
    return City.districtAt(gx, gy);
  };

  City.generate = function (seed) {
    const rng = U.rng(seed);
    const tiles = new Uint8Array(GW * GH);
    for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
      let t = x % 5 === 0 || y % 5 === 0 ? ROAD : LOT;
      if (x >= 56 && y <= 20) t = WATER;
      tiles[y * GW + x] = t;
    }
    const merged = new Map(); // "bx,by" -> merge
    for (const m of MERGES) {
      for (let y = m.by0 * 5 + 1; y <= m.by1 * 5 + 4; y++)
        for (let x = m.bx0 * 5 + 1; x <= m.bx1 * 5 + 4; x++) if (tiles[y * GW + x] === ROAD) tiles[y * GW + x] = LOT;
      for (let by = m.by0; by <= m.by1; by++) for (let bx = m.bx0; bx <= m.bx1; bx++) merged.set(bx + ',' + by, m);
    }
    const isRoad = (x, y) => x >= 0 && y >= 0 && x < GW && y < GH && tiles[y * GW + x] === ROAD;

    const blocks = [];
    const stations = [];
    const doneMerge = new Set();
    for (let by = 0; by < 8; by++) for (let bx = 0; bx < 12; bx++) {
      const m = merged.get(bx + ',' + by);
      let b;
      const dist = City.districtAt(Math.floor(bx / 4), Math.floor(by / 4));
      if (m) {
        if (doneMerge.has(m)) continue;
        doneMerge.add(m);
        b = { bx: m.bx0, by: m.by0, x0: m.bx0 * 5 + 1, y0: m.by0 * 5 + 1, tw: (m.bx1 - m.bx0) * 5 + 4, th: (m.by1 - m.by0) * 5 + 4, kind: m.kind };
      } else {
        b = { bx, by, x0: bx * 5 + 1, y0: by * 5 + 1, tw: 4, th: 4, kind: 'std' };
        if (bx === 11 && by <= 3) b.kind = 'water';
        const lx = bx - dist.gx * 4, ly = by - dist.gy * 4;
        for (const k of SC.SVC_KEYS) {
          const st = dist.st[k];
          if (st[0] === lx && st[1] === ly) b.kind = 'station', (b.stationType = k);
        }
        if (b.kind === 'std') {
          const pr = { downtown: 0.06, suburb: 0.14, oldtown: 0.05, uptown: 0.08, industrial: 0.0, harbor: 0.0 }[dist.style];
          if (rng() < pr) b.kind = 'minipark';
        }
      }
      b.id = blocks.length;
      b.district = dist.id;
      b.style = dist.style;
      b.px = b.x0 * T; b.py = b.y0 * T; b.pw = b.tw * T; b.ph = b.th * T;
      // road access spots for incidents
      b.spots = [];
      const addSpot = (x, y, side) => {
        if (!isRoad(x, y)) return;
        const tile = y * GW + x;
        let mx = City.cx(tile), my = City.cy(tile);
        if (side === 't') my = b.py + 16; else if (side === 'b') my = b.py + b.ph - 16;
        else if (side === 'l') mx = b.px + 16; else mx = b.px + b.pw - 16;
        b.spots.push({ tile, side, x: mx, y: my });
      };
      for (let x = b.x0 + 1; x < b.x0 + b.tw - 1; x += 2) { addSpot(x, b.y0 - 1, 't'); addSpot(x, b.y0 + b.th, 'b'); }
      for (let y = b.y0 + 1; y < b.y0 + b.th - 1; y += 2) { addSpot(b.x0 - 1, y, 'l'); addSpot(b.x0 + b.tw, y, 'r'); }
      blocks.push(b);
      if (b.kind === 'station') {
        const tile = (b.y0 + 4) * GW + (b.x0 + 2);
        stations.push({ id: stations.length, district: dist.id, type: b.stationType, block: b, tile, x: b.px + 6, y: b.py + 6 });
      }
    }

    // road neighbours
    const nbrs = new Array(GW * GH);
    for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
      if (!isRoad(x, y)) continue;
      const n = [];
      if (isRoad(x + 1, y)) n.push(y * GW + x + 1);
      if (isRoad(x - 1, y)) n.push(y * GW + x - 1);
      if (isRoad(x, y + 1)) n.push((y + 1) * GW + x);
      if (isRoad(x, y - 1)) n.push((y - 1) * GW + x);
      nbrs[y * GW + x] = n;
    }
    const roadTiles = [];
    for (let i = 0; i < GW * GH; i++) if (tiles[i] === ROAD) roadTiles.push(i);

    return { seed, tiles, blocks, stations, nbrs, roadTiles, isRoad, fields: new Map(), chimneys: [], lamps: [] };
  };

  City.streetName = function (tile) {
    const x = tile % GW, y = (tile / GW) | 0;
    if (y % 5 === 0 && x % 5 !== 0) return SC.STREETS[y / 5];
    return SC.AVENUES[Math.round(x / 5)] || SC.AVENUES[0];
  };
  City.address = function (spot) {
    const x = spot.tile % GW;
    const num = (Math.floor(x / 5) + 1) * 100 + (x % 5) * 20 + U.randInt(0, 9) * 2;
    return num + ' ' + City.streetName(spot.tile);
  };

  /* ---------------- pathfinding (BFS distance fields) ---------------- */
  const queue = new Int32Array(GW * GH);
  City.field = function (city, dest) {
    let f = city.fields.get(dest);
    if (f) return f;
    f = new Int16Array(GW * GH).fill(-1);
    let h = 0, t = 0;
    f[dest] = 0; queue[t++] = dest;
    while (h < t) {
      const c = queue[h++];
      const n = city.nbrs[c];
      for (let k = 0; k < n.length; k++) {
        const ni = n[k];
        if (f[ni] < 0) { f[ni] = f[c] + 1; queue[t++] = ni; }
      }
    }
    city.fields.set(dest, f);
    return f;
  };
  City.path = function (city, field, start) {
    const out = [];
    let cur = start;
    if (field[cur] < 0) return out;
    let pdx = 0, pdy = 0;
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    let guard = 0;
    while (field[cur] > 0 && guard++ < 500) {
      const x = cur % GW, y = (cur / GW) | 0;
      let best = -1;
      if (pdx || pdy) {
        const nx = x + pdx, ny = y + pdy;
        if (nx >= 0 && ny >= 0 && nx < GW && ny < GH && field[ny * GW + nx] === field[cur] - 1) best = ny * GW + nx;
      }
      if (best < 0) for (const [dx, dy] of dirs) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= GW || ny >= GH) continue;
        const ni = ny * GW + nx;
        if (field[ni] === field[cur] - 1) { best = ni; pdx = dx; pdy = dy; break; }
      }
      if (best < 0) break;
      out.push(best);
      cur = best;
    }
    return out;
  };

  /* ---------------- pre-rendering ---------------- */
  const PAL = {
    downtown: { ground: '#d6d1c7', roofs: ['#e07a5f', '#f2cc8f', '#81b29a', '#5b6b94', '#a8c5da', '#f4a261', '#c9ada7', '#7aa5a0'] },
    oldtown: { ground: '#d8c7ad', roofs: ['#b5543c', '#c2683f', '#9e3f2e', '#a8573b', '#8a4a35', '#c97b50'], walls: ['#e3d3b8', '#dcc19e', '#e8dccb', '#d4b090'] },
    harbor: { ground: '#c4c8cd', roofs: ['#6c8ead', '#8d99ae', '#a3b6c4', '#5f7d95', '#94a7b0'], cont: ['#e63946', '#2a9d8f', '#e9c46a', '#457b9d', '#f4a261', '#8ab17d'] },
    suburb: { ground: '#9fcc84', roofs: ['#c0504d', '#6b4f3f', '#4f6d7a', '#8c5e58', '#5c6f91', '#a0643c'], walls: ['#f3ece0', '#efe2c9', '#e6edf2', '#f1e3e0', '#e3ecd9'] },
    industrial: { ground: '#bdb6a8', roofs: ['#9e9e9e', '#7d8597', '#a3a3a3', '#8f8a80'] },
    uptown: { ground: '#d3d8de', roofs: ['#9fc8e3', '#b6e0e6', '#cae9ff', '#8fb2d4', '#bee9e8', '#a9b8d8'], glass: ['#3d7ab8', '#2f8fa8', '#4b6fa8', '#2a6f97', '#3a5f8f'] },
  };
  City.PAL = PAL;
  const TREE_COLS = ['#4caf50', '#3f9b4f', '#5cb85c', '#43a047', '#66bb6a'];

  City.render = function (city, scale) {
    const W = SC.WORLD_W, H = SC.WORLD_H;
    const base = document.createElement('canvas');
    base.width = Math.ceil(W * scale); base.height = Math.ceil(H * scale);
    const ctx = base.getContext('2d');
    ctx.scale(scale, scale);
    const ls = scale * 0.5;
    const lights = document.createElement('canvas');
    lights.width = Math.ceil(W * ls); lights.height = Math.ceil(H * ls);
    const L = lights.getContext('2d');
    L.scale(ls, ls);
    const rng = U.rng(city.seed * 7 + 3);
    city.chimneys = []; city.lamps = [];

    // ground per district
    for (const d of SC.DISTRICTS) {
      const r = City.districtRect(d);
      ctx.fillStyle = PAL[d.style].ground;
      ctx.fillRect(r.x, r.y, r.w, r.h);
    }
    drawWater(ctx, L, rng);
    drawRoads(ctx, city);
    for (const b of city.blocks) drawBlock(ctx, L, b, rng, city);
    drawQuay(ctx, rng);
    // street lamps glow
    for (const l of city.lamps) {
      const g = L.createRadialGradient(l.x, l.y, 0, l.x, l.y, 18);
      g.addColorStop(0, 'rgba(255,205,120,0.32)'); g.addColorStop(1, 'rgba(255,205,120,0)');
      L.fillStyle = g; L.fillRect(l.x - 18, l.y - 18, 36, 36);
    }
    // soften the window lights into a glow
    try {
      L.save(); L.setTransform(1, 0, 0, 1, 0, 0);
      L.globalCompositeOperation = 'lighter'; L.filter = 'blur(3px)'; L.globalAlpha = 0.6;
      L.drawImage(lights, 0, 0);
      L.restore();
    } catch (e) {}
    return { base, lights };
  };

  function drawWater(ctx, L, rng) {
    const x = 56 * T - T / 2, y = 0, w = SC.WORLD_W - x, h = 21 * T - T / 2;
    const g = ctx.createLinearGradient(x, 0, x + w, h);
    g.addColorStop(0, '#4aa3d4'); g.addColorStop(1, '#2c79b5');
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1.2;
    for (let i = 0; i < 70; i++) {
      const wx = x + 10 + rng() * (w - 20), wy = 6 + rng() * (h - 12);
      ctx.beginPath(); ctx.moveTo(wx, wy); ctx.quadraticCurveTo(wx + 4, wy - 3, wx + 8, wy); ctx.quadraticCurveTo(wx + 12, wy + 3, wx + 16, wy); ctx.stroke();
    }
    // boats
    for (let i = 0; i < 4; i++) {
      const bx = x + 50 + rng() * (w - 80), by = 40 + i * 150 + rng() * 60;
      ctx.save(); ctx.translate(bx, by); ctx.rotate(rng() * 0.6 - 0.3);
      ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(-26, -1, 10, 2);
      ctx.fillStyle = 'rgba(0,0,0,0.2)'; D.rr(ctx, -13, -4, 28, 10, 5); ctx.fill();
      ctx.fillStyle = i % 2 ? '#f4f4f4' : '#e8c35a'; D.rr(ctx, -14, -5, 28, 10, 5); ctx.fill();
      ctx.fillStyle = '#5b7ea8'; D.rr(ctx, -6, -3, 10, 6, 2); ctx.fill();
      ctx.restore();
      L.fillStyle = 'rgba(255,220,150,0.7)'; L.fillRect(bx - 2, by - 1, 4, 2);
    }
  }
  function drawQuay(ctx, rng) {
    const x = 56 * T - T / 2, h = 21 * T - T / 2;
    ctx.fillStyle = '#8f97a3'; ctx.fillRect(x - 3, 0, 4, h + 2); ctx.fillRect(x - 3, h - 2, SC.WORLD_W - x + 3, 4);
    // piers + cranes
    for (const py of [4 * T, 9.5 * T, 14.5 * T]) {
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x + 2, py + 3, 3.4 * T, 16);
      ctx.fillStyle = '#9b6b43'; ctx.fillRect(x, py, 3.4 * T, 16);
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      for (let xx = x + 4; xx < x + 3.4 * T; xx += 5) ctx.fillRect(xx, py, 1, 16);
      ctx.fillStyle = '#3d3d3d';
      for (let xx = x + 10; xx < x + 3.4 * T; xx += 22) { D.circle(ctx, xx, py + 2, 1.6); ctx.fill(); }
    }
    for (const cy of [7 * T, 12 * T, 17.5 * T]) {
      ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(x + 6, cy - 14, 52, 6); ctx.fillRect(x + 6, cy + 10, 52, 6);
      ctx.fillStyle = '#f2a227'; ctx.fillRect(x - 2, cy - 18, 56, 5); ctx.fillRect(x - 2, cy + 6, 56, 5);
      ctx.fillStyle = '#d9861a';
      for (let xx = x; xx < x + 52; xx += 8) ctx.fillRect(xx, cy - 13, 2, 19);
      ctx.fillStyle = '#ffd36a'; ctx.fillRect(x + 30, cy - 10, 12, 14);
    }
  }

  function drawRoads(ctx, city) {
    const { isRoad } = city;
    for (const i of city.roadTiles) {
      const x = i % GW, y = (i / GW) | 0;
      ctx.fillStyle = '#4a5060';
      ctx.fillRect(x * T, y * T, T, T);
    }
    const isInter = (x, y) => {
      if (!isRoad(x, y)) return false;
      const h = isRoad(x - 1, y) || isRoad(x + 1, y), v = isRoad(x, y - 1) || isRoad(x, y + 1);
      return h && v;
    };
    for (const i of city.roadTiles) {
      const x = i % GW, y = (i / GW) | 0, px = x * T, py = y * T;
      const w = isRoad(x - 1, y), e = isRoad(x + 1, y), n = isRoad(x, y - 1), s = isRoad(x, y + 1);
      const horiz = (w || e) && !n && !s, vert = (n || s) && !w && !e;
      const major = horiz ? y % 20 === 0 : x % 20 === 0;
      if (horiz) {
        if (major && y > 0 && y < GH - 1) { ctx.fillStyle = '#e9bf45'; ctx.fillRect(px, py + T / 2 - 2.4, T, 1.5); ctx.fillRect(px, py + T / 2 + 0.9, T, 1.5); }
        else { ctx.fillStyle = 'rgba(236,232,214,0.85)'; ctx.fillRect(px + 4, py + T / 2 - 0.8, 9, 1.6); ctx.fillRect(px + 20, py + T / 2 - 0.8, 9, 1.6); }
        ctx.fillStyle = 'rgba(245,245,245,0.85)';
        if (isInter(x + 1, y)) for (let k = 0; k < 6; k++) ctx.fillRect(px + T - 8, py + 2 + k * 5, 6, 3);
        if (isInter(x - 1, y)) for (let k = 0; k < 6; k++) ctx.fillRect(px + 2, py + 2 + k * 5, 6, 3);
      } else if (vert) {
        if (major && x > 0 && x < GW - 1) { ctx.fillStyle = '#e9bf45'; ctx.fillRect(px + T / 2 - 2.4, py, 1.5, T); ctx.fillRect(px + T / 2 + 0.9, py, 1.5, T); }
        else { ctx.fillStyle = 'rgba(236,232,214,0.85)'; ctx.fillRect(px + T / 2 - 0.8, py + 4, 1.6, 9); ctx.fillRect(px + T / 2 - 0.8, py + 20, 1.6, 9); }
        ctx.fillStyle = 'rgba(245,245,245,0.85)';
        if (isInter(x, y + 1)) for (let k = 0; k < 6; k++) ctx.fillRect(px + 2 + k * 5, py + T - 8, 3, 6);
        if (isInter(x, y - 1)) for (let k = 0; k < 6; k++) ctx.fillRect(px + 2 + k * 5, py + 2, 3, 6);
      } else {
        // intersection: subtle manhole
        ctx.fillStyle = 'rgba(0,0,0,0.12)'; D.circle(ctx, px + T * 0.7, py + T * 0.3, 2.4); ctx.fill();
      }
    }
  }

  function sidewalk(ctx, L, b, rng, city, trees) {
    const x = b.px, y = b.py, w = b.pw, h = b.ph;
    ctx.fillStyle = '#9aa1ad'; D.rr(ctx, x - 0.5, y - 0.5, w + 1, h + 1, 5); ctx.fill();
    ctx.fillStyle = '#d5d8de'; D.rr(ctx, x + 1, y + 1, w - 2, h - 2, 4); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.05)';
    for (let xx = x + 8; xx < x + w; xx += 8) { ctx.fillRect(xx, y + 1, 0.6, 5); ctx.fillRect(xx, y + h - 6, 0.6, 5); }
    for (let yy = y + 8; yy < y + h; yy += 8) { ctx.fillRect(x + 1, yy, 5, 0.6); ctx.fillRect(x + w - 6, yy, 5, 0.6); }
    // lamps at corners
    for (const [lx, ly] of [[x + 3, y + 3], [x + w - 3, y + h - 3]]) {
      ctx.fillStyle = '#555c69'; D.circle(ctx, lx, ly, 1.6); ctx.fill();
      city.lamps.push({ x: lx, y: ly });
    }
    if (trees) {
      for (let xx = x + 22; xx < x + w - 14; xx += 26 + rng() * 10) {
        if (rng() < 0.6) D.tree(ctx, xx, y + 3.5, 3.6, U.pick.call(null, TREE_COLS));
        if (rng() < 0.6) D.tree(ctx, xx, y + h - 3.5, 3.6, TREE_COLS[(rng() * TREE_COLS.length) | 0]);
      }
    }
  }

  function drawBlock(ctx, L, b, rng, city) {
    if (b.kind === 'water') return;
    const pal = PAL[b.style];
    const trees = b.style === 'downtown' || b.style === 'suburb' || b.style === 'uptown';
    sidewalk(ctx, L, b, rng, city, trees && b.kind !== 'park');
    const ix = b.px + 6, iy = b.py + 6, iw = b.pw - 12, ih = b.ph - 12;
    if (b.kind === 'station') {
      ctx.fillStyle = '#c3c7ce'; D.rr(ctx, ix, iy, iw, ih, 5); ctx.fill();
      return;
    }
    if (b.kind === 'park' || b.kind === 'minipark') return park(ctx, L, ix, iy, iw, ih, rng, b.kind === 'park', city);
    if (b.kind === 'plaza' || b.kind === 'square') return plaza(ctx, L, ix, iy, iw, ih, rng, b.kind === 'square');
    if (b.kind === 'factory') return factoryLot(ctx, L, ix, iy, iw, ih, rng, city);
    ctx.fillStyle = U.shade(pal.ground, -0.04); D.rr(ctx, ix, iy, iw, ih, 4); ctx.fill();
    const fn = STYLE[b.style];
    fn(ctx, L, ix, iy, iw, ih, rng, pal, city, b);
  }

  function park(ctx, L, x, y, w, h, rng, big, city) {
    if (!big) {
      const v = rng();
      if (v < 0.3) return sportsCourt(ctx, L, x, y, w, h, rng, city);
      if (v < 0.55) return playground(ctx, L, x, y, w, h, rng, city);
      if (v < 0.75) return communityGarden(ctx, L, x, y, w, h, rng);
    }
    const g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, '#93d07c'); g.addColorStop(1, '#7cbf68');
    ctx.fillStyle = g; D.rr(ctx, x, y, w, h, 8); ctx.fill();
    ctx.strokeStyle = '#ece2c8'; ctx.lineWidth = big ? 6 : 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.ellipse(x + w / 2, y + h / 2, w * 0.34, h * 0.32, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 4, y + h / 2); ctx.lineTo(x + w - 4, y + h / 2); ctx.moveTo(x + w / 2, y + 4); ctx.lineTo(x + w / 2, y + h - 4); ctx.stroke();
    if (big) {
      // pond
      ctx.fillStyle = '#5fb0d8'; ctx.beginPath(); ctx.ellipse(x + w * 0.28, y + h * 0.3, w * 0.13, h * 0.1, 0.3, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 1.5; ctx.stroke();
      // fountain
      ctx.fillStyle = '#d9d4c5'; D.circle(ctx, x + w / 2, y + h / 2, 16); ctx.fill();
      ctx.fillStyle = '#6cc3ea'; D.circle(ctx, x + w / 2, y + h / 2, 12); ctx.fill();
      ctx.fillStyle = '#e4f6ff'; D.circle(ctx, x + w / 2, y + h / 2, 4); ctx.fill();
      L.fillStyle = 'rgba(120,200,255,0.5)'; D.circle(L, x + w / 2, y + h / 2, 12); L.fill();
      // playground
      ctx.fillStyle = '#e8c690'; D.rr(ctx, x + w * 0.62, y + h * 0.62, w * 0.2, h * 0.16, 4); ctx.fill();
      ctx.fillStyle = '#e45d5d'; ctx.fillRect(x + w * 0.65, y + h * 0.66, 8, 3);
      ctx.fillStyle = '#4f8dff'; ctx.fillRect(x + w * 0.72, y + h * 0.7, 3, 8);
    }
    const n = big ? 46 : 10;
    for (let i = 0; i < n; i++) {
      const tx = x + 8 + rng() * (w - 16), ty = y + 8 + rng() * (h - 16);
      const dx = (tx - (x + w / 2)) / (w * 0.34), dy = (ty - (y + h / 2)) / (h * 0.32);
      const dd = Math.sqrt(dx * dx + dy * dy);
      if (Math.abs(dd - 1) < 0.18 || Math.abs(tx - (x + w / 2)) < 7 || Math.abs(ty - (y + h / 2)) < 7) continue;
      if (big && dd < 0.45) continue;
      D.tree(ctx, tx, ty, 4.5 + rng() * 4, TREE_COLS[(rng() * TREE_COLS.length) | 0]);
    }
    // lamps along path
    for (let k = 0; k < (big ? 8 : 4); k++) {
      const a = (k / (big ? 8 : 4)) * Math.PI * 2;
      const lx = x + w / 2 + Math.cos(a) * w * 0.34, ly = y + h / 2 + Math.sin(a) * h * 0.32;
      city.lamps.push({ x: lx, y: ly });
    }
  }

  function grass(ctx, x, y, w, h) {
    const g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, '#93d07c'); g.addColorStop(1, '#7cbf68');
    ctx.fillStyle = g; D.rr(ctx, x, y, w, h, 8); ctx.fill();
  }
  function sportsCourt(ctx, L, x, y, w, h, rng, city) {
    grass(ctx, x, y, w, h);
    const tennis = rng() < 0.5;
    const cx = x + 12, cy = y + 16, cw = w - 24, ch = h - 32;
    ctx.fillStyle = 'rgba(0,0,0,0.15)'; D.rr(ctx, cx + 2, cy + 2, cw, ch, 3); ctx.fill();
    ctx.fillStyle = tennis ? '#3f8f6b' : '#c9744a'; D.rr(ctx, cx, cy, cw, ch, 3); ctx.fill();
    ctx.fillStyle = tennis ? '#4b78b8' : '#d98a5c'; ctx.fillRect(cx + 6, cy + 6, cw - 12, ch - 12);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.2;
    ctx.strokeRect(cx + 6, cy + 6, cw - 12, ch - 12);
    ctx.beginPath(); ctx.moveTo(cx + 6, cy + ch / 2); ctx.lineTo(cx + cw - 6, cy + ch / 2); ctx.stroke();
    if (tennis) {
      ctx.beginPath(); ctx.moveTo(cx + cw / 2, cy + 6 + ch * 0.18); ctx.lineTo(cx + cw / 2, cy + ch - 6 - ch * 0.18); ctx.stroke();
      ctx.fillStyle = '#e8e8e8'; ctx.fillRect(cx + 3, cy + ch / 2 - 0.8, cw - 6, 1.6); // net
    } else {
      D.circle(ctx, cx + cw / 2, cy + ch / 2, 8); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + cw / 2, cy + 6, 10, 0, Math.PI); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + cw / 2, cy + ch - 6, 10, Math.PI, Math.PI * 2); ctx.stroke();
    }
    for (const [tx, ty] of [[x + 6, y + 6], [x + w - 6, y + 6], [x + 6, y + h - 6], [x + w - 6, y + h - 6]]) D.tree(ctx, tx, ty, 5, TREE_COLS[(rng() * TREE_COLS.length) | 0]);
    for (const [lx, ly] of [[cx, cy], [cx + cw, cy + ch]]) { city.lamps.push({ x: lx, y: ly }); L.fillStyle = 'rgba(255,240,200,0.5)'; D.circle(L, lx, ly, 10); L.fill(); }
  }
  function playground(ctx, L, x, y, w, h, rng, city) {
    grass(ctx, x, y, w, h);
    ctx.fillStyle = '#ecd7a6'; D.rr(ctx, x + 14, y + 14, w - 28, h - 28, 14); ctx.fill();
    ctx.strokeStyle = '#d6bd85'; ctx.lineWidth = 1.5; ctx.stroke();
    const cx = x + w / 2, cy = y + h / 2;
    // climbing frame + slide
    ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(cx - 9, cy - 7, 16, 16);
    ctx.fillStyle = '#e85d4a'; ctx.fillRect(cx - 11, cy - 9, 16, 16);
    ctx.fillStyle = '#f2c14e'; ctx.fillRect(cx - 8, cy - 6, 10, 10);
    ctx.fillStyle = '#3d7fd9'; ctx.fillRect(cx + 5, cy - 4, 14, 6);
    ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.fillRect(cx + 5, cy - 4, 14, 1.4);
    // swings
    ctx.fillStyle = '#7a808c'; ctx.fillRect(x + 22, y + h - 34, 26, 2);
    ctx.fillStyle = '#2a9d8f'; ctx.fillRect(x + 26, y + h - 30, 4, 2.4); ctx.fillRect(x + 38, y + h - 30, 4, 2.4);
    // sandbox + benches
    ctx.fillStyle = '#c9a76a'; ctx.fillRect(x + w - 44, y + 24, 18, 14);
    ctx.fillStyle = '#8a5a3b'; ctx.fillRect(x + 20, y + 22, 12, 3); ctx.fillRect(x + w - 34, y + h - 26, 12, 3);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      D.tree(ctx, cx + Math.cos(a) * (w / 2 - 7), cy + Math.sin(a) * (h / 2 - 7), 5 + rng() * 2, TREE_COLS[(rng() * TREE_COLS.length) | 0]);
    }
    city.lamps.push({ x: cx, y: cy });
  }
  function communityGarden(ctx, L, x, y, w, h, rng) {
    ctx.fillStyle = '#a58b67'; D.rr(ctx, x, y, w, h, 6); ctx.fill();
    const crops = ['#5aa64a', '#7fbf4d', '#3e8c3a', '#c9d65b', '#e07a5f'];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
      const px = x + 8 + c * ((w - 16) / 3), py = y + 8 + r * ((h - 16) / 4);
      const pw = (w - 16) / 3 - 5, ph = (h - 16) / 4 - 5;
      ctx.fillStyle = '#6e5238'; ctx.fillRect(px, py, pw, ph);
      ctx.fillStyle = crops[(rng() * crops.length) | 0];
      for (let yy = py + 2; yy < py + ph - 1; yy += 3.4) ctx.fillRect(px + 1.5, yy, pw - 3, 1.8);
    }
    ctx.fillStyle = '#f4f1ea'; ctx.fillRect(x + w - 20, y + h - 18, 12, 10);
    ctx.fillStyle = '#c0504d'; ctx.fillRect(x + w - 21, y + h - 20, 14, 4);
  }

  function plaza(ctx, L, x, y, w, h, rng, square) {
    ctx.fillStyle = square ? '#cdb898' : '#dcd7cf'; D.rr(ctx, x, y, w, h, 6); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.05)';
    for (let xx = x; xx < x + w; xx += 8) for (let yy = y + ((xx / 8) % 2) * 4; yy < y + h; yy += 8) ctx.fillRect(xx, yy, 4, 4);
    const cx = x + w / 2, cy = y + h / 2;
    ctx.fillStyle = '#b8b2a6'; D.circle(ctx, cx, cy, 18); ctx.fill();
    ctx.fillStyle = '#6cc3ea'; D.circle(ctx, cx, cy, 14); ctx.fill();
    ctx.fillStyle = '#e4f6ff'; D.circle(ctx, cx, cy, 4); ctx.fill();
    L.fillStyle = 'rgba(120,200,255,0.5)'; D.circle(L, cx, cy, 14); L.fill();
    if (square) {
      const cols = ['#e63946', '#2a9d8f', '#e9c46a', '#f4a261', '#457b9d'];
      for (let i = 0; i < 8; i++) {
        const sx = x + 14 + (i % 2) * (w - 28), sy = y + 16 + Math.floor(i / 2) * ((h - 32) / 3);
        ctx.fillStyle = 'rgba(0,0,0,0.2)'; D.circle(ctx, sx + 2, sy + 2, 7); ctx.fill();
        ctx.fillStyle = cols[i % cols.length]; D.circle(ctx, sx, sy, 7); ctx.fill();
        ctx.fillStyle = '#fff'; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(sx, sy); ctx.arc(sx, sy, 7, k * 1.57, k * 1.57 + 0.6); ctx.fill(); }
        L.fillStyle = 'rgba(255,200,120,0.7)'; D.circle(L, sx, sy, 5); L.fill();
      }
    } else {
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const tx = cx + Math.cos(a) * w * 0.36, ty = cy + Math.sin(a) * h * 0.4;
        ctx.fillStyle = '#9b8f7d'; D.circle(ctx, tx, ty, 7); ctx.fill();
        D.tree(ctx, tx, ty, 6, TREE_COLS[i % TREE_COLS.length]);
      }
    }
  }

  function factoryLot(ctx, L, x, y, w, h, rng, city) {
    ctx.fillStyle = '#b3ac9e'; D.rr(ctx, x, y, w, h, 4); ctx.fill();
    D.factory(ctx, x + 6, y + 6, w * 0.62, h - 14, rng, L, city.chimneys);
    for (let i = 0; i < 3; i++) D.tank(ctx, x + w * 0.76 + (i % 2) * 22, y + 20 + i * 26, 10);
    ctx.fillStyle = '#8b8f99';
    ctx.fillRect(x + w * 0.66, y + 24, w * 0.08, 2); ctx.fillRect(x + w * 0.66, y + 70, w * 0.08, 2);
  }

  const STYLE = {
    downtown(ctx, L, x, y, w, h, rng, pal, city, b) {
      const roof = () => pal.roofs[(rng() * pal.roofs.length) | 0];
      const rk = () => U.pick.call(null, ['office', 'office', 'office', 'office', 'office', 'solar', 'solar', 'garden']);
      const r = rng();
      if (r < 0.3) {
        D.building(ctx, x + 5, y + 4, w - 10, h - 16, 22 + rng() * 20, { roof: roof(), rng, L, roofKind: rk(), shop: rng() < 0.7, sign: rng() < 0.4 ? '#ffe9a8' : null });
        for (let xx = x + 12; xx < x + w - 8; xx += 24) D.bush(ctx, xx, y + h - 5, 3.2, '#4caf50');
      } else if (r < 0.65) {
        const sw = w * (0.42 + rng() * 0.16);
        D.building(ctx, x + 3, y + 3, sw - 6, h - 10, 18 + rng() * 22, { roof: roof(), rng, L, roofKind: rk(), shop: rng() < 0.6 });
        D.building(ctx, x + sw + 3, y + 3 + rng() * 10, w - sw - 6, h - 22, 18 + rng() * 22, { roof: roof(), rng, L, roofKind: rk(), shop: rng() < 0.6 });
      } else {
        const hw = w / 2, hh = h / 2;
        for (let q = 0; q < 4; q++) {
          const qx = x + (q % 2) * hw, qy = y + Math.floor(q / 2) * hh;
          const t = rng();
          if (t < 0.18) {
            ctx.fillStyle = '#5a606e'; D.rr(ctx, qx + 3, qy + 3, hw - 6, hh - 6, 3); ctx.fill();
            ctx.fillStyle = 'rgba(255,255,255,0.6)';
            for (let xx = qx + 6; xx < qx + hw - 6; xx += 9) ctx.fillRect(xx, qy + 5, 0.8, 12);
            for (let k = 0; k < 4; k++) if (rng() < 0.7) D.parkedCar(ctx, qx + 10 + k * 9, qy + 13, false, ['#e74c3c', '#3498db', '#f1c40f', '#ecf0f1', '#2c3e50', '#16a085'][(rng() * 6) | 0]);
          } else if (t < 0.28) {
            ctx.fillStyle = '#8fcf7a'; D.rr(ctx, qx + 3, qy + 3, hw - 6, hh - 6, 4); ctx.fill();
            D.tree(ctx, qx + hw / 2, qy + hh / 2, 9, '#4caf50');
          } else D.building(ctx, qx + 3, qy + 3, hw - 6, hh - 6, 14 + rng() * 16, { roof: roof(), rng, L, roofKind: rk(), shop: q >= 2 && rng() < 0.6 });
        }
      }
    },
    oldtown(ctx, L, x, y, w, h, rng, pal) {
      const cols = 3, rows = 2;
      const cw = w / cols, chh = h / rows;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const bx = x + c * cw, by = y + r * chh;
        const roof = pal.roofs[(rng() * pal.roofs.length) | 0], wall = pal.walls[(rng() * pal.walls.length) | 0];
        if (rng() < 0.55) D.house(ctx, bx + 2, by + 3, cw - 4, chh - 6, roof, wall, rng, L);
        else D.building(ctx, bx + 1.5, by + 2, cw - 3, chh - 5, 12 + rng() * 9, { roof, wall: U.shade(wall, -0.15), rng, L, lit: 0.55, winCol: '#3b3550', shop: r === 1 && rng() < 0.6 });
      }
    },
    harbor(ctx, L, x, y, w, h, rng, pal) {
      const roof = pal.roofs[(rng() * pal.roofs.length) | 0];
      const cc = () => pal.cont[(rng() * pal.cont.length) | 0];
      if (rng() < 0.55) {
        D.warehouse(ctx, x + 4, y + 4, w - 8, h * 0.56, roof, rng, L);
        for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) if (rng() < 0.85) D.container(ctx, x + 6 + c * 26, y + h * 0.66 + r * 13, 22, 9, cc());
      } else {
        for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) if (rng() < 0.85) D.container(ctx, x + 6 + c * 34, y + 6 + r * 13, 30, 10, cc());
        D.building(ctx, x + w - 36, y + 8, 30, 34, 14, { roof: roof, rng, L, lit: 0.6 });
        D.container(ctx, x + w - 34, y + 60, 9, 26, cc()); D.container(ctx, x + w - 20, y + 60, 9, 26, cc());
      }
    },
    suburb(ctx, L, x, y, w, h, rng, pal) {
      ctx.fillStyle = '#93c97a'; D.rr(ctx, x, y, w, h, 4); ctx.fill();
      const hw = w / 2, hh = h / 2;
      for (let q = 0; q < 4; q++) {
        const qx = x + (q % 2) * hw, qy = y + Math.floor(q / 2) * hh;
        ctx.fillStyle = q % 3 === 0 ? '#9ad081' : '#8cc574';
        ctx.fillRect(qx + 1, qy + 1, hw - 2, hh - 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 0.8; ctx.strokeRect(qx + 1.5, qy + 1.5, hw - 3, hh - 3);
        const roof = pal.roofs[(rng() * pal.roofs.length) | 0], wall = pal.walls[(rng() * pal.walls.length) | 0];
        const top = q < 2;
        const hx = qx + 8 + rng() * 6, hy = qy + (top ? 6 : 14);
        // driveway
        ctx.fillStyle = '#c9c9c9';
        if (top) ctx.fillRect(hx + 24, qy, 7, hy - qy + 6); else ctx.fillRect(hx + 24, hy + 18, 7, qy + hh - hy - 18);
        D.house(ctx, hx, hy, 30, 22, roof, wall, rng, L);
        if (rng() < 0.3) {
          const px = qx + hw - 18, py = top ? qy + hh - 14 : qy + 3;
          ctx.fillStyle = '#ffffff'; D.rr(ctx, px - 1, py - 1, 14, 10, 3); ctx.fill();
          ctx.fillStyle = '#5cc6e8'; D.rr(ctx, px, py, 12, 8, 2.5); ctx.fill();
          L.fillStyle = 'rgba(90,200,240,0.5)'; L.fillRect(px, py, 12, 8);
        } else D.tree(ctx, qx + hw - 9, top ? qy + hh - 9 : qy + 9, 5.5 + rng() * 2, TREE_COLS[(rng() * TREE_COLS.length) | 0]);
      }
    },
    industrial(ctx, L, x, y, w, h, rng, pal) {
      ctx.fillStyle = '#b3ac9e'; D.rr(ctx, x, y, w, h, 4); ctx.fill();
      const t = rng();
      if (t < 0.4) {
        D.warehouse(ctx, x + 4, y + 4, w - 8, h * 0.58, pal.roofs[(rng() * pal.roofs.length) | 0], rng, L);
        for (let i = 0; i < 3; i++) {
          D.container(ctx, x + 8 + i * 32, y + h * 0.72, 24, 9, ['#d9d9d9', '#e9c46a', '#5a8fbf'][i]);
        }
      } else if (t < 0.7) {
        for (let i = 0; i < 4; i++) D.tank(ctx, x + 26 + (i % 2) * 52, y + 26 + Math.floor(i / 2) * 52, 17);
        ctx.fillStyle = '#7a7f8a'; ctx.fillRect(x + 26, y + 51, 52, 2.5); ctx.fillRect(x + 51, y + 26, 2.5, 52);
      } else {
        D.factory(ctx, x + 4, y + 4, w - 8, h * 0.66, rng, L, null);
        ctx.fillStyle = '#9a9384'; ctx.fillRect(x + 6, y + h * 0.78, w - 12, 12);
      }
    },
    uptown(ctx, L, x, y, w, h, rng, pal) {
      ctx.fillStyle = '#d9d4cc'; D.rr(ctx, x, y, w, h, 4); ctx.fill();
      const roof = pal.roofs[(rng() * pal.roofs.length) | 0], glass = pal.glass[(rng() * pal.glass.length) | 0];
      const kind = rng() < 0.3 ? 'helipad' : rng() < 0.5 ? 'garden' : 'office';
      if (rng() < 0.65) {
        D.building(ctx, x + 10, y + 5, w - 20, h - 20, 60, { roof, glass, rng, L, roofKind: kind, lit: 0.45 });
        for (const tx of [x + 6, x + w - 6]) D.tree(ctx, tx, y + h - 7, 4.5, '#43a047');
      } else {
        D.building(ctx, x + 5, y + 5, w * 0.45, h - 14, 56, { roof, glass, rng, L, roofKind: 'office', lit: 0.45 });
        D.building(ctx, x + w * 0.55, y + 16, w * 0.4, h - 26, 48, { roof: pal.roofs[(rng() * pal.roofs.length) | 0], glass: pal.glass[(rng() * pal.glass.length) | 0], rng, L, roofKind: rng() < 0.5 ? 'helipad' : 'office', lit: 0.45 });
      }
    },
  };
})();

;
/* js/game.js */
/* Siren City — core game logic */
(function () {
  const U = SC.util, T = SC.TILE, City = SC.City;
  const K = SC.SVC_KEYS;
  let uid = 0;

  const G = (SC.Game = {
    mode: 'boot', // boot | menu | hq | shift | report
    paused: false,
    profile: null,
    city: null,
    art: null,
    shift: null,
    time: 0,
    units: [],
    traffic: [],
    particles: [],
    floats: [],
    activeCall: null,
    selected: null,
    stationSprites: null,
    ev: {},
  });
  G.on = (e, f) => { (G.ev[e] = G.ev[e] || []).push(f); };
  G.emit = (e, d) => { (G.ev[e] || []).forEach((f) => { try { f(d); } catch (err) { console.error(err); } }); };

  /* ---------------- profile helpers ---------------- */
  const P = () => G.profile;
  G.isUnlocked = (dId) => P().districts.includes(dId);
  G.isBuilt = (st) => !!(P().stations[st.district] && P().stations[st.district][st.type]);
  G.builtStations = (type) => G.city.stations.filter((s) => s.type === type && G.isBuilt(s) && G.isUnlocked(s.district));
  G.speed = () => (2.7 * T) * (1 + 0.12 * P().upgrades.engine); // px / s
  G.workMult = () => 1 - 0.12 * P().upgrades.equip;
  G.patienceMult = () => 1 + 0.2 * P().upgrades.hold;
  G.payMult = () => 1 + 0.1 * P().upgrades.media + ((P().rank || 0) >= 5 ? 0.1 : 0);
  G.repMult = () => 1 - 0.1 * P().upgrades.trust;
  G.opAccuracy = () => Math.min(0.97, 0.62 + 0.08 * P().upgrades.training);
  G.highlightKeywords = () => P().upgrades.training >= 1 || P().day <= 2;

  G.unitCost = (type) => { const f = SC.FLEET[type]; return Math.round((f.base * Math.pow(f.mult, P().fleet[type] - 1)) / 10) * 10; };
  G.upgradeCost = (u) => Math.round((u.base * Math.pow(u.mult, P().upgrades[u.id])) / 10) * 10;
  G.stationCost = (st) => Math.round((SC.STATION_COST[st.type] * SC.DISTRICTS[st.district].pay) / 10) * 10;
  G.canUnlock = (d) => {
    if (G.isUnlocked(d.id)) return false;
    return SC.DISTRICTS.some((o) => G.isUnlocked(o.id) && Math.abs(o.gx - d.gx) + Math.abs(o.gy - d.gy) === 1);
  };

  G.save = () => SC.Save.write(G.profile);

  G.addMoney = function (n, x, y, label) {
    P().money = Math.max(0, P().money + n);
    if (G.shift && n > 0) G.shift.earned += n;
    if (n > 0) P().stats.earned += n;
    if (x != null) G.float(x, y, (label ? label + ' ' : '') + (n >= 0 ? '+$' + U.fmt(n) : '-$' + U.fmt(-n)), n >= 0 ? '#ffd45c' : '#ff8a8a');
    G.emit('money');
  };
  G.changeRep = function (d) {
    const s = G.shift;
    if (!s) return;
    if (d < 0) d *= G.repMult();
    s.rep = U.clamp(s.rep + d, 0, 100);
    G.emit('rep', d);
    if (s.rep <= 0 && !s.over && !s.tutorial) G.failShift();
  };
  G.float = function (x, y, text, color, big) {
    G.floats.push({ x, y, text, color, t: 0, life: big ? 2.2 : 1.6, big });
  };

  /* ---------------- purchases ---------------- */
  G.spend = function (cost) {
    if (P().money < cost) { SC.Audio.play('deny'); return false; }
    P().money -= cost; G.emit('money'); SC.Audio.play('buy'); return true;
  };
  G.buyUnit = function (type) {
    if (P().fleet[type] >= SC.FLEET[type].max) return false;
    if (!G.spend(G.unitCost(type))) return false;
    P().fleet[type]++;
    if (G.mode === 'shift') spawnUnitAtStation(type);
    G.save(); return true;
  };
  G.buyUpgrade = function (id) {
    const u = SC.UPGRADES.find((x) => x.id === id);
    if (P().upgrades[id] >= u.max) return false;
    if (!G.spend(G.upgradeCost(u))) return false;
    P().upgrades[id]++;
    G.save(); return true;
  };
  G.specialUnlocked = (k) => (P().rank || 0) >= SC.SPECIAL[k].rank;
  G.specialCost = (k) => Math.round((SC.SPECIAL[k].base * Math.pow(1.6, P().special[k])) / 10) * 10;
  G.buySpecial = function (k) {
    const sp = SC.SPECIAL[k];
    if (!G.specialUnlocked(k) || P().special[k] >= sp.max) return false;
    if (!G.spend(G.specialCost(k))) return false;
    P().special[k]++;
    if (G.mode === 'shift') spawnUnitAtStation(k, true);
    G.save(); return true;
  };
  G.operatorsUnlocked = () => (P().rank || 0) >= 1;
  G.hireOperator = function () {
    const o = SC.OPERATORS[P().operators];
    if (!o || !G.operatorsUnlocked()) return false;
    if (!G.spend(o.cost)) return false;
    P().operators++;
    if (G.shift) G.shift.ops.push({ ...o, call: null });
    G.save(); return true;
  };
  G.unlockDistrict = function (id) {
    const d = SC.DISTRICTS[id];
    if (!G.canUnlock(d)) return false;
    if (!G.spend(d.cost)) return false;
    P().districts.push(id);
    P().stations[id] = P().stations[id] || {};
    SC.Audio.play('unlock');
    SC.Platform.happyTime();
    G.save(); G.emit('unlock', d); return true;
  };
  G.buildStation = function (st) {
    if (G.isBuilt(st) || !G.isUnlocked(st.district)) return false;
    if (!G.spend(G.stationCost(st))) return false;
    P().stations[st.district] = P().stations[st.district] || {};
    P().stations[st.district][st.type] = true;
    // every new station comes with one free vehicle
    P().fleet[st.type]++;
    if (G.mode === 'shift') { const u = makeUnit(st.type, st); G.units.push(u); checkPending(u); }
    G.float(st.x + 58, st.y + 40, 'Station built!', '#7fd4ff', true);
    G.save(); G.emit('stationBuilt', st); return true;
  };

  /* ---------------- units ---------------- */
  function makeUnit(type, st, spec) {
    const x = City.cx(st.tile), y = City.cy(st.tile);
    const sp = spec ? SC.SPECIAL[type] : null;
    return { id: ++uid, type, state: 'idle', station: st, tile: st.tile, x, y, rx: x, ry: y, dirx: 0, diry: 1, ang: Math.PI / 2, path: null, pi: 0, inc: null, park: null, siren: false,
      spec: !!spec, mult: sp ? sp.speed : 1, heli: !!(sp && sp.flies) };
  }
  const heliPad = (st, i) => ({ x: st.x + 34 + (i || 0) * 12, y: st.y + 23 });
  function flyTo(u, dt, speed) {
    const dx = u.fly.x - u.x, dy = u.fly.y - u.y, d = Math.hypot(dx, dy), m = speed * dt;
    if (d > 0.01) { u.dirx = dx / d; u.diry = dy / d; }
    if (d <= m) { u.x = u.fly.x; u.y = u.fly.y; return true; }
    u.x += (dx / d) * m; u.y += (dy / d) * m;
    return false;
  }
  function spawnUnitAtStation(type, spec) {
    const sts = G.builtStations(type);
    if (!sts.length) return;
    let best = sts[0], bc = 1e9;
    for (const s of sts) { const c = G.units.filter((u) => u.station === s && u.type === type).length; if (c < bc) { bc = c; best = s; } }
    const u = makeUnit(type, best, spec);
    G.units.push(u); checkPending(u);
  }
  const startTile = (u) => (u.state === 'idle' ? u.station.tile : u.path && u.pi < u.path.length ? u.path[u.pi] : u.tile);
  G.unitStartTile = startTile;
  G.available = (type) => G.units.filter((u) => u.type === type && (u.state === 'idle' || u.state === 'returning')).length;

  function sendUnit(u, inc) {
    if (u.heli) {
      if (u.state === 'idle') { u.x = u.rx; u.y = u.ry; }
      u.path = null; u.fly = { x: City.cx(inc.tile), y: City.cy(inc.tile) };
      u.state = 'enroute'; u.inc = inc; u.park = null; u.siren = true;
      inc.units.push(u);
      return;
    }
    const st = startTile(u);
    const f = City.field(G.city, inc.tile);
    const p = City.path(G.city, f, st);
    if (u.state === 'idle') {
      u.x = City.cx(st); u.y = City.cy(st); u.tile = st;
      u.path = p;
      // leave the parking spot smoothly
    } else u.path = [st].concat(p);
    u.pi = 0; u.state = 'enroute'; u.inc = inc; u.park = null; u.siren = true;
    inc.units.push(u);
  }
  function nearestFree(type, tile) {
    const f = City.field(G.city, tile);
    let best = null, bd = 1e9;
    for (const u of G.units) {
      if (u.type !== type || (u.state !== 'idle' && u.state !== 'returning')) continue;
      let d;
      if (u.heli) {
        const ux = u.state === 'idle' ? u.rx : u.x, uy = u.state === 'idle' ? u.ry : u.y;
        d = Math.hypot(ux - City.cx(tile), uy - City.cy(tile)) / T;
      } else { d = f[startTile(u)]; if (d < 0) continue; }
      d /= u.mult; // faster vehicles count as closer
      if (d < bd) { bd = d; best = u; }
    }
    return best;
  }
  G.requestUnit = function (inc, type) {
    if (inc.state !== 'active') return false;
    const u = nearestFree(type, inc.tile);
    if (!u) { inc.pending[type]++; G.emit('incUpdate', inc); return false; }
    sendUnit(u, inc);
    G.emit('incUpdate', inc);
    return true;
  };
  function sendHome(u) {
    if (u.inc) { const i = u.inc.units.indexOf(u); if (i >= 0) u.inc.units.splice(i, 1); }
    u.inc = null; u.siren = false; u.park = null;
    const sts = G.builtStations(u.type);
    if (u.heli) {
      let best = u.station, bd = 1e9;
      for (const s of sts) { const d = Math.hypot(s.x - u.x, s.y - u.y); if (d < bd) { bd = d; best = s; } }
      u.station = best; u.path = null; u.fly = heliPad(best); u.state = 'returning';
      checkPending(u);
      return;
    }
    const st0 = startTile(u);
    let best = u.station, bd = 1e9;
    for (const s of sts) { const d = City.field(G.city, s.tile)[st0]; if (d >= 0 && d < bd) { bd = d; best = s; } }
    u.station = best;
    const p = City.path(G.city, City.field(G.city, best.tile), st0);
    u.path = u.state === 'onscene' || !u.path || u.pi >= u.path.length ? p : [st0].concat(p);
    u.pi = 0; u.state = 'returning';
    if (!checkPending(u) && !u.path.length) u.state = 'idle';
  }
  function checkPending(u) {
    if (!G.shift) return false;
    let best = null, bt = 1e9;
    for (const inc of G.shift.incidents) {
      if (inc.state !== 'active' || inc.pending[u.type] <= 0) continue;
      const left = inc.deadline - inc.t;
      if (left < bt) { bt = left; best = inc; }
    }
    if (!best) return false;
    best.pending[u.type]--;
    sendUnit(u, best);
    G.emit('incUpdate', best);
    return true;
  }
  function moveAlong(u, dt, speed) {
    let m = speed * dt;
    while (m > 0 && u.path && u.pi < u.path.length) {
      const t = u.path[u.pi], tx = City.cx(t), ty = City.cy(t);
      const dx = tx - u.x, dy = ty - u.y, d = Math.hypot(dx, dy);
      if (d > 0.01) { u.dirx = dx / d; u.diry = dy / d; }
      if (d <= m) { u.x = tx; u.y = ty; u.tile = t; u.pi++; m -= d; }
      else { u.x += (dx / d) * m; u.y += (dy / d) * m; m = 0; }
    }
    return !u.path || u.pi >= u.path.length;
  }
  function smooth(u, dt, lane, tx, ty, ta) {
    if (tx == null) { tx = u.x - u.diry * lane; ty = u.y + u.dirx * lane; ta = Math.atan2(u.diry, u.dirx); }
    const k = Math.min(1, dt * 9);
    u.rx += (tx - u.rx) * k; u.ry += (ty - u.ry) * k;
    let da = ta - u.ang;
    while (da > Math.PI) da -= Math.PI * 2;
    while (da < -Math.PI) da += Math.PI * 2;
    u.ang += da * Math.min(1, dt * 10);
  }
  G.smoothMover = smooth;
  G.moveAlong = moveAlong;

  function updateUnits(dt) {
    const sp = G.speed();
    for (const u of G.units) {
      if (u.state === 'enroute') {
        if (u.heli ? flyTo(u, dt, sp * u.mult) : moveAlong(u, dt, sp * 1.15 * u.mult)) unitArrived(u);
        smooth(u, dt, u.heli ? 0 : 6);
      } else if (u.state === 'returning') {
        if (u.heli ? flyTo(u, dt, sp * 0.9 * u.mult) : moveAlong(u, dt, sp * 0.85 * u.mult)) { u.state = 'idle'; u.tile = u.station.tile; }
        smooth(u, dt, u.heli ? 0 : 7);
      } else if (u.state === 'onscene' && u.park) {
        smooth(u, dt, 0, u.park.x, u.park.y, u.park.a);
      } else if (u.state === 'idle') {
        const sp2 = idleSpot(u);
        smooth(u, dt, 0, sp2.x, sp2.y, Math.PI / 2);
      }
    }
  }
  function idleSpot(u) {
    if (u.heli) {
      const hs = G.units.filter((o) => o.heli && o.state === 'idle' && o.station === u.station);
      return heliPad(u.station, Math.max(0, hs.indexOf(u)));
    }
    const at = G.units.filter((o) => o.state === 'idle' && o.station === u.station && !o.heli);
    const i = at.indexOf(u);
    const spot = SC.Draw.STATION_SPOTS[Math.min(i, 2)];
    return { x: u.station.x + spot[0] + (i > 2 ? (i - 2) * 3 : 0), y: u.station.y + spot[1] - (i > 2 ? (i - 2) * 3 : 0) };
  }
  G.idleSpot = idleSpot;

  function unitArrived(u) {
    const inc = u.inc;
    if (!inc || inc.state === 'done' || inc.state === 'failed') { sendHome(u); return; }
    if (inc.prank) {
      G.addMoney(-10, inc.x, inc.y - 30, 'False alarm!');
      sendHome(u);
      if (!inc.units.some((o) => o.state === 'enroute')) { inc.state = 'done'; inc.fade = 0; G.changeRep(-3); G.emit('incUpdate', inc); }
      return;
    }
    const need = inc.needs[u.type] || 0;
    if (inc.onScene[u.type] < need) {
      inc.onScene[u.type]++;
      u.state = 'onscene';
      const n = inc.units.filter((o) => o.state === 'onscene').length - 1;
      const side = inc.spot.side;
      const cx = City.cx(inc.tile), cy = City.cy(inc.tile);
      const off = (n % 3 - 1) * 14;
      if (u.heli) u.park = { x: inc.x + (n % 2 ? 14 : -14), y: inc.y - 4, a: u.ang };
      else if (side === 't') u.park = { x: cx + off, y: cy - 8, a: 0 };
      else if (side === 'b') u.park = { x: cx + off, y: cy + 8, a: Math.PI };
      else if (side === 'l') u.park = { x: cx - 8, y: cy + off, a: Math.PI / 2 };
      else u.park = { x: cx + 8, y: cy + off, a: -Math.PI / 2 };
      SC.Audio.play('arrive');
      if (!inc.firstArrival) { inc.firstArrival = true; G.shift.respTimes.push(inc.t); }
      if (!checkComplete(inc) && inc.revealT < 0 && missingTypes(inc).length) inc.revealT = 1.6;
      G.emit('incUpdate', inc);
    } else {
      G.float(u.x, u.y - 16, 'Not needed', '#c7cbe0');
      G.addMoney(-10);
      sendHome(u);
      G.emit('incUpdate', inc);
    }
  }
  function committed(inc, k) {
    return inc.onScene[k] + inc.pending[k] + inc.units.filter((u) => u.type === k && u.state === 'enroute').length;
  }
  function missingTypes(inc) { return K.filter((k) => (inc.needs[k] || 0) > committed(inc, k)); }
  G.missingTypes = missingTypes;
  G.committed = committed;
  function checkComplete(inc) {
    if (K.every((k) => inc.onScene[k] >= (inc.needs[k] || 0))) {
      inc.state = 'working'; inc.work = 0;
      inc.payFrac = U.clamp(1 - inc.t / inc.deadline, 0, 1);
      G.emit('incUpdate', inc);
      return true;
    }
    return false;
  }

  /* ---------------- calls & incidents ---------------- */
  function pickDistrict() {
    const ds = SC.DISTRICTS.filter((d) => G.isUnlocked(d.id));
    return U.pick(ds);
  }
  G.spawnCall = function (opt) {
    opt = opt || {};
    const s = G.shift;
    const d = opt.district != null ? SC.DISTRICTS[opt.district] : pickDistrict();
    let prank = !!opt.prank, tpl = null;
    if (opt.tpl) tpl = SC.CALLS.find((c) => c.id === opt.tpl);
    else if (!prank) {
      const day = P().day;
      const cats = Object.keys(d.w);
      const cat = U.weighted(cats, (c) => d.w[c] * (c === 'prank' ? (day < 3 ? 0 : day === 3 ? 1.5 : 0.6) : 1));
      if (cat === 'prank') prank = true;
      else {
        // mechanics unlock gradually: day 1 single-service, day 2+ multi-service, day 4+ two units of one service
        const allowed = (c) => (!c.only || c.only.includes(d.style)) && day >= (c.minDay || 1) &&
          (day >= 2 || Object.keys(c.need).length === 1) && (day >= 4 || Object.values(c.need).every((n) => n === 1));
        let pool = SC.CALLS.filter((c) => c.cat === cat && allowed(c));
        if (!pool.length) pool = SC.CALLS.filter(allowed);
        tpl = U.pick(pool);
      }
    }
    const blocks = G.city.blocks.filter((b) => b.district === d.id && b.kind !== 'water' && b.kind !== 'station' && b.spots.length);
    const used = new Set(s.incidents.filter((i) => i.state === 'active' || i.state === 'working').map((i) => i.block).concat(s.calls.map((c) => c.block)));
    const freeBlocks = blocks.filter((b) => !used.has(b));
    const block = U.pick(freeBlocks.length ? freeBlocks : blocks);
    const spot = U.pick(block.spots);
    const line = prank ? (opt.line || U.pick(SC.PRANKS)) : (opt.line || U.pick(tpl.lines));
    const call = {
      id: s.nextId++, tpl, prank, district: d.id, block, spot,
      text: line,
      caller: U.pick(SC.FIRST) + ' ' + U.pick(SC.LAST),
      address: City.address(spot),
      needs: prank ? {} : { ...tpl.need },
      ring: 0,
      ringMax: opt.tutorial ? 1e9 : (15 + Math.random() * 4) * G.patienceMult(),
      state: 'ringing', op: null, opT: 0, tutorial: !!opt.tutorial,
    };
    s.calls.push(call);
    P().stats.calls++;
    SC.Audio.play('ring');
    G.emit('call', call);
    return call;
  };

  G.answerCall = function (call) {
    if (G.activeCall || call.state !== 'ringing') return false;
    call.state = 'talking';
    G.activeCall = call;
    SC.Audio.play('answer');
    G.emit('answer', call);
    return true;
  };
  G.answerNext = function () {
    if (!G.shift || G.activeCall) return;
    const c = G.shift.calls.filter((c) => c.state === 'ringing').sort((a, b) => b.ring / b.ringMax - a.ring / a.ringMax)[0];
    if (c) G.answerCall(c);
  };

  /** Resolve an answered call with the chosen unit counts. byOp = operator object if AI handled it. */
  G.submitCall = function (call, chosen, byOp) {
    const s = G.shift;
    const i = s.calls.indexOf(call);
    if (i >= 0) s.calls.splice(i, 1);
    if (G.activeCall === call) G.activeCall = null;
    s.answered++;
    const total = K.reduce((a, k) => a + (chosen[k] || 0), 0);
    const correct = K.every((k) => (chosen[k] || 0) === (call.needs[k] || 0));
    if (!byOp) {
      s.assessed++;
      if (correct) { s.correct++; s.streak++; s.bestStreak = Math.max(s.bestStreak, s.streak); } else s.streak = 0;
    }
    if (total === 0 && call.prank) s.pranks++;
    G.emit('callDone', call);
    if (total === 0) {
      if (call.prank) {
        G.addMoney(15, call.spot.x, call.spot.y - 20, 'Prank ignored');
        G.emit('dismissed', { call, correct: true });
      } else {
        s.failed++;
        G.changeRep(-12);
        SC.Audio.play('fail');
        G.float(call.spot.x, call.spot.y - 20, 'Real emergency ignored!', '#ff6b81', true);
        G.emit('toast', { kind: 'bad', icon: 'alert', text: 'That was a real emergency! ' + call.caller.split(' ')[0] + ' is furious.' });
        G.emit('dismissed', { call, correct: false });
      }
      return null;
    }
    const tpl = call.tpl;
    const sev = SC.SEV[tpl ? tpl.sev : 1];
    const day = P().day;
    const inc = {
      id: call.id, call, tpl, prank: call.prank,
      title: call.prank ? 'Prank Call' : tpl.title,
      cat: call.prank ? 'prank' : tpl.cat,
      sev: tpl ? tpl.sev : 1,
      needs: { ...call.needs },
      spot: call.spot, block: call.block, district: call.district,
      x: call.spot.x, y: call.spot.y, tile: call.spot.tile,
      t: 0,
      deadline: call.tutorial ? 140 : sev.deadline * Math.max(0.72, 1 - (day - 1) * 0.025),
      state: 'active', work: 0, workMax: sev.work * G.workMult(),
      onScene: { P: 0, F: 0, M: 0 }, pending: { P: 0, F: 0, M: 0 },
      units: [], revealT: -1, revealed: {}, correct, byOp: byOp ? byOp.name : null, firstArrival: false, fade: 0,
      tutorial: call.tutorial,
    };
    s.incidents.push(inc);
    for (const k of K) for (let n = 0; n < (chosen[k] || 0); n++) G.requestUnit(inc, k);
    SC.Audio.play('dispatch');
    G.emit('incident', inc);
    G.emit('dispatched', { call, inc, chosen, correct, byOp });
    return inc;
  };

  function resolveIncident(inc) {
    const s = G.shift;
    inc.state = 'done'; inc.fade = 0;
    const sev = SC.SEV[inc.sev];
    const base = (inc.tpl && inc.tpl.pay) || sev.pay;
    const pay = inc.major
      ? Math.round((300 + 60 * P().day) * SC.DISTRICTS[inc.district].pay * G.payMult())
      : Math.round(base * SC.DISTRICTS[inc.district].pay * G.payMult() * (0.55 + 0.45 * inc.payFrac) + (inc.correct ? 25 : 0));
    G.addMoney(pay, inc.x, inc.y - 34);
    s.resolved++; P().stats.resolved++;
    for (const k of K) if (inc.needs[k] && !inc.major) s.byType[k]++;
    if (inc.major) {
      s.majorsDone++;
      G.changeRep(10);
      G.float(inc.x, inc.y - 60, 'MAJOR INCIDENT RESOLVED!', '#7fd4ff', true);
      SC.Audio.play('unlock');
      SC.Platform.happyTime();
    } else G.changeRep(inc.correct ? 4 : 2);
    SC.Audio.play('success'); setTimeout(() => SC.Audio.play('cash'), 220);
    for (const u of inc.units.slice()) sendHome(u);
    G.emit('resolved', inc);
    G.emit('incUpdate', inc);
  }
  function failIncident(inc) {
    const s = G.shift;
    inc.state = 'failed'; inc.fade = 0;
    s.failed++; P().stats.failed++;
    G.float(inc.x, inc.y - 34, 'FAILED', '#ff4d6d', true);
    SC.Audio.play('fail');
    for (const u of inc.units.slice()) sendHome(u);
    inc.pending = { P: 0, F: 0, M: 0 };
    G.changeRep(inc.major ? -25 : -SC.SEV[inc.sev].rep);
    if (inc.major) G.emit('toast', { kind: 'bad', icon: 'alert', text: inc.title + ' got out of control. The city is shaken.' });
    G.emit('failed', inc);
    G.emit('incUpdate', inc);
  }

  /* ---------------- major incidents ---------------- */
  G.spawnMajor = function () {
    const s = G.shift;
    const tpl = U.pick(SC.MAJORS);
    const d = pickDistrict();
    const used = new Set(s.incidents.filter((i) => i.state === 'active' || i.state === 'working').map((i) => i.block).concat(s.calls.map((c) => c.block)));
    const okBlock = (b) => b.district === d.id && b.kind !== 'water' && b.kind !== 'station' && b.spots.length;
    const blocks = G.city.blocks.filter((b) => okBlock(b) && !used.has(b));
    const block = U.pick(blocks.length ? blocks : G.city.blocks.filter(okBlock));
    const spot = U.pick(block.spots);
    const have = (k) => G.units.filter((u) => u.type === k).length;
    const cap = (need) => { const o = {}; for (const k in need) o[k] = Math.max(1, Math.min(need[k], have(k))); return o; };
    const stages = tpl.stages.map((st) => ({ label: st.label, need: cap(st.need) }));
    const inc = {
      id: s.nextId++, call: { address: City.address(spot), text: tpl.text, caller: 'City Hall' }, tpl: null, major: true, prank: false,
      title: tpl.title, cat: 'mixed', sev: 3, stages, stage: 0, needs: { ...stages[0].need },
      spot, block, district: d.id, x: spot.x, y: spot.y, tile: spot.tile, t: 0, deadline: 85,
      state: 'active', work: 0, workMax: 9 * G.workMult(), onScene: { P: 0, F: 0, M: 0 }, pending: { P: 0, F: 0, M: 0 },
      units: [], revealT: -1, revealed: {}, correct: false, byOp: null, firstArrival: false, fade: 0,
    };
    for (const k in inc.needs) inc.revealed[k] = true;
    s.incidents.push(inc);
    SC.Audio.play('alert'); setTimeout(() => SC.Audio.play('alert'), 350);
    G.float(inc.x, inc.y - 60, 'MAJOR INCIDENT!', '#ff4d6d', true);
    G.emit('incident', inc);
    G.emit('major', inc);
    return inc;
  };
  const needsText = (n) => K.filter((k) => n[k]).map((k) => n[k] + ' ' + SC.SERVICES[k].name).join(' + ');
  G.needsText = needsText;
  function advanceStage(inc) {
    inc.stage++;
    const st = inc.stages[inc.stage];
    inc.needs = { ...st.need };
    const keep = { P: 0, F: 0, M: 0 };
    const order = inc.units.slice().sort((a, b) => (a.state === 'onscene' ? 0 : 1) - (b.state === 'onscene' ? 0 : 1));
    for (const u of order) { if (keep[u.type] < (inc.needs[u.type] || 0)) keep[u.type]++; else sendHome(u); }
    for (const k of K) inc.onScene[k] = inc.units.filter((u) => u.type === k && u.state === 'onscene').length;
    inc.pending = { P: 0, F: 0, M: 0 };
    inc.revealed = {};
    for (const k in inc.needs) inc.revealed[k] = true;
    inc.t = 0; inc.deadline = 85; inc.work = 0; inc.state = 'active';
    SC.Audio.play('radio');
    G.emit('toast', { kind: 'major', icon: 'alert', text: '<b>' + inc.title + '</b> · Stage ' + (inc.stage + 1) + '/' + inc.stages.length + ': ' + st.label + '. Needs ' + needsText(inc.needs) + '.', inc, ms: 5000 });
    checkComplete(inc);
    G.emit('incUpdate', inc);
  }

  /* ---------------- shift goals ---------------- */
  const avgResp = (s) => s.respTimes.reduce((a, b) => a + b, 0) / Math.max(1, s.respTimes.length);
  const GOALS = {
    resolve: (d) => { const n = Math.round(4 + d * 1.5); return { text: 'Resolve ' + n + ' incidents', icon: 'check', target: n, val: (s) => s.resolved }; },
    fire: (d) => { const n = Math.round(2 + d * 0.6); return { text: 'Handle ' + n + ' fire calls', icon: 'fire', target: n, val: (s) => s.byType.F }; },
    medical: (d) => { const n = Math.round(2 + d * 0.6); return { text: 'Handle ' + n + ' medical calls', icon: 'medical', target: n, val: (s) => s.byType.M }; },
    police: (d) => { const n = Math.round(2 + d * 0.6); return { text: 'Handle ' + n + ' police calls', icon: 'police', target: n, val: (s) => s.byType.P }; },
    earn: (d) => { const n = Math.round((300 + d * 120) / 50) * 50; return { text: 'Earn ' + U.money(n) + ' from incidents', icon: 'bolt', target: n, val: (s) => s.earned }; },
    streak: (d) => { const n = 4 + Math.floor(d / 2); return { text: 'Assess ' + n + ' calls right in a row', icon: 'target', target: n, val: (s) => s.bestStreak }; },
    nomiss: () => ({ text: 'Miss no calls', icon: 'phone', kind: 'keep', bad: (s) => s.missed > 0 }),
    rep: () => ({ text: 'Finish with 75%+ reputation', icon: 'shield', kind: 'end', ok: (s) => s.rep >= 75, show: (s) => Math.round(s.rep) + '%' }),
    fast: () => { const lim = 10 + 3 * (P().districts.length - 1); return { text: 'Average response under ' + lim + 's', icon: 'clock', kind: 'end', ok: (s) => s.respTimes.length >= 3 && avgResp(s) < lim, show: (s) => (s.respTimes.length ? avgResp(s).toFixed(1) + 's' : '—') }; },
    prank: () => ({ text: 'Catch 2 prank calls', icon: 'ban', target: 2, val: (s) => s.pranks }),
    major: () => { const n = G.shift.majorCount; return { text: n > 1 ? 'Resolve ' + n + ' major incidents' : 'Resolve the major incident', icon: 'alert', target: n, val: (s) => s.majorsDone }; },
  };
  function makeGoals() {
    const d = P().day;
    const ids = [];
    if (G.shift.majorCount) ids.push('major');
    const cat = U.pick(['fire', 'medical', 'police']);
    let pool = d === 1 ? ['resolve', cat, 'earn', 'nomiss'] : ['resolve', cat, 'earn', 'streak', 'nomiss', 'rep', 'fast'];
    if (d >= 3) pool.push('prank');
    pool = pool.sort(() => Math.random() - 0.5);
    while (ids.length < 3 && pool.length) ids.push(pool.shift());
    return ids.map((id) => Object.assign({ id, kind: 'count', done: false, failed: false, reward: 50 + 25 * d }, GOALS[id](d)));
  }
  G.goalProgress = function (g) {
    const s = G.shift;
    if (g.kind === 'count') {
      const v = Math.min(g.val(s), g.target);
      const f = (n) => (g.id === 'earn' ? '$' + (n >= 1000 ? (n / 1000).toFixed(1) + 'k' : Math.round(n)) : n);
      return { frac: v / g.target, label: f(v) + '/' + f(g.target) };
    }
    if (g.kind === 'keep') return { frac: g.failed ? 0 : 1, label: g.failed ? 'Failed' : 'So far so good' };
    return { frac: g.ok(s) ? 1 : 0.35, label: g.show(s) };
  };
  function completeGoal(g, final) {
    g.done = true;
    P().money += g.reward;
    G.shift.goalCash += g.reward;
    G.emit('money');
    if (!final) { SC.Audio.play('star', 2); G.emit('goal', g); }
  }
  G.checkGoals = function (final) {
    const s = G.shift;
    if (!s || !s.goals) return;
    for (const g of s.goals) {
      if (g.done || g.failed) continue;
      if (g.kind === 'count') { if (g.val(s) >= g.target) completeGoal(g, final); }
      else if (g.kind === 'keep') { if (g.bad(s)) { g.failed = true; G.emit('goalFailed', g); } else if (final) completeGoal(g, true); }
      else if (final) { if (g.ok(s)) completeGoal(g, true); else g.failed = true; }
      if (final && !g.done) g.failed = true;
    }
  };

  /* ---------------- operators (AI call handlers) ---------------- */
  function updateOperators(dt) {
    const s = G.shift;
    for (const op of s.ops) {
      if (!op.call) {
        let best = null;
        for (const c of s.calls) if (c.state === 'ringing' && !c.tutorial && c.ring > 3 && (!best || c.ring / c.ringMax > best.ring / best.ringMax)) best = c;
        if (best) { op.call = best; best.state = 'op'; best.op = op; best.opT = 0; G.emit('callUpdate', best); }
      } else {
        const c = op.call;
        c.opT += dt;
        if (c.opT >= 4.5) {
          op.call = null;
          let chosen = { ...c.needs };
          if (Math.random() > G.opAccuracy()) {
            if (c.prank) chosen = { [U.pick(K)]: 1 };
            else {
              const ks = K.filter((k) => chosen[k]);
              if (ks.length > 1) delete chosen[U.pick(ks)];
              else { const wrong = U.pick(K.filter((k) => !chosen[k])); chosen = { [wrong]: 1 }; }
            }
          }
          G.submitCall(c, chosen, op);
        }
      }
    }
  }

  /* ---------------- shift lifecycle ---------------- */
  G.startShift = function () {
    const p = P();
    G.units = []; G.particles = []; G.floats = []; G.activeCall = null; G.selected = null;
    G.shift = {
      t: 0, len: SC.SHIFT_LEN, rep: 100, earned: 0, resolved: 0, failed: 0, missed: 0, answered: 0, assessed: 0, correct: 0,
      respTimes: [], calls: [], incidents: [], spawnT: 2.5, nextId: 1, secondChance: false, over: false,
      tutorial: !p.tutorialDone, ops: SC.OPERATORS.slice(0, p.operators).map((o) => ({ ...o, call: null })),
      warned: false, byType: { P: 0, F: 0, M: 0 }, streak: 0, bestStreak: 0, pranks: 0, majorsDone: 0, goalCash: 0,
    };
    const s = G.shift;
    // major incidents from day 5 (two from day 8)
    s.majorTimes = [];
    if (!s.tutorial && p.day >= 5) s.majorTimes.push(s.len * U.rand(0.3, 0.45));
    if (!s.tutorial && p.day >= 8) s.majorTimes.push(s.len * U.rand(0.62, 0.72));
    s.majorCount = s.majorTimes.length;
    s.goals = makeGoals();
    for (const k of K) {
      const sts = G.builtStations(k);
      for (let n = 0; n < p.fleet[k]; n++) G.units.push(makeUnit(k, sts[n % sts.length]));
      for (let n = 0; n < (p.special[k] || 0); n++) G.units.push(makeUnit(k, sts[n % sts.length], true));
    }
    for (const u of G.units) { const sp = idleSpot(u); u.rx = sp.x; u.ry = sp.y; }
    G.mode = 'shift'; G.paused = false;
    G.emit('shiftStart', G.shift);
  };
  G.clockHours = function () {
    const s = G.shift;
    if (!s) return 12;
    return SC.CLOCK_START + (SC.CLOCK_END - SC.CLOCK_START) * Math.min(1, s.t / s.len);
  };
  G.nightness = function () {
    if (G.mode === 'menu') return 0.88;
    if (G.mode !== 'shift' && G.mode !== 'report') return 0.25;
    const h = G.clockHours();
    const sm = (a, b, x) => { const t = U.clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
    return sm(18.3, 21.2, h) * 0.95;
  };
  G.sunset = function () {
    if (G.mode !== 'shift') return G.mode === 'menu' ? 0 : 0.35;
    const h = G.clockHours();
    return Math.exp(-Math.pow((h - 19.2) / 1.2, 2));
  };

  function nextInterval() {
    const p = P(), s = G.shift;
    const nd = p.districts.length;
    const base = (p.day === 1 ? 15 : U.clamp(13.5 - (p.day - 1) * 0.6, 4.6, 13.5)) / (1 + 0.22 * (nd - 1));
    const prog = s.t / s.len;
    const rush = 1 + 0.4 * Math.exp(-Math.pow((prog - 0.62) / 0.16, 2));
    return (base / rush) * U.rand(0.7, 1.3);
  }

  G.failShift = function () {
    const s = G.shift;
    s.over = true;
    G.paused = true;
    SC.Platform.gameplayStop();
    G.emit('shiftFailed', s);
  };
  G.secondChance = function () {
    const s = G.shift;
    s.secondChance = true; s.over = false; s.rep = 50;
    G.paused = false;
    SC.Platform.gameplayStart();
    G.emit('rep', 0);
  };
  G.endShift = function (completed) {
    const s = G.shift;
    if (!s || s.ended) return;
    s.ended = true; s.over = true;
    const p = P();
    if (completed) G.checkGoals(true);
    else for (const g of s.goals) if (!g.done) g.failed = true;
    // stars = goals completed (only for a finished shift)
    const stars = completed ? s.goals.filter((g) => g.done).length : 0;
    const bonus = s.goalCash; // already added to the bank as goals completed
    // promotions
    const before = p.rank || 0, now = SC.rankIndex(p.stats.resolved);
    const promos = [];
    for (let i = before + 1; i <= now; i++) { promos.push(SC.RANKS[i]); p.money += SC.RANKS[i].cash || 0; }
    p.rank = Math.max(before, now);
    const report = {
      day: p.day, completed, stars, bonus, earned: s.earned, resolved: s.resolved, failed: s.failed, missed: s.missed,
      answered: s.answered, accuracy: s.assessed ? s.correct / s.assessed : 1,
      avgResp: s.respTimes.length ? s.respTimes.reduce((a, b) => a + b, 0) / s.respTimes.length : 0,
      rep: s.rep, goals: s.goals.map((g) => ({ text: g.text, icon: g.icon, done: g.done, reward: g.reward })), promos,
    };
    p.stats.shifts++;
    p.stats.bestShift = Math.max(p.stats.bestShift, s.earned + bonus);
    p.day++;
    G.save();
    G.mode = 'report';
    G.activeCall = null;
    SC.Platform.gameplayStop();
    G.emit('shiftEnd', report);
  };
  G.claimDouble = function (report) {
    const extra = report.earned + report.bonus;
    P().money += extra;
    G.save(); G.emit('money');
    return extra;
  };

  /* ---------------- update ---------------- */
  G.update = function (dt) {
    if (G.mode === 'shift' && G.paused) return;
    G.time += dt;
    updateTraffic(dt);
    updateParticles(dt);
    for (const f of G.floats) { f.t += dt; f.y -= dt * 22; }
    G.floats = G.floats.filter((f) => f.t < f.life);
    if (G.mode !== 'shift' || G.paused) return;
    const s = G.shift;
    if (!s.tutorial) s.t += dt;
    if (s.t >= s.len) { G.endShift(true); return; }
    if (!s.warned && s.len - s.t < 20) { s.warned = true; G.emit('toast', { kind: 'info', icon: 'clock', text: 'Shift ends in 20 seconds — no new calls after 01:30.' }); }
    // spawn
    if (!s.tutorial && s.t < s.len - 12) {
      s.spawnT -= dt;
      const ringing = s.calls.filter((c) => c.state === 'ringing').length;
      if (s.spawnT <= 0) {
        if (ringing < (P().day <= 2 ? 3 : 5)) G.spawnCall();
        s.spawnT = nextInterval();
      }
    }
    // calls
    for (const c of s.calls.slice()) {
      if (c.state !== 'ringing') continue;
      c.ring += dt;
      if (c.ring >= c.ringMax) {
        s.calls.splice(s.calls.indexOf(c), 1);
        s.missed++;
        SC.Audio.play('miss');
        G.float(c.spot.x, c.spot.y - 20, 'Missed call', '#ff8a8a');
        G.emit('callDone', c);
        G.changeRep(-6);
      }
    }
    updateOperators(dt);
    while (s.majorTimes.length && s.t >= s.majorTimes[0]) { s.majorTimes.shift(); G.spawnMajor(); }
    G.checkGoals(false);
    // incidents
    for (const inc of s.incidents) {
      if (inc.state === 'active') {
        inc.t += dt;
        if (inc.revealT > 0) {
          inc.revealT -= dt;
          if (inc.revealT <= 0) {
            const miss = missingTypes(inc);
            if (miss.length) {
              miss.forEach((k) => (inc.revealed[k] = true));
              SC.Audio.play('radio');
              G.emit('toast', { kind: 'warn', icon: SC.SERVICES[miss[0]].icon, text: 'Crew at ' + inc.title + ' requests backup: ' + miss.map((k) => SC.SERVICES[k].name).join(' + ') + '! Tap the incident to send it.', inc });
              G.emit('backup', inc);
              G.emit('incUpdate', inc);
            }
          }
        }
        // tutorial deadline never fails
        if (inc.t >= inc.deadline && !inc.tutorial) failIncident(inc);
        else if (inc.t >= inc.deadline && inc.tutorial) inc.t = inc.deadline - 0.1;
      } else if (inc.state === 'working') {
        inc.work += dt;
        if (inc.work >= inc.workMax) { if (inc.major && inc.stage < inc.stages.length - 1) advanceStage(inc); else resolveIncident(inc); }
      } else {
        inc.fade += dt;
      }
    }
    const before = s.incidents.length;
    s.incidents = s.incidents.filter((i) => !((i.state === 'done' || i.state === 'failed') && i.fade > 2.2));
    if (s.incidents.length !== before) G.emit('incList');
    updateUnits(dt);
  };

  /* ---------------- ambient traffic ---------------- */
  const CIV_COLS = ['#e74c3c', '#3498db', '#f1c40f', '#ecf0f1', '#2c3e50', '#16a085', '#9b59b6', '#e67e22', '#95a5a6', '#27ae60', '#d35400'];
  G.initTraffic = function (n, withEmergency) {
    G.traffic = [];
    const roads = G.city.roadTiles;
    for (let i = 0; i < n; i++) {
      const t = roads[(Math.random() * roads.length) | 0];
      const x = City.cx(t), y = City.cy(t);
      let kind = 'civ';
      if (withEmergency && i < 7) kind = K[i % 3];
      G.traffic.push({ kind, col: U.pick(CIV_COLS), tile: t, prev: -1, x, y, rx: x, ry: y, dirx: 1, diry: 0, ang: 0, path: [], pi: 0, sp: kind === 'civ' ? U.rand(1.3, 2) * T : 2.6 * T, siren: kind !== 'civ' });
    }
  };
  function updateTraffic(dt) {
    for (const c of G.traffic) {
      if (G.moveAlong(c, dt, c.sp)) {
        const n = G.city.nbrs[c.tile];
        let opts = n.filter((x) => x !== c.prev);
        if (!opts.length) opts = n;
        // prefer straight
        const straight = opts.find((x) => x - c.tile === c.tile - c.prev);
        const next = straight != null && Math.random() < 0.6 ? straight : U.pick(opts);
        c.prev = c.tile; c.path = [next]; c.pi = 0;
      }
      smooth(c, dt, 7);
    }
  }

  /* ---------------- particles ---------------- */
  function updateParticles(dt) {
    const ps = G.particles;
    // emitters
    if (G.mode === 'shift' && G.shift) {
      for (const inc of G.shift.incidents) {
        const fiery = inc.needs.F && (inc.cat === 'fire' || inc.cat === 'mixed') && !(inc.tpl && (inc.tpl.id === 'cat' || inc.tpl.id === 'elevator' || inc.tpl.id === 'drown'));
        if (!fiery) continue;
        const bx = inc.x + (inc.spot.side === 'l' ? 14 : inc.spot.side === 'r' ? -14 : 0);
        const by = inc.y + (inc.spot.side === 't' ? 14 : inc.spot.side === 'b' ? -14 : 0);
        if (inc.state === 'active') {
          const lvl = 0.6 + Math.min(1, inc.t / inc.deadline) * 1.2;
          if (Math.random() < dt * 30 * lvl) ps.push({ k: 'f', x: bx + U.rand(-8, 8) * lvl, y: by + U.rand(-4, 4), vx: U.rand(-6, 6), vy: U.rand(-28, -14), t: 0, life: U.rand(0.5, 0.9), s: U.rand(3, 6) * lvl });
          if (Math.random() < dt * 9 * lvl) ps.push({ k: 's', x: bx + U.rand(-6, 6), y: by - 8, vx: U.rand(4, 12), vy: U.rand(-20, -10), t: 0, life: U.rand(1.8, 2.8), s: U.rand(4, 7) });
        } else if (inc.state === 'working') {
          if (Math.random() < dt * 8) ps.push({ k: 'w', x: bx + U.rand(-6, 6), y: by - 4, vx: U.rand(2, 8), vy: U.rand(-16, -8), t: 0, life: U.rand(1.2, 2), s: U.rand(3, 6) });
        }
      }
    }
    if (G.city) for (const ch of G.city.chimneys) if (Math.random() < dt * 2.5) ps.push({ k: 's', x: ch.x, y: ch.y, vx: U.rand(6, 12), vy: U.rand(-10, -5), t: 0, life: U.rand(2.5, 4), s: U.rand(3, 5), soft: true });
    for (const p of ps) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.k !== 'f') p.s += dt * 4; }
    G.particles = ps.filter((p) => p.t < p.life);
    if (G.particles.length > 500) G.particles.splice(0, G.particles.length - 500);
  }
})();

;
/* js/view.js */
/* Siren City — camera, input and rendering */
(function () {
  const U = SC.util, T = SC.TILE, D = SC.Draw, G = SC.Game, City = SC.City;
  const V = (SC.View = {
    canvas: null, ctx: null, dpr: 1, W: 0, H: 0,
    cam: { x: SC.WORLD_W / 2, y: SC.WORLD_H / 2, z: 1 },
    tween: null,
    insets: { l: 0, t: 0, r: 0, b: 0 },
    drift: null,
  });
  let hatch = null;

  V.init = function (canvas) {
    V.canvas = canvas;
    V.ctx = canvas.getContext('2d');
    window.addEventListener('resize', V.resize);
    V.resize();
    initInput();
    const hc = document.createElement('canvas'); hc.width = hc.height = 16;
    const h = hc.getContext('2d');
    h.strokeStyle = 'rgba(255,255,255,0.07)'; h.lineWidth = 3;
    h.beginPath(); h.moveTo(-4, 20); h.lineTo(20, -4); h.stroke();
    h.beginPath(); h.moveTo(-4, 4); h.lineTo(4, -4); h.stroke();
    h.beginPath(); h.moveTo(12, 20); h.lineTo(20, 12); h.stroke();
    hatch = V.ctx.createPattern(hc, 'repeat');
  };
  V.resize = function () {
    V.dpr = Math.min(2, window.devicePixelRatio || 1);
    V.W = window.innerWidth; V.H = window.innerHeight;
    V.canvas.width = Math.round(V.W * V.dpr); V.canvas.height = Math.round(V.H * V.dpr);
    V.canvas.style.width = V.W + 'px'; V.canvas.style.height = V.H + 'px';
    clampCam();
    G.emit('resize');
  };

  /* ---------------- camera ---------------- */
  const safe = () => {
    const i = V.insets;
    return { x: i.l, y: i.t, w: Math.max(100, V.W - i.l - i.r), h: Math.max(100, V.H - i.t - i.b) };
  };
  /* The camera is confined to the playable area: unlocked districts plus a small peek
   * at their locked neighbours. Zoom-out has a floor so buildings and markers stay readable. */
  const PEEK = 200; // world px of locked land visible past the unlocked edge
  const MAX_Z = 2.6;
  function bounds() {
    if (G.mode !== 'shift' && G.mode !== 'hq' && G.mode !== 'report') return { x: 0, y: 0, w: SC.WORLD_W, h: SC.WORLD_H };
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const d of SC.DISTRICTS) if (G.isUnlocked(d.id)) {
      const r = City.districtRect(d);
      x0 = Math.min(x0, r.x); y0 = Math.min(y0, r.y); x1 = Math.max(x1, r.x + r.w); y1 = Math.max(y1, r.y + r.h);
    }
    x0 = Math.max(0, x0 - PEEK); y0 = Math.max(0, y0 - PEEK);
    x1 = Math.min(SC.WORLD_W, x1 + PEEK); y1 = Math.min(SC.WORLD_H, y1 + PEEK);
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  }
  V.bounds = bounds;
  const minZ = () => {
    const s = safe(), b = bounds();
    // never smaller than "a city block is ~95 CSS px", and never zoomed out past the playable area
    return Math.min(MAX_Z, Math.max(0.6, Math.min(s.w / b.w, s.h / b.h)));
  };
  function clampCam() {
    const c = V.cam, i = V.insets, m = 0, B = bounds();
    c.z = U.clamp(c.z, minZ(), MAX_Z);
    // keep the visible (un-obstructed) part of the view inside the playable area
    const l = (V.W / 2 - i.l) / c.z, r = (V.W / 2 - i.r) / c.z;
    const t = (V.H / 2 - i.t) / c.z, b = (V.H / 2 - i.b) / c.z;
    const minX = B.x + l - m, maxX = B.x + B.w - r + m;
    const minY = B.y + t - m, maxY = B.y + B.h - b + m;
    c.x = minX <= maxX ? U.clamp(c.x, minX, maxX) : (minX + maxX) / 2;
    c.y = minY <= maxY ? U.clamp(c.y, minY, maxY) : (minY + maxY) / 2;
  }
  V.clamp = clampCam;
  V.toWorld = (sx, sy) => ({ x: V.cam.x + (sx - V.W / 2) / V.cam.z, y: V.cam.y + (sy - V.H / 2) / V.cam.z });
  V.toScreen = (wx, wy) => ({ x: (wx - V.cam.x) * V.cam.z + V.W / 2, y: (wy - V.cam.y) * V.cam.z + V.H / 2 });
  V.zoomAt = function (sx, sy, f) {
    const before = V.toWorld(sx, sy);
    V.cam.z = U.clamp(V.cam.z * f, minZ(), MAX_Z);
    const after = V.toWorld(sx, sy);
    V.cam.x += before.x - after.x; V.cam.y += before.y - after.y;
    clampCam();
  };
  /** Smoothly move camera so world (x,y) is centered in the safe area. */
  V.focus = function (x, y, z, dur) {
    const s = safe();
    z = z == null ? V.cam.z : U.clamp(z, minZ(), MAX_Z);
    const tx = x - (s.x + s.w / 2 - V.W / 2) / z;
    const ty = y - (s.y + s.h / 2 - V.H / 2) / z;
    // pre-clamp the destination so the tween doesn't end with a jump
    const save = { x: V.cam.x, y: V.cam.y, z: V.cam.z };
    V.cam.x = tx; V.cam.y = ty; V.cam.z = z; clampCam();
    const dest = { x: V.cam.x, y: V.cam.y, z: V.cam.z };
    V.cam.x = save.x; V.cam.y = save.y; V.cam.z = save.z;
    V.tween = { fx: V.cam.x, fy: V.cam.y, fz: V.cam.z, tx: dest.x, ty: dest.y, tz: dest.z, t: 0, d: dur == null ? 0.6 : dur };
    if (V.tween.d === 0) { V.cam.x = dest.x; V.cam.y = dest.y; V.cam.z = dest.z; V.tween = null; }
  };
  /** Fit the given world rect into the safe area. */
  V.fitRect = function (r, dur, pad) {
    const s = safe();
    pad = pad || 0.92;
    const z = Math.min(s.w / r.w, s.h / r.h) * pad;
    V.focus(r.x + r.w / 2, r.y + r.h / 2, z, dur);
  };
  V.fitUnlocked = function (dur) {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const d of SC.DISTRICTS) if (G.isUnlocked(d.id)) {
      const r = City.districtRect(d);
      x0 = Math.min(x0, r.x); y0 = Math.min(y0, r.y); x1 = Math.max(x1, r.x + r.w); y1 = Math.max(y1, r.y + r.h);
    }
    V.fitRect({ x: x0, y: y0, w: x1 - x0, h: y1 - y0 }, dur, 0.98);
  };
  V.startDrift = function () {
    V.drift = { t: Math.random() * 100 };
    V.cam.z = Math.max(minZ(), Math.min(1.25, V.W / 900));
  };
  V.stopDrift = function () { V.drift = null; };

  /* ---------------- input ---------------- */
  const ptrs = new Map();
  let drag = null, pinch = null;
  function initInput() {
    const c = V.canvas;
    c.addEventListener('pointerdown', (e) => {
      SC.Audio.resume();
      c.setPointerCapture && c.setPointerCapture(e.pointerId);
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (ptrs.size === 1) drag = { sx: e.clientX, sy: e.clientY, lx: e.clientX, ly: e.clientY, t: performance.now(), moved: false };
      else if (ptrs.size === 2) {
        const [a, b] = [...ptrs.values()];
        pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 };
        if (drag) drag.moved = true;
      }
    });
    c.addEventListener('pointermove', (e) => {
      if (!ptrs.has(e.pointerId)) {
        hover(e.clientX, e.clientY);
        return;
      }
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (ptrs.size === 2 && pinch) {
        const [a, b] = [...ptrs.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        V.zoomAt(mx, my, d / pinch.d);
        V.cam.x -= (mx - pinch.mx) / V.cam.z; V.cam.y -= (my - pinch.my) / V.cam.z;
        clampCam();
        pinch.d = d; pinch.mx = mx; pinch.my = my;
        V.tween = null;
      } else if (drag) {
        const dx = e.clientX - drag.lx, dy = e.clientY - drag.ly;
        if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 7) drag.moved = true;
        if (drag.moved) {
          V.cam.x -= dx / V.cam.z; V.cam.y -= dy / V.cam.z; clampCam(); V.tween = null; V.drift = null;
        }
        drag.lx = e.clientX; drag.ly = e.clientY;
      }
    });
    const up = (e) => {
      if (!ptrs.has(e.pointerId)) return;
      ptrs.delete(e.pointerId);
      if (ptrs.size < 2) pinch = null;
      if (ptrs.size === 0 && drag) {
        if (!drag.moved && performance.now() - drag.t < 500) tap(e.clientX, e.clientY);
        drag = null;
      }
    };
    c.addEventListener('pointerup', up);
    c.addEventListener('pointercancel', up);
    c.addEventListener('wheel', (e) => {
      e.preventDefault();
      V.tween = null;
      V.zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.0015));
    }, { passive: false });
  }
  let hoverTarget = null;
  function hover(sx, sy) {
    if (G.mode !== 'shift') return;
    const h = hitTest(sx, sy);
    hoverTarget = h;
    V.canvas.style.cursor = h ? 'pointer' : 'grab';
  }
  function hitTest(sx, sy) {
    const w = V.toWorld(sx, sy);
    const s = markerScale();
    if (G.mode === 'shift' && G.shift) {
      let best = null, bd = 1e9;
      for (const inc of G.shift.incidents) {
        if (inc.state === 'done' || inc.state === 'failed') continue;
        const hx = inc.x, hy = inc.y - 22 * s;
        const d = Math.hypot(w.x - hx, w.y - hy);
        if (d < 22 * s && d < bd) { bd = d; best = { kind: 'inc', inc }; }
      }
      if (best) return best;
      for (const c of G.shift.calls) {
        if (Math.hypot(w.x - c.spot.x, w.y - c.spot.y) < 18 * s) return { kind: 'call', call: c };
      }
    }
    if (G.mode === 'shift' || G.mode === 'hq') {
      const d = City.districtOfPoint(w.x, w.y);
      if (!G.isUnlocked(d.id)) return { kind: 'locked', d };
      for (const st of G.city.stations) {
        if (!G.isUnlocked(st.district)) continue;
        if (w.x > st.x && w.x < st.x + D.STATION_SIZE && w.y > st.y && w.y < st.y + D.STATION_SIZE) return { kind: G.isBuilt(st) ? 'station' : 'lot', st };
      }
    }
    return null;
  }
  function tap(sx, sy) {
    const h = hitTest(sx, sy);
    G.emit('tap', h);
  }

  /* ---------------- render ---------------- */
  const markerScale = () => U.clamp(1.15 / V.cam.z, 0.75, 2.2);
  V.markerScale = markerScale;

  V.frame = function (dt) {
    // camera animation
    if (V.tween) {
      const tw = V.tween;
      tw.t += dt;
      const k = U.ease.inOut(Math.min(1, tw.t / tw.d));
      V.cam.x = U.lerp(tw.fx, tw.tx, k); V.cam.y = U.lerp(tw.fy, tw.ty, k); V.cam.z = U.lerp(tw.fz, tw.tz, k);
      if (tw.t >= tw.d) V.tween = null;
      clampCam();
    } else if (V.drift) {
      V.drift.t += dt * 0.035;
      const t = V.drift.t;
      V.cam.x = SC.WORLD_W * (0.5 + 0.32 * Math.sin(t * 1.3));
      V.cam.y = SC.WORLD_H * (0.5 + 0.28 * Math.sin(t * 0.9 + 1));
      clampCam();
    }
    const ctx = V.ctx, dpr = V.dpr, W = V.W, H = V.H, cam = V.cam, z = cam.z;
    const t = G.time;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#0a0f1f';
    ctx.fillRect(0, 0, W, H);
    // world
    ctx.setTransform(dpr * z, 0, 0, dpr * z, dpr * (W / 2 - cam.x * z), dpr * (H / 2 - cam.y * z));
    const vx0 = cam.x - W / 2 / z - 40, vy0 = cam.y - H / 2 / z - 40, vx1 = cam.x + W / 2 / z + 40, vy1 = cam.y + H / 2 / z + 40;
    const inView = (x, y) => x > vx0 && x < vx1 && y > vy0 && y < vy1;
    // board shadow
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    for (let i = 1; i <= 4; i++) ctx.fillRect(-i * 6, -i * 6 + 10, SC.WORLD_W + i * 12, SC.WORLD_H + i * 12);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(G.art.base, 0, 0, SC.WORLD_W, SC.WORLD_H);

    const showGame = G.mode === 'shift' || G.mode === 'hq' || G.mode === 'report';
    // stations
    for (const st of G.city.stations) {
      if (!inView(st.x + 58, st.y + 58)) continue;
      const unlocked = G.isUnlocked(st.district);
      if (G.isBuilt(st) && (unlocked || !showGame)) ctx.drawImage(G.stationSprites[st.type], st.x, st.y, D.STATION_SIZE, D.STATION_SIZE);
      else if (G.mode === 'menu') ctx.drawImage(G.stationSprites[st.type], st.x, st.y, D.STATION_SIZE, D.STATION_SIZE);
      else if (unlocked) drawLot(ctx, st, t, G.mode === 'shift');
    }
    // during shifts, mute the city so markers, units and sirens pop
    if (G.mode === 'shift') {
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'saturation';
      ctx.fillStyle = 'rgba(128,128,128,0.3)';
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = 'rgba(16,22,46,0.1)';
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
    // traffic
    for (const c of G.traffic) if (inView(c.rx, c.ry)) D.vehicle(ctx, c.kind, c.rx, c.ry, c.ang, c.col, t + c.tile * 0.13, c.siren);
    // units
    if (G.mode === 'shift') {
      for (const u of G.units) if (!u.heli && inView(u.rx, u.ry)) D.vehicle(ctx, u.type, u.rx, u.ry, u.ang, u.spec ? 'spec' : null, t + u.id * 0.37, u.siren || u.state === 'onscene');
      // helicopters fly above everything on the ground
      for (const u of G.units) if (u.heli && inView(u.rx, u.ry)) D.heli(ctx, u.rx, u.ry, u.ang, t + u.id, u.state === 'enroute' || u.state === 'returning', u.siren);
    }
    // particles (normal)
    for (const p of G.particles) {
      if (!inView(p.x, p.y)) continue;
      const k = p.t / p.life;
      if (p.k === 'f') {
        ctx.fillStyle = k < 0.3 ? 'rgba(255,240,170,' + (1 - k) + ')' : k < 0.6 ? 'rgba(255,150,40,' + (1 - k) + ')' : 'rgba(220,60,30,' + (1 - k) * 0.8 + ')';
        D.circle(ctx, p.x, p.y, p.s * (1 - k * 0.6)); ctx.fill();
      } else if (p.k === 's') {
        ctx.fillStyle = 'rgba(60,60,70,' + (p.soft ? 0.18 : 0.38) * (1 - k) + ')';
        D.circle(ctx, p.x, p.y, p.s); ctx.fill();
      } else {
        ctx.fillStyle = 'rgba(235,240,245,' + 0.45 * (1 - k) + ')';
        D.circle(ctx, p.x, p.y, p.s); ctx.fill();
      }
    }

    // lighting
    const night = G.nightness(), sunset = G.sunset();
    if (sunset > 0.02) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = 'rgba(255,122,61,' + 0.13 * sunset + ')';
      ctx.fillRect(0, 0, W, H);
    }
    if (night > 0.01) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = 'rgba(9,14,40,' + 0.66 * night + ')';
      ctx.fillRect(0, 0, W, H);
      ctx.setTransform(dpr * z, 0, 0, dpr * z, dpr * (W / 2 - cam.x * z), dpr * (H / 2 - cam.y * z));
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = night;
      ctx.drawImage(G.art.lights, 0, 0, SC.WORLD_W, SC.WORLD_H);
      ctx.globalAlpha = 1;
      for (const st of G.city.stations) {
        if ((G.isBuilt(st) && G.isUnlocked(st.district)) || G.mode === 'menu') {
          const g = ctx.createRadialGradient(st.x + 58, st.y + 60, 4, st.x + 58, st.y + 60, 70);
          g.addColorStop(0, 'rgba(255,220,160,' + 0.32 * night + ')'); g.addColorStop(1, 'rgba(255,220,160,0)');
          ctx.fillStyle = g; ctx.fillRect(st.x - 12, st.y - 12, 140, 140);
        }
      }
      ctx.globalCompositeOperation = 'source-over';
    }
    // additive glows always (sirens/fire), stronger at night
    ctx.setTransform(dpr * z, 0, 0, dpr * z, dpr * (W / 2 - cam.x * z), dpr * (H / 2 - cam.y * z));
    ctx.globalCompositeOperation = 'lighter';
    for (const c of G.traffic) if (inView(c.rx, c.ry) && (night > 0.05 || c.siren)) D.vehicleGlow(ctx, c.kind, c.rx, c.ry, c.ang, t + c.tile * 0.13, c.siren, night);
    if (G.mode === 'shift') {
      for (const u of G.units) if (u.state !== 'idle' && inView(u.rx, u.ry)) (u.heli ? D.vehicleGlow(ctx, 'M', u.rx, u.ry - 5, u.ang, t + u.id, u.siren, 0) : D.vehicleGlow(ctx, u.type, u.rx, u.ry, u.ang, t + u.id * 0.37, u.siren || u.state === 'onscene', u.state === 'onscene' ? 0 : night));
      for (const inc of G.shift.incidents) {
        if (inc.state !== 'active' || !inc.needs.F || !inView(inc.x, inc.y)) continue;
        const r = 30 + Math.sin(t * 13 + inc.id) * 4;
        const g = ctx.createRadialGradient(inc.x, inc.y, 2, inc.x, inc.y, r);
        g.addColorStop(0, 'rgba(255,140,40,' + (0.35 + night * 0.4) + ')'); g.addColorStop(1, 'rgba(255,90,20,0)');
        ctx.fillStyle = g; D.circle(ctx, inc.x, inc.y, r); ctx.fill();
      }
    }
    ctx.globalCompositeOperation = 'source-over';

    // locked districts
    if (showGame) for (const d of SC.DISTRICTS) if (!G.isUnlocked(d.id)) drawLocked(ctx, d, t, G.mode === 'shift');

    // markers
    const s = markerScale();
    if (G.mode === 'shift' && G.shift) {
      for (const c of G.shift.calls) {
        if (!inView(c.spot.x, c.spot.y)) continue;
        const talking = c.state === 'talking';
        const p = (t * 1.4 + c.id * 0.3) % 1;
        ctx.strokeStyle = talking ? 'rgba(255,212,92,' + (1 - p) + ')' : 'rgba(255,255,255,' + 0.8 * (1 - p) + ')';
        ctx.lineWidth = 2 * s;
        D.circle(ctx, c.spot.x, c.spot.y, (6 + p * 18) * s); ctx.stroke();
        ctx.fillStyle = talking ? '#ffd45c' : 'rgba(255,255,255,0.92)';
        D.circle(ctx, c.spot.x, c.spot.y, 8 * s); ctx.fill();
        SC.drawIcon(ctx, c.state === 'op' ? 'headset' : 'phone', c.spot.x, c.spot.y, 10 * s, '#1b2440');
      }
      for (const inc of G.shift.incidents) {
        if (!inView(inc.x, inc.y)) continue;
        drawIncident(ctx, inc, s, t);
      }
      // selected unit route preview
      if (G.selected && G.selected.kind === 'inc') {
        const inc = G.selected.inc;
        ctx.setLineDash([6, 6]); ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(255,255,255,0.65)';
        for (const u of inc.units) {
          if (u.state !== 'enroute' || !u.path) continue;
          ctx.beginPath(); ctx.moveTo(u.x, u.y);
          for (let i = u.pi; i < u.path.length; i++) ctx.lineTo(City.cx(u.path[i]), City.cy(u.path[i]));
          ctx.stroke();
        }
        ctx.setLineDash([]);
      }
    }
    // floats
    for (const f of G.floats) {
      const a = f.t < 0.2 ? f.t / 0.2 : 1 - Math.max(0, (f.t - f.life * 0.6) / (f.life * 0.4));
      const sz = (f.big ? 15 : 12.5) * s;
      ctx.font = '800 ' + sz.toFixed(1) + 'px ' + FONT;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.globalAlpha = Math.max(0, a);
      ctx.lineWidth = 3.5 * s; ctx.strokeStyle = 'rgba(8,12,28,0.85)';
      ctx.strokeText(f.text, f.x, f.y);
      ctx.fillStyle = f.color; ctx.fillText(f.text, f.x, f.y);
      ctx.globalAlpha = 1;
    }
  };
  const FONT = '"Segoe UI", system-ui, -apple-system, Roboto, sans-serif';

  function drawIncident(ctx, inc, s, t) {
    const cat = SC.CAT[inc.cat];
    let a = 1;
    if (inc.state === 'done' || inc.state === 'failed') a = Math.max(0, 1 - inc.fade / 2);
    ctx.globalAlpha = a;
    const sel = G.selected && G.selected.inc === inc;
    if (inc.state === 'done') {
      const by = D.marker(ctx, inc.x, inc.y - inc.fade * 10, s, '#2fd27a', 'check', null, null, t, false);
    } else if (inc.state === 'failed') {
      D.marker(ctx, inc.x, inc.y, s, '#ff4d6d', 'close', null, null, t, false);
    } else {
      const tf = inc.state === 'active' ? 1 - inc.t / inc.deadline : null;
      const pf = inc.state === 'working' ? inc.work / inc.workMax : null;
      let by;
      if (inc.major) {
        // dramatic danger zone + bigger marker + stage pill
        const p = (t * 0.6) % 1;
        ctx.fillStyle = 'rgba(255,51,85,' + (0.10 + 0.06 * Math.sin(t * 4)) + ')';
        D.circle(ctx, inc.x, inc.y, 62); ctx.fill();
        ctx.strokeStyle = 'rgba(255,51,85,' + 0.7 * (1 - p) + ')'; ctx.lineWidth = 3;
        D.circle(ctx, inc.x, inc.y, 30 + p * 60); ctx.stroke();
        by = D.marker(ctx, inc.x, inc.y, s * 1.3, '#ff3355', 'alert', tf, pf, t + inc.id * 0.2, sel);
        const label = 'MAJOR · ' + (inc.stage + 1) + '/' + inc.stages.length;
        ctx.font = '900 ' + (10 * s).toFixed(1) + 'px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        const tw = ctx.measureText(label).width + 12 * s;
        ctx.fillStyle = '#ff3355'; D.rr(ctx, inc.x - tw / 2, by - 36 * s, tw, 15 * s, 7.5 * s); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.fillText(label, inc.x, by - 28.5 * s);
      } else by = D.marker(ctx, inc.x, inc.y, s, cat.color, cat.icon, tf, pf, t + inc.id * 0.2, sel);
      // backup bubble
      const miss = inc.state === 'active' ? SC.SVC_KEYS.filter((k) => inc.revealed[k] && (inc.needs[k] || 0) > G.committed(inc, k)) : [];
      if (miss.length) {
        const bx = inc.x + 18 * s, bby = by - 16 * s;
        const bounce = Math.abs(Math.sin(t * 5)) * 3 * s;
        ctx.fillStyle = '#ff4d6d';
        D.rr(ctx, bx - 4 * s, bby - 9 * s - bounce, (miss.length * 15 + 6) * s, 18 * s, 9 * s); ctx.fill();
        miss.forEach((k, i) => SC.drawIcon(ctx, SC.SERVICES[k].icon, bx + (5 + i * 15) * s, bby - bounce, 11 * s, '#fff'));
      }
      // unit status pips
      const keys = SC.SVC_KEYS.filter((k) => inc.needs[k] || inc.units.some((u) => u.type === k));
      if (inc.state === 'active' && !inc.prank) {
        let px = inc.x - ((keys.length - 1) * 11 * s) / 2;
        for (const k of keys) {
          const ok = inc.onScene[k] >= (inc.needs[k] || 0) && inc.needs[k];
          const coming = inc.units.some((u) => u.type === k && u.state === 'enroute');
          ctx.fillStyle = ok ? SC.SERVICES[k].color : coming ? U.rgba(SC.SERVICES[k].color, 0.55) : 'rgba(20,26,48,0.75)';
          D.circle(ctx, px, inc.y + 9 * s, 4.2 * s); ctx.fill();
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.2 * s; ctx.stroke();
          px += 11 * s;
        }
      }
    }
    ctx.globalAlpha = 1;
  }

  function drawLot(ctx, st, t, quiet) {
    const S = D.STATION_SIZE, x = st.x, y = st.y;
    if (quiet) {
      // subtle during shifts: an empty lot with a small "+" (tap to build)
      ctx.fillStyle = '#c9b89b'; D.rr(ctx, x, y, S, S, 6); ctx.fill();
      ctx.setLineDash([5, 4]); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1.4;
      D.rr(ctx, x + 3, y + 3, S - 6, S - 6, 5); ctx.stroke(); ctx.setLineDash([]);
      const cx = x + S / 2, cy = y + S / 2;
      ctx.fillStyle = 'rgba(255,255,255,0.75)'; D.circle(ctx, cx, cy, 11); ctx.fill();
      SC.drawIcon(ctx, 'plus', cx, cy, 14, U.shade(SC.SERVICES[st.type].color, -0.15));
      return;
    }
    ctx.fillStyle = '#cfb48c'; D.rr(ctx, x, y, S, S, 6); ctx.fill();
    ctx.fillStyle = 'rgba(120,90,50,0.25)';
    for (let i = 0; i < 5; i++) ctx.fillRect(x + 8, y + 16 + i * 20, S - 16, 2);
    ctx.setLineDash([5, 4]); ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1.6;
    D.rr(ctx, x + 3, y + 3, S - 6, S - 6, 5); ctx.stroke(); ctx.setLineDash([]);
    for (const [cx, cy] of [[x + 10, y + 10], [x + S - 10, y + 10], [x + 10, y + S - 10], [x + S - 10, y + S - 10]]) {
      ctx.fillStyle = '#ff7a1a'; ctx.beginPath(); ctx.moveTo(cx, cy - 5); ctx.lineTo(cx + 4, cy + 4); ctx.lineTo(cx - 4, cy + 4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.fillRect(cx - 2.4, cy, 4.8, 1.2);
    }
    const svc = SC.SERVICES[st.type];
    const pulse = 1 + Math.sin(t * 3) * 0.05;
    const cx = x + S / 2, cy = y + S / 2 - 6;
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; D.circle(ctx, cx + 2, cy + 3, 22 * pulse); ctx.fill();
    ctx.fillStyle = svc.color; D.circle(ctx, cx, cy, 22 * pulse); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke();
    SC.drawIcon(ctx, svc.icon, cx, cy, 22, '#fff');
    ctx.fillStyle = '#fff'; D.circle(ctx, cx + 16, cy - 16, 8); ctx.fill();
    SC.drawIcon(ctx, 'plus', cx + 16, cy - 16, 12, svc.color);
    ctx.font = '800 11px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const label = 'Build ' + U.money(G.stationCost(st));
    const tw = ctx.measureText(label).width + 14;
    ctx.fillStyle = 'rgba(12,18,36,0.85)'; D.rr(ctx, cx - tw / 2, y + S - 32, tw, 18, 9); ctx.fill();
    ctx.fillStyle = G.profile.money >= G.stationCost(st) ? '#ffd45c' : '#c7cbe0';
    ctx.fillText(label, cx, y + S - 23);
  }

  function drawLocked(ctx, d, t, quiet) {
    const r = City.districtRect(d);
    if (quiet) {
      // soft fog + small name during shifts
      ctx.fillStyle = 'rgba(10,14,30,0.62)';
      ctx.fillRect(r.x, r.y, r.w, r.h);
      const s = U.clamp(1.1 / V.cam.z, 1, 3.2);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = '800 ' + (15 * s).toFixed(1) + 'px ' + FONT;
      ctx.fillStyle = 'rgba(220,228,255,0.35)';
      SC.drawIcon(ctx, 'lock', r.x + r.w / 2, r.y + r.h / 2 - 18 * s, 18 * s, 'rgba(220,228,255,0.35)');
      ctx.fillText(d.name.toUpperCase(), r.x + r.w / 2, r.y + r.h / 2 + 4 * s);
      return;
    }
    ctx.fillStyle = 'rgba(8,12,28,0.62)';
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.save();
    ctx.fillStyle = hatch; ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 3; ctx.setLineDash([14, 10]);
    ctx.strokeRect(r.x + 6, r.y + 6, r.w - 12, r.h - 12); ctx.setLineDash([]);
    const s = U.clamp(1.1 / V.cam.z, 1, 3.2);
    const cx = r.x + r.w / 2, cy = r.y + r.h / 2;
    const can = G.canUnlock(d);
    const w = 190 * s, h = 92 * s;
    ctx.fillStyle = 'rgba(14,20,40,0.92)'; D.rr(ctx, cx - w / 2, cy - h / 2, w, h, 16 * s); ctx.fill();
    ctx.strokeStyle = can ? 'rgba(255,212,92,0.7)' : 'rgba(255,255,255,0.15)'; ctx.lineWidth = 2 * s; ctx.stroke();
    SC.drawIcon(ctx, 'lock', cx, cy - 22 * s, 22 * s, can ? '#ffd45c' : '#8b95b5');
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#eef2ff'; ctx.font = '800 ' + (17 * s).toFixed(1) + 'px ' + FONT;
    ctx.fillText(d.name.toUpperCase(), cx, cy + 4 * s);
    ctx.font = '700 ' + (12 * s).toFixed(1) + 'px ' + FONT;
    ctx.fillStyle = can ? '#ffd45c' : '#8b95b5';
    ctx.fillText(can ? 'Unlock at HQ · ' + U.money(d.cost) : 'Unlock a neighbouring district first', cx, cy + 26 * s);
  }

  V.hitTest = hitTest;
})();

;
/* js/ui.js */
/* Siren City — DOM user interface */
(function () {
  const U = SC.util, G = SC.Game, V = SC.View, A = SC.Audio, K = SC.SVC_KEYS;
  const $ = U.$, $$ = U.$$;
  const UI = (SC.UI = {});
  const els = {};
  const callEls = new Map();
  const incEls = new Map();
  let hqTab = 'fleet';
  let lastReport = null;

  /* ---------------- helpers ---------------- */
  const SCREENS = ['scrLoading', 'scrMenu', 'scrHQ', 'scrReport', 'scrPause', 'scrFail', 'modal'];
  UI.show = function (id) {
    for (const s of SCREENS) $('#' + s).classList.toggle('active', s === id);
  };
  UI.hideScreen = function (id) { $('#' + id).classList.remove('active'); };
  UI.showHUD = function (v) { els.hud.classList.toggle('hidden', !v); UI.updateInsets(); };
  const initials = (n) => n.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase();
  const hue = (s) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
  const plain = (t) => t.replace(/\{([^|}]+)\|[pfmx]\}/g, '$1');
  const catColor = (cat) => SC.CAT[cat].color;
  function btnSound(e) { if (e.target.closest('button')) A.play('click'); }

  UI.updateInsets = function () {
    const ins = V.insets;
    ins.l = ins.t = ins.r = ins.b = 0;
    if (els.hud.classList.contains('hidden')) return;
    const tb = els.topbar.getBoundingClientRect();
    const sp = els.side.getBoundingClientRect();
    ins.t = tb.bottom;
    if (sp.width > window.innerWidth * 0.8) ins.b = window.innerHeight - sp.top;
    else ins.r = window.innerWidth - sp.left;
    if (!els.console.classList.contains('hidden')) {
      const cr = els.console.getBoundingClientRect();
      ins.b = Math.max(ins.b, window.innerHeight - cr.top);
    }
    if (!els.popup.classList.contains('hidden')) {
      const pr = els.popup.getBoundingClientRect();
      if (pr.width < window.innerWidth * 0.6) ins.l = pr.right;
      else ins.b = Math.max(ins.b, window.innerHeight - pr.top);
    }
  };

  /* ---------------- init ---------------- */
  UI.init = function () {
    U.hydrateIcons();
    Object.assign(els, {
      hud: $('#hud'), topbar: $('#topbar'), side: $('#sidepanel'),
      day: $('#hudDay'), clock: $('#hudClock'), clockIco: $('#clockIcon'), shiftBar: $('#hudShift'),
      money: $('#hudMoney'), moneyBox: $('.tb-money'), rep: $('#hudRep'), repBox: $('.tb-rep'),
      fleet: $('#fleetBar'), callList: $('#callList'), incList: $('#incList'), callEmpty: $('#callEmpty'), incEmpty: $('#incEmpty'),
      callCount: $('#callCount'), incCount: $('#incCount'), tabCall: $('#tabCallCount'), tabInc: $('#tabIncCount'), ops: $('#opsRow'),
      console: $('#console'), csText: $('#csText'), csDispatch: $('#csDispatch'), csPrank: $('#csPrank'), csTime: $('#csTime'), csWave: $('.cs-wave'),
      popup: $('#incPopup'), toasts: $('#toasts'),
    });
    document.addEventListener('click', btnSound, true);

    // fleet bar
    els.fleet.innerHTML = K.map((k) => '<div class="fchip" data-k="' + k + '"><div class="fi ' + k + '">' + SC.icon(SC.SERVICES[k].icon) + '</div><div><b>0/0</b><small>' + SC.SERVICES[k].name + '</small></div></div>').join('');

    // side tabs (mobile)
    $$('.sp-tabs button').forEach((b) => b.addEventListener('click', () => setSideTab(b.dataset.tab)));

    // console
    $$('#console .svc').forEach((b) => {
      b.addEventListener('click', (e) => {
        const k = b.dataset.svc;
        if (e.target.classList.contains('add')) addChoice(k);
        else toggleChoice(k);
      });
    });
    els.csPrank.addEventListener('click', togglePrank);
    els.csDispatch.addEventListener('click', doDispatch);

    // top bar
    $('#btnPause').addEventListener('click', () => UI.pause());
    $('#psResume').addEventListener('click', () => UI.resume());
    $('#psQuit').addEventListener('click', () => {
      UI.modal({
        title: 'Abandon shift?', text: 'You keep the money earned so far, but you will miss the performance bonus.',
        buttons: [{ label: 'Keep working', cls: 'ghost' }, { label: 'Abandon', cls: 'primary', fn: () => { UI.hideScreen('scrPause'); G.paused = false; G.endShift(false); } }],
        keepPause: true,
      });
    });
    const syncToggles = () => {
      const p = G.profile;
      for (const [id, on] of [['#tglSound', p.settings.sound], ['#psSound', p.settings.sound], ['#tglMusic', p.settings.music], ['#psMusic', p.settings.music]]) $(id).classList.toggle('off', !on);
      $('#tglSound').innerHTML = SC.icon(p.settings.sound ? 'sound' : 'mute');
      $('#psSound').innerHTML = SC.icon(p.settings.sound ? 'sound' : 'mute') + 'Sound';
    };
    UI.syncToggles = syncToggles;
    const tSound = () => { const p = G.profile; p.settings.sound = !p.settings.sound; A.setSound(p.settings.sound); G.save(); syncToggles(); };
    const tMusic = () => { const p = G.profile; p.settings.music = !p.settings.music; A.setMusic(p.settings.music); if (p.settings.music) A.startMusic(); G.save(); syncToggles(); };
    $('#tglSound').addEventListener('click', tSound); $('#psSound').addEventListener('click', tSound);
    $('#tglMusic').addEventListener('click', tMusic); $('#psMusic').addEventListener('click', tMusic);

    // menu
    $('#btnPlay').addEventListener('click', () => { A.resume(); A.startMusic(); SC.Main.play(); });
    $('#btnNew').addEventListener('click', () => {
      UI.modal({
        title: 'Start a new career?', text: 'This erases your current progress, money and upgrades.',
        buttons: [{ label: 'Cancel', cls: 'ghost' }, { label: 'Erase & restart', cls: 'primary', fn: () => { SC.Main.newCareer(); } }],
      });
    });

    // HQ
    $$('#hqTabs button').forEach((b) => b.addEventListener('click', () => { hqTab = b.dataset.tab; renderHQ(); }));
    $('#hqStart').addEventListener('click', () => SC.Main.startShift());
    $('#hqMenu').addEventListener('click', () => SC.Main.toMenu());
    $('#hqBody').addEventListener('click', onShopClick);

    // report
    $('#rpContinue').addEventListener('click', () => SC.Main.toHQ());
    $('#rpDouble').addEventListener('click', () => {
      const b = $('#rpDouble');
      b.disabled = true;
      SC.Platform.rewardedBreak().then((ok) => {
        if (ok && lastReport) {
          const extra = G.claimDouble(lastReport);
          countUp($('#rpTotal'), lastReport.earned + lastReport.bonus, lastReport.earned + lastReport.bonus + extra, 0.8);
          b.innerHTML = SC.icon('check') + '<b>EARNINGS DOUBLED!</b><small>+' + U.money(extra) + '</small>';
          A.play('cash'); A.play('success');
        } else { b.disabled = false; UI.toast({ kind: 'info', icon: 'film', text: 'Ad not available right now — try again later.' }); }
      });
    });

    // fail
    $('#flRevive').addEventListener('click', () => {
      const b = $('#flRevive'); b.disabled = true;
      SC.Platform.rewardedBreak().then((ok) => {
        b.disabled = false;
        if (ok) { UI.hideScreen('scrFail'); G.secondChance(); UI.toast({ kind: 'good', icon: 'shield', text: 'Second chance! The city believes in you.' }); }
        else UI.toast({ kind: 'info', icon: 'film', text: 'Ad not available right now.' });
      });
    });
    $('#flEnd').addEventListener('click', () => { UI.hideScreen('scrFail'); G.endShift(false); });

    // keyboard
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', () => setTimeout(UI.updateInsets, 50));

    // game events
    G.on('call', addCall);
    G.on('callUpdate', updateCallEl);
    G.on('answer', (c) => { updateCallEl(c); openConsole(c); });
    G.on('callDone', removeCall);
    G.on('incident', addInc);
    G.on('incUpdate', updateIncEl);
    G.on('incList', pruneIncs);
    G.on('toast', UI.toast);
    G.on('money', () => { els.money.textContent = U.fmt(G.profile.money); els.moneyBox.classList.remove('bump'); void els.moneyBox.offsetWidth; els.moneyBox.classList.add('bump'); if ($('#scrHQ').classList.contains('active')) renderHQ(); });
    G.on('rep', (d) => { if (d < 0) { els.repBox.classList.remove('hit'); void els.repBox.offsetWidth; els.repBox.classList.add('hit'); } });
    G.on('tap', onTap);
    G.on('shiftStart', onShiftStart);
    G.on('shiftEnd', onShiftEnd);
    G.on('shiftFailed', () => { closeConsole(); $('#flRevive').classList.toggle('hidden', G.shift.secondChance || !SC.Platform.adsAvailable); UI.show('scrFail'); A.play('fail'); });
    G.on('backup', (inc) => { if (G.selected && G.selected.inc === inc) renderPopup(); });
    G.on('stationBuilt', () => renderFleet());
    G.on('goal', (g) => {
      UI.toast({ kind: 'good', icon: 'star', text: '<b>Goal complete!</b> ' + g.text + ' · +' + U.money(g.reward) });
      renderGoals(true);
    });
    G.on('goalFailed', (g) => { UI.toast({ kind: 'bad', icon: g.icon, text: 'Goal failed: ' + g.text }); renderGoals(true); });
    G.on('major', (inc) => {
      const auto = els.console.classList.contains('hidden');
      // when the details panel opens automatically, keep the alert short
      UI.toast({ kind: 'major', icon: 'alert', text: '<b>MAJOR INCIDENT: ' + inc.title + '</b>' + (auto ? '' : ' — tap to respond. Needs ' + G.needsText(inc.needs) + '.'), inc, ms: auto ? 3500 : 6000 });
      if (auto) UI.select(inc, true);
    });
  };

  function setSideTab(tab) {
    $$('.sp-tabs button').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
    $$('.sp-sec').forEach((s) => s.classList.toggle('active', s.dataset.sec === tab));
  }

  /* ---------------- keyboard ---------------- */
  function onKey(e) {
    const k = e.key;
    if ([' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(k)) e.preventDefault();
    if (G.mode !== 'shift') {
      if (k === 'Enter' && $('#scrMenu').classList.contains('active')) $('#btnPlay').click();
      return;
    }
    if (k === 'Escape' || k === 'p' || k === 'P') {
      if (G.selected) { UI.deselect(); return; }
      if ($('#scrPause').classList.contains('active')) UI.resume(); else if (!G.paused) UI.pause();
      return;
    }
    if (G.paused) return;
    if (!els.console.classList.contains('hidden')) {
      if (k === '1' || k === '2' || k === '3' || k === '!' || k === '@' || k === '#') {
        const key = K['123!@#'.indexOf(k) % 3];
        if (e.shiftKey) addChoice(key); else toggleChoice(key);
      } else if (k === 'x' || k === 'X' || k === '0') togglePrank();
      else if (k === 'Enter' || k === ' ') doDispatch();
      return;
    }
    if (k === ' ' || k === 'Enter') G.answerNext();
    const pan = 60 / V.cam.z;
    if (k === 'ArrowLeft' || k === 'a') V.cam.x -= pan;
    if (k === 'ArrowRight' || k === 'd') V.cam.x += pan;
    if (k === 'ArrowUp' || k === 'w') V.cam.y -= pan;
    if (k === 'ArrowDown' || k === 's') V.cam.y += pan;
    if (k === '+' || k === '=') V.zoomAt(innerWidth / 2, innerHeight / 2, 1.2);
    if (k === '-') V.zoomAt(innerWidth / 2, innerHeight / 2, 1 / 1.2);
  }

  /* ---------------- pause ---------------- */
  UI.pause = function () {
    if (G.mode !== 'shift' || G.paused) return;
    G.paused = true;
    SC.Platform.gameplayStop();
    UI.syncToggles();
    UI.show('scrPause');
  };
  UI.resume = function () {
    UI.hideScreen('scrPause');
    G.paused = false;
    SC.Platform.gameplayStart();
  };

  /* ---------------- modal ---------------- */
  UI.modal = function (o) {
    const card = $('#modalCard');
    const wasPaused = G.paused;
    if (G.mode === 'shift' && !o.keepPause) G.paused = true;
    card.innerHTML = (o.icon ? '<div class="fail-ico" style="background:' + (o.iconBg || 'rgba(255,201,74,.18)') + ';color:' + (o.iconColor || 'var(--gold)') + '">' + SC.icon(o.icon) + '</div>' : '') +
      '<h2>' + o.title + '</h2>' + (o.text ? '<p>' + o.text + '</p>' : '') + (o.html || '') + '<div class="row"></div>';
    const row = card.querySelector('.row');
    for (const b of o.buttons) {
      const btn = U.el('button', 'btn ' + (b.cls || 'ghost'), b.label);
      if (b.disabled) btn.disabled = true;
      btn.addEventListener('click', () => {
        $('#modal').classList.remove('active');
        if (G.mode === 'shift' && !o.keepPause) G.paused = wasPaused;
        if (b.fn) b.fn();
      });
      row.appendChild(btn);
    }
    $('#modal').classList.add('active');
  };

  /* ---------------- toasts ---------------- */
  UI.toast = function (o) {
    const t = U.el('div', 'toast ' + (o.kind || 'info'), '<div class="ti">' + SC.icon(o.icon || 'alert') + '</div><div>' + o.text + '</div>');
    if (o.inc) { t.style.cursor = 'pointer'; t.addEventListener('click', () => UI.select(o.inc, true)); }
    els.toasts.appendChild(t);
    while (els.toasts.children.length > 2) els.toasts.firstChild.remove();
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 320); }, o.ms || 3400);
  };

  /* ---------------- calls ---------------- */
  function addCall(c) {
    const d = SC.DISTRICTS[c.district];
    const el = U.el('div', 'call');
    el.innerHTML = '<div class="ph">' + SC.icon('phone') + '</div>' +
      '<div class="who"><b>' + c.caller + '</b><span><i class="dtag">' + d.name + '</i><em>' + c.address + '</em></span></div>' +
      '<button class="ans">ANSWER</button><div class="pat"><i></i></div>';
    el.querySelector('.ans').addEventListener('click', (e) => { e.stopPropagation(); A.resume(); G.answerCall(c); });
    el.addEventListener('click', () => V.focus(c.spot.x, c.spot.y, Math.max(V.cam.z, 1.1)));
    el._bar = el.querySelector('.pat i');
    el._sub = el.querySelector('.who em');
    els.callList.appendChild(el);
    callEls.set(c, el);
    refreshCounts();
    if (window.innerWidth < 760 || innerHeight > innerWidth) setSideTab('calls');
    G.emit('callEl', { call: c, el });
  }
  function updateCallEl(c) {
    const el = callEls.get(c);
    if (!el) return;
    el.classList.toggle('op-handling', c.state === 'op');
    el.classList.toggle('talking', c.state === 'talking');
    if (c.state === 'op') el._sub.textContent = c.op.name + ' is handling this call…';
    if (c.state === 'talking') el._sub.textContent = 'On the line with you';
  }
  function removeCall(c) {
    const el = callEls.get(c);
    if (el) { el.remove(); callEls.delete(c); }
    if (G.activeCall === null && !els.console.classList.contains('hidden') && csCall === c) closeConsole();
    refreshCounts();
  }
  function refreshCounts() {
    const nc = callEls.size;
    const ni = G.shift ? G.shift.incidents.filter((i) => i.state === 'active' || i.state === 'working').length : 0;
    els.callCount.textContent = nc; els.tabCall.textContent = nc;
    els.incCount.textContent = ni; els.tabInc.textContent = ni;
    els.callCount.classList.toggle('hot', nc > 0); els.tabCall.classList.toggle('hot', nc > 0);
    els.callEmpty.classList.toggle('hidden', nc > 0);
    els.incEmpty.classList.toggle('hidden', incEls.size > 0);
  }

  /* ---------------- incidents ---------------- */
  function addInc(inc) {
    const el = U.el('div', 'inc');
    el.innerHTML = '<div class="ci" style="background:' + catColor(inc.cat) + '">' + SC.icon(SC.CAT[inc.cat].icon) + '</div>' +
      '<div class="tt"><b>' + inc.title + '</b><span></span></div><div class="st"></div><div class="tbar"><i></i></div>';
    el.addEventListener('click', () => UI.select(inc, true));
    el._bar = el.querySelector('.tbar i');
    el._sub = el.querySelector('.tt span');
    el._st = el.querySelector('.st');
    els.incList.prepend(el);
    incEls.set(inc, el);
    updateIncEl(inc);
    refreshCounts();
  }
  function incStatus(inc) {
    if (inc.state === 'done') return inc.prank ? 'False alarm' : 'Resolved';
    if (inc.state === 'failed') return 'Failed';
    if (inc.state === 'working') return 'Crew working on scene…';
    if (inc.prank) return 'Units en route…';
    if (inc.major) {
      const st = 'Stage ' + (inc.stage + 1) + '/' + inc.stages.length + ' · ' + inc.stages[inc.stage].label;
      const mm = K.filter((k) => (inc.needs[k] || 0) > G.committed(inc, k));
      return mm.length ? '⚠ ' + st + ' — send ' + mm.map((k) => SC.SERVICES[k].name).join(' + ') : st;
    }
    const miss = K.filter((k) => inc.revealed[k] && (inc.needs[k] || 0) > G.committed(inc, k));
    if (miss.length) return '⚠ Backup needed: ' + miss.map((k) => SC.SERVICES[k].name).join(' + ');
    if (K.some((k) => inc.pending[k])) return 'Waiting for a free unit…';
    if (inc.units.some((u) => u.state === 'enroute')) return 'Units en route';
    if (inc.units.some((u) => u.state === 'onscene')) return 'Assessing the scene…';
    return 'No units assigned';
  }
  function pipsHTML(inc) {
    const keys = K.filter((k) => inc.needs[k] || inc.units.some((u) => u.type === k) || inc.pending[k]);
    return keys.map((k) => {
      const need = inc.needs[k] || 0;
      let cls = '';
      const enr = inc.units.filter((u) => u.type === k && u.state === 'enroute').length;
      if (need && inc.onScene[k] >= need) cls = 'on';
      else if (inc.revealed[k] && need > G.committed(inc, k)) cls = 'miss';
      else if (enr) cls = 'go';
      else if (inc.pending[k]) cls = 'wait';
      return '<div class="upip ' + k + ' ' + cls + '">' + SC.icon(SC.SERVICES[k].icon) + (need > 1 ? '<em>×' + need + '</em>' : '') + '</div>';
    }).join('');
  }
  function updateIncEl(inc) {
    const el = incEls.get(inc);
    if (!el) return;
    el.className = 'inc ' + inc.state + (inc.major ? ' major' : '') + (G.selected && G.selected.inc === inc ? ' sel' : '');
    el._sub.textContent = incStatus(inc);
    el._st.innerHTML = inc.prank ? '' : pipsHTML(inc);
    refreshCounts();
    if (G.selected && G.selected.inc === inc) renderPopup();
  }
  function pruneIncs() {
    for (const [inc, el] of incEls) if (!G.shift.incidents.includes(inc)) { el.remove(); incEls.delete(inc); if (G.selected && G.selected.inc === inc) UI.deselect(); }
    refreshCounts();
  }

  /* ---------------- selection & popup ---------------- */
  UI.select = function (inc, focus) {
    if (!inc || inc.state === 'done' || inc.state === 'failed') return;
    G.selected = { kind: 'inc', inc };
    for (const [i, el] of incEls) el.classList.toggle('sel', i === inc);
    renderPopup();
    els.popup.classList.remove('hidden');
    UI.updateInsets();
    if (focus) V.focus(inc.x, inc.y, Math.max(V.cam.z, 1.15));
    G.emit('selected', inc);
  };
  UI.deselect = function () {
    G.selected = null;
    els.popup.classList.add('hidden');
    for (const [, el] of incEls) el.classList.remove('sel');
    UI.updateInsets();
  };
  function renderPopup() {
    if (!G.selected) return;
    const inc = G.selected.inc;
    const d = SC.DISTRICTS[inc.district];
    const unitRows = inc.units.map((u) => {
      const name = SC.SERVICES[u.type].unit;
      let s = u.state === 'onscene' ? 'On scene' : 'En route · <span class="eta" data-u="' + u.id + '"></span>';
      return '<div class="ip-u" style="color:' + SC.SERVICES[u.type].color + '">' + SC.icon(SC.SERVICES[u.type].icon) + '<span style="color:var(--text)">' + name + '</span><span class="s">' + s + '</span></div>';
    });
    for (const k of K) for (let i = 0; i < inc.pending[k]; i++) unitRows.push('<div class="ip-u" style="color:' + SC.SERVICES[k].color + '">' + SC.icon(SC.SERVICES[k].icon) + '<span style="color:var(--text)">' + SC.SERVICES[k].unit + '</span><span class="s">Waiting for a free unit</span></div>');
    const miss = K.filter((k) => inc.revealed[k] && (inc.needs[k] || 0) > G.committed(inc, k));
    const canSend = inc.state === 'active';
    els.popup.innerHTML =
      '<div class="ip-head"><div class="ci" style="background:' + catColor(inc.cat) + '">' + SC.icon(SC.CAT[inc.cat].icon) + '</div><div><b>' + inc.title + '</b><span>' + inc.call.address + ' · ' + d.name + '</span></div><button class="icon-btn ip-close">' + SC.icon('close') + '</button></div>' +
      '<div class="ip-quote">“' + plain(inc.call.text) + '”</div>' +
      (inc.major ? '<div class="ip-stage"><span>STAGE ' + (inc.stage + 1) + '/' + inc.stages.length + '</span><b>' + inc.stages[inc.stage].label + '</b><div class="ip-needs">' +
        K.filter((k) => inc.needs[k]).map((k) => '<em style="background:' + SC.SERVICES[k].color + '">' + SC.icon(SC.SERVICES[k].icon) + inc.onScene[k] + '/' + inc.needs[k] + '</em>').join('') + '</div></div>' : '') +
      '<div class="ip-lbl">Units' + (inc.byOp ? ' · dispatched by ' + inc.byOp : '') + '</div><div class="ip-units">' + (unitRows.join('') || '<div class="ip-u" style="color:var(--muted)">No units assigned</div>') + '</div>' +
      (canSend ? '<div class="ip-lbl">' + (miss.length ? '⚠ Crew requests backup!' : 'Send another unit') + '</div><div class="ip-send">' +
        K.map((k) => '<button class="btn send' + k + (miss.includes(k) ? ' need' : '') + '" data-k="' + k + '">' + SC.icon(SC.SERVICES[k].icon) + SC.SERVICES[k].name + ' <small>(' + G.available(k) + ')</small></button>').join('') + '</div>' : '');
    els.popup.querySelector('.ip-close').addEventListener('click', UI.deselect);
    els.popup.querySelectorAll('.ip-send button').forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.k;
      const ok = G.requestUnit(inc, k);
      A.play(ok ? 'dispatch' : 'alert');
      if (!ok) UI.toast({ kind: 'warn', icon: SC.SERVICES[k].icon, text: 'No free ' + SC.SERVICES[k].unit.toLowerCase() + ' — it will be sent as soon as one is free.' });
      G.emit('sentMore', { inc, k });
      renderPopup();
    }));
    positionPopup();
  }
  function positionPopup() { /* docked via CSS */ }

  /* ---------------- console ---------------- */
  let csCall = null, csChoice = { P: 0, F: 0, M: 0 }, csPrankOn = false, csWords = [], csShown = 0, csAcc = 0, csTalk = 0;
  function openConsole(c) {
    csCall = c; csChoice = { P: 0, F: 0, M: 0 }; csPrankOn = false; csShown = 0; csAcc = 0; csTalk = 0;
    const d = SC.DISTRICTS[c.district];
    const av = $('#csAvatar');
    av.textContent = initials(c.caller);
    const h = hue(c.caller);
    av.style.background = 'linear-gradient(160deg,hsl(' + h + ',75%,62%),hsl(' + ((h + 40) % 360) + ',65%,45%))';
    $('#csName').textContent = c.caller;
    $('#csAddr em').textContent = c.address + ' · ' + d.name;
    // tokenize
    const html = [];
    const re = /\{([^|}]+)\|([pfmx])\}|([^{]+)/g;
    let m;
    while ((m = re.exec(c.text))) {
      if (m[1]) html.push('<span class="kw kw-' + m[2] + '">' + m[1].split(' ').map((w) => '<span class="w">' + w + '</span>').join(' ') + '</span>');
      else html.push(m[3].split(/(\s+)/).map((w) => (w.trim() ? '<span class="w">' + w + '</span>' : w)).join(''));
    }
    els.csText.innerHTML = '“' + html.join('') + '”';
    csWords = $$('.w', els.csText);
    els.console.classList.toggle('hl', G.highlightKeywords() || c.tutorial);
    els.csWave.classList.remove('quiet');
    syncConsole();
    els.console.classList.remove('hidden');
    UI.updateInsets();
    V.focus(c.spot.x, c.spot.y, Math.max(V.cam.z, 1.1), 0.7);
    UI.deselect();
  }
  function closeConsole() {
    els.console.classList.add('hidden');
    csCall = null;
    UI.updateInsets();
  }
  UI.closeConsole = closeConsole;
  function syncConsole() {
    let total = 0;
    $$('#console .svc').forEach((b) => {
      const k = b.dataset.svc, n = csChoice[k];
      total += n;
      b.classList.toggle('on', n > 0);
      b.classList.toggle('multi', n > 1);
      b.querySelector('.cnt').textContent = '×' + n;
      const av = G.available(k);
      const sm = b.querySelector('.avail');
      sm.textContent = av + ' ready';
      sm.classList.toggle('zero', av === 0);
    });
    els.csPrank.classList.toggle('on', csPrankOn);
    els.csDispatch.disabled = !(total > 0 || csPrankOn);
    els.csDispatch.classList.toggle('prankmode', csPrankOn);
    els.csDispatch.innerHTML = csPrankOn ? SC.icon('ban') + 'DISMISS CALL<kbd>&#9166;</kbd>' : SC.icon('siren') + 'DISPATCH<kbd>&#9166;</kbd>';
  }
  function toggleChoice(k) {
    if (!csCall) return;
    csPrankOn = false;
    csChoice[k] = csChoice[k] ? 0 : 1;
    A.play(csChoice[k] ? 'toggleOn' : 'toggleOff');
    syncConsole();
    G.emit('toggle', { k, on: csChoice[k] > 0, choice: csChoice });
  }
  function addChoice(k) {
    if (!csCall) return;
    csPrankOn = false;
    csChoice[k] = Math.min(3, csChoice[k] + 1);
    A.play('toggleOn');
    syncConsole();
    G.emit('toggle', { k, on: true, choice: csChoice });
  }
  function togglePrank() {
    if (!csCall) return;
    csPrankOn = !csPrankOn;
    if (csPrankOn) csChoice = { P: 0, F: 0, M: 0 };
    A.play(csPrankOn ? 'toggleOn' : 'toggleOff');
    syncConsole();
    G.emit('toggle', { prank: csPrankOn, choice: csChoice });
  }
  function doDispatch() {
    if (!csCall || els.csDispatch.disabled) return;
    const choice = csPrankOn ? {} : { ...csChoice };
    if (SC.Tutorial.active && !SC.Tutorial.allowDispatch(csCall, choice)) {
      els.console.classList.remove('shake'); void els.console.offsetWidth;
      A.play('deny');
      return;
    }
    const c = csCall;
    closeConsole();
    G.submitCall(c, choice);
  }

  /* ---------------- tap on map ---------------- */
  function onTap(h) {
    if (G.mode !== 'shift' || G.paused) return;
    if (!h) { if (G.selected) UI.deselect(); return; }
    if (h.kind === 'inc') UI.select(h.inc, false);
    else if (h.kind === 'call') { if (h.call.state === 'ringing') G.answerCall(h.call); }
    else if (h.kind === 'lot') UI.openBuild(h.st);
    else if (h.kind === 'station') {
      const n = G.units.filter((u) => u.station === h.st && u.state === 'idle').length;
      UI.toast({ kind: 'info', icon: SC.SERVICES[h.st.type].icon, text: SC.SERVICES[h.st.type].name + ' station · ' + SC.DISTRICTS[h.st.district].name + ' — ' + n + ' unit' + (n === 1 ? '' : 's') + ' parked.' });
    } else if (h.kind === 'locked') UI.toast({ kind: 'info', icon: 'lock', text: h.d.name + ' is locked. Unlock it at Headquarters between shifts.' });
  }
  UI.openBuild = function (st) {
    const svc = SC.SERVICES[st.type];
    const cost = G.stationCost(st);
    UI.modal({
      icon: svc.icon, iconBg: U.rgba(svc.color, 0.2), iconColor: svc.color,
      title: 'Build ' + svc.name + ' Station', text: 'In <b>' + SC.DISTRICTS[st.district].name + '</b>. Comes with a free ' + svc.unit.toLowerCase() + ' and cuts response times in this area.',
      buttons: [{ label: 'Not now', cls: 'ghost' }, { label: 'Build · ' + U.money(cost), cls: 'primary', disabled: G.profile.money < cost, fn: () => { if (G.buildStation(st)) { renderHQ(); } } }],
    });
  };

  /* ---------------- per-frame HUD ---------------- */
  let acc = 0;
  UI.frame = function (dt) {
    if (G.mode !== 'shift' || !G.shift) return;
    const s = G.shift;
    // clock
    const h = G.clockHours();
    const hh = Math.floor(h) % 24, mm = Math.floor((h % 1) * 60 / 10) * 10;
    els.clock.textContent = String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
    els.shiftBar.style.width = (100 * s.t / s.len).toFixed(1) + '%';
    const night = G.nightness() > 0.5;
    if (els.clockIco._n !== night) { els.clockIco._n = night; els.clockIco.innerHTML = SC.icon(night ? 'moon' : 'sun'); els.clockIco.classList.toggle('night', night); }
    els.rep.style.width = s.rep + '%';
    els.repBox.classList.toggle('mid', s.rep < 60 && s.rep >= 30);
    els.repBox.classList.toggle('low', s.rep < 30);
    // call bars
    for (const [c, el] of callEls) {
      let f;
      if (c.state === 'op') f = c.opT / 4.5;
      else if (c.state === 'talking') f = 1;
      else f = 1 - c.ring / c.ringMax;
      el._bar.style.transform = 'scaleX(' + U.clamp(f, 0, 1).toFixed(3) + ')';
      if (c.state === 'ringing') {
        el._bar.style.background = f > 0.5 ? 'var(--ok)' : f > 0.25 ? 'var(--gold)' : 'var(--danger)';
        el.classList.toggle('urgent', f < 0.3);
      }
      if (!el._ans) el._ans = el.querySelector('.ans');
      el._ans.disabled = !!G.activeCall;
    }
    for (const [inc, el] of incEls) {
      let f = 1;
      if (inc.state === 'active') f = 1 - inc.t / inc.deadline;
      else if (inc.state === 'working') f = inc.work / inc.workMax;
      el._bar.style.transform = 'scaleX(' + U.clamp(f, 0, 1).toFixed(3) + ')';
      if (inc.state === 'active') el._bar.style.background = f > 0.5 ? 'var(--ok)' : f > 0.25 ? 'var(--gold)' : 'var(--danger)';
    }
    // console typing
    if (csCall) {
      csAcc += dt * 26;
      while (csShown < csWords.length && csAcc >= 1) { csWords[csShown++].classList.add('on'); csAcc -= 1; }
      if (csShown >= csWords.length) { csTalk += dt; if (csTalk > 1.2) els.csWave.classList.add('quiet'); }
      csCall._talkT = (csCall._talkT || 0) + dt;
      els.csTime.textContent = U.fmtTime(csCall._talkT);
    }
    acc += dt;
    if (acc > 0.25) {
      acc = 0;
      renderFleet();
      renderGoals();
      if (csCall) syncAvail();
      if (G.selected) {
        $$('.eta', els.popup).forEach((e) => {
          const u = G.units.find((x) => x.id === +e.dataset.u);
          if (u && u.path) e.textContent = Math.max(1, Math.ceil(((u.path.length - u.pi) * SC.TILE) / (G.speed() * 1.15))) + 's';
        });
      }
    }
    if (G.selected) positionPopup();
  };
  function syncAvail() {
    $$('#console .svc').forEach((b) => {
      const av = G.available(b.dataset.svc);
      const sm = b.querySelector('.avail');
      sm.textContent = av + ' ready'; sm.classList.toggle('zero', av === 0);
    });
  }
  function renderFleet() {
    if (!G.shift) return;
    for (const k of K) {
      const tot = G.units.filter((u) => u.type === k).length, av = G.available(k);
      const chip = els.fleet.querySelector('[data-k="' + k + '"]');
      chip.querySelector('b').textContent = av + '/' + tot;
      chip.classList.toggle('none', av === 0);
    }
    const ops = G.shift.ops;
    const html = ops.map((o) => '<div class="op' + (o.call ? ' busy' : '') + '"><div class="av" style="background:' + o.color + '">' + o.name[0] + '</div>' + o.name + (o.call ? ' · on call' : ' · ready') + '</div>').join('');
    if (els.ops._h !== html) { els.ops._h = html; els.ops.innerHTML = html; }
  }

  /* ---------------- shift start / end ---------------- */
  function onShiftStart() {
    els.callList.innerHTML = ''; els.incList.innerHTML = '';
    callEls.clear(); incEls.clear();
    closeConsole(); UI.deselect();
    els.day.textContent = G.profile.day;
    els.money.textContent = U.fmt(G.profile.money);
    els.ops._h = null;
    refreshCounts();
    renderFleet();
    renderGoals();
    setSideTab('calls');
    const gs = $('.sp-goals'); gs.classList.remove('flash'); void gs.offsetWidth; gs.classList.add('flash');
  }
  function renderGoals(force) {
    const s = G.shift;
    if (!s || !s.goals) return;
    const list = $('#goalList');
    if (force || list.children.length !== s.goals.length) {
      list.innerHTML = s.goals.map((g, i) => '<div class="goal" data-i="' + i + '"><div class="gi">' + SC.icon(g.icon) + '</div><div class="gt"><b>' + g.text + '</b><div class="gbar"><i></i></div></div><span class="gv"></span></div>').join('');
    }
    let done = 0;
    s.goals.forEach((g, i) => {
      const el = list.children[i];
      const pr = G.goalProgress(g);
      if (g.done) done++;
      el.classList.toggle('done', g.done);
      el.classList.toggle('failed', g.failed);
      el.querySelector('.gbar i').style.width = (100 * (g.done ? 1 : pr.frac)).toFixed(0) + '%';
      el.querySelector('.gv').innerHTML = g.done ? SC.icon('check') : g.failed ? SC.icon('close') : pr.label;
      if (g.done && !el._d) { el._d = true; el.querySelector('.gi').innerHTML = SC.icon('check'); }
    });
    const txt = done + '/' + s.goals.length;
    $('#goalCount').textContent = txt; $('#tabGoalCount').textContent = txt;
  }
  function onShiftEnd(r) {
    lastReport = r;
    closeConsole(); UI.deselect();
    els.toasts.innerHTML = '';
    UI.showHUD(false);
    const card = $('.report');
    card.classList.toggle('failed', !r.completed);
    $('#rpTitle').textContent = r.completed ? (r.stars === 3 ? 'OUTSTANDING SHIFT!' : 'SHIFT COMPLETE') : 'SHIFT ENDED EARLY';
    $('#rpDay').textContent = 'Day ' + r.day + ' report';
    const stars = $$('#rpStars span');
    stars.forEach((s) => s.classList.remove('on'));
    const seq = (UI._rpSeq = (UI._rpSeq || 0) + 1);
    stars.forEach((s, i) => { if (i < r.stars) setTimeout(() => { if (UI._rpSeq !== seq) return; s.classList.add('on'); A.play('star', i); }, 450 + i * 380); });
    $('#rpGoals').innerHTML = r.goals.map((g) => '<div class="' + (g.done ? 'done' : 'failed') + '"><span class="gi">' + SC.icon(g.done ? 'check' : 'close') + '</span><span class="gt">' + g.text + '</span><b>' + (g.done ? '+' + U.money(g.reward) : '—') + '</b></div>').join('');
    $('#rpGrid').innerHTML = [
      ['Resolved', r.resolved], ['Failed', r.failed], ['Missed', r.missed], ['Avg. response', r.avgResp ? r.avgResp.toFixed(1) + 's' : '—'],
    ].map(([a, b]) => '<div><span>' + a + '</span><b>' + b + '</b></div>').join('');
    const promo = $('#rpPromo');
    if (r.promos && r.promos.length) {
      const top = r.promos[r.promos.length - 1];
      const cash = r.promos.reduce((a, p) => a + (p.cash || 0), 0);
      promo.innerHTML = '<div class="promo-badge">' + SC.icon('trophy') + '</div><div><small>PROMOTED!</small><b>' + top.name + '</b><span>+' + U.money(cash) + ' · Unlocked: ' + r.promos.map((p) => p.unlock).join(', ') + '</span></div>';
      promo.classList.remove('hidden');
      setTimeout(() => { A.play('unlock'); SC.Platform.happyTime(); }, 1700);
    } else promo.classList.add('hidden');
    countUp($('#rpEarned'), 0, r.earned, 0.9);
    countUp($('#rpBonus'), 0, r.bonus, 0.9);
    countUp($('#rpTotal'), 0, r.earned + r.bonus, 1.2);
    const db = $('#rpDouble');
    db.classList.toggle('hidden', !SC.Platform.adsAvailable);
    db.disabled = r.earned + r.bonus <= 0;
    db.innerHTML = SC.icon('film') + '<b>DOUBLE EARNINGS</b><small>Watch a short ad · +' + U.money(r.earned + r.bonus) + '</small>';
    UI.show('scrReport');
    if (r.stars === 3) SC.Platform.happyTime();
  }
  function countUp(el, from, to, dur) {
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / (dur * 1000));
      el.textContent = U.money(from + (to - from) * U.ease.outCubic(k));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------------- menu ---------------- */
  UI.renderMenu = function (hasSave) {
    const p = G.profile;
    $('#playLabel').textContent = hasSave ? 'CONTINUE' : 'PLAY';
    $('#btnNew').classList.toggle('hidden', !hasSave);
    $('#menuStats').innerHTML = hasSave
      ? '<div class="ms">Day<b>' + p.day + '</b></div><div class="ms">Rank<b>' + SC.rankFor(p.stats.resolved) + '</b></div><div class="ms">Bank<b>' + U.money(p.money) + '</b></div>'
      : '<div class="ms">Answer calls · Read the situation · Send the right units</div>';
    UI.syncToggles();
  };

  /* ---------------- HQ ---------------- */
  UI.renderHQ = renderHQ;
  function renderHQ() {
    const p = G.profile;
    $('#hqMoney').textContent = U.fmt(p.money);
    const ri = SC.rankIndex(p.stats.resolved), cur = SC.RANKS[ri], nxt = SC.RANKS[ri + 1];
    const frac = nxt ? (p.stats.resolved - cur.at) / (nxt.at - cur.at) : 1;
    $('#hqSub').innerHTML = 'Day ' + p.day + ' · <b>' + cur.name + '</b><span class="rankbar"><i style="width:' + Math.round(frac * 100) + '%"></i></span>' +
      (nxt ? '<span class="rk-next">' + p.stats.resolved + '/' + nxt.at + ' resolved → ' + nxt.name + '</span>' : '<span class="rk-next">Top rank!</span>');
    $$('#hqTabs button').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === hqTab);
      const dot = b.querySelector('.dot');
      const afford = tabAffordable(b.dataset.tab);
      if (afford && !dot) b.appendChild(U.el('i', 'dot'));
      if (!afford && dot) dot.remove();
    });
    const body = $('#hqBody');
    body.innerHTML = HQ_TABS[hqTab]();
    $$('.shop', body).forEach((s, i) => (s.style.animationDelay = i * 0.03 + 's'));
    const nd = p.districts.length;
    $('#hqNext').innerHTML = 'Next: <b>Day ' + p.day + '</b> · ' + nd + ' district' + (nd > 1 ? 's' : '') + ' · ' + (G.units.length || (p.fleet.P + p.fleet.F + p.fleet.M)) + ' vehicles';
  }
  function tabAffordable(tab) {
    const p = G.profile, m = p.money;
    if (tab === 'fleet') return K.some((k) => (p.fleet[k] < SC.FLEET[k].max && m >= G.unitCost(k)) || (G.specialUnlocked(k) && p.special[k] < SC.SPECIAL[k].max && m >= G.specialCost(k)));
    if (tab === 'upgrades') return SC.UPGRADES.some((u) => p.upgrades[u.id] < u.max && m >= G.upgradeCost(u));
    if (tab === 'staff') return G.operatorsUnlocked() && SC.OPERATORS[p.operators] && m >= SC.OPERATORS[p.operators].cost;
    if (tab === 'districts') return SC.DISTRICTS.some((d) => G.canUnlock(d) && m >= d.cost);
    if (tab === 'stations') return G.city.stations.some((s) => G.isUnlocked(s.district) && !G.isBuilt(s) && m >= G.stationCost(s));
    return false;
  }
  const priceBtn = (cost, action, id, maxed, label) => {
    if (maxed) return '<button class="btn owned" disabled>' + SC.icon('check') + (label || 'MAXED') + '</button>';
    const can = G.profile.money >= cost;
    return '<button class="btn primary sm" data-act="' + action + '" data-id="' + id + '"' + (can ? '' : ' disabled') + '><span class="coin">$</span>' + U.fmt(cost) + '</button>';
  };
  const SVC_DESC = {
    P: 'Handles robberies, break-ins, fights and traffic control.',
    F: 'Fights fires, rescues the trapped and contains spills.',
    M: 'Treats the sick and injured. Every second counts.',
  };
  const HQ_TABS = {
    fleet() {
      const p = G.profile;
      return K.map((k) => {
        const svc = SC.SERVICES[k], f = SC.FLEET[k];
        const units = Array.from({ length: f.max }, (_, i) => '<i class="' + (i < p.fleet[k] ? 'on' : '') + '"></i>').join('');
        return '<div class="shop"><div class="sh-top"><div class="sh-ico fi ' + k + '">' + SC.icon(svc.icon) + '</div><div><h3>' + svc.unit + 's</h3><div class="sh-sub">' + p.fleet[k] + ' / ' + f.max + ' in service</div></div></div>' +
          '<div class="sh-units" style="color:' + svc.color + '">' + units + '</div><p>' + SVC_DESC[k] + '</p>' + priceBtn(G.unitCost(k), 'unit', k, p.fleet[k] >= f.max) + '</div>';
      }).join('') +
        '<div class="hq-section">Special vehicles · unlocked by rank</div>' +
        ['P', 'M', 'F'].map((k) => {
          const sp = SC.SPECIAL[k], svc = SC.SERVICES[k], un = G.specialUnlocked(k);
          return '<div class="shop special' + (un ? '' : ' locked') + '"><div class="sh-top"><div class="sh-ico fi ' + k + '">' + SC.icon(un ? (sp.flies ? 'bolt' : svc.icon) : 'lock') + '</div><div><h3>' + sp.name + '</h3><div class="sh-sub">' +
            (un ? p.special[k] + ' / ' + sp.max + ' in service · counts as ' + svc.name : 'Unlocks at rank: ' + SC.RANKS[sp.rank].name) + '</div></div></div><p>' + sp.desc + '</p>' +
            (un ? priceBtn(G.specialCost(k), 'spec', k, p.special[k] >= sp.max) : '<button class="btn ghost sm" disabled>' + SC.icon('trophy') + SC.RANKS[sp.rank].at + ' incidents resolved</button>') + '</div>';
        }).join('');
    },
    stations() {
      let h = '';
      for (const d of SC.DISTRICTS) {
        if (!G.isUnlocked(d.id)) continue;
        h += '<div class="hq-section">' + d.name + '</div>';
        for (const st of G.city.stations.filter((s) => s.district === d.id)) {
          const svc = SC.SERVICES[st.type];
          const built = G.isBuilt(st);
          h += '<div class="shop"><div class="sh-top"><div class="sh-ico fi ' + st.type + '">' + SC.icon(svc.icon) + '</div><div><h3>' + svc.name + ' Station</h3><div class="sh-sub">' + (built ? 'Operational' : 'Empty lot') + '</div></div></div>' +
            '<p>' + (built ? 'Vehicles return to their nearest station after every job.' : 'Includes a free ' + svc.unit.toLowerCase() + '. Faster responses in ' + d.name + '.') + '</p>' +
            priceBtn(G.stationCost(st), 'station', st.id, built, 'BUILT') + '</div>';
        }
      }
      const locked = SC.DISTRICTS.filter((d) => !G.isUnlocked(d.id)).length;
      if (locked) h += '<div class="hq-section">More lots</div><div class="shop locked"><div class="sh-top"><div class="sh-ico" style="background:#39415c">' + SC.icon('lock') + '</div><div><h3>' + locked + ' districts locked</h3><div class="sh-sub">Unlock districts for more station lots</div></div></div></div>';
      return h;
    },
    upgrades() {
      const p = G.profile;
      return SC.UPGRADES.map((u) => {
        const lvl = p.upgrades[u.id];
        const pips = Array.from({ length: u.max }, (_, i) => '<i class="' + (i < lvl ? 'on' : '') + '"></i>').join('');
        return '<div class="shop"><div class="sh-top"><div class="sh-ico">' + SC.icon(u.icon) + '</div><div><h3>' + u.name + '</h3><div class="sh-sub">Level ' + lvl + ' / ' + u.max + '</div></div></div>' +
          '<div class="pips">' + pips + '</div><p>' + u.desc + '</p>' + priceBtn(G.upgradeCost(u), 'upg', u.id, lvl >= u.max) + '</div>';
      }).join('');
    },
    staff() {
      const p = G.profile;
      const acc = Math.round(G.opAccuracy() * 100);
      let h = '<div class="hq-section">AI Call Operators</div>';
      if (!G.operatorsUnlocked()) return h + '<div class="shop locked"><div class="sh-top"><div class="sh-ico" style="background:#39415c">' + SC.icon('lock') + '</div><div><h3>Not yet available</h3><div class="sh-sub">Unlocks at rank: ' + SC.RANKS[1].name + '</div></div></div><p>Resolve ' + SC.RANKS[1].at + ' incidents to earn your first promotion. Then you can hire AI operators who answer calls for you.</p></div>';
      h += SC.OPERATORS.map((o, i) => {
        const hired = i < p.operators, next = i === p.operators;
        return '<div class="shop' + (!hired && !next ? ' locked' : '') + '"><div class="sh-top"><div class="sh-ico" style="background:' + o.color + ';font-weight:900;font-size:1.3rem">' + o.name[0] + '</div><div><h3>' + o.name + '</h3><div class="sh-sub">' + (hired ? 'On duty · ' + acc + '% accurate' : next ? 'Available for hire' : 'Hire ' + SC.OPERATORS[i - 1].name + ' first') + '</div></div></div>' +
          '<p>Answers calls that ring for more than 3 seconds and dispatches units automatically.</p>' +
          (hired ? '<button class="btn owned" disabled>' + SC.icon('check') + 'HIRED</button>' : next ? priceBtn(o.cost, 'op', i) : '<button class="btn ghost sm" disabled>' + SC.icon('lock') + 'Locked</button>') + '</div>';
      }).join('');
      h += '<div class="shop"><div class="sh-top"><div class="sh-ico">' + SC.icon('headset') + '</div><div><h3>Accuracy</h3><div class="sh-sub">Operators get it right ' + acc + '% of the time</div></div></div><p>Buy <b>Operator Training</b> in Upgrades to make them sharper. Mistakes can be fixed by sending backup.</p></div>';
      return h;
    },
    districts() {
      const order = [0, 1, 2, 3, 4, 5].map((i) => SC.DISTRICTS.find((d) => d.gy * 3 + d.gx === i));
      const BG = {
        oldtown: 'linear-gradient(135deg,#a0442f,#d9b48a)', downtown: 'linear-gradient(135deg,#3d5a80,#98c1d9)', harbor: 'linear-gradient(135deg,#1d4e89,#4aa3d4)',
        suburb: 'linear-gradient(135deg,#3f7d3a,#9fcc84)', industrial: 'linear-gradient(135deg,#55514a,#b0a898)', uptown: 'linear-gradient(135deg,#1b4965,#8fd3f4)',
      };
      return '<div class="dmap">' + order.map((d) => {
        const owned = G.isUnlocked(d.id), can = G.canUnlock(d);
        const cls = owned ? 'owned' : can ? 'avail' : 'far';
        const tag = owned ? '✓ OPERATING' : can ? 'AVAILABLE' : 'LOCKED';
        return '<div class="dtile ' + cls + '" style="background-image:' + BG[d.style] + '"><span class="tag">' + tag + '</span><h4>' + d.name + '</h4><p>' + d.blurb + '<br><b>Calls pay ×' + d.pay.toFixed(2) + '</b></p>' +
          (owned ? '' : can ? priceBtn(d.cost, 'dist', d.id) : '<button class="btn ghost sm" disabled>' + SC.icon('lock') + 'Unlock a neighbour first</button>') + '</div>';
      }).join('') + '</div>';
    },
  };
  function onShopClick(e) {
    const b = e.target.closest('button[data-act]');
    if (!b) return;
    const id = b.dataset.id;
    let ok = false;
    switch (b.dataset.act) {
      case 'unit': ok = G.buyUnit(id); break;
      case 'upg': ok = G.buyUpgrade(id); break;
      case 'op': ok = G.hireOperator(); break;
      case 'station': ok = G.buildStation(G.city.stations[+id]); break;
      case 'spec': ok = G.buySpecial(id); break;
      case 'dist': ok = G.unlockDistrict(+id); if (ok) { V.fitUnlocked(1.2); UI.toast({ kind: 'good', icon: 'map', text: SC.DISTRICTS[+id].name + ' unlocked! Build stations there for faster responses.' }); } break;
    }
    if (ok) renderHQ();
  }
})();

;
/* js/tutorial.js */
/* Siren City — guided first shift */
(function () {
  const G = SC.Game, U = SC.util, $ = U.$;
  let root, bubble, textEl, okBtn;
  let steps = [], idx = -1, target = null, curStep = null;
  const lastCallEl = () => { const l = document.querySelectorAll('#callList .call'); return l[l.length - 1]; };

  const Tut = (SC.Tutorial = {
    active: false,
    init() {
      root = $('#tutorial'); bubble = root.querySelector('.tut-bubble');
      textEl = root.querySelector('.tut-text'); okBtn = root.querySelector('.tut-ok');
      okBtn.addEventListener('click', () => { if (curStep && curStep.ok) next(); });
      ['answer', 'toggle', 'dispatched', 'resolved', 'dismissed'].forEach((e) => G.on(e, (d) => onEvent(e, d)));
    },
    start() {
      Tut.active = true;
      steps = buildSteps();
      idx = -1;
      root.classList.remove('hidden');
      next();
    },
    stop() {
      Tut.active = false;
      clearTarget();
      root.classList.add('hidden');
    },
    allowDispatch(call, choice) {
      if (!call.tutorial) return true;
      const ok = SC.SVC_KEYS.every((k) => (choice[k] || 0) === (call.needs[k] || 0));
      if (!ok) {
        textEl.innerHTML = '<b>Not quite!</b> Re-read what the caller said. ' + (curStep && curStep.hint ? curStep.hint : '');
        bubble.classList.remove('shake'); void bubble.offsetWidth; bubble.style.animation = 'shake .35s';
        setTimeout(() => (bubble.style.animation = ''), 400);
      }
      return ok;
    },
    frame() {
      if (!Tut.active || !curStep) return;
      if (curStep.target) {
        const t = curStep.target();
        if (t !== target) { clearTarget(); target = t; if (t) t.classList.add('tut-target'); }
      }
      place();
    },
  });

  function clearTarget() { if (target) target.classList.remove('tut-target'); target = null; }

  function next() {
    idx++;
    clearTarget();
    curStep = steps[idx];
    if (!curStep) { finish(); return; }
    if (curStep.enter) curStep.enter();
    textEl.innerHTML = curStep.text;
    okBtn.classList.toggle('hidden', !curStep.ok);
    okBtn.textContent = curStep.okLabel || 'Got it';
    bubble.style.animation = 'none'; void bubble.offsetWidth; bubble.style.animation = '';
    SC.Audio.play('hover');
  }
  function onEvent(e, d) {
    if (!Tut.active || !curStep || !curStep.wait) return;
    if (!curStep.wait(e, d)) return;
    // advance right away so fast players can't outrun the tutorial
    if (curStep.delay) { const st = curStep; curStep = Object.assign({}, st, { wait: null }); setTimeout(next, st.delay); }
    else next();
  }
  function finish() {
    Tut.stop();
    G.profile.tutorialDone = true;
    G.save();
    if (G.shift) { G.shift.tutorial = false; G.shift.spawnT = 2; }
    G.emit('toast', { kind: 'good', icon: 'star', text: 'Training complete! The shift clock is now running.' });
  }

  function place() {
    const b = bubble.getBoundingClientRect();
    const W = innerWidth, H = innerHeight;
    let x, y, cls = 'noarrow', ax = '50%';
    const anchor = curStep.anchor ? curStep.anchor() : target;
    const t = anchor && anchor.getBoundingClientRect();
    if (t && t.width) {
      const cx = t.left + t.width / 2;
      x = U.clamp(cx - b.width / 2, 10, W - b.width - 10);
      if (t.top - b.height - 18 > 60 && (curStep.prefer !== 'below')) { y = t.top - b.height - 16; cls = 'above'; }
      else { y = t.bottom + 16; cls = 'below'; }
      if (y + b.height > H - 6) { y = Math.max(10, t.top - b.height - 16); cls = 'above'; }
      const tr = target ? target.getBoundingClientRect() : t;
      ax = U.clamp(tr.left + tr.width / 2 - x, 18, b.width - 18) + 'px';
    } else {
      const ins = SC.View.insets;
      x = ins.l + (W - ins.l - ins.r) / 2 - b.width / 2;
      y = curStep && curStep.center ? H / 2 - b.height / 2 : ins.t + 64;
    }
    bubble.style.left = x + 'px'; bubble.style.top = y + 'px';
    bubble.classList.remove('above', 'below', 'noarrow');
    bubble.classList.add(cls);
    bubble.style.setProperty('--ax', ax);
  }

  function buildSteps() {
    const D = SC.START_DISTRICT;
    const spawn = (tpl, line, prank) => () => G.spawnCall({ tpl, district: D, tutorial: true, line, prank });
    const svcBtn = (k) => () => document.querySelector('#console .svc[data-svc="' + k + '"]');
    const cons = () => document.getElementById('console');
    const ansBtn = () => { const c = lastCallEl(); return c && c.querySelector('.ans'); };
    return [
      { text: "Welcome to <b>Siren City Dispatch</b>, rookie! I'm Chief Ramos. When people dial for help, <b>you</b> decide who to send. Let's take your first call.", ok: true, okLabel: "Let's go!", center: true },
      { enter: spawn('kitchen', "My neighbor's kitchen is on {fire|f}! There's {black smoke|f} coming out of the window!"), text: '📞 A call is coming in! Tap <b>ANSWER</b> to pick up.', target: ansBtn, wait: (e) => e === 'answer' },
      { text: '<b>Smoke and flames</b>? That sounds like a job for the <b>Fire</b> department. Tap <b>FIRE</b>.', target: svcBtn('F'), anchor: cons, hint: 'Smoke and flames mean <b>Fire</b>.', wait: (e, d) => e === 'toggle' && d.choice.F === 1 && !d.choice.P && !d.choice.M },
      { text: 'Now hit <b>DISPATCH</b> to send your fire engine!', target: () => document.getElementById('csDispatch'), anchor: cons, hint: 'Only <b>Fire</b> is needed here.', wait: (e) => e === 'dispatched' },
      { text: 'Your fire engine is racing to the scene 🚒 Units must arrive <b>before the ring around the marker runs out</b>. Faster arrivals pay more!', wait: (e) => e === 'resolved', delay: 600, enter: () => { if (G.shift && G.shift.resolved > 0) setTimeout(next, 600); } },
      { text: "Fire's out! You earned cash for that. One more…", ok: true, okLabel: 'Next call' },
      { enter: spawn('collapse', 'A man just {collapsed|m} at the bus stop! I think he\'s {not breathing|m}!'), text: 'Another call — answer it!', target: ansBtn, wait: (e) => e === 'answer' },
      { text: 'Someone collapsed and isn\'t breathing. Send an <b>ambulance</b>: tap <b>MEDICAL</b>, then <b>DISPATCH</b>.', target: svcBtn('M'), anchor: cons, hint: 'A collapsed person needs <b>Medical</b>.', wait: (e) => e === 'dispatched' },
      { text: "That's the job! 🎉 Complete the 3 <b>shift goals</b> in the side panel for bonus cash and stars, and keep your <b>reputation</b> up until the shift ends at 2 AM. New challenges arrive each day. Good luck, Dispatcher!", ok: true, okLabel: 'Start my shift', center: true },
    ];
  }
})();

;
/* js/main.js */
/* Siren City — boot & game flow */
(function () {
  const G = SC.Game, V = SC.View, UI = SC.UI, A = SC.Audio, PF = SC.Platform, U = SC.util;
  let hasSave = false;
  let adPause = false;
  // timers (not rAF) so loading also completes in a background tab
  const nextFrame = () => new Promise((r) => setTimeout(r, 16));
  const progress = (p, tip) => {
    document.getElementById('loadFill').style.width = Math.round(p * 100) + '%';
    if (tip) document.getElementById('loadTip').textContent = tip;
  };

  // one new mechanic per day, introduced with a short card before the shift starts
  const DAY_INTROS = {
    2: { icon: 'alert', color: '#FFB020', bg: 'rgba(255,176,32,.18)', title: 'New today: Multi-service calls',
      text: 'Some emergencies need <b>more than one service</b>. A crash with an injured driver needs <b>Police</b> and <b>Medical</b>, so select both before you dispatch.' },
    3: { icon: 'ban', color: '#c7cbe0', bg: 'rgba(160,170,200,.18)', title: 'New today: Prank callers',
      text: 'Not every call is real. If nobody is in danger, tap <b>Prank / No dispatch</b>. Careful: ignoring a real emergency costs reputation.<br><br>Keyword hints are now off. Buy <b>Operator Training</b> at HQ to get them back.' },
    4: { icon: 'fire', color: '#FF5A3C', bg: 'rgba(255,90,60,.18)', title: 'New today: Major incidents',
      text: 'Huge fires and heists need <b>two units</b> of the same service. Select it, then tap <b>+</b> to send another. Send too few and the crew will radio for <b>backup</b>.' },
    5: { icon: 'alert', color: '#ff3355', bg: 'rgba(255,51,85,.18)', title: 'New today: Major incidents',
      text: 'Big disasters now strike mid-shift. They come in <b>stages</b>: finish one and the next needs different units. Tap the red marker to see what each stage needs. They pay big, but failing one hurts your reputation.' },
  };

  const Main = (SC.Main = {
    async boot() {
      progress(0.08, 'Connecting to the switchboard…');
      await Promise.race([PF.init(), new Promise((r) => setTimeout(r, 4000))]);
      progress(0.2, 'Loading your career…');
      G.profile = SC.Save.load();
      hasSave = !!G.profile && (G.profile.tutorialDone || G.profile.day > 1);
      if (!G.profile) G.profile = SC.Save.fresh();
      A.setSound(G.profile.settings.sound);
      A.setMusic(G.profile.settings.music);
      await nextFrame();
      progress(0.35, 'Paving the streets…');
      G.city = SC.City.generate(20261128);
      await nextFrame();
      progress(0.55, 'Constructing the skyline…');
      const scale = (window.devicePixelRatio || 1) >= 1.5 || window.innerWidth > 1500 ? 2 : 1.5;
      G.art = SC.City.render(G.city, scale);
      G.stationSprites = { P: SC.Draw.makeStation('P', scale * 1.25), F: SC.Draw.makeStation('F', scale * 1.25), M: SC.Draw.makeStation('M', scale * 1.25) };
      await nextFrame();
      progress(0.85, 'Fuelling the fleet…');
      V.init(document.getElementById('map'));
      UI.init();
      SC.Tutorial.init();
      A.platformMute(PF.platformMuted);
      PF.on('mute', () => A.platformMute(PF.platformMuted));
      PF.on('adStart', () => { adPause = true; A.adMute(true); });
      PF.on('adEnd', () => { adPause = false; A.adMute(false); });
      document.addEventListener('visibilitychange', () => {
        A.setHidden(document.hidden);
        if (document.hidden && G.mode === 'shift' && !G.paused) UI.pause();
      });
      window.addEventListener('contextmenu', (e) => e.preventDefault());
      // first interaction unlocks audio
      const unlock = () => { A.resume(); if (G.profile.settings.music) A.startMusic(); window.removeEventListener('pointerdown', unlock); };
      window.addEventListener('pointerdown', unlock);
      progress(1, 'Ready!');
      await nextFrame();
      PF.loadingDone();
      Main.toMenu();
      let last = performance.now();
      const loop = (now) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (!adPause) G.update(dt);
        V.frame(dt);
        UI.frame(dt);
        SC.Tutorial.frame();
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    },

    toMenu() {
      PF.gameplayStop();
      SC.Tutorial.stop();
      G.mode = 'menu'; G.shift = null; G.units = []; G.paused = false;
      UI.showHUD(false);
      G.initTraffic(48, true);
      V.startDrift();
      UI.renderMenu(hasSave);
      UI.show('scrMenu');
    },
    toHQ() {
      PF.gameplayStop();
      G.mode = 'hq'; G.shift = null; G.units = [];
      UI.showHUD(false);
      V.stopDrift();
      G.initTraffic(34, false);
      UI.renderHQ();
      UI.show('scrHQ');
      V.fitUnlocked(0.9);
    },
    play() {
      if (!G.profile.tutorialDone) Main.startShift();
      else Main.toHQ();
    },
    startShift() {
      const go = () => {
        UI.show(null);
        G.initTraffic(12 + G.profile.districts.length * 5, false);
        G.startShift();
        hasSave = true;
        V.stopDrift();
        UI.showHUD(true);
        UI.updateInsets();
        V.fitUnlocked(0.9);
        if (G.shift.tutorial) { PF.gameplayStart(); SC.Tutorial.start(); return; }
        const intro = DAY_INTROS[G.profile.day];
        if (intro && !G.profile.seen[G.profile.day]) {
          G.profile.seen[G.profile.day] = true; G.save();
          UI.modal({ icon: intro.icon, iconBg: intro.bg, iconColor: intro.color, title: intro.title, text: intro.text,
            buttons: [{ label: 'Got it — start shift', cls: 'primary', fn: () => PF.gameplayStart() }] });
        } else PF.gameplayStart();
      };
      // interstitial at the natural break between shifts (never before the very first shift)
      if (G.profile.stats.shifts > 0) PF.commercialBreak().then(go);
      else go();
    },
    newCareer() {
      SC.Save.clear();
      G.profile = SC.Save.fresh();
      A.setSound(true); A.setMusic(true);
      hasSave = false;
      G.save();
      Main.startShift();
    },
  });

  window.addEventListener('load', () => Main.boot().catch((e) => {
    console.error(e);
    progress(1, 'Something went wrong: ' + e.message);
  }));
})();

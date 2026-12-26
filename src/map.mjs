import { Canvas } from './pixel.mjs';

const P = {
  ink: '#22303a', grass: '#7fb55c', grassDark: '#6ba24d', grassLight: '#98c973',
  road: '#ead09a', roadDark: '#cfa869', roadLight: '#f5e3b8',
  water: '#4aa0c4', waterDark: '#3987ad', waterLight: '#9ad8e6',
  leafDark: '#2c6547', leaf: '#3e8a54', leafLight: '#69b063', trunk: '#7b5234',
  rock: '#9aa5ad', rockDark: '#73808a', rockLight: '#c6ced3', snow: '#f8f7f1',
  cream: '#f2e5c6', creamDark: '#d3bf96', white: '#fbf8ef',
  brick: '#c95a41', brickDark: '#9c3f33', brickLight: '#e58863',
  blue: '#3b6ca8', blueDark: '#2a4d7d', blueLight: '#6ea3d8',
  glass: '#8fd3e6', glassDark: '#5fa9c6', steel: '#56707f', steelDark: '#3d5361',
  gold: '#f2b83f', goldDark: '#c78a28', goldLight: '#ffdf86',
  orange: '#f07f3c', orangeDark: '#c55b25', teal: '#36a093', tealDark: '#26766f',
  wood: '#b17a45', woodDark: '#80532e', box: '#d09a5b', boxDark: '#a87440', boxTape: '#f0d3a2',
  red: '#d8412f', redDark: '#a32c24', shade: '#5c9143', black: '#1c262d', pink: '#f29bb0',
};

const hex = (h) => [1, 3, 5].map((i) => Number.parseInt(h.slice(i, i + 2), 16));
export const day = (c) => hex(P[c]);
export const night = (c) => {
  if (c === 'glass') return hex('#ffd76a');
  if (c === 'glassDark') return hex('#f0a93f');
  const [r, g, b] = hex(P[c]);
  return [r * 0.36 + 8, g * 0.43 + 14, b * 0.62 + 34].map((n) => Math.min(255, Math.round(n)));
};

function urjc() {
  const c = new Canvas(62, 52);
  c.line(31, 2, 31, 10, 'rockDark').rect(32, 2, 7, 4, 'red').rect(32, 5, 6, 1, 'redDark');
  for (let i = 0; i < 12; i++) c.rect(30 - i * 2.2, 10 + i, 3 + Math.round(i * 4.4), 1, i > 9 ? 'creamDark' : 'cream');
  c.oval(31, 17, 2.6, 2.6, 'glass');
  c.rect(4, 22, 54, 3, 'white').rect(4, 25, 54, 1, 'creamDark');
  c.rect(7, 26, 48, 17, 'creamDark');
  for (const x of [8, 16, 24, 34, 42, 50]) c.rect(x, 26, 4, 17, 'white').rect(x + 3, 26, 1, 17, 'cream');
  for (const x of [12, 20, 38, 46]) c.rect(x + 1, 30, 2, 8, 'glass').rect(x + 1, 37, 2, 1, 'glassDark');
  c.rect(28, 31, 6, 12, 'woodDark').rect(29, 32, 2, 11, 'wood').rect(32, 32, 2, 11, 'wood');
  c.rect(5, 43, 52, 2, 'white').rect(3, 45, 56, 2, 'cream').rect(1, 47, 60, 3, 'creamDark');
  return c.outline('ink');
}

function telefonica() {
  const c = new Canvas(54, 60);
  for (let y = 12; y < 56; y++) {
    const half = 1.5 + ((y - 12) / 44) * 9;
    const color = Math.floor((y - 12) / 9) % 2 ? 'white' : 'red';
    c.rect(Math.round(22 - half), y, 2, 1, color).rect(Math.round(22 + half) - 1, y, 2, 1, color === 'red' ? 'redDark' : 'rockLight');
  }
  for (const [y, h] of [[20, 9], [29, 9], [38, 9], [47, 9]]) {
    const a = 1.5 + ((y - 12) / 44) * 9;
    const b = 1.5 + ((y + h - 12) / 44) * 9;
    c.line(22 - a, y, 22 + b, y + h, 'rockDark').line(22 + a, y, 22 - b, y + h, 'rockDark').line(22 - a, y, 22 + a, y, 'rock');
  }
  c.rect(21, 3, 2, 10, 'rock').rect(20, 1, 4, 3, 'gold');
  c.oval(27, 24, 3, 4, 'white').oval(28, 24, 1.500, 2.500, 'rock');
  c.oval(17, 33, 3, 4, 'white').oval(16, 33, 1.500, 2.500, 'rock');
  c.rect(35, 42, 16, 14, 'cream').rect(47, 42, 4, 14, 'creamDark').rect(33, 38, 20, 4, 'blue').rect(33, 41, 20, 1, 'blueDark');
  c.rect(38, 47, 4, 9, 'woodDark').rect(44, 46, 4, 4, 'glass');
  c.outline('ink');
  for (const r of [7, 11])
    for (let a = -0.75; a <= 0.75; a += 0.04) {
      c.px(22 + r * Math.cos(a), 7 + r * Math.sin(a), 'white').px(21 - r * Math.cos(a), 7 + r * Math.sin(a), 'white');
    }
  return c;
}

function thales() {
  const c = new Canvas(70, 54);
  const panel = (x) => {
    c.rect(x, 15, 21, 14, 'blue').rect(x, 15, 21, 1, 'blueLight');
    for (let i = 0; i <= 21; i += 5) c.rect(x + Math.min(i, 20), 15, 1, 14, 'blueDark');
    c.rect(x, 21, 21, 1, 'blueDark').line(x + 2, 20, x + 4, 17, 'blueLight').line(x + 12, 27, x + 14, 23, 'blueLight');
  };
  panel(1);
  panel(48);
  c.rect(22, 21, 26, 2, 'rock');
  c.rect(27, 11, 16, 22, 'gold').rect(39, 11, 4, 22, 'goldDark').rect(27, 11, 3, 22, 'goldLight');
  for (const y of [16, 23, 28]) c.rect(27, y, 16, 1, 'goldDark');
  c.oval(35, 20, 3, 3, 'steelDark').oval(35, 20, 1.500, 1.500, 'glass');
  c.oval(35, 6, 8, 3.200, 'white').oval(35, 5, 5.500, 1.700, 'rockLight').rect(35, 1, 1, 5, 'steel').rect(34, 9, 3, 2, 'steel');
  c.rect(33, 33, 4, 10, 'steel').rect(36, 33, 1, 10, 'steelDark').line(24, 43, 33, 35, 'steel').line(46, 43, 37, 35, 'steelDark');
  for (let i = 0; i < 38; i++) c.rect(16 + i, 43, 1, 3, Math.floor(i / 4) % 2 ? 'black' : 'gold');
  c.rect(14, 46, 42, 5, 'rock').rect(14, 49, 42, 2, 'rockDark');
  return c.outline('ink');
}

function deloitte() {
  const c = new Canvas(50, 66);
  const tower = (x, y, w, h, side) => {
    c.rect(x, y, w, h, 'steel').rect(x + w - side, y, side, h, 'steelDark').rect(x, y, w, 2, 'rockLight');
    for (let j = y + 5; j < y + h - 9; j += 6)
      for (let i = x + 3; i < x + w - 4; i += 5) c.rect(i, j, 3, 4, (i * 7 + j * 3) % 5 === 0 ? 'steelDark' : 'glass').rect(i, j + 3, 3, 1, (i * 7 + j * 3) % 5 === 0 ? 'steelDark' : 'glassDark');
  };
  tower(28, 26, 19, 37, 3);
  tower(5, 8, 25, 55, 4);
  c.rect(16, 1, 1, 7, 'rockDark').rect(8, 5, 6, 3, 'rock').rect(20, 6, 5, 2, 'rockDark');
  c.rect(12, 55, 10, 8, 'black').rect(13, 56, 4, 7, 'glass').rect(18, 56, 3, 7, 'glassDark').rect(10, 53, 14, 2, 'white');
  return c.outline('ink');
}

function eventbrite() {
  const c = new Canvas(80, 60);
  c.rect(10, 10, 60, 36, 'steelDark').rect(10, 10, 60, 2, 'black');
  for (let i = 0; i < 9; i++) {
    c.rect(10 + i, 12, 1, 34, i % 3 === 2 ? 'orangeDark' : 'orange').rect(69 - i, 12, 1, 34, i % 3 === 2 ? 'orangeDark' : 'orange');
  }
  c.rect(24, 15, 32, 17, 'black').rect(25, 16, 30, 15, 'glass').rect(25, 28, 30, 3, 'glassDark');
  c.rect(33, 20, 2, 6, 'steelDark').rect(38, 18, 2, 8, 'steelDark').rect(43, 21, 2, 5, 'steelDark').rect(28, 22, 2, 4, 'steelDark').rect(48, 19, 2, 7, 'steelDark');
  for (const x of [4, 71]) {
    c.rect(x, 5, 5, 45, 'rock').rect(x + 1, 5, 3, 45, 'rockDark');
    for (let y = 7; y < 48; y += 4) c.line(x, y, x + 4, y + 3, 'rockLight');
  }
  c.rect(2, 3, 76, 6, 'orange').rect(2, 7, 76, 2, 'orangeDark').rect(2, 3, 76, 1, 'gold');
  for (const x of [14, 24, 34, 44, 54, 64]) c.rect(x, 9, 3, 2, 'black').rect(x, 11, 3, 2, 'glass');
  for (const x of [11, 61]) {
    c.rect(x, 30, 8, 16, 'black');
    c.oval(x + 3.500, 34, 2, 2, 'rockDark').oval(x + 3.500, 41, 2.500, 2.500, 'rockDark').px(x + 3, 34, 'rockLight').px(x + 3, 41, 'rockLight');
  }
  c.rect(39, 33, 4, 4, 'cream').rect(39, 32, 4, 2, 'woodDark').rect(38, 37, 6, 5, 'red').rect(39, 42, 2, 4, 'blueDark').rect(42, 42, 1, 4, 'blueDark').rect(36, 37, 1, 9, 'rockLight').px(36, 36, 'white').rect(36, 38, 2, 1, 'cream');
  c.rect(2, 46, 76, 12, 'steel').rect(2, 46, 76, 2, 'rockLight').rect(2, 55, 76, 3, 'steelDark');
  const people = ['red', 'blue', 'gold', 'teal', 'pink', 'white', 'orange', 'blueLight', 'leafLight', 'red', 'gold', 'blue'];
  people.forEach((shirt, i) => {
    const x = 5 + i * 6;
    const y = 50 + (i % 3);
    const hair = ['woodDark', 'black', 'goldDark', 'trunk'][i % 4];
    c.rect(x, y, 4, 4, hair).rect(x - 1, y + 4, 6, 59 - y - 4, shirt);
    if (i % 3 === 1) c.rect(x - 2, y - 3, 1, 7, shirt).px(x - 2, y - 4, 'cream').rect(x + 5, y - 3, 1, 7, shirt).px(x + 5, y - 4, 'cream');
  });
  return c.outline('ink');
}

function reveni() {
  const c = new Canvas(70, 52);
  c.rect(6, 6, 46, 10, 'tealDark').rect(6, 6, 46, 2, 'teal').rect(14, 9, 30, 5, 'white');
  for (let i = 0; i < 6; i++) c.rect(17 + i * 4, 10 + (i % 2), 3, 2, 'tealDark');
  c.rect(8, 16, 42, 33, 'cream').rect(45, 16, 5, 33, 'creamDark');
  for (let i = 0; i < 50; i++) {
    const band = Math.floor(i / 5) % 2;
    const edge = i % 5 > 0 && i % 5 < 4 ? 1 : 0;
    c.rect(4 + i, 17, 1, 8 + edge, band ? 'white' : 'teal').px(4 + i, 24, band ? 'creamDark' : 'tealDark');
  }
  c.rect(12, 28, 17, 13, 'woodDark').rect(13, 29, 15, 11, 'glass').rect(13, 38, 15, 2, 'glassDark').rect(20, 29, 1, 11, 'woodDark');
  c.rect(33, 28, 10, 21, 'woodDark').rect(34, 29, 8, 20, 'teal').rect(35, 31, 6, 7, 'glass').rect(40, 41, 1, 2, 'gold');
  const box = (x, y, w, h) => c.rect(x, y, w, h, 'box').rect(x + w - 2, y, 2, h, 'boxDark').rect(x + Math.floor(w / 2) - 1, y, 2, h, 'boxTape').rect(x, y + h - 1, w, 1, 'boxDark');
  box(51, 37, 14, 12);
  box(53, 28, 10, 9);
  box(10, 43, 9, 6);
  c.rect(51, 36, 14, 1, 'ink');
  return c.outline('ink');
}

const bike = () =>
  new Canvas(26, 17)
    .art(1, 1, [
      '..............kk........',
      '..............kkk.......',
      '...kkkk...rrrr.k........',
      '..kkkkkkkrrrrrrk........',
      '...rrkkkkrrrrRRgk.......',
      '....rRkkkRRRRRggg.......',
      '..kkkk.gggggRR.kkkk.....',
      '.kwwwwkgsssgg.kwwwwk....',
      'kwwggwwkssssskwwggwwk...',
      'kwwggwwkssgggkwwggwwk...',
      '.kwwwwkgggggg.kwwwwk....',
      '..kkkk.........kkkk.....',
    ], { k: 'black', r: 'red', R: 'redDark', g: 'rockDark', s: 'rockLight', w: 'steel' })
    .outline('ink');

const roundTree = () => {
  const c = new Canvas(20, 25);
  c.rect(8, 17, 4, 7, 'trunk').oval(9.500, 9.500, 8, 8.500, 'leafDark').oval(9, 8.500, 7, 7, 'leaf').oval(7, 6, 3.500, 3, 'leafLight');
  for (const [x, y] of [[12, 9], [13, 12], [6, 12], [10, 14], [4, 9]]) c.px(x, y, 'leafLight').px(x + 1, y, 'leafLight');
  return c.outline('ink');
};
const pine = () => {
  const c = new Canvas(18, 28);
  c.rect(7, 22, 4, 5, 'trunk');
  for (const [top, h, w] of [[1, 8, 4], [6, 9, 6], [12, 11, 7.500]])
    for (let y = 0; y < h; y++) {
      const half = 1 + (y / h) * w;
      c.rect(Math.round(9 - half), top + y, Math.round(half * 2), 1, y > h - 3 ? 'leafDark' : 'leaf').rect(Math.round(9 - half) + 1, top + y, Math.max(1, Math.round(half * 0.6)), 1, y > h - 3 ? 'leaf' : 'leafLight');
    }
  return c.outline('ink');
};
const mountain = (w, h) => {
  const c = new Canvas(w + 2, h + 2);
  for (let y = 0; y < h; y++) {
    const half = 1 + (y / h) * (w / 2 - 1);
    const snow = h * 0.34 + (y % 2);
    for (let x = -Math.floor(half); x < half; x++) {
      const right = x > half * 0.1 + ((y * 7) % 5) - 2;
      const zig = y < snow + ((x * 5) % 4);
      c.px(w / 2 + 1 + x, 1 + y, zig ? (right ? 'rockLight' : 'snow') : right ? 'rockDark' : 'rock');
    }
  }
  return c.outline('ink');
};

const RIDER = { o: 'ink', R: 'red', r: 'redDark', W: 'white', V: 'steelDark', v: 'glass', J: 'blue', j: 'blueDark', G: 'black', P: 'steel', B: 'black' };
const FRONT = [
  '...oooooo...',
  '..oRRWWRRo..',
  '.oRRRWWRRRo.',
  '.oRRRWWRRRo.',
  'oRVVVVVVVVRo',
  'oRVvvVVVVVRo',
  'oRVvVVVVVVRo',
  '.orVVVVVVro.',
  '..orrrrrro..',
  '..oJJWWJJo..',
  '.oJJJWWJJJo.',
  '.oJoJWWJoJo.',
  '.oGojjjjoGo.',
];
const SIDE = [
  '...oooooo...',
  '..oRRRRRRo..',
  '.oRRRRRRRRo.',
  '.oRWWWWWWWo.',
  '.oRRRRVVVVVo',
  '.oRRRVVvvVVo',
  '.oRRRVVVvVVo',
  '.orRRRVVVVo.',
  '..orrrrrro..',
  '...oJJJJo...',
  '...oJjJJJo..',
  '...oJjjJGo..',
  '...ojjjjo...',
];
const LEGS = {
  front: [['...oPPPPo...', '...oPooPo...', '...oBooBo...', '....o..o....'], ['...oPPPPo...', '...oPooBo...', '...oBo.o....', '....o.......']],
  side: [['...oPPPPo...', '....oPPo....', '....oBBBo...', '.....ooo....'], ['...oPPPPo...', '..oPPooPPo..', '..oBo..oBBo.', '...o....oo..']],
};
export function rider() {
  const c = new Canvas(32, 40);
  for (const [row, [head, legs]] of [[FRONT, LEGS.front], [SIDE, LEGS.side]].entries())
    for (let f = 0; f < 2; f++) c.art(f * 16 + 2, row * 20 + 1, [...head, ...legs[f]], RIDER);
  return c;
}

export const icon = () => new Canvas(12, 12).art(0, 1, FRONT.slice(0, 9), RIDER);

/** El interruptor de día y noche: arriba, el sol; abajo, la luna. */
export function sky() {
  const c = new Canvas(26, 28);
  c.rect(0, 0, 26, 14, 'glass').rect(0, 12, 26, 2, 'grass').rect(0, 14, 26, 14, 'blueDark').rect(0, 26, 26, 2, 'leafDark');
  c.oval(7, 6, 3.2, 3.2, 'gold').rect(5, 4, 2, 2, 'goldLight');
  for (const [x, y] of [[7, 1], [7, 11], [2, 6], [12, 6], [3, 2], [11, 2], [3, 10], [11, 10]]) c.px(x, y, 'goldDark');
  c.rect(16, 6, 8, 2, 'white').rect(18, 4, 4, 2, 'white').rect(16, 8, 8, 1, 'rockLight');
  c.oval(18, 20, 4, 4, 'cream').oval(20, 18.5, 3.2, 3.2, 'blueDark');
  for (const [x, y] of [[3, 17], [8, 21], [5, 23], [11, 16], [24, 24]]) c.px(x, y, 'white');
  return c;
}

export const WIDTH = 320;
export const HEIGHT = 256;
export const ROAD = [[-6, 86], [296, 86], [296, 150], [22, 150], [22, 227], [326, 227]];
export const PLACES = {
  urjc: { x: 52, y: 80, draw: urjc, name: 'URJC', year: 2012 },
  telefonica: { x: 154, y: 80, draw: telefonica, name: 'Telefónica', year: 2017 },
  thales: { x: 246, y: 80, draw: thales, name: 'Thales', year: 2018 },
  deloitte: { x: 70, y: 221, draw: deloitte, name: 'Deloitte', year: 2019 },
  eventbrite: { x: 162, y: 221, draw: eventbrite, name: 'Eventbrite', year: 2020 },
  reveni: { x: 256, y: 221, draw: reveni, name: 'Reveni', year: 2026 },
};

const river = (x) => 119 + Math.sin(x / 26) * 5 + Math.sin(x / 11 + 1) * 1.500;

export function map() {
  const c = new Canvas(WIDTH, HEIGHT);
  let seed = 7;
  const random = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  c.rect(0, 0, WIDTH, HEIGHT, 'grass');
  for (let i = 0; i < 26; i++) c.oval(random() * WIDTH, random() * HEIGHT, 8 + random() * 16, 4 + random() * 6, i % 2 ? 'grassDark' : 'grassLight');
  for (let y = 0; y < HEIGHT; y++) for (let x = 0; x < WIDTH; x++) if (c.get(x, y) !== 'grass' && (x + y) % 2) c.px(x, y, 'grass');
  for (let i = 0; i < 190; i++) {
    const [x, y] = [Math.floor(random() * WIDTH), Math.floor(random() * HEIGHT)];
    c.px(x, y, 'grassDark').px(x + 2, y, 'grassDark').px(x + 1, y + 1, 'grassDark');
  }
  for (let i = 0; i < 46; i++) {
    const [x, y, k] = [Math.floor(random() * WIDTH), Math.floor(random() * HEIGHT), ['white', 'gold', 'pink'][i % 3]];
    c.px(x, y - 1, k).px(x - 1, y, k).px(x + 1, y, k).px(x, y + 1, k).px(x, y, 'goldDark');
  }

  for (let x = 0; x < WIDTH; x++)
    for (let y = 100; y < 140; y++) {
      const d = Math.abs(y - river(x));
      if (d < 11) c.px(x, y, d > 9.500 ? 'shade' : d > 8 ? 'roadLight' : d > 6 ? 'waterDark' : 'water');
    }
  for (let i = 0; i < 46; i++) {
    const x = Math.floor(random() * WIDTH);
    c.rect(x, Math.round(river(x) - 4 + random() * 8), 3 + Math.floor(random() * 5), 1, 'waterLight');
  }

  const segments = ROAD.slice(1).map((b, i) => [ROAD[i], b]);
  const toRoad = (x, y) =>
    Math.min(
      ...segments.map(([[x1, y1], [x2, y2]]) => {
        const k = Math.max(0, Math.min(1, ((x - x1) * (x2 - x1) + (y - y1) * (y2 - y1)) / ((x2 - x1) ** 2 + (y2 - y1) ** 2)));
        return Math.hypot(x - x1 - (x2 - x1) * k, y - y1 - (y2 - y1) * k);
      }),
    );
  for (let y = 0; y < HEIGHT; y++)
    for (let x = 0; x < WIDTH; x++) {
      const d = toRoad(x, y) + (((x * 13 + y * 7) % 11) / 11 - 0.5) * 0.9;
      const wet = Math.abs(y - river(x)) < 11;
      if (d < 6.500 && !wet) c.px(x, y, d > 5.300 ? 'shade' : d > 4.200 ? 'roadDark' : (x * 31 + y * 17) % 29 === 0 ? 'roadDark' : (x * 11 + y * 23) % 31 === 0 ? 'roadLight' : 'road');
    }

  const by = Math.round(river(296));
  for (let y = by - 13; y <= by + 13; y++) c.rect(289, y, 15, 1, (y - by + 13) % 4 === 3 ? 'woodDark' : 'wood');
  for (const x of [287, 303]) c.rect(x, by - 15, 3, 30, 'woodDark').rect(x, by - 15, 1, 30, 'boxDark').rect(x, by - 15, 3, 3, 'wood').rect(x, by + 12, 3, 3, 'wood');

  const things = [];
  const put = (sprite, x, y, shadow = 0.42) => things.push({ sprite, x, y, shadow });
  put(mountain(58, 34), 104, 34, 0);
  put(mountain(40, 24), 128, 36, 0);
  put(mountain(46, 28), 200, 30, 0);
  put(mountain(34, 20), 184, 34, 0);
  for (const [x, y] of [[8, 34], [22, 28], [90, 46], [118, 50], [190, 50], [206, 46], [298, 40], [312, 48], [284, 34], [10, 58], [313, 70]]) put(pine(), x, y);
  for (const [x, y] of [[90, 72], [112, 76], [198, 74], [52, 138], [136, 140], [262, 138], [314, 114], [312, 146]]) put(roundTree(), x, y);
  for (const [x, y] of [[310, 184], [114, 192], [210, 190], [6, 186], [6, 216], [112, 216], [208, 216], [314, 204]]) put(roundTree(), x, y);
  for (const place of Object.values(PLACES)) put(place.draw(), place.x, place.y);
  put(bike(), 305, 221);
  things.sort((a, b) => a.y - b.y);
  for (const { sprite, x, y, shadow } of things) {
    if (shadow) {
      const [rx, ry] = [sprite.w * shadow, 3];
      for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) if ((i / rx) ** 2 + (j / ry) ** 2 <= 1 && ['grass', 'grassDark', 'grassLight'].includes(c.get(Math.round(x + i + 2), y + j))) c.px(x + i + 2, y + j, 'shade');
    }
    c.draw(sprite, Math.round(x - sprite.w / 2), y - sprite.h + 1);
  }
  return c;
}

/**
 * ORIGINAL pixel art for the portfolio. Every sprite is hand-drawn here as
 * rows of characters on a pixel grid ('.' = transparent). Each key in
 * `palette` maps one character to a hex color. Two-frame sprites get a
 * `frames: [frameA, frameB]` pair for the 2-frame step animation.
 */
import type { SpriteDef } from '../components/PixelArt';

/* ---------------- the hero: green-haired player avatar (12x16) ---------------- */
const heroPalette = {
  H: '#5FAD3E', // hair
  h: '#3E8E33', // hair shade
  S: '#FFC89E', // skin
  E: '#111111', // eyes
  T: '#4A7DE0', // shirt
  P: '#F4A24A', // pants
  B: '#3A2A1A', // shoes
};

const heroBody = [
  '...HHHHHH...',
  '..HHHHHHHH..',
  '..HhHHHHhH..',
  '..HSSSSSSH..',
  '..HSESSESH..',
  '..HSSSSSSH..',
  '...SSSSSS...',
  '...STTTTS...',
  '..TTTTTTTT..',
  '..STTTTTTS..',
  '..STTTTTTS..',
  '...TTTTTT...',
  '...PPPPPP...',
  '...PPPPPP...',
];

export const hero: SpriteDef = {
  w: 12,
  h: 16,
  palette: heroPalette,
  frames: [
    [...heroBody, '..PPP..PPP..', '..BBB..BBB..'],
    [...heroBody, '...PPPPPP...', '...BBBBBB...'],
  ],
};

/* ---------------- skill characters (12x16 each) ---------------- */

/** wizard — LANGUAGES */
export const wizard: SpriteDef = {
  w: 12,
  h: 16,
  palette: { W: '#8A4FE0', w: '#6A2C9E', S: '#FFC89E', E: '#111111', Y: '#FFE14D', B: '#3A2A1A' },
  frames: [[
    '.....WW.....',
    '....WWYW....',
    '....WWWW....',
    '...WWWWWW...',
    '..WWWWWWWW..',
    '.WWWWWWWWWW.',
    '...SSSSSS...',
    '...SESSES...',
    '...SSSSSS...',
    '...WWWWWW...',
    '..WWWWWWWW..',
    '..WwWWWWwW..',
    '..WWWWWWWW..',
    '..WWWWWWWW..',
    '...WWWWWW...',
    '...BBBBBB...',
  ]],
};

/** artist — FRONTEND */
export const artist: SpriteDef = {
  w: 12,
  h: 16,
  palette: { R: '#FF4FA3', S: '#FFC89E', E: '#111111', T: '#36E7E0', P: '#F4A24A', B: '#3A2A1A' },
  frames: [[
    '....RRRR....',
    '...RRRRRR...',
    '..RRRRRRRR..',
    '...SSSSSS...',
    '...SESSES...',
    '...SSSSSS...',
    '....SSSS....',
    '..TTTTTTTT..',
    '.STTTTTTTTS.',
    '.STTTTTTTTS.',
    '..TTTTTTTT..',
    '...TTTTTT...',
    '...PPPPPP...',
    '...PPPPPP...',
    '..PPP..PPP..',
    '..BBB..BBB..',
  ]],
};

/** engineer — BACKEND */
export const engineer: SpriteDef = {
  w: 12,
  h: 16,
  palette: { Y: '#FFE14D', S: '#FFC89E', E: '#111111', T: '#4A7DE0', V: '#F4A24A', P: '#7A4A2B', B: '#3A2A1A' },
  frames: [[
    '...YYYYYY...',
    '..YYYYYYYY..',
    '..YYYYYYYY..',
    '...SSSSSS...',
    '...SESSES...',
    '...SSSSSS...',
    '...STTTTS...',
    '..SVTTTVVS..',
    '..SVTTTVVS..',
    '..SVTTTVVS..',
    '..STTTTTTS..',
    '...PPPPPP...',
    '...PPPPPP...',
    '...PPPPPP...',
    '..PPP..PPP..',
    '..BBB..BBB..',
  ]],
};

/** librarian — DATABASES */
export const librarian: SpriteDef = {
  w: 12,
  h: 16,
  palette: { G: '#C9CED8', S: '#FFC89E', D: '#111111', T: '#8A4FE0', P: '#7A4A2B', B: '#3A2A1A' },
  frames: [[
    '....GGGG....',
    '...GGGGGG...',
    '..GGGGGGGG..',
    '...SSSSSS...',
    '...SDSSDS...',
    '...SSSSSS...',
    '....SSSS....',
    '..TTTTTTTT..',
    '..STTTTTTS..',
    '..STTTTTTS..',
    '..TTTTTTTT..',
    '..TTTTTTTT..',
    '...PPPPPP...',
    '...PPPPPP...',
    '..PPP..PPP..',
    '..BBB..BBB..',
  ]],
};

/** robot — TOOLS & AI */
export const robot: SpriteDef = {
  w: 12,
  h: 16,
  palette: { C: '#36E7E0', M: '#C9CED8', m: '#8A8FA0', B: '#3A2A1A' },
  frames: [[
    '.....CC.....',
    '.....MM.....',
    '...MMMMMM...',
    '..MMMMMMMM..',
    '..MMCMMCMM..',
    '..MMMMMMMM..',
    '..MmmmmmmM..',
    '...MMMMMM...',
    '..MMMMMMMM..',
    '..MMCMMMCM..',
    '..MMMMMMMM..',
    '..MMMMMMMM..',
    '...MM..MM...',
    '...MM..MM...',
    '...MM..MM...',
    '...BB..BB...',
  ]],
};

/* ---------------- enemies ---------------- */

/** space-invader-like blob (11x8) */
export const invader: SpriteDef = {
  w: 11,
  h: 8,
  palette: { X: '#8B4FE0', W: '#FFFFFF' },
  frames: [[
    '..X.....X..',
    '...X...X...',
    '..XXXXXXX..',
    '.XXXXXXXXX.',
    'XXWXXXXXWXX',
    'XXXXXXXXXXX',
    'X.XXXXXXX.X',
    '...XX.XX...',
  ]],
};

/** ghost (9x9), 2 frames: wavy bottom shifts */
const ghostBody = [
  '...XXX...',
  '..XXXXX..',
  '.XXXXXXX.',
  '.XWXXXWX.',
  '.XXXXXXX.',
  '.XXXXXXX.',
  '.XXXXXXX.',
  '.XXXXXXX.',
];
export const ghost: SpriteDef = {
  w: 9,
  h: 9,
  palette: { X: '#FF4FA3', W: '#FFFFFF' },
  frames: [[...ghostBody, 'XX.XXX.XX'], [...ghostBody, 'X.XXX.XX.']],
};

/* ---------------- pickups & icons ---------------- */

export const trophy: SpriteDef = {
  w: 10,
  h: 10,
  palette: { Y: '#FFD23F', H: '#D8A020' },
  frames: [[
    '.YYYYYYYY.',
    'YYYYYYYYYY',
    'HYYYYYYYYH',
    'HYYYYYYYYH',
    '.HYYYYYYH.',
    '..YYYYYY..',
    '...YYYY...',
    '...YYYY...',
    '..YYYYYY..',
    '.YYYYYYYY.',
  ]],
};

export const medal: SpriteDef = {
  w: 8,
  h: 8,
  palette: { R: '#FF4FA3', B: '#3E6FE0', Y: '#FFE14D', W: '#FFFFFF' },
  frames: [[
    '..RRBB..',
    '..RRBB..',
    '...RB...',
    '..YYYY..',
    '.YYYYYY.',
    '.YWYYYY.',
    '.YYYYYY.',
    '..YYYY..',
  ]],
};

export const mushroom: SpriteDef = {
  w: 8,
  h: 8,
  palette: { R: '#E23B3B', W: '#FFF6E8' },
  frames: [[
    '..RRRR..',
    '.RRWRRR.',
    'RWRRRWRR',
    'RRRRRRRR',
    '.RRRRRR.',
    '..WWWW..',
    '..WWWW..',
    '..WWWW..',
  ]],
};

/** cute sitting cat (12x11), 2 frames: eyes open -> blink */
export const cat: SpriteDef = {
  w: 12,
  h: 11,
  palette: {
    O: '#F4A24A', // orange fur
    D: '#D97B2B', // tabby stripes
    C: '#FFE8C9', // cream muzzle/belly
    K: '#1B1B2E', // eyes
    P: '#FF8FB3', // inner ears + nose
    W: '#FFFFFF', // whiskers
  },
  frames: [
    [
      'OO........OO',
      'OOO......OOO',
      'OOPO....OPOO',
      'OODDOODDOOOO',
      'OOKOOOOOOKOO',
      'OOOOOOPOOOOO',
      'WOCCCCCCCCOW',
      '.OOOOOOOOOO.',
      '.OOCCCCCCOO.',
      '.OOCCCCCCOO.',
      '..OOOOOOOO..',
    ],
    [
      'OO........OO',
      'OOO......OOO',
      'OOPO....OPOO',
      'OODDOODDOOOO',
      'OOOOOOOOOOOO',
      'OOOOOOPOOOOO',
      'WOCCCCCCCCOW',
      '.OOOOOOOOOO.',
      '.OOCCCCCCOO.',
      '.OOCCCCCCOO.',
      '..OOOOOOOO..',
    ],
  ],
};

/** coin (6x8), 2 frames: spins wide -> thin */
export const coin: SpriteDef = {
  w: 6,
  h: 8,
  palette: { Y: '#FFE14D', W: '#FFFFFF' },
  frames: [
    [
      '.YYYY.',
      'YYYYYY',
      'YWYYYY',
      'YYYYYY',
      'YYYYYY',
      'YWYYYY',
      'YYYYYY',
      '.YYYY.',
    ],
    [
      '..YY..',
      '..YY..',
      '..WY..',
      '..YY..',
      '..YY..',
      '..WY..',
      '..YY..',
      '..YY..',
    ],
  ],
};

export const heart: SpriteDef = {
  w: 7,
  h: 6,
  palette: { R: '#FF4FA3', W: '#FFFFFF' },
  frames: [[
    '.RR.RR.',
    'RRRRRRR',
    'RWRRRRR',
    'RRRRRRR',
    '.RRRRR.',
    '..RRR..',
  ]],
};

export const padlock: SpriteDef = {
  w: 8,
  h: 10,
  palette: { M: '#9AA0B0', Y: '#FFE14D', W: '#FFFFFF', K: '#111111' },
  frames: [[
    '..MMMM..',
    '.M....M.',
    '.M....M.',
    'MMMMMMMM',
    'MYYYYYYM',
    'MYWWYYYM',
    'MYYYYYYM',
    'MYYKKYYM',
    'MYYYYYYM',
    'MMMMMMMM',
  ]],
};

/** lookup for skill category -> character sprite */
export const characterSprites = { wizard, artist, engineer, librarian, robot } as const;

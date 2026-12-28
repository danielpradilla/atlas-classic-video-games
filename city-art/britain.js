// Coordinates are sprite pixels. Every painted shape gets a one-pixel dark outline,
// except shapes painted in k, which stay hairline thin (finials, masts, cables).
function art(width, height, draw) {
  const px = Array.from({length: height}, () => Array(width).fill('.'));
  const dot = (c, x, y) => { if (px[y]?.[x]) px[y][x] = c; };
  const box = (c, x, y, w = 1, h = 1) => {
    for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) dot(c, i, j);
  };
  const grid = (c, x, y, nx, ny, dx, dy, w = 1, h = 1) => {
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) box(c, x + i * dx, y + j * dy, w, h);
  };
  // Light comes from the left.
  const wall = ([lit, mid, dark], x, y, w, h) => {
    box(mid, x, y, w, h); box(lit, x, y, 1, h); box(dark, x + w - 1, y, 1, h);
  };
  const crenels = (c, x, y, w) => grid(c, x, y, Math.ceil(w / 2), 1, 2, 1);
  // Gable, roof or spire: x, y and w describe its full base box.
  const peak = ([lit, , dark], x, y, w, h) => {
    const tip = w % 2 ? 1 : 2;
    for (let j = 0; j < h; j++) {
      const n = tip + 2 * Math.round((w - tip) / 2 * j / Math.max(1, h - 1));
      const left = x + (w - n) / 2;
      box(lit, left, y + j, Math.ceil(n / 2)); box(dark, left + Math.ceil(n / 2), y + j, Math.floor(n / 2));
    }
  };
  // Spaces in stamped rows leave the pixel below untouched; dots erase it.
  const stamp = (x, y, rows) => rows.forEach((row, j) => [...row].forEach((c, i) => c !== ' ' && dot(c, x + i, y + j)));
  draw({box, grid, wall, crenels, peak, stamp});
  const solid = (x, y) => !'.k'.includes(px[y]?.[x] ?? '.');
  const stands = (x, y) => y === height - 1 && px[y - 1][x] !== '.';
  return px.map((row, y) => row.map((c, x) =>
    c === '.' && (solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1) || solid(x, y + 1) || stands(x, y)) ? 'k' : c).join(''));
}

// Materials: lit, middle, shaded.
const buff = 'yam', cream = 'wya', white = 'wch', grey = 'chs', slate = 'hsd', brick = 'nrR', tile = 'rRR', timber = 'anm', lead = 'css';

const ashbyCastle = art(27, 33, ({box, grid, wall, crenels, stamp}) => {
  wall(buff, 7, 7, 11, 25);
  stamp(11, 7, ['.......', ' ......', ' ......', '  .....', '  .....', '   ....', '    ...']);
  wall(buff, 2, 3, 5, 29); crenels('y', 2, 2, 5); box('m', 2, 6, 5);
  wall(buff, 16, 12, 5, 20); stamp(16, 12, ['..  .', '.   .']);
  wall(buff, 21, 26, 4, 6); stamp(22, 26, ['  .', '  .']);
  grid('k', 4, 9, 1, 4, 1, 6, 1, 3); grid('k', 18, 17, 1, 2, 1, 6, 1, 3);
  stamp(8, 11, [' k ', 'kbk', 'kbk', 'yyy']);
  stamp(8, 18, [' k   k ', 'kbk kbk', 'kbk kbk', 'kbk kbk', 'yyy yyy']);
  stamp(9, 26, [' mmm ', 'mkkkm', 'mkkkm', 'mkkkm', 'mkkkm', 'mkkkm']);
  box('m', 7, 16, 9); box('m', 7, 24, 9); box('g', 19, 13, 1, 2); box('g', 14, 14, 2); box('L', 14, 13);
});
const loudounMonument = art(13, 24, ({wall, peak, stamp}) => {
  stamp(5, 0, [' k ', 'kkk', ' k ']);
  peak(buff, 4, 3, 5, 6); wall(buff, 4, 9, 5, 4);
  stamp(3, 8, ['y     m', 'y k k m', 'a k k m', 'a a a m']);
  wall(buff, 3, 13, 7, 7); peak(buff, 3, 11, 3, 3); peak(buff, 7, 11, 3, 3);
  stamp(4, 15, ['k k k', 'w w w', 'c c c', 'k k k']);
  wall(buff, 2, 20, 9, 1); wall(grey, 1, 21, 11, 2);
});

const kingsChapel = art(26, 33, ({box, grid, wall, peak, stamp}) => {
  wall(cream, 5, 11, 16, 21); peak(cream, 5, 7, 16, 5);
  for (const x of [2, 20]) {
    wall(cream, x, 7, 4, 25); peak(cream, x, 2, 4, 5); box('a', x, 8, 4);
    grid('a', x + 1, 10, 2, 2, 1, 5, 1, 3); grid('k', x + 1, 6, 2, 1, 1, 1); box('m', x, 20, 4); box('m', x, 26, 4);
    box('k', x + 1, 0, 2, 2);
  }
  stamp(7, 11, [
    '    kkkk    ', '  kklwwlkk  ', ' kllwllwllk ', 'kllwlwwlwllk', 'klwllwwllwlk', 'klwllwwllwlk',
    'kwwwwwwwwwwk', 'kbwblwwbbwbk', 'kbwblwwbbwbk', 'kbwbbwwbbwbk', 'kbwbbwwbbwbk', 'aaaaaaaaaaaa']);
  stamp(9, 25, ['mmmmmmmm', 'mwakkawm', 'mwknnkwm', 'mwknmkwm', 'mwknmkwm', 'mwknmkwm', 'mwknmkwm']);
});
const mathematicalBridge = art(22, 12, ({stamp}) => stamp(0, 1, [
  '      kkkkkkkkkk      ',
  '   kkkaaaaaaaaaakkk   ',
  'kkkaaankkakkakknaaakkk',
  'kaankknkkakkakknkknaak',
  'knkaknkkaakkaakknkaknk',
  'knkkaankkakkakknaakknk',
  'kaaaaaaaaaaaaaaaaaaaak',
  'knnnnmmkkkkkkkkmmnnnnk',
  'khcknmkk......kkmnkchk',
  'khhkkk..........kkkshk',
  'khskk............kkssk',
]));

const chelmsfordCathedral = art(29, 34, ({box, grid, wall, crenels, peak, stamp}) => {
  box('k', 7, 0, 1, 4); peak(['c', 't', 't'], 6, 4, 3, 6); wall(white, 5, 9, 5, 3); grid('b', 6, 10, 2, 1, 2, 1, 1, 2);
  wall(grey, 2, 14, 11, 19); crenels('c', 2, 12, 11); box('w', 2, 13, 11); box('h', 12, 13);
  box('k', 2, 10, 1, 2); box('k', 12, 10, 1, 2);
  stamp(4, 15, [' kk kk ', 'kbk kbk', 'kbk kbk', 'www www']);
  box('w', 2, 20, 11); stamp(5, 22, [' kkk ', 'kblbk', 'kbwbk', 'wwwww']);
  stamp(5, 27, [' www ', 'wkkkw', 'wknkw', 'wknkw', 'wknkw', 'wknkw']);
  box('s', 11, 21, 1, 12); box('c', 3, 25); box('s', 9, 26); box('s', 4, 21);
  wall(grey, 13, 20, 14, 13); crenels('c', 13, 18, 14); box('w', 13, 19, 14); box('s', 13, 20, 14);
  for (const x of [15, 19, 23]) stamp(x, 23, [' k ', 'kbk', 'klk', 'kbk', 'kbk', 'www']);
  grid('c', 14, 23, 4, 1, 4, 1, 1, 9); box('s', 13, 31, 14);
});
const shireHall = art(22, 18, ({box, grid, wall, peak}) => {
  wall(white, 1, 5, 20, 12); box('w', 1, 5, 20); box('h', 1, 6, 20);
  peak(['w', 'c', 'c'], 5, 1, 12, 4); box('h', 10, 3, 2); box('w', 5, 5, 12);
  grid('k', 2, 8, 5, 1, 4, 1, 2, 3); grid('b', 2, 9, 5, 1, 4, 1, 1, 2);
  grid('w', 5, 7, 4, 1, 4, 1, 1, 5); grid('h', 6, 7, 4, 1, 4, 1, 1, 5);
  box('h', 1, 12, 20); grid('k', 2, 14, 5, 1, 4, 1, 2, 3); box('n', 10, 15, 2, 2);
});

const colchesterCastle = art(30, 25, ({box, grid, wall, crenels, peak, stamp}) => {
  const stone = 'anm';
  wall(stone, 5, 9, 20, 15); box('y', 5, 8, 20); crenels('a', 6, 7, 19);
  for (const x of [1, 23]) { wall(stone, x, 7, 6, 17); box('y', x, 7, 6); crenels('a', x, 6, 6); box('m', x + 5, 8, 1, 16); }
  peak(tile, 23, 1, 6, 4); wall(cream, 24, 5, 4, 2); box('k', 25, 5, 2, 2); box('r', 23, 4, 6);
  grid('m', 9, 9, 4, 1, 4, 1, 1, 15); grid('a', 10, 9, 4, 1, 4, 1, 1, 15);
  grid('r', 2, 12, 4, 1, 7, 1, 3); grid('r', 3, 18, 4, 1, 7, 1, 2); grid('y', 7, 15, 5, 1, 4, 1); grid('y', 3, 21, 2, 1, 22, 1, 2);
  grid('k', 3, 9, 2, 2, 22, 6, 2, 3); grid('k', 7, 11, 2, 1, 15, 1, 1, 3); grid('k', 11, 11, 3, 1, 4, 1, 1, 3);
  stamp(12, 16, [' yyyy ', 'yakkay', 'yknnky', 'yknmky', 'yknmky', 'yknmky', 'yknmky', 'yknmky']);
});
const jumbo = art(19, 24, ({box, grid, wall, peak}) => {
  box('k', 9, 0); wall(white, 8, 1, 3, 2); peak(['h', 's', 's'], 2, 3, 15, 4); box('g', 5, 6, 9); box('G', 11, 6, 3);
  wall(brick, 1, 7, 17, 4); box('a', 1, 7, 17); box('R', 1, 10, 17); grid('n', 3, 9, 7, 1, 2, 1);
  wall(brick, 2, 11, 15, 12);
  // Tall arches between brick piers, with a stone band at half height.
  for (const x of [5, 11]) { box('k', x, 13, 3, 10); box('k', x + 1, 12); box('n', x - 1, 13, 1, 10); }
  box('a', 2, 17, 3); box('a', 8, 17, 3); box('m', 14, 17, 3); box('a', 2, 21, 3, 2); box('a', 8, 21, 3, 2); box('m', 14, 21, 3, 2);
});

const derbyCathedral = art(28, 34, ({box, grid, wall, crenels, peak, stamp}) => {
  for (const x of [2, 13]) { box('k', x + 1, 0, 1, 2); peak(buff, x, 2, 3, 5); }
  wall(buff, 2, 8, 14, 25); crenels('y', 5, 7, 9); box('y', 2, 9, 14);
  wall(buff, 2, 7, 3, 26); wall(buff, 13, 7, 3, 26);
  stamp(6, 11, ['  kkk  ', ' kblbk ', 'kbwbwbk', 'kbwbwbk', 'kbwbwbk', 'yyyyyyy']);
  box('m', 2, 18, 14); box('y', 2, 17, 14); box('m', 2, 25, 14); box('y', 2, 24, 14);
  stamp(7, 19, [' kkk ', 'kbwbk', 'kbwbk', 'yyyyy']);
  stamp(6, 26, ['  yyy  ', ' ykkky ', 'ykkrkky', 'ykrrrky', 'ykrrrky', 'ykrrrky', 'ykrrrky']);
  wall(cream, 16, 21, 10, 12); box('w', 16, 20, 10); grid('w', 17, 19, 5, 1, 2, 1); box('a', 16, 22, 10);
  for (const x of [18, 22]) stamp(x, 24, [' kk ', 'kblk', 'kblk', 'kbbk', 'kbbk', 'wwww']);
  box('a', 16, 31, 10);
});
const silkMill = art(22, 23, ({box, grid, wall, peak, stamp}) => {
  wall(brick, 8, 12, 13, 10); peak(['h', 's', 's'], 6, 8, 17, 4); box('a', 8, 12, 13); box('n', 8, 13, 1, 9);
  grid('k', 10, 14, 4, 2, 3, 4, 1, 3); grid('c', 10, 15, 4, 2, 3, 4);
  wall(brick, 2, 6, 7, 16); box('a', 1, 5, 9); peak(['h', 's', 's'], 1, 2, 9, 3); box('k', 5, 0, 1, 2);
  stamp(3, 7, ['akkka', 'akkka', 'akkka', 'aaaaa']); box('y', 5, 8, 1, 2);
  box('k', 4, 13, 1, 3); box('k', 6, 13, 1, 3); box('c', 4, 14); box('c', 6, 14);
  stamp(3, 18, ['aaaaa', 'akkka', 'akGka', 'akGka']);
});

const dunblaneCathedral = art(30, 33, ({box, wall, crenels, peak, stamp}) => {
  // Nave gable on the left; the older square tower stands against the long south wall.
  wall(buff, 13, 19, 16, 13); box('s', 11, 14, 17, 5); box('h', 11, 14, 17); box('d', 11, 18, 18);
  box('y', 12, 24, 17);
  for (const x of [14, 25]) stamp(x, 20, [' k ', 'kbk', 'kbk']);
  for (const x of [14, 25]) stamp(x, 26, [' k ', 'kbk', 'klk', 'kbk', 'yyy']);
  wall(buff, 18, 9, 7, 23); crenels('y', 18, 8, 7); peak(slate, 19, 2, 5, 6); box('k', 21, 0, 1, 2);
  stamp(20, 11, ['kak', 'kak', 'aaa', 'aaa', 'kak', 'kak']); box('m', 18, 10, 7); box('m', 18, 18, 7); box('m', 18, 25, 7);
  box('k', 21, 20, 1, 3); box('k', 21, 27, 1, 3);
  wall(buff, 2, 16, 11, 16); peak(['a', 'a', 'a'], 2, 9, 11, 8); box('y', 1, 16, 2, 16); box('m', 12, 16, 2, 16);
  peak(buff, 1, 12, 2, 4); peak(['a', 'm', 'm'], 12, 12, 2, 4); box('k', 7, 7, 1, 2);
  stamp(6, 12, [' k ', 'kbk', ' k ']);
  stamp(4, 16, [' k k k ', 'kbkbkbk', 'klklklk', 'kbkbkbk', 'kbkbkbk', 'kbkbkbk', 'kbkbkbk', 'yyyyyyy']);
  stamp(5, 25, ['  y  ', ' yky ', 'ykkky', 'yknky', 'yknky', 'yknky', 'yknky']);
});
const goldPostbox = art(13, 22, ({box, wall, stamp}) => {
  stamp(1, 1, ['   yyyyf   ', ' yywyyyyff ', 'ywyyyyyyffn', 'fffffffffnn']);
  wall('yyf', 2, 5, 9, 14); box('w', 3, 5, 1, 13); box('f', 9, 5, 1, 14); box('n', 10, 5, 1, 14);
  box('n', 2, 5, 9); box('k', 4, 7, 5); box('n', 4, 8, 5);
  stamp(4, 10, ['kkkkk', 'kwwwk', 'kwhwk', 'kwwwk', 'kkkkk']); box('n', 5, 16, 3); box('n', 6, 17);
  box('n', 2, 18, 9); wall('sdd', 1, 19, 11, 2);
});

const discovery = art(30, 33, ({box, stamp}) => {
  // Rigging first, then furled sails, hull and funnel over it.
  for (const [x, top] of [[7, 3], [15, 0], [22, 4]]) {
    box('k', x, top, 1, 24 - top);
    for (let j = 0; j < 12; j++) { const n = Math.floor(j / 3); box('h', x - 1 - n, 12 + j); box('h', x + 1 + n, 12 + j); }
  }
  const bare = [[4, 7, 7], [3, 12, 9], [12, 4, 7], [11, 9, 9], [10, 14, 11]];
  for (const [x, y, w] of bare) { box('w', x, y, w); box('a', x + 1, y + 1, w - 2); }
  box('a', 22, 9, 5); box('w', 23, 15, 4, 5); box('c', 26, 16, 1, 4); box('y', 21, 14, 7);
  stamp(0, 19, ['kk', ' kkk', '   kk', '    k']);
  box('b', 15, 1, 3); box('w', 15, 2, 3); box('k', 15, 0, 1, 4);
  box('y', 17, 17, 3, 6); box('a', 19, 17, 1, 6); box('k', 17, 16, 3);
  box('w', 10, 22, 4, 2); box('c', 12, 22, 2, 2); box('n', 22, 22, 5, 2); box('k', 23, 22); box('k', 25, 22);
  stamp(3, 24, [
    'aaaaaaaaaaaaaaaaaaaaaaaaa',
    'kdddddddddddddddddddddddk',
    ' kdwddwddwddwddwddwddwddk',
    ' kdddddddddddddddddddddk ',
    '  kyyyyyyyyyyyyyyyyyyyk  ',
    '  krrrrrrrrrrrrrrrrrrRk  ',
    '   krrrrrrrrrrrrrrrrRk   ',
    '    kRRRRRRRRRRRRRRRk    ',
    '     kkkkkkkkkkkkkkk     ']);
});
const vaDundee = art(22, 15, ({stamp}) => stamp(0, 1, [
  '.kkkkkkkkkkkkkk.......',
  'kwwwwwwwwwwwwwwkkkkkk.',
  'khhhhhhhhhhhhhkcccccck',
  '.kwwwwwwwwwwwwkssssssk',
  '.kshshshshshshkccccck.',
  '..kwwwwwwwwwwkssssssk.',
  '..khhhhhhhhhhkcccccck.',
  '...kwwwwwwwwkksssssk..',
  '...kshshshskkdkccckk..',
  '....kwwwwwwkldkssskk..',
  '....khhhhhkkldkccck...',
  '.....kwwwkklldkssk....',
  '.....kssskkyydkcck....',
  '.....kkkkkkkkkkkkk....',
]));

const thaxtedWindmill = art(29, 34, ({box, stamp}) => {
  // Tapering brick tower with a boat-shaped cap.
  for (let j = 0; j < 20; j++) {
    const n = 4 + Math.floor(j / 6);
    box('n', 14 - n, 13 + j, 2); box('r', 16 - n, 13 + j, 2 * n - 4); box('R', 12 + n, 13 + j, 3);
  }
  stamp(9, 6, ['   wwwww   ', '  wwwwwcc  ', ' wwwwwwccc ', 'wwwwwwwcccc', 'wwwwwwwcccc', 'hhhhhhhhhhh']);
  box('w', 8, 12, 13); box('h', 14, 12, 7);
  stamp(13, 17, ['kkk', 'kck', 'www']); stamp(16, 22, ['kk', 'kc', 'ww']);
  stamp(12, 27, [' www ', 'wkkkw', 'wkGkw', 'wkGkw', 'wkGkw', 'wkGkw']);
  // Diagonal lattice sails around the hub at 14, 11.
  for (let i = 2; i < 12; i++) for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const x = 14 + sx * i, y = 11 + sy * i;
    box('k', x, y);
    if (i > 3) { box(i % 2 ? 'w' : 'c', x - sy, y + sx); box(i % 2 ? 'c' : 'w', x - 2 * sy, y + 2 * sx); box('k', x - sy, y + sx * 2); }
  }
  stamp(13, 10, ['kkk', 'kfk', 'kkk']);
});
const cressingBarn = art(22, 16, ({box, grid, wall, stamp}) => {
  wall(timber, 2, 9, 18, 6); grid('m', 3, 9, 9, 1, 2, 1, 1, 6); box('h', 2, 14, 18);
  stamp(1, 1, [
    '     rrrrrrrrrr     ', '    nrrRrrRrrRrR    ', '    rrrrrrrrrrRR    ', '   nrRrrRrrRrrRrR   ', '   rrrrrrrrrrrrRR   ',
    '  nrrRrrRrrRrrRrRR  ', '  rrrrrrrrrrrrrrRR  ', ' nrRrrRrrRrrRrrRrRR ', 'nRRRRRRRRRRRRRRRRRRR']);
  stamp(7, 6, ['   rr   ', '  rRRR  ', ' raaaaR ', 'rakkkkaR', ' akmmka ', ' akmmka ', ' akmmka ', ' akmmka ', ' akmmka ']);
});

const guildfordCathedral = art(29, 34, ({box, grid, wall, stamp}) => {
  // Central tower and gold angel behind the stepped west front.
  stamp(12, 0, ['  k  ', 'y k y', ' yfy ', '  f  ', '  k  ']);
  wall(brick, 8, 6, 13, 14); box('a', 8, 6, 13); box('n', 8, 7, 3, 13); box('R', 18, 7, 3, 13);
  grid('k', 11, 9, 4, 1, 2, 1, 1, 6); box('a', 11, 15, 7);
  box('t', 6, 19, 17); box('l', 6, 19, 8);
  wall(brick, 5, 20, 19, 13); box('a', 5, 20, 19); wall(brick, 1, 25, 5, 8); wall(brick, 23, 25, 5, 8); box('a', 1, 25, 5); box('a', 23, 25, 5);
  box('n', 8, 21, 1, 12); box('R', 20, 21, 1, 12);
  for (const x of [10, 13, 16]) { stamp(x, 21, ['aka', 'kbk', 'klk', 'kbk', 'kbk', 'kbk', 'aaa']); stamp(x, 29, ['aaa', 'kyk', 'kfk', 'kfk']); }
  grid('k', 6, 24, 2, 1, 16, 1, 1, 6); grid('k', 3, 28, 2, 1, 22, 1, 1, 3);
});
const guildhallClock = art(20, 24, ({box, grid, wall, peak, stamp}) => {
  box('k', 6, 0, 1, 2); peak(['c', 's', 's'], 4, 2, 5, 3); wall(white, 4, 5, 5, 3); grid('k', 5, 5, 2, 1, 2, 1, 1, 3);
  peak(['w', 'c', 'c'], 1, 7, 11, 4); box('n', 6, 9); wall(timber, 1, 11, 11, 12); box('w', 1, 11, 11);
  stamp(2, 13, ['kkkkkkkkk', 'klckblkbk', 'klckbbkbk', 'kckkbkkbk', 'kbbkbbkbk', 'kkkkkkkkk']);
  box('w', 1, 19, 11); grid('n', 2, 19, 5, 1, 2, 1);
  stamp(2, 21, ['kkykkkykk', 'kGkGGGkGk']);
  // The gilt clock hangs over the High Street on its long bracket.
  box('k', 10, 9, 6); box('y', 10, 10, 5);
  box('k', 11, 11, 1, 9);
  stamp(12, 11, [' yyyyy ', 'ywwkwwy', 'ywwkwwy', 'ywwkkwy', 'ywwwwwf', 'ywwwwwf', ' fffff ', '  fff  ']);
});

const liverBuilding = art(30, 34, ({box, grid, wall, peak, stamp}) => {
  wall(white, 1, 18, 28, 15); box('w', 1, 18, 28); box('s', 1, 19, 28);
  grid('s', 3, 21, 13, 3, 2, 3, 1, 2); grid('k', 3, 30, 13, 1, 2, 1, 1, 3); box('w', 1, 29, 28); box('h', 2, 28, 27);
  for (const x of [3, 18]) {
    const bird = [' l   ll', ' tt  t ', '  tttt ', '   tt  '];
    stamp(x + 1, 1, x < 9 ? bird.map(row => [...row].reverse().join('')) : bird);
    peak(white, x + 3, 4, 3, 2); wall(white, x + 2, 6, 5, 3); grid('s', x + 3, 6, 2, 1, 2, 1, 1, 3);
    wall(white, x + 1, 9, 7, 8); wall(white, x, 17, 9, 16); box('w', x, 17, 9);
    stamp(x + 2, 10, [' kkk ', 'kwkwk', 'kwkkk', 'kwwwk', ' kkk ']);
    grid('s', x + 2, 20, 3, 3, 2, 3, 1, 2); box('w', x, 29, 9); box('h', x + 1, 16, 7);
    stamp(x + 2, 30, [' kkk ', 'kknkk', 'kknkk']);
  }
});
const metropolitanCathedral = art(22, 24, ({box, grid, wall, stamp}) => {
  grid('k', 7, 0, 3, 1, 3, 1); grid('c', 7, 1, 3, 1, 3, 1, 1, 4); box('h', 7, 4, 7);
  wall(white, 7, 5, 7, 5); stamp(8, 5, ['rfybl', 'rfybl', 'fyltb', 'fyltb', 'yltbp']);
  for (let j = 0; j < 8; j++) {
    const n = 4 + Math.floor(j * .9);
    box('c', 10 - n, 10 + j, n); box('h', 10, 10 + j, n + 1); box('w', 10 - Math.floor(n / 2), 10 + j); box('s', 10 + Math.ceil(n / 2), 10 + j);
  }
  wall(white, 2, 18, 17, 5); grid('b', 3, 19, 8, 1, 2, 1, 1, 3); box('w', 1, 18, 19);
  stamp(1, 18, ['w', 'w', 'w', 'w', 'w']); box('h', 19, 18, 1, 5);
  stamp(8, 17, ['wwwww', 'wrkbw', 'wkkkw', 'wknkw', 'wknkw', 'wknkw']);
});

const towerBridge = art(30, 32, ({box, grid, wall, peak, stamp}) => {
  // Suspension chains, high walkways and closed bascules between the two towers.
  stamp(0, 15, [
    '     b                  b     ', '    bl                  lb    ', '   blk                  klb   ', '  bl k                  k lb  ',
    'bbl  k                  k  lbb', 'll k k                  k k ll', 'k  k k                  k k  k']);
  box('l', 12, 11, 6); box('b', 12, 12, 6, 2); grid('w', 12, 12, 3, 1, 2, 1); box('l', 12, 14, 6);
  box('w', 1, 22, 28); box('b', 1, 23, 28, 2); grid('l', 1, 24, 10, 1, 3, 1); stamp(12, 25, ['bbkkbb', 'bk  kb']);
  for (const x of [5, 18]) {
    box('k', x + 3, 0, 1, 2);
    peak(['h', 's', 's'], x + 1, 2, 5, 6); for (const i of [x, x + 6]) { box('k', i, 4); peak(['w', 'h', 'h'], i, 5, 1, 3); }
    wall(cream, x, 8, 7, 14); box('w', x, 8, 7); box('a', x, 15, 7);
    stamp(x + 2, 10, ['kbk', 'kbk', 'kbk', 'yyy']); stamp(x + 1, 16, [' kkk ', 'kkkkk', 'kkkkk', 'kkkkk', 'kkkkk', 'kkkkk']);
    stamp(x + 2, 17, ['bbb', 'bbb', 'lll', 'lll', 'lll']);
    wall(grey, x - 1, 25, 9, 6); box('w', x - 1, 25, 9); grid('s', x + 1, 27, 3, 2, 2, 2);
  }
});
const elizabethTower = art(11, 24, ({box, grid, wall, peak, stamp}) => {
  box('k', 5, 0); peak(['h', 's', 's'], 4, 1, 3, 2); box('y', 4, 3, 3); peak(['h', 's', 's'], 2, 4, 7, 3); box('y', 1, 7, 9);
  wall(cream, 1, 8, 9, 6); stamp(2, 8, [' kkkkk ', ' kwkwk ', ' kwkwk ', ' kwwkk ', ' kwwwk ', ' kkkkk ']);
  box('y', 1, 14, 9); wall('yam', 2, 15, 7, 8); grid('m', 3, 15, 3, 1, 2, 1, 1, 7); box('y', 2, 19, 7);
});

const southwellMinster = art(29, 34, ({box, grid, wall, peak, stamp}) => {
  // Lead "pepperpot" spires on the Norman west towers.
  wall(buff, 9, 11, 11, 7); box('y', 9, 11, 11); grid('k', 11, 13, 4, 1, 2, 1, 1, 3);
  wall(buff, 9, 20, 11, 13); peak(buff, 9, 16, 11, 5);
  stamp(10, 19, ['   kkk   ', ' kkbwbkk ', 'kbwbwbwbk', 'klwlwlwlk', 'kbwbwbwbk', 'kbwbwbwbk', 'yyyyyyyyy']);
  stamp(11, 27, ['  yyy  ', ' ykkky ', 'ykknkky', 'ykknkky', 'ykknkky', 'ykknkky']);
  for (const x of [2, 20]) {
    box('k', x + 3, 0, 1, 2); peak(lead, x, 2, 7, 9); wall(buff, x, 11, 7, 22);
    box('y', x, 11, 7); grid('k', x + 1, 13, 3, 1, 2, 1, 1, 3); box('m', x, 17, 7);
    stamp(x + 1, 19, [' kkk ', 'kakak', 'kakak', 'yyyyy']); box('m', x, 24, 7); stamp(x + 2, 26, [' k ', 'kbk', 'kbk', 'yyy']);
  }
});
const majorOak = art(22, 21, ({stamp}) => stamp(0, 0, [
  '       kkkkkkk        ',
  '    kkkLLLLLggkkk     ',
  '  kkLLLLgLLLggggGkkk  ',
  ' kLLLgLLLLggLLLggGGGk ',
  ' kLLgggLLggLLLggggGGk ',
  'kLLggGggggLLgggGggGGGk',
  'kLgggGGgLLLgggGGgLLgGk',
  'kgLLggGggLggGggggLggGk',
  'kLLggggGgggGGgLLggGGGk',
  'kggggGGGGgGGgLLggGGGGk',
  ' kGGGGkkGGGkGgggkGGGk ',
  '  kkkkankkGkaGGknkkk  ',
  '   kn knnkkkankknnk   ',
  '   ka  kannaanmk ak   ',
  '   ka   knannmk  ak   ',
  '   ka   kaknnmk  ak   ',
  '   ka  kankknmmk ak   ',
  '   ka  kankknmmk ak   ',
  '   ka kaankknnmmkak   ',
  '   kakaannnnnnmmmkk   ',
  '   kkkkkkkkkkkkkkkk   ',
]));

const gibbon = [
  '     mm ', '      m ', '  mmm m ', ' mwwwmm ', ' mkwkmm ', '  wwwnm ', '  nnnn  ', ' nnnnn  ', ' n nnn  ', 'n  n nn ', '  nn  n '];
const paleGibbon = gibbon.map(row => [...row].reverse().map(c => ({m: 'a', n: 'y'})[c] ?? c).join(''));
const gibbonForest = art(29, 31, ({box, stamp}) => {
  // Tall poles and slack ropes with two gibbons swinging between them.
  for (const [x, y] of [[2, 6], [13, 2], [25, 5]]) { box('a', x, y, 1, 30 - y); box('n', x + 1, y, 1, 30 - y); box('m', x - 1, y + 2, 4); box('y', x, y, 1, 3); }
  stamp(4, 9, ['kk     kk', '  kk kk  ', '    k    ']); stamp(15, 8, ['k        kk', ' kk    kkk', '   kkkk']);
  stamp(4, 21, ['        k', 'kkk  kkk', '   kk']); stamp(15, 20, ['kk        ', '  kkk  kkk', '     kk']);
  stamp(4, 10, gibbon); stamp(16, 9, paleGibbon);
  box('L', 1, 28, 4, 2); box('g', 3, 28, 3, 2); box('L', 12, 27, 3, 3); box('g', 13, 28, 4, 2); box('L', 23, 28, 3, 2); box('g', 25, 27, 3, 3); box('L', 13, 2, 2); box('g', 12, 3);
});
const twycrossChurch = art(22, 21, ({box, wall, crenels, stamp}) => {
  box('k', 5, 0, 1, 3); wall(buff, 2, 5, 8, 15); crenels('y', 2, 4, 8); box('m', 2, 7, 8);
  stamp(4, 8, [' kk ', 'kkkk', 'knnk', 'yyyy']); box('m', 2, 13, 8); box('k', 5, 15, 1, 3); box('b', 5, 16);
  wall(buff, 10, 12, 11, 8); stamp(10, 8, ['hhhhhhhhhh ', 'sssssssssss', 'ssdsssdsssd', 'ddddddddddd']);
  for (const x of [11, 17]) stamp(x, 13, [' k ', 'kbk', 'klk', 'yyy']);
  box('m', 14, 14, 2, 6); box('y', 14, 14, 1, 6); box('m', 10, 19, 11);
});

const winterGardens = art(30, 28, ({box, grid, wall, stamp}) => {
  // Glazed stair tower with stepped 1930s wings and a rounded sun terrace.
  box('k', 13, 0, 1, 4); box('r', 14, 1, 3, 2);
  wall(white, 9, 5, 9, 22); box('w', 9, 5, 9); box('h', 9, 7, 9);
  box('k', 11, 9, 5, 14); grid('l', 12, 10, 2, 4, 2, 3, 1, 2); grid('b', 12, 12, 2, 4, 2, 3); box('w', 13, 9, 1, 14);
  wall(white, 1, 13, 8, 14); box('w', 1, 13, 8); box('h', 1, 15, 8); box('s', 1, 17, 7, 3); box('l', 1, 18, 7); grid('w', 3, 17, 2, 1, 3, 1, 1, 3);
  box('b', 1, 22, 7, 3); grid('w', 2, 22, 3, 1, 2, 1, 1, 3); box('h', 1, 25, 8);
  wall(white, 18, 11, 8, 16); box('w', 18, 11, 8); box('h', 18, 13, 8);
  wall(white, 18, 17, 11, 10); box('w', 18, 16, 10); box('h', 18, 20, 11); grid('k', 19, 14, 5, 1, 2, 1, 1, 2);
  box('b', 18, 18, 10, 2); grid('w', 20, 18, 3, 1, 3, 1, 1, 2); box('l', 18, 22, 10); box('b', 18, 23, 10, 2); grid('w', 20, 22, 3, 1, 3, 1, 1, 3); box('.', 28, 16); box('.', 28, 17);
  stamp(11, 23, ['kkkkk', 'knwnk', 'knwnk', 'knwnk']);
});
const stCatherines = art(18, 24, ({box, wall, crenels, peak, stamp}) => {
  const tower = (x, y, w, h) => { wall('wch', x, y, w, h); box('w', x + 1, y, 1, h); crenels('w', x - 1, y - 2, w + 2); box('c', x - 1, y - 1, w + 2); box('h', x, y, w); };
  box('k', 6, 0); peak(['h', 's', 's'], 4, 1, 5, 2); stamp(4, 3, ['lywlb', 'lyylb', 'lywlb']);
  tower(4, 8, 6, 15); tower(12, 14, 4, 9);
  box('k', 6, 11, 1, 2); box('k', 6, 16, 1, 2); box('k', 13, 17, 1, 2); box('k', 6, 20, 2, 3); box('h', 2, 22, 14);
  box('w', 1, 21, 3, 2); box('c', 10, 21, 2, 2);
});

const wakefieldCathedral = art(28, 34, ({box, grid, wall, crenels, peak, stamp}) => {
  // The tallest spire in Yorkshire, with crockets along its edges.
  peak(buff, 4, 1, 7, 15); stamp(2, 4, ['    k k', '', '', '   k   k', '', '', '  k     k', '', '', ' k       k']);
  box('k', 7, 0); box('k', 7, 11, 1, 2);
  wall(buff, 2, 17, 11, 16); crenels('y', 3, 16, 9); peak(buff, 1, 13, 3, 4); peak(buff, 11, 13, 3, 4);
  stamp(4, 18, [' kk kk ', 'kbk kbk', 'kbk kbk', 'yyy yyy']); box('m', 2, 23, 11);
  stamp(5, 25, [' yyy ', 'ykkky', 'ykrky', 'ykrky', 'ykrky', 'ykrky', 'ykrky', 'ykrky']);
  wall(buff, 13, 19, 13, 14); crenels('y', 13, 18, 13); box('y', 13, 19, 13); box('s', 13, 24, 13, 2); box('h', 13, 24, 13);
  grid('k', 15, 21, 4, 1, 3, 1, 1, 2); crenels('y', 13, 26, 13); box('a', 14, 26, 12);
  for (const x of [14, 18, 22]) stamp(x, 27, [' k ', 'kbk', 'klk', 'kbk', 'yyy']);
  grid('m', 17, 27, 2, 1, 4, 1, 1, 6);
});
const hepworth = art(22, 16, ({box, stamp}) => {
  // Sloping concrete blocks, each roof pitched its own way.
  const block = (c, x, w, left, right) => {
    for (let i = 0; i < w; i++) {
      const y = Math.round(left + (right - left) * i / (w - 1));
      box(c, x + i, y, 1, 15 - y); box('w', x + i, y);
    }
    box('k', x + w, Math.min(right, 8), 1, 15);
  };
  block('h', 1, 5, 7, 4); block('c', 7, 5, 1, 4); block('s', 13, 2, 6, 7); block('h', 16, 5, 5, 2);
  stamp(2, 9, ['kkk', 'kbl', 'kbb']); stamp(8, 6, ['kkk', 'kbl', 'kbb']); stamp(17, 7, ['kkk', 'kbl', 'kbb']);
  box('s', 1, 13, 5, 2); box('h', 7, 12, 5, 3); box('b', 8, 12, 3, 2); box('s', 16, 12, 5, 3);
});

const perchRock = art(19, 34, ({box, stamp}) => {
  box('k', 9, 0, 1, 2);
  stamp(5, 2, ['   rrr   ', '  rrrRR  ', '  kkkkk  ', '  lywlb  ', '  lyylb  ', '  lywlb  ', ' rrrrRRR ', 'k k k k k', 'rrrrrRRRR']);
  // White granite tower flaring towards its foot.
  for (let j = 0; j < 19; j++) {
    const n = 3 + (j > 5) + (j > 13) + (j > 17);
    box('w', 9 - n, 11 + j, n + 1); box('c', 10, 11 + j, n - 1); box('h', 8 + n, 11 + j, 2);
  }
  box('h', 6, 11, 7); box('k', 8, 14, 1, 2); box('k', 8, 19, 1, 2);
  stamp(8, 24, ['rrr', 'rkr', 'rkr']); for (let y = 27; y < 31; y++) box(y % 2 ? 'k' : 's', 8, y, 3);
  stamp(1, 29, ['  hh          s  ', ' hhhs hss  hhsss ', 'hhsshhssshhhsssdd', 'gssGssdgssGddsGdd']);
});
const fortPerchRock = art(22, 15, ({box, grid, wall, crenels, stamp}) => {
  const sandstone = 'anR';
  wall(sandstone, 1, 7, 20, 7); box('a', 1, 7, 20); crenels('a', 1, 6, 20); grid('k', 7, 9, 4, 1, 2, 1, 1, 2); box('R', 1, 12, 20);
  for (const x of [1, 16]) { wall(sandstone, x, 4, 5, 10); crenels('a', x, 3, 5); box('m', x, 6, 5); box('k', x + 2, 8, 1, 3); }
  stamp(8, 9, [' aaaa ', 'akkkka', 'akmmka', 'akmmka', 'akmmka']); box('k', 11, 0, 1, 6); box('r', 12, 1, 3); box('w', 12, 2, 3);
});

export default {
  'Ashby-de-la-Zouch': ['Ashby Castle', ashbyCastle, 'Loudoun Monument', loudounMonument, 'town'],
  'Cambridge': ['King’s College Chapel', kingsChapel, 'Mathematical Bridge', mathematicalBridge, 'town'],
  'Chelmsford': ['Chelmsford Cathedral', chelmsfordCathedral, 'Shire Hall', shireHall, 'town'],
  'Colchester': ['Colchester Castle', colchesterCastle, 'Jumbo Water Tower', jumbo, 'town'],
  'Derby': ['Derby Cathedral', derbyCathedral, 'Derby Silk Mill', silkMill, 'town'],
  'Dunblane': ['Dunblane Cathedral', dunblaneCathedral, 'Andy Murray’s gold postbox', goldPostbox, 'hills'],
  'Dundee': ['RRS Discovery', discovery, 'V&A Dundee', vaDundee, 'coast'],
  'Essex': ['John Webb’s Windmill, Thaxted', thaxtedWindmill, 'Cressing Temple Barns', cressingBarn, 'village'],
  'Guildford': ['Guildford Cathedral', guildfordCathedral, 'Guildhall Clock', guildhallClock, 'town'],
  'Liverpool': ['Royal Liver Building', liverBuilding, 'Metropolitan Cathedral', metropolitanCathedral, 'metro'],
  'London': ['Tower Bridge', towerBridge, 'Elizabeth Tower (Big Ben)', elizabethTower, 'metro'],
  'Nottinghamshire': ['Southwell Minster', southwellMinster, 'Major Oak, Sherwood Forest', majorOak, 'village'],
  'Twycross': ['Gibbon Forest, Twycross Zoo', gibbonForest, 'St James’ Church', twycrossChurch, 'village'],
  'Ventnor': ['Ventnor Winter Gardens', winterGardens, 'St Catherine’s Lighthouse', stCatherines, 'coast'],
  'Wakefield': ['Wakefield Cathedral', wakefieldCathedral, 'The Hepworth Wakefield', hepworth, 'town'],
  'Wallasey': ['New Brighton Lighthouse', perchRock, 'Fort Perch Rock', fortPerchRock, 'coast'],
};

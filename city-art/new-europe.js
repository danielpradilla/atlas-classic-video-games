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
  const line = (c, x1, y1, x2, y2) => {
    const n = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
    for (let i = 0; i <= n; i++) dot(c, Math.round(x1 + (x2 - x1) * i / n), Math.round(y1 + (y2 - y1) * i / n));
  };
  // Light comes from the left.
  const wall = ([lit, mid, dark], x, y, w, h) => {
    box(mid, x, y, w, h); box(lit, x, y, 1, h); box(dark, x + w - 1, y, 1, h);
  };
  const crenels = (c, x, y, w) => grid(c, x, y, Math.ceil(w / 2), 1, 2, 1);
  // Gable or spire: x, y and w describe its full base box.
  const peak = ([lit, , dark], x, y, w, h) => {
    const tip = w % 2 ? 1 : 2;
    for (let j = 0; j < h; j++) {
      const n = tip + 2 * Math.round((w - tip) / 2 * j / Math.max(1, h - 1));
      const left = x + (w - n) / 2;
      box(lit, left, y + j, Math.ceil(n / 2)); box(dark, left + Math.ceil(n / 2), y + j, Math.floor(n / 2));
    }
  };
  // A house front whose roof shows as a band along both slopes.
  const gable = (roofing, stone, x, y, w, h) => { peak(roofing, x, y, w, h); peak(stone, x + 2, y + 2, w - 4, h - 2); };
  const dome = ([lit, mid, dark], x, y, w, h) => {
    for (let j = 0; j < h; j++) {
      const inset = Math.round(w / 2 * (1 - Math.sqrt(1 - ((h - j - .5) / h) ** 2))), n = w - 2 * inset;
      box(mid, x + inset, y + j, n); box(lit, x + inset, y + j, Math.ceil(n / 3));
      box(dark, x + w - inset - Math.floor(n / 3), y + j, Math.floor(n / 3));
    }
  };
  // Long side of a pitched roof; `left` and `right` are the slopes of its hips.
  const roof = ([lit, mid, dark], x, y, w, h, left = 0, right = 1) => {
    for (let j = 0; j < h; j++) {
      const up = h - 1 - j;
      box(j ? up ? mid : dark : lit, x + left * up, y + j, w - (left + right) * up);
    }
  };
  // Spaces in stamped rows leave the pixel below untouched; dots erase it.
  const stamp = (x, y, rows) => rows.forEach((row, j) => [...row].forEach((c, i) => c !== ' ' && dot(c, x + i, y + j)));
  const lancet = (sill, x, y, h) => stamp(x, y, [' k ', ...Array(h).fill('kbk'), sill.repeat(3)]);
  const door = (trim, x, y, h, leaf = 'n') =>
    stamp(x, y, [` ${trim.repeat(3)} `, `${trim}kkk${trim}`, ...Array(h - 2).fill(`${trim}k${leaf}k${trim}`)]);
  const clock = (x, y) => stamp(x, y, [' kkk ', 'kwkwk', 'kwkkk', 'kwwwk', ' kkk ']);
  draw({box, grid, line, wall, crenels, peak, gable, dome, roof, stamp, lancet, door, clock});
  const solid = (x, y) => !'.k'.includes(px[y]?.[x] ?? '.');
  const stands = (x, y) => y === height - 1 && px[y - 1][x] !== '.';
  return px.map((row, y) => row.map((c, x) =>
    c === '.' && (solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1) || solid(x, y + 1) || stands(x, y)) ? 'k' : c).join(''));
}

// Materials: lit, middle, shaded.
const buff = 'yam', cream = 'wya', white = 'wch', plaster = 'wwc', grey = 'chs', slate = 'hsd', brick = 'nrR', tile = 'rRR',
  timber = 'anm', lead = 'css', copper = 'ltG', pink = 'ppR', soot = 'nmd';

const ourSaviour = art(25, 36, ({box, grid, wall, lancet, door, clock}) => {
  box('y', 12, 1); box('y', 11, 2, 3, 2);
  // The outside staircase winds up the spire behind a gilt rail.
  for (let j = 0; j < 15; j++) {
    const n = Math.floor(j / 4) + (j % 4 === 3);
    for (let i = -n; i <= n; i++) box(j % 4 === (i > 0 ? 2 : 3) ? 'y' : i < 0 ? 'h' : i ? 'd' : 's', 12 + i, 4 + j);
  }
  wall(slate, 8, 19, 9, 4); grid('y', 8, 19, 3, 1, 4, 1, 1, 4); grid('k', 10, 20, 2, 1, 4, 1, 1, 3); box('y', 7, 23, 11);
  for (const x of [1, 18]) { wall(brick, x, 28, 6, 7); box('r', x + 1, 26, 4); box('R', x, 27, 6); lancet('a', x + 1, 29, 4); }
  wall(brick, 7, 24, 11, 11); clock(10, 24); door('a', 10, 29, 6);
});
const nyhavn = art(25, 19, ({box, grid, wall, peak}) => {
  [['yff', 7], ['rrR', 5], ['ltt', 8], ['wyy', 6]].forEach(([paint, top], i) => {
    const x = 1 + 6 * i;
    wall(paint, x, top, 5, 18 - top); peak(i % 2 ? slate : tile, x, top - 4, 5, 4);
    grid('w', x + 1, top + 1, 2, 3, 2, 3, 1, 1); grid('b', x + 1, top + 2, 2, 3, 2, 3);
    box('k', x + 3, 15, 1, 3); if (i) box('k', x - 1, 9, 1, 9);
  });
});

const helsinkiCathedral = art(29, 33, ({box, grid, wall, peak, dome}) => {
  box('k', 14, 0, 1, 2); box('y', 14, 2); wall(white, 13, 3, 3, 2); dome(copper, 9, 5, 11, 6);
  wall(white, 9, 11, 11, 6); grid('k', 10, 12, 5, 1, 2, 1, 1, 4);
  for (const x of [3, 21]) {
    box('y', x + 2, 8); dome(copper, x, 9, 5, 3); wall(white, x, 12, 5, 7); box('k', x + 2, 13, 1, 3);
  }
  wall(white, 1, 18, 27, 10); box('w', 1, 18, 27); box('h', 1, 19, 27);
  for (const x of [2, 24]) { grid('b', x, 21, 2, 1, 2, 1, 1, 3); grid('k', x, 25, 2, 1, 2, 1, 1, 2); }
  peak('wwc', 7, 15, 15, 4); box('w', 7, 19, 15); box('s', 7, 20, 15, 8); grid('w', 7, 20, 8, 1, 2, 1, 1, 8);
  box('w', 3, 28, 23); box('c', 2, 29, 25); box('w', 1, 30, 27); box('h', 1, 31, 27);
});
const helsinkiStation = art(23, 26, ({box, grid, wall, dome, stamp, clock}) => {
  dome(copper, 1, 10, 13, 5); wall(timber, 1, 15, 14, 10);
  stamp(3, 12, [
    '  aaaaa  ', ' akkkkka ', 'akblblbka', 'akblblbka', 'akblblbka', 'akblblbka', 'akkkkkkka', 'aaaaaaaaa', 'akkkkkkka', 'akfkfkfka', 'akfkfkfka', 'akfkfkfka', 'akfkfkfka']);
  for (const x of [2, 12]) { box('h', x, 18, 1, 6); box('w', x, 17); }
  box('k', 18, 0, 1, 2); box('t', 17, 2, 3, 2); box('t', 16, 4, 5, 2); box('l', 16, 4, 1, 2); box('G', 20, 4, 1, 2); box('G', 15, 6, 7); box('t', 15, 6, 4);
  wall(timber, 15, 7, 7, 18); clock(16, 8); grid('m', 16, 15, 3, 1, 2, 1, 1, 10); box('a', 15, 14, 7);
});

const nasinneula = art(17, 36, ({box, grid, wall, stamp}) => {
  box('k', 8, 0, 1, 5);
  wall(white, 7, 12, 3, 20); wall(white, 6, 22, 5, 11); box('h', 8, 14, 1, 16);
  stamp(3, 4, [
    '    ccc    ', '  wwwccch  ', ' wwwwwcccc ', 'blbblbblbbs', 'blbblbblbbs', 'wwwwwwccccc', ' kkkkkkkkk ', '  wwwcchh  ', '   wwcch   ']);
  box('r', 8, 4);
  wall(white, 1, 30, 15, 5); box('w', 1, 30, 15); grid('b', 2, 32, 7, 1, 2, 1, 1, 2);
});
const tampereCathedral = art(23, 28, ({box, grid, wall, peak, stamp, door, lancet}) => {
  wall(grey, 8, 17, 8, 10); peak(tile, 7, 11, 9, 7);
  for (const [x, w, top, spire] of [[2, 7, 11, 8], [15, 5, 15, 6]]) {
    box('k', x + (w >> 1), top - spire - 2, 1, 2); peak(tile, x - 1, top - spire, w + 2, spire); wall(grey, x, top, w, 27 - top);
    grid('k', x + 1, top + 2, w >> 1, 1, 2, 1, 1, 3); box('w', x, top + 6, w); lancet('w', x + (w - 3) / 2, top + 7, 3);
  }
  stamp(9, 15, [' kkk ', 'klylk', 'kyryk', 'klylk', ' kkk ']); door('w', 9, 21, 6);
});

const lognesChurch = art(26, 31, ({box, wall, peak, roof, stamp, lancet, door}) => {
  wall(buff, 14, 19, 11, 11); roof(slate, 14, 14, 11, 5);
  for (const x of [15, 20]) { lancet('w', x, 21, 5); box('w', x + 3, 20, 1, 10); }
  box('k', 8, 0, 1, 3); peak(slate, 2, 3, 13, 7); wall(buff, 3, 10, 11, 20); box('w', 3, 10, 11); box('w', 3, 17, 11);
  for (const x of [4, 10]) stamp(x, 11, [' k ', 'ksk', 'khk', 'ksk', 'khk']);
  stamp(6, 18, [' kkk ', 'kblbk', 'kbbbk', ' kkk ']); door('w', 6, 23, 7);
});
const mandinet = art(26, 20, ({box, grid, wall, peak, roof, door}) => {
  for (const x of [5, 19]) { box('r', x, 1, 2, 4); box('a', x, 1, 2); }
  roof(slate, 2, 4, 22, 5, 1, 1); wall(cream, 2, 9, 22, 10); box('w', 2, 9, 22);
  for (const x of [7, 17]) { box('w', x, 5, 3, 3); box('k', x + 1, 6, 1, 2); }
  for (const x of [4, 17]) { grid('w', x, 10, 2, 2, 3, 4, 2, 3); grid('b', x, 11, 2, 2, 3, 4, 2, 2); }
  wall(cream, 10, 7, 7, 12); peak('wwy', 10, 3, 7, 5); box('w', 10, 8, 7); grid('b', 11, 10, 3, 1, 2, 1, 1, 3); door('w', 11, 14, 5);
});

const cologneCathedral = art(29, 36, ({box, grid, wall, peak, lancet, door}) => {
  wall(slate, 12, 20, 5, 15); peak(slate, 11, 13, 7, 8);
  for (const x of [3, 17]) {
    box('k', x + 4, 0, 1, 3); peak(slate, x, 3, 9, 13); grid('c', x + 4, 5, 1, 4, 1, 3);
    box('k', x + 3, 9, 1, 2); box('k', x + 5, 12, 1, 2); box('k', x + 2, 13, 1, 2);
    wall(slate, x, 15, 9, 20); box('h', x, 11, 1, 4); box('d', x + 8, 11, 1, 4);
    grid('k', x + 2, 17, 3, 1, 2, 1, 1, 6); grid('h', x + 3, 17, 2, 1, 2, 1, 1, 6);
    box('c', x, 15, 9); box('c', x, 24, 9); lancet('h', x + 3, 25, 3);
    box('h', x + 2, 30, 5); box('k', x + 3, 31, 3, 4); box('m', x + 4, 32, 1, 3);
  }
  lancet('c', 13, 19, 6); door('c', 12, 28, 7);
});
const greatStMartin = art(23, 29, ({box, grid, wall, peak, dome}) => {
  box('k', 11, 0); peak(slate, 7, 1, 9, 9); wall(cream, 7, 10, 9, 10); box('w', 7, 10, 9);
  for (const x of [5, 15]) { peak(slate, x, 3, 3, 5); wall(cream, x, 8, 3, 13); grid('k', x + 1, 10, 1, 3, 1, 4, 1, 2); }
  grid('k', 9, 12, 3, 2, 2, 4, 1, 3); box('a', 8, 15, 7);
  for (const x of [1, 16]) { dome(slate, x, 18, 6, 4); wall(cream, x, 22, 6, 6); grid('k', x + 1, 23, 2, 1, 3, 1, 1, 3); }
  dome(slate, 6, 17, 11, 4); wall(cream, 6, 21, 11, 7); box('w', 6, 21, 11);
  grid('k', 7, 22, 5, 1, 2, 1); grid('k', 8, 24, 3, 1, 3, 1, 1, 3); box('a', 6, 27, 11);
});

const guterslohWaterTower = art(17, 35, ({box, grid, wall, peak, door}) => {
  box('k', 8, 0, 1, 2); peak(slate, 2, 2, 13, 8);
  wall(brick, 2, 10, 13, 8); box('a', 2, 10, 13); box('a', 2, 17, 13); grid('k', 4, 12, 5, 1, 2, 1, 1, 4);
  wall(brick, 3, 18, 11, 1); wall(brick, 4, 19, 9, 15); grid('n', 6, 19, 3, 1, 2, 1, 1, 6); grid('k', 7, 20, 2, 1, 2, 1, 1, 3);
  wall(brick, 2, 25, 13, 9); box('a', 2, 25, 13); grid('n', 2, 26, 4, 1, 4, 1, 1, 8); grid('k', 4, 27, 2, 2, 8, 4, 1, 3); door('a', 6, 28, 6);
});
const veerhoffHouse = art(21, 22, ({box, grid, gable, wall, door}) => {
  gable(tile, plaster, 1, 1, 19, 11); wall(plaster, 2, 12, 17, 9);
  box('m', 6, 8, 9); box('m', 10, 4, 1, 8); grid('b', 8, 9, 2, 1, 3, 1, 2, 2);
  box('m', 2, 12, 17); box('m', 2, 16, 17); grid('m', 2, 12, 5, 1, 4, 1, 1, 9);
  grid('b', 3, 13, 4, 1, 4, 1, 2, 2); grid('b', 4, 18, 2, 1, 11, 1, 2, 2); door('m', 8, 15, 6, 'G');
});

const rzeszowCastle = art(30, 35, ({box, grid, wall, peak, dome, roof, door, clock}) => {
  roof(tile, 2, 14, 26, 4, 1, 1); wall(white, 3, 18, 24, 9); box('w', 3, 18, 24);
  grid('b', 5, 20, 2, 2, 3, 3, 1, 2); grid('b', 21, 20, 2, 2, 3, 3, 1, 2);
  box('k', 14, 0); peak(copper, 13, 1, 3, 2); wall(white, 13, 3, 3, 3); box('k', 14, 4, 1, 2); dome(copper, 10, 6, 9, 5);
  wall(white, 10, 11, 9, 16); box('w', 9, 11, 11); clock(12, 13); grid('b', 12, 20, 2, 1, 4, 1, 1, 3); box('h', 10, 24, 9);
  // Sloping brick bastions at both corners of the rampart.
  wall(brick, 1, 27, 28, 7);
  box('w', 1, 27, 28); for (const x of [7, 22]) box('a', x, 28, 1, 6); box('n', 1, 28, 1, 6); box('R', 23, 28, 6, 6);
  door('w', 12, 27, 7);
});
const revolutionaryAct = art(17, 31, ({box, wall, stamp}) => {
  // Two laurel leaves, joined by figures below and a shield near the top.
  for (let j = 0; j < 26; j++) {
    const n = Math.round(1 + 5 * Math.sin(Math.PI * (j + 1) / 30));
    box(j % 4 ? 'w' : 'c', 8 - n, 1 + j, n); box(j % 4 ? 'h' : 's', 9, 1 + j, n);
  }
  stamp(6, 6, [' fyf ', ' yry ', ' fyf ']);
  stamp(4, 18, ['  n n m  ', ' nmnmnmd ', ' nmnmnmd ', 'nmmmmmmdd', ' dddddddd']);
  wall(grey, 2, 27, 13, 3); box('w', 2, 27, 13);
});

const infantePalace = art(30, 20, ({box, grid, wall, stamp}) => {
  for (const x of [3, 21]) {
    box('r', x + 1, 1, 4); box('R', x, 2, 6); wall(pink, x, 3, 6, 5); box('c', x, 3, 6); box('k', x + 2, 4, 2, 2); box('w', x, 1); box('w', x + 5, 1);
  }
  wall(pink, 1, 7, 28, 12); box('w', 1, 7, 28); box('h', 1, 8, 28);
  grid('b', 3, 10, 9, 3, 3, 3, 1, 2); for (const x of [1, 10, 19, 28]) box('c', x, 9, 1, 9); box('h', 1, 18, 28);
  stamp(12, 9, [' wwww ', 'wkbbkw', 'pkbbkp', 'kkkkkk', 'hhhhhh', 'chkkhc', 'chnnhc', 'chnnhc', 'chnnhc', 'chnnhc']);
});
const sanCristobal = art(23, 25, ({box, grid, wall, peak, roof, door}) => {
  // Mudéjar work: rubble panels framed by brick courses.
  roof(tile, 9, 10, 13, 5); wall(buff, 9, 15, 13, 9); box('n', 9, 15, 13); box('n', 9, 19, 13); box('k', 19, 16, 1, 3);
  box('k', 5, 0, 1, 2); peak(tile, 1, 2, 9, 4); wall('nnm', 2, 6, 7, 18); box('a', 2, 6, 7); box('a', 2, 12, 7);
  grid('k', 3, 8, 2, 1, 3, 1, 2, 4); grid('f', 3, 9, 2, 1, 3, 1, 2, 2); grid('y', 3, 14, 2, 3, 3, 3, 2, 2);
  door('n', 12, 17, 7, 'm');
});

const njurundaChurch = art(29, 35, ({box, grid, wall, peak, gable, roof, stamp, door}) => {
  // Pink basilica with white trim and a slim spire on an open lantern.
  roof(slate, 11, 14, 16, 4); wall(white, 11, 18, 15, 4); grid('k', 13, 19, 5, 1, 3, 1, 1, 2);
  roof(slate, 11, 22, 17, 3); wall(pink, 11, 25, 16, 9); box('w', 11, 25, 16); box('w', 11, 32, 16); box('w', 26, 25, 1, 9);
  for (const x of [12, 17, 22]) stamp(x, 26, [' www ', ' kkk ', ' kbk ', ' kbk ', ' kbk ', ' www ']);
  box('k', 6, 0, 1, 2); peak(slate, 4, 2, 5, 8); wall(white, 5, 10, 3, 3); box('k', 6, 10, 1, 3);
  wall(pink, 2, 18, 9, 16); gable(slate, 'wwc', 1, 12, 11, 6); box('w', 2, 18, 1, 16); box('c', 10, 18, 1, 16);
  stamp(4, 17, [' k k ', 'kdkdk', 'kdkdk', 'kdkdk', 'wwwww']); box('w', 2, 24, 9); door('w', 4, 26, 8, 'G');
});
const njurundaRuin = art(25, 18, ({box, grid, wall, peak, stamp}) => {
  wall(grey, 11, 9, 12, 8); peak(grey, 2, 2, 9, 7); wall(grey, 2, 9, 9, 8);
  grid('w', 3, 9, 7, 3, 3, 3); grid('s', 4, 10, 6, 3, 3, 3, 2);
  // Broken wall tops and empty window arches.
  stamp(5, 1, ['.....', '.. ..', '...  ', '..   ']); stamp(12, 9, ['...  .... .', ' .    ..  .', '       .   ']);
  stamp(5, 8, [' k ', 'k.k', 'k.k', 'k.k', 'k.k']); for (const x of [13, 18]) stamp(x, 11, [' k ', 'k.k', 'k.k', 'k.k']);
  box('g', 1, 16, 23); grid('L', 2, 16, 8, 1, 3, 1); grid('g', 3, 15, 5, 1, 5, 1);
});

const abingdonCountyHall = art(27, 35, ({box, grid, wall, dome, roof, stamp}) => {
  box('k', 13, 0); dome(lead, 11, 1, 5, 3); wall(white, 11, 4, 5, 4); grid('k', 12, 5, 2, 1, 2, 1, 1, 3);
  roof(slate, 3, 8, 21, 5, 1, 1); box('w', 8, 7, 11); for (const x of [8, 16]) { box('w', x, 9, 3, 3); box('k', x + 1, 10, 1, 2); }
  wall(buff, 3, 14, 21, 20); box('w', 2, 13, 23); box('y', 2, 14, 23); box('y', 3, 24, 21);
  for (let x = 4; x < 24; x += 5) {
    stamp(x, 16, [' kk ', 'kbbk', 'kllk', 'kbbk', 'kbbk', 'kbbk', 'wwww']);
    stamp(x, 25, [' yy ', ' kk ', ...Array(7).fill('kddk')]);
  }
  grid('w', 3, 15, 5, 1, 5, 1, 1, 19);
});
const stHelens = art(24, 29, ({box, wall, crenels, peak, stamp, lancet, door}) => {
  for (const x of [12, 17]) { wall(buff, x, 19, 5, 9); peak(buff, x, 14, 5, 5); lancet('w', x + 1, 19, 5); }
  box('m', 17, 19, 1, 9); wall(buff, 22, 21, 1, 7);
  box('k', 7, 0, 1, 2); peak('yam', 4, 2, 7, 12); box('m', 4, 11, 7); box('m', 6, 6, 3);
  wall(buff, 3, 14, 9, 14); crenels('y', 3, 13, 9); for (const x of [3, 11]) box('y', x, 11, 1, 3);
  stamp(5, 15, ['k k k', 'k k k', 'k k k', 'yyyyy']); box('m', 3, 20, 9); door('w', 5, 22, 6);
});

const bathAbbey = art(29, 35, ({box, grid, wall, crenels, peak, stamp, lancet, door}) => {
  wall(buff, 11, 2, 7, 7); crenels('y', 11, 1, 7); grid('k', 12, 4, 3, 1, 2, 1, 1, 3);
  for (const x of [1, 23]) { wall(cream, x, 19, 5, 15); crenels('w', x, 18, 5); lancet('w', x + 1, 21, 6); box('k', x + 2, 31, 1, 3); }
  wall(cream, 9, 11, 11, 23); peak('wwy', 9, 7, 11, 5);
  // Angels climb the ladders on both turrets.
  for (const x of [6, 20]) {
    box('k', x + 1, 1, 1, 2); peak(cream, x, 3, 3, 4); wall(cream, x, 7, 3, 27); grid('a', x + 1, 9, 1, 11, 1, 2); grid('n', x + 1, 10, 1, 5, 1, 4);
  }
  stamp(11, 11, ['  kkk  ', ' kblbk ', 'kblwlbk', 'kbwlwbk', ...Array(5).fill('kbwbwbk'), 'wwwwwww', ...Array(4).fill('kbwbwbk'), 'wwwwwww']);
  door('a', 12, 27, 7);
});
const pulteneyBridge = art(29, 19, ({box, grid, wall, peak, roof, stamp}) => {
  roof(slate, 1, 4, 27, 2, 1, 1); wall(cream, 1, 6, 27, 11); box('w', 1, 6, 27); box('a', 1, 10, 27);
  for (const x of [1, 23]) { wall(cream, x, 4, 5, 7); peak(slate, x, 1, 5, 3); }
  wall(cream, 10, 4, 9, 7); peak('wwy', 10, 1, 9, 4);
  grid('b', 2, 7, 13, 1, 2, 1, 1, 2); grid('w', 11, 6, 4, 1, 2, 1, 1, 4);
  for (const x of [2, 11, 20]) stamp(x, 10, ['  kkk  ', ' kdddk ', 'kdddddk', 'kdddddk', 'kttttbk']);
  // Pulteney Weir steps across the river below the bridge.
  box('l', 1, 15, 27); box('w', 1, 16, 27); grid('l', 2, 16, 7, 1, 4, 1, 2); box('b', 1, 17, 27);
});

const pointRoyal = art(19, 35, ({box, grid, wall}) => {
  wall(white, 7, 1, 5, 2);
  // Three faces of the hexagon, above a recessed stem and podium.
  box('w', 2, 3, 4, 26); box('c', 6, 3, 7, 26); box('h', 13, 3, 4, 26);
  for (let y = 4; y < 28; y += 2) {
    box('b', 3, y, 2); box('s', 7, y, 5); box('l', 7, y); box('l', 10, y); box('d', 14, y, 2);
  }
  box('w', 6, 3, 1, 26); box('w', 2, 3, 11); box('w', 2, 28, 11);
  box('s', 5, 29, 9, 2); grid('k', 6, 29, 4, 1, 2, 1, 1, 2);
  box('w', 1, 31, 17); wall(grey, 1, 32, 17, 2); grid('b', 3, 32, 6, 1, 2, 1, 1, 2);
});
const southHillPark = art(28, 19, ({box, grid, wall, peak, roof, stamp}) => {
  for (const x of [6, 20]) { box('r', x, 1, 2, 4); box('a', x, 1, 2); }
  roof(slate, 2, 3, 24, 3, 1, 1); wall(brick, 1, 6, 26, 12); box('w', 1, 6, 26);
  for (const x of [1, 21]) { peak(brick, x, 3, 6, 3); box('w', x, 6, 1, 12); box('w', x + 5, 6, 1, 12); }
  for (const x of [3, 8, 18, 23]) for (const y of [8, 13]) { grid('b', x, y, 1, 1, 1, 1, 2, 3); box('l', x, y); box('w', x, y + 3, 2); }
  stamp(11, 7, [' wwww ', 'wwccww', 'wkbbkw', 'wkbbkw', 'wwwwww', ' wccw ', 'wwwwww', 'wkkkkw', 'wknnkw', 'wknnkw', 'wknnkw']);
});

const dartfordBridge = art(30, 27, ({box, grid, line}) => {
  // Cable stays fan out from each pair of pylons.
  for (const [x, away] of [[8, -1], [20, 1]]) {
    const outer = away < 0 ? x - 1 : x + 2, inner = away < 0 ? x + 2 : x - 1;
    line('k', outer, 2, outer + 7 * away, 16); line('k', outer, 9, outer + 3 * away, 16);
    line('k', inner, 2, inner - 4 * away, 16); line('k', inner, 10, inner - 2 * away, 16);
    box('w', x, 1, 1, 24); box('h', x + 1, 1, 1, 24); box('c', x - 1, 20, 1, 5); box('s', x + 2, 20, 1, 5);
  }
  box('w', 0, 17, 30); box('s', 0, 18, 30); grid('h', 2, 19, 2, 1, 25, 1, 1, 6);
  box('b', 1, 24, 28, 2); grid('l', 2, 24, 7, 1, 4, 1, 2);
});
const dartfordChurch = art(26, 27, ({box, grid, wall, crenels, roof, stamp, lancet, door, clock}) => {
  roof(tile, 13, 10, 12, 5); wall(grey, 13, 15, 12, 11); box('w', 13, 15, 12); lancet('w', 15, 17, 5); lancet('w', 20, 17, 5);
  wall(grey, 2, 5, 11, 21); crenels('c', 2, 4, 11); box('w', 2, 5, 11);
  grid('s', 4, 8, 4, 5, 2, 4); grid('s', 3, 10, 5, 4, 2, 4); grid('y', 2, 7, 1, 7, 1, 3, 1, 2); grid('a', 12, 7, 1, 7, 1, 3, 1, 2);
  for (const x of [4, 8]) stamp(x, 6, [' k ', 'kdk', 'kdk', 'www']);
  clock(3, 12); box('w', 2, 18, 11); door('w', 5, 20, 6);
});

const edinburghCastle = art(30, 32, ({box, grid, wall, crenels, peak, roof}) => {
  for (let j = 0; j < 14; j++) {
    const left = 1 + [5, 4, 4, 3, 3, 3, 2, 2, 1, 1, 1, 0, 0, 0][j], right = 28 - [3, 3, 2, 2, 2, 1, 1, 1, 1, 0, 0, 0, 0, 0][j];
    for (let i = left; i <= right; i++) box('hssdsmdsdhsmd'[(i + (j >> 2) * 4) % 13], i, 17 + j);
  }
  grid('k', 7, 20, 5, 1, 5, 1, 1, 4); grid('k', 10, 25, 4, 1, 5, 1, 1, 3); box('g', 1, 29, 28, 2); grid('L', 2, 29, 9, 1, 3, 1, 2); grid('g', 4, 27, 5, 1, 6, 1, 2, 2);
  wall(buff, 4, 13, 7, 5); crenels('y', 4, 12, 7); grid('k', 6, 14, 2, 1, 2, 1, 1, 2);
  roof(slate, 9, 6, 9, 3, 1, 1); wall(buff, 9, 9, 9, 9); grid('k', 11, 10, 3, 2, 2, 4, 1, 2);
  wall(buff, 18, 7, 7, 10); crenels('y', 18, 6, 7); wall(buff, 18, 3, 3, 5); crenels('y', 18, 2, 3); grid('k', 20, 9, 2, 2, 2, 3, 1, 2);
  // The curved Half Moon Battery stands in front.
  wall(buff, 14, 14, 12, 6); box('a', 15, 14, 4, 6); box('m', 23, 14, 3, 6); crenels('y', 14, 13, 12); grid('k', 16, 16, 4, 1, 2, 1);
  box('k', 23, 0, 1, 6); box('b', 24, 1, 5, 3); box('w', 24, 2, 5); box('w', 26, 1, 1, 3);
});
const scottMonument = art(19, 34, ({box, grid, wall, peak, stamp}) => {
  box('k', 9, 0, 1, 2); peak(soot, 7, 2, 5, 7); wall(soot, 7, 9, 5, 4); box('k', 8, 10, 1, 3); box('k', 10, 10, 1, 3);
  for (const x of [5, 13]) { peak(soot, x, 9, 1, 2); box('m', x, 11, 1, 7); }
  box('a', 6, 13, 7); wall(soot, 6, 14, 7, 6); grid('k', 8, 15, 2, 1, 2, 1, 1, 4);
  for (const x of [2, 15]) { box('k', x, 14, 1, 2); peak(soot, x - 1, 16, 3, 5); wall(soot, x - 1, 21, 3, 9); box('k', x, 23, 1, 3); }
  box('a', 4, 19, 11); wall(soot, 4, 20, 11, 10); stamp(6, 21, ['  kkk  ', ' kkkkk ', 'kkkwkkk', 'kkwwckk', 'kkwwckk', 'kwwwcck', 'kaaaaak', 'kaaaaak', 'kaaaaak']);
  wall(buff, 2, 30, 15, 1); wall(buff, 1, 31, 17, 2);
});

const theLawn = art(23, 34, ({box, wall}) => {
  wall(white, 8, 1, 7, 2);
  // Butterfly plan: each wing ends in a stack of south-facing balconies.
  wall('ann', 2, 3, 8, 30); wall('nmm', 13, 3, 8, 30); wall('aam', 9, 4, 5, 29); box('w', 2, 3, 19);
  for (let y = 5; y < 31; y += 3) {
    box('k', 2, y, 3); box('w', 2, y + 1, 4); box('b', 7, y, 2); box('b', 10, y, 3); box('l', 11, y); box('b', 14, y, 2); box('k', 18, y, 3); box('c', 17, y + 1, 4);
  }
  box('k', 10, 30, 3, 3); box('G', 11, 31, 1, 2);
});
const harlowStation = art(29, 19, ({box, grid, wall}) => {
  for (const x of [4, 13, 22]) { wall(grey, x, 1, 4, 8); box('w', x, 1, 4); box('s', x + 2, 2, 1, 6); }
  box('w', 1, 7, 27); box('n', 1, 8, 27); box('b', 2, 9, 25, 3); grid('l', 3, 9, 7, 1, 4, 1, 1, 2); grid('w', 2, 9, 7, 1, 4, 1, 1, 3); box('c', 1, 12, 27);
  // A green electric train waits below the glazed concourse.
  box('g', 3, 13, 23, 4); box('L', 3, 13, 23); grid('w', 6, 14, 9, 1, 2, 1, 1, 1); grid('k', 6, 15, 5, 1, 4, 1, 1, 2);
  box('y', 3, 14, 2, 3); box('k', 3, 14, 2); box('s', 2, 17, 25);
});

const humberBridge = art(30, 29, ({box, grid, line, stamp}) => {
  // Main cable: one long dip between the towers, straight backstays outside.
  const sag = x => Math.round(3 + 12 * (1 - ((x - 14.5) / 8.5) ** 2));
  for (let x = 6; x < 23; x++) line('k', x, sag(x), x + 1, sag(x + 1));
  line('k', 5, 3, 0, 17); line('k', 24, 3, 29, 17); grid('k', 9, 12, 4, 1, 4, 1, 1, 6); box('.', 13, 12, 1, 3); box('.', 17, 12, 1, 3);
  for (const x of [5, 23]) stamp(x, 1, Array.from({length: 26}, (_, j) => j % 6 ? 'wh' : 'cs'));
  box('w', 0, 18, 30); box('h', 0, 19, 30); box('s', 1, 20, 28);
  for (const x of [4, 22]) box('c', x, 23, 4, 4);
  box('b', 1, 26, 28, 2); grid('l', 2, 26, 7, 1, 4, 1, 2);
});
const theDeep = art(27, 20, ({box, line, stamp}) => {
  // The aquarium rises to a sharp glazed prow over the estuary.
  for (let x = 1; x < 26; x++) {
    const top = Math.round(12 - x * .42), bottom = x > 16 ? Math.round(18 - (x - 16) * 1.55) : 18;
    for (let y = top; y <= bottom; y++) box(y === top ? 'w' : x < 8 ? 'c' : (x + y) % 7 ? 'h' : 's', x, y);
    if (x > 12) for (let y = top + 3; y < bottom - 1; y++) box((x + y) % 4 ? 'b' : 'l', x, y);
  }
  line('k', 8, 9, 6, 18); stamp(2, 14, ['kk kk', 'bb bb', 'kk kk']); stamp(9, 14, ['wwww', 'kllk', 'kblk', 'kblk', 'kblk']);
});

const leedsTownHall = art(29, 36, ({box, grid, wall, dome, stamp, clock}) => {
  box('k', 14, 0, 1, 2); wall(white, 13, 2, 3, 2); dome(lead, 11, 4, 7, 4);
  wall(buff, 11, 8, 7, 6); clock(12, 8); box('y', 10, 13, 9); wall(buff, 10, 14, 9, 6); grid('k', 11, 15, 4, 1, 2, 1, 1, 4);
  wall(buff, 1, 21, 27, 11); box('w', 1, 20, 27); box('y', 1, 21, 27); for (const x of [2, 26]) { box('y', x, 18, 1, 2); }
  box('m', 6, 23, 17, 9); grid('y', 6, 22, 9, 1, 2, 1, 1, 10); grid('k', 11, 27, 4, 1, 2, 1, 1, 5);
  for (const x of [2, 24]) { grid('k', x, 23, 2, 2, 2, 5, 1, 3); box('y', x, 27, 3); }
  box('w', 6, 32, 17); box('c', 5, 33, 19); box('h', 4, 34, 21);
  for (const x of [1, 25]) stamp(x, 31, ['ww ', 'wwc', 'aaa', 'nnn']);
});
const cornExchange = art(27, 19, ({box, grid, wall, dome}) => {
  dome(slate, 2, 2, 23, 6); box('l', 9, 1, 9, 2); grid('w', 11, 1, 3, 1, 3, 1, 1, 2); grid('h', 6, 4, 5, 1, 4, 1, 1, 4);
  wall(buff, 1, 9, 25, 9); box('w', 1, 8, 25); box('y', 1, 9, 25); box('y', 1, 13, 25); box('m', 22, 10, 4, 8); box('n', 22, 13, 4);
  grid('k', 2, 10, 8, 2, 3, 4, 2, 3); grid('b', 2, 11, 8, 1, 3, 1, 2, 2); grid('b', 2, 15, 8, 1, 3, 1, 2, 3);
  box('w', 11, 13, 5); box('k', 12, 14, 3, 4); box('n', 13, 15, 1, 3);
});

const llandudnoPier = art(30, 23, ({box, grid, line, wall, dome, peak}) => {
  for (const x of [1, 22]) {
    box('k', x + 3, 1, 1, 2); peak('lbs', x + 1, 3, 5, 3); dome('lbs', x, 6, 7, 2); wall(white, x, 8, 7, 6); box('w', x, 8, 7);
    grid('k', x + 1, 10, 3, 1, 2, 1, 1, 2); box('b', x, 13, 7);
  }
  box('k', 14, 0, 1, 2); dome('lbs', 11, 2, 7, 4); wall(white, 11, 6, 7, 2); grid('k', 12, 6, 3, 1, 2, 1);
  peak('lbs', 9, 7, 11, 3); wall(white, 10, 10, 9, 4); grid('k', 11, 11, 4, 1, 2, 1, 1, 3); box('w', 13, 10, 3); box('r', 14, 12, 1, 2);
  box('a', 0, 14, 30); box('m', 0, 15, 30);
  // Cast-iron legs and cross bracing.
  for (let x = 2; x < 27; x += 6) { line('k', x, 16, x + 6, 21); line('k', x + 6, 16, x, 21); }
  grid('s', 2, 16, 5, 1, 6, 1, 1, 6); box('s', 27, 16, 1, 6);
});
const ormeTram = art(26, 18, ({box, grid, stamp}) => {
  box('k', 13, 0, 1, 3); box('k', 11, 0, 5); box('w', 3, 3, 20); box('c', 2, 4, 22); box('k', 3, 5, 20, 5);
  grid('l', 4, 6, 5, 1, 4, 1, 3, 3); grid('b', 3, 5, 6, 1, 4, 1, 1, 6); box('b', 22, 5, 1, 6);
  box('b', 2, 9, 22, 5); box('l', 2, 9, 22); box('y', 3, 11, 20); box('s', 2, 13, 22); stamp(12, 10, ['www', 'wkw', 'www']);
  box('s', 4, 14, 18); for (const x of [6, 17]) stamp(x, 14, ['kkk', 'khk', 'kkk']); box('m', 1, 16, 24);
});

const tyneBridge = art(30, 26, ({box, grid, wall}) => {
  const curve = x => Math.round(1 + 21 * ((x - 14.5) / 10.5) ** 2);
  grid('k', 8, 5, 5, 1, 3, 1, 1, 10);
  // Steel arch, passing below the road deck beside the granite towers.
  for (let x = 4; x < 26; x++) {
    const y = curve(x), rise = Math.abs(curve(x + (x < 15 ? 1 : -1)) - y);
    box('g', x, y, 1, rise + 3); box('L', x, y, 1, Math.max(1, rise)); box('G', x, y + rise + 2);
  }
  for (const x of [1, 25]) { wall(white, x, 11, 4, 14); box('w', x, 11, 4); wall(white, x + 1, 8, 2, 3); grid('s', x + 1, 13, 2, 1, 1, 1, 1, 2); grid('k', x + 1, 20, 1, 1, 1, 1, 2, 5); }
  box('L', 1, 15, 28); box('g', 1, 16, 28); grid('G', 2, 16, 14, 1, 2, 1); box('G', 1, 17, 28);
  box('b', 6, 23, 18, 2); grid('l', 7, 23, 5, 1, 4, 1, 2);
});
const greysMonument = art(13, 32, ({box, grid, wall, stamp}) => {
  stamp(5, 1, [' h ', ' h ', 'chs', 'chs', 'chs', ' hs']); wall(buff, 4, 7, 5, 2);
  wall(buff, 5, 9, 3, 14); box('m', 6, 10, 1, 13); box('y', 4, 22, 5);
  wall(buff, 3, 23, 7, 5); box('w', 3, 23, 7); box('k', 6, 25, 1, 3); box('y', 2, 28, 9); box('a', 1, 29, 11); box('m', 1, 30, 11);
});

const pinnerChurch = art(29, 35, ({box, grid, wall, crenels, gable, roof, stamp, lancet, door}) => {
  roof(tile, 13, 15, 14, 6); wall(grey, 13, 21, 15, 13); grid('s', 14, 22, 6, 5, 2, 2);
  lancet('w', 14, 24, 4); lancet('w', 24, 24, 4); gable(tile, 'wwc', 17, 21, 7, 5); wall(cream, 18, 26, 5, 8); door('a', 18, 27, 7);
  // The tall cross on the tower is a village landmark.
  box('k', 7, 0, 1, 8); box('k', 5, 2, 5);
  wall(grey, 2, 9, 11, 25); crenels('w', 2, 8, 11); box('w', 2, 9, 11); wall(grey, 1, 14, 2, 20);
  grid('s', 4, 11, 4, 11, 2, 2); for (const y of [17, 25]) box('w', 1, y, 12);
  stamp(5, 11, [' k k ', 'kdkdk', 'kdkdk', 'wwwww']); lancet('w', 6, 19, 3); door('w', 5, 27, 7);
});
const queensHead = art(26, 18, ({box, grid, wall, gable, roof, stamp}) => {
  roof(tile, 5, 2, 18, 5); wall(plaster, 2, 7, 20, 10); gable(tile, plaster, 1, 1, 9, 7); box('r', 16, 0, 2, 3);
  box('d', 2, 7, 20); box('d', 2, 11, 20); grid('d', 2, 7, 11, 1, 2, 1, 1, 4); grid('d', 2, 12, 6, 1, 4, 1, 1, 5);
  box('b', 4, 8, 3, 2); box('l', 5, 8, 1, 2); grid('b', 12, 8, 2, 1, 5, 1, 3, 2); grid('b', 3, 13, 5, 1, 4, 1, 3, 2);
  stamp(11, 12, ['kkk', 'krk', 'krk', 'krk', 'krk']); stamp(21, 4, ['kkkk', '  k ', ' yyy', ' yry', ' yyy']);
});

const ockendonChurch = art(29, 29, ({box, grid, wall, crenels, gable, roof, lancet, door}) => {
  roof(tile, 12, 11, 15, 6); wall(slate, 12, 17, 15, 11); grid('h', 13, 18, 7, 5, 2, 2); box('c', 26, 17, 1, 11);
  lancet('w', 13, 19, 4); lancet('w', 23, 19, 4); gable(tile, slate, 16, 16, 7, 5); wall(slate, 17, 20, 5, 8); door('w', 17, 21, 7);
  // One of the few round flint church towers in Essex.
  for (let i = 0; i < 10; i++) box('chhssssddd'[i], 2 + i, 5, 1, 23);
  grid('d', 5, 7, 3, 5, 2, 4); grid('h', 6, 9, 3, 5, 2, 4); crenels('w', 2, 4, 10);
  for (const y of [5, 12, 19]) { box('w', 2, y, 6); box('c', 8, y, 4); }
  for (const y of [7, 14, 21]) { box('w', 5, y, 3, 4); box('k', 6, y + 1, 1, 3); }
});
const royalOak = art(28, 19, ({box, grid, wall, gable, roof, stamp}) => {
  box('r', 17, 1, 2, 4); roof(tile, 5, 3, 18, 5, 0, 0); wall(plaster, 5, 8, 18, 10);
  for (const x of [4, 18]) { gable(tile, plaster, x, 2, 9, 7); wall(plaster, x + 1, 9, 7, 9); grid('b', x + 3, 8, 2, 2, 2, 5, 1, 3); }
  grid('b', 14, 9, 2, 1, 2, 1, 1, 2); stamp(13, 11, [' rrr ', 'rRRRR', 'wkkkw', 'wknkw', 'wknkw', 'wknkw', 'wknkw']); box('h', 5, 17, 8); box('h', 19, 17, 7);
  box('k', 2, 1, 1, 17); stamp(0, 2, ['yyyy', 'ygGy', 'ygGy', 'yymy', 'yyyy']);
});

const stockportViaduct = art(30, 21, ({box, grid, wall, stamp}) => {
  wall(brick, 1, 7, 28, 13); box('a', 1, 7, 28); grid('n', 2, 8, 14, 1, 2, 1);
  for (const x of [2, 9, 16, 23]) stamp(x, 9, [' nnn ', 'n...n', ...Array(9).fill('.....')]);
  for (const x of [7, 14, 21]) { box('n', x, 11, 1, 9); box('R', x + 1, 11, 1, 9); box('a', x, 12, 2); }
  // A train crosses above the Mersey valley.
  box('w', 4, 3, 20, 3); box('b', 4, 5, 20); grid('k', 7, 4, 8, 1, 2, 1); box('y', 3, 4, 2, 2); box('k', 4, 3, 1, 2); box('k', 14, 3, 1, 3); box('s', 3, 6, 21);
});
const stockportTownHall = art(23, 29, ({box, grid, wall, peak, dome, door, clock}) => {
  // Diminishing tiers give the white hall its "wedding cake" nickname.
  box('k', 11, 0, 1, 2); dome(white, 10, 2, 3, 2); wall(white, 9, 4, 5, 4); grid('k', 10, 5, 2, 1, 2, 1, 1, 3); box('w', 8, 8, 7);
  wall(white, 8, 9, 7, 6); clock(9, 9); box('w', 7, 14, 9);
  wall(white, 1, 17, 21, 11); box('w', 1, 17, 21); box('h', 1, 18, 21); grid('w', 1, 16, 11, 1, 2, 1);
  for (const x of [2, 17]) { grid('b', x, 19, 2, 1, 3, 1, 1, 3); grid('k', x, 24, 2, 1, 3, 1, 1, 3); box('w', x - 1, 22, 6); }
  peak('wwc', 6, 14, 11, 5); box('s', 7, 19, 9, 9); grid('w', 6, 19, 6, 1, 2, 1, 1, 9); door('w', 9, 22, 6);
});

const tadleyChurch = art(28, 22, ({box, wall, peak, gable, roof, stamp}) => {
  roof(tile, 9, 6, 17, 6); wall(cream, 9, 12, 17, 9); box('r', 9, 19, 17, 2);
  stamp(12, 7, ['rrr', 'wkw']);
  for (const x of [10, 22]) stamp(x, 14, ['kkk', 'kbk', 'kbk', 'www']);
  gable(tile, plaster, 14, 11, 7, 4); wall(brick, 15, 15, 5, 6); stamp(16, 16, ['mmm', 'mkm', 'mkm', 'mkm', 'mkm']);
  box('k', 5, 0, 1, 2); peak(tile, 1, 2, 9, 5); wall(brick, 2, 7, 7, 14); box('n', 3, 12, 5); stamp(4, 8, ['kkk', 'ksk', 'ksk']); stamp(4, 14, [' k ', 'kbk', 'kbk', 'aaa']);
});
const oldMeetingHouse = art(25, 18, ({box, grid, wall, roof, stamp}) => {
  box('r', 5, 1, 2, 3); roof(tile, 1, 2, 19, 5, 1, 1); wall(brick, 2, 7, 17, 10); box('n', 2, 11, 17);
  for (const y of [8, 12]) { grid('w', 3, y, 4, 1, 4, 1, 3, 3); grid('b', 3, y, 4, 1, 4, 1, 1, 3); grid('b', 5, y, 4, 1, 4, 1, 1, 3); }
  stamp(8, 12, ['wwww', 'wkkw', 'wGGw', 'wGGw', 'wGGw']);
  // Outside stairs led up to the gallery.
  for (let i = 0; i < 5; i++) box(i % 2 ? 'h' : 'c', 19 + i, 12 + i, 1, 5 - i);
  box('k', 19, 8, 1, 4);
});

const trowbridgeStJames = art(28, 36, ({box, grid, wall, crenels, peak, stamp, lancet, door}) => {
  wall(buff, 13, 21, 13, 14); crenels('y', 13, 20, 13); grid('k', 14, 22, 6, 1, 2, 1, 1, 2);
  wall(buff, 13, 26, 14, 9); crenels('w', 13, 25, 14); for (const x of [14, 18, 22]) { lancet('w', x, 27, 4); box('w', x + 3, 26, 1, 9); }
  box('k', 7, 0, 1, 2); peak(buff, 3, 2, 9, 15); for (const [x, y, w] of [[6, 7, 3], [5, 11, 5], [4, 14, 7]]) box('m', x, y, w);
  wall(buff, 2, 18, 11, 17); crenels('w', 2, 17, 11); for (const x of [2, 12]) box('w', x, 14, 1, 4);
  for (const x of [4, 8]) stamp(x, 19, [' k ', 'kdk', 'kdk', 'www']); box('m', 2, 24, 11); lancet('w', 6, 25, 1); door('w', 5, 29, 6);
});
const trowbridgeTownHall = art(24, 30, ({box, grid, wall, peak, stamp, door, clock}) => {
  wall(buff, 1, 17, 22, 12); box('w', 1, 17, 22); box('w', 1, 22, 22);
  for (const x of [1, 16]) {
    peak('yya', x, 12, 7, 6); box('k', x + 3, 11); box('k', x + 3, 15, 1, 2);
    stamp(x + 1, 18, ['kkkkk', 'kbwbk', 'kbwbk', 'kbwbk']); stamp(x + 1, 24, ['kkkkk', 'kbwbk', 'kbwbk', 'kbwbk']);
  }
  box('k', 11, 0); peak(slate, 9, 1, 5, 6); wall(buff, 9, 7, 5, 4); grid('k', 10, 8, 2, 1, 2, 1, 1, 3); box('w', 8, 11, 7);
  wall(buff, 8, 12, 7, 17); clock(9, 12); grid('b', 9, 18, 3, 1, 2, 1, 1, 4); box('w', 8, 22, 7); door('w', 9, 23, 6);
});

const withamChurch = art(30, 30, ({box, grid, wall, crenels, roof, stamp, lancet, door}) => {
  roof(slate, 10, 9, 17, 5); wall(buff, 10, 14, 16, 4); grid('k', 13, 15, 4, 1, 4, 1, 1, 2);
  roof('chh', 10, 18, 19, 3); wall('anm', 10, 21, 18, 8); grid('h', 11, 22, 8, 3, 2, 2); lancet('y', 11, 22, 3); lancet('y', 24, 22, 3);
  wall('anm', 15, 20, 8, 9); crenels('y', 15, 19, 8); box('y', 15, 20, 8); door('y', 17, 22, 7);
  wall('anm', 2, 4, 9, 25); wall('anm', 1, 13, 2, 16); crenels('y', 2, 3, 9); box('y', 2, 5, 9); box('k', 6, 0, 1, 3);
  grid('h', 4, 8, 3, 5, 3, 4); grid('m', 3, 10, 4, 5, 2, 4); stamp(5, 6, [' k ', 'kyk', ' k ']); lancet('y', 5, 10, 2);
  box('y', 1, 15, 10); box('k', 6, 17, 1, 3); box('y', 1, 22, 10); lancet('y', 5, 23, 2);
});
const sayersStatue = art(17, 24, ({box, wall, stamp}) => {
  stamp(4, 1, [
    '  mmm  ', '  aam  ', '  anm  ', '   n   ', ' nnnmm ', 'nnnnmmd', 'nknnmkd', 'nknnmkd', 'nknnmkd', 'aknnmka',
    ' nnnmm ', ' nnnmm ', ' nnnmmd', 'nnnnmmd', '  n m  ', '  n m  ', ' nn mm ']);
  // Her cat Blitz sits at her feet.
  stamp(12, 13, ['h h', 'hhh', ' hs', 'hhs', 'hhs']);
  wall(grey, 1, 18, 15, 5); box('w', 1, 18, 15); box('y', 6, 20, 5, 2);
});

export default {
  'Copenhagen': ['Church of Our Saviour', ourSaviour, 'Nyhavn townhouses', nyhavn, 'coast'],
  'Helsinki': ['Helsinki Cathedral', helsinkiCathedral, 'Helsinki Central Station', helsinkiStation, 'coast'],
  'Tampere': ['Näsinneula', nasinneula, 'Tampere Cathedral', tampereCathedral, 'coast'],
  'Lognes': ['St Martin’s Church', lognesChurch, 'Château du Mandinet', mandinet, 'town'],
  'Cologne': ['Cologne Cathedral', cologneCathedral, 'Great St Martin Church', greatStMartin, 'metro'],
  'Gütersloh': ['Gütersloh Water Tower', guterslohWaterTower, 'Veerhoffhaus', veerhoffHouse, 'town'],
  'Rzeszów': ['Rzeszów Castle', rzeszowCastle, 'Monument to the Revolutionary Act', revolutionaryAct, 'town'],
  'Boadilla del Monte': ['Palace of Infante Don Luis', infantePalace, 'Church of San Cristóbal', sanCristobal, 'town'],
  'Njurunda': ['Njurunda Church', njurundaChurch, 'Njurunda Old Church ruin', njurundaRuin, 'village'],
  'Abingdon': ['Abingdon County Hall', abingdonCountyHall, 'St Helen’s Church', stHelens, 'town'],
  'Bath': ['Bath Abbey', bathAbbey, 'Pulteney Bridge', pulteneyBridge, 'town'],
  'Bracknell': ['Point Royal', pointRoyal, 'South Hill Park', southHillPark, 'town'],
  'Dartford': ['Queen Elizabeth II Bridge', dartfordBridge, 'Holy Trinity Church', dartfordChurch, 'coast'],
  'Edinburgh': ['Edinburgh Castle', edinburghCastle, 'Scott Monument', scottMonument, 'hills'],
  'Harlow': ['The Lawn', theLawn, 'Harlow Town Station', harlowStation, 'town'],
  'Hull': ['Humber Bridge', humberBridge, 'The Deep', theDeep, 'coast'],
  'Leeds': ['Leeds Town Hall', leedsTownHall, 'Leeds Corn Exchange', cornExchange, 'metro'],
  'Llandudno': ['Llandudno Pier', llandudnoPier, 'Great Orme Tramway', ormeTram, 'coast'],
  'Newcastle upon Tyne': ['Tyne Bridge', tyneBridge, 'Grey’s Monument', greysMonument, 'metro'],
  'Pinner': ['St John the Baptist Church', pinnerChurch, 'The Queen’s Head', queensHead, 'town'],
  'South Ockendon': ['St Nicholas Church', ockendonChurch, 'The Royal Oak', royalOak, 'village'],
  'Stockport': ['Stockport Viaduct', stockportViaduct, 'Stockport Town Hall', stockportTownHall, 'metro'],
  'Tadley': ['St Peter’s Church', tadleyChurch, 'Old Meeting House', oldMeetingHouse, 'village'],
  'Trowbridge': ['St James’ Church', trowbridgeStJames, 'Trowbridge Town Hall', trowbridgeTownHall, 'town'],
  'Witham': ['St Nicolas Church', withamChurch, 'Dorothy L. Sayers statue', sayersStatue, 'town'],
};

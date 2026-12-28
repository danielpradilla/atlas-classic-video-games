// `art` takes whole rows, `half` takes left halves up to and including the centre
// column. Short `art` rows are padded on the right, short halves on the left.
// A trailing *n repeats a row.
const lines = text => text.trim().split(/\s+/).flatMap(row => {
  const [pixels, times = 1] = row.split('*');
  return Array(+times).fill(pixels);
});
const widest = rows => Math.max(...rows.map(row => row.length));
const art = text => {
  const rows = lines(text), width = widest(rows);
  return rows.map(row => row.padEnd(width, '.'));
};
const shade = {w:'c', c:'h', h:'s', y:'a', a:'n', n:'m', f:'n', r:'R', l:'b', b:'s', t:'G'};
// Pixels at least `from` columns right of the centre fall into shadow.
const half = (text, from = 2) => {
  const rows = Array.isArray(text) ? text : lines(text), width = widest(rows);
  return rows.map(row => {
    const left = row.padStart(width, '.');
    return left + [...left.slice(0, -1)].reverse().map((c, i) => i + 1 < from ? c : shade[c] || c).join('');
  });
};
// Straight cables between two points, drawn only where the sprite is empty.
const wires = (text, color, ...cables) => {
  const rows = lines(text), width = widest(rows);
  const grid = rows.map(row => [...row.padStart(width, '.')]);
  for (const [x0, y0, x1, y1] of cables) {
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
    for (let i = 0; i <= steps; i++) {
      const x = Math.round(x0 + (x1 - x0) * i / steps), y = Math.round(y0 + (y1 - y0) * i / steps);
      if (grid[y][x] === '.') grid[y][x] = color;
    }
  }
  return grid.map(row => row.join(''));
};
const recolor = (text, colors) => text.replace(/\w/g, c => colors[c] || c);

// Shared motifs
const rotunda = `
  y k kw kw kkk kkwww kwhwwh kwhwwwh kwhwwwh kkkkkkkk
  .kwkwkwk*3 kkkkkkkk`;
const lattice = (widths, color) => widths.map((w, i) => `k${`${color}d`.repeat(w).slice(i % 2, w - 1 + i % 2)}`).join(' ');
const water = art(`
  klllclllllllclllllllcllllllbk
  kllllllcllllllllclllllllcllbk
  kkkkkkkkkkkkkkkkkkkkkkkkkkkkk
`);
const adobe = `
  ....kkkkkkkkkk
  ..kkrrRrrrRrrr
  .krrrrrRrrrRrr
  krrRrrrrRrrrRr
  kkkkkkkkkkkkkk
  .kmkkkkkmkkkkk
  .kmkwwwwmkwwww
  .kmkwkkwmkwkkk
  .kmkwkbwmkwkmm
  .kmkwkkwmkwkmm
  .kmkwwwwmkwkmm
  kkkkkkkkkkkkkk
  kaaaaaaaaaaaaa
  kkkkkkkkkkkkkk`;

// Argentina and Brazil
const obelisk = half(`
  k
  kw
  kww
  kwww
  kwwk
  kwww*10
  kwwww*13
  kwwkk
  kwwkm
  kkkkkkkk
  khhhhhhh
  kkkkkkkkkkkk
  kLgLLgLgLLgL
  kkkkkkkkkkkk
`, 1);
const casaRosada = half(`
  y
  k
  k
  kkkkkkk
  kkkkkk.kkssssss
  khhhhk.khhhhhhh
  kkkkkkkkkkkkkkk
  kwwwwwwwwwwwwww
  kpppppppppwwwww
  kpkkpkkppwwwkkk
  kpkbpkbppwwkddd
  kpkbpkbppwkdddd
  kwwwwwwwwwkdddd
  kpppppppppkwwww
  kpkkpkkpppkwkwk
  kpkbpkbpppkdddd
  kpkbpkbpppkdddd
  kpppppppppkmmmm
  kRRRRRRRRRkmmmm
  kkkkkkkkkkkkkkk
`);
const fortalezaCathedral = half(`
  ...k.........
  ...k.........
  ..khk........
  ..khk........
  ..kck........
  .kchhk.......
  .kckhk.......
  .kckhk.......
  kkcchkk......
  kwkkkck.....k
  kwkdkck.....k
  kwkdkck....kk
  kwkdkck...kww
  kkkkkkk..kwwc
  kwckchk.kwwkk
  kwkdkhkkwwksl
  kwkdkhkwwksbr
  kwkdkhkwwkbll
  kwkkkhkwwcksl
  kwwcchkwwwckk
  kkkkkkkkkkkkk
  kwwcchkwwwwkk
  kwkkkhkwwwkaa
  kwkdkhkwwkakk
  kwkdkhkwwkkmm
  kwkdkhkwwkkmm
  kkkkkkkkkkkkk
`, 9);
const joseDeAlencar = half(`
  ...........ykk
  .........kkkwt
  ...k....kwwttt
  ..khk..kwttbtw
  .khhhk.kwtbttw
  khhhhhkwtbttbw
  kkkkkkkkkkkkkk
  kwwwwwwwwwwwww
  kbrbkbybkbrbkb
  kblbkblbkblbkb
  kwwwwwwwwwwwww
  kkckkkckkkckkk
  kwdddwdddwdddw
  kwdldwdldwdldw
  kchchchchchchc
  kkkkkkkkkkkkkk
  kwdddwdddwdddw
  kwdddwdddwdmmw
  kwdddwdddwdmmw
  kkkkkkkkkkkkkk
`);
const gasometro = art(`
  ...................kkkkk
  ...................kdmdk
  ...................kkkkk
  ....................kmk*2
  ....................knk*4
  ...................knnmk*8
  ........kk.........knnmk
  ......kkwwkk.......knnmk
  ....kkwwaawwkk.....knnmk
  ..kkwwaakkaawwkk...knnmk
  ..kwwakkblkbkawk..kknnmkk
  ..kaaakblkblkankkkkkkkkkkk
  ..kaaakbkblbkankaaaaaaaank
  ..kaaakkkkkkkankakkakkakmk
  ..kwwwwwwwwwwwwkakbakbakmk
  kkkkkkkkkkkkkkkkakbakbakmk
  kaaaaaaaaaaaaaaaaaaaaaannk
  kakkakkakkakkakkakkakkakmk
  kakbakbakbakbakbakbakbakmk
  kakbakbakbakbakbakbakbakmk
  kwwwwwwwwwwwwwwwwwwwwwwwck
  kakkakkakkkkkakkakkakkakmk
  kakbakbakmmdkakbakbakbakmk
  kakbakbakmmdkakbakbakbakmk
  kkkkkkkkkkkkkkkkkkkkkkkkkk
`);
const portoAlegreCathedral = half(`
  ${rotunda}
  ...k..kwwwwwwww
  ..kyk.kkkkkkkkk
  ..khk.....kkkkk
  .khhhk..kkwwwww
  .kkkkkkkwwwwkkk
  .kakakkaaaakyyb
  .kakakkaaaakbyr
  .kaaakkaaaakkkk
  kkkkkkkwwwwwwww
  kaakaakkkkkkkkk
  kaakaakawakwakk
  kaaaaakawakwakm
  kaakaakawakwakm
  kwwwwwwwwwwwwww
  kkkkkkkkkkkkkkk
`);
const masp = half(`
  .kkkkkkkkkkkkkk
  .krrrrrrrrrrrrr
  .krrrrrrrrrrrrr
  .krrkkkkkkkkkkk
  .krrkwwwwwwwwww
  .krrkblbblbblbb*4
  .krrkwwwwwwwwww
  .krrkblbblbblbb*3
  .krrkwwwwwwwwww
  .krrkkkkkkkkkkk
  .krrkdddddddddd
  .krrk..........*2
  .krrk....k.....
  .krrk....p....k
  .krrk....b....t
  .krrk....k....k
  kkkkkkkkkkkkkkk
  khhhhhhhhhhhhhh
  kkkkkkkkkkkkkkk
`);
const xBridge = half(wires(`
  .......kkk.....
  .......kwk.....*2
  ........kwk....*3
  .........kwk...*3
  ..........kwk..*3
  ...........kwk.*2
  ............kwk*2
  .............kw*3
  ............kwk
  ...........kwck
  kkkkkkkkkkkkkkk
  kwwwwwwwwwwwwww
  khhhhhhhhhhhhhh
  kkkkkkkkkkkkkkk
  ..........kwk..
  .........kwk...*2
  kkkkkkkkkkkkkkk
  khhhhhhhhhhhhhh
  kkkkkkkkkkkkkkk
  .......kwk.....*2
  ......kwck.....
  ......kkkk.....
`, 'f', [7,1,0,12], [7,3,0,17], [8,5,2,19], [9,7,5,19], [10,10,8,19]));

// Venezuela
const parqueCentral = half(`
  .....k........
  ..kkkkkkk.....
  ..kaaaaak.....
  .kkkkkkkkk....
  .kabblbbak....*2
  kkkkkkkkkkk...
  kabblbblbak...*5
  kaaaaaaaaak...
  kabblbblbak...*5
  kaaaaaaaaak...
  kabblbblbak...*5
  kaaaaaaaaak...
  kabblbblbak...*3
  kkkkkkkkkkkkkk
  kwwwwwwwwwwwww
  kkdkkdkkdkkdkk
  kkkkkkkkkkkkkk
`);
const hotelHumboldt = half(`
  r
  h
  r
  kkk
  kkwww
  kwwwwww
  kklllll
  .kwwwww
  ${'kwwwwwww kbklbklb '.repeat(8)}
  kkkkkkkk
  .kkkkkkkkkkkk
  kktttttttttttt
  kttltttlttttttt
  klllllkllllklll
  kkkkkkkkkkkkkkk
  kLLgLgggLgLggLg
  kLgggGgggggGggg
  kkkkkkkkkkkkkkk
`, 3);

// Japan
const nagoyaCastle = half(`
  y....
  yy...
  .kkkkkk
  kgtgtgtg
  kgtgtgtgtg
  kwwwwwwwwww
  .kkkkkkkkkk
  ...kwwkwwkw
  ...kwwkwwkw
  .kkkkkkkkkkk
  .kgtgtgtgtky
  kgtgtgtgtkyww
  kwwwwwwwkywww
  .kkkkkkkkkkkk
  ...kwkwwkwwkw
  ...kwkwwkwwkw
  .kkkkkkkkkkkk
  .kgtgtgtgtgtgt
  kgtgkytgtgtgtg
  kwwkywwkwwwwwww
  .kkkkkkkkkkkkkk
  ..kwwkwwkwwkwww
  ..kwwkwwkwwkwww
  ..kwwwwwwwwwwww
  .kkkkkkkkkkkkkk
  .khhshhhshhhshh
  .kshhhshhhshhhs
  khhshhhshhhshhh
  kkkkkkkkkkkkkkk
`, 4);
const miraiTower = half(`
  k h k h kh kh kh khh kkkk
  .kccc kkkkkkkk
  kwwwwwww kbblbblb kbblbblb kwwwwwww kkkkkkkk
  ${lattice([5, 5, 5, 6, 6, 6, 7, 7, 8, 8], 'c')}
  kkkkkkkkkkkk
  kwwwwwwwwwww
  kbblbblbblbb
  kkkkkkkkkkkk
  .kcdkcc.....
  .kcck.cc....
  kcdck...cc..
  kcck......cc
  kkkkk.......
`);
const sapporoTower = half(`
  k r k r kr kr krr krr kkkk
  kttttt kkkkkkk kblbblb kwwwwww kkkkkkk
  ${lattice([4, 4, 5, 5], 'r')}
  kkkkkkkk kffkffkf kfkkkfkk kffkffkf kkkkkkkk
  ${lattice([6, 7, 7, 8], 'r')}
  kkkkkkkkkkkk
  kttttttttttt
  klblblblblbl
  kkkkkkkkkkkk
  .krdrk.....k
  krdrk.....kw
  krrk......kb
  kkkkkkkkkkkk
`);
const clockTower = half(`
  k
  k
  kr
  krr
  krrr
  krrrrr
  kkkkkkk
  .kwwsss
  .kwswww
  .kwswwk*2
  .kwswww
  .kwwsss
  .kkkkkkk
  ......kkkkkrrrr
  .kkkkkrrrrkkkkk
  kkrrrrrrrkwwwww
  krrrrrrrkwwkwwk
  kkkkkkkkwwwkwwk
  .kwwwwwwwwwwwww
  .kwkbwkbwwkbkkk
  .kwkbwkbwwkbwkb
  .kwwwwwwwwwwwww
  .kccccccckkkkkk
  .kwkbwkbwkwwwww
  .kwkbwkbwkwkkkk
  .kwwwwwwwkwkmmm
  .kwwwwwwwkwkmmm
  kkkkkkkkkkkkkkk
`);
const monorail = half(`
  .kkkkkkkkkkkkkk
  kwwwwwwwwwwwwwk
  kkkkwwwwwwwwwwk
  kblkwbbwkkwbbwk
  kblkwblwbkwblwk
  kbbkwbbwbkwbbwk
  kwwwwwwwbkwwwwk
  kffffffffkffffk
  kwwwwwwwwkwwwwk
  kkhhhkkhhhkkhhk
  .kkkkkkkkkkkkkk
  kwwwwwwwwwwwwww
  khhhhhhhhhhhhhh
  kkkkkkkkkkkkkkk
  ...kkwwwhkk....
  .....kwhk......*7
  ....kkwhkk.....
  ....kkkkkk.....
`);
const ginkgoAvenue = half(`
  ...kkk.........
  ..kyyyk........
  .kyyyyyk.......
  .kyyfyyk..kk...
  kyyyyyyykkyyk..
  kyfyyyfykyyyyk.
  kyyyfyyykyfyyk.
  kyyyyyyykyyyfk.
  kfyyyyfykyyyyk.
  kyyfyyyykfyyfk.
  kffyyfyfkyfyyk.
  .kfyffyk.kffk.w
  ..kkfkk...kk..l
  ...kmk....km.lw
  ...kmk....km.lc
  ...kmk....km.wl
  LyLkmkLgLykmkkk
  ygLkmkgyLgkmkww
  Lyykkkyyygkkkll
  yyyyyyyyyyyyklc
  LyyyLyyyyyLyklc
  kkkkkkkkkkkkkkk
`, 9);
const hikawaGate = half(`
  .....k.........
  .....kkkkkkkkkk
  ....kgtgtgtgtgt
  ...kgtgtgtgtgtg
  .kkgtgtgtgtgtgt
  kgtgtgtgtgtgtgt
  .kkkkkkkkkkkkkk
  ....krwwrwwrwwr
  ....krwwrwwrwwr
  ...kkkkkkkkkkkk
  ...krkrkrkrkrkr
  ..kkkkkkkkkkkkk
  .kgtgtgtgtgtgtg
  kgtgtgtgtgtgtgt
  .kkkkkkkkkkkkkk
  ...krrkkkrrkkkk
  ...krrkwkrrkyyr
  ...krrkwkrrk..y
  ...krrkwkrrk...*3
  ...krrkkkrrk...
  .kkkkkkkkkkkkkk
  .khhhhhhhhhhhhh
  khhhhhhhhhhhhhh
  kkkkkkkkkkkkkkk
`);
const railwayMuseum = art(`
  .....kkkkkkkkkkkkkkkkkkk
  ..kkkwwwwwwwwwwwwwwwwwwckkk
  kkwwwkkkkkkkkkkkkkkkkkkkwwckk
  kwkkkblbblbblbblbblbblbbkkkck
  kwkblbblbblbblbblbblbblbblkck
  kwkblbblbblbblbblbblbblbblkck
  kwkkkkkkkbblbkkkblbblbkkklkck
  kwkddddkkbblbkdkblbblbkdkbkck
  kwkkkkddkkkkkkdkkkkbbkkdkkkck
  kwkblkdksssssssssskkkssssdkck
  kwkbbkdksddddddddddddddddykck
  kwkkkkdkyyyyyyyyyyyyyyyykdkck
  kwkddddddddddddddddddddddkkck
  kkkkkkkkkkkkkkkkkkkkkkkkkkkkk
  kkkkrrkkkrrkkkrrkkkkkrkkrkkkk
  khkrhhrkrhhrkrhhrkkkrhrrhrkhk
  khkrhhrsrhhrsrhhrkkkkrkkrkkhk
  kkkkrrkkkrrkkkrrkkkkkkkkkkkkk
`);
const jaxaDish = art(`
  ...kk
  ..kwwk
  ..kwckk...........kk
  .kwcccwk........kkrk
  .kwccccwk.....kkh.k
  .kwcccccwk..kkh...k
  .kwccccccwkkh.....k
  .kwwccccccwk.....hk
  ..kwccccccckw....k
  ..kwwcccccccwk..hk
  ...kwwcccccccwk.k
  ...kwwwccccccccwk
  ....khwwwcccccccwk
  .....khhwwwwcccccwk
  ......kshhhwwwwwwwk
  .......kksshhhhhkk
  .........kkkkkkk
  ..........khhsk
  .........khkhksk
  ........khk.k.ksk
  .......kkkkkkkkkkk
  ........kwwwwwwck
  ........kwkbkbwck
  ...kkkkkkwwwwwwckkkkkkk
  ...kwwwwwwwwwwwwwwwwwck
  ...kwbbwbbwbbwbbwbbwbck
  ...kwbbwbbwbbwbbwbbwbck
  ...kwwwwwwwwwwwwwwwwwck
  ...kkkkkkkkkkkkkkkkkkkk
`);
const cherryLookout = half(`
  ...........k
  .........kkn
  .......kknnn
  .....kkkkkkk
  .......knkwk
  .......knkwk
  .....kkkkkkk
  .....knknknk
  .....kkkkkkk
  .......kn.nk
  ..kkk..knn..
  .kpppk.kn.n.
  kpwppkkkkkkk
  kppppwpkn..n
  kpwpppppk.n.
  kppppwppkn..
  .kpwppppkkkk
  ..kkpmpk.nkn
  ....kmk..nkk
  LgLgkmkgLnkk
  gLggkmkggkkk
  kkkkkkkkkkkk
`, 12);

// South Korea
const incheonBridge = [...half(wires(`
  .............kk
  .............kw*9
  ............kwk*2
  ...........kwk.*2
  ..........kwk..*2
  .........kwk...*2
  ........kwk....*2
  kkkkkkkkkkkkkkk
  kwwwwwwwwwwwwww
  khhhhhhhhhhhhhh
  kkkkkkkkkkkkkkk
  ........kwk....
  .........kwk...
  ..........kwk..
  ...........kwk.
  ..........kkkkk
  ..........khhhh
  kkkkkkkkkkkkkkk
`, 'w', [13,2,0,16], [13,4,3,18], [13,6,6,19])), ...water];
const triBowl = [...half(`
  kkkkkkkkkkkkkkk
  kwwwwwwwwwwkwww
  kcwcwcwcwcwkwcw
  .kwcwcwcwchkcwc
  .khcwcwcwhkcwcw
  ..khcwcwchkhcwc
  ..kshcwchkkhwcw
  ...kshchsk.khcw
  ....kshsk..kshc
  ....kkskk...ksh
  .....khk....kks
  kkkkkkkkkkkkkkk
`, 9), ...water];

// United States, West
const reyesAdobe = half(adobe, 9);
const sepulvedaAdobe = half(recolor(adobe, {w:'n', a:'g'}), 9);
const ladyface = art(`
  ..............kk
  .............kank
  ...........kkaankk
  ..........kyaannnmk
  .........kyaaknnmmk
  ........kyaaankknmmk
  .......kLaanannmkmmmk
  ......kLLgaannnmmkmmgk
  .....kLLgggLannmmgGkgGk
  ....kLLggLggggmgggGGkgGkk
  ..kkLLgggkLLgggLgggGGkgGGkk
  .kLLLggggGkLLggggLggGGkgGGGk
  kLLggLggGGGkLggLggggGGGkggGGGk
  kLggggGGGGkGkggggGGGgGGGkgGGGk
  kgGGgggGGGGGGgGGGggGGGGGGgGGGk
  kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk
`);
const satherTower = half(`
  y
  k
  kc
  kc
  kwc
  kwc
  kwwc
  kwwwc
  k.kkkkk
  kckwwww
  kkkkkkk
  .kwkkkw
  .kwkhkw
  .kwkhkw*2
  .kwwwww
  .kkkkkk
  .kwwsss
  .kwswww
  .kwswwk*2
  .kwswww
  .kwwsss
  .kkkkkk
  .kwcwcw*2
  .kwcwck
  .kwcwcw*2
  .kwcwck
  .kwcwcw
  kkkkkkkk
  kwwwwwww
  kwkbkwkk
  kwkbkwkm
  kkkkkkkkk
`);
const satherGate = half(`
  ..............y
  .............kt
  ............ktt
  ...kyk....kktyt
  ...kyk..kktttyt
  ..kkkkkktt.t.tk
  ..kwwwktkkkkkkk
  ..kkkkktktktktk
  y..kwckkkkkkkkk
  k..kwckt.......
  kkkkwckk.......
  kwwkwck........*2
  kkkkwck........
  kwckwck........*3
  kwckwck.......k
  kwckwck.......r
  kwckwck.......b
  kkkkkkkkkkkkkkk
  khhhhhhhhhhhhhh
  kkkkkkkkkkkkkkk
`, 1);
const beverlyCityHall = half(`
  y
  k
  kt
  kkk
  kwk
  kkkk
  ktyty
  kytytyt
  ktytyty
  kkkkkkkk
  .kwkwkwk*2
  .kwwwwww
  kkkkkkkkk
  .kwwkwkwk*2
  .kwwwwwww
  .kwwkwkwk*2
  .kwwwwwww
  .kwwkwkwk*2
  .kwwwwwww
  kkkkkkkkkkk
  kwwwwwwwwww
  kkkkkwkwkkwkkwk
  kwwwwwkwkkwkkwk
  kwkkwwwwwwwwwww
  kwkbwkwwwwkkkkk
  kwkbwkwkbwkykyk
  kwwwwkwkbwkykdd
  kkkkkkkkkkkkkkk
`);
const pinkHotel = art(`
  ...........y
  ..........kkk
  .........krrRk
  ........kkkkkkk
  ........kpkpkpk....ggg.ggg
  ........kpkpkpk...gLLgLgLLg
  .......kkkkkkkkk..g.ggmgg.g
  .......kppppppRk....g.m.g
  .kkkkkkkpkkpkkRkkkkkkkmk
  krrrrrrkpkypkyRkrrrrrrmRk
  kkkkkkkkppppppRkkkkkkkkkk
  kpppppppkkkkkkkppppppppRk
  kpkkpkkpwwwwwwwpkkpkkpkRk
  kpkypkypkkkkkkkpkypkypkRk
  kwwwwwwwwwwwwwwwwwwwwwwwk
  kpppppppkgggggkppppppppRk
  kpkkpkkpgggggggpkkpkkpkRk
  kpkypkypkwwkwwkpkypkypkRk
  kpppppppkwmmmwkppppppppRk
  kgLggLgLkwmmmwkgLggLgLgGk
  kkkkkkkkkkkkkkkkkkkkkkkkk
`);
const stoneyPoint = art(`
  ....................kkk
  ...................kyaak
  ..............kkk.kkyaak
  ...........kkkyyakkyyaank
  ........kkkyyyyaakyyaaankk
  ......kkyyyyayyaankyaaaankk
  .....kyyyyyykayyyankaannaank
  ....kyykyyyyykaayyankkaannank
  ...kyyyykyyaaankyyaaakaannnak
  ...kyyaakkyyaannkyaannkannmnk
  ..kkyyaaakkaaannnkaaannkknnmk
  ..kLkkkaaankkkkkkkkkkkkkgkkkk
  .kLggLkkkkkLLgkaaakgLLgggGgGk
  kLgLgggLLggggGkkkkkgggLgggGGGk
  kggggLgggGgLgggLggGgggGggGGgGk
  kGgGGggGGgGGggGgGGgGGgGGgGGGGk
  kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk
`);
const chatsworthChurch = art(`
  ....k
  ....k
  ...khk
  ...khk
  ..khhsk
  .khhhssk
  kkkkkkkkk
  .kwk.kck
  .kwk.kck.......kk
  .kkkkkkk......kwwk
  ..kwwck......kwwwwk
  ..kwwck.....kwwwwwwk
  .khhhhskkkkkwwwkkwwck
  khhhhhhhskkwwwkbbkwwck
  khhhhhhhskwwwwkblkwwwck
  kkkkkkkkkwwwwwwkkwwwwwck
  .kwwwkkkwwwwwwwwwwwwwwwck
  .kwwkhhhkkwwkkwwwwkkwwwck
  .kwkhhhhskwkbbkwwkbbkwwck
  .kwkkkkkkkwkblkwwkblkwwck
  .kwwkmmkwkwkblkwwkblkwwck
  .kwwkmmkwkwkkkkwwkkkkwwck
  .kwwkmmkwkwwwwwwwwwwwwwck
  .kkkkkkkkkkkkkkkkkkkkkkkk
`);
const segerstrom = art(`
  .............kkkk
  .............kappkk
  .............kapppnkk
  .............kappppnnkk
  .............kapppppnnnkk
  ......kkkkkkkkappppppnnnnk
  ....kkawwwwwwkapppkkkkkpnnk
  ...kkaawwwwwwkappkbblbbkknnk
  ...kaaakkkkkkkapkbblbrbbbknk
  kkkkaaakblblbkakbblbrrbbbbknk
  kwwkaaakwwwwwkakblbrrwrrbbknk
  kwwkaaakblblbkkbbkkrrrkrbbknk
  kkkkaaakwwwwwkkbblbbrrbbbbknk
  kaakaaakblblbkkwwwwwrwwwwwknk
  kaakaaakwwwwwkkbyybbkbbyybknk
  kaakaaakblblbkkbyybkkkbyybknk
  kkkkkkkkkkkkkkkkkkkkkkkkkkkkk
  gLgLggLgLgLLgkhhhhhhhhhhhhhhk
  kkkkkkkkkkkkkkkkkkkkkkkkkkkkk
`);
const haywardField = art(`
  ......kkk
  ....kkkyk
  ...kkaayk
  ...kaaank
  ...kakank
  ...kaaank
  ...kakank............kkkkkkk
  ...kaaank........kkkkwlwlwlkk
  ...kakank.....kkkwlwlwlwlwlwk
  ...kaaank..kkkwlwlwlkkkkkkkkk
  ...kakankkkwlwlwkkkknhnhnhnhk
  ..kkaaankwlwkkkknhnhhhnhhhnhk
  ..kaakaankkknhnhhhnhhhnhhhnhk
  ..kaaaaankgLgLgLgLgLgLgLgLgLk
  ..kaakaankLgLgLgLgLgLgLgLgLgk
  ..kaaaaankgLgLgLgLgLgLgLgLgLk
  .kkkkkkkkkkkkkkkkkkkkkkkkkkkk
  krrrrrrrrrrrrrrrrrrrrrrrrrrrk
  kwrwrwrwrwrwrwrwrwrwrwrwrwrwk
  krrrrrrrrrrrrrrrrrrrrrrrrrrrk
  kkkkkkkkkkkkkkkkkkkkkkkkkkkkk
`);
const smjHouse = art(`
  .....y
  .....k
  ....khk
  ...khhsk........k
  ...khhsk.......kpk
  ..khhhssk.....khhsk
  .khhhhsssk.kkkhhhssk
  .kkkkkkkkkkhhkppppskkkkk
  ..klwlwtk.khhkpwwpskhhhsk
  ..klkbktkkhhhkpkbpsskhhhsk
  ..klkbktkhhhhkpkbpsssskkhsk
  .kpppppppkkkkkkkkkkkkkkkkkk
  ..klltttk.kltlltlltlltttGk
  ..klkbktk.klkbtlkbtlkbttGk
  ..klkbktk.klkbtlkbtlkbttGk
  .kkkkkkkkkkkkkkkkkkkkkkkkkk
  .kwpwpwpwpwpwpwpwpwpwpwpwpk
  .kkkkkkkkkkkkkkkkkkkkkkkkkk
  ..klkbktklkddlkddlkddlkddlk
  ..klkbktklkddlkmmlkddlkddlk
  ..klttttklkddlkmmlkddlkddlk
  .kkwpwpwpwpwpwkhhkwpwpwpwkk
  .khhshhshhshhkwwwwkshhshhsk
  .kkkkkkkkkkkkkkkkkkkkkkkkkk
`);
const talkingBear = art(`
  .................kk...kk
  ........kkkk....knnkkknnk
  ......kknaankkkknnnnnnnnk
  ....kknaaannnnnnnnannknkkkk
  ...knnnaannnnnnnnnnnnnnnnakk
  ...knnnnnnnnnnnnnnnnnnnnaakk
  ..knnnnannnnnnnnnnnnnkkkwkk
  ..knnnaannnnnnnnnnnnnkrrrk
  ..knnnnnnnnnnnnannnnnnkkwkk
  ..kmnnnnnnnnnnaannnnnnnnnk
  ..kmnnnnnnnnnnnnnnnnnnkkkkkkk
  ..kmmnnnnnnnnnnnnnnnnnnnnnnkwk
  ..kmmnnnnmmmmmmnnnnnkkmmnnnkwk
  ..kmmnnnkkmmmmmknnnnk.kkkkkkk
  ..kmmnnk.kkkkkkknnnkkk
  ..kmmnnk.kmmk..knnkhhhkk
  ..kmmnnk.kmmk.kwnwkhhhhsk
  ..kmmnnkkkmmkkkkkkhhhhhhsk
  .kwwnnnkwwmmkkhhhhhhhshhssk
  .kkkkkkkkkkkkhhshhhhhhhhsssk
  .............kkkkkkkkkkkkkkk
`);
const churchOnHill = half(`
  k
  kkk
  k
  kh
  khh
  khhh
  kkkkk
  kwkww
  kwkaa
  kwkaa
  kkkkkk
  kwwwww
  kkwwwww
  kkhkwwwwww
  kkhhkwwwwwww
  kkhhkwwwwkkkk
  khhkwwwwwkyly
  kkkwwwwwwkkkk
  .kwwwwwwwwwww
  .kwwkkkwwkkkk
  .kwwkbkwkwwww
  .kwwkbkwkwkkk
  .kwwkbkwkwkmm
  .kwwkkkwkwkmm
  .kwwwwwwkwkmm
  .kccccckkkkkk
  .kkkkkkkhhhhh
  LLgLgLkkkkkkk
`, 5);
const wayside = art(`
  ............k
  ...........kkk
  ............k
  ............k
  ...........krk
  .........kkrrrkk
  .......kkrrwwwrrkk
  .....kkrrwwwwwwwrrkk
  ...kkrrwwwwkkkwwwwrrkk
  .kkrrwwwwwwkmkwwwwwwrrkk
  krrwwwwwwwwkkkwwwwwwwwrrk
  .kkwwwwwwwwwwwwwwwwwwwckk
  ..kggwwwwwwwwwwwwwwwggck..k
  ..kLggwwwwkkkkkkkwwgLggk.kGk
  ..kggLgwwkwwwwwwwkwggLgk.kGk
  ..kgLggwwwkwwkwwkwwgggLkkkgGk
  ..kggggwwwkwkkkwkwLggLgkrkgGk
  ..kLgggLwwkwkmkwkwggLggkwkgGk
  ..kgLgggwwkwkmkwkwgggggkakgGk
  ..kggLggwwkwkmkwkwLgggLkkkgGk
  ..kkkkkkkkkkkkkkkkkkkkkkkkkkk
  .......khhhhhhhhhhhk
  .......kkkkkkkkkkkkk
`);
const portolaSchool = half(`
  ............kkk
  ..kkk.....kkrrr
  .krrrk..kkrryyy
  krryrrkkrryykkk
  kryyyrrrryyykbb
  krybyyyyyyyykkk
  krrrrrrrrrrrrrr
  kkkkkkkkkkkkkkk
  .kyyyyyryyrkkkk
  .kykkkyryyrkddd
  .kykbkyryyrkRRR*3
  .kykkkyryyrkRRR
  .kyyyyyryyrkRRR
  .krrrrrrrrrkRRR
  .kkkkkkkkkkkkkk
  .........khhhhh
  .........kkkkkk
`, 4);
const fordPlant = [...art(`
  .....................kk
  .....................kwk
  .....................kwk
  .....................kck
  .....................kwk
  ..kk...kk...kk...kk..kck.kk
  .klwk.klwk.klwk.klwk.kwkklwk
  klbwkklbwkklbwkklbwkkkkklbwkk
  kkkkkkkkkkkkkkkkkkkkkkkkkkkkk
  knwnnwnnwnkaaaaaaknwnnwnnwnmk
  knwnnwnnwnkakkkkmknwnnwnnwnmk
  kkkkkkkkkkkakbbkmkkkkkkkkkkkk
  klwlwlwlwlkakbbkmklwlwlwlwlbk
  kbwbwbwbwbkakbbkmkbwbwbwbwbsk
  kbwbwbwbwbkakkkkmkbwbwbwbwbsk
  klwlwlwlwlkakyykmklwlwlwlwlbk
  kbwbwbwbwbkakyykmkbwbwbwbwbsk
  kkkkkkkkkkkkkkkkkkkkkkkkkkkkk
  khhkhhkhhkhhkhhkhhkhhkhhkhhkk
  kkkkkkkkkkkkkkkkkkkkkkkkkkkkk
`), ...water];
const eastBrother = art(`
  .............k
  ............krk
  ...........krrRk
  ...........kkkkk
  ...........kylyk
  ...........kylyk
  ........wkwkkkkkwkw
  ........wwwwwwwwwww
  .........kkkkkkkkk
  .........kaaaaaank......k
  ...krk...kakkakknk.....kwk
  ...krk...kakbakbnk....khhsk
  ...krkkkkkaaaaaankkkkkhwwhsk
  ..krrrrrrkaaaaaankhhhhhhhhhsk
  .krrrrrrrkakkakknkkkkkkkkkkkk
  kkkkkkkkkkakbakbnkwaawkawkwk
  .kaaaaaaakakbakbnkwakwbawbwk
  .kakkakkakaaaaaankwwwwwwwwwk
  .kakbakbakkkkkkkkkwkwkwkwkwk
  .kaaaaaaakaaaaaankkkkkkkkkkk
  .krrrrrrrkakkkkanknwakkakwnk
  krrrrrrrrkakmmkankwnakbakwwk
  kkkkkkkkkkakmmkanknwakbakwnk
  .kaakbaaakakmmkankwnaaaakwwk
  .kkkkkkkkkkkkkkkkkkkkkkkkkkk
  khhshhhshhhhshhhhshhhshhhhsk
  kkkkkkkkkkkkkkkkkkkkkkkkkkkk
`);
const caliCapitol = half(`
  ${rotunda}
  .....kwwwwwwwww
  .....kkkkkkkkkk
  ..........kkkkk
  ........kkwwwww
  kkkkkkkkwwwyyyy
  kwwwwwwkkkkkkkk
  kwkbwkbkwkwkwkw*2
  kwwwwwwkwkwkwkw
  kwkbwkbkwkwkwkm
  kwkbwkbkwkwkwkm
  kwwwwwwkwkwkwkm
  kkkkkkkkkkkkkkk
  LgLggLgLkwwwwww
  kkkkkkkkkkkkkkk
`);
const towerBridge = [...art(`
  ...k.....................k
  .kkkkk.................kkkkk
  .kyyak.................kyyak
  kkkkkkk...............kkkkkkk
  kyyyaakhhhhhhhhhhhhhhhkyyyaak
  kkkkkkk...............kkkkkkk
  .kyyak.h.............h.kyyak
  .kykak.h.............h.kykak*3
  .kyyak.h.............h.kyyak
  .kykak.h.............h.kykak*3
  .kyyakkkkkkkkkkkkkkkkkkkyyak
  .kykakyyyyyyyyyyyyyyyyykykak
  .kykakyk.y.ky.y.yk.y.kykykak
  .kykakyyk.kyky.ykyk.kyykykak
  .kyyakyk.y.ky.y.yk.y.kykyyak
  kkkkkkkkkkkkkkkkkkkkkkkkkkkkk
  kaaaaaaaaaaaaaaaaaaaaaaaaaaak
  kkkkkkkkkkkkkkkkkkkkkkkkkkkkk
  .khhsk.................khhsk
  .khhsk.................khhsk
  kkhhskkkkkkkkkkkkkkkkkkkhhskk
`), ...water];
const sanMateoBridge = art(`
  ..........kkkkkkkkkk
  ......kkkkwwwwwwwwwwkkkk
  ..kkkkwwwwbbbbbbbbbbwwwwkkkk
  kkwwwwbbbbbbkkkkkkbbbbbbwwwwkk
  kwbbbbbbkkkk......kkkkbbbbbbck
  kbbbkkkkkhk........khkkkkkbbbk
  kkkk.khk.khk......khk.khk.kkkk
  .khk.khk.khk......khk.khk.khk
  .khk.khk.khk......khk.khk.khk
  .khk.khk.khk......khk.khk.khk
  .khk.khk.khk......khk.khk.khk
  kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk
  klhhlhhlhhhllclllhhhlhhlhhllbk
  kllclllllllllllcllllllllclllbk
  kblllllclllllllllllclllllllbbk
  kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk
`);
const japaneseGarden = art(`
  .....k
  .....k
  ....khk
  ..kkhhskk
  ...kkkkk
  ....khk
  .kkkhhskkk
  ..kkkkkkk.........kkkk
  ...khhsk........kkggGGkk
  kkkhhhhskkk....kLggggGGGk
  .kkkkkkkkk....kLgggGggGGGk
  ...khhsk.......kkgGGgkGkk
  ...khksk..kkkkk..kkkmk
  ...khksk.kLgggGk...kmk
  ..kkkkkkkLgggggGk.kmk
  ..khhhhskkkkkkkkkkkmkkkkk
  LgkkkkkkkkrrrrrrrkkmkgLgLg
  gLgLgkkrrrkwkwkwkrrrkkgLgL
  kkkkkkrkwkkkkkkkkkkwkrkkkkk
  klllkkrkklllclllllkkkrkkllk
  kllllllllllfwlllllllllllclk
  kbllcllllllllllwfllclllllbk
  kkkkkkkkkkkkkkkkkkkkkkkkkkk
`);
const vanNuysCityHall = half(`
  k
  kw
  kkk
  kwww
  kkkkk
  kwkwk
  kwwwww
  kkkkkkk
  kwwkwkw*2
  kwwwwww
  kkkkkkkk
  .kwwkwkwk*2
  .kwwwwwww
  .kwwkwkwk*2
  .kwwwwwww
  .kwwkwkwk*2
  .kwwwwwww
  .kwwkwkwk*2
  .kwwwwwww
  kkkkkkkkkkk
  kwwwwwwwwww
  kkkkkwkbwwkkkkk
  kwwwwwkbwwkaaaa
  kwkbwkwwwwkakkk
  kwkbwkwkbwkakmm
  kwwwwkwkbwkakmm
  kkkkkkkkkkkkkkk
`);
const controlTower = art(`
  ..........r
  ..........k..k
  .......k..k..k
  ......kkkkkkkkk
  .....kwwwwwwwwck
  ....kkkkkkkkkkkkk
  .....kbllblbblbk
  .....kbblbblblbk
  ......kblbblbbk
  ......kkkkkkkkk
  .....kwwwwwwwwck
  ......kkkkkkkkk
  .......kwwwwck
  .......kwkbwck
  .......kwwwwck
  .......kwwwwck
  .......kwkbwck
  .......kwwwwck
  .......kwwwwck
  .......kwkbwck
  .......kwwwwck.........kk
  .......kwwwwck........kbk
  ..kkkkkkkkkkkkkkkkkkkkkbbk
  ..kaaaaaakwwwwwwbbwbbwbbwkk
  ..kabbabbkkwwwwwwwwwwwwwwwck
  ..kabbabbkhkkkkbbbbkkkkkkkk
  ..kaaaaaakhhhskkkkkhk..kk
  ..kkkkkkkkkkkkkhk.khk
`);
const westlakeLake = art(`
  ...............k
  ...............kk
  ..............kwck
  ....kkkkkkk...kwck
  ...krrrrrRRk.kwwcck
  ..krrrrrrrRRkkwwcck
  .krrrrrrrrrRRkwwccck
  .kkkkkkkkkkkkwwwccck..kkkk
  ..kaaaaaaank.kwwcccck.kLLggk
  ..kakkkakbnkkwwwcccckkLgLgGGk
  ..kakblakbnkkwwwccccckLgggGGk
  ..kakblaaankkkkkkkkkkkkgGGGk
  gLkkkkkkkkkkgLgLkLggLggkkmkgg
  kkkkkkkkkkkkkkrrrrrrrrkkkkkkk
  klllclllknnnnkRRRRRRRklllllck
  kllllllkmknmmkkkkkkkklllclllk
  klclllllklkllllclllllllllllbk
  kllllllclllllllllllcllllclbbk
  kkkkkkkkkkkkkkkkkkkkkkkkkkkkk
`);
const banningDam = art(`
  ....kkk..................kkk
  ..kkgLgkk..............kkLgGk
  .kLgLggGGk............kLggGGGk
  kLgggGggGkkkkkkkkkkkkkkgGgGGGk
  kggaaGgGkllllclllllllclkaggnGk
  kgaaannkllclllllclllllllkanmmk
  kaaannkwwwwwwwwwwwwwwwwwwknnmk
  kaannmkkkkkkkkkkkkkkkkkkkkknmk
  kannmmkwwcwwwcwwwcwwwcwwhkanmk
  kaannmmkwwwwwwwwwwwwwwchknnmmk
  knaannmkwcwwwcwwwcwwwchhkannmk
  kgnaannmkwwwwwwwwwwwchhkanmmGk
  kLgnannmkcwwwcwwwcwhchhkannmGk
  kggLnannmkwwwwwwwcwhhhkanmmgGk
  kgLggnannkwcwwwclcwchhknnmgGGk
  kggLggnnmmkwwwwllwhhhkannmGgGk
  kgggGgLnnmkwcwwllchhhkanmgGGGk
  kGgggGggnnmkkkkllkkkkkngGgGGGk
  kGGgGGgGgGgkbllcllbkgGgGGgGGGk
  kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk
`);

// United States, Midwest and East
const bayCityHall = art(`
  ......k
  ......k
  .....krk
  .....krk
  ....krrRk
  ....krrRk
  ...krrrRRk
  ..kkkkkkkkk
  ..kawwwwwnk
  ..kwwkwwwwk
  ..kwwkkkwwk
  ..kwwwwwwwk
  ..kawwwwwnk
  ..kkkkkkkkk
  ...kakakmk.........k
  ...kakakmk........krk
  ...kaaanmk.......krrRk
  ...kkkkkkk......krrrRRk
  ...kaaanmk.....kkkkkkkkk
  ...kakanmk.k...kaakkanmk..k
  ...kaaanmkkrkkkkaakbanmkkkrk
  ...kaaanmkrrrrrkkkkkkkkrrrRRk
  ...kakanmrrrrrrrrrrrrrrrrrrRRk
  kkkkaaanmkkkkkkkkkkkkkkkkkkkkk
  krRkakanmkaaaaaaaaaaaaaaaaanmk
  kkkkaaanmkakkakkakkkkakkakknmk
  kaakaaanmkakbakbakblkakbakbnmk
  kabkakanmkaaaaaaaaaaaaaaaaanmk
  kabkaaanmkwwwwwwkkkkkwwwwwwcmk
  kaakakanmkakkakkakddkkakkakknk
  kabkaaanmkakbakbkdmmdkkbakbnmk
  kabkaaanmkaaaaaakdmmdkaaaaanmk
  kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk
`);
const saginawLight = art(`
  .................k
  .................k
  ................kkk
  ...............kdddk
  ..............kkkkkkk
  ..............kylylyk
  ..............kylylyk
  ............kkkkkkkkkkk
  ............kdkdkdkdkdk
  ............kkkkkkkkkkk
  ..............kwwwwwck
  .....k........kwwkkwck
  ....krk.......kwwkbwck
  ....krk.......kwwwwwck
  ....krkkkkkkk.kwwwwwck
  ...krrrrrrrRRkkwwwwwck
  ..krrrrrrrrrRRkwwkkwck
  .krrrrrrrrrrrRkwwkbwwck
  kkkkkkkkkkkkkkkwwwwwwck
  .kwwwwwwwwwwwkwwwwwwwck
  .kwkkwwkkwkkwkwwwwwwwck
  .kwkbwwkbwkbwkwwwwwwwck
  .kwwwwwwwwwwwkwwwkkkwck
  .kwkkwwkkwkkwkwwwkbkwwck
  .kwkbwwkbwkbwkwwwkbkwwck
  .kwwwwwwwwwwwkwwwwwwwwck
  kkkkkkkkkkkkkkkkkkkkkkkkkk
  khkhkhkhkhkhkhkhkhkhkhkhkk
  kkkkkkkkkkkkkkkkkkkkkkkkkk
  .kskdkskdkskdkskdkskdksk
  .kskkkskkkskkkskkkskkksk
`);
const stateFarmCenter = half(`
  ..........kkkkk
  ......kkkkwwwww
  ...kkkwwhwwwwhw
  ..kwwwwhwwwwwhw
  .kwwwhwwwwwhwww
  kwwwhwwwwwhwwww
  kkkkkkkkkkkkkkk
  kwhkwhkwhkwhkwh
  .kwykwhkwykwhky
  ..kkykwykykwyky
  ....kkykykyykyy
  ......kkkkkkkkk
  .......kyykyyky
  .......kyykyyky
  ...kkkkkkkkkkkk
  ...khhhhhhhhhhh
  ...kkkkkkkkkkkk
`);
const champaignCityBuilding = half(`
  k
  k
  k
  kt
  ktt
  ktttt
  kkkkkk
  kaaaaa
  kakaka
  kkkaaaaa
  kaakakak*2
  kaaaaaaa
  kaakakak*2
  kkaaaaaaaa
  kaaakakak*2
  kaaaaaaaa
  kkkkaaakakak
  kaaaaaakakak
  kaaakkkkaaaaaaa
  kakkakkakkakakk
  kakbakbakkakakk
  kaaaaaaaaaaaaaa
  kakkakkakkakkkk
  kakbakbakbakwww
  kaaaaaaaaaakmdm
  kwwwwwwwwwwkmdm
  kkkkkkkkkkkkkkk
`);
const happyJack = art(`
  .....kkk
  .....kGk
  ....kkgkk
  ..kkffgffkk
  .kffnffffnfk
  kffkkfffkkfnk
  kfkwwkfkwwknk
  kffkkfffkkfnk
  kfffnfkfnffnk
  kfkfffffffknk
  kffkkkkkkkfnk
  kfnkwkwkwknnk
  .kfnkkkkknnk
  ..kknnnnnkk
  ..kkkkkkkkk
  ...kwchhsk
  ...kkkkkkk........kk
  ...kwchhsk.......krrk
  ...kwchhsk.....kkrwwrkk
  ...kkkkkkk...kkrrwkkwrrkk
  ...kwchhsk..krrrrwkkwrrrRk
  ...kwchhsk.krrrrrwwwwrrrrRk
  ...kkkkkkkkkkkkkkkkkkkkkkkkk
  ...kwchhsk.krrrrrrrrrrrrrRk
  ...kwchhsk.krwwrwwwwwwrwwRk
  ...kkkkkkk.krwbrwkrrkwrwbRk
  ...kwchhsk.krwwrwrkkrwrwwRk
  ...kwchhsk.krrrrwrkkrwrrrRk
  ...kkkkkkk.krrrrwkrrkwrrrRk
  .ffkwchhsk.krrrrwwwwwwrrrRk
  fnfnkkkkkkkkkkkkkkkkkkkkkkkk
`);
const willowCreek = art(`
  ...........kkkkkkkkkk
  ......kkkkkhhhhhhhhhskk
  .kkkkkhhhhkkkkkkkkkkkhskkkkk
  khhhhhkkkkkbblbblbblbkkhhhhsk
  kkkkkkblbbkbblbblbblbkblkkkkk
  kaaaakblbbkwwwwwwwwwwkblkaank
  kakkakblbbkbblbblbblbkblkaknk
  kakbakwwwwkbblbblbblbkwwkaknk
  kaaaakblbbkwwwwwwwwwwkblkaank
  kakkakblbbkbblbkkblbbkblkaknk
  kakbakblbbkbblkyykbbbkblkaknk
  kkkkkkkkkkkkkkkkkkkkkkkkkkkkk
  gLgkkkkkkkkkkkkkkkkkkkkkkgLgg
  kkkllcllllwclllllllwclllkkkkk
  kllllllllllwllclllwllllllllbk
  kllclllllllllllllllllcllllbbk
  kkkkkkkkkkkkkkkkkkkkkkkkkkkkk
`);
const ypsiTower = half(`
  k
  kkkk
  kkhhh
  kkhshsh
  khhshsh
  khhhshsh
  khshshsh
  khshshsh
  khshshsh
  kkkkkkkkk
  kwwwwwwww
  .kkkkkkkk
  .kaaknakk
  .kaaaaana
  .knaaanaa
  .kaaanaaa*2
  .kaanaaak
  .knaaaaak
  .kaaaanaa
  .kanaaaaa
  kaaaanaaa
  kaanaaaan
  kaaaaanak
  knaaaaaak
  kaaanaaaa
  kanaaaaan
  kaaaaakkk
  kaanaakmm
  knaaaakmm
  kaaanakmm
  kkkkkkkkkk
  kLgLggLgLg
  kkkkkkkkkk
`);
const firehouse = art(`
  .....k
  ....khk
  ....khk
  ...khhsk
  ..khhhssk
  .kkkkkkkkk
  ..krrrrRk
  ..krkrkRk
  ..krkrkRk
  ..krrrrRk
  .kkkkkkkkk
  ..krrrrRk........kk
  ..krkrrRk.......krrk
  ..krkrrRk......krrrrk
  ..krrrrRkkkkkkkrrkkrrk
  ..krrrrRkhhhhhkrrkbrrRk
  ..krkrrRkhhhhkrrrrrrrrRk
  ..krkrrRkkkkkkkkkkkkkkkkk
  ..krrrrRkrrrrkrrrrrrrrrRk
  ..krrrrRkrkbrkrkkrkkrkkRk
  ..krrrrRkrkbrkrkbrkbrkbRk
  ..krkrrRkrrrrkrrrrrrrrrRk
  ..krkrrRkaaaakaaaaaaaaank
  ..krrrrRkrkbrkkkkkkkkkkkk
  ..krrrrRkrkbrkwrrwkkwrrwk
  ..krrkkRkrrrrkwllwkkwllwk
  ..krrkmRkrrrrkwrrwkkwrrwk
  ..krrkmRkrrrrkwrrwkkwrrwk
  .kkkkkkkkkkkkkkkkkkkkkkkkk
`);
const mcgrawTower = art(`
  ....k*2
  ...krk*2
  ..krrRk*2
  .krrrRRk
  .kkkkkkk
  .kakakmk*3
  .kkkkkkk
  .kawwwnk
  .kwkwwwk
  .kwkkwwk
  .kawwwnk
  .kkkkkkk
  .kaaanmk*2
  .kakanmk*2
  .kaaanmk*2
  .kaaanmk.......k....k
  .kakanmkkkkkkkkrkkkkrkkkk
  .kakanmkrrrrrrkrkrrkrkrrRk
  .kaaanmkrrrrrkrrrkkrrrkrrRk
  .kaaanmkkkkkkkaakkkkkaakkkkk
  .kaaanmkaaaaakakbakakbakannk
  .kakanmkakbkakaaaakaaaakakmk
  .kakanmkakbkakkkkakkkkkakbmk
  .kaaanmkaaaaakakbakakbakannk
  kkakknmkakbkakakbakakbakakmk
  kaakmnmkakbkakaaaakaaaakakmk
  kkkkkkkkkkkkkkkkkkkkkkkkkkkk
`);
const ithacaFalls = art(`
  ....kkkkk...........kkk
  ..kkgLggGkk.......kkgLgkkk
  .kLggLgGgGGkkkkkkkgLgggGgGk
  kLgggGggGGkwwlwwwwkkgGggGGGk
  kgGgGGGgkkwwwwlwwwwwkkkGGgGk
  kGgGkkkkwwlwwwwwlwwwwwlkkkkk
  kkkkmnnkwwwwlwwwwwlwwwwkmnnk
  knmmkkkkllwllwlllwllwllkkmmk
  knnnnmkwwwwwwwlwwwwwlwwwkmnk
  kmmmkkkwlwwwlwwwwlwwwwwwwkkk
  kkkknnkllwllwllwllwllwllwknk
  knnmmkwwwwlwwwwwlwwwwlwwwwkk
  kmnkkkwlwwwwwlwwwwwlwwwwlwkk
  kkkknkllwllwlllwllwlllwlllkk
  kGnmkwwwwlwwwwwlwwwwwwlwwwwk
  kgGkkwwlwwwwlwwwwlwwwwwwlwwk
  kggkllwllwllwllwllwllwllwllk
  kGkwwwcwwwwcwwwcwwwwcwwwcwwk
  kblcwlclwclbclwclbclwclwclbk
  kbblblllbllllbllllbllllbllbk
  kbbbblbbbblbbbbblbbbbblbbbbk
  kkkkkkkkkkkkkkkkkkkkkkkkkkkk
`);
const seawayBridge = [...half(wires(`
  .....kkkk......
  .....kttk......*2
  .....kkkk......
  .....ktkk......
  .....kktk......
  .....ktkk......
  .....kkkk......
  .....kttk......*2
  .....kkkk......
  .....ktkk......
  .....kktk......
  .....kkkk......
  kkkkkkkkkkkkkkk
  ktGtGtGtGtGtGtG
  kkkkkkkkkkkkkkk
  .....kttk......*2
  .....ktkk......
  .....kktk......
  ....kkkkkk.....
  ....khhhsk.....
  kkkkkhhhskkkkkk
`, 's', [4,1,0,11], [9,1,11,8], [11,8,14,11], [2,6,2,13], [11,8,11,13], [13,10,13,13]), 15), ...water];
const harborLight = art(`
  ...............k
  ...............k
  ..............krk
  .............krrRk
  ............krrrRRk
  ............kkkkkkk
  .............kylyk
  .............kylyk
  ............kkkkkkk
  ...........krkrkrkrk
  ...........kkkkkkkkk
  ............kwwwwck*2
  ............kwkkwck
  ............kwkbwck
  ............kwwwwck
  ....k.......kwwwwck
  ...krk......kkkkkkk
  ...krkkkkkkkkhshhsk
  ..kkhhhhhhhhkhhhssk
  .khhhhkkkhhhkhskksk
  khhhhkwwwkhhkhhkbsk
  khhhhkwbwkhhkhhhhsk
  kkkkkkkkkkkkkhshhsk
  .kwwwwwwwwwwkhhhhskkkkkk
  .kwkbwkkkwkbkhshhsk.k.k.k
  .kwkbwkmkwkbkhhkksk.k.k.k
  .kwwwwkmkwwwkhhkmskkkkkkk
  .kkkkkkkkkkkkkkkkkkkkkkkk
`);
const stateHouse = half(`
  ${rotunda}
  ..kwk.kwwwwwwww
  .kwwwkkkkkkkkkk
  .kkkkk.kwwwwwww
  .kwkwkkkkkkkkkk
  kkkkkkkwwwwwwww
  kwwwwwwkkkkkkkk
  kwkbwkbkwkwkwkw*2
  kwwwwwwkwkwkwkw
  kwkkwkkkwwwwwww
  kwkbwkbkwkkwwkk
  kwwwwwwkwkkwwkm
  kwwwwwwkwkkwwkm
  kkkkkkkkkkkkkkk
`);
const industrialTrust = half(`
  k
  k
  kr
  kk
  kaa
  kkk
  kaak
  kaak
  kkkaa
  kaaka*2
  kkkaaaa
  kaakaka*4
  kkkkaakaka
  kaaaaaaaaa
  kaakaakaka*3
  kkkaaaaaaaaaa
  kakaakakakaka*3
  kkkaaaaaaaaaaaa
  kaakaakaakakaka*4
  kwwwwwwwwwwwwww
  kakkakkakkakkkk
  kakbakbakbakyyk
  kakbakbakbakmmk
  kkkkkkkkkkkkkkk
`);

export default {
  'Buenos Aires': ['Obelisco de Buenos Aires', obelisk, 'Casa Rosada', casaRosada, 'metro'],
  'Fortaleza': ['Fortaleza Cathedral', fortalezaCathedral, 'Theatro José de Alencar', joseDeAlencar, 'coast'],
  'Porto Alegre': ['Usina do Gasômetro', gasometro, 'Porto Alegre Metropolitan Cathedral', portoAlegreCathedral, 'coast'],
  'São Paulo': ['São Paulo Museum of Art', masp, 'Octávio Frias de Oliveira Bridge', xBridge, 'metro'],
  'Caracas': ['Parque Central Towers', parqueCentral, 'Hotel Humboldt', hotelHumboldt, 'hills'],
  'Nagoya': ['Nagoya Castle', nagoyaCastle, 'Chubu Electric Power Mirai Tower', miraiTower, 'metro'],
  'Sapporo': ['Sapporo Clock Tower', clockTower, 'Sapporo TV Tower', sapporoTower, 'metro'],
  'Tachikawa': ['Tama Toshi Monorail', monorail, 'Showa Kinen Park ginkgo avenue', ginkgoAvenue, 'metro'],
  'Ōmiya': ['Hikawa Shrine', hikawaGate, 'The Railway Museum', railwayMuseum, 'metro'],
  'Hatoyama': ['JAXA Earth Observation Center', jaxaDish, 'Oshamojiyama Park', cherryLookout, 'village'],
  'Incheon': ['Incheon Bridge', incheonBridge, 'Tri-Bowl', triBowl, 'coast'],
  'Agoura Hills': ['Ladyface Mountain', ladyface, 'Reyes Adobe', reyesAdobe, 'village'],
  'Berkeley': ['Sather Tower', satherTower, 'Sather Gate', satherGate, 'town'],
  'Beverly Hills': ['Beverly Hills City Hall', beverlyCityHall, 'The Beverly Hills Hotel', pinkHotel, 'town'],
  'Chatsworth': ['Stoney Point', stoneyPoint, 'Chatsworth Community Church', chatsworthChurch, 'town'],
  'Costa Mesa': ['Segerstrom Center for the Arts', segerstrom, 'Diego Sepúlveda Adobe', sepulvedaAdobe, 'town'],
  'Eugene': ['Hayward Field', haywardField, 'Shelton McMurphey Johnson House', smjHouse, 'town'],
  'Oakhurst': ['Talking Bear', talkingBear, 'Little Church on the Hill', churchOnHill, 'hills'],
  'Portola Valley': ['Our Lady of the Wayside Church', wayside, 'Portola Valley Schoolhouse', portolaSchool, 'village'],
  'Richmond': ['Ford Assembly Plant', fordPlant, 'East Brother Island Light', eastBrother, 'coast'],
  'Sacramento': ['California State Capitol', caliCapitol, 'Tower Bridge', towerBridge, 'metro'],
  'San Mateo': ['San Mateo–Hayward Bridge', sanMateoBridge, 'Central Park Japanese Garden', japaneseGarden, 'coast'],
  'Van Nuys': ['Van Nuys City Hall', vanNuysCityHall, 'Van Nuys Airport control tower', controlTower, 'town'],
  'Westlake Village': ['Westlake Lake', westlakeLake, 'Banning Dam', banningDam, 'village'],
  'Bay City': ['Bay City City Hall', bayCityHall, 'Saginaw River Rear Range Light', saginawLight, 'coast'],
  'Champaign': ['State Farm Center', stateFarmCenter, 'Champaign City Building', champaignCityBuilding, 'town'],
  'South Barrington': ['Goebbert’s Farm', happyJack, 'Willow Creek Community Church', willowCreek, 'village'],
  'Ypsilanti': ['Ypsilanti Water Tower', ypsiTower, 'Michigan Firehouse Museum', firehouse, 'town'],
  'Ithaca': ['McGraw Tower', mcgrawTower, 'Ithaca Falls', ithacaFalls, 'town'],
  'Ogdensburg': ['Ogdensburg–Prescott Bridge', seawayBridge, 'Ogdensburg Harbor Light', harborLight, 'coast'],
  'Providence': ['Rhode Island State House', stateHouse, 'Industrial National Bank Building', industrialTrust, 'metro'],
};

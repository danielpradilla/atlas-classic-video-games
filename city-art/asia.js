// Rows hold the left half up to the centre column, right-aligned on it.
// `shade` is colour pairs swapped on the right half: 'wc' turns white into light blue.
const half = (text, shade = '') => {
  const swap = {};
  for (let i = 0; i < shade.length; i += 2) swap[shade[i]] = shade[i + 1];
  const rows = text.trim().split(/\s+/);
  const width = Math.max(...rows.map(row => row.length));
  return rows.map(row => {
    const left = row.padStart(width, '.');
    return left + [...left].slice(0, -1).reverse().map(c => swap[c] || c).join('');
  });
};
const fill = (length, pattern) => pattern.repeat(length).slice(-length);
const times = (count, rows) => `${rows}\n`.repeat(count);

// Japan
const tokyoTower = half(`
  k
  r
  kr
  kw
  kr
  kr
  kw
  krr
  krR
  kww
  krR
  kkkkk
  kwyyy
  kkkkk
  krRr
  krrR
  kwwh
  krrRr
  krRrR
  kkkkkkkk
  kwwwwwww
  klslylsl
  kkkkkkkk
  krrRrRr
  kwwhwhw
  krrkRrRr
  krrRrRkrR
  krrrrrrrr
  kwwwkkkkkk
  krrRk.....
  krrrk......
  krrRk.......
  kkkkkk.......
`);

const kaminarimon = half(`
  k.kkkkkkk
  khhhhhhhhh
  khsdsdsdsd
  khsdsdsdsds
  khsdsdsdsds
  .kkkkkkkkkk
  ..krrrrrrrr
  ..kyRyRyRyR
  ..kkkkkkkkk
  ..krRkGkkkk
  ..krRkgkrrr
  ..krRkLkrkk
  ..krRkgkrrk
  ..krRkgkrkk
  ..krRkGkkkk
  ..krRkkkyyy
  ..krRk.kkkk
  ..khsk.....
  ..kkkk.....
`);

const tier = w => `
  k.k${fill(w - 3, 'sd')}
  kh${fill(w - 2, 'sd')}
  ${'k'.repeat(w - 1)}
  k${fill(w - 5, 'wnn')}
  k${fill(w - 5, 'ymm')}`;
const toji = half(`
  y
  ky
  kyy
  ky
  kyy
  kksk
  ${[8, 9, 10, 11, 12].map(tier).join('')}
  kkkkkkkkkkk
  khhshhhshhh
`, 'wahs');

const fushimiInari = half(`
  kk.........
  kkkkkkkkkkk
  kffffffffff
  .krrrrrrrrr
  ..kkkkkkkkk
  ...kfrk.kyy
  ...kfrk.kyk
  .kkkkkkkkyy
  .kfffffffff
  .kkkkkkkkkk
  ...kfrk....
  ...kfrkkkkk
  ...kfrkrrrr
  ...kfrkkkkk
  ...kfrkRk..
  ...kfrkRkkk
  ...kfrkRkRR
  ...kfrkRkRk
  ...kfrkRkRk
  ..kkkkkkkRk
  ..kddkkkkkk
`);

const osakaCastle = half(`
  y.....
  yy....y
  kkkkkkyy
  kLgtgtkyk
  kLgtgtkyww
  kygtgtkywwk
  .kkkkkkkkkkk
  ...kkykykyky
  ...kwwkwwkww
  ..kkkkkkkkkk
  ..kLgtgtgtgt
  .kLgtgtgtgtgt
  kygtgtgtgtgtg
  .kkkkkkkkkkkk
  ..kwwwkwwkwwk
  ..kwwwkwwkwwk
  ..kkkkkkkkkky
  .kLgtgtgtgkyw
  .kLgtgtgtgkywww
  kLgtgtgtgkywwkw
  kygtgtgtkywwwkw
  .kkkkkkkkkkkkkk
  ..kwwkwwkwwkwww
  ..kwwkwwkwwkwww
  ..kwwwwwwwwwwww
  ..kkkkkkkkkkkkk
  ..kchhshhhshhhs
  ..kshhhshhhshhh
  .kchhshhhshhhsh
  .kshshhhshhhshh
  kchhhhshhhshhhs
  kkkkkkkkkkkkkkk
`, 'wcLgch');

const tsutenkaku = half(`
  k
  r
  kw
  kkk
  kyyy
  kkkkk
  kwwwww
  klslsls
  kwwwwww
  .kkkkkk
  ...kwsh
  ...kwhs
  ...kwrr
  ...kwrr
  ...kwhs
  ...kwsh
  ..kkkkkk
  ..kcwwww
  .kklslsls
  .kkkkkkkk
  .kwhskkkk
  .kwshk...
  kwhsk....
  kkkkk....
`, 'wccs');

const towerOfTheSun = half(`
  kkkk
  kkyyyy
  kyyyyyy
  kykkyyy
  kyyyyya
  kyyyyya
  kayyyaa
  .kayyyy
  .kkkaaa
  ...kkkk
  ...kwww
  k.........kwwww
  kk.......kwwwww
  kwkk....kwwwwww
  kwwwkkkkwwwwwww
  .kwwwwwwwrwkkkk
  ..kwwwwwrrkcccc
  ...kkwwwwrkckkc
  .....kkwwrkcccw
  .......kwrkccch
  .......kwrkcckk
  .......kwrrkccc
  .......kwwrwkkk
  .......kwrrwwww
  .......kwrwwwww
  ......kwwrrwwww
  ......kwwwrwwww
  ......kwwrrwwww
  ......kwwrwwwww
  .....kwwwwwwwww
  .....kwwwwwwwww
  .....kchchchchc
  .....kkkkkkkkkk
`, 'wcch');

const suitaStadium = half(`
  kkkkkkk
  kkwwwwwww
  kwwwkkkkkk
  kwwkkbbbbbb
  kwkbblblblb
  kwkbkLLgLLw
  kwkbkLLgLLw
  kwwkbkkkkkk
  kcwwkkkkkkk
  kccwwwwwwww
  khkbbkbbkbb
  kskcckcckcc
  .kkkkkkkkkk
`, 'wcch');

const kobePortTower = half(`
  k
  r
  kw
  kkkkk
  krrrrr
  kkkkkkkk
  kwwwwwwww
  klslslsls
  krrrrrrrr
  klslslsls
  krrrrrrrr
  .kkkkkkkk
  ..krkrkrw
  ..kkrkrkr
  ...krkrkw
  ...krrkrw
  ....krkrw
  ....kkrkr
  ....krkrw
  ....krkrw
  ....kkrkr
  ....krkrw
  ...krrkrw
  ...krkrkw
  ..kkrkrkr
  ..krkrkrw
  .krkrkrkw
  .kkkkkkkkk
  kwwwwwwwww
  klsklsklsk
  klsklsklsk
  kkkkkkkkkk
`, 'wc');

const kobeMaritimeMuseum = `
  ....k..........k.....
  ....kk.........kk....
  ...kwk........kwk....
  ...kwhk.......kwhk...
  ...khwk......kwhwk...
  ..kwwwhk.....khwwhk..
  ..kwhwwk....kwwwhwk..
  ..khwwhwk...kwwhwwhk.
  .kwwwhwwk..kwhwwwhwk.
  .kwwhwwwhkkkhwwwhwwk.
  .kwhwwwhwwwwwwwhwwwhk
  .khwwwhwwwhwwwhwwwhwk
  kkkkkkkkkkkkkkkkkkkkk
  kwwwwwwwwwwwwwwwwwwck
  klblblblblblblblblbsk
  kkkkkkkkkkkkkkkkkkkkk
`.trim().split(/\s+/);

const glassFloor = w => `
  kwc${fill(w - 3, 'sl')}
  kwc${fill(w - 3, 'hc')}`;
const landmarkTower = half(`
  .kkkkkk
  kkwwwww
  kwchhhh
  kwckkkk
  kwcyyyy
  kwckkkk
  ${times(3, glassFloor(7))}
  ${times(4, glassFloor(8))}
  ${times(4, glassFloor(9))}
  kkkkkkkkkk
  kwcwwwwwww
  kwckylkylk
  kwckylkylk
  kkkkkkkkkk
`, 'wcchlb');

const cosmoClock = half(`
  kkkk
  kkppyy
  kll...h
  ky.....h
  kph.....h
  kr..h....h
  kr...h...h
  ky.....h..h
  kl...kkkkkk
  kl...kLkLkL
  kphhhkLkLkk
  kp...kLkLkL
  kl...kkkkkk
  ky....kwk.h
  kr...kwk.h
  kr..kwk..h
  kp.kwk..h
  kykwk..h
  kwkl..h
  kwkppyy
  kwk.kkkk
  kkkkkkkkk
  kwlwlwlwlw
  kkkkkkkkkk
`);

// China
const templeOfHeaven = half(`
  y
  ky
  kyy
  kyy
  kkkk
  klbbb
  klbsbb
  kllbsbbb
  kllbbsbbbb
  kyyyyyyyyyy
  .kkkkkkkkkk
  ...krtytrty
  ..kkkkkkkkk
  .klbbsbbsbb
  kllbbsbbbsbbb
  kyyyyyyyyyyyy
  .kkkkkkkkkkkk
  ...krtytrtytr
  ..kkkkkkkkkkk
  .klbbbsbbbsbb
  kllbbbsbbbbsbbb
  kyyyyyyyyyyyyyy
  .kkkkkkkkkkkkkk
  ...krrnrrnrkkkk
  ...krrnrrnrkyyk
  ...krrnrrnrkyyk
  ..kkkkkkkkkkkkk
  ..kwcwcwcwcwkhh
  .kkkkkkkkkkkkww
  .kwcwcwcwcwckhh
  kkkkkkkkkkkkkww
  kwcwcwcwcwcwkhh
  kkkkkkkkkkkkkkk
`, 'lbbswcchrRya');

const cctv = `
  ...kkkkkkkkkkkkkkk...
  ...kwwwwwwwwwwwwck...
  ...khchhhchhhchhhsk..
  ...kchchchchchchcsk..
  ..kwhhhchhhchhhchsk..
  ..kwchchchchchchcsk..
  ..kwhchhkkkkkkkkksk..
  ..kwchck.....kchcsk..
  ..kwhhhk.....khchsk..
  ..kwchck.....kchcssk.
  .kwhchhk.....khhhssk.
  .kwchck......kchcssk.
  .kwhhhk......khchssk.
  .kwchck......kchcssk.
  .kwhchk......khhhcssk
  .kwchckkkkkkkkchchssk
  kwhhhchhhchhhchhhcssk
  kwchchchchchchchchssk
  kwhchhhchhhchhhchhssk
  kkkkkkkkkkkkkkkkkkkkk
`.trim().split(/\s+/);

// Glass panes between the white cross-braces that wrap the Bank of China Tower.
const brace = `
  kwwbbbbbb
  kllwwbbbb
  kllllwwbb
  kllllllww
  kllllllww
  kllllwwbb
  kllwwbbbb
  kwwbbbbbb`;
const bankOfChina = [
  ...`
  ........k..k.....
  ........k..k.....
  ........k..k.....
  ........k..k.....
  .......kk..k.....
  .......kwk.k.....
  .......kwwkk.....
  .......kwlwkk....
  .......kwllwkk...
  .......kwlllwwkk.
  .......kwlllbbwwk
  .....kkkwllbbwwsk
  ...kkwwkwlbwwsssk
  .kkwwllkwwwssbbsk
  `.trim().split(/\s+/),
  ...half(times(2, brace) + `
  kkkkkkkkk
  khshshshs
  kkkkkkkkk
  `, 'lbbswc'),
];

const clockTower = half(`
  k
  w
  kw
  kwww
  kkkkk
  kwkwk
  kwkwk
  kkkkkk
  kwwwwww
  .kkkkkk
  .kwrkkk
  .kwkwww
  .kwkwwk
  .kwkwkk
  .kwkwww
  .kwrkkk
  .kkkkkk
  .kwrrrr
  .kwrrkk
  .kwrrkl
  .kwrrrr
  kkkkkkk
  kwwwwkk
  kkkkkkk
`, 'rRwc');

// Taiwan
const taipei101 = half(`
  k
  h
  kw
  kkk
  kLt
  kkkk
  kLtt
  kkkkk
  kltLt
  ${times(6, `
  kLLLLLLL
  .kltgtgt
  .kktgtgt`)}
  kkkkkkkk
  .kltgkyy
  kkltgtkk
  kcwwwwwwww
  klskslkskl
  kkkkkkkkkk
`, 'Lglt');

const memorialHall = half(`
  y
  ky
  kff
  kkkk
  klbbb
  kllbsbb
  kllbbsbbb
  .kkkkkkkk
  ..kwrywry
  .kkkkkkkk
  klbbsbbsbb
  kllbbbsbbbs
  .kkkkkkkkkk
  ..kwwwwwwww
  ..kwwwwwkkk
  ..kwwwwkRRy
  ..kwwwwkRRy
  ..kwwwwkRRy
  .kkkkkkkkkk
  .kwcwcwckbb
  kwcwcwcckbb
  kkkkkkkkkkk
`, 'wcchlbbs');

// South Korea
const seoulTower = half(`
  k
  r
  kr
  kw
  kr
  kw
  kr
  krr
  kkkk
  khhh
  kkkkkk
  kwwwwww
  klslslsl
  kwwwwwww
  klslslsl
  kwwwwwww
  .kkkkkkk
  ..kkhhhh
  ...kkkkk
  ....kwch
  ....kwch
  ....kwch
  ....kwch
  ....kwch
  ....kwch
  ....kwch
  ...kkwch
  ..kwkwch
  .kkkkkkkk
  kwwwwwwwww
  klslklslkl
  kwwwwwwwww
  kkkkkkkkkk
`, 'wcchhs');

const sungnyemun = half(`
  k..kkkkkk
  khkhhhhhh
  .khsdsdsds
  .kkkkkkkkk
  ..ktytytyt
  ...krgrrgr
  k..kkkkkkkk
  khkhhhhhhhh
  .khsdsdsdsd
  ..kkkkkkkkk
  ...ktytytyt
  ...krgrrgrr
  .kkkkkkkkkk
  .kcchccckkk
  .khhhhhkkRR
  .kchccckRRy
  .khhhhhkRRR
  .kccchckRRR
  .kkkkkkkkkk
`, 'chhsrR');

// Turkey
const hagiaSophia = half(`
  .k............y
  .k............y
  .k...........kk
  ksk.......kkkkh
  ksk.....kkcchhh
  ksk....kcchhshh
  kwk...kcchhhshh
  kwk...kchhhshhh
  kkkk.kkkkkkkkkk
  kwwk.kakakakaka
  kkkk.kakakakaka
  kwk..kkkkkkkkkk
  kwk.kkkkkkkkkkk
  kwk.kpppkkwwwww
  kwkkkpppkwaaaaa
  kwkcchkwaakakak
  kwkchhkwaalalal
  kwkkkkkwaalalal
  kwkpppkwaaaaaaa
  kwkkkkkkkkkkkkk
  kwkcchhhkcchhhh
  kwkkkkkkkkkkkkk
  kwkppppppaaaaaa
  kwkpklpkpakkakk
  kwkpklpkpaklakk
  kwkppppppaklakk
  kkkkkkkkkkkkkkk
`, 'wcchhspR');

const galataTower = half(`
  y
  k
  kb
  kb
  klb
  klb
  klbb
  kllbb
  kllbbb
  kllbbbb
  kkkkkkk
  .kwkwkw
  .kwkwkw
  kkkkkkk
  kcwwwww
  .kkkkkk
  .kwakak
  .kwakak
  .kwaaaa
  .kwahaa
  .kwakak
  .kwakak
  .kwaaaa
  .kkkkkk
`, 'lbbswaanhm');

export default {
  Kobe: ['Kobe Port Tower', kobePortTower, 'Kobe Maritime Museum', kobeMaritimeMuseum, 'coast'],
  Kyoto: ['Toji Pagoda', toji, 'Fushimi Inari Shrine', fushimiInari, 'town'],
  Osaka: ['Osaka Castle', osakaCastle, 'Tsutenkaku Tower', tsutenkaku, 'metro'],
  Suita: ['Tower of the Sun', towerOfTheSun, 'Suita City Football Stadium', suitaStadium, 'town'],
  Tokyo: ['Tokyo Tower', tokyoTower, 'Kaminarimon Gate', kaminarimon, 'metro'],
  Yokohama: ['Yokohama Landmark Tower', landmarkTower, 'Cosmo Clock 21', cosmoClock, 'coast'],
  Beijing: ['Temple of Heaven', templeOfHeaven, 'CCTV Headquarters', cctv, 'metro'],
  'Hong Kong': ['Bank of China Tower', bankOfChina, 'Tsim Sha Tsui Clock Tower', clockTower, 'coast'],
  Taipei: ['Taipei 101', taipei101, 'Chiang Kai-shek Memorial Hall', memorialHall, 'metro'],
  Seoul: ['N Seoul Tower', seoulTower, 'Sungnyemun Gate', sungnyemun, 'metro'],
  Istanbul: ['Hagia Sophia', hagiaSophia, 'Galata Tower', galataTower, 'coast'],
};

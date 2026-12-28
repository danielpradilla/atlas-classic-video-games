// Drawings are pixel rows; '.' is transparent.
const rows = art => art.trim().split(/\s+/);
const dark = {w:'c', c:'h', h:'s', y:'a', a:'n', n:'m', l:'b', L:'g', g:'G', r:'R', t:'G'};

// Mirror a left half around its last column, then shade the pixels nearest the right edge.
const mirror = (half, depth = 3) => half.map(row => {
  const full = row + [...row.slice(0, -1)].reverse().join('');
  const edge = Math.max(row.length, full.search(/\.*$/) - 1 - depth);
  return full.slice(0, edge) + full.slice(edge).replace(/\w/g, p => dark[p] || p);
});

const laPlataCathedral = mirror(rows(`
  ...k.........
  ...k.........
  ..kwk........
  ..kwk........
  ..kwk.......k
  .kwwak......k
  .kwaak.....kw
  .kwaak.....kw
  kwkakwk....kw
  kakakak...kwa
  kaakaak...kwa
  knkkknk..kwaa
  knkdknk..kwnn
  knkdknk.kwnnn
  kaaaaakkwnnnn
  knnnnnkwnnnkk
  knknknknnnkyy
  knkdknknnkyry
  knkdknknnnkyy
  knkdknknnnnkk
  kaaaaakaaaaaa
  knnnnnknnknnk
  knknknknnknnk
  knkdknknnknnk
  knkdknkaaaaaa
  kaaaaaknnnkkk
  knnnnnknnkaaa
  knnknnknkammm
  knkkknknkammk
  knkmknknkammk
  knkmknknkammk
  kkkkkkkkkkkkk
`));

const laPlataMuseum = mirror(rows(`
  ..........k
  ........kkw
  ......kkwaa
  ....kkwaana
  ....kwwwwww
  kkkkkkkkkkk
  kyyykwdwdwd
  kykykwdwdwd
  kykykwdwdwd
  kyyykwdwdwd
  kyyykwdwdwd
  kaaakkkkkkk
  kkkkwwwwwww
  kaakhhhhhhh
  kkkkkkkkkkk
`), 2);

const stPeters = mirror(rows(`
  ...y.........
  ..yyy........
  ...y.........
  ..khk........
  ..khk........
  .kchsk.......
  .kchsk.......
  .kchsk......y
  kchhssk.....k
  kchhssk....kw
  kkkkkkk...kwy
  kyyyyak..kwyy
  kykykak.kwyyy
  kykdkakkwyykk
  kykdkakwyyklb
  kyyyyakyyklbw
  kwwwwwkyyyklb
  kyyyyakyyyykk
  kykykakwwwwww
  kykdkakyykyyk
  kykdkakyykyyk
  kykdkakyykyyk
  kwwwwwkwwwwww
  kyyyyakyyyykk
  kyykyakyyykmm
  kykkkakyykmmm
  kykmkakyykmmk
  kykmkakyykmmk
  kkkkkkkkkkkkk
`));

const festivalCentre = rows(`
  ..........kk..........
  .........kwwkk........
  ........kwwwcckk......
  ...kk..kwwwwccchkk....
  ..kwwkkwwwwwcccchhkk..
  .kwwwckwwwwwwccchhhhk.
  kwwwccckwwwwwccchhhsk.
  kkwwccckkkwwwccchkkkkk
  .kblbbkblbbkblbbkblbbk
  .kblddkblddkblddkblddk
  kwwwwwwwwwwwwwwwwwwwwk
  kkkkkkkkkkkkkkkkkkkkkk
`);

const storyBridge = mirror(rows(`
  ....h..........
  ....k..........
  ...khk.........
  ...khkk........
  ..kkhkskk......
  ..kshks.skkk...
  .ks.khk.s.skkkk
  .k.skhks.s.s.s.
  kkkkkkkkkkkkkkk
  khhchhchhchhchh
  kkkkkkkkkkkkkkk
  .ks.khk.sk.....
  ..kskhksk......
  ...kkhkk.......
  ...khhhk.......
  ...kaank.......
  ...kaank.......
  ..kkkkkkk......
`), 0);

const brisbaneCityHall = mirror(rows(`
  ..........k
  .........kt
  ........ktt
  ........kkk
  .......kakk
  .......kkww
  .......kkwk
  .......kkww
  .......kakk
  .......kwww
  .......kakd
  .......kakd
  .......kaaa
  ......kwwww
  kkkkkkwwaaa
  kwwwwwwwwww
  kaaaakkkkkk
  kakakawdwdw
  kakakawdwdw
  kaaaaawdwdw
  kwwwwwwwwww
  kkkkkkkkkkk
`), 2);

const flindersStreet = mirror(rows(`
  ..............k
  ..............k
  .............kl
  ...........kklt
  ..........klltt
  ..k......kltttt
  .ktk.....kkkkkk
  kltGk....kykyky
  kkkkk....kykyky
  kyyykkkkwwwwwww
  kykykyyyyyykkkk
  kykykykykykllcl
  kyyykykykkllclc
  kaaakaaaakkkkkk
  kykykykykkwkwkw
  kykykykykkkkkkk
  kyyykyyyykdadad
  krrrrrrrrkddddd
  kwdwdwdwdkdmdmd
  kwdwdwdwdkdmdmd
  kkkkkkkkkkkkkkk
`));

const artsCentreSpire = mirror(rows(`
  ........w
  ........k
  ........w
  ........k
  .......kw
  .......kl
  .......kw
  .......kl
  ......kwk
  ......klw
  ......kwk
  .....kwkw
  .....klwk
  .....kwkw
  ....kwkwk
  ...kwkwkw
  ..kwkwkwk
  kkwkwkwkw
  kwkwkwkwk
  kkkkkkkkk
  klblblblb
  kkkkkkkkk
`), 2);

const christRedeemer = mirror(rows(`
  .............kk
  ............kww
  ............kwc
  ............khw
  .....kkkkkkkkww
  ....kwwwwwwwwww
  ....kcccccwwwww
  .....kkkkchwwcw
  .........kkwwcw
  ..........kwhcw
  ..........kwhcw
  ..........kwhcw
  ..........kwhcw
  .........kwwhcw
  .........kwchcw
  .........kkkkkk
  .........khhhhh
  ........kkkkkkk
  .......kLLgLggL
  ......kLLgghLgg
  .....kLggGhhgLg
  .....kLgGhhsgLg
  ....kLLgghsGggL
  ...kLLgLgGggLgg
  ..kLLggGgLgGgLg
  .kLggLgggGggLgG
  kGgGGggGGgGGggG
  kkkkkkkkkkkkkkk
`), 4);

const sugarloaf = rows(`
  ..............kkk.....
  ............dkhhgk....
  ..........dd.khhsgk...
  .........d..khhhssgk..
  .......dd...khhhsssk..
  .......rr..khhhhssssk.
  ..kkkd.rr..khhhhssssk.
  .kLggkk....khhgLsssGk.
  kLggggGk..khhgLLgsgGGk
  kLgLgggGkkhhgLgggggGGk
  kgggggggGkgLgggggGgGGk
  kGgGGgGGGkGgGGgGGGGGGk
  kkkkkkkkkkkkkkkkkkkkkk
`);

const albertaLegislature = mirror(rows(`
  ..............k
  .............kw
  .............ky
  ............kkk
  ...........kwaa
  ..........kwaan
  .........kwaana
  .........kwaana
  .........kkkkkk
  ..........kdada
  ..........kdada
  ..........kdada
  .........kwwwww
  .........kkkkkk
  kkkkkkkkkkwwwww
  kwwwwwwwwwwaaaa
  kaaaaaaaakkkkkk
  kakakakakwdwdwd
  kakakakakwdwdwd
  kaaaaaaaawdwdwd
  kakakakakwdwdwd
  kakakakakwdwdwd
  knnnnnnnnwwwwww
  kaakaakaaakdakd
  kkkkkkkkkkkkkkk
`));

const muttart = rows(`
  ..........k..........
  .........kwk.........
  .........kwk.........
  ........klwbk........
  .......kwwwhhk.......
  .......kclwbsk.......
  ......kclcwbsbk......
  ...k.klclcwbsbbk.k...
  ..kwkkwwwwwhhhhkkwk..
  ..kwkclclcwbsbbskwk..
  .klwbklclcwbsbbklwbk.
  kwwwhhkclcwbsbkwwwhhk
  kkkkkkkkkkkkkkkkkkkkk
  khhhhhhhhhhhhhhhhhssk
  kkkkkkkkkkkkkkkkkkkkk
`);

const middlesexCourt = mirror(rows(`
  k.k.k........
  kkkkk........
  kwwwk........
  kaaak...k.k.k
  kakak...kkkkk
  kakakk.kkwwww
  kaaakkkkkaaaa
  kaaakwwwkaaaa
  kwwwkaaakaakk
  kaaakaaakakll
  kakakakakakll
  kakakakakakbk
  kaaakakakaklb
  kaaakaaakaklb
  kwwwkwwwkwwww
  kakakakakaakk
  kakakakakakmm
  kaaakakakakmd
  knnnknnnknkmd
  kkkkkkkkkkkkk
`));

const blackfriarsBridge = mirror(rows(`
  ......kkkkk
  ....kksshss
  ..kkss.k..k
  .kss.k.k..k
  kss.k..k..k
  ks..k..k..k
  kkkkkkkkkkk
  khhhhhhhhhh
  kkkkkkkkkkk
  kahk.......
  kahk.......
  kahhk......
  kkkkk......
`), 0);

const horse = ['dddydd', 'dwdydd', 'wwwydd', 'ddwrww', 'ddwydw', 'ddwydw'];
const carousel = [
  ...mirror(rows(`
    .............k
    .............y
    .............k
    ...........kkr
    .........kkrrw
    .......kkrrwwr
    .....kkrrwwrrw
    ...kkrrrwwwrrw
    .kkrrrwwwrrrww
    kkkkkkkkkkkkkk
    kyrywyrywyrywy
    .kykykykykykyk
  `), 5),
  ...horse.map(h => `.kd${h}dd${h.replace(/w/g, 'a')}d${h.replace(/w/g, 'l')}dk.`),
  ...mirror(rows(`
    kwwwwwwwwwwwww
    knanananananan
    kkkkkkkkkkkkkk
  `)),
];

const dalhousieLight = mirror(rows(`
  .....k
  ....kr
  ...krr
  ...kkk
  ...kyy
  ...kyy
  ..kkkk
  ..krrr
  ...kww
  ...kww
  ...kwk
  ...kwk
  ..kwww
  ..kwww
  ..kwww
  ..kwwk
  ..kwwk
  .kwwww
  .kwwww
  .kwwkk
  .kwwkr
  kkkkkk
`), 2);

const cnTower = mirror([...rows(`
  .......r
  .......w
  .......r
  .......w
  .......k
  ......kw
  ......kw
  .....kww
  .....kkk
  ......kw
  ....kkkk
  ..kkwwww
  .kwwwwww
  .klblblb
  .kkkkkkk
  ..krrrrr
  ...kkkkk
`), ...Array(8).fill('.....kwc'), ...Array(4).fill('....kwhc'),
...Array(3).fill('...kwwhc'), '..kwwhhc', '..kkkkkk'], 2);

const rogersCentre = mirror(rows(`
  .......kkkk
  .....kkwwww
  ...kkwwwccc
  ..kwwwcwwww
  .kwwwcwwwww
  kwwwcwwwwww
  kcccccccccc
  kkkkkkkkkkk
  khbhbhbhbhb
  khbhbhbhbhb
  khhhhhhhhhh
  kdhdhdhdhdh
  kkkkkkkkkkk
`));

const canadaPlace = [
  ...['..k..', '..k..', '.kwk.', '.kwk.', '.kwk.', 'kwwck'].map(s => `..${s.repeat(5)}..`),
  ...Array(4).fill(`.k${'wwwch'.repeat(5)}k.`),
  'k'.repeat(29),
  `k${'w'.repeat(27)}k`,
  `k${'lbb'.repeat(9)}k`,
  `k${'w'.repeat(27)}k`,
  `.k${'lbb'.repeat(8)}lk.`,
  `.k${'h'.repeat(25)}k.`,
  `..${'k'.repeat(25)}..`,
  `..${'kh.hk'.repeat(5)}..`,
];

const scienceWorld = mirror([
  '.......kkk',
  ...[5, 6, 7, 8, 8, 9, 9, 9, 8, 8, 7].map((w, y) =>
    `k${'wchc'.repeat(3).slice(y % 4, y % 4 + w - 1)}`.padStart(10, '.')),
  ...rows(`
    kkkkkkkkkk
    kwwwwwwwww
    kblblblblb
    kblblblblb
    kwwwwwwwww
    kkkkkkkkkk
  `),
]);

const skyTower = mirror([...rows(`
  .......r
  .......w
  .......r
  .......w
  ......kc
  ......kc
  ......kc
  ......kc
  .....kkk
  .....kwc
  ....kkkk
  ...kwwww
  ..klbblb
  ..kwwwww
  ..klbblb
  ...kkkkk
  ....khhh
  .....kkk
`), ...Array(10).fill('.....kwc'), ...rows(`
  ....kkwc
  ...kwkwc
  ..kwkkwc
  kkkkkkkk
  khlhlhlh
  kkkkkkkk
`)], 2);

const harbourBridge = mirror(rows(`
  .......kkkk
  .....kkhhhh
  ....khhkskk
  ...khk.s..s
  ..khk.s..s.
  kkkkkkkkkkk
  khhhhhhhhhh
  kkkkkkkkkkk
  ksksksk....
  ..khhkk....
  ..khhk.....
  ..khhk.....
  .kkkkkk....
`), 0);

const ponteCity = mirror([...rows(`
  ...kkkkkk
  .kkdddddd
  krrkkkkkk
  krrrrrrrr
  krrrrrrrr
  krrrrrrrr
  kkkrrrrrr
  kcckkkkkk
`), ...Array(11).fill(['kcdcdcdcd', 'kcccccccc']).flat(), ...rows(`
  khhhhhhhh
  kdkdkdkdk
  kkkkkkkkk
`)], 4);

const mandelaBridge = mirror(rows(`
  .....k.....
  ....kwk....
  ....kwk....
  ...hkwkh...
  ..h.kwk.h..
  ..hhkwkhh..
  .h.hkwkh.h.
  h.h.kwk.h.h
  h.hhkwkhh.h
  kkkkkkkkkkk
  khhhhhhhhhh
  kkkkkkkkkkk
  ....khk....
  ....khk....
  ...kkkkk...
`), 0);

export default {
  'La Plata': ['La Plata Cathedral', laPlataCathedral, 'La Plata Museum', laPlataMuseum, 'town'],
  'Adelaide': ["St Peter's Cathedral", stPeters, 'Adelaide Festival Centre', festivalCentre, 'metro'],
  'Brisbane': ['Story Bridge', storyBridge, 'Brisbane City Hall', brisbaneCityHall, 'metro'],
  'Melbourne': ['Flinders Street Station', flindersStreet, 'Arts Centre Melbourne', artsCentreSpire, 'metro'],
  'Rio de Janeiro': ['Christ the Redeemer', christRedeemer, 'Sugarloaf Mountain', sugarloaf, 'coast'],
  'Edmonton': ['Alberta Legislature', albertaLegislature, 'Muttart Conservatory', muttart, 'metro'],
  'London': ['Middlesex County Court House', middlesexCourt, 'Blackfriars Bridge', blackfriarsBridge, 'town'],
  'St. Catharines': ['Lakeside Park Carousel', carousel, 'Port Dalhousie Lighthouse', dalhousieLight, 'coast'],
  'Toronto': ['CN Tower', cnTower, 'Rogers Centre', rogersCentre, 'metro'],
  'Vancouver': ['Canada Place', canadaPlace, 'Science World', scienceWorld, 'coast'],
  'Auckland': ['Sky Tower', skyTower, 'Auckland Harbour Bridge', harbourBridge, 'coast'],
  'Johannesburg': ['Ponte City', ponteCity, 'Nelson Mandela Bridge', mandelaBridge, 'metro'],
};

// Mirror right-aligned half rows around their last pixel; `shade` darkens the right side.
const sym = (rows, shade = {}) => {
  const width = Math.max(...rows.map(row => row.length));
  return rows.map(row => {
    const left = row.padStart(width, '.');
    return left + [...left.slice(0, -1)].reverse().map(p => shade[p] || p).join('');
  });
};
const times = (count, ...rows) => Array.from({length: count}, () => rows).flat();
// Paint [sprite, x, y] layers from back to front.
const compose = (width, height, ...layers) => {
  const grid = Array.from({length: height}, () => Array(width).fill('.'));
  for (const [sprite, x, y] of layers) sprite.forEach((row, j) => [...row].forEach((p, i) => {
    if (p !== '.') grid[y + j][x + i] = p;
  }));
  return grid.map(row => row.join(''));
};

const iron = {a: 'n', n: 'm'};
const white = {w: 'c', c: 'h'};
const stone = {c: 'h', h: 's'};
const tan = {y: 'a', a: 'n'};
const brick = {n: 'r', r: 'R'};
const copper = {l: 't', t: 'G'};

// Schladming
const achazTower = sym([
  'k', 'k', 'k', 'kt', 'kt', 'kt', 'klt', 'kltt', 'klltt', 'kllltt', 'klltt', 'kltt',
  'kkkkkk',
  'kwyykk',
  'kwykww',
  'kwykwk',
  'kwykww',
  'kwyykk',
  'kwaaaa',
  ...times(3, 'kwyydw'),
  'kwyyyy',
  'kwaaaa',
  ...times(3, 'kwyydw'),
  'kwyyyy',
  'kwaaaa',
  ...times(2, 'kwyydw'),
  'kwyyyy',
  'kwaaaa',
  'kkkkkk',
], {...white, ...tan, ...copper});
const achazNave = [
  '....kkkkkkkkkkkkk',
  '...krrrrrrrrrrrrr',
  '..krrnrrrnrrrnrrr',
  '.krrrrrrrrrrrrrrr',
  'kRRRRRRRRRRRRRRRR',
  'kkkkkkkkkkkkkkkkk',
  '.kwwwwwwwwwwwwwww',
  ...times(5, '.kwwddwwwddwwwddw'),
  '.kwwwwwwwwwwwwwww',
  '.kccccccccccccccc',
  '.kkkkkkkkkkkkkkkk',
];
const achaz = compose(25, 34, [achazNave, 0, 19], [achazTower, 14, 0]);
const salzburgerTor = [
  '................kkkk..',
  '...............ksssdk.',
  '..............kkkkkkkk',
  '..............kwwwwwck',
  'kkkkkkkkkkkkkkkwwddwck',
  'khshhhshhhshhskwwddwck',
  'kshhshhhshhhshkwwwwwck',
  'khhhkkkkhhhhkkkkcccck.',
  'khsk....khsk....kcckk.',
  'khhk....khhk....khhshk',
  'kshk....kshk....kshhhk',
  'khhk....khhk....khkkhk',
  'khsk....khsk....kskdsk',
  'khhk....khhk....khkdhk',
  'kshk....kshk....kskdhk',
  'kssk....kssk....kskdsk',
  'kkkk....kkkk....kkkkkk',
];

// Namur
const namurCitadel = [
  '......k......................',
  '......kyrk...................',
  '......kyrk...................',
  '......k......................',
  '...khkhkhk.........kkkkkkk...',
  '...khhhhsk........kbbbbbbbk..',
  '...khkhksk.......kbbbbbbbbbk.',
  '...khhhhsk.......kkkkkkkkkkk.',
  '...khhhhskkhkhkhkkaaaaaaaank.',
  '...khkhkskkhhhhhkkakaakaaknk.',
  '...khhhhskkhhhhskkaaaaaaaank.',
  '.kkkkkkkkkkkkkkkkkkkkkkkkkkk.',
  '.kccccccccccccccccccccccccck.',
  '.khhshhhshhhshkkkhhshhhshhsk.',
  '.kshhhshhhshhkdddkhhshhhshsk.',
  '.khhshhhshhhskdddkhshhhshhsk.',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kccccccccccccccccccccccccccck',
  'khshhhshhhshhhshhhshhhshhhssk',
  'khhhshhhkshhhkhhhshhhkshhhssk',
  'kshhhshhkhhshkhshhhshkhhshssk',
  'k' + 's'.repeat(27) + 'k',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
];
const saintAubin = sym([
  'k', 'ky', 'kk', 'kcd', 'kkkk',
  'klltt', 'kllttt', 'klltttt', 'kkkkkkk',
  'kcdcdcd', 'kcdcdcd',
  'kkkkkkkkk',
  'kcccccccc',
  'kkkkkkkkkk',
  'kchchchchh',
  'kchdhchkkk',
  ...times(2, 'kchdhchkdd'),
  ...times(2, 'kchhhchkdd'),
  'kkkkkkkkkk',
], {...stone, ...copper});

// Brno
const petrov = sym([
  ...times(3, '......k......'),
  ...times(3, '.....ksk.....'),
  ...times(3, '....khssk....'),
  ...times(2, '...khhsssk...'),
  '...kkkkkkk..k',
  '...khhhhhk.ky',
  '...khkhkhk.kh',
  '...khkhkhkkhh',
  '...khkhkhkhhk',
  '...khhhhhkhky',
  '...kkkkkkkhhk',
  '..kkhhhhhkhhh',
  '.kskhkhkhkkkk',
  'ksskhkhkhkhkh',
  'ksskhhhhhkhkh',
  'kkkkkkkkkkhkh',
  'khhkhhhhhkhhh',
  'khkkhkhkhkkkk',
  'khkkhkhkhkakd',
  'khkkhkhkhkkdd',
  'khhkhhhhhkkdd',
  'ksskssssskkdd',
  'kkkkkkkkkkkkk',
], {h: 's', s: 'd'});
const spilberk = [
  '.........kkkkk........',
  '........krrrrRk...k...',
  '.......krrrrrrRk.krk..',
  '.kkkkkkrrrrrrrrRkkrRk.',
  'krrrrrkkkkkkkkkkkkkkkk',
  'kkkkkkwwwwwwwwwckwwwck',
  'kwwwwwwbwwbwwbwckwbwck',
  'kwbwwbwwwwwwwwwckwwwck',
  'kwwwwwwbwwbwwbwckwbwck',
  'kccccccccccccccckcccck',
  'kmnmnmnmnmnmnmnmnmnmmk',
  'knmnmnmnmkddkmnmnmnmmk',
  'kkkkkkkkkkkkkkkkkkkkkk',
];

// Espoo
const espooCathedral = sym([
  'k', 'kk', 'k', 'kd', 'kdk', 'kdkn', 'kdknw', 'kdknnw',
  'kdknwnw', 'kdknnnnn', 'kdknwnwnw', 'kdknnnnnnn',
  'kdkhshhhshh',
  'kdkhhhshhhhk',
  'kkkhshhhshhkd',
  'kkhhshhhshkd',
  'khhhshhhhkd',
  'kshhhhshhkd',
  'khhshhhhhkk',
  'khhhhshhhhh',
  'kshhhhhshkk',
  'khhshhhhkdm',
  'khhhhshhkmm',
  'kshshhhhkmm',
  'kssssssskmm',
  'kkkkkkkkkkk',
]);
const tapiolaTower = sym([
  'kkkkkkk', 'kwwwwww', 'kkkkkkk',
  ...times(2, 'k..k.k'),
  'kkkkkkk',
  ...times(8, 'kwwwwww', 'kwbbbbw'),
  'kcccccc',
  'kkkkkkk',
], white);

// Lyon
const fourviere = sym([
  '...k..........',
  '..kkk.........',
  '...k..........',
  '..kck.........',
  '.kkkkk........',
  'kwkwkwk.......',
  'kwwwwwk.......',
  'kwkwkwk......k',
  'kwkwkwk.....kw',
  'kwwwwwk....kww',
  'kkkkkkk...kwwy',
  '.kwwwk...kwwyk',
  '.kwkwk..kwwwwy',
  '.kwkwk.kkkkkkk',
  '.kwwwkkwkwkwkw',
  '.kwkwkkwkwkwkw',
  '.kwkwkkkkkkkkk',
  '.kwkwkkwwwwwww',
  '.kwwwkkwwwwwww',
  'kkkkkkkwkkwwkk',
  'kwwwwwkwddwwdd',
  ...times(3, 'kwkwkwkwddwwdd'),
  'kwwwwwkwddwwdm',
  'kccccccccccccc',
  'kkkkkkkkkkkkkk',
], white);
const crayon = sym([
  'k', 'ks', 'khs', 'khhs', 'khhhs', 'khhhhs', 'kkkkkkk',
  ...times(8, 'kannnnn', 'kadadad'),
  'kkkkkkk',
], {...iron, h: 's', s: 'd'});

// Montpellier
const saintPierre = sym([
  '.k...k........',
  '.k...k........',
  'kkkkkkk.......',
  'kyaaaak.......',
  'kyakaak.......',
  'kyakaak.k.....',
  'kyaaaakkak....',
  'kkkkkkkkak....',
  'kyaaaakynk....',
  'kyakaakynk....',
  'kyakaakyank...',
  'kyakaakkkkk...',
  'kyaaaakyankkkk',
  'kyaaaakyankaaa',
  'kkkkkkkyankaaa',
  'kyaaaakyankkkk',
  'kyakaakyankkdd',
  'kyakaakyankddd',
  'kyaaaakyankddd',
  'kyaaaakyankdkk',
  ...times(6, 'kyaaaakyankdkm'),
  'knnnnnknnnkdkm',
  'kkkkkkkkkkkkkk',
], tan);
const peyrou = sym([
  'kkkkkkkkkk',
  'kyyyyyyyyy',
  'kyanananan',
  'kkkkkkkkkkk',
  'kaaaaaaaaaa',
  'kkkkkkkkkk',
  'kyaaaaakkk',
  'kyannaak..',
  'kyannak...',
  'kyaaaak...',
  'kyannak...',
  'kyannak...',
  'kyaaaak...',
  'kynnnnk...',
  'kkkkkkk...',
], tan);

// Paris
const eiffel = sym([
  'k', 'k', 'ky', 'knn', 'kkk',
  'kn', 'kn',
  'kan', 'kam', 'kan', 'kam',
  'kanm', 'kamn', 'kanm',
  'kkkkk', 'kaaaa', 'kkkkk',
  'kannk',
  'kanmk.',
  'kamnk.',
  'kanmk..',
  'kkkkkkkkk',
  'kaaaaaaaa',
  'knknknknk',
  'kkkkkkkkk',
  'kanmnnkkkk',
  'kanmnkk...',
  'kanmnkk....',
  'kanmnk.....',
  'kanmnk......',
  'kanmnk......',
  'kkkkkkk......',
  'khhhhhk......',
  'kkkkkkk......',
], {...iron, h: 's'});
const arcDeTriomphe = sym([
  'kkkkkkkkkk',
  'kwwwwwwwww',
  'kwawawawaw',
  'kkkkkkkkkkk',
  'kwwwwwwwwww',
  'kaaaaaaaaaa',
  'kwwwwwwkkk',
  'kwaaawkddd',
  'kwanawkd..',
  'kwaaawkd..',
  'kwwwwwkd..',
  'kaaaaakd..',
  'kwanawkd..',
  'kwnaawkd..',
  'kwanawkd..',
  'kwnanwkd..',
  'kwwwwwkd..',
  'kaaaaakd..',
  'kkkkkkkkk..',
], {w: 'c', a: 'h', n: 's'});
const grandeArche = sym([
  'kkkkkkkkkkkkkk',
  'kwwwwwwwwwwwww',
  'kwcccccccccccc',
  'kwccshhhhhhhhh',
  'kwccssdddddddd',
  'kwccssdddddddd',
  'kwccsskkkkkkkk',
  ...times(6, 'kwchssk......s', 'kwccssk......d'),
  'kwchssk......k',
  'kwccssk....kkw',
  'kwchssk..kkwwc',
  'kwccssk.kwwccc',
  'kwchssk..kkkkk',
  'kkkkkkkkkkkkkk',
  'kwwwwwwwwwwwww',
  'kccccccccccccc',
  'kkkkkkkkkkkkkk',
], white);
const smallEiffel = sym([
  'k', 'k', 'ky', 'kkk',
  'kn', 'kn', 'kan', 'kam', 'kan', 'kam',
  'kkkk', 'kaaa', 'kkkk',
  'kank.', 'kamk.', 'kanmk.',
  'kkkkkkk', 'kaaaaaa', 'kkkkkkk',
  'kanmkkk',
  'kanmk...',
  'kanmk...',
  'kkkkk...',
], iron);

// Villeurbanne
const gratteCiel = sym([
  '.....kkk.......',
  '.....kwk.......',
  '...kkkwkkk.....',
  '...kwwwwck.....',
  '...kwswsck.....',
  '..kkwwwwckk....',
  '..kwswswsck....',
  '..kwwwwwwck....',
  '..kwswswsck....',
  '.kkwwwwwwckk...',
  '.kwswswswsck...',
  '.kwwwwwwwwck...',
  '.kwswswswsck...',
  'kkwwwwwwwwckk..',
  ...times(6, 'kwwswswswswck..', 'kwwwwwwwwwwck..'),
  'kkkkkkkkkkkkk..',
  ...times(2, 'kbbkbbkbbkbbk..'),
  'kkkkkkkkkkkkk..',
]);
const villeurbanneHall = sym([
  'kk', 'kw', 'kkk',
  ...times(8, 'kwd'),
  'kww',
  'kkkkkkkkkkk',
  'kwwwwwwwwww',
  'kkkkkkkkkkk',
  ...times(6, 'kwdwdwdwdwd'),
  'kwwwwwwwwww',
  'kkkkkkkkkkk',
], white);

// Düsseldorf
const rheinturm = sym([
  'r', 'w', 'r', 'k', 'kk', 'kh',
  'kkkk',
  'kwwww',
  'kkkkkkk',
  'kllllll',
  'kkkkkkkkk',
  'kwwwwwwww',
  'kbbbbbbbb',
  'kkkkkkkk',
  'khhhhh',
  'kkkkk',
  'khhh',
  ...times(7, 'kwh', 'kwy'),
  'kwwh',
  'kwwwh',
  'kkkkk',
], {w: 'c', h: 's', l: 'b', b: 's'});
const zollhof = [
  '..kkkkk...............',
  '..kwwwck........kkkkk.',
  '..kwbwbk..kkkk..krrrRk',
  '.kwwwwck.kclhsk.krbrbk',
  '.kwbwbck.kcbhbskkrrrRk',
  '.kwwwwwckkclhhskkrbrbk',
  '..kwbwbckcbhbhskkrrrRk',
  '..kwwwwckclhhhskrbrbRk',
  '.kwbwbwckcbhbhskrrrrRk',
  '.kwwwwwckkclhhskrbrbRk',
  'kwbwbwbckkcbhbskrrrrRk',
  'kwwwwwwckclhhhskrbrbRk',
  'kwbwbwbckcbhbhskrrrrRk',
  'kcccccchkhhhhsskRRRRRk',
  'kkkkkkkkkkkkkkkkkkkkkk',
];

// Mülheim an der Ruhr
const aquariusTower = sym([
  'k', 'k', 'ks', 'ksd', 'kssd', 'khssd',
  'kkkkkkk',
  'kllllll',
  'kkkkkkkk',
  'khssssss',
  'khsssssss',
  'kkkkkkkkk',
  ...times(2, 'klllbllbl'),
  'kkkkkkkkk',
  'kannnnnn',
  'kammmmm',
  'kkkkkk',
  ...times(2, 'kannnn', 'kannnk', 'kannnk', 'kannnn', 'kmmmmm'),
  'kkkkkkk',
  'kannkkk',
  ...times(2, 'kannkdd'),
  'kkkkkkk',
], {...iron, h: 's', s: 'd', l: 'b', b: 's'});
const aquariusLift = [
  'kkkkkkkkk',
  ...times(5, 'ktllkttkt', 'ktllkkkkk', 'kkkkk....'),
  'ktllk....',
  'kkkkk....',
];
const aquarius = compose(22, 33, [aquariusLift, 0, 15], [aquariusTower, 5, 0]);
const broich = [
  '..........k.........',
  '.........kkk........',
  '....k...kaank.......',
  '...kskkkkaank.......',
  '..ksssddkadnk.......',
  '.kssssddkaank...k.k.',
  'kkkkkkkkkaankkkkkkkk',
  'kaaaaaaakadnkaaaaank',
  'kakaakaakaankanaaank',
  'kaaaaaaakaankaakkank',
  'kanaanaakadnkakddknk',
  'knnnnnnnknnnknkddknk',
  'kkkkkkkkkkkkkkkkkkkk',
];

// Oslo
const osloTower = height => [
  'kkkkkkkkk',
  'kannnnnmk',
  ...times((height - 2) / 2, 'kandndnmk', 'kannnnnmk'),
];
const osloCityHall = compose(29, 30,
  [osloTower(20), 2, 0],
  [osloTower(16), 18, 4],
  [['.kkk.', 'kwkwk', 'kwkkk', 'kwwwk', '.kkk.'], 20, 6],
  [[
    'k'.repeat(29),
    'k' + 'a'.repeat(27) + 'k',
    'k' + 'n'.repeat(27) + 'k',
    ...times(2, 'k' + 'nyn'.repeat(9) + 'k', 'k' + 'n'.repeat(27) + 'k'),
    'k' + 'm'.repeat(27) + 'k',
    'k' + 'c'.repeat(27) + 'k',
    ...times(2, 'k' + 'cdc'.repeat(9) + 'k'),
    'k'.repeat(29),
  ], 0, 18]);
const osloOpera = [
  '..........kkkkkkk.....',
  '..........kwwwwck.....',
  '.....kkkkkkwwwwckkk...',
  '....kwlclllclllclllck.',
  '...kwwblllblllblllblk.',
  '..kwwwlbbblbbblbbblbkk',
  '.kwwwwwwkkkkkkkkkkkkck',
  'kwwwwwwwwwwwwwwwwwwwck',
  'kcccccccccccccccccccck',
  'kkkkkkkkkkkkkkkkkkkkkk',
];

// Warsaw
const palaceOfCulture = sym([
  'k', 'k', 'k', 'ky', 'ky', 'kkk', 'kya', 'kyd',
  'k.kya',
  'kkkkkk',
  'kyakww',
  'kyakwk',
  'kyakww',
  'kyaakk',
  'kkkkkkk',
  ...times(2, 'kydadad', 'kydadad', 'kyaaaaa'),
  '...k...kydadad',
  '..kkk..kydadad',
  '..kyk..kyaaaaa',
  'kkkkkkkkydadad',
  'kyaaaakkydadad',
  'kydadakkyaaaaa',
  'kydadakkydadad',
  'kyaaaakkydadad',
  'kydadakkkkkkkk',
  'kydadakyakakak',
  'kyaaaakyakakak',
  'knnnnnknnnnnnn',
  'kkkkkkkkkkkkkk',
], {...tan, w: 'c'});
const royalCastle = sym([
  'k', 'k', 'ky', 'kk', 'klt', 'kkk', 'kltt', 'kkkk',
  'knrr', 'knrw', 'knwk', 'knrw',
  '..kkkkkknrr',
  '.kRRRRRknrr',
  'kkkkkkkkkkk',
  'krrrrrrknrk',
  'krwrwrrknrk',
  'krwrwrrknrr',
  'krrrrrrkkkk',
  ...times(2, 'krwrwrrknkd'),
  'kRRRRRRkRkd',
  'kkkkkkkkkkk',
], {...copper, n: 'R', w: 'c'});

// Kaliningrad
const konigsbergTower = sym([
  'k', 'k', 'kt', 'kt', 'kt', 'klt', 'klt', 'klt', 'kltt', 'kltt', 'klltt',
  'kkkkk', 'knnnn', 'knnww', 'knnwk', 'knnww', 'knnnn', 'kkkkk',
  'knknk', 'knknk', 'knnnn',
], {...copper, n: 'm'});
const konigsbergFacade = [
  '....k..................',
  '...kak....k............',
  '..kannk..kak...........',
  '.kannnnkkannk..........',
  'k'.repeat(23),
  'ka' + 'n'.repeat(19) + 'mk',
  ...times(2, 'kan' + 'dan'.repeat(6) + 'mk'),
  'ka' + 'n'.repeat(19) + 'mk',
  'k' + 'm'.repeat(21) + 'k',
  ...times(2, 'kan' + 'dan'.repeat(6) + 'mk'),
  'ka' + 'n'.repeat(19) + 'mk',
  'kannnnnnkkkkkkknnnnnnmk',
  ...times(2, 'kandnndnkadddakndnndnmk'),
  'kmmmmmmmkadddakmmmmmmmk',
  'k'.repeat(23),
];
const konigsberg = compose(23, 34, [konigsbergTower, 12, 0], [konigsbergFacade, 0, 16]);
const kingsGate = sym([
  '...k.k.k...',
  '...kkkkk...',
  '...knnrk...',
  '....kkk.k.k',
  '....krkkkkk',
  '....krRnnnn',
  ...times(2, '....krRnwnw'),
  '....krRnnnn',
  'k.k.krRrrrr',
  'kkk.krRnnnn',
  'knkkkrRnnkk',
  'knnnkrRnkkd',
  'knkkkrRnkdd',
  ...times(4, 'knddkrRnkdd'),
  'krddkRRrkdd',
  'kkkkkkkkkkk',
], {r: 'R'});

// Moscow
const onion = (light, dark, drum) => [
  '...k...', '..kkk..', '...k...', '..klk..', '.kldlk.', 'kldldlk', 'kdldldk', '.kldlk.', '.kkkkk.',
].map((row, i) => i < 3 ? row : row.replace(/[ld]/g, p => p === 'l' ? light : dark))
  .concat(times(drum, '.krwRk.', '.krrRk.'));
const basilTent = sym([
  'k', 'kk', 'k', 'ky', 'kyf', 'kyf', 'ky', 'kk',
  'kr', 'kw', 'kr', 'krw', 'krr', 'krw', 'krrr', 'krrw', 'krrr', 'kkkkk',
  'krwrw', 'kkkkkk', ...times(4, 'krrkrr', 'krrrrr'),
], {r: 'R', y: 'f'});
const basilBase = [
  'k'.repeat(29),
  'k' + 'rwr'.repeat(9) + 'k',
  'k' + 'r'.repeat(27) + 'k',
  'k' + 'wkw'.repeat(9) + 'k',
  'k' + 'rkr'.repeat(9) + 'k',
  'k' + 'R'.repeat(27) + 'k',
  'k'.repeat(29),
];
const saintBasil = compose(29, 34,
  [basilTent, 9, 0],
  [onion('L', 'g', 5), 3, 9],
  [onion('r', 'w', 5), 19, 9],
  [onion('y', 'g', 2), 0, 15],
  [onion('w', 'b', 2), 22, 15],
  [onion('f', 't', 1), 11, 17],
  [basilBase, 0, 27]);
const spasskaya = sym([
  'r', 'rr', 'k', 'kg', 'kg', 'kLg', 'kLg', 'kkkk', 'krwr',
  'kkkkk', 'krkyy', 'krkyk', 'krkyy', 'kkkkk',
  'kwkwkwk',
  'krrrrrr',
  'krwrwrw',
  'krrrrrr',
  'krrrkkk',
  ...times(3, 'krrkddd'),
  'kRRkddd',
  'kkkkkkk',
], {L: 'g', g: 'G', y: 'f'});

// Madrid
const cibeles = sym([
  'k', 'k', 'kk', 'kw', 'kwd',
  'k.kwd',
  'kkkwd',
  'kwwww',
  'kwdwd', 'kwdwd',
  'kkkkkk',
  '..k......kwwkkk',
  '.kwk.....kwwkyy',
  '.kwk.....kwwkkk',
  'kkkkkk.k.kwwwww',
  'kwwwwk.k.kwdwdw',
  'kwdwdkkkkkwdwdw',
  'kwdwdkwwwkwwwww',
  'kwwwwkwdwkkkkkk',
  'kkkkkkwdwkwdwdw',
  'kwdwdkwwwkwdwdw',
  'kwdwdkkkkkwwwww',
  'kwwwwkwdwkkkkkk',
  'kkkkkkwdwkwwwkk',
  ...times(2, 'kwdwdkwdwkwdwdd'),
  'kcccckccckccccc',
  'kkkkkkkkkkkkkkk',
], {w: 'c', c: 'h', y: 'f'});
const alcala = sym([
  'kk',
  'kkww',
  'kwwhh',
  'k..k.kwwwww',
  'kkkkkkkkkkk',
  'kwwwwwwwwww',
  'kcccccccccc',
  'kkkkkkkkkkk',
  'kwwwwwwwwdd',
  ...times(5, 'kwdwddwwddd'),
  'kcdcddccddd',
  'kkkkkkkkkkk',
], white);

// Växjö
const vaxjoCathedral = sym([
  ...times(3, '.......k...'),
  ...times(6, '......knk..'),
  ...times(5, '.....kaamk.'),
  '....kkkkkkk',
  '....knrrrrr',
  ...times(2, '....knryryr'),
  '....knrrrkk',
  '....knrrkww',
  '....knrrkwk',
  '....knrrkww',
  '...kknrrrkk',
  '..kRknrrrrr',
  '.kRRknrrrrr',
  'kRRRknrrrrr',
  'kkkkknrrrkk',
  'krrrknrrkdd',
  ...times(2, 'krkrknrrkdd'),
  'krrrknrrkdd',
  'kRRRkRRRkdd',
  'kkkkkkkkkkk',
], {r: 'R', a: 'n'});
const teleborg = sym([
  '..k........',
  '..k........',
  '.ktk.......',
  '.ktk.......',
  '.ktk......k',
  'klttk....kh',
  'klttk...khh',
  'kkkkk..khhh',
  'khhsk.khhkh',
  'khhskkhhhdh',
  'khdskhhhhdh',
  'khdskkkkkkk',
  'khhskhdhhdh',
  'khhskhdhhdh',
  'khdskhhhhhh',
  'khdskhhhhkk',
  ...times(2, 'khhskhdhkmm'),
  'kssskssskmm',
  'kkkkkkkkkkk',
], {l: 't', t: 'G'});

export default {
  'Schladming': ['St Achaz Parish Church', achaz, 'Salzburger Tor', salzburgerTor, 'hills'],
  'Namur': ['Citadel of Namur', namurCitadel, 'St Aubin’s Cathedral', saintAubin, 'hills'],
  'Brno': ['Cathedral of St Peter and Paul', petrov, 'Špilberk Castle', spilberk, 'town'],
  'Espoo': ['Espoo Cathedral', espooCathedral, 'Tapiola Central Tower', tapiolaTower, 'town'],
  'Lyon': ['Basilica of Notre-Dame de Fourvière', fourviere, 'Tour Part-Dieu', crayon, 'metro'],
  'Montpellier': ['Montpellier Cathedral', saintPierre, 'Porte du Peyrou', peyrou, 'town'],
  'Paris': ['Eiffel Tower', eiffel, 'Arc de Triomphe', arcDeTriomphe, 'metro'],
  'Paris area': ['Grande Arche de la Défense', grandeArche, 'Eiffel Tower', smallEiffel, 'metro'],
  'Villeurbanne': ['Gratte-Ciel towers', gratteCiel, 'Villeurbanne City Hall', villeurbanneHall, 'metro'],
  'Düsseldorf': ['Rheinturm', rheinturm, 'Neuer Zollhof', zollhof, 'metro'],
  'Mülheim an der Ruhr': ['Aquarius Water Tower', aquarius, 'Broich Castle', broich, 'town'],
  'Oslo': ['Oslo City Hall', osloCityHall, 'Oslo Opera House', osloOpera, 'coast'],
  'Warsaw': ['Palace of Culture and Science', palaceOfCulture, 'Royal Castle', royalCastle, 'metro'],
  'Kaliningrad': ['Königsberg Cathedral', konigsberg, 'King’s Gate', kingsGate, 'town'],
  'Moscow': ['St Basil’s Cathedral', saintBasil, 'Spasskaya Tower', spasskaya, 'metro'],
  'Madrid': ['Cibeles Palace', cibeles, 'Puerta de Alcalá', alcala, 'metro'],
  'Växjö': ['Växjö Cathedral', vaxjoCathedral, 'Teleborg Castle', teleborg, 'town'],
};

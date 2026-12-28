// Rows are written as the left half up to and including the centre column.
// `dark` recolours the mirrored half, starting `from` pixels right of centre.
const sym = (art, dark={}, from=1) => {
  const rows = Array.isArray(art) ? art : art.trim().split(/\s+/);
  const width = Math.max(...rows.map(row => row.length));
  return rows.map(row => {
    const half = row.padStart(width,'.');
    return half+[...half.slice(0,-1)].reverse().map((p,i) => i+1 < from ? p : dark[p] || p).join('');
  });
};
const flat = art => art.trim().split(/\s+/);
const times = (n, ...rows) => Array.from({length:n*rows.length},(_,i) => rows[i%rows.length]);
// Left half of a dome or ball, one row per half-width; open at the bottom.
const dome = (widths, fill, rim='') => widths.map((w,i) => {
  const edge = 'k'.repeat(Math.max(1,w-(widths[i-1] || 0),w-(widths[i+1] ?? w)));
  return (edge+rim+fill.slice(fill.length-Math.max(0,w-edge.length-rim.length))).slice(0,w);
});
// Stand two sprites on the same ground line, sharing one outline column.
const beside = (a, b) => {
  const height = Math.max(a.length,b.length);
  const tall = art => [...Array(height-art.length).fill('.'.repeat(art[0].length)),...art];
  const left = tall(a), right = tall(b);
  return left.map((row,i) => {
    const p = row.at(-1), q = right[i][0];
    return row.slice(0,-1)+(p === '.' ? q : p === 'k' || q === '.' ? p : q)+right[i].slice(1);
  });
};
const shadow = {w:'c',a:'n',l:'t',t:'G',c:'h',h:'s',r:'R',f:'n',y:'a',n:'m',b:'s'};

const chukchansi = sym([
  '.........kkkkk','........kmmmmm','kkkkkkkkkkkkkk','kaaaaaaaaaaaaa','kkkkkkkkkkkkkk','.kaaaaaknyyyyy',
  ...times(7,'.kasasaknasasa','.kaaaaaknaaaaa'),
  '.kkkkkkkkkkkkk','.kwhwhkmnnnnnn','.khhhhkkkkkkkk','.kwhwhkhkyyyyy','.khhhhkhkynnnn','.kkkkkkkkkkkkk'
],{a:'n',n:'m',y:'a',w:'h'},8);
const coarsegoldVillage = sym(`
  ..kkkkkkk ..kyyyyyy ..kykyykk ..kyykkkk ..kykykkk ..kyykyyk ..kyyyyyy kkkkkkkkk knmnnmnnm kkkkkkkkk
  .kannannn .kakkkkaa .kaklyknk .kaklyknm .kakkkknm .kannannm kkkkkkkkk`,{y:'a',a:'n'},6);

const greatParkBalloon = sym([
  ...dome([4,6,8,9,10,10,11,11,11,11,11,10,10,9,8,7,5],'yfnfffnfff'),
  'kkkk','h..h','h.h','kkkkk','kyyyy','knmnm','kkkkk','h','h','h','kkkkkk','khhhhhh','kkkkkkkk'
],{y:'f',f:'n',n:'m'},5);
const giantWheel = sym(`
  .......krr ....kkkkrr ..yyk....h ..yyh....h .k..h....h bb...h...h bb....h..h k......h.h k.......hk
  phhhhhhhky k.......kk k......hkh bb....h.kh bb...h.k.h .k..h..k.h ..yyh..k.h ..yyk.k..h ....kkkkrr
  .....k.krr .....k...k ....kkkkkk`);

const laCityHall = sym([
  'y','k','kw','kww','kwcw','kccc','kwwww','kcccc','kkkkkk','kwkwkw','kwkwkw','kwkwkw','kwwwww','kkkkkkk',
  ...times(3,'.kwswsw','.kwswsw','.kwwwww'),
  'kkkkkkwswsw','kwwwwkwswsw','kwswskwswsw','kkkwwwwkwwwwww','kwkwswskwswsws','kwkwwwwkwwwwww','kwkwswskwkkkkk',
  'kwkwwwwkwkykyk','kwkwswskwkykyk','kkkkkkkkkkkkkk'
],{w:'c',s:'s',y:'a'},3);
const griffith = sym([
  'kkk','kkltt','kltttt','..kk.kltttt','.kltkkkkkkk','.klttkwkwkw','kkkkkkwkwkw','kwwwwwwwwww','kwkwkwwkkkk','kwkwkwwkyky','kwwwwwwkyky','kkkkkkkkkkk'
],{w:'c',l:'t',t:'G',y:'a'},2);

const losGatosCats = sym(`
  .kk....kk......
  .kwk..kwk......
  .kwwkkwwk......
  .kwwwwwwk......
  kwwkwwkwck.....
  kwwkwwkwck.....
  kwwwppwwck.....
  .kwwkkwck......
  ..kwwwwck......
  ..kwwwwwck.....
  .kwwwwwwck.....
  .kwwwwwwcck....
  .kwwwwwwwck....
  .kwwkwckwck.kkk
  .kwwkwckwckknkn
  .kwwkwckwckknnn
  kkkkkkkkkkkknkn
  khhhhhhhhhskknk
  khshhshhshsknkn
  khhhhhhhhhskmmm
  kkkkkkkkkkkkkkk`);
const forbesMill = sym(`
  kkk kknnn kknnnhh kknnnhhhh kknnnhhahhh knnhhhhkkkk kkkhahhklyk .khhhhhklyk .khhahhkkkk .khhhhhhhah
  .kahkkkhhhh .khhklkhkkk .khhklkhknm .kahkkkhknm .khhhhahknm .khhahhhknm kkkkkkkkkkk`,{h:'s',n:'m'},7);

const milpitasCityHall = flat(`
  ..........kkkkkk..............
  .........kahhhhsk.............
  .........kahhhhsk..kkkk.......
  .....kkkkkahhhhskkkllllkkk....
  .....kwwwwwwwwwwwwwwwwwwck....
  .kkkkkkkkkkkkkkkkkkkkkkkkkkkk.
  kltlltlltlltlltlltllkwwwwwwwak
  kttttttttttttttttttskwwklkwwak
  kkkkkkkkkkkkkkkkkkkkkwwklkwwak
  kwwwwwwwwwwwwwwwwwwakwwklkwwak
  kwwwkkkkwkkkkkkkkkkkkwwklkwwak
  kwwwkllkwkclclclclclkwwklkwwak
  kwwwkllkwkclclclclclkwwklkwwak
  kwwwkttkwktltltltltlkwwklkwwak
  kwwwkkkkwkclclkkclclkwwwwwwwak
  kaaaaaaaakclclksclclkaaaaaaank
  kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk`);
const higueraAdobe = sym(`
  ...kkkkkkkk ..knmnnmnnm .kanmnnmnnm kannmnnmnnm kkkkkkkkkkk .kmaamaaama .knwwnwwwnk .knkknkkwnk
  .knlknlkwnk .knkknkkwnk .knwwnwwwnk kkkkkkkkkkk`,{w:'c',a:'n',n:'m'},8);

const hangarOne = sym([
  ...dome([4,7,9,10,11,12,12,13,13,13,14,14,14,14,14],'wwwcwwwcwwwck','h').map((row,i) => i%5 === 4 ? row.replaceAll('w','c') : row),
  'khcccccccccckk','khkkkkkkkkkkkk','kkkkkkkkkkkkkkk'
],{w:'c',c:'h',h:'s'},5);
const shoreline = sym(`
  .....k..... ....kwk.... ....kwck... ...kwwwck.. ...kwwwwckk ..kwwwwwwcc .kwwwwwwwww kwwwwcccccc kkkkkkddddd
  k..kddrdydr k..kddddddd k..kaaaaaaa kkkkkkkkkkk`,{w:'c',r:'l'},5);

const stMarys = sym(`
  k kk k kh kh khh khhh kkkkkk kwwww kwkkk kwkdk kwkdk kwwww kkkkkk kkskwwww kkhskwwww kkhhskwwkk khhhkkwwkl
  kkkkwkwwkk .kwwwkwwww .kwkkkwwww .kwklkwkkk .kwklkwknm .kwklkwknm .kwkkkwkym .kwwwkwknm kkkkkkkkkk`,{w:'c',h:'s'},4);
const nicasioSchool = sym(`
  k kh khw khwr khwrr khwrrr khwrrkk khwrrrkl khwrrrrkk khwrrrrrrr kkwrrrrrrr .krrwwwrrr .krrklkrww .krwkwkrwm .krwklkrwm
  .krwkkkrwa .krrrrrrwm .kwwwwwwwm kkkkkkkkkk`,{w:'c',r:'R'},7);

const mountShasta = flat(`
  ................kk............
  ...............kwwk...........
  ..............kwwwck..........
  .............kwwwwcsk.........
  .............kwwcwwcsk........
  ............kwwwcwwccsk.......
  .......kk..kwwwwcswwcssk......
  ......kwwkkwwwwcsswwwcssk.....
  .....kwwwckwwwwcsswcwwcssk....
  ....kwwwwcswwcwcssswcwccssk...
  ....kwwcwccswcwwcsswccwcsssk..
  ...kwwwcswcswwcwssswcscwcssdk.
  ..kwwcwcsswcswccsdswcsscwcsdk.
  ..kwcswssdswcswcsddscssdccsddk
  .kwcsscsddsscsdssdddssddscsddk
  .khsdssdhsddssdhsddhsddsdssddk
  khhsghsdhhsghsdhgsdhhsghsdghsk
  kgLgGgLgGhgLgGgLghGgLgGgLgGgGk
  kgGgGGgGgGGgGgGGgGGgGGgGgGGgGk
  kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk`);
const redwoodTree = sym(`
  k kg kLg kLgg kkgG kLgg kLggG kgGkn kLggnn kLgggGn kkGgkan kLgkann kLggGkan kLgggkann kkGGkkann
  kkann kannn kannnn kannkkk kannkddd kankdddd kankdddd kanmkdddd kkkkkkkkk`,{L:'g',g:'G',a:'n',n:'m'},2);

const tribuneTower = sym([
  'k','k','kkk','klt','kltt','kltyt','klttt','klttyt','kltttt','kkkkkkkk','kaaaaaa','kakakak','kakakak','kkkkkkkk',
  '.knkwww','.knwwwk','.knwwwk','.knkwww',...times(4,'.knnnnn','.knlnln'),
  'kkkkkkkkkkk','kyayaknnnnn','kaaaaknlnln','kaslakkkkkk','kaaaakrrrrr','kaslakkkkkk','kaslakyklyk','kkkkkkkkkkk'
],{n:'m',a:'n',y:'a',w:'c',l:'s',t:'G'},3);
const portCrane = flat(`
  .............kkk......
  ............kwwck.....
  ...........kwkkwk.....
  ..........kwk.kwck....
  ........kkwk..kwkwk...
  ......kkwk....kwkkwkk.
  ....kkwk......kwk.kkwk
  kkkkkkkkkkkkkkkkkkkkkk
  kwwwwwwwwwwwwwwwkbblbk
  kcckcckcckcckcckkbbbbk
  kkkkkkkkkkkkkkkkkkkkkk
  ..h..h....kwk.....kwk.
  ..h..h....kwk.....kwk.
  kkkkkkkk..kwkkkkkkkwk.
  krfrrfrk..kwwwwwwwwwk.
  krRrrRrk..kwkkkkkkkwk.
  kkkkkkkk..kwkwk...kwk.
  ..........kwk.kwk.kwk.
  ..........kwk...kwkwk.
  ..........kwk....kkwk.
  ..........kwk.....kwk.
  ..........kwk.....kwk.
  .........kkkkk...kkkkk
  .........kykyk...kykyk`);

const hooverTower = sym([
  'y','k',...dome([3,5,6],'frrrr'),'kkkkkkk','kwkwkw','kakdkd','kakdkd','kkkkkkkk',
  ...times(6,'.kakaka','.kakaka','.kaaaka'),'kkkkkkkkkk','krrrrrrrrr','kkkkkkkkkk','.kaakaakkk','.kaakaakdd','kkkkkkkkkk'
],{a:'n',w:'a',r:'R',f:'r',y:'a'},3);
const hpGarage = sym(`
  kkk kkmmm kkmmnnn kkmmnnnnn kkmmnnnnkkk kmmnnnnnkcw kkknmmmmkkk .knnnnnnnnn .kmkkkkkkkk .knkgLgLgGk .knkgkkkgGk
  .kmkgklkgGk .knkgkkkgGk .knkgggggGk .kmkgggggGk kkkkkkkkkkk`,{n:'m',L:'g'},8);

const countyCourthouse = sym([
  'y','k','kkk','kwk','kkkk',...dome([6,8,9,10,10],'ctlltllll'),
  'kkkkkkkkkkk','kwkwkwkwkw','kwkwkwkwkw','kkkkkkkkkkkkkk','kwwwwwkkkkkkkk','kwkkkwkwwwwwww','kwklkwkwkkkkkk',
  'kwkkkwkwkwkwkw','kwwwwwkwkwkwkw','kakkkakwkwkwkw','kaklkakwkwkyky','kakkkakwkwkyky','kaaaaakkkkkkkk','kkkkkkkaaaaaaa','......kkkkkkkk'
],{w:'c',a:'n',l:'t',t:'s'},4);
const redwoodCityArch = sym(`
  .......kkkk ....kkkbbbb ..kkbbbwbww .kbbwbwbbbb kbwbbbbkkkk kbbbkkkaaaa kkkkaa.kkkk kak.k...... kak........
  kak........ kak........ kak........ kak........ kkk........ khhk....... kkkk.......`,{b:'s',a:'n'},9);

const californiaTower = beside(sym([
  'y','kkk',...dome([4,6,7,8,8],'bybbybb','l'),'kkkkkkkk','kabybyby','kkkkkkkkk','kaaaaaaaa','kakkkaakk','kakdkakdd',
  'kakdkakdd','kaaaaakdd','kkkkkkkkk'
],{b:'s',l:'b',a:'n',y:'a'},4),sym([
  'k','kk','k','kb','kyb','kkkk','kaa','kkd','kkkkk','kbyb','kakd','kakd','kkkkkk','kyby','kaaaa','kakkd','kakkd','kaaaa','kkkkkk',
  ...times(4,'.kaaaa','.kaaka'),'kkkkkk','kaaaaa','kaaakk','kaaakd','kaaakd','kkkkkk'
],{a:'n',b:'s',y:'a'},2));
const geiselLibrary = sym(`
  .....kkkkkk ....kwwwwww ....kblblbl ...kkkkkkkk ..kwwwwwwww ..klblblblb .kkkkkkkkkk kwwwwwwwwww kblblblblbl kkkkkkkkkkk
  .kwwwwwwwww .kwblblblbl ..kwkkkkkkk ...kwkblblb ....kwkkkkk .....kwk.kh ......kwkkh .....kkkkkk`,{w:'c',l:'b',b:'s'},5);

const goldenGate = sym(`
  ....kkkkk......
  ....kfrrk......
  ...rkrkrkr.....
  ...rkrkrkr.....
  ...rkfrrkr.....
  ..r.krkrkr.....
  ..r.krkrk.r....
  ..r.krkrk.r....
  .rR.kfrrk.r....
  .rR.krkrk.Rr...
  .rR.krkrk.Rr...
  r.R.krkrk.R.r..
  r.R.kfrrk.R.Rr.
  r.R.krkrk.R.R.r
  kkkkkkkkkkkkkkk
  frrrfrrrfrrrfrr
  RkRkRkRkRkRkRkR
  kkkkkkkkkkkkkkk
  ....krkrk......
  ....krkrk......
  ....kfrrk......
  ....krkrk......
  ...kkkkkkk.....
  ...kwhhhsk.....
  ..kkkkkkkkk....`);
const transamerica = sym([
  'k','kw','kw','kw','kww','kww','kww','kwww','kwsw','kkwww','kwhwsw','kwhwww','kwhwsw','kwhwwww','kwhwsws','kwhwwww',
  'kwwswsw','kwwwwww','kwswswsw','kwwwwwww','kwswswsw','kkkkkkkkk','kwkwkwkwk','kkkkkkkkkk'
],{w:'c',s:'s'},1);

const winchester = beside(beside(
  sym('y k kr kr krr krr krrr krrrr kkkkk kyyyy kykkk kykll kykll kyyyy kkkkk kyyyy kykkk kykll kykll kyyyy kkkkk kaaaa kaaaa kkkkk',{y:'a',r:'R',l:'t'},2),
  sym(`k kr krr krry krryy krryyy krryykk krryyykl kkkkkkkk kyyyyyyy kykkykkk kyklyklk kyklyklk kkkkkkkk krrrrrrr kkkkkkkk
    kwkwkkkk kakakknr kwkwkknr kakakknr kkkkkkkk`,{y:'a',r:'R'},5)),
  sym('k kr krr krrr kkkk kyyy kykk kykl kykl kyyy kkkk kyyy kykk kykl kykl kaaa kkkk',{y:'a',r:'R',l:'t'},1));
const lickObservatory = beside(sym([
  ...dome([3,5,6,7,7,8,8],'cwwwwwk'),'kkkkkkkk','kwwwwwww','kwkwkwkw','kwkwkwkw','kwwwwwww','kaaaaaaa','kkkkkkkk'
],{w:'c',c:'h',a:'n'},3),beside(
  flat('kkkk krrk kkkk kwwk kwlk kwlk kwwk kaak kkkk'),
  sym([...dome([2,3],'ww'),'kkk','kwc','kwk','kwk','kwc','kww','kaa','kkk'],{w:'c',a:'n'})));

const marinCivicCenter = sym([
  'y','y','y','y','ky','ky','kby','kby','kbyy','kbyy',...dome([7,10,12],'lbbbbbbbbbb'),'kkkkkkkkkkkkkkk','klbbbbbbbbbbbbb','bybybybybybybyb','kkkkkkkkkkkkkkk',
  'kaaaaaaaaaaaaaa','kakkakkakkakkak','kakdakdakdakdak','kkkkkkkkkkkkkkk','kaakkkkaakkkkaa','kakkddkkakddkka','kakddddkakdddkk','kakddddkakdddkd','kakddddkakdddkd','kkkkkkkkkkkkkkk'
],{b:'s',l:'b',a:'n',y:'a'},7);
const missionSanRafael = beside(sym(`
  k kk k kkk krr krra krraa krraaa krraakk krraaaky krraaaakk kkaaaaaaa .kaaaaaaa .kaakkaaa .kaakkakkk .kaaaaknm
  .kaaaaknm .kaaaaknm kkkkkkkkk`,{r:'R',a:'a',n:'m'},5),flat(`
  ..k. .kkk ..k. kkkk kaak kykk kykk kaak kkkk`));

const missionSantaClara = beside(sym([
  'k','kk','k','kr','krr','krrr','kkkkkk','kwkkk','kwkyk','kwkyk','kwwww','kkkkkk',...times(3,'.kwww','.kwww','.kwkw'),
  'kkkkkk','.kwww','.kwkk','.kwkl','.kwkk','.kaaa','kkkkkk'
],{w:'c',r:'R',a:'n'},2),sym(`
  y k kkk kkrrr kkrrwww kkrrwwwww krrwwwwwkk kkkwwwwklb .kwwwwwkbs .kwwwwwwkk .kwwwwwwww .kkkkkkkkk .kwawwawww
  .kwawakkkk .kwawaaknm .kwawaaknm .kaaaaakym .kaaaaaknm kkkkkkkkkk`,{w:'c',r:'R',a:'a'},8));
const carouselColumbia = sym(`
  y k kr kpw kpwr kpwrp kkpwrwp kpwwrwwp kkpwwrwwpp kyyfyyfyyf kkkkkkkkkk .kylyllyll .kywkylwky .kywwylkky .kykkykkyk
  kkkkkkkkkk krrwrrwrrw kkkkkkkkkk .kylyllyll .kywkylnky .kywwylnny .kykkykkyk kkkkkkkkkk`,{p:'R',w:'c',r:'R',f:'n',y:'a'},5);

// Track height per column; the timber trestle fills in below it.
const dipperTrack = [17,16,14,12,10,8,6,4,3,2,2,3,5,8,11,13,14,13,11,9,8,8,9,11,13,14,13,12,12,13];
const giantDipper = Array.from({length:22},(_,y) => dipperTrack.map((top,x) => {
  if (y === 21) return 'k';
  if (y < top-1 || y < 0) return '.';
  if (y === top-1) return x > 7 && x < 13 ? (x === 10 ? 'k' : 'y') : 'k';
  if (y === top) return x > 7 && x < 13 ? 'b' : 'r';
  if (y === top+1) return 'R';
  if (y === top+2) return 'k';
  return x%3 === 0 ? 'w' : y%4 === 0 ? 'c' : (x+y)%4 === 0 ? 'h' : '.';
}).join(''));
const abbottLighthouse = sym(`
  kkk krrr krrrr kkkkk .kly .klw .kly kkkkkk kwkwkw kkkkkk .knfn .knkk .knkl .knkk .knnn
  kkkkkkknnn krrrrrknfn krrrrrrknnn kkkkkkkkkkk .knnfnnnnkk .knkkkfnnkw .knklknnnkw .kfkkknfnkw kkkkkkkkkkk`,{n:'m',f:'n',r:'R',w:'c',y:'a'},3);

// The library's glass pavilion, with its presidential jet inside.
const pavilion = flat(`
  sssshsssssshsssss
  sssshsssssshsskks
  sssshsssssshskbbk
  ssskkkkkkkkkkbbbk
  sskwkwwwwwwwwwwwk
  skwwwwkwkwkwkwwwk
  skbbbbbbbbbbbbbks
  sskkkccckkkkkkkss
  sssshkccckshsssss
  sssshskkksshsssss`);
const reaganLibrary = flat(`
  .........kkkkkkkkkkkkkkkkkkk..
  ........kfrrfrrfrrfrrfrrfrrRk.
  .......kfrrfrrfrrfrrfrrfrrfrRk
  .......kkkkkkkkkkkkkkkkkkkkkkk
  ${pavilion.map((row,i) => (i < 8 ? '.......' : i < 9 ? 'kkkkkkk' : 'kfrrfrr')+'kaw'+row+'wnk').join(' ')}
  kkkkkkkkaaaaaaaaaaaaaaaaaaaank
  kaaaaaakaaaaaaaaaaaaaaaaaaaank
  kakkakkkakkkakkkakkkakkkakkknk
  kakdakdkakdkakdkakdkakdkakdknk
  kakdakdkakdkakdkakdkakdkakdknk
  kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk`);
const bottleVillage = sym(`
  .....kkkkk ...kkmmnmm .kkmnmmnmm kmmmnmmnmm kkkkkkkkkk .khlhLhahl .kLhnhlhkk .khahthLkw .klhLhahkr .khthlhnkr
  .knhahLhkw .khLhnhlkr .kahlhthkr kkkkkkkkkk`,{h:'s',l:'t',L:'g',a:'n',r:'R'},6);

const libbyTower = sym(`
  kkk kkhhh kkhhhhh kkkkkkkkk kccwwwwww kkkkkkkkk krryyyyyy krrrrrrrr krrwwwwww krwbbwbbw krrwwwwww krrrrrrrr kyyffyggy kyfrfgLpy
  kyyfyLgry kyrryyfff kyrrLyfyf kyyyyyyyy kkkkkkkkk kccwwwwww kkkkkkkkk .kh.h...h .kh..h..h .kkkkkkkh .kh....hh .kh....hh .kh...h.h
  .kkkkkkkh .kh.h...h .khh....h .kh.....h kkkk..kkk`,{w:'c',r:'R',y:'a',c:'h',f:'n',g:'G',L:'g'},6);
const murphyHouse = sym(`
  ...kk...... ...krkkkkkk ..kkkmhhmhh .kmhhmhhmhh kmhhmhhmhhm kkkkkkkkkkk .kwwwwwwwww .kwgkgwwgkg .kwgkgwwgkg kkkkkkkkkkk
  kwkwkwkwkwk kkkkkkkkkkk .kwcwwwcwww .kwgkgwwgkk .kwgkgwwgkn .kwcwwwcwkn .kwcwwwcwkn kkkkkkkkkkk`,{w:'c',h:'s',m:'d'},8);

const universalTower = sym([
  '....kkkkk','..kkhhhhh','.khllssss','.kkkkkkkk',...times(8,'.kllbkbbb','.klbbkbbs','.ksskssss'),
  'kkkkkkkkkkk','kahahakhhhh','kahahakkkkk','kalalakyyyy','kkkkkkkkkkk'
],{l:'b',b:'s',s:'d',a:'n',h:'s'},3);
const globeFountain = flat(`
  ......kkkkkkk......
  ....kklllbbbbkk....
  ...kllLLbbLgbbbk...
  ..klLLLLLbbggbbbk..
  ..klLLLgbbbbbbbsk..
  .klbLLgbbbbbbbbbsk.
  .klbbLbbbbbLgbbbsk.
  kkkkkbbbbbLggggkkkk
  kyyyykkkkkkkkkkyaak
  .kkkyyyyyyyyyyyakk.
  .klbkkkkkkkkkkkksk.
  ..kbbbLLgbbbLggsk..
  ..kbbbbLgbbbbgbsk..
  ...kbbbLbbbbbbsk...
  ....kkbbbbbsskk....
  ......kkkkkkk......
  ....l..khhsk..l....
  ..l.c..khhsk..c.l..
  ..c.l.lkhhskl.l.c..
  .kkkkkkkkkkkkkkkkk.
  .kwhllcllcllcllhsk.
  .kkkkkkkkkkkkkkkkk.`);

const glassTower = floors => sym([
  '....kkkk','...kccll','.kkkkkkk',...times(2,'.kclblbl','.kwwwwww'),'kkkkkkkk',
  ...times(floors,'kclblblb','kclblblb','kwwwwwww'),'kkkkkkkk','kakakkkk','kakakyyy','kkkkkkkk'
],{l:'b',b:'s',w:'h',c:'l',a:'n',y:'a'},2);
const warnerTowers = beside(glassTower(3),glassTower(6));
const trapperStatue = sym([
  '..kkkkk','kmmmmmm','kkkkkkkk','...kaaa','...kaka','...kaaa','...kmmm','..kkmmm','.krrwmw','krrrrww','krkrrrr','krkrrrr','kakkkky','.kkbbbb',
  '..kbbbk','..kbbkk','..kbbk.','.kmmmk.','kkkkkkk','khhhhhh','khshshs','kkkkkkkk'
],{r:'R',a:'n',b:'s',m:'d',h:'s',w:'c'},2);

export default {
  'Coarsegold':['Chukchansi Gold Resort',chukchansi,'Coarsegold Historic Village',coarsegoldVillage,'hills'],
  'Irvine':['Great Park Balloon',greatParkBalloon,'Irvine Spectrum Giant Wheel',giantWheel,'town'],
  'Los Angeles':['Los Angeles City Hall',laCityHall,'Griffith Observatory',griffith,'metro'],
  'Los Gatos':['The Cats statues',losGatosCats,'Forbes Mill',forbesMill,'hills'],
  'Milpitas':['Milpitas City Hall',milpitasCityHall,'José Higuera Adobe',higueraAdobe,'town'],
  'Mountain View':['Hangar One, Moffett Field',hangarOne,'Shoreline Amphitheatre',shoreline,'town'],
  'Nicasio':['St. Mary’s Church',stMarys,'Old Nicasio Schoolhouse',nicasioSchool,'village'],
  'Northern California':['Mount Shasta',mountShasta,'Drive-through coast redwood',redwoodTree,'hills'],
  'Oakland':['Tribune Tower',tribuneTower,'Port of Oakland cranes',portCrane,'metro'],
  'Palo Alto':['Hoover Tower',hooverTower,'HP Garage',hpGarage,'town'],
  'Redwood City':['Old San Mateo County Courthouse',countyCourthouse,'Redwood City arch sign',redwoodCityArch,'town'],
  'San Diego':['California Tower',californiaTower,'Geisel Library',geiselLibrary,'coast'],
  'San Francisco Bay Area':['Golden Gate Bridge',goldenGate,'Transamerica Pyramid',transamerica,'coast'],
  'San Jose area':['Winchester Mystery House',winchester,'Lick Observatory',lickObservatory,'metro'],
  'San Rafael':['Marin County Civic Center',marinCivicCenter,'Mission San Rafael Arcángel',missionSanRafael,'hills'],
  'Santa Clara':['Mission Santa Clara de Asís',missionSantaClara,'Carousel Columbia',carouselColumbia,'town'],
  'Santa Cruz':['Giant Dipper',giantDipper,'Mark Abbott Memorial Lighthouse',abbottLighthouse,'coast'],
  'Simi Valley':['Ronald Reagan Presidential Library',reaganLibrary,'Grandma Prisbrey’s Bottle Village',bottleVillage,'hills'],
  'Sunnyvale':['Libby’s Water Tower',libbyTower,'Sunnyvale Heritage Park Museum',murphyHouse,'town'],
  'Universal City':['10 Universal City Plaza',universalTower,'Globe fountain',globeFountain,'metro'],
  'Woodland Hills':['Warner Center Towers',warnerTowers,'Old Trapper’s Lodge statues',trapperStatue,'town']
};

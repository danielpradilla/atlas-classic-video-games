// `art` takes whole rows; `mirror` takes left halves up to and including the
// centre column. A trailing *n repeats a row.
const shade = {w:'c',c:'h',h:'s',a:'n',n:'m',r:'R',l:'b',g:'G'};
const art = text => text.trim().split(/\s+/).flatMap(row => {
  const [pixels,times=1] = row.split('*');
  return Array(+times).fill(pixels);
});
// `lit` is the share of each row, from the left, that stays in sunlight.
const mirror = (text,lit=.6) => {
  const half = art(text), reach = Math.max(...half.map(row => row.length));
  return half.map(row => {
    const start = reach-row.length, span = row.length*2-1;
    return [...row.padStart(reach,'.'),...[...row].reverse().slice(1),...'.'.repeat(start)]
      .map((c,x) => x-start >= span*lit ? shade[c] ?? c : c).join('');
  });
};
// Overlays a patch, for details such as clock hands that a mirrored half cannot hold.
const put = (sprite,x,y,patch) => sprite.map((row,i) => {
  const over = patch[i-y];
  return over ? row.slice(0,x)+over+row.slice(x+over.length) : row;
});

const campanile = put(mirror(`
  k y k kr krr krrr k.krrrr kakrrrrr kkkkkkkk kaaaaaaa
  .knnknnk .knkknkk*3 kaaaaaaa
  .knnnkkk .knnkwwk .knnkwwk .knnkwww .knnkwww .knnnkkk
  .kaaaaaa .knannkn*2 .knannnn .knannkn*3 .knannnn
  kaaaaaaa knnnkkkk knnkaddd knnkaddd kkkkkkkk`),
  4,15,['nkkkkkm','kwwkwwk','kwwkwwk','kwwkkwk','kwwwwwk','nkkkkkm']);
const beardshear = mirror(`
  k kk kkhh khwhh kwhhhhh kkkkkkk .kwkwkw .kwkwkw
  kkkkkkkkkkk kwwwwwwwkkk kwswwkkkwww kwwwkwwwwww kkkkkkkkkkk
  kwswkwkwkwk kwswkwkwkwk kwwwkwkwkwk kwswkwkwkwk kwswkwkwkdd
  kccckwwwwww kkkkkkkkkkk`,.8);

const bromoTower = put(mirror(`
  y k kk.kk kakka kaaaa kakka kaaaa
  kkk.kkkk kakkkaaa kaaaaaaa kkakkakk
  .kaaakkk .kakkwbw .kakwwwk .kakbwwk .kakwwww .kakkwbw .kaaakkk
  .kkkkkkk .kaaaaaa .kakaaka .kakaaka .kaaaaaa .kakaaka .kakaaka .kaaaaaa
  .kakaaka .kakaaka .kaaaaaa .kkkkkkk kaaaaaaa kakkakkk kakkakdd kkkkkkkk`),7,14,['kkk']);
const aquarium = art(`
  ..............k.......
  .............klk......
  ............kwlbk.....
  ...........kwlkbbk....
  ..........kwlwkbbbk...
  ....k....kwlwlkbbbbk..
  ...klk..kwlwlwkbbbbbk.
  ..kwlbkkwlwlwlkbbbbbbk
  .kwlkbbkkkkkkkkkkkkkkk
  kkkkkkkkhhhhhhhhhhhssk
  khhhhhhhhrrhyyhbbhgssk
  khbbhbbhhrrhyyhbbhgssk
  khhhhhhhhhhhhhhhhhhssk
  khllhllhllhllhllhllssk
  khllhllhllhllhllhllssk
  kbwbbwbbwbbwbbwbbwbbbk
  kkkkkkkkkkkkkkkkkkkkkk`);

const greatDome = mirror(`
  kkk kkkwww kkwwwww kwwwwwwww kwwwwwwwww kkkkkkkkkk kccccccccc
  kkkkkkkkkkkk kwwwwwwwwwww kkkkkkkkkkkkkkk
  kwwwwwwwwwwwwww kwwwwkdkdkdkdkd kkkkkkkkkkkkkkk
  kwswkwkwkwkwkwk kwswkwkwkwkwkwk kwswkwkwkwkwkwk kwwwkwkwkwkwkwk
  kwswkwkwkwkwkwk kwswkwkwkwkwkdk kwswkwkwkwkwkdk
  kcccwwwwwwwwwww khhhccccccccccc kkkkkkkkkkkkkkk`,.75);
const stata = art(`
  .....kk...............
  ....kchk.....kkkk.....
  ....kchhkk..kyyyak....
  ...kcchhhk..kykyakkk..
  ...kckhkhk.kyyyyakwck.
  ...kcchhhkkkykyyakwck.
  ..kcchhhhkrkyyyyakwbk.
  ..kckhkhskrRkykyakwck.
  ..kcchhhskrRkkkkkkwbk.
  .kcchhhhskrkRrkcchwck.
  .kckhkhhskrRRrkckhwbk.
  .kkkkhhsskrkRrkcchwck.
  krrrRkkkkkrRRrkckhkkkk
  krkrRkwwckkkkkkcchnnmk
  krrrRkwbwcwbckncchknmk
  krkrRkwwwcwwcknnkknnmk
  krrrRkwbwcwbcknknknkmk
  krkrRkwwwcwwcknnnnnnmk
  kkkkkkkkkkkkkkkkkkkkkk`);

const pulliam = put(mirror(`
  k y k kh khc khcc khccc kkkkk
  kwwkk kwkwk kwkwk kwkww kwwkk k.kwwww kkkkkkk kwwwwww
  krrrrrr krrrkkk krrkwbw krrkwbw
  kkkkkkkkkrrkwbw kwwwwwwwkrrkwbw krrrrrrrkrrkwww krwbrwbrkrrkwbw krwbrwbrkrrkwbw
  krrrrrrrkrrrrrr krwbrwbrkwwwwww krwbrwbrkrrkkkk krrrrrrrkrrkddd kaaaaaaakaakddd kkkkkkkkkkkkkkk`),
  11,8,['wkkkkkc','kwwkwwk','kwwkkwk','kwwwwwk','wkkkkkc']);
const depot = mirror(`
  ...krk.....
  ...krkkkkkk
  ...ksssssss
  ..ksssskkkk
  .ksssskaaaa
  .kssskakkak
  kssssskkkkk
  kkkkkkkkkkk
  .kaaaaaaaaa
  .krrrrrrrrr
  .krkkrkkrkk
  .krwbrwbrkw
  .krwbrwbrkw
  .kaaaaaaakd
  .kkkkkkkkkk`);

const willis = art(`
  ......w..w.......
  ......w..w.......
  ......r..r.......
  ......w..w.......
  ......w..w.......
  ......k..k.......
  .....kkkkkk......
  .....ksddsdk.....
  .....ksddsdk.....
  .....kkkkkkk.....
  .....ksddsdk*5
  kkkkkksddsdk.....
  ksddsdsddsdk.....
  ksddsdsddsdk.....
  kkkkkkkkkkkk.....
  ksddsdsddsdk*4
  ksddsdsddsdkkkkkk
  ksddsdsddsdsddddk
  kkkkkkkkkkkkkkkkk
  ksddsdsddsdsddddk*5
  kkkkkkkkkkkkkkkkk
  ksllsllsllsllslsk
  kkkkkkkkkkkkkkkkk`).map(row => row.padEnd(17,'.'));
const cloudGate = art(`
  .......kkkkkkk........
  ....kkkwwwwwwckkkk....
  ..kkwwwwlllcccccchkk..
  .kwwwllllcccccccchhsk.
  kwwllccccscccsccchhhsk
  kwlccsccssscssshchhhsk
  kwcsssssssssssssssshsk
  kchssshhhhhhhhhhsssssk
  kchhhkkkkkkkkkkkkhsssk
  .khskk..........kkssk.
  ..kkk............kkk..`);

const reunionTower = mirror(`
  kkk kkyhy kyhyhy kyhyhyh khyhyhyh kyhyhyhy
  kkkkkkkk kwlwlwlw kkkkkkkk
  khyhyhyh kyhyhyh kkhyhyh kkyhy kkkk
  .kckkw*4 .kkkkk .kckkw*4 .kkkkk .kckkw*5 .kkkkk .kckkw*2 kccccc kkkkkk`);
const oldRed = mirror(`
  ..........k
  .........ks
  ........kss
  ........kss
  .......ksss
  .......kkkk
  .......krkw
  .......krkw
  ..k....krkk
  .ksk...krrr
  .ksk...krkr
  ksssk..krkr
  kkkkkkkkkkk
  krkrkssssss
  krrrkkkkkkk
  krkrkrkrrkr
  krkrkrkrrkr
  kaaakaaaaaa
  krkrkrkrkkk
  krkrkrkrkaa
  krrrkrrrkad
  khhhkhhhkad
  kkkkkkkkkkk`,.75);

const shuttleCarrier = art(`
  ...................kkkk.......
  ..................kwwck.......
  .................kwwck........
  .....kkkkkkkkkkkkwwck.....kkkk
  ...kkwwwwwwwwwwwwwwkkk...kwbbk
  ..kbbwwwhhhhhhwwwwwwdk..kwwbk.
  .kwwwwwwwwwwkkkkkwwwdk.kwwbk..
  .kkkkkkkkkkkkkkkkkkkk.kwwwbk..
  ....kkkk.k........k..kwwwwk...
  ..kkwwwwkkkkkkkkkkkkkkwwwwkkkk
  .kbbwwwwwwwwwwwwwwwwwwwwwkwwck
  kwwwwwkwkwkwkwkwkwkwkwwwwwkkk.
  kwbbbbbbbbbbbbbbbbbbbbbbbbhk..
  .kccccccckwwwwwwkccccchhkkk...
  ..kkkhhhhhkwwwwwwkhhkkkk......
  .....kkkkkkkkwwwwwkk..........
  ......k.kcchkkwwwwwk..........
  .....kdk.kkk.kkkkkkk..........
  .....kkk....kdkkdk............
  ............kkkkkk............`);
const astrodome = mirror(`
  kkkk kkhwhh kkwhhwhh khhwhhwhh kwhhwhhwhh kkkkkkkkkkk
  kwwwwwwwwww kwkwkwkwkwk kwkwkwkwkwk kwkwkwkwkwk kwwwwwwwwww kskskskskkk kskskskskdd kkkkkkkkkkk`,.8);

const hayfields = mirror(`
  ...kkk...kkk...
  ...krk...krk...
  ...krk...krk...
  ..kkkkkkkkkkkkk
  ..kssssssssssss
  .ksssssssssssss
  .ksssskkkssssss
  ksssskkwkkssssk
  kssssskskssssss
  kkkkkkkkkkkkkkk
  kwwwwwwwwwwwwww
  kwkwwkwwkwwkwwk
  kwswwswwswwswws
  kwwwwwwwwwwwwww
  kwwwwkkkkkkkkkk
  kwwwkccccckhhhh
  kwkwkkkkkkkkkkk
  kwswwkwrwkwswws
  kwswwkwrwkwswws
  kccccwcrcwccccc
  kkkkkkkkkkkkkkk`,.8);
const lightRail = art(`
  kkkkkkkkkkkkkkkkkkkkkk
  .....k..........k.....
  ....k............k....
  .....k..........k.....
  ..kkkkkkkkkkkkkkkkkk..
  .kwwwwwwwwkkwwwwwwwwk.
  kwwwwwwwwwkkwwwwwwwwck
  kbbkbbwllwkkwllwbbkbbk
  kbbkbbwllwkkwllwbbkbbk
  kwwwwwwllwkkwllwwwwwck
  kyyyyyyllykkyllyyyyyyk
  kbbbbbbbbbkkbbbbbbbbbk
  kkkkkkkkkkkkkkkkkkkkkk
  ..khkkhk..kk..khkkhk..`);

const kirkBuilding = (() => {
  const turret = art(`
    ...kk... ...kk... ...ss... ..ksdk.. ..ksdk.. .kssddk. .kssddk. ksssdddk
    kkkkkkkk kwwwwcck kwkwkckk kwkwkckk kwwwwcck kwbwbcbk kwbwbcbk kwwwwcck .kwwcck.
    krkkkkrk krrrrrRk krkkkkRk krkwwkRk krkwwkRk krkwwkRk kkkkkkkk`);
  const wall = [
    ...art(`
      ......................*5
      .........kkkk.........
      .......kkwwwwkk.......
      .....kkwwwwwwwwkk.....
      kkkkkkkkkkkkkkkkkkkkkk
      wwwwwwwwwwwwwwwwwwwwck`),
    ...['wkwk','rrrr','raar','akka','rkbr','rkbr','aaaa','rrrr'].map(bay => bay.repeat(5)+'Rk'),
    ...art(`
      wwwwwwwwrrrrwwwwwwwwck
      wbkbbkbwrkkrwbkbbkbwRk
      wbkbbkbwkwwkwbkbbkbwRk
      wbkbbkbwkwwkwbkbbkbwRk
      aaaaaaaakwwkaaaaaaaaRk`),
    'k'.repeat(22)
  ];
  return turret.map((row,y) => row+wall[y]);
})();
const lockePavilion = mirror(`
  k k kkkkk kkssss kkkkkk .kwkwk .kwkwk
  kkkkkkk kssssssss ksssssssss kssssssssss kkkkkkkkkkk
  .kaaaaaaaaa .kkkkkkkkkk .kak...kak. .kak...kak. .kak...kak. .kakkkkkak. .kakhhhkak. .kkkkkkkkkk`,.7);

const strat = mirror(`
  r w r k k ky kw kkk
  kwww kkkkkk krrrrr kkkkkkk kwwwwww kkkkkkkk kbbbbbbb kwwwwwww kkkkkkk kkwwww kkkkk
  kww*5 kkww kwkww*2 kwkkww kwk.kww kwk.kww kwk..kww kwkkkkww kwk..kww kkkkkkkk`);
const vegasSign = mirror(`
  ..........y
  .........yr
  .........yr
  ......yrrrr
  .......yrrr
  ........rrr
  ....kk.rr.k
  kkkkkkkkkkk
  kwwkwwkwwkw
  kwrkwrkwrkr
  kkkkkkkkkkk
  yfyfyfyfyfy`,1).concat(art(`
  fwwwwwwwwwwwwwwwwwwwf
  yrwrwrrrwrrrwrrrwrrry
  frwrwrwwwrwwwrwrwrwwf
  yrwrwrrwwrwrwrrrwrrry
  frwrwrwwwrwrwrwrwwwrf
  ywrwwrrrwrrrwrwrwrrry
  fwwwwbwbbwbbwbbwbwwwf
  .kyfyfyfyfyfyfyfyfyk.
  ..kkkkkkkkkkkkkkkkk..
  ....kck.......kck....
  ....kck.......kck....`));

const arkansasCapitol = mirror(`
  y y ky kyy kkk kwk kkkk
  kwhw kwwhww kwwhwww kwwhwwww kkkkkkkk
  kwkwkwkw kwkwkwkw kwkwkwkw kwwwwwwww kkkkkkkkk
  kkkkkkkkkkkkkkk kwwwwwwwwwwwwww kwwwwwwwwwwkkkk kwwwwwwwkkkwwww kkkkkkkkwwwwwww
  kwwwwwwkkkkkkkk kwswswwkwkwkwkw kwswswwkwkwkwkw kwwwwwwkwkwkwkw kwswswwkwkwkwkw kwswswwkwkwkyky
  kccccccwwwwwwww khhhhhhcccccccc kkkkkkkkkkkkkkk`,.75);
const clintonCenter = art(`
  kkkkkkkkkkkkkkkkkkkkkk
  kwwwwwwwwwwwwwwwwwwchk
  kkkkkkkkkkkkkkkkkkkkkk
  klwlclclclclclclclcbsk
  kwllkllllkllllkllllbsk
  kllkwkllkwkllkwkllkbsk
  klkllwkkllwkkllwkklbsk
  kkbbbbkbbbbkbbbbkbbbsk
  kwwwwwwwwwwwwwwwwwwchk
  kkkkkkkkkkkkkkkkkkkkkk
  ......khhsk...khhhhhsk
  ......khhsk...kllllbsk
  ......khhsk...kllllbsk
  ......kkkkk...kkkkkkkk`);

const presbyterian = mirror(`
  y k k kk kw kw kww kww kkkk kwkk kwkd kwkd kwww kkkkk kwwww
  kwkkk kwkss kwkss kwwww kkkkkk
  kkkwwww ksswwwww ksswwwwww ksswwwwwww
  kkkkkkkkkkk .kwwwwwwwww .kwkkwwwkkk .kwsswwkggg .kwsswwkggg .kwkkwwkggg .kwsswwkgyg .kkkkkkkkkk`,.75);
const morrisonHouse = art(`
  .......krrk...........
  .......krRk...........
  .....kkkrRkkkk........
  ....kshhhhhhsskk......
  ...kshhhhhhsskrrkk....
  ..kshhhhhhsskrrrrrkk..
  .kshhhhhhsskrrwkrrrRk.
  kshhhhhhsskrrrwkrrrrRk
  kkkkkkkkkkkRRRRRRRRRRk
  krrrrrrrrrkrrrrrrrrrRk
  krwkrkkrwkkrwkrwkrwkRk
  krwkrggrwkkrwkrwkrwkRk
  krrrrggrrrkrrrrrrrrrRk
  krrrrggrrrkRRRRRRRRRRk
  khhhhhhhhhkhhhhhhhhhsk
  kkkkkkkkkkkkkkkkkkkkkk`);

const wisconsinCapitol = mirror(`
  y y ky kw kwk kww kkkk
  kwwhw kwwhwww kwwhwwhw kwwhwwhw kwwhwwwhw kkkkkkkkk
  kwkwkwkwk kwkwkwkwk kwkwkwkwk kkkkkkkkkk kwwwwwwwww kwkkwkkwkk kkkkkkkkkkk
  ....kkkkkkkkkkk ....kwwwwwwkkkk kkkkkwwwwkkwwww kwwwwkkkkwwwwww kwwwwwwkkkkkkkk
  kwswswwkwkwkwkw kwswswwkwkwkwkw kwwwwwwkwkwkwkw kwswswwkwkwkwkw kwswswwkwkwkwkk
  kccccccwwwwwwww kkkkkkkkkkkkkkk`,.65);
const mononaTerrace = mirror(`
  ...........
  ..k.....kkk
  .kwk..kkwww
  kkkkkkkkkkk
  kwwwwwwwwww
  kwkkkwwkkkk
  kkbllkkbbll
  kkbllkkbbll
  kkkkkkkkkkk
  kaaaaaaaaaa
  kakkakkakkk
  kabbabbakbb
  kkkkkkkkkkk`,.85).slice(1);

const vistaHouse = art(`
  .................kk.........
  .......kkkkk....khhk........
  .......khhsk...khhhhk.......
  ..kkkkkkhcskkkkmhchhhk......
  .kmnnmmkhhsknnmhhhhhshk.....
  .kgggmkkkkkknmhhskkhhhhk....
  .kgwgmmnnnnnmhhhkwbkhchhk...
  kkgggmnnnnnmhchhkbbkhhhhhk..
  kmmmmnnnnnmhhhhhhkkhhshhckk.
  kmnnnnnnnmhhshhhhhhhhhkkmhkk
  kkkkkkkkmhhhhhchhhhhkkmmhhhk
  khhhchhkhhhkkkkhhhkkmmmhhchk
  khkkkhhkhchkgbkhhkmmmmhhkkhk
  khkgkhskhhhkbgkhckkkkkhkkkkk
  kckkkhhkhshkkkkhhhkhhkhkddkk
  khhhhchkhhhhhhhhshkhskhkddkk
  khshhhhkhchhhshhhhkhhkckddkk
  ksssssskssssssssssksskskddkk
  kkkkkkkkkkkkkkkkkkkkkkkkkkkk`);
const quartzLookout = mirror(`
  k kkkkk kksssss kkssssssss kkkkkkkkkkk
  ...kaaaaaaa
  ...kakkkkkk
  ...kakllkll
  nnnnnnnnnnn
  n..kakllkll
  nnnnnnnnnnn
  n.nkanannan
  kkkkkkkkkkk
  .knnnnnnnnn
  ..kkkkkkkkk
  ...kak.....
  ...kaaa....
  ...kak.aa..
  ...kak...aa
  ...kak...aa
  ...kak.aa..
  ...kaaa....
  ...kak.....
  ...kkk.....`,.7);

const mesquiteArena = mirror(`
  kkkk kwwww kwwkkk kwwkyyy kkwwkykk kwwwkyyy kwwwwkkk
  kkkwwwwwww kwwwwwwwww kwwkkkwkkkk
  kkkwwkbbkkbbb kwwwwkbbkkbbb kwwwwkkkkkkkk
  kkkkkwwwwwwwwww kwnwwnwwnwwnwwn kwwwwwwwwwwwwww kwkkwkwkkwkkwkw
  kkkkkkkkkkkkkkk knnnnnnnnnnnnnn knmnnmnnmnnmnnm kkkkkkkkkkkkkkk
  knkaaknkaaknkkk knkaaknkaaknkbb knkaaknkaaknkbb knkaaknkaaknkbb kkkkkkkkkkkkkkk`,.8);
const florenceRanch = mirror(`
  ....krk....
  ....krkkkkk
  ...kkrkhhhh
  ..khhhhhhhh
  .khhhhhhhhh
  khhhhhhhhhh
  kkkkkkkkkkk
  kwwwwwwwwww
  kwkwkwkwkwk
  kwccccwcckk
  kwkkkcwckgg
  kwkbkcwckgg
  kwkbkcwckgg
  kwkwkwwkwgg
  kkkkkkkkkkk`,.8);

const foshayTower = mirror(`
  r k kk kw kcw kkkkk
  kwwww krwrr kwwww kkkkkk
  kwkwkw*4 kwwwwww kwkwkwk*5 kkwwwwww kwkwkwkw*6
  kkwwwwwww kwkkwkkwk kwkkwkkwk kwwwwwwww kwkkwkkkk kwkkwkkdd kkkkkkkkk`);
const spoonbridge = art(`
  ......kk..............
  .......kk.............
  .........k............
  ....kkkk.k............
  ...krrrrkkk...........
  ..krwwrrrrRk..........
  ..krwrrrrrRk..........
  ..krrrrrrrRkkkkkk.....
  .kkkrrrrrRkwwwwwwkk...
  kwcckrrRRkwccccccwwk..
  kwwccckkkwchkkkkhcwwk.
  .kkwwwwwcchk....kkcwwk
  ...kkkkkkkk.......kcwk
  .....khhk..........kck
  .....kkkk..........kkk`);

const harknessTower = put(mirror(`
  k a k.k kak kaka kkak kaakk
  k.kaaka k.kakka k.kaaka kakaaka
  k.kkkkkk kakaaaaa kakakkak kakakkak kakakkak kakakkak kakakkak
  kaaaaaaa kkkkkkkk kaaaakkk kakakwwk kakakwwk kakakwww kaaaakkk
  kkkkkkkk kakaaaaa kakakkak*2 kaaaaaaa kakakkak*2 kakaaaaa kkkkkkkk`),5,20,['wwkww','wwkkw','wwwww']);
const yaleWhale = art(`
  ...................kk.
  ..................kyak
  .......kkkkkkk....kkk.
  ....kkkwwwwwwwkkkkwck.
  kkkkwwwssssssswwwwck..
  kwwwsssdsssssdssscck..
  .kkkssdssssssdssssdsk.
  ..kssdsssssssdssssdssk
  ..kkkkkkkkkkkkkkkkkkkk
  ...knaknaknaknaknaknk.
  ...knaknaknkkknaknaknk
  ...knaknaknkdknaknaknk
  ...kkkkkkkkkkkkkkkkkkk`);

const vianneyChurch = put(mirror(`
  kkkkkkkkkkkkkk
  kwwwwwwwwwwwww
  kwwwwwwwkkkkkk
  kwdwwdwwksssss
  kwhwwhwwkkkkkk
  kwwwwwwwkltklb
  kwwdwwdwktlktl
  kwwhwwhwkkkkkk
  kwwwwwwwklbklt
  kwdwwdwwktlkyl
  kwhwwhwwkkkkkk
  kwwwwwwwkltkly
  kwwdwwdwktlktl
  kwwhwwhwkkkkkk
  kwwwkwwkwwkwwk
  kwwkwkkwkkwkkw
  kwkwwwwwwwwwww
  kwkkkkkkkkkkkk
  kwwwwwwkbbkbbk
  kwdwwdwkbbkbbk
  kwhwwhwkbbkbbk
  kccccccckkkkkk
  kkkkkkkkkkkkkk`,.75),2,14,[
  'w'+'wkww'.repeat(5)+'c','w'+'kckw'.repeat(5)+'c','k'+'cchk'.repeat(5)+'k','k'.repeat(22)
]);
const northlakeLibrary = art(`
  .........kkkkkkkkkkkkk
  .........kwwwwwwwwwwck
  kkkkkkkk.knnnnnnnnnnmk
  krrrrrRk.knwwnwwnwwnmk
  krwwrwRk.knbbnbbnbbnmk
  krrrrrRk.knbbnbbnbbnmk
  krwrwwRk.knbbnbbnbbnmk
  kkkkkkkkkknnnnnnnnnnmk
  kykykykkaakwwwwwwwwwck
  kkkkkkkknnknnnnnnnnnmk
  ..krRkknkkknkkkknkkkkk
  ..krRkknkbknkbbknkbbkk
  ..krRkknkbknkbbknkbbkk
  ..krRkkaaakaaaaaaaaank
  ..kkkkkkkkkkkkkkkkkkkk`);

const spaceNeedle = mirror(`
  r k w k kw kw kkkk
  kkwwwww kkwwwwwwww kkwwwwwwwwww kkkkkkkkkkkk klwlwlwlwlwl
  kkkkkkkkkkkkk kwwwwwwwwwwww .kkkkkkkkkkk
  kfffffff kkkkkk
  kwwkw*2 kwkw*5 kkkk kwkkw*2 kwk.kw*2 kkwwwwww kkkkkkkk kwk..kkw kwk...kkw kkkkkkkkk`);
const pikePlace = art(`
  rrr.r.r.rr..r...r..rr.
  r.r.r.r.r.r.r...r.r...
  rrr.r.r.rr..r...r.r...
  r...r.r.r.r.r...r.r...
  r...rrr.rrr.rrr.r..rr.
  kkkkkkkkkkkkkkkkkkkkkk
  ..k..kkkkk.k....k..k..
  ..k.kwwwwwkk....k..k..
  ..kkwwwkwwwk....k..k..
  ..kkwwwkkwwk....k..k..
  ..kkwwwwwwwk....k..k..
  ..k.kwwwwwkk....k..k..
  kkkkkkkkkkkkkkkkkkkkkk
  kggggggggggggggggggGGk
  kwgwgwgwgwgwgwgwgwgwGk
  kkkkkkkkkkkkkkkkkkkkkk
  kyyyyyyyyyyyyyyyyyyyak
  kykffrkgLgkkkkkrrfkyak
  kykrffkLgLkddkkffrkyak
  kwkmmmkmmmkddkkmmmkwck
  kkkkkkkkkkkkkkkkkkkkkk`);

export default {
  'Ames':['Iowa State Campanile',campanile,'Beardshear Hall',beardshear,'town'],
  'Baltimore':['Bromo Seltzer Arts Tower',bromoTower,'National Aquarium',aquarium,'coast'],
  'Cambridge':['MIT Great Dome',greatDome,'Stata Center',stata,'metro'],
  'Carbondale':['Pulliam Hall',pulliam,'Old Illinois Central Depot',depot,'town'],
  'Chicago':['Willis Tower',willis,'Cloud Gate',cloudGate,'metro'],
  'Dallas':['Reunion Tower',reunionTower,'Old Red Courthouse',oldRed,'metro'],
  'Houston':['Space Center Houston',shuttleCarrier,'Astrodome',astrodome,'metro'],
  'Hunt Valley':['Hayfields mansion',hayfields,'Hunt Valley Light Rail',lightRail,'hills'],
  'Kirkland':['Peter Kirk Building',kirkBuilding,'Al Locke Pavilion',lockePavilion,'coast'],
  'Las Vegas':['The Strat tower',strat,'Welcome to Las Vegas sign',vegasSign,'desert'],
  'Little Rock':['Arkansas State Capitol',arkansasCapitol,'Clinton Presidential Center',clintonCenter,'metro'],
  'Londonderry':['Londonderry Presbyterian Church',presbyterian,'Morrison House Museum',morrisonHouse,'village'],
  'Madison':['Wisconsin State Capitol',wisconsinCapitol,'Monona Terrace',mononaTerrace,'town'],
  'Mead':['Mount Spokane Vista House',vistaHouse,'Quartz Mountain Fire Lookout',quartzLookout,'hills'],
  'Mesquite':['Mesquite Arena',mesquiteArena,'Florence Ranch Homestead',florenceRanch,'town'],
  'Minneapolis':['Foshay Tower',foshayTower,'Spoonbridge and Cherry',spoonbridge,'metro'],
  'New Haven':['Harkness Tower',harknessTower,'Ingalls Rink',yaleWhale,'town'],
  'Northlake':['St. John Vianney Church',vianneyChurch,'Northlake Public Library',northlakeLibrary,'town'],
  'Seattle':['Space Needle',spaceNeedle,'Pike Place Market',pikePlace,'coast']
};

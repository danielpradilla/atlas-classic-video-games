import asia from './city-art/asia.js';
import britain from './city-art/britain.js';
import california from './city-art/california.js';
import europe from './city-art/europe.js';
import usa from './city-art/usa.js';
import world from './city-art/world.js';
import newEurope from './city-art/new-europe.js';
import newWorld from './city-art/new-world.js';

const places={...asia,...california,...europe,...usa,...world};
export const townFor=g=>(g.country==='United Kingdom' ? britain : places)[g.city] ?? newEurope[g.city] ?? newWorld[g.city];
const palette={k:'#25313b',d:'#4e4954',m:'#88634e',n:'#bc7545',a:'#e3aa65',y:'#ffe28c',f:'#ffa02b',r:'#df442e',R:'#932e2e',w:'#fff7da',c:'#c4e3df',h:'#869da4',s:'#526d80',b:'#3475a5',t:'#238787',l:'#70c4ce',G:'#245441',g:'#48844a',L:'#96c75b',p:'#c76478',sand:'#e3c47c',grass:'#91c45a',lime:'#bfd867',water:'#56c5d0'};
const towns=new Map();

// Draw at native pixel resolution once. The browser scales the town with the map.
export function townCanvas(site) {
  if (towns.has(site)) return towns.get(site);
  const [name,main,,second,setting]=site;
  const canvas=document.createElement('canvas');
  canvas.width=56;
  canvas.height=66;
  canvas.className='town';
  canvas.setAttribute('aria-hidden','true');
  const ctx=canvas.getContext('2d');
  function rect(x,y,w,h,color) {
    ctx.fillStyle=palette[color];
    ctx.fillRect(x,y,w,h);
  }
  function sprite(rows,x,y) {
    const left=x-Math.floor(Math.max(...rows.map(row=>row.length))/2);
    rows.forEach((row,i)=>{
      for (let j=0;j<row.length;j++) if (row[j]!=='.' && row[j]!==' ') rect(left+j,y-rows.length+i,1,1,row[j]);
    });
  }
  const seaside=setting==='coast', dry=setting==='desert', rural=setting==='village';
  const seed=name.charCodeAt(0)+name.length;
  const lawn=dry?'sand':'grass';
  for (let y=0;y<26;y+=2) {
    const inset=Math.round(Math.abs(y-13)*.72);
    rect(inset,39+y,56-inset*2,2,dry?'m':'G');
    rect(inset,37+y,56-inset*2,2,lawn);
  }
  function tree(x,y) {
    rect(x-2,y,7,1,'g'); rect(x,y-4,2,4,'m');
    rect(x-2,y-7,6,5,'G');rect(x-1,y-9,4,8,'G');
    rect(x-2,y-6,5,3,'g');rect(x-1,y-8,3,4,'g');rect(x-1,y-7,2,2,'lime');
  }
  for (let x=5;x<53;x+=6) tree(x,41+x%3);
  if (setting==='hills') {
    for (const [x,h] of [[14,14],[26,22],[39,16]]) {
      for (let i=0;i<h;i++) {
        rect(x-i,30-h+i,2*i+1,1,'s');
        rect(x-i,30-h+i,i+1,1,'h');
        if(i<5) rect(x-i,30-h+i,i+2,1,'w');
      }
    }
  }
  function building(x,y,w,h,roof) {
    rect(x+1,y-1,w+2,3,dry?'n':'g');
    rect(x,y-h,w,h,'k');rect(x+1,y-h+1,w-2,h-2,'h');
    rect(x+1,y-h+1,w-4,h-2,h>14?'c':'w');
    for(let i=3;i<h-1;i+=4) for(let j=2;j<w-2;j+=3) rect(x+j,y-h+i,2,2,(i+j+seed)%5 ? 's':'y');
    if (h>14) {
      rect(x+2,y-h-2,w-5,2,'s');rect(x+w-4,y-h-5,1,5,'k');
      rect(x+1,y-h+1,w-2,1,'w');
    } else {
      rect(x-1,y-h+1,w+2,2,'k');rect(x,y-h-1,w,3,roof);
      rect(x+2,y-h-3,w-4,2,roof);rect(x+2,y-h-3,w-5,1,'y');
      rect(x+w-4,y-4,2,4,'m');
    }
  }
  if (!rural && setting!=='hills') {
    const heights=setting==='metro'||seaside ? [18,21,24,27,19] : [11,14,16,19,12];
    heights.forEach((h,i)=>building(6+i*9,37,8,h,'b'));
  }
  sprite(main,20,38);
  building(3,49,8,rural?12:17,'r');
  building(44,44,8,rural?10:16,'t');
  building(12,49,9,11,'b');
  sprite(second,36,50);
  building(19,54,10,11,'r');
  building(7,53,9,8,'t');
  tree(2,51);tree(52,51);tree(10,54);tree(46,50);
  if (seaside) {
    rect(6,54,44,6,'water');rect(11,60,34,3,'water');rect(15,63,26,2,'water');
    for(let x=9;x<46;x+=9) rect(x,56+x%4,5,1,'c');
    sprite(['....k....','...wk....','..wwkc...','.wwwkcc..','....k....','RrrrrrrrR','.kkkkkkk.'],36,62);
  } else {
    rect(4,55,48,4,'h');rect(5,59,46,1,'k');
    for(let x=7;x<=48;x+=7) rect(x,57,3,1,'w');
    rect(30,55,7,3,'r');rect(32,54,4,1,'R');
    rect(31,58,1,1,'k');rect(35,58,1,1,'k');
  }
  tree(7,59);tree(49,59);tree(17,62);tree(40,62);
  towns.set(site,canvas);
  return canvas;
}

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
  canvas.width=120;
  canvas.height=62;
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
  // Stepped, irregular edges keep the streets embedded in the terrain.
  for (const [x,y,w,h] of [[19,26,80,5],[11,30,95,6],[5,35,108,7],[2,41,116,6],[8,46,101,6],[16,52,84,4],[32,56,55,3]]) {
    rect(x,y+3,w,h,dry?'m':'G');
    rect(x,y+1,w,h,dry?'n':'g');
    rect(x,y,w,h,lawn);
  }
  function tree(x,y) {
    rect(x-2,y,7,1,'g'); rect(x,y-4,2,4,'m');
    rect(x-2,y-7,6,5,'G');rect(x-1,y-9,4,8,'G');
    rect(x-2,y-6,5,3,'g');rect(x-1,y-8,3,4,'g');rect(x-1,y-7,2,2,'lime');
  }
  if (setting==='hills') {
    for (const [x,h] of [[45,14],[57,22],[72,16],[85,10]]) {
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
  for(let i=0;i<14;i++) tree(15+i*7,33+(i*seed%5));
  if (!rural && setting!=='hills') {
    for (const x of [18,26,41,49,66,74,89,97]) building(x,34,8,(setting==='metro'?14:7)+(seed*x+x*3)%11,'b');
  }
  for (let i=0;i<8;i++) {
    rect(9+i,42+i,102-i*2,1,i===0||i===7?'w':'h');
    rect(54-i,28+i*4,11+i*2,4,'sand');
  }
  rect(18,37,77,5,'sand');rect(18,41,77,1,'m');
  building(9,41,10,9,'r');building(99,41,10,12,'t');
  sprite(main,34,40);
  sprite(second,86,40);
  tree(5,44);tree(20,43);tree(48,43);tree(73,42);tree(97,42);tree(113,44);
  if(seaside) {
    rect(18,49,85,5,'water');rect(32,54,55,4,'water');
    for(let i=0;i<8;i++)rect(22+i*10,50+i%3,6,1,'c');
    sprite(['....k....','...wk....','..wwkc...','.wwwkcc..','....k....','RrrrrrrrR','.kkkkkkk.'],83,55);
  } else {
    building(21,54,10,8,'t');building(84,55,11,8,'r');tree(16,54);tree(100,53);
  }
  for(const [x,y,color] of [[38,45,'r'],[75,48,'f']]) {
    rect(x,y-2,7,3,'k');rect(x+1,y-3,4,2,'b');rect(x,y-1,7,2,color);
    rect(x+1,y+1,1,1,'k');rect(x+5,y+1,1,1,'k');rect(x+1,y-3,2,1,'c');
  }
  tree(34,56);tree(42,57);tree(71,57);
  towns.set(site,canvas);
  return canvas;
}

// Natural Earth 1:50m. Decode the shared TopoJSON arcs once, in degrees.
export function terrain(canvas, {earth,climate,rivers}) {
  const {scale, translate} = earth.transform;
  const arcs = earth.arcs.map(arc => {
    let x = 0, y = 0;
    return arc.map(([dx, dy]) => [(x += dx)*scale[0]+translate[0], (y += dy)*scale[1]+translate[1]]);
  });
  const land = new Path2D(), borders = new Path2D();
  const coast = new Set();
  for (const polygon of earth.objects.land.geometries[0].arcs) {
    for (const ring of polygon) {
      const shape = new Path2D();
      let previous, offset = 0, wrap = 0;
      for (const ref of ring) {
        const index = ref < 0 ? ~ref : ref;
        coast.add(index);
        const arc = arcs[index];
        for (let n = 0; n < arc.length; n++) {
          const [lon,lat] = arc[ref < 0 ? arc.length-1-n : n];
          // Unroll coastlines across the date line, then draw both edges.
          if (previous === undefined) shape.moveTo(lon,lat);
          else {
            if (Math.abs(lon-previous)>180) {
              offset += lon<previous ? 360 : -360;
              if (offset) wrap = -offset;
            }
            shape.lineTo(lon+offset,lat);
          }
          previous = lon;
        }
      }
      shape.closePath();
      land.addPath(shape);
      if (wrap) land.addPath(shape, {e:wrap});
    }
  }
  arcs.forEach((arc, i) => {
    if (coast.has(i)) return;
    borders.moveTo(...arc[0]);
    for (const p of arc) borders.lineTo(...p);
  });
  const ctx = canvas.getContext('2d', {willReadFrequently:true});
  let field,edge;
  return ({w, h, x, y, sx, sy, zoom}) => {
    const px = w < 600 ? 2 : 3;
    const width = Math.ceil(w/px), height = Math.ceil(h/px);
    if (!field || canvas.width!==width || canvas.height!==height) {
      canvas.width=width;
      canvas.height=height;
      field=new Uint8Array(width*height);
      edge=new Uint8Array(width*height);
    } else ctx.clearRect(0,0,width,height);
    const dx = sx*width/w, dy = sy*height/h;
    const ox = width/2-x*dx, oy = height/2+y*dy;
    ctx.save();
    ctx.setTransform(dx,0,0,-dy,ox,oy);
    ctx.beginPath();
    ctx.rect(-180,-60,360,150);
    ctx.clip();
    ctx.fill(land, 'evenodd');
    ctx.restore();
    // The grayscale values are climate IDs. Interpolation would invent new climates.
    ctx.imageSmoothingEnabled=false;
    ctx.globalCompositeOperation='source-in';
    ctx.drawImage(climate,ox-180*dx,oy-90*dy,360*dx,180*dy);
    ctx.globalCompositeOperation='source-over';
    const image = ctx.getImageData(0,0,width,height);
    const pixels = new Uint32Array(image.data.buffer);
    // Distance from the shore in map pixels, for stepped shallows and sand.
    for (let i=0; i<pixels.length; i++) field[i] = pixels[i] >>> 24 >= 110 ? 1 : 0;
    for (let i=0; i<field.length; i++) {
      const a = i%width ? (field[i-1] === field[i] ? edge[i-1]+1 : 1) : 10;
      const b = i>=width ? (field[i-width] === field[i] ? edge[i-width]+1 : 1) : 10;
      edge[i] = Math.min(a,b,10);
    }
    for (let i=field.length-1; i>=0; i--) {
      const a = (i+1)%width ? (field[i+1] === field[i] ? edge[i+1]+1 : 1) : 10;
      const b = i+width<field.length ? (field[i+width] === field[i] ? edge[i+width]+1 : 1) : 10;
      const d = edge[i] = Math.min(edge[i],a,b);
      if (!field[i] && (d<=3 || d>=9)) {
        pixels[i]=d===1 ? sea[0] : d===2 ? sea[1] : d===3 ? sea[2] : sea[4];
        continue;
      }
      const u = i%width, v = Math.floor(i/width);
      const lon = (u-ox)/dx, lat = (oy-v)/dy;
      const n = Math.sin(lon*.45 + Math.sin(lat*.6)) + Math.cos(lat*.52 + Math.sin(lon*.31));
      if (!field[i]) {
        pixels[i] = d < 5+n*.45 ? sea[2] : d < 7+n*.8 ? sea[3] : sea[4];
        continue;
      }
      // Partially covered shore pixels can round one ID out of range after alpha blending.
      const zone = climates[Math.min(30,Math.max(1,image.data[i*4]))];
      const shade = n+hash(Math.floor(lon*dx),Math.floor(lat*dy))*.65;
      pixels[i] = zone.colors[d===1 ? 0 : d===2 ? 1 : shade<-.65 ? 2 : shade>1.4 ? 4 : 3];
    }
    drawRivers(rivers,pixels,field,width,height,ox,oy,dx/1000,dy/1000,zoom);
    ctx.putImageData(image,0,0);
    if (zoom > 1.35) {
      ctx.setTransform(dx,0,0,-dy,ox,oy);
      ctx.strokeStyle = '#35593270';
      ctx.lineWidth = .55/dx;
      ctx.stroke(borders);
      ctx.resetTransform();
    }
    function draw(name, u, v, size=1) {
      const art = sprites[name];
      const left = Math.round(u-art[0].length*size/2), top = Math.round(v-art.length*size/2);
      for (let row=0;row<art.length;row++) {
        for (let col=0;col<art[row].length;col++) {
          const color = palette[art[row][col]];
          if (!color) continue;
          const x=left+col*size, y=top+row*size;
          if (pixels[y*width+x]===river[0] && size===1) continue;
          ctx.fillStyle = color;
          ctx.fillRect(x,y,size,size);
        }
      }
    }
    // Anchor texture to the world, not to the viewport, while dragging.
    const shiftX = Math.floor(ox), shiftY = Math.floor(oy);
    for (let j=Math.floor(-oy/8);j<(height-oy)/8;j++) {
      for (let i=Math.floor(-ox/12);i<(width-ox)/12;i++) {
        const u = i*12+Math.floor(hash(i,j)*10)+shiftX;
        const v = j*8+Math.floor(hash(j,i)*7)+shiftY;
        if (u<0 || v<0 || u>=width || v>=height) continue;
        const k = v*width+u, r = hash(i+100,j+302);
        if (!field[k]) {
          if (edge[k]>5 && r<.52) draw(r<.07?'glint':r<.28?'wave':'ripple',u,v);
        } else if (edge[k]>3) {
          const zone = zonesByColor.get(pixels[k]);
          if (zone && r<zone.density) draw(r<zone.density*.36 ? zone.feature : zone.detail,u,v);
        }
      }
    }
    for (const [name,lon,lat] of landmarks) {
      const u = ox+lon*dx, v = oy-lat*dy;
      if (u < -25 || u > width+25 || v < -24 || v > height+24) continue;
      draw(name,u,v,zoom>3 && name==='peak' ? 2 : 1);
    }
  };
}

// Natural Earth coordinates are in thousandths of a degree. Rasterize directly
// on the terrain grid so even one-pixel tributaries stay crisp at every zoom.
function drawRivers(rivers,pixels,field,width,height,ox,oy,dx,dy,zoom) {
  const maxRank = zoom<1.6 ? 1 : zoom<3 ? 3 : zoom<7 ? 5 : zoom<14 ? 7 : 12;
  const left=-ox/dx, right=(width-ox)/dx, top=oy/dy, bottom=(oy-height)/dy;
  for (const [rank,west,south,east,north,line] of rivers) {
    if (rank>maxRank || west>right || east<left || north<bottom || south>top) continue;
    const wide = zoom>=5 && rank<=2 || zoom>=15 && rank<=5;
    let x=ox+line[0]*dx, y=oy-line[1]*dy;
    for (let i=2;i<line.length;i+=2) {
      const a=x, b=y;
      x=ox+line[i]*dx;
      y=oy-line[i+1]*dy;
      if (Math.max(a,x)<0 || Math.min(a,x)>=width || Math.max(b,y)<0 || Math.min(b,y)>=height) continue;
      const horizontal=Math.abs(x-a)>=Math.abs(y-b);
      const steps=Math.max(1,Math.ceil(horizontal ? Math.abs(x-a) : Math.abs(y-b)));
      for (let s=0;s<=steps;s++) {
        const u=Math.floor(a+(x-a)*s/steps), v=Math.floor(b+(y-b)*s/steps);
        if (u<0 || v<0 || u>=width || v>=height) continue;
        const k=v*width+u;
        if (!field[k]) continue;
        pixels[k]=river[0];
        if (wide && (horizontal ? v+1<height : u+1<width)) {
          const bank=k+(horizontal ? width : 1);
          if (field[bank] && pixels[bank]!==river[0]) pixels[bank]=river[1];
        }
      }
    }
  }
}

function hash(x,y) {
  let t = Math.imul(x,374761393)+Math.imul(y,668265263);
  t = Math.imul(t ^ (t >>> 13),1274126177);
  return ((t ^ (t >>> 16)) >>> 0) / 4294967296;
}
function colors(...values) {
  return values.map(n => (0xff000000 | ((n&255)<<16) | (n&0xff00) | (n>>16)) >>> 0);
}
const sea = colors(0x235c68,0xb7f3e5,0x71dacc,0x58c9cf,0x4ab4d5);
const river = colors(0x207fa9,0x57cde4);
function zone(colors,feature,detail,density) {
  return {colors,feature,detail,density};
}
const jungle = zone(colors(0xffe399,0x8ac973,0x399764,0x50ac68,0x67bd68),'canopy','grove',.94);
const savanna = zone(colors(0xffe399,0xdacd74,0xc0b756,0xd5c761,0xe2d474),'acacia','straw',.65);
const desert = zone(colors(0xffeb9c,0xf1ce77,0xeab864,0xf5c873,0xfada86),'dune','sand',.58);
const steppe = zone(colors(0xffe399,0xd5c27c,0xb8b364,0xcac378,0xdcd387),'scrub','straw',.66);
const mediterranean = zone(colors(0xffe399,0xd3d479,0x96ad52,0xaec460,0xc5d16b),'cypress','scrub',.65);
const humid = zone(colors(0xffe399,0xb3d678,0x67ac54,0x7fc65b,0x9bd16a),'grove','tuft',.84);
const temperate = zone(colors(0xffe399,0xd3d479,0x79b858,0x93c963,0xa7d16b),'oak','tuft',.82);
const continental = zone(colors(0xffe399,0xbcd584,0x6daa62,0x85bf71,0x9dcd7e),'fir','grove',.62);
const boreal = zone(colors(0xe3e3a9,0x9bca9a,0x589b79,0x71b28b,0x85bd93),'fir','spruce',.8);
const tundra = zone(colors(0xe0f3db,0xb7d8c6,0x91b8ab,0xa9cdc1,0xc0ded0),'rock','lichen',.55);
const ice = zone(colors(0xe0f3db,0xb7dfda,0xbce5dc,0xd4edda,0xf0f6db),'crag','frost',.48);
// Beck et al. Köppen–Geiger classes, in order Af–Aw, BWh–BSk, Csa–Cfc, Dsa–Dfd, ET–EF.
const climates = [null,jungle,jungle,savanna,desert,desert,steppe,steppe,
  mediterranean,mediterranean,mediterranean,humid,humid,temperate,humid,temperate,temperate,
  continental,continental,boreal,boreal,continental,continental,boreal,boreal,
  continental,continental,boreal,boreal,tundra,ice];
const zonesByColor = new Map();
for (const z of new Set(climates.slice(1))) for (const color of z.colors) zonesByColor.set(color,z);
const palette = {
  g:'#468849', G:'#286142',l:'#a6dc66',t:'#306f48',b:'#92623d',d:'#d59c51',y:'#ffea98',
  w:'#fffae5',c:'#bdecdf',r:'#85d9e3',s:'#349ec3',B:'#205e72',m:'#806344',M:'#b88850',
  k:'#354835',a:'#dab272',p:'#f0442d',R:'#b63222',o:'#704124',f:'#f9ac36',h:'#589391',
  i:'#283848',u:'#3181a6',v:'#266489',z:'#98d5d4',e:'#784545',n:'#c68143'
};
const sprites = {
  wave:['..rr....r.','.r..rrrr..','..ssssss..'], ripple:['..rrr.','ss....'], glint:['..c..','..w..','cwwwc','..w..','..c..'],
  tuft:['g.g.','.g..'], grove:['.g..g.','glgglg','tggtgg','.tttt.'],
  fir:['..G....','.GlG.G.','.GgGGgG','GggGggG','GGGGGGG','..b..b.'],
  dune:['..yy...','.yaay..','dddddd.'],
  sand:['.y..','d..d'],
  straw:['y.y.','.a.a'],
  scrub:['..g..','.gl.g','ttgtg'],
  acacia:['.gggg..','gllgggg','ttttttt','..b.b..','...b...','..mbm..'],
  oak:['..gg..','.gllg.','glgggg','tggggt','.tttt.','..bb..'],
  cypress:['.G...','GlG.G','GgG.G','GtG.G','.b..b'],
  canopy:['..GG...','.GllGG.','GlggglG','GggGggG','.GGGGG.','..b.b..','.tgggt.'],
  spruce:['..G..','.hGh.','.GtG.','hGGGh','..m..'],
  rock:['..c.','.hhs','hBBB'],
  lichen:['h.h.','.z.h'],
  crag:['..w..','.wwc.','wwccz','zzzzh'],
  frost:['.ww..','z..zc'],
  peak:['.....k.......','....kwk......','...kwwck..k..','..kwcwcMkkwk.','..kawMMmkwck.','.kaMaMmkawMMk','kaMMmmkaMMmmk','gttgttttgtggg'],
  palm:['.GG..GG.','GlgGGglG','..gGgg..','.G.b.GG.','...b....','...bb...','..gggg..'],
  pyramid:['...b.......','..byb...b..','.byynb.byb.','byyynnbynnb','ddddddddddd'],
  boat:['.......i.........','.......iRRppp....','.......ipppp.....','......wi.........','.....wwi.w.......','....wwwi.ww......','...wwwci.www.....','..wwwcci.wwww....','.wwwccci.wwccc...','.......i.........','oobbbbbbbbbbbbboo','.onnfnnnfnnnfno..','..oooooooooooo...','rrssrrrrrrssrrr..','...sssssssssss...'],
  whale:['......r..r...........','.....c.rr.c..........','.......r.............','.......c.............','....BBBBBBB......BB.BB','..BBuuuuuuuB.....BuvuB','.BuzzuuuuuuuB.....BvB.','BuuuuuuuuuuuuBBBBBuvB.','BuuuiuuuuuuuuuuvvvvB..','BuuuuuuuuvvvuuvvvBB...','.BcccuuuvvvvcccBB.....','..BBBBcccccccBB.......','rrrrrrBBBBBBBrrrrr....','..sssssssssssssss.....'],
  island:['.....G...GG......','...GGgG.GlgG.....','..GlggGGggggG....','..g..GGb.G..g....','....G..b..G......','...G...nb..G.....','........b........','........bb..gg...','....gg..nbgglg...','..gyyyyyyyyyyyg..','.yyyyyyyyyyyyyyy.','rrrdddddddddddrrr','...sssssssssss...'],
  cloud:['.....cccc........','....cwwwwc.......','...cwwwwwwc.cc...','.ccwwwwwwwwcwwc..','cwwwwwwwwwwwwwwc.','cccccccccccccccc.','.zzzzzzzzzzzzzz..'],
  birds:['B...B.....',' .B.B..B..B','..B....BB.']
};
const landmarks = [
  ['peak',-145,62],['peak',-129,57],['peak',-119,50],['peak',-111,42],['peak',-106,35],['peak',-100,22],
  ['peak',-75,1],['peak',-74,-12],['peak',-67,-21],['peak',-70,-31],['peak',-71,-42],
  ['peak',9,46],['peak',16,64],['peak',43,42],['peak',60,58],['peak',69,36],['peak',80,32],['peak',89,29],['peak',99,32],['peak',105,49],['peak',124,58],['peak',151,62],
  ['peak',-4,32],['peak',38,9],['peak',29,-28],['peak',147,-29],['peak',170,-44],['pyramid',25,24],
  ['palm',-61,-7],['palm',-48,-15],['palm',21,-3],['palm',104,12],['palm',115,-2],
  ['boat',-32,-25],['whale',-139,-27],['birds',-129,-14],['island',74,-12],['boat',161,9],['birds',156,19],
  ['cloud',-158,23],['cloud',-41,33],['cloud',56,-44],['cloud',-101,-50],['cloud',170,-20]
];

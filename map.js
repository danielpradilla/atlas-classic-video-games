import {terrain} from './terrain.js';
import {townCanvas,townFor} from './town.js';

const byId = id => document.getElementById(id);
const map = byId('map'), hint = byId('hint');
const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
const world = {x: 0, y: 12, zoom: 1};
const maxZoom=32768;
const oceans = [['PACIFIC',-143,2],['ATLANTIC',-36,6],['INDIAN',74,-30]];
const regions = [['CANADA',-103,60],['BRAZIL',-53,-6],['RUSSIA',88,61],['CHINA',105,35],['AUSTRALIA',134,-24],['INDIA',78,21],['ALGERIA',2,27],['MEXICO',-103,23]];

// Repeatedly merge the nearest markers. Weighted centers keep big cities stable
// when a nearby release is added and split naturally as the map is magnified.
function clusters(games, sx, sy, gap) {
  const groups = [];
  for (const g of games) {
    const same = groups.find(c => c.lat === g.lat && c.lon === g.lon);
    if (same) same.games.push(g);
    else groups.push({lat:g.lat, lon:g.lon, games:[g]});
  }
  for (;;) {
    let best = gap*gap, left, right;
    for (let i=0; i<groups.length; i++) {
      const a = groups[i];
      for (let j=i+1; j<groups.length; j++) {
        const b = groups[j];
        const d = ((a.lon-b.lon)*sx)**2 + ((a.lat-b.lat)*sy)**2;
        if (d<best) { best=d; left=i; right=j; }
      }
    }
    if (left === undefined) return groups;
    const a = groups[left], b = groups[right];
    const weight = b.games.length / (a.games.length+b.games.length);
    a.lon += weight*(b.lon-a.lon);
    a.lat += weight*(b.lat-a.lat);
    a.games.push(...b.games);
    groups.splice(right,1);
  }
}

export function createMap(geography, select, explore, onBounds, showImage) {
  const canvas=map.querySelector('canvas');
  const paint=terrain(canvas,geography);
  let settling;
  const hover = matchMedia('(any-hover: hover)');
  let hideHint;
  hint.onpointerenter = () => clearTimeout(hideHint);
  hint.onpointerleave = () => { hint.hidden=true; };
  let games = [], current, fresh, groups, frame, lastCamera, inView = [], collaborations;
  const view = {...world};
  const selector=byId('select-area'), layer=byId('selection'), box=byId('selection-box'), help=byId('select-help');
  let anchor, cursor, firstPress;
  function selecting(active) {
    layer.hidden=help.hidden=!active;
    box.hidden=hint.hidden=true;
    anchor=null;
    selector.setAttribute('aria-pressed',active);
    if (!active) return;
    cursor=[view.w/2,view.h/2];
    help.textContent='Drag a box or tap two corners';
    if (selector.matches(':focus-visible')) {
      help.textContent='Arrow keys to move · Enter to set each corner · Esc to cancel';
      outline(cursor);
    }
  }
  function outline(point) {
    cursor=point;
    const [x,y]=anchor || point;
    box.hidden=false;
    box.style.cssText=`left:${Math.min(x,point[0])}px;top:${Math.min(y,point[1])}px;width:${Math.abs(x-point[0])}px;height:${Math.abs(y-point[1])}px`;
  }
  function corner() {
    if (!anchor) {
      anchor=cursor;
      help.textContent='Choose the opposite corner';
      return;
    }
    const [x,y]=anchor, [u,v]=cursor;
    const items=[];
    const left=Math.min(x,u), right=Math.max(x,u), top=Math.min(y,v), bottom=Math.max(y,v);
    for (const group of groups) {
      if (group.u>=left && group.u<=right && group.v>=top && group.v<=bottom) items.push(...group.games);
    }
    if (!items.length) {
      anchor=null;
      box.hidden=true;
      help.textContent='No markers inside. Try another area.';
      return;
    }
    selecting(false);
    select(items,'Selected area');
  }
  selector.onclick=()=>selecting(layer.hidden);
  selector.onkeydown=e=>{
    if (layer.hidden) return;
    if (e.key==='Enter' || e.key===' ') corner();
    else if (e.key.startsWith('Arrow')) {
      const step=e.shiftKey ? 40 : 8;
      outline([clamp(cursor[0]+step*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),0,view.w),
        clamp(cursor[1]+step*((e.key==='ArrowDown')-(e.key==='ArrowUp')),0,view.h)]);
    } else return;
    e.preventDefault();
  };
  document.addEventListener('keydown',e=>{
    if (e.key==='Escape' && !layer.hidden) {
      e.stopPropagation();
      selecting(false);
    }
  },true);
  function point(e) {
    const rect=layer.getBoundingClientRect();
    return [clamp(e.clientX-rect.left,0,rect.width),clamp(e.clientY-rect.top,0,rect.height)];
  }
  layer.onpointerdown=e=>{
    if (!e.isPrimary || e.button!==0) return;
    e.preventDefault();
    e.stopPropagation();
    layer.setPointerCapture(e.pointerId);
    outline(point(e));
    firstPress=!anchor;
    if (firstPress) corner();
  };
  layer.onpointermove=e=>{
    if (e.isPrimary && anchor) outline(point(e));
  };
  layer.onpointerup=e=>{
    if (!anchor || !layer.hasPointerCapture(e.pointerId)) return;
    outline(point(e));
    if (!firstPress || Math.hypot(anchor[0]-cursor[0],anchor[1]-cursor[1])>=5) corner();
  };
  layer.onpointercancel=()=>selecting(false);
  layer.ondblclick=e=>e.stopPropagation();
  function draw() {
    frame = 0;
    if (!layer.hidden) selecting(false);
    hint.hidden = true;
    const w = map.clientWidth, h = map.clientHeight;
    const {zoom} = view;
    const sx = w/368 * zoom, sy = Math.min(h/154 * zoom, sx*1.93);
    if (sx!==view.sx || sy!==view.sy) groups = null;
    Object.assign(view, {w,h,sx,sy});
    const xmax = Math.max(0,184 - w/(2*sx));
    const ymax = Math.max(0,77 - h/(2*sy));
    view.x = clamp(view.x,-xmax,xmax);
    view.y = clamp(view.y,world.y-ymax,world.y+ymax);
    const {x,y} = view;
    // Reproject the last raster while it still covers the screen. Pins stay at native size.
    const ratio=zoom/lastCamera?.zoom;
    const tx=(lastCamera?.x-x)*sx, ty=(y-lastCamera?.y)*sy;
    if (settling && ratio>1 && ratio<=4 && w===lastCamera.w && h===lastCamera.h &&
        Math.abs(tx)<=w*(ratio-1)/2+.01 && Math.abs(ty)<=h*(ratio-1)/2+.01) {
      canvas.style.transform=`translate(${tx}px,${ty}px) scale(${ratio})`;
    } else {
      canvas.style.transform='';
      if (!lastCamera || ['x','y','w','h','zoom'].some(k => lastCamera[k]!==view[k])) {
        paint(view);
        lastCamera = {...view};
      }
    }
    byId('zoom-in').disabled = zoom>=maxZoom;
    byId('zoom-out').disabled = zoom<=1;
    const project = (lon,lat) => [Math.round(w/2+(lon-x)*sx), Math.round(h/2+(y-lat)*sy)];
    const routes=byId('connections');
    const paths=[];
    for (const g of current ? [current] : collaborations ? games : []) {
      const [u,v]=project(g.lon,g.lat);
      for (const c of g.routes) {
        const [a,b]=project(c.lon,c.lat);
        const bend=Math.min(60,Math.hypot(u-a,v-b)*.28);
        paths.push(`<path d="M${u} ${v} Q${(u+a)/2} ${(v+b)/2-bend} ${a} ${b}"/><circle cx="${a}" cy="${b}" r="6"/>`);
        if (current) {
          const labelX=clamp(a,75,w-75);
          paths.push(`<text x="${labelX}" y="${b>h-35?b-15:b+24}">${c.city}</text>`);
        }
      }
    }
    if (paths.length || routes.childElementCount) routes.innerHTML=paths.join('');
    const small = w<620;
    // Clip before clustering so a coin at the edge counts only games in the list.
    const points = games.filter(g => Math.abs(g.lon-x)*sx<=w/2 && Math.abs(g.lat-y)*sy<=h/2);
    if (points.length!==inView.length || points.some((g,i)=>g!==inView[i])) {
      inView = points;
      groups = null;
    }
    groups ??= clusters(inView, sx, sy, small ? 44 : 56);
    if (!settling) onBounds(inView);
    const markers = document.createDocumentFragment(), occupied = [], candidates = [];
    const towns=[];
    for (const group of groups) {
      const [u,v]=project(group.lon,group.lat);
      group.u=u;
      group.v=group.games.length===1 ? v-14 : v;
    }
    const scale=Math.min(3,w/72,(h-22)/84,1.5+zoom/12);
    if (!paths.length && zoom>=7 && scale>=.85) {
      const halfWidth=28*scale+10, halfHeight=34*scale;
      const distance=g=>Math.hypot(g.u-w/2,g.v-h/2);
      for (const group of [...groups].sort((a,b)=>distance(a)-distance(b))) {
        const {u,v,games:list}=group;
        if (u<halfWidth*.65 || w-u<halfWidth*.65 || v<halfHeight*.6 || h-v<halfHeight*.6) continue;
        if (!list.every(g=>g.city===list[0].city && g.country===list[0].country)) continue;
        if (groups.some(g=>g!==group && Math.abs(g.u-u)<halfWidth+24 && Math.abs(g.v-v)<halfHeight+28)) continue;
        if (towns.some(g=>townFor(g.games[0])===townFor(list[0]) || (Math.abs(g.u-u)<2*halfWidth && Math.abs(g.v-v)<2*halfHeight+32))) continue;
        towns.push(group);
        occupied.push([u,v,halfWidth,halfHeight+30]);
      }
    }
    const focused = document.activeElement?.dataset.game;
    let refocus;
    const labels = document.createDocumentFragment();
    const fits = (u,v,half) => u>half && u<w-half && v>16 && v<h-16 &&
      !occupied.some(([a,b,r,t]) => Math.abs(u-a)<r+half && Math.abs(v-b)<t+9);
    for (const group of groups) {
      const list = group.games, count = list.length;
      const single = count===1, game = list[0];
      const u=group.u, v=group.v+(single ? 14 : 0);
      const cities = [...new Set(list.map(g => g.city))];
      const countries = [...new Set(list.map(g => g.country))];
      const local = cities.length===1 || (zoom>1.3 && cities.length<=3);
      let name = local ? cities.join(' · ') : countries.join(' · ');
      if (!local && countries.length>3) name = group.lon>90 ? 'East Asia' : 'Europe';
      const text = single ? game.title : `${count} games · ${name}`;
      const documented = list.filter(g=>g.documented).length;
      const sub = single ? `${game.city} · ${game.year} · ${documented?'Documented city':'Approximate location'}` :
        `${documented} documented · ${count-documented} approximate · ${cities.length===1?'View games':'Zoom in'}`;
      const marker = document.createElement('button');
      marker.className = 'marker plain';
      marker.dataset.game = game.id;
      marker.dataset.games = list.map(g=>g.id).join(' ');
      if (focused && list.some(g=>String(g.id)===focused)) refocus=marker;
      marker.classList.toggle('current',list.includes(current));
      marker.classList.toggle('fresh',!!fresh && list.some(g=>g.year===fresh));
      const size = single ? 28 : Math.round((small ? 28 : 33)+Math.min(18,Math.sqrt(count)*3));
      marker.style.cssText = `left:${u}px;top:${v}px;--size:${size}px`;
      marker.setAttribute('aria-label',`${text}, ${sub}`);
      const badge = document.createElement('span');
      badge.className = single ? (documented?'pin':'pin approx') : 'coin';
      if (!single) badge.textContent = count;
      marker.append(badge);
      marker.onpointerenter = e => { if(hover.matches && e.pointerType==='mouse') showHint(); };
      marker.onfocus = () => { if (marker.matches(':focus-visible')) showHint(); };
      function showHint() {
        clearTimeout(hideHint);
        const detail = document.createElement('small');
        detail.textContent = sub;
        const strip = document.createElement('div');
        const samples = count>3 ? list.filter(g=>g.milestone).slice(0,3) : list;
        if (count>3) for (const g of [list[0],list[Math.floor(count/2)],list[count-1]]) {
          if (samples.length<3 && !samples.includes(g)) samples.push(g);
        }
        for (const g of samples) {
          if (!g.image) continue;
          const button = document.createElement('button');
          button.className = 'plain enlarge';
          button.onclick = () => showImage(g,list);
          button.setAttribute('aria-haspopup','dialog');
          const image = new Image();
          image.alt = `Enlarge ${g.title} image`;
          image.src = g.image[0];
          button.append(image);
          strip.append(button);
        }
        hint.replaceChildren(strip,text,detail);
        hint.hidden = false;
        const top = v-hint.offsetHeight-40;
        hint.style.top = `${clamp(top<8?v+30:top,6,h-hint.offsetHeight-6)}px`;
        hint.style.left = `${clamp(u-hint.offsetWidth/2,8,w-hint.offsetWidth-(small?8:70))}px`;
      }
      marker.onpointerleave = () => {
        hideHint=setTimeout(()=>{hint.hidden=true;},220);
      };
      marker.onblur = e => { if (!hint.contains(e.relatedTarget)) hint.hidden=true; };
      marker.onclick = () => select(list, name);
      occupied.push([u,single?v-14:v,size/2+4,size/2+3]);
      markers.append(marker);
      if (towns.includes(group)) {
        const site=townFor(game), art=townCanvas(site);
        marker.style.setProperty('--town-width',`${Math.round(art.width*scale)}px`);
        const caption=document.createElement('b');
        caption.textContent=game.city;
        caption.style.top=`calc(50% + ${Math.ceil(25*scale)}px)`;
        marker.prepend(art);
        marker.append(caption);
        continue;
      }
      if (zoom>1.3 || groups.length<=4 || (single && !small)) {
        const label = local ? name : countries.length===1 ? game.country : '';
        if (label) candidates.push({marker,name:label,u,labelY:v+(single?14:size/2+12)});
      }
    }
    for (const {marker,name,u,labelY} of candidates) {
      const half = name.length*3.6+3;
      if (!fits(u,labelY,half)) continue;
      const b = document.createElement('b');
      b.textContent = name;
      marker.append(b);
      occupied.push([u,labelY,half,8]);
    }
    for (const [label,lon,lat] of zoom<1.6 ? oceans : regions) {
      const [u,v] = project(lon,lat);
      if (!fits(u,v,label.length*(small?3.5:5.5))) continue;
      const span = document.createElement('span');
      if (zoom>=1.6) span.className='land';
      span.style.cssText = `left:${u}px;top:${v}px`;
      span.textContent = label;
      labels.append(span);
    }
    byId('labels').replaceChildren(labels);
    byId('markers').replaceChildren(markers);
    if (focused!==undefined) (refocus || map).focus({preventScroll:true});
    fresh = null;
  }
  function queue() { if (!frame) frame=requestAnimationFrame(draw); }
  function zoomAt(factor, u=0, v=0) {
    const next = clamp(view.zoom*factor,1,maxZoom);
    if (next===view.zoom) return;
    explore();
    // Several trackpad events can arrive before the next animation frame.
    const shift=1/view.zoom-1/next;
    view.x+=u*shift*368/view.w;
    view.y-=v*shift/Math.min(view.h/154,view.w/368*1.93);
    view.zoom=next;
    clearTimeout(settling);
    settling=setTimeout(()=>{settling=null;queue();},85);
    queue();
  }
  function restore({x,y,zoom}) { Object.assign(view,{x,y,zoom:clamp(zoom,1,maxZoom)}); queue(); }
  function home() { restore(world); }
  byId('home').onclick = () => { explore(); home(); };
  byId('zoom-in').onclick = () => zoomAt(2);
  byId('zoom-out').onclick = () => zoomAt(.5);
  map.onkeydown = e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key==='+' || e.key==='=') zoomAt(2);
    else if (e.key==='-') zoomAt(.5);
    else if (e.key==='Home') byId('home').click();
    else if (e.key.startsWith('Arrow')) {
      if (view.zoom>1) explore();
      view.x += ((e.key==='ArrowRight')-(e.key==='ArrowLeft'))*75/view.sx;
      view.y += ((e.key==='ArrowUp')-(e.key==='ArrowDown'))*75/view.sy;
      queue();
    } else return;
    e.preventDefault();
  };
  function local(clientX,clientY) {
    const rect=map.getBoundingClientRect();
    return [clientX-rect.left-rect.width/2,clientY-rect.top-rect.height/2];
  }
  map.addEventListener('wheel',e => {
    e.preventDefault();
    zoomAt(Math.exp(-clamp(e.deltaY*(e.deltaMode?16:1),-200,200)*.006), ...local(e.clientX,e.clientY));
  },{passive:false});
  map.ondblclick = e => { if(!e.target.closest('button')) zoomAt(2,...local(e.clientX,e.clientY)); };
  const pointers = new Map();
  let dragged = false;
  function gesture() {
    const [a,b=a] = pointers.values();
    return [(a[0]+b[0])/2,(a[1]+b[1])/2, Math.hypot(a[0]-b[0],a[1]-b[1])];
  }
  map.onpointerdown = e => {
    if (e.button!==0) return;
    if (!pointers.size) dragged=false;
    pointers.set(e.pointerId,local(e.clientX,e.clientY));
    e.target.setPointerCapture(e.pointerId);
  };
  map.onpointermove = e => {
    if (!pointers.has(e.pointerId)) return;
    const [u,v,d] = gesture();
    const p = local(e.clientX,e.clientY), prev = pointers.get(e.pointerId);
    if (!dragged && Math.hypot(p[0]-prev[0],p[1]-prev[1])<4) return;
    if (!dragged) {
      for (const id of pointers.keys()) map.setPointerCapture(id);
      if (view.zoom>1) explore();
    }
    dragged=true;
    map.classList.add('moving');
    pointers.set(e.pointerId,p);
    const [a,b,r] = gesture();
    view.x -= (a-u)/view.sx;
    view.y += (b-v)/view.sy;
    if (d && r) zoomAt(r/d,a,b);
    queue();
  };
  map.onpointerup = map.onpointercancel = e => {
    pointers.delete(e.pointerId);
    if(!pointers.size) map.classList.remove('moving');
  };
  map.addEventListener('click',e=>{ if (dragged && e.detail) e.stopPropagation(); },true);
  new ResizeObserver(()=>{
    if (view.w!==map.clientWidth || view.h!==map.clientHeight) queue();
  }).observe(map);
  return {
    home, restore,
    highlight(id) {
      map.querySelector('.preview')?.classList.remove('preview');
      if (id!=null) map.querySelector(`[data-games~="${id}"]`)?.classList.add('preview');
    },
    camera: () => ({x:view.x,y:view.y,zoom:view.zoom}),
    fit(points) {
      if (!points.length) return home();
      const lons=points.map(g=>g.lon), lats=points.map(g=>g.lat);
      const west=Math.min(...lons), east=Math.max(...lons);
      const south=Math.min(...lats), north=Math.max(...lats);
      view.x=(east+west)/2;
      view.y=(north+south)/2;
      if (!points.every(g=>g.city===points[0].city && g.country===points[0].country)) {
        view.zoom=clamp(Math.min(218/(east-west),80/(north-south)),1,maxZoom);
      } else {
        // Leave room for the landmark silhouettes even in dense metro areas.
        const sx=map.clientWidth/368, sy=Math.min(map.clientHeight/154,sx*1.93);
        view.zoom=Math.max(view.zoom,12);
        for (const g of games) {
          if (g.city===points[0].city && g.country===points[0].country) continue;
          const spacing=Math.max(Math.abs(g.lon-view.x)*sx/216,Math.abs(g.lat-view.y)*sy/144);
          view.zoom=clamp(1/spacing,view.zoom,maxZoom);
        }
      }
      queue();
    },
    show(list,selected,year,showRoutes) {
      collaborations=showRoutes;
      if (games!==list) groups=null;
      games=list;
      current=selected;
      fresh=year;
      queue();
    }
  };
}

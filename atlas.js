import {createMap} from './map.js';
import {bindExplore,describe,matches,systems} from './explore.js';

const $ = id => document.getElementById(id);
const asset = path => new URL(path,import.meta.url).href;
const attribution = g => g.documented ? 'Documented city' : 'Approximate location';
const creditFor = (g,name) => g.people.find(c=>c.person===name);
const workSite = (g,name) => g.routes.find(c=>c.person===name) || g;
const creators=new Map();
let scenes,portraits;
const query = $('query'), content = $('content'), range = $('year');
const normalize = text => text.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[^a-z0-9\p{Letter}]+/gu,'');
const count = n => `${n} game${n===1?'':'s'}`;
const mapped = g => g.city && Number.isFinite(g.lat) && Number.isFinite(g.lon) && Math.abs(g.lat)<=90 && Math.abs(g.lon)<=180;
const place = g => `${g.city}, ${g.country}`;
const milestones = [
  [1970,'Conway’s Game of Life','Cellular patterns evolve without a player.'],
  [1972,'Pong','A two-player table tennis cabinet draws crowds in California.'],
  [1976,'Colossal Cave Adventure','Typed commands open a cave to explore.'],
  [1978,'Space Invaders','A wave of Japanese arcade shooters begins.'],
  [1980,'Pac-Man','A maze chase gives each pursuer a distinct behavior.'],
  [1984,'Tetris','Alexey Pajitnov builds a falling-block puzzle in Moscow.'],
  [1986,'The Legend of Zelda','A saved adventure lets players return to an open world.'],
  [1989,'SimCity','City planning becomes a game with no final level.'],
  [1991,'Street Fighter II','Distinct fighting styles turn arcades into head-to-head competitions.'],
  [1993,'DOOM','Players link PCs for networked deathmatches.'],
  [1996,'Super Mario 64','An analog stick gives players fine control in three dimensions.'],
  [1999,'Homeworld','A fleet moves and fights in three dimensions.']
];
const position = y => `${(y-1970)*100/29}%`;
let atlas, games, visible, timer, through=1999, feature='', selected, page, milestone;
let filters={}, events;
const stack=[];
const playMode=()=>feature==='play' || feature==='pick';

function icon(name) {
  return `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
}
function link(url,label,style='',name='') {
  return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="${style}"${name ? ` aria-label="${name.replaceAll('"','&quot;')}"` : ''}>${label}${style ? icon('external') : ''}</a>`;
}
function emulator(platform) {
  if (platform.includes('BBC Micro')) return ['JSBeeb','https://bbc.xania.org/'];
  if (platform.includes('MSX')) return ['WebMSX','https://webmsx.org/'];
  if (platform==='ZX Spectrum') return ['JSSpeccy','https://jsspeccy.zxdemo.org/'];
  if (/Apple II(?!GS)/i.test(platform)) return ['Apple ][js','https://www.scullinsteel.com/apple2/'];
  if (/Macintosh/.test(platform)) return ['Infinite Mac','https://infinitemac.org/'];
  if (/Amiga|Commodore (64|VIC)|Arcade|PlayStation|Game Boy|Nintendo|Family Computer|Famicom|Atari (2600|Jaguar)|Sega (Mega|Saturn|Mark)/i.test(platform)) return ['EmulatorJS','https://demo.emulatorjs.org/'];
  if (/\bDOS\b/.test(platform)) return ['DOS.Zone Studio','https://dos.zone/studio/'];
}
function textButton(action,label) {
  return `<button class="plain text" data-action="${action}">${label}</button>`;
}
function wikipedia(g) {
  const article=g.wiki || (g.source.includes('.wikipedia.org/wiki/') && g.source);
  return article ? link(article,'Wikipedia') :
    link(`https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(g.title)}`,'Search Wikipedia');
}
function thumbnail(g,large=false) {
  if (!g.image) return '';
  const [src,,label]=g.image;
  return `<button class="plain enlarge" data-image="${g.id}" aria-haspopup="dialog" aria-label="Enlarge ${g.title.replaceAll('"','&quot;')} image">
    <img class="shot" src="${src}" alt="${label}" loading="${large?'eager':'lazy'}" decoding="async">
    ${large ? icon('fit') : ''}
  </button>`;
}
function sizeImage() {
  const viewer=$('viewer'), image=viewer.querySelector('img');
  if (!viewer.open || !image.naturalWidth) return;
  const {naturalWidth:w,naturalHeight:h}=image;
  const available=innerHeight*.92-viewer.querySelector('.panel-head').offsetHeight-$('image-nav').offsetHeight;
  const fit=Math.min(innerWidth*.92/w,available/h);
  // Whole device pixels keep fine lines and lettering even on high-density screens.
  const scale=Math.floor(fit*devicePixelRatio);
  const sharp=image.classList.contains('pixels') && scale>=devicePixelRatio;
  image.style.width=`${w*(sharp ? scale/devicePixelRatio : Math.min(2,fit))}px`;
  image.style.imageRendering=sharp ? 'pixelated' : 'auto';
}
function showImage(game,hotspot) {
  pause();
  const viewer=$('viewer');
  const list=page?.items ?? stack.at(-1)?.items;
  const source=hotspot?.length>1 ? byYear(hotspot) : list?.includes(game) ? list : visible.includes(game) ? visible : [game];
  const items=source.filter(g=>g.image);
  let index=items.indexOf(game);
  function step(delta) {
    index=(index+delta+items.length)%items.length;
    renderImage(items[index],index,items.length);
  }
  $('image-nav').hidden=items.length<2;
  $('prev-image').onclick=()=>step(-1);
  $('next-image').onclick=()=>step(1);
  viewer.onkeydown=e=>{
    if (e.altKey || e.ctrlKey || e.metaKey || items.length<2) return;
    if (e.key!=='ArrowLeft' && e.key!=='ArrowRight') return;
    e.preventDefault();
    step(e.key==='ArrowRight' ? 1 : -1);
  };
  viewer.onclose=()=>{
    const current=items[index];
    if (hotspot || current===game) return;
    if (page.step!=null) moveTo(page.items.indexOf(current));
    else if (selected) open({game:current},false);
    else content.querySelector(`[data-image="${current.id}"]`)?.focus();
  };
  renderImage(game,index,items.length);
  viewer.showModal();
  sizeImage();
}
function renderImage(g,index,total) {
  const image=$('viewer').querySelector('img');
  const [src,source,label,license]=g.image;
  $('image-position').textContent=`${index+1} / ${total}`;
  $('image-title').textContent=g.title;
  $('image-links').innerHTML=`<div>${g.year} · ${g.person}${g.age ? ` · Age: ${g.age}` : ''}</div>
    ${g.play ? link(g.play,'Play','',`Play ${g.title}: ${g.edition}`)+' · ' : ''}${wikipedia(g)} · ${link(source,label)}${license?' · '+link(license,'License'):''}`;
  image.alt=`${g.title} · ${label}`;
  image.classList.toggle('pixels',/screenshot|gameplay|pattern/i.test(label) && !label.includes('printout'));
  image.style.width='';
  image.src=src;
  if (image.complete) sizeImage();
}
function detail(g) {
  const emu=emulator(g.platform);
  const report=new URLSearchParams({title:`${g.title} (${g.year}): `,body:`${document.querySelector('[rel=canonical]').href}#${new URLSearchParams({game:g.title})}\n\nWhat is incorrect or broken?\n\nSuggested correction and source (or browser and player URL):\n`});
  const model=g.model==='Unknown'?'Model not established':g.model;
  const team=g.team || (g.credits.length ? `${g.credits.length+1} people listed here, not a full team count` : 'Not documented');
  return `<h2>${g.title}</h2><div class="game-links">${wikipedia(g)}<span class="meta">${g.year} · Original: ${g.platform}</span></div>
    ${thumbnail(g,true)}
    <div class="credit">${textButton('person',g.person)} <small>${g.role}</small></div>
    <dl class="authorship">
      <div><dt>${g.age ? link(g.ageSource||g.source,'Age at release','','Age source for '+g.person) : 'Age at release'}</dt><dd>${g.age || 'Not documented'}</dd></div>
      <div><dt>${g.team ? link(g.teamSource||g.source,'Team size','','Team size source for '+g.title) : 'Credits'} · ${model}</dt><dd>${team}</dd></div>
    </dl>
    ${g.play ? `<div class="edition">${link(g.play,icon('pad')+'Play now','action play')}<span class="fine">${g.edition}</span></div>` : ''}
    ${g.check ? `<p class="fine"><strong>${g.check.verified?'Input tested':'Not confirmed'}:</strong> ${g.check.note}</p>`:''}
    ${g.alternate ? `<p class="fine">${link(g.alternate.play,'Another edition')} · ${g.alternate.edition}</p>` : ''}
    ${g.credits.length ? `<details class="contributors" ${g.routes.length?'open':''}><summary>Other credits · ${g.credits.length}</summary>${g.credits.map(c=>`<div class="credit">${textButton('person',c.person)} <small>${link(c.source||g.source,c.role)}${c.city ? ` · ${place(c)}` : ''}</small></div>${c.basis ? `<p class="fine">${c.basis}</p>`:''}`).join('')}</details>`:''}
    <div class="credit">${g.studio==='Independent'?'Independent':textButton('studio',g.studio)} <small>Developer</small></div>
    <div class="credit">${textButton('city',place(g))}<small>${attribution(g)}</small></div>
    <h3 class="reason">Why it’s here · ${g.criterion}</h3>
    <p>${g.note}</p>
    <div class="actions">
      ${g.store ? link(g.store,'View store','action gold') : ''}
      ${emu ? `<p class="fine">Have a game file? Open ${link(emu[1],emu[0])} and load your own copy. Hardware support varies by edition.</p>` : ''}
      ${!emu && !g.play && !g.store ? '<p class="fine">No browser edition or purchase link confirmed.</p>' : ''}
    </div>
    ${g.basis ? `<p class="basis">${g.basis}</p>` : ''}
    <div class="sources">${link(g.source,'Game history')}${g.geo && g.source!==g.geo ? link(g.geo,'Location source') : ''}
      ${g.image ? link(g.image[1],g.image[2])+(g.image[3]?link(g.image[3],'Image license'):'') : g.artSource?link(g.artSource,'View original image at source'):''}
      ${g.review ? link('https://dadgum.com/giantlist/','Giant List')+textButton('review',`Home computer picks · #${g.review}`) : ''}
      ${link(`https://github.com/danielpradilla/atlas-classic-video-games/issues/new?${report}`,'Report an error or broken link')}</div>`;
}
function locations(cities,oneCountry) {
  if (cities.size<2) return '';
  const links=[...cities.keys()].sort().map(name=>{
    const {game,n}=cities.get(name);
    return `<button class="plain text" data-place="${game.id}" aria-label="${name}">${oneCountry?game.city:name} <b>${n}</b></button>`;
  }).join('');
  const choices=`<div class="city-links">${links}</div>`;
  return cities.size<=6 ? choices : `<details class="locations"><summary>Explore ${cities.size} locations</summary>${choices}</details>`;
}
function career(items) {
  const years=new Map();
  for (const g of items) if (!years.has(g.year)) years.set(g.year,g.id);
  return `<nav class="career" aria-label="Career timeline">${[...years].map(([year,id])=>`<button class="plain" data-jump="${id}">${year}</button>`).join('')}</nav>`;
}
function profile(name,items) {
  const p=portraits[name];
  const partners=new Map();
  for (const g of items) for (const {person} of g.people) {
    if (person!==name) partners.set(person,(partners.get(person)||0)+1);
  }
  const colleagues=[...partners].sort((a,b)=>b[1]-a[1]).map(([person,n])=>`${textButton('person',person)} (${n})`).join(' · ');
  return `${p?`<div class="profile"><img src="${asset(p.src)}" alt="${name}"><small>Photo: ${link(p.source,p.author)} · ${link(p.licenseUrl,p.license)} · resized</small></div>`:''}
    ${items.length>1?`<button class="gold action" data-action="follow">${icon('route')}Follow career</button>${career(items)}`:''}
    ${colleagues?`<details class="contributors"><summary>Worked with · ${partners.size}</summary><p class="fine">${colleagues}</p></details>`:''}`;
}
function tourStop({creator,scene,items,step}) {
  const g=items[step], stop=scene?.stops[step], site=workSite(g,creator);
  return `<div class="meta">${creator||scene.title} · ${step+1} / ${items.length}</div>
    <div class="steps"><button data-action="prev" aria-label="Previous stop" ${step===0?'disabled':''}>${icon('arrow')}</button>
      <button data-action="auto" class="gold">${timer?'Pause':step===items.length-1?'Replay':'Auto-play'}</button>
      <button data-action="next" aria-label="Next stop" ${step===items.length-1?'disabled':''}>${icon('arrow')}</button></div>
    <h2>${g.title}</h2><div class="game-links">${wikipedia(g)} <span class="meta">${g.year} · ${site.city}, ${site.country}</span></div>
    ${thumbnail(g,true)}
    ${creator?`<p>${textButton('person',creator)} · ${creditFor(g,creator).role}</p><p class="fine">${site===g?attribution(g):site.basis||'Contributor location'} · ${g.platform}</p><p>${g.note}</p>`:
       `<p>${textButton('person',g.person)} · ${g.platform}</p><p>${stop.note} ${link(stop.source,'Source')}</p>`}
    <button class="action" data-id="${g.id}">Game file</button>${g.play?link(g.play,'Play','action play'):''}`;
}
function listing({title,items,area,live,creator}) {
  const cities = new Map();
  if (area || live) for (const game of items) {
    const name=place(game);
    if (!cities.has(name)) cities.set(name,{game,n:0});
    cities.get(name).n++;
  }
  const oneCountry=items.length && items.every(g=>g.country===items[0].country);
  if (live) title=cities.size===1 ? place(items[0]) : oneCountry ? items[0].country : '';
  const summary=describe(filters);
  return `${title ? `<h2>${title}</h2>` : ''}${summary && !creator?`<button class="plain text summary" data-action="filters">${summary}</button>`:''}
    <div class="meta">${count(items.length)} ${creator?'by original release · full atlas':`through ${through}`}</div>
    ${creator?profile(creator,items):''}
    ${!items.length ? live && visible.length ? '<p>No games here. Zoom out or move the map.</p>' : '<p>No matches through this year. Try a later year or clear the filters.</p>' : ''}
    ${locations(cities,oneCountry)}
    ${!feature && !query.value && items===visible ? `<div class="fine">${textButton('review','Home computer picks')} · ${textButton('play','Play in browser')}</div><br>`:''}
    ${items.map(g=>{
      const credit=creator ? `${creditFor(g,creator).role} · ${g.platform}` : feature==='pick' ? `${g.person}${g.age?` · Age: ${g.age}`:''}` : `${g.person} · ${g.city}`;
      const edition=creator ? place(workSite(g,creator)) : feature==='pick' ? `${g.pick} · ${g.check?.verified?'Input tested':'Unconfirmed'}` : (feature==='play'||filters.play) && g.edition;
      const entry=`<div class="entry" data-id="${g.id}">${thumbnail(g)}<button class="plain game-title" data-id="${g.id}"><span>${g.title} <time${g.year===through?' aria-current="date"':''}>${g.year}</time><small>${credit}</small>${edition ? `<small>${edition}</small>` : ''}</span></button></div>`;
      return g.play ? `<div class="launch-row">${entry}${link(g.play,'Play','action play',`Play ${g.title}`)}</div>` : entry;
    }).join('')}`;
}
function renderPanel() {
  const playIndex=playMode() && page.items===visible;
  $('context').hidden=playIndex;
  $('play-filter').hidden=!playIndex;
  if (playIndex) for (const button of $('play-filter').children) {
    button.setAttribute('aria-pressed',button.dataset.action===feature);
  }
  $('context').textContent=page.caption || (selected ? 'Game file' : 'Game index');
  $('back').hidden=page.live===true;
  $('panel-toggle').hidden=!page.live;
  if (page.live) $('view-count').textContent=page.items.length;
  content.innerHTML=page.step!=null ? tourStop(page) : selected ? detail(selected) : listing(page);
  content.scrollTop=page.scroll||0;
  const inIndex=!selected && !page.group && !page.area && !page.live;
  $('browse').hidden=inIndex;
  if (!inIndex) {
    $('count').textContent=`Full index · ${visible.length}`;
    $('browse').title=`Browse ${count(visible.length)} across all locations`;
  }
}
function explore() {
  if (timer) pause();
  if (page.live) return;
  viewport();
  displayYear(through);
  atlas.show(visible,null,undefined,filters.routes);
}
function viewport(follow=false) {
  stack.length=0;
  selected=null;
  page={live:true,caption:'Games in view',follow};
}
function updateViewport(items) {
  clearTimeout(syncTimer);
  syncTimer=setTimeout(syncLink,130);
  if (!page?.live || page.items===items) return;
  const previous=page.items;
  page.items=items;
  if (previous?.length===items.length && items.every((g,i)=>g===previous[i])) return;
  page.scroll=0;
  renderPanel();
  if (page.follow) revealYear();
  page.follow=false;
}
function open(next,remember=true) {
  pause();
  if (remember && (page.items || page.game)) stack.push({...page,scroll:content.scrollTop,camera:atlas.camera()});
  page=next;
  selected=page.game;
  if (page.step!=null) return moveTo(page.step);
  renderPanel();
  displayYear(through);
  const shown=selected ? [selected] : page.items;
  if (page.camera) atlas.restore(page.camera);
  else if (page.creator) atlas.fit(shown.flatMap(g=>[g,workSite(g,page.creator)]));
  else if (selected?.routes.length) atlas.fit([selected,...selected.routes]);
  else if (selected || page.group || page.area) atlas.fit(shown);
  else atlas.home();
  atlas.show(page.live || page.area || (selected && !selected.routes.length && visible.includes(selected)) ? visible : shown,selected,undefined,filters.routes||!!page.creator);
  if (document.activeElement!==query) content.focus({preventScroll:true});
}
function indexPage() {
  const title = query.value ? 'Search results' : feature==='review' ? 'Home computer picks' : playMode() || describe(filters) ? '' : 'All games';
  return {title,items:visible};
}
function browse() {
  stack.length=0;
  open(indexPage(),false);
}
function revealYear() {
  const first=content.querySelector('time[aria-current]')?.closest('.entry');
  if (first) content.scrollTop=first.getBoundingClientRect().top-content.getBoundingClientRect().top;
}
function filter(fresh) {
  const text=query.value.trim();
  const terms=text.split(/\s+/).map(normalize).filter(Boolean);
  const scoped=!!(feature || text || describe(filters));
  const all=games.filter(g => matches(g,filters) && (!feature || g[feature]) && (!text || terms.length && terms.every(term=>{
    if (term==='uk') return g.country==='United Kingdom';
    if (term==='usa') return g.country==='United States';
    return g.search.includes(term);
  })));
  visible=all.filter(g=>g.year<=through);
  if (terms.length) {
    const phrase=normalize(text);
    const rank=g=>g.key===phrase ? 0 : g.key.startsWith(phrase) ? 1 : g.key.includes(phrase) ? 2 : 3;
    visible.sort((a,b)=>rank(a)-rank(b));
  }
  $('playable').setAttribute('aria-pressed',playMode()||!!filters.play);
  $('filter-button').setAttribute('aria-pressed',!!describe(filters));
  $('reset').hidden=!scoped;
  $('random').disabled=!visible.some(canLaunch);
  $('random').title=$('random').disabled?'No input-tested edition in this selection':'Play a random input-tested edition in a new tab';
  updateStory(scoped ? all : null);
  atlas.show(visible,selected,fresh,filters.routes);
}
function applyFilters(choice) {
  pause();
  filters=choice;
  feature=query.value='';
  selected=null;
  atlas.home();
  time(filters.decade ? Number(filters.decade)+9 : 1999);
  browse();
}
function setFilter(key) {
  if (key==='pick' || key==='review') filters={};
  delete filters.play;
  feature=key;
  query.value='';
  atlas.home();
  filter();
  browse();
}
function reset() {
  pause();
  const year=filters.decade ? 1999 : through;
  filters={};
  feature=query.value='';
  if (!page.live) atlas.home();
  time(year,false);
}
// Catalog IDs preserve year and title order after spatial clustering.
const byYear=items=>items.slice().sort((a,b)=>a.id-b.id);
function select(items,name) {
  if (selected===items[0] && items.length===1) return;
  if (page?.area && page.items.length===items.length && items.every(g=>page.items.includes(g))) return;
  if (items.length===1) open({game:games[items[0].id]});
  else open({title:name,caption:'Games in this area',items:byYear(items),area:true});
}
const canLaunch=g=>g.play && g.check?.verified;
function showCreator(creator) {
  open({title:creator,creator,caption:'Career timeline',items:creators.get(creator),group:true});
}
function moveTo(step) {
  page.step=step;
  const game=page.items[step], site=workSite(game,page.creator);
  if (step===page.items.length-1) pause();
  const focus=content.contains(document.activeElement) && document.activeElement.dataset.action;
  page.scroll=0;
  renderPanel();
  const active=focus && content.querySelector(`[data-action="${focus}"]:enabled`);
  (active||content).focus({preventScroll:true});
  displayYear(game.year);
  const marker=site===game?game:{...game,city:site.city,country:site.country,lat:site.lat,lon:site.lon,documented:!!site.documented,routes:[]};
  atlas.home();
  atlas.show([marker],marker,game.year);
  atlas.fit([marker,...marker.routes]);
}
function startTour({creator,scene},step=0,auto=false) {
  const items=scene ? scene.stops.map(stop=>games.find(g=>g.title===stop.game)) : creators.get(creator);
  open({creator,scene,items,group:true,caption:scene?'Scene tour':'Career tour',step:step>=0 && step<items.length?step:0});
  if (auto && !matchMedia('(prefers-reduced-motion: reduce)').matches) runTour();
}
function runTour() {
  if (page.step===page.items.length-1) moveTo(0);
  timer=setInterval(()=>moveTo(page.step+1),6500);
  content.querySelector('[data-action="auto"]').textContent='Pause';
}
function bindGuide() {
  const guide=$('guide'), people=$('people');
  $('tours').onclick=()=>{
    pause();
    if (!people.length) {
      people.add(new Option('All credited names…',''));
      for (const name of [...creators.keys()].sort((a,b)=>a.localeCompare(b))) people.add(new Option(`${name} (${creators.get(name).length})`,name));
      $('scenes').innerHTML=scenes.map((scene,i)=>`<button class="plain" data-scene="${i}"><strong>${scene.title} · ${scene.stops.length}</strong><small>${scene.description}</small></button>`).join('');
      $('profiles').innerHTML=Object.entries(portraits).map(([name,p])=>`<button class="plain"><img loading="lazy" src="${asset(p.src)}" alt="">${name}</button>`).join('');
    }
    people.value='';
    guide.showModal();
    guide.querySelector('.options').scrollTop=0;
  };
  $('close-guide').onclick=()=>guide.close();
  people.onchange=()=>{if (people.value) {guide.close();showCreator(people.value);}};
  $('profiles').onclick=e=>{
    const button=e.target.closest('button');
    if (button) {guide.close();showCreator(button.textContent);}
  };
  $('scenes').onclick=e=>{
    const button=e.target.closest('button');
    if (button) {guide.close();startTour({scene:scenes[button.dataset.scene]});}
  };
  $('routes').onclick=()=>{guide.close();applyFilters({routes:true});};
}
let syncTimer;
function syncLink() {
  const p=new URLSearchParams();
  if (selected) p.set('game',selected.title);
  else if (page.creator) p.set('creator',page.creator);
  else if (page.scene) p.set('scene',page.scene.id);
  else {
    if (query.value) p.set('q',query.value);
    if (feature) p.set('list',feature);
    if (through!==1999) p.set('year',through);
    for (const [key,value] of Object.entries(filters)) if (value) p.set(key,value);
    if (page.items===visible && !page.live) p.set('index',1);
    if (page.group || page.area) p.set('games',page.items.map(g=>g.id).join(','));
    const {x,y,zoom}=atlas.camera();
    if (zoom>1) p.set('map',[x,y,zoom].map(n=>Number(n.toFixed(6))).join(','));
  }
  if (page.step!=null) p.set('stop',page.step+1);
  const hash=p.size?'#'+p:'';
  if (location.hash!==hash) history.replaceState(null,'',location.pathname+location.search+hash);
}
function restoreLink() {
  pause();
  const p=new URLSearchParams(location.hash.slice(1));
  const game=games.find(g=>g.title===p.get('game')), creator=p.get('creator'), scene=scenes.find(s=>s.id===p.get('scene'));
  const step=Number(p.get('stop'))-1;
  filters={};
  for (const field of $('choices').elements) {
    if (!field.name) continue;
    const value=p.get(field.name);
    if (!value) continue;
    if (field.type==='checkbox') filters[field.name]=true;
    else if (field.type==='radio'?field.value===value:[...field.options].some(o=>o.value===value)) filters[field.name]=value;
  }
  feature=['play','pick','review'].includes(p.get('list'))?p.get('list'):'';
  query.value=p.get('q')||'';
  const year=Number(p.get('year'));
  atlas.home();
  time(Number.isInteger(year) && year>=1970 && year<=1999?year:1999,false);
  if (game) return open({game},false);
  if (scene || (creators.get(creator)?.length>1 && p.has('stop'))) return startTour({scene,creator:scene?null:creator},Number.isInteger(step)?step:0);
  if (creators.has(creator)) return showCreator(creator);
  if (p.has('index') || (p.size===1 && feature)) return browse();
  if (p.has('games')) {
    const ids=new Set(p.get('games').split(','));
    const items=visible.filter(g=>ids.has(String(g.id)));
    if (items.length) open({items,area:true,caption:'Selected games'},false);
  }
  const coords=p.get('map')?.split(',').map(Number);
  if (coords?.length===3 && coords.every(Number.isFinite)) {
    const [x,y,zoom]=coords;
    atlas.restore({x,y,zoom});
  }
}
function bindSharing() {
  window.addEventListener('hashchange',restoreLink);
  let hide;
  $('share').onclick=async()=>{
    pause();
    syncLink();
    try {
      await navigator.clipboard.writeText(location.href);
      $('copied').textContent='Link copied';
      clearTimeout(hide);
      hide=setTimeout(()=>$('copied').textContent='',1800);
    } catch { window.prompt('Copy this link',location.href); }
  };
}
function bindIndex() {
  $('browse').onclick=browse;
  $('panel-toggle').onclick=({currentTarget:button})=>{
    button.setAttribute('aria-expanded',button.getAttribute('aria-expanded')!=='true');
  };
  const exploreTools=bindExplore(games,applyFilters);
  $('filter-button').onclick=()=>{pause();exploreTools.filters({...filters,play:playMode() || filters.play});};
  $('coverage-button').onclick=()=>{pause();exploreTools.coverage(filters.decade);};
  $('select-area').addEventListener('click',pause);
  const compact=matchMedia('(max-width: 480px), (min-width: 871px) and (max-width: 1370px), (orientation:landscape) and (max-height:540px)');
  const placeholder=query.placeholder;
  function sizeSearch() { query.placeholder=compact.matches ? 'Search atlas' : placeholder; }
  compact.onchange=sizeSearch;
  sizeSearch();
  $('about').onclick=()=>{ pause(); $('about-dialog').showModal(); };
  $('dismiss').onclick=()=>$('about-dialog').close();
  $('viewer').querySelector('img').onload=sizeImage;
  window.addEventListener('resize',sizeImage);
  $('viewer').onclick=e=>{
    if (e.target===e.currentTarget || e.target.closest('#close-image,img')) $('viewer').close();
  };
  $('back').onclick=()=>stack.length ? open(stack.pop(),false) : explore();
  $('reset').onclick=reset;
  $('playable').onclick=()=>{
    if ((playMode() || filters.play) && page?.items===visible) return setFilter('');
    setFilter('play');
  };
  $('play-filter').onclick=e=>{
    const action=e.target.dataset.action;
    if (!action || action===feature) return;
    const follow=through<1999 || content.scrollTop+content.clientHeight>=content.scrollHeight-1;
    setFilter(action);
    if (follow) revealYear();
    e.target.focus({preventScroll:true});
  };
  $('random').onclick=()=>{
    const choices=visible.filter(canLaunch);
    if (choices.length>1 && choices.includes(selected)) choices.splice(choices.indexOf(selected),1);
    const game=choices[Math.floor(Math.random()*choices.length)];
    window.open(game.play,'_blank','noopener,noreferrer');
    open({game});
  };
  query.oninput=()=>{
    pause();
    if (!query.value && !describe(filters) && !feature) return reset();
    if (feature==='pick') feature='play';
    atlas.home();
    filter();
    browse();
  };
  query.onkeydown=e=>{
    if (e.key==='Enter' && visible.length) {
      e.preventDefault();
      query.blur();
      open({game:visible[0]});
    }
  };
  document.addEventListener('keydown',e=>{
    if (document.querySelector('dialog[open]')) return;
    if (e.key==='Escape') {
      e.preventDefault();
      if (document.activeElement===query) {reset();query.blur();}
      else if (!page.live) $('back').click();
      else reset();
    }
    if (e.key==='/' && document.activeElement!==query && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();query.focus();query.select();
    }
  });
  function highlight(e) {
    atlas.highlight(e.target.closest('.entry')?.dataset.id);
  }
  content.onpointerover=content.onfocusin=highlight;
  content.onpointerleave=content.onfocusout=()=>atlas.highlight();
  content.onclick=e=>{
    const button=e.target.closest('button');
    if (!button) return;
    const {id,action,place:cityId,image}=button.dataset;
    if (action==='filters') return $('filter-button').click();
    if (button.dataset.jump) {
      const row=content.querySelector(`.game-title[data-id="${button.dataset.jump}"]`);
      row.focus({preventScroll:true});
      row.scrollIntoView({block:'center'});
      return;
    }
    if (action==='person') return showCreator(button.textContent);
    if (action==='follow') return startTour(page,0,true);
    if (action==='auto') return timer?pause():runTour();
    if (action==='next'||action==='prev') {
      pause();
      return moveTo(page.step+(action==='next'?1:-1));
    }
    if (image!=null) return showImage(games[image]);
    if (id!=null) return open({game:games[id]});
    if (cityId!=null) {
      const title=place(games[cityId]);
      return open({title,caption:'Location',items:page.items.filter(g=>place(g)===title),group:true});
    }
    if (action==='review'||action==='play') return setFilter(action);
    const name=action==='city' ? place(selected) : selected[action];
    const scope=visible.includes(selected) ? visible : games;
    const items=byYear(scope.filter(g=>(action==='city' ? place(g) : g[action])===name));
    open({title:name,caption:action==='city'?'Location':'Studio',items,group:true});
  };
}
function pause() {
  if (page?.step!=null) {
    const play=content.querySelector('[data-action="auto"]');
    if (play) play.textContent=page.step===page.items.length-1?'Replay':'Auto-play';
  }
  clearInterval(timer);
  timer=null;
  $('run').setAttribute('aria-label','Play timeline');
  $('run').title='Play timeline';
  $('run').innerHTML=playSymbol;
}
const playSymbol=$('run').innerHTML;
function displayYear(year) {
  range.value=year;
  $('date').value=year;
  document.querySelector('.rail').style.setProperty('--progress',position(year));
  for (const flag of $('flags').children) flag.classList.toggle('future',Number(flag.dataset.year)>year);
  const stop=page?.items?.[page.step];
  showStory(stop ? [stop.year,stop.title,place(workSite(stop,page.creator))] : milestone);
}
function time(year,follow=!!page) {
  through=year;
  const keepIndex=follow && (playMode() || page.items===visible);
  viewport(follow);
  filter(year);
  if (keepIndex) {
    page=indexPage();
    renderPanel();
    revealYear();
  }
}
function updateStory(selection) {
  const next=selection ? [...Map.groupBy(selection,g=>g.year)].map(([year,list])=>[year,list[0].title,`${count(list.length)} · ${list[0].person}`]) : milestones;
  if (!events || next.length!==events.length || next.some((e,i)=>e[1]!==events[i][1] || e[2]!==events[i][2])) {
    events=next;
    $('flags').classList.toggle('filtered',!!selection);
    $('flags').innerHTML=events.map(([y,title,copy])=>`<button class="plain" data-year="${y}" style="left:${position(y)}" aria-label="${y}: ${title.replaceAll('\"','&quot;')}" title="${y} · ${(title+': '+copy).replaceAll('\"','&quot;')}"><svg viewBox="0 0 22 24" aria-hidden="true"><use href="#flag"/></svg></button>`).join('');
  }
  $('run').disabled=$('previous').disabled=$('next').disabled=!events.length;
  $('previous').setAttribute('aria-label',selection?'Previous release year':'Previous milestone');
  $('next').setAttribute('aria-label',selection?'Next release year':'Next milestone');
  const release=selection ? selection.findLast(g=>g.year<=through) : games.find(g=>g.year===through);
  const event=events.find(([y])=>y===through);
  milestone=event ?? (release && [release.year,release.title,`${release.person} · ${place(release)}`]);
  displayYear(through);
}
function showStory(story) {
  $('story').disabled=!story;
  if (!story) {
    $('story').textContent=events.length?`First release: ${events[0][0]}`:'No matching releases';
    $('story').title='';
    return;
  }
  const [y,title,copy]=story;
  $('story').innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#star"/></svg><span><time>${y}</time> <strong>${title}</strong><span class="extra"> · ${copy}</span></span>`;
  $('story').title=`Open ${title}`;
}
function jump(year) {
  pause();
  atlas.home();
  time(year);
}
function bindTime() {
  for(let y=1970;y<=1999;y++) {
    const span=document.createElement('span');
    span.style.left=position(y);
    if (y%5===0 || y===1999) span.textContent=y;
    $('ticks').append(span);
  }
  $('flags').onclick=e=>{
    const button=e.target.closest('button');
    if (button) jump(+button.dataset.year);
  };
  $('previous').onclick=()=>jump((events.findLast(([y])=>y<range.valueAsNumber)||events.at(-1))[0]);
  $('next').onclick=()=>jump((events.find(([y])=>y>range.valueAsNumber)||events[0])[0]);
  $('story').onclick=()=>open({game:page.items?.[page.step] || games.find(g=>g.title===milestone[1])});
  range.oninput=()=>jump(Number(range.value));
  $('run').onclick=()=>{
    if (page.step!=null) jump(page.items[page.step].year);
    if(timer) return pause();
    if (!events.length) return;
    const years=$('flags').classList.contains('filtered') ? events.map(e=>e[0]) : Array.from({length:30},(_,i)=>1970+i);
    let at=years.findIndex(y=>y>through);
    if (at<0) at=0;
    atlas.home();
    time(years[at]);
    if (at===years.length-1) return;
    $('run').setAttribute('aria-label','Pause timeline');
    $('run').title='Pause timeline';
    $('run').innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h5v18H5zm9 0h5v18h-5z"/></svg>';
    timer=setInterval(()=>{
      time(years[++at]);
      if(at===years.length-1) pause();
    },1350);
  };
}
async function load(file) {
  const response=await fetch(asset(`${file}.json`));
  if(!response.ok) throw new Error(`${file}: ${response.status}`);
  return response.json();
}
async function init() {
  const climate=new Image();
  climate.src=asset('data/climate.png');
  const [,workplaces,checks,tours,photos,earth,rivers,images,authorship,...catalogs]=await Promise.all([
    climate.decode(),load('data/workplaces'),load('data/checks'),load('data/scenes'),load('data/portraits'),
    ...['data/earth','data/rivers','images/index','data/authorship','data/america','data/review','data/japan','data/europe','data/world','data/atari','data/commodore','data/apple','data/sixteen','data/micros','data/regions'].map(load)
  ]);
  scenes=tours;
  portraits=photos;
  const documented=new Set(workplaces);
  games=catalogs.flatMap(catalog=>catalog.filter(mapped)).sort((a,b)=>a.year-b.year || a.title.localeCompare(b.title));
  games.forEach((g,id)=>{
    g.id=id;
    g.image=images[g.title];
    if (g.image?.[0]) g.image[0]=asset(g.image[0]);
    else if (g.image) {
      g.artSource=g.image[1];
      g.image=null;
    }
    Object.assign(g,authorship[g.title]);
    g.documented=documented.has(g.title);
    g.check=checks[g.title];
    g.key=normalize(g.title);
    g.systems=systems(g.platform);
    g.credits??=[];
    g.people=[{person:g.person,role:g.role},...g.credits];
    for (const name of new Set(g.people.map(c=>c.person))) {
      if (!creators.has(name)) creators.set(name,[]);
      creators.get(name).push(g);
    }
    g.routes=g.credits.filter(c=>mapped(c) && place(c)!==place(g));
    g.search=[g.key,...g.people.flatMap(c=>[c.person,c.role,c.city,c.country]),g.studio,g.platform,...g.systems,String(g.year),g.city,g.country,g.model,g.criterion].filter(Boolean).map(normalize).join(' ');
  });
  const picks=games.filter(g=>g.pick);
  if (picks.length!==30 || picks.some((g,i)=>g.year!==1970+i || !canLaunch(g))) {
    throw new Error('Each year needs one input-tested browser edition.');
  }
  for (const [year,title] of milestones) {
    const game=games.find(g=>g.year===year && g.title===title);
    if (!game) throw new Error(`Unmatched milestone: ${title}`);
    game.milestone=true;
  }
  $('scope').textContent=`${games.length} games across ${new Set(games.map(place)).size} locations in ${new Set(games.map(g=>g.country)).size} countries. ${new Set(games.flatMap(g=>g.people.map(c=>c.person))).size} credited names. ${games.filter(g=>g.play).length} games have a browser edition.`;
  atlas=createMap({earth,rivers,climate},select,explore,updateViewport,showImage);
  bindIndex();
  bindTime();
  bindGuide();
  bindSharing();
  restoreLink();
}
init().catch(error=>{
  console.error(error);
  $('count').textContent='Atlas unavailable';
  $('message').textContent='The atlas could not load. Check your connection and reload the page.';
  $('message').hidden=false;
});

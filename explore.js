const $=id=>document.getElementById(id);
const unique=values=>[...new Set(values)].sort((a,b)=>a.localeCompare(b));
const aliases={
  'Atari 8-bit computers':'Atari 8-bit','Atari 8-bit family':'Atari 8-bit','Apple IIGS':'Apple IIgs',
  'Family Computer':'NES / Famicom','Nintendo Entertainment System':'NES / Famicom','Super Nintendo Entertainment System':'Super NES','Super Famicom':'Super NES',
  'MS-DOS':'DOS','IBM PC':'DOS','Sega Mark III / Master System':'Master System','Sega Mega Drive / Genesis':'Mega Drive',
  'HP 2100 minicomputer (teletype)':'HP 2100','BASIC on a time-sharing computer':'Time-sharing','DEC PDP-10':'PDP-10',
  'Arcade (Neo Geo MVS)':'Arcade','Commodore Amiga':'Amiga','Sinclair ZX81 and compatible computers':'ZX81'
};
export function systems(platform) {
  return [...new Set(platform.split(/, (?:and )?| and (?!compatible)/).filter(s=>s!=='other home computers').map(s=>aliases[s]||s))];
}
const colors={'Commodore 64':'#8972d4','Amiga':'#4ba4cd','Atari ST':'#32ae96','Atari 8-bit':'#bd8252','Apple II':'#91c858','ZX Spectrum':'#3887d9','DOS':'#3679c9','Amstrad CPC':'#52b483','BBC Micro':'#f17454','Macintosh':'#97aab0'};
function machine(name) {
  const color=colors[name]||'#e3b15b';
  const shape=name==='Arcade' ? '<path d="M4 0h12v5h-1v6h2v3h-1v4H4v-4H3v-3h2V5H4z"/><path fill="#d4341e" d="M5 1h10v2H5zm0 12h10v4H5z"/><path fill="#9fd6e6" d="M6 5h8v5H6z"/><path fill="#f6b62b" d="M4 11h3v1H4zm9 0h3v1h-3z"/>' :
  /^(Atari (2600|5200|7800|Jaguar)|PlayStation|NES|Super NES|Family|Game Boy|Nintendo|Sega|Mega Drive|Master System|Color TV)/.test(name) ? '<path d="M3 5h14v1h1v2h1v6h-1v1h-4v-1h-1v-2H7v2H6v1H2v-1H1V8h1V6h1z"/><path fill="#ead8ad" d="M3 7h14v6h-2v-2H5v2H3z"/><path d="M5 7h1v4H5zM4 8h3v2H4z"/><path fill="#d4341e" d="M12 9h2v2h-2zm2-2h2v2h-2z"/>' :
  `<path d="M3 1h14v11h-2v1h3v1h1v3H1v-3h1v-1h3v-1H3z"/><path fill="#ead8ad" d="M4 2h12v9H4zM3 14h14v2H3z"/><path d="M5 3h10v7H5zM4 14h12v1H4z"/><path fill="${color}" d="M6 4h8v5H6z"/><path fill="#fff" d="M7 5h2v1H7zm0 1h1v1H7z"/><path fill="#d4341e" d="M14 10h2v1h-2z"/>`;
  return `<svg class="hardware" aria-hidden="true" viewBox="0 0 20 18" shape-rendering="crispEdges">${shape}</svg>`;
}
export function matches(g,f) {
  return (!f.system || g.systems.includes(f.system)) && (!f.model || g.model===f.model) &&
    (!f.country || g.country===f.country) && (!f.criterion || g.criterion===f.criterion) &&
    (!f.decade || g.year>=+f.decade && g.year<+f.decade+10) && (!f.routes || g.routes.length) && (!f.play || g.play);
}
export function describe(f) {
  return [f.system,f.model,f.criterion,f.country,f.decade && f.decade+'s',f.routes && 'Collaborations',f.play && 'Playable'].filter(Boolean).join(' · ');
}
export function bindExplore(games,apply) {
  const dialog=$('filters'), form=$('choices'), coverage=$('coverage');
  const platforms=unique(games.flatMap(g=>g.systems));
  const countries=unique(games.map(g=>g.country));
  const totals=new Map(platforms.map(name=>[name,games.filter(g=>g.systems.includes(name)).length]));
  platforms.sort((a,b)=>totals.get(b)-totals.get(a));
  const tiles=['',...platforms].map((p,i)=>`<label><input type="radio" name="system" value="${p}"><span>${p ? machine(p) : ''}${p||'All platforms'}<b>${p?totals.get(p):games.length}</b></span></label>`);
  $('machines').innerHTML=tiles.slice(0,12).join('');
  $('more-machines').innerHTML=tiles.slice(12).join('');
  for (const [field,values] of Object.entries({country:countries,criterion:unique(games.map(g=>g.criterion)),model:['Individual','Partnership','Small team','Studio','Unknown']})) {
    for (const value of values) form.elements[field].add(new Option(value==='Unknown'?'Not established':value,value));
  }
  const choice=()=>Object.fromEntries(new FormData(form));
  const preview=()=>{
    const filters=choice();
    const n=games.filter(g=>matches(g,filters)).length;
    $('apply').textContent=`Show ${n} game${n===1?'':'s'}`;
    $('apply').disabled=!n;
  };
  function edit(f) {
    for (const radio of form.elements.system) radio.checked=radio.value===(f.system||'');
    for (const key of ['country','criterion','model','decade']) form.elements[key].value=f[key]||'';
    for (const key of ['routes','play']) form.elements[key].checked=!!f[key];
    $('more-platforms').open=!!$('more-machines').querySelector(':checked');
    preview();
  }
  form.onchange=preview;
  $('clear-choices').onclick=()=>edit({});
  form.onsubmit=e=>{e.preventDefault();dialog.close();apply(choice());};
  $('cancel-filters').onclick=()=>dialog.close();
  $('close-coverage').onclick=()=>coverage.close();
  function matrix() {
    const decade=$('period').value;
    const rows=new Map();
    const columns=new Map();
    for(const g of games) {
      if(!matches(g,{decade})) continue;
      if(!rows.has(g.country)) rows.set(g.country,new Map());
      const row=rows.get(g.country);
      for(const sys of ['',...g.systems]) {
        row.set(sys,(row.get(sys)||0)+1);
        columns.set(sys,(columns.get(sys)||0)+1);
      }
    }
    const machines=platforms.filter(p=>columns.has(p));
    const cell=(country,p,n)=>n ? `<td><button class="plain density${Math.min(4,Math.floor(Math.log2(n)))}" data-country="${country}" data-system="${p}" aria-label="${country||'All countries'}, ${p||'all platforms'}, ${n} games">${n}</button></td>` : '<td>·</td>';
    const row=(country,counts)=>`<tr><th scope="row">${country||'All countries'}</th>${['',...machines].map(p=>cell(country,p,counts.get(p))).join('')}</tr>`;
    $('grid').innerHTML=`<thead><tr><th scope="col">Origin</th><th scope="col">All</th>${machines.map(name=>`<th scope="col">${name}</th>`).join('')}</tr></thead><tbody>${row('',columns)}${[...rows].sort((a,b)=>b[1].get('')-a[1].get('')).map(pair=>row(...pair)).join('')}</tbody>`;
    $('grid').parentElement.scrollTo(0,0);
  }
  $('period').onchange=matrix;
  $('grid').onclick=e=>{
    const button=e.target.closest('button');
    if (!button) return;
    coverage.close();
    apply({...button.dataset,decade:$('period').value});
  };
  return {
    filters(f){edit(f);dialog.showModal();form.querySelector('.options').scrollTop=0;},
    coverage(decade){$('period').value=decade||'';matrix();coverage.showModal();}
  };
}

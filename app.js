const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const icons={
 schools:'<path d="M5.5 3.5h13a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2ZM12 6v1.7M7 10V7.8h10V10M9.5 10.7h5M7 13.5h10M12 13.6v4.3h-1.4M8.5 15.8 7 17.4m8.4-1.6 1.6 1.6"/>',
 lotus:'<path d="M12 3C8 7 6 12 12 19C18 12 16 7 12 3Z M8.2 9.2A17 17 0 0 0 2 7.5Q2.3 18.4 12 19Q21.7 18.4 22 7.5A17 17 0 0 0 15.8 9.2 M2 16Q4 21 12 19Q20 21 22 16"/>',
 bell:'<path d="M9.7 5a2.35 2.35 0 1 1 4.6 0M4 18c4-4 0-13 8-13s4 9 8 13H4Zm6 2q2 3 4 0M6 14h12"/>',
 pause:'<path d="M8.5 5v14m7-14v14" stroke-width="2.3"/>',
 play:'<path d="M7 4.5 19 12 7 19.5Z"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 path:'<path d="M6 17a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Zm3 2.5h8a3.5 3.5 0 0 0 0-7H7a4 4 0 0 1 0-8h5m7-2a3 3 0 0 0-3 3c0 2 3 5.1 3 5.1s3-3.1 3-5.1a3 3 0 0 0-3-3Z"/>',
 camera:'<path d="M2 7h5l2-3h6l2 3h5v13H2z"/><circle cx="12" cy="13" r="4"/>',
 photo:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="1.5"/><path d="m21 14-5-4-10 10"/>',
 search:'<circle cx="10.7" cy="10.7" r="7.4"/><path d="m16 16 5.6 5.6"/>',
 music:'<path d="M9.5 17.5V6L21 3v12m-11.5-5L21 7"/><ellipse cx="6" cy="17.8" rx="3.5" ry="2.9"/><ellipse cx="17.5" cy="15.3" rx="3.5" ry="2.9"/>',
 map:'<path d="M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2zM9 3v15m6-12v15"/>',
 temple:'<path d="M12 1v2M3 8q5 0 9-5 4 5 9 5L19 10H5L3 8ZM7 10v2L2 15h20l-5-3v-2M5 15v6m14-6v6M2 21h20m-12 0v-4h4v4"/>',
 book:'<path d="M12 6C9 4 5 3.5 2 4v15c3-.5 7 0 10 2 3-2 7-2.5 10-2V4c-3-.5-7 0-10 2Zm0 0v15M6 9l2 .4M6 12l2 .4"/>',
 plus:'<path d="M12 4v16m-8-8h16"/>',minus:'<path d="M4 12h16"/>',fit:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/><circle cx="12" cy="12" r="3"/>',
 x:'<path d="m6 6 12 12M6 18 18 6"/>',go:'<path d="m9 6 6 6-6 6"/>',back:'<path d="m15 6-6 6 6 6"/>',
 loc:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
 check:'<path d="m4 12 5 5 11-11"/>',route:'<path d="M21 3 3 10l8 2.7L14 21Z"/>',
 write:'<path d="m16 4 4 4m-5 11h6M4 20l5-1L21 7l-4-4L5 15Z"/>'
};
const icon=k=>'<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">'+icons[k]+'</svg>';
$$('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)));
const map=$('#map'), world=$('#world'),reader=$('#reader'),query=$('#query'),results=$('.results');
const guestBook=document.documentElement.dataset.book==='visitor'||new URLSearchParams(location.search).get('book')==='visitor';
const stKey=guestBook?'changan:visitor1':'changan:atlas1';
let state={seen:guestBook?[]:[7,8],notes:{}};
try{const s=JSON.parse(localStorage.getItem(stKey));if(Array.isArray(s?.seen)&&s.notes&&typeof s.notes==="object")state=s}catch{}
// Before the new volume, IDs 18–20 belonged to the three city chapters.
// Move visits, notes and dates together, exactly once, on the first save.
if(state.archiveVersion!==3){
 const moved=i=>i>=18&&i<=20?i+9:i;
 state.seen=state.seen.map(moved);
 for(const key of ['notes','days']){
  state[key]=Object.fromEntries(Object.entries(state[key]||{}).map(([i,v])=>[moved(Number(i)),v]))
 }
 state.archiveVersion=3
}
state.seen=Array.from(new Set(state.seen.filter(i=>Number.isInteger(i)&&atlas[i])));
state.days??={};
let messageTimeout;
function toast(message){
 const box=$('#toast');(reader.open?reader:document.body).appendChild(box);
 box.textContent=message;box.classList.add('show');clearTimeout(messageTimeout);messageTimeout=setTimeout(()=>box.classList.remove('show'),1900)
}
function save(){try{localStorage.setItem(stKey,JSON.stringify(state));return true}catch{toast('浏览器未能保存，请复制手记留存');return false}}
const seen=i=>state.seen.includes(i);
// Label anchors (x%, y%), drawing size, then portrait anchors. The old
// city, southern suburbs and mountains are drawn at different scales.
// The register always retains every historic entry, even with only temples on the map.
const firstVolume=[7,8,12,13,14,15,0,9,1,10,2,3,4,5,6,11,16,17];
const newVolume=[18,19,20,21,22,23,24,25,26];
const order=cityEdition?firstVolume:[7,8,...newVolume,...firstVolume.slice(2)];
const atlasOrder=[...firstVolume,...newVolume,27,28,29];
const visibleOrder=cityEdition?[7,8,27,28,29,...firstVolume.slice(2)]:order;
const visibleVisits=()=>state.seen.filter(i=>visibleOrder.includes(i)).length;
if(cityEdition){
 document.body.classList.add('city-edition');
 map.setAttribute('aria-label','西安人文舆图，古寺、水岸、碑石、宫阙共二十一处');
 query.placeholder='地名、人物、宗派、故事';
 query.setAttribute('aria-label',query.placeholder);
 document.title='闻钟 · A Distant Bell ｜ 西安人文舆图'
}
const coords=cityEdition?[
 [32.2,24,104,35,21.7],[61,31.4,99,63,36],[28,43,117,15,35],
 [40.7,47,110,34.5,47.7],[51,51.9,113,57,49.6],[72,43,116,86,34.5],
 [17.7,56.5,110,11,49.5],[38,65.9,123,28.2,61.6],[71.5,68.4,130,68,63],
 [41.8,25.2,100,60,20.4],[72,24,98,84,22],[10.4,71.5,110,9.5,63.5],
 [24.8,72.5,121,18,76.6],[35,81,100,41,79.2],[49,81.7,105,62,77.4],
 [56.7,68,106,48,65.8],[82.3,58.7,118,89,60.8],[87,74,116,84,76.4],
 [62.4,53,132,81,48],[51.1,34.3,111,39.5,33.6],[22.4,17.1,118,12,20.7]
]:[
 [34,25.4,94,35,31],   [59,34,89,62,41],   [31,47,107,37,51],
 [44,48,102,61,51],    [56.8,50,106,86,51], [70,45,107,86,41],
 [20,59,101,12,51],    [35,63.5,114,36,61], [69,63,118,62,71],
 [45,25,92,62,31],     [71,25,94,86,31],    [9,70,106,12,61],
 [21.5,76,109,13,71],  [41,82,94,12,81],    [51,76.3,101,37,81],
 [54,63,102,61,61],    [81.5,56,108,86,61], [88,72,109,86,71],
 [31,78.4,116,36,71],  [61,80,113,60,81],   [72.2,78.2,119,85,81],
 [43,37.2,103,36,41],  [81,33.4,118,84,21], [16,44,121,12,41],
 [10,30,127,11.8,31],  [57,15.8,125,51,20], [27,13.5,128,16,21]
];
const art=i=>i>=18?`<img class="art vignette" aria-hidden="true" alt="" draggable="false" src="${newDrawings[i-18]}">`:'<span aria-hidden="true" class="art '+(i>=9?'ridge':'')+'" style="--col:'+([0,50,100][i%3])+'%;--row:'+([0,50,100][Math.floor(i%9/3)])+'%"></span>';
function pins(){
 $('#pins').innerHTML=atlas.map(({name},i)=>{
  if(!visibleOrder.includes(i))return '';
  const historic=!temples[i];
  const [x,y,d,mx,my]=coords[historic?i-9:i];
  const subject=historic?atlas[i].kind:subjectFor(i).name;
  const image=historic?sceneArt(i):art(i);
  const tag=historic?`<span class="place-label" aria-hidden="true">${impression(atlas[i])}</span>`:'';
  return `<div class="pin ${historic?'historic':''} ${seen(i)?'visited':''}" style="--x:${x}%;--y:${y}%;--size:${d};--mx:${mx}%;--my:${my}%" data-i="${i}"${activeSubject&&!activeSubject.members.includes(i)?' inert':''}>
   <button class="${historic?'place-target':'temple-target'}" aria-label="${name}，${subject}，${seen(i)?'已到访':'待探访'}" aria-haspopup="dialog">${image}${tag}<span class="plaque"><i></i>${name}</span></button>
   ${historic?'':sealButton(i)}
  </div>`
 }).join('');
 const n=visibleVisits();
 $('#count').textContent=n;
 $('#left').textContent=visibleOrder.length-n;
 paintSignature()
}
pins();
let scale=1,x=0,y=0,drag=false;
const pointers=new Map();
function draw(){
 x=Math.max(innerWidth*(1-scale),Math.min(x,0));y=Math.max(innerHeight*(1-scale),Math.min(y,0));
 world.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')';
 $('#minus').disabled=scale<=1;$('#plus').disabled=scale>=3;

 map.classList.toggle('closer',scale>1);
 map.style.cursor=scale>1?'grab':'default'
}
function zoom(f,cx=innerWidth/2,cy=innerHeight/2){
 const next=Math.max(1,Math.min(3,scale*f));x=cx-(cx-x)*next/scale;y=cy-(cy-y)*next/scale;scale=next;draw()
}
function reset(){zoom(0)}
$('#plus').onclick=()=>zoom(1.35);$('#minus').onclick=()=>zoom(1/1.35);$('#reset').onclick=()=>applySchoolFilter(null);
$('.subject-filter').onclick=e=>{
 if(e.target.closest('[data-clear]'))applySchoolFilter(null);
 else if(activeSubject?.slug==='themes')lineageIndex('themes');
 else if(activeSubject)schoolPage(activeSubject.slug)
};
window.addEventListener('resize',draw);draw();
map.onwheel=e=>{if(e.ctrlKey)return;e.preventDefault();zoom(Math.exp(-e.deltaY*.00135),e.clientX,e.clientY)};
map.onkeydown=e=>{
 const delta={ArrowRight:[-55,0],ArrowLeft:[55,0],ArrowDown:[0,-55],ArrowUp:[0,55]}[e.key];
 if(delta){e.preventDefault();x+=delta[0];y+=delta[1];draw()}
};
map.onpointerdown=e=>{
 if(e.button!==0)return;
 if(!pointers.size)drag=false;
 const p={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY};
 pointers.set(e.pointerId,p);e.target.setPointerCapture(e.pointerId)
};
map.onpointermove=e=>{
 const p=pointers.get(e.pointerId);if(!p)return;
 const dx=e.clientX-p.x,dy=e.clientY-p.y;
 if(pointers.size===2){
  drag=true;
  const b=[...pointers.values()].find(other=>other!==p);
  const f=Math.hypot(e.clientX-b.x,e.clientY-b.y)/Math.max(1,Math.hypot(p.x-b.x,p.y-b.y));
  zoom(f,b.x,b.y)
 }else if(scale>1&&(drag||Math.hypot(e.clientX-p.sx,e.clientY-p.sy)>6)){
  drag=true;x+=dx;y+=dy;draw();map.style.cursor='grabbing'
 }
 p.x=e.clientX;p.y=e.clientY
};
map.onpointerup=map.onpointercancel=e=>{pointers.delete(e.pointerId);draw()};
map.onclick=e=>{const pin=e.target.closest('.pin');if(!pin||(drag&&e.detail))return;
 const i=+pin.dataset.i;
 if(!temples[i])return placeDetail(i);
 if(e.target.closest('.seal-key')){const t=i===6?middleWay:subjectFor(i);if(t.slug)schoolPage(t.slug);else detail(i,5)}
 else detail(i)};
const aliases=['广仁寺 绿度母','卧龙寺','小雁塔','大兴善寺','大雁塔','青龙寺 樱花','草堂寺','善导塔 王维','兴教寺塔 玄奘塔','云居寺 西五台','罔极寺 太平公主','法王塔 仙游寺','观音寺 银杏','律宗 道宣','至相寺 智俨','华严寺 杜顺','悟真寺 善导','水陆庵 蓝田',
 '沣峪 丰德寺 道宣 圆测','百塔寺 三阶教 三階教 信行 信行禅师 无尽藏','圣寿寺塔 南五台山 观音','宝庆寺塔 花塔 书院门 冯从吾','石瓮谷 石瓮寺 骊山 福岩寺',
 '胜光寺 户县 鄠邑区 铁钟','法门寺 法门寺博物馆 扶风 韩愈 秘色瓷','玉华宫 玉华寺 玉华宫遗址 铜川 玄奘','大佛寺 彬县 彬州 大佛寺石窟 阿弥陀佛'];
function openEntry(i,write=false){
 if(!temples[i])return placeDetail(i,write);
 detail(i,write?4:0)
}
function search(){
 let q=query.value.trim();
 const selected=middleWay.aliases.includes(q.toLowerCase())?middleWay:traditions.find(t=>t.aliases.includes(q)||t.seal===q);
 const match=q&&compareSearch(q,selected);
 const templeMatches=selected?selected.members:q?order.filter(i=>([subjectFor(i).name,subjectFor(i).seal].join(' ')+Object.values(temples[i]).join(' ')+[lineages[i].school,lineages[i].status,lineages[i].line,lineages[i].concept,lineages[i].meaning,...lineages[i].dates.flat()].join(' ')+aliases[i]+(more[i]?Object.values(more[i]).join(' '):'')+JSON.stringify(guide[i])+ (verses[i]||[]).join(' ')+photos.filter(p=>p.i===i).map(p=>p.caption).join(' ')).includes(q)):order;
 const extras=selected||!cityEdition?[]:places.flatMap((place,n)=>{
  const story=placeStories[n];
  const words=[place.name,place.kind,place.district,place.aliases,story.title,story.body.replace(/<[^>]*>/g,' '),story.cue].join(' ');
  return words.includes(q)?[temples.length+n]:[]
 });
 const ids=q?[...templeMatches,...extras].sort((a,b)=>Number(atlas[b].name.includes(q))-Number(atlas[a].name.includes(q))):visibleOrder;
 results.hidden=false;
 results.innerHTML=(selected?`<button class="find-school" data-read="${selected.slug}">${impression(selected)}<span>读懂${selected.name}<small>${selected.question}</small></span>${icon('go')}</button>`:'')+(match?comparisonLink(match,'from-search'):'')+ids.map(i=>`<button data-item="${i}">${temples[i]?art(i):sceneArt(i)}<span>${atlas[i].name}<small>${atlas[i].district} · ${temples[i]?lineages[i].school:atlas[i].kind}</small></span></button>`).join('')||'<div class="empty">未找到相关内容。试试「玄奘」或「雁塔」。</div>';
 results.scrollTop=0
}
function hideSearch(){results.hidden=true;query.blur()}
query.onfocus=query.oninput=search;
$('.search').onkeydown=e=>{
 const opts=$$('.results button'),n=opts.indexOf(document.activeElement);
 if(e.key==='Escape')hideSearch();
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();(opts[n+(e.key==='ArrowDown'?1:-1)]||query).focus()}
 if(e.key==='Enter'&&e.target===query){e.preventDefault();opts[0]?.click()}
};
results.onclick=e=>{
 const el=e.target.closest('button');if(!el)return;
 hideSearch();query.value='';
 if(el.dataset.compare)comparePage(el.dataset.compare);else if(el.dataset.read)schoolPage(el.dataset.read);else openEntry(+el.dataset.item)
};
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.search')&&!results.hidden)hideSearch()});
document.addEventListener('focusin',e=>{if(!e.target.closest('.search')&&!results.hidden)results.hidden=true});
let origin='',current=7,section=0,filter='全部';
const tabs=['历史','人物','故事','看点','手记','宗派'];
const closeBtn='<button aria-label="关闭" class="close" data-close>'+icon('x')+'</button>';
function openBook(content,cls){
 reader.onscroll=null;
 document.body.appendChild($('#toast'));reader.className=cls;reader.innerHTML=content;
 if(!reader.open)reader.showModal();
 reader.scrollTop=0
}
function listing(type,tab='全部'){
 if(type==='routes')return trailIndex();
 if(type==='schools')return lineageIndex();
 origin=type;filter=tab;
 const notes=type==='notes',title=notes?'同行手记':cityEdition?'舆图名录':'古寺名录';
 const choices=notes?['全部','已写手记']:['全部',...cityEdition?[]:['新收九寺'],'已到访','待探访'];
 let list=visibleOrder.filter(i=>notes?(state.notes[i]||tab==='全部'&&seen(i)):tab==='新收九寺'?newVolume.includes(i):tab==='全部'||seen(i)===(tab==='已到访'));
 openBook(`${closeBtn}
 <div class="head"><h2 id="heading">${title}</h2>
 <div class="filters">${choices.map(t=>`<button data-filter="${t}" class="${t===tab?'active':''}">${t}</button>`).join('')}</div></div>
 <div class="scroll">
 ${notes?stampBook():'<button class="school-guide" data-schools>宗派与寺史 <span>按传承寻寺</span>'+icon('go')+'</button>'}
 <div class="items">${list.map(i=>{
 const t=atlas[i], temple=!!temples[i];
 const thumbnail=temple?art(i):sceneArt(i);
 const description=temple?lineages[i].school:t.kind;
 return `<button class="entry" data-open="${i}">${notes?thumbnail:`<span class="entry-ink">${thumbnail}${impression(temple?subjectFor(i):t)}</span>`}<span><strong>${t.name}</strong>${seen(i)?'<em>已到访</em>':''}<small>${notes?(state.notes[i]?'':'写下这次同行的故事…'):t.district+' · '+description+' · '+t.person}</small></span>${icon(notes?'write':'go')}</button>`
 }).join('')||'<div class="empty">这一页还是空的，去寺院里看看吧。</div>'}</div>
 ${notes?'<button class="link" data-more>从名录添加手记 '+icon('go')+'</button>':cityEdition?'<small class="caption">图中二十一处景物与方位为手绘示意，未央宫绘景为历史想象</small>':'<small class="caption">二十七处古寺与遗址 · 楼阁及方位为水墨示意，出行请查看实地地图</small>'}
 </div>`, 'library');
 if(notes)$$('.entry').forEach(b=>{const value=state.notes[b.dataset.open];if(value)b.querySelector('small').textContent=value})
}
function detail(i,tab=0){
 current=i;section=tab;
 const t=temples[i];
 paintSignature(i);
 openBook(`${closeBtn}
 <section class="photoSide">
  ${origin?'<button class="return" data-return>'+icon('back')+({notes:'同行手记',list:'古寺名录',routes:'主题寻访',album:'古寺影集',schools:'宗派与寺史',tradition:openSchool?.name})[origin]+'</button>':''}
  <div id="photoStage"></div>
 </section>
 <div class="body">
 ${origin==='routes'?trailStep(i):''}
 <div class="name"><h2 id="heading" title="${t.slogan}">${t.name}</h2><button class="mark ${seen(i)?'marked':''}" data-seen>${markText(i)}</button></div>
 <div class="arrival" hidden></div>
 <div class="lineJump"><button data-line="${i}">${impression(subjectFor(i))}${lineages[i].school} · ${lineages[i].concept}${icon('go')}</button><button data-sit="${i}" class="temple-sit" aria-haspopup="dialog">${icon('lotus')}静坐</button></div>
 <div class="tabs">${[0,5,1,2,3,4].map(k=>`<button data-tab="${k}">${tabs[k]}</button>`).join('')}</div>
 <article></article>
 ${origin==='routes'?nextStation(i):''}
 <footer><span>${icon('loc')}${t.district} · ${t.address}</span><a target="_blank" rel="noopener noreferrer" href="https://uri.amap.com/search?keyword=${encodeURIComponent(destination(i))}&city=${encodeURIComponent(cityFor(i))}&callnative=0" title="在高德地图搜索">${icon('route')}高德地图</a></footer>
 </div>`, 'reading');showFrame(byTemple(i).length);readTab(tab)
}
function readTab(k){
 section=k;const t=temples[current];
 $$('.tabs button').forEach(b=>{const chosen=k===+b.dataset.tab;b.classList.toggle('active',chosen);b.setAttribute('aria-pressed',chosen)});
 const article=$('article');article.scrollTop=0;
 const panel=reader.querySelector('.body');
 panel.scrollTop=0;
 if(reader.scrollTop>panel.offsetTop)reader.scrollTop=panel.offsetTop;
 if(k===5){article.innerHTML=doctrine(current);return}
 const extra=more[current];
 const extraHeading=extra&&[extra.timeTitle,extra.person,extra.storyTitle][k];
 const second=extraHeading?`<div class="other"><h3>${extraHeading}</h3><p>${[extra.timeText,extra.bio,extra.story][k]}</p></div>`:'';
 const linked=[9,10,4,5,8,3,11,16,4,0,4,16,13,12,15,14,17,16,13,14,9,1,11,2,11,8,7][current];
 article.innerHTML=k===4?`<label for="note">这一站，咱们聊了些什么？</label><textarea id="note" placeholder="那天看到的、听到的，想留住的一句话……"></textarea><small id="status">手记自动保存在当前浏览器里</small>`:
 `<h3>${[t.time,t.person,t.storyTitle][k]}</h3><p>${[t.history,t.bio,t.story][k]}</p>${second}${k===0?'<div class="tip"><b>游览提示</b>'+t.tip+'</div>':''}
 ${k!==0&&origin!=='routes'?'<button class="link" data-linked="'+linked+'">接着读 · '+temples[linked].name+icon('go')+'</button>':''}
 <details><summary>资料线索</summary>${t.source}${extra?'、'+extra.source:''}</details>`;
 if(k===3)article.innerHTML=guide[current].map((v,n)=>`<div class="point"><h3><i>0${n+1}</i>${v.title}</h3><p>${v.text}</p></div>`).join('')+'<small>古迹陈列与开放范围以现场为准。</small>';
 if(current===19&&k===0)article.insertAdjacentHTML('afterbegin',sanjieLink());
 if(k===2&&verses[current])article.querySelector('p').insertAdjacentHTML('afterend',poem(current));
 if(k===0&&current===11)article.querySelector('p').insertAdjacentHTML('afterend','<div class="other"><h3>在旧图上找寺</h3><p>翻到影集中的乾隆《盩厔县志》。这张图上南下北，右页左上方，“黑水谷”旁画着一座小塔，旁注“仙遊寺”。再看今天的黑河水库，试着把两岸的山势对起来。</p></div>');
 if(k===0){
  const first=article.querySelector('h3');
  first.outerHTML='<div class="yr-title">'+first.outerHTML+'<button data-years class="jumpYears">寺史年表'+icon('down')+'</button></div>';
  article.insertAdjacentHTML('beforeend',timeLine(current));
 }
 if(k===4){
 const input=$('#note');input.value=state.notes[current]||'';
 input.oninput=()=>{if(input.value.trim())state.notes[current]=input.value;else delete state.notes[current];$('#status').textContent=save()?'已自动保存在当前浏览器里':'未能保存，请复制留存'}
 }
}
reader.onclick=e=>{
 const b=e.target.closest('button');
 if(e.target===reader){
 const r=reader.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)reader.close()
 }
 if(!b)return;
 const a=b.dataset;
 handleBookAction(a);
 if(handleSchoolAction(a,b))return;
 if('close' in a)reader.close();
 if('years' in a)reader.querySelector('.years').parentNode.scrollIntoView({block:'start'});
 if('schools' in a)lineageIndex();
 if('line' in a){
  if(+a.line===current&&reader.classList.contains('reading'))readTab(5);
  else detail(+a.line,5);
 }
 if('more' in a)listing('list');
 if('filter' in a)listing(origin,a.filter);
 if('open' in a)openEntry(+a.open,origin==='notes');
 if('tab' in a)readTab(+a.tab);
 if('return' in a){if(origin==='tradition')schoolPage(openSchool.slug);else if(origin==='routes')openTrail(trail);else if(origin==='album')gallery(Number(reader.dataset.group));else listing(origin,filter)}
 if('linked' in a)detail(+a.linked,section);
 if('seen' in a)checkIn(current,b);
 if('remove' in a)undoVisit(current);
 if('cancelVisit' in a)reader.querySelector('.arrival').hidden=true;
};
reader.onclose=()=>{
 if(reader.matches('.bell-reading,.twin-book,.sj-reading'))zenChime.stop();
 origin='';document.body.appendChild($('#toast'));
 if(/^#(temple|schools|place|qujiang|beilin|weiyang|wenzhong$|si$)/.test(location.hash)){try{history.replaceState(null,'',location.pathname+location.search)}catch{}}
};
$('nav').onclick=e=>{
 const b=e.target.closest('button');if(!b?.dataset.goto)return;
 if(b.dataset.goto==='map'){if(activeSubject){applySchoolFilter(null);return}reset();toast('点一处读故事，放大后可拖动舆图')}else listing(b.dataset.goto)
};
let ctx,soundTimer,volume,musicRequest=0;
const music=$('#music');
music.onclick=async()=>{
 const request=++musicRequest;
 const play=music.getAttribute('aria-pressed')!=='true';
 const label=play?'关闭琴声':'开启琴声';
 music.setAttribute('aria-pressed',play);music.title=label;music.setAttribute('aria-label',label);
 if(!play){clearTimeout(soundTimer);if(!volume)return;volume.gain.setTargetAtTime(0,ctx.currentTime,.12);return}
 try{ctx??=new AudioContext();await ctx.resume()}catch{
  music.setAttribute('aria-pressed','false');music.title='开启琴声';music.setAttribute('aria-label','开启琴声');return
 }
 if(request!==musicRequest)return;
 volume=ctx.createGain();volume.gain.value=.14;volume.connect(ctx.destination);
 let step=0;
 const tune=[0,7,12,14,16,14,12,7,4,7,2,0,4,7,9,12,7,4,2,-3,0];
 function note(){
  const time=ctx.currentTime,base=146.83*2**(tune[step%tune.length]/12);
  [1,2.002,3.006,4.01,5.015].forEach((n,j)=>{
   const osc=ctx.createOscillator(),amp=ctx.createGain();
   osc.frequency.value=base*n;osc.detune.setValueAtTime(4,time);osc.detune.exponentialRampToValueAtTime(.2,time+.15);
   amp.gain.setValueAtTime(0,time);amp.gain.linearRampToValueAtTime(.51/(j+1)**1.6,time+.023);amp.gain.exponentialRampToValueAtTime(.0001,time+5/(1+.26*j));
   osc.connect(amp).connect(volume);osc.start(time);osc.stop(time+5.2)
  });
  soundTimer=setTimeout(note,[1400,950,520,660,1830,800,2260][step++%7])
 }
 note()
};

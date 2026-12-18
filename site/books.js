const byTemple=i=>photos.filter(p=>p.i===i);
const allPhotos=order.flatMap(byTemple);
const viewer=$('#viewer');
const album=$('#folio');
const stamp=(i)=>`<span class="stamp art${i}">${[...seals[i]].map(c=>"<span>"+c+"</span>").join("")}</span>`;
const external=(url,text)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`;
const thumb=(p,lazy=false)=>`<img ${lazy?'loading="lazy"':''} src="${p.file}" alt="${p.caption}">`;
const trailImage=i=>temples[i]?art(i):sceneArt(i);
const endButtons='<button class="stepPic prev" data-move="-1" aria-label="上一张">'+icon('back')+'</button><button class="stepPic next" data-move="1" aria-label="下一张">'+icon('go')+'</button>';
album.onclick=()=>gallery();
let frame=0,track=[],at=0,trail=0;
function showFrame(index){
 const group=byTemple(current),len=group.length;
 frame=(index+len+1)%(len+1);
 const photo=group[frame],paint=current===7?'xiang':current===8?'xing':'normal';
 const stage=$('#photoStage');
 stage.classList.toggle('inInk',!photo);
 stage.innerHTML=`<div class="scene">
  ${photo?`<button class="enlarge" data-view="${frame}" aria-label="放大照片，${photo.caption}">${thumb(photo)}<span class="full">${icon('fit')}</span></button>`:`<div class="illustration ${paint}">${paint==='normal'?art(current):''}</div><div class="inscription">${inkCaption(current)}${stamp(current)}</div>`}
  ${len?endButtons:''}
  ${photo?`<div class="shotText"><span>${photo.kind||'实景'} · ${frame+1} / ${len}</span><strong>${photo.caption}</strong></div>`:`<button class="seePhoto" data-frame="0">${icon('photo')} 看影像 ${icon('go')}</button>`}
 </div>
 <div class="reel">${group.map((item,n)=>`<button data-frame="${n}" class="${frame===n?'active':''}" aria-label="第${n+1}张，${item.caption}">${thumb(item)}</button>`).join('')}
 <button class="painted ${!photo?'active':''}" data-frame="${len}">${art(current)}<span>水墨</span></button></div>
 <div class="credit">${photo?credit(photo):(current>=18?'寺史意象 · 依故事绘制':'水墨意象 · 建筑细节以实景为准')}</div>${externalImages(current)}`;
}
function externalImages(i){
 const sources=references.filter(p=>p.i===i);
 if(!sources.length)return '';
 if(i>=18)return `<div class="refImages"><button data-ref="${references.indexOf(sources[0])}" title="联网查看原站实景">${icon('photo')} 联网看实景 · ${sources.length} 幅 ${icon('go')}</button></div>`;
 return '<div class="refImages">'+sources.map((p,n)=>`<button data-ref="${references.indexOf(p)}" title="联网查看原站实景">${icon('photo')}${p.caption}${icon('go')}</button>`).join('')+'</div>'
}
function credit(p){
 if(p.image)return p.author+' · '+external(p.source,'查看原文')+' · '+external(p.image,'原站实景');

 return external(p.source,p.author)+' · '+(p.licenseUrl?external(p.licenseUrl,p.license):p.license)+' · '+(p.platform||'维基共享资源')+(p.title?'《'+p.title+'》':'')+(p.license.includes('NC-ND')?' · 仅供非商业欣赏，不可改作':'');
}
function swipeArea(el,action){
 let pos=null;
 el.addEventListener('touchstart',e=>{pos=e.touches.length===1?e.touches[0]:null},{passive:true});
 el.addEventListener('touchmove',e=>{if(e.touches.length!==1)pos=null},{passive:true});
 el.addEventListener('touchend',e=>{
  if(!pos)return;
  const dx=e.changedTouches[0].clientX-pos.clientX,dy=e.changedTouches[0].clientY-pos.clientY;
  if(!el.querySelector('.zoomed')&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)action(dx<0?1:-1,e);
  pos=null
 },{passive:true});
}
swipeArea(reader,(n,e)=>{if(e.target.closest('.scene'))showFrame(frame+n)});
swipeArea(viewer,stepView);
function gallery(tag=-1){
 origin='album';
 const collection=tag===-1?allPhotos:byTemple(tag);
 openBook(`${closeBtn}<div class="albumHead"><h2 id="heading">古寺影集</h2><small>${collection.length} 帧影像</small></div>
 <div class="galleryTabs filters">${[-1,...order].map(i=>`<button data-tag="${i}" class="${i===tag?'active':''}">${i===-1?'全部':temples[i].name}</button>`).join('')}</div>
 ${tag!==-1?externalImages(tag):''}<div class="collection">${collection.map(p=>`<button data-shot="${allPhotos.indexOf(p)}">${thumb(p,true)}<span><b>${temples[p.i].name}</b>${p.caption}</span></button>`).join('')}</div>
 <p class="caption">点开照片可浏览原幅、查看署名与许可。影集含历史图版与周边山景，部分影像仅供非商业欣赏，不可改作。</p>`,'albumBook');
 reader.dataset.group=tag
}
function openPhoto(items,index){
 track=items;at=index;
 if(!viewer.open)viewer.showModal();
 stepView(0)
}
function stepView(direction){
 at=(at+direction+track.length)%track.length;
 const p=track[at];
 viewer.innerHTML=`<button class="close" aria-label="关闭照片" data-dismiss>${icon('x')}</button>
 <div class="fullImage">${p.image?`<span class="photoStatus">正在读取原站实景…</span><img hidden referrerpolicy="no-referrer" alt="${p.caption}">`:thumb(p)}</div>${track.length>1?endButtons:''}
 <div class="photoBottom"><span>${at+1} / ${track.length}</span><strong>${p.caption}</strong>
 ${!p.image&&origin==='album'&&reader.classList.contains('albumBook')?`<button data-enter>读${temples[p.i].name}${icon('go')}</button>`:''}
 <div class="credit">${credit(p)}</div></div>`;
 if(p.image){
 const img=viewer.querySelector('img'),status=viewer.querySelector('.photoStatus');
 const failed=()=>{status.innerHTML=external(p.source,'前往原文查看实景')};
 const timeout=setTimeout(failed,6000);
 img.onload=()=>{clearTimeout(timeout);img.hidden=false;status.remove()};
 img.onerror=()=>{clearTimeout(timeout);failed()};
 img.src=p.image
 }
 viewer.querySelector('.close').focus({preventScroll:true});
}
viewer.onclick=e=>{
 if(e.target.matches('.fullImage img')){
 const el=e.target.parentNode,rect=el.getBoundingClientRect();
 if(el.classList.toggle('zoomed')){
 el.scrollLeft=(e.clientX-rect.left)*2-el.clientWidth/2;el.scrollTop=(e.clientY-rect.top)*2-el.clientHeight/2;
 }
 return
 }
 const btn=e.target.closest('button');
 if(!btn){if(e.target===viewer)viewer.close();return}
 if(btn.hasAttribute('data-move'))stepView(+btn.dataset.move);
 if(btn.hasAttribute('data-dismiss'))viewer.close();
 if(btn.hasAttribute('data-enter')){viewer.close();detail(track[at].i);showFrame(byTemple(current).indexOf(track[at]))}
};
document.addEventListener('keydown',e=>{
 if($('#sit').open||$('#celebrate').open||e.target.matches('textarea,input'))return;
 const n={ArrowRight:1,ArrowLeft:-1}[e.key];if(!n)return;
 if(viewer.open)stepView(n);
 else if(reader.open&&reader.classList.contains('reading'))showFrame(frame+n)
});
function stampBook(){
 const n=scrollVisits(editionScroll).length,total=visibleOrder.length;
 const roll=scope=>`<button class="open-roll" data-scroll-book="${scope}">${scrollBooks[scope].name}纪念长卷${icon('go')}</button>`;
 const original=scrollVisits('temples').length;
 const progress=`<div class="book-progress"><div><span>到访印记</span>　${n} / ${total}</div>
  ${n===total?roll(editionScroll):'<small>再访 '+(total-n)+(cityEdition?' 处':' 座')+'，展开纪念长卷</small>'}</div>
  ${cityEdition||scrollReady('temples')?`<div class="book-progress"><small>初卷　${original} / 18 座</small>
    ${scrollReady('temples')?roll('temples'):'<small>集齐十八寺可另存一卷</small>'}</div>`:''}`;
 return `${progress}
  <div class="stampShelf">${visibleOrder.map(i=>`<button data-open="${i}" class="${seen(i)?'inked':''}" aria-label="${atlas[i].name}${seen(i)?' · 已集印':' · 待到访'}">${stamp(i)}<small>${atlas[i].name}</small>${state.days[i]?`<time>${state.days[i]}</time>`:''}</button>`).join('')}</div>
 <p class="intro">点一枚印记，到${cityEdition?'这一处':'寺院页'}打卡。印记和手记只保存在当前浏览器里。</p>${portableNotes()}`
}
function poem(i){
 const [title,by,verse,note]=verses[i];
 return `<div class="poem"><h3>${title}</h3><small>唐 · ${by}</small><div>${verse}</div>${stamp(i)}</div><p class="gloss">${note}</p>`
}
function trailIndex(){
 origin='routes';
 openBook(`${closeBtn}<div class="albumHead"><h2 id="heading">主题寻访</h2></div>
 <div class="trailList">${routes.map((r,n)=>`<button data-trail="${n}">
 <span class="cover">${trailImage(r.cover)}</span>
 <span><small>卷${volumeNumber(n)} · ${r.theme}</small><strong>${r.title}</strong>
 <span class="descr">${r.subtitle}</span>
 <span class="stops">${r.stops.map(([i])=>atlas[i].name).join(' → ')}</span></span>${icon('go')}</button>`).join('')}</div>`,'trailBook')
}
function openTrail(n){
 trail=n;
 const r=routes[n];
 openBook(`${closeBtn}<button class="backText" data-trails>${icon('back')}全部主题</button>
 <div class="trailHead"><small>卷${volumeNumber(n)} · ${r.theme}</small><h2 id="heading">${r.title}</h2>
 <p>${r.intro}</p></div>
 <div class="stations">${r.stops.map(([i,title,desc,label],j)=>`<button data-stop="${j}">
 <span class="stationPic">${trailImage(i)}<b>0${j+1}</b></span><span>
 <strong>${atlas[i].name} · ${title}</strong><p>${desc}</p>
 <span class="goLabel">读${label} ${icon('go')}</span></span>
 </button>`).join('')}</div><small>按主题编排的阅读顺序，出行请在各处详情中打开高德地图。</small>`,'trailBook routeBook')
}
function goStation(n){
 const [i,,,label]=routes[trail].stops[n];
 if(!temples[i])return placeDetail(i);
 detail(i,tabs.indexOf(label))
}
function trailStep(i){
 const r=routes[trail],n=r.stops.findIndex(s=>s[0]===i);
 return `<button class="trailStep" data-return>${r.title} · 第 ${n+1} / ${r.stops.length} 站${icon('go')}</button>`
}
function nextStation(i){
 const stops=routes[trail].stops,n=stops.findIndex(s=>s[0]===i)+1;
 return n<stops.length?`<button class="continue" data-stop="${n}">下一站 · ${atlas[stops[n][0]].name}${icon('go')}</button>`:'<button class="continue" data-trails>读完这一卷 · 回到主题寻访'+icon('go')+'</button>'
}
function handleBookAction(a){
 if('scrollBook' in a)showScroll(a.scrollBook);
 if('ref' in a){
 const p=references[+a.ref],items=references.filter(x=>x.i===p.i);
 openPhoto(items,items.indexOf(p));
 }
 if('move'in a)showFrame(frame+Number(a.move));
 if('frame'in a)showFrame(+a.frame);
 if('view'in a)openPhoto(byTemple(current),+a.view);
 if('tag'in a)gallery(+a.tag);
 if('shot'in a){
 const p=allPhotos[+a.shot],track=+reader.dataset.group===-1?allPhotos:byTemple(p.i);
 openPhoto(track,track.indexOf(p))
 }
 if('trail'in a)openTrail(+a.trail);
 if('trails'in a)trailIndex();
 if('stop'in a)goStation(+a.stop)
}

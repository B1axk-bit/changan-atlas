const ceremony=$('#celebrate');
const paper=$('#paper');
const markText=i=>seen(i)?icon('check')+'已到访':icon('plus')+'到访打卡';
function localDay(){
 const d=new Date();
 return [d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('.')
}
// One chronological register, three independent sets. IDs in restored
// backups are resolved by name, since the three city stops used to be 18–20.
const scrollBooks={
 temples:{ids:temples.slice(0,18).map((_,i)=>i),name:'十八寺',line:'十八寺，十八念',date:'completedOn',backup:'finished'},
 atlas:{ids:atlas.map((_,i)=>i).filter(i=>i<18||i>=temples.length),name:'二十一处',line:'二十一处，一卷长安',date:'atlasCompletedOn',backup:'atlasFinished'},
 journey:{ids:temples.map((_,i)=>i),name:'二十七寺',line:'二十七寺，钟声相续',date:'journeyCompletedOn',backup:'journeyFinished'}
};
const editionScroll=cityEdition?'atlas':'journey';
function scrollVisits(scope,book=state){
 return book.seen.filter(i=>scrollBooks[scope].ids.includes(i))
}
function scrollReady(scope,book=state){
 return scrollVisits(scope,book).length===scrollBooks[scope].ids.length
}
function toggleVisit(i){
 let roll;
 if(seen(i)){
  state.seen=state.seen.filter(v=>v!==i);
  delete state.days[i];
  for(const {ids,date} of Object.values(scrollBooks))if(ids.includes(i))delete state[date]
 }else{
  state.seen.push(i);
  state.days[i]=localDay();
  for(const [scope,{ids,date}] of Object.entries(scrollBooks)){
   if(!ids.includes(i)||!scrollReady(scope))continue;
   state[date]=state.days[i];
   if(scope===editionScroll||scope==='temples')roll=scope
  }
 }
 const saved=save();
 pins();
 return {saved,roll}
}
function placeCheckIn(i){
 const {saved,roll}=toggleVisit(i);
 if(roll)showScroll(roll);
 return saved
}
function checkIn(i,b){
 const box=reader.querySelector('.arrival');
 if(seen(i)){
  box.innerHTML=`${stamp(i)}<span>${state.days[i]||'已到访'} · ${seals[i]}</span>
   <button data-cancel-visit>保留</button><button data-remove>撤销打卡</button>`;
  box.hidden=false;
  return
 }
 const {saved,roll}=toggleVisit(i);
 b.innerHTML=markText(i);
 b.classList.add('marked');
 box.innerHTML=`${stamp(i)}<span>收下「${seals[i]}」<small>${state.days[i]}　·　第 ${scrollVisits(editionScroll).length} 枚印记</small></span>
  ${roll?`<button data-scroll-book="${roll}">${roll==='temples'?'十八寺长卷':'展开长卷'}</button>`:'<button data-cancel-visit aria-label="收起印记">'+icon('x')+'</button>'}`;
 box.hidden=false;
 if(!saved)box.querySelector('small').textContent='本次打卡未能写入浏览器';
 if(roll&&(cityEdition||roll===editionScroll))showScroll(roll)
}
function undoVisit(i){
 if(!seen(i))return;
 const {saved}=toggleVisit(i);
 const b=reader.querySelector('[data-seen]');
 b.innerHTML=markText(i);b.classList.remove('marked');
 reader.querySelector('.arrival').hidden=true;
 if(saved)toast('已撤销本次打卡，手记仍保留')
}
let scrollScope='temples';
let restoreMusic=false;
const paperGround=new Image();
const creditName=$('#traveler');
function dayWords(day){
 const [y,m,d]=day.split('.');
 return y+'年'+Number(m)+'月'+Number(d)+'日'
}
function drawScroll(){
 const c=paper.getContext('2d');
 const pigment='#a0392a',ink='#2d332e',brown='#776146';
 c.clearRect(0,0,1200,1950);
 c.save();
 c.filter='saturate(.48)';
 c.drawImage(paperGround,0,0,1200,1950);c.restore();
 c.textAlign='center';c.textBaseline='middle';
 function write(text,x,y,size,color=ink,font='Zhuque',width=1070){
  c.font=size+'px '+font+', WenKai, "Songti SC", serif';c.fillStyle=color;
  c.fillText(text,x,y,width)
 }
 function rule(y){
  const line=c.createLinearGradient(130,0,1070,0);
  line.addColorStop(0,'#9a825200');line.addColorStop(.5,'#9a8252aa');line.addColorStop(1,'#9a825200');
  c.fillStyle=line;c.fillRect(130,y,940,2)
 }
 c.strokeStyle='#82633160';c.lineWidth=2;c.strokeRect(35,35,1130,1880);
 const volume=scrollBooks[scrollScope];
 const itinerary=scrollVisits(scrollScope);
 const city=scrollScope==='atlas';
 const region=scrollScope==='journey'?'关中':'西安';
 const compact=scrollScope!=='temples';
 c.drawImage($('header .bell'),491,92,62,62);
 c.drawImage($('header .lettering'),577,91,134,64);
 c.font='italic 28px Georgia, "Times New Roman", serif';
 c.fillStyle=brown;
 c.fillText('A Distant Bell',600,197);
 write([...volume.name+'圆满'].join(' '),600,293,86,ink,compact?'Zhuque':'Headings');
 const name=creditName.value.trim();
 const finished=state[volume.date];
 const date=validDate(finished)?dayWords(finished):region+volume.name;
 write((name?name+'　·　':'')+date,600,393,37,brown,'Zhuque',940);
 rule(446);
 const columns=scrollScope==='journey'?4:3;
 itinerary.forEach((i,n)=>{
  const row=Math.floor(n/columns),inRow=Math.min(columns,itinerary.length-row*columns);
  const cx=600+(n%columns-(inRow-1)/2)*(columns===4?268:340);
  const cy=548+(compact?162:190)*row;
  const solid=[0,2,5,7,11,14,16,18,20,23,25,27,29].includes(i);
  c.save();c.translate(cx,cy);
  if(compact)c.scale(.84,.84);
  c.rotate([-.055,.028,-.019,.046,-.038][n%5]);
  c.strokeStyle=pigment;c.fillStyle=pigment;c.lineWidth=5.2;
  c.beginPath();
  if(c.roundRect)c.roundRect(-62,-62,124,124,[9,5,10,6]);else c.rect(-62,-62,124,124);
  c.stroke();
  if(solid){c.fill();c.strokeStyle='#f8ead0';c.lineWidth=2;c.strokeRect(-57,-57,114,114)}
  [...seals[i]].forEach((v,j)=>write(v,(j%2?1:-1)*27,j<2?-27:27,52,solid?'#fff7e4':pigment,'Brush'));
  c.restore();
  write(atlas[i].name,cx,cy+(compact?84:101),compact?32:38,ink,'Zhuque',columns===4?244:305)
 });
 rule(1659);
 write(city?'一程山水，一卷长安':'一寺一念，步步长安',600,1768,44,ink);
 write([...region+volume.name+'寻访留念'].join(' '),600,1841,26,brown)
}
async function showScroll(scope=editionScroll){
 if((scope!==editionScroll&&scope!=='temples')||!scrollReady(scope)||ceremony.open)return;
 const volume=scrollBooks[scope],itinerary=scrollVisits(scope);
 scrollScope=scope;
 restoreMusic=music.getAttribute('aria-pressed')==='true';
 if(restoreMusic)music.click();
 const title=volume.name+'纪念长卷';
 ceremony.setAttribute('aria-label',title);
 ceremony.querySelector('h2').textContent=volume.line;
 paper.setAttribute('aria-label','按到访顺序排列的'+volume.name+'印章');
 $('#originalPaper img').alt=title;
 $('#firstStop').textContent=atlas[itinerary[0]].name;
 $('#lastStop').textContent=atlas[itinerary.at(-1)].name;
 const saveBtn=$('#keepPaper');
 saveBtn.download='闻钟·'+title+'.png';
 saveBtn.removeAttribute('href');creditName.disabled=true;
 $('#paperStatus').textContent='';
 ceremony.classList.remove('unrolled');
 ceremony.showModal();ceremony.scrollTop=0;
 if(!paperGround.getAttribute('src')){
  const image=getComputedStyle(ceremony,':before').backgroundImage;
  const artwork=getComputedStyle(ceremony).getPropertyValue('--portrait').trim()||image;
  paperGround.src=artwork.slice(4,-1).replace(/^["']|["']$/g,'')
 }
 try{
  await Promise.all([paperGround.decode(),$('header .bell').decode(),$('header .lettering').decode(),document.fonts.load('40px Zhuque'),document.fonts.load('40px Brush'),document.fonts.load('40px WenKai'),document.fonts.load('40px Headings','十八寺圆满')]);
  if(!ceremony.open)return;
  drawScroll();ceremony.classList.add('unrolled');
  creditName.disabled=false;saveBtn.href='#'
 }catch{
  $('#paperStatus').textContent='长卷暂未载入，请收卷后从手记中重新打开。'
 }
}
creditName.addEventListener('input',drawScroll);
const originalPaper=$('#originalPaper');
let rollUrl='';
function png(){
 if(rollUrl)return rollUrl;
 const image=paper.toDataURL('image/png');
 const bytes=atob(image.slice(image.indexOf(',')+1));
 const buffer=new Uint8Array(bytes.length);
 for(let i=0;i<bytes.length;i++)buffer[i]=bytes.charCodeAt(i);
 rollUrl=URL.createObjectURL(new Blob([buffer],{type:'image/png'}));
 return rollUrl
}
function invalidate(){
 if(!rollUrl)return;
 const url=rollUrl;
 rollUrl='';
 setTimeout(()=>URL.revokeObjectURL(url),30000)
}
creditName.addEventListener('input',invalidate);
$('#keepPaper').onclick=e=>{
 if(creditName.disabled){e.preventDefault();return}
 e.currentTarget.href=png();
 $('#paperStatus').textContent='若未开始下载，可点「查看原图」长按或右键保存。'
};
ceremony.querySelector('[data-original]').onclick=()=>{
 if(creditName.disabled)return;
 originalPaper.querySelector('img').src=png();
 originalPaper.showModal();originalPaper.scrollTop=0
};
originalPaper.querySelector('button').onclick=()=>originalPaper.close();
ceremony.addEventListener('click',async e=>{
 if(e.target.closest('[data-fold]'))ceremony.close();
 if(e.target.closest('[data-ring]')&&!await zenChime.play())$('#paperStatus').textContent='当前设备未能播放钟声。'
});
ceremony.addEventListener('close',()=>{
 invalidate();
 zenChime.stop();
 if(restoreMusic&&music.getAttribute('aria-pressed')!=='true')music.click()
});

window.addEventListener('hashchange',readingLink);
readingLink();

// A portable, explicitly requested copy. Files are read on the device only.
function portableNotes(){
 return `<details class="portable">
  <summary>备份与接续印册</summary>
  <p>备份文件含全部到访顺序、日期和私人手记，请妥善保存。换浏览器或设备时，在这里选取文件，就能接着记录。</p>
  <div><a download="闻钟·印册与手记.json" href="#" data-backup>下载备份</a>
   <button data-restore>选取备份</button><input id="backupFile" type="file" accept=".json,application/json" hidden>
  </div>
  <div class="restore-preview" aria-live="polite"></div>
 </details>`
}
function validDate(value){
 if(typeof value!=='string'||!/^\d{4}\.\d{2}\.\d{2}$/.test(value))return false;
 const [year,month,day]=value.split('.').map(Number),date=new Date(year,month-1,day);
 return date.getDate()===day&&date.getMonth()===month-1&&date.getFullYear()===year
}
function mergeBook(file){
 const legacy=file?.collection==='长安寺念'&&file.version===1;
 if(!legacy&&!(file?.collection==='changan-atlas'&&[2,3].includes(file.version)))throw Error();
 const allowed=legacy?scrollBooks.temples.ids:file.version===2?scrollBooks.atlas.ids:atlasOrder;
 if(!Array.isArray(file.visits)||file.visits.length>allowed.length||
    !Array.isArray(file.journal)||file.journal.length>allowed.length)throw Error();
 const copy=JSON.parse(JSON.stringify(state));
 let count=0,entries=0;
 const getId=n=>{
  const id=atlas.findIndex(t=>t.name===n);
  if(!allowed.includes(id))throw Error();
  return id
 };
 const imported=new Set();
 for(const {name,day} of file.visits){
  const i=getId(name);
  if(imported.has(i)||(day!==null&&!validDate(day)))throw Error();
  imported.add(i);
  if(!copy.seen.includes(i)){copy.seen.push(i);count++}
  if(!copy.days[i]&&day)copy.days[i]=day
 }
 const written=new Set();
 for(const {name,note} of file.journal){
  const i=getId(name);
  if(written.has(i)||typeof note!=='string'||note.length>1000000)throw Error();
  written.add(i);
  const prev=copy.notes[i]||'';
  if(!note.trim()||prev.includes(note))continue;
  copy.notes[i]=prev&&!note.startsWith(prev)?prev+'\n\n〔接续手记〕\n'+note:note;
  entries++
 }
 for(const [scope,{date,backup,ids}] of Object.entries(scrollBooks)){
  if(!scrollReady(scope,copy)||validDate(copy[date]))continue;
  copy[date]=ids.every(i=>imported.has(i))&&validDate(file[backup])?file[backup]:localDay()
 }
 return {copy,count,entries}
}
reader.addEventListener('click',e=>{
 const a=e.target.closest('[data-backup]');
 if(a){
  const archive={collection:'changan-atlas',version:3,
   visits:state.seen.map(i=>({name:atlas[i].name,day:state.days[i]||null})),
   journal:atlasOrder.filter(i=>state.notes[i]).map(i=>({name:atlas[i].name,note:state.notes[i]})),
   finished:state.completedOn||null,atlasFinished:state.atlasCompletedOn||null,journeyFinished:state.journeyCompletedOn||null};
  const url=URL.createObjectURL(new Blob([JSON.stringify(archive,null,2)],{type:'application/json'}));
  a.href=url;setTimeout(()=>URL.revokeObjectURL(url),30000)
 }
 if(e.target.closest('[data-restore]'))$('#backupFile').click()
});
reader.addEventListener('change',async e=>{
 if(e.target.id!=='backupFile')return;
 const file=e.target.files[0],info=reader.querySelector('.restore-preview');
 if(!file)return;
 e.target.value='';info.textContent='';
 try{
  if(file.size>12*1024*1024)throw Error();
  const {copy,count,entries}=mergeBook(JSON.parse(await file.text()));
  if(!info.isConnected)return;
  info.textContent='将新增 '+count+' 枚印记、接续 '+entries+' 篇手记。本机已有顺序优先，不同文字会一同保留。';
  const join=document.createElement('button');
  join.textContent='确认合并';
  join.onclick=()=>{
   const previous=state;
   state=copy;
   if(!save()){state=previous;info.textContent='未能保存。原有内容未变。';return}
   pins();listing('notes');
   if(!scrollReady(editionScroll,previous)&&scrollReady(editionScroll))showScroll(editionScroll);
   else if(cityEdition&&!scrollReady('temples',previous)&&scrollReady('temples'))showScroll('temples');
   else toast('已接续印册与手记')
  };
  info.appendChild(join)
 }catch{info.textContent='无法识别这个文件。请选择从印册下载的 JSON 备份。'}
});

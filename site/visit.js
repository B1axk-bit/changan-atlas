const ceremony=$('#celebrate');
const paper=$('#paper');
const markText=i=>seen(i)?icon('check')+'已到访':icon('plus')+'到访打卡';
function localDay(){
 const d=new Date();
 return [d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('.')
}
function checkIn(i,b){
 const box=reader.querySelector('.arrival');
 if(seen(i)){
  box.innerHTML=`${stamp(i)}<span>${state.days[i]||'已到访'} · ${seals[i]}</span>
   <button data-cancel-visit>保留</button><button data-remove>撤销打卡</button>`;
  box.hidden=false;
  return
 }
 state.seen.push(i);
 state.days[i]=localDay();
 const complete=state.seen.length===temples.length;
 if(complete)state.completedOn=state.days[i];
 const saved=save();
 pins();
 b.innerHTML=markText(i);
 b.classList.add('marked');
 box.innerHTML=`${stamp(i)}<span>收下「${seals[i]}」<small>${state.days[i]}　·　第 ${state.seen.length} 枚印记</small></span>
  ${complete?'<button data-scroll-book>展开长卷</button>':'<button data-cancel-visit aria-label="收起印记">'+icon('x')+'</button>'}`;
 box.hidden=false;
 if(!saved)box.querySelector('small').textContent='本次打卡未能写入浏览器';
 if(complete)showScroll()
}
function undoVisit(i){
 state.seen=state.seen.filter(v=>v!==i);
 delete state.days[i];
 delete state.completedOn;
 const saved=save();
 pins();
 const b=reader.querySelector('[data-seen]');
 b.innerHTML=markText(i);b.classList.remove('marked');
 reader.querySelector('.arrival').hidden=true;
 if(saved)toast('已撤销本次打卡，手记仍保留')
}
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
 c.drawImage($('header .bell'),426,95,82,82);
 c.drawImage($('header .lettering'),525,109,250,56);
 write('十 八 寺 圆 满',600,293,86,ink,'Headings');
 const name=creditName.value.trim();
 const date=state.completedOn?dayWords(state.completedOn):'西安十八寺';
 write((name?name+'　·　':'')+date,600,393,37,brown,'Zhuque',940);
 rule(446);
 state.seen.forEach((i,n)=>{
  const cx=260+340*(n%3),cy=548+190*Math.floor(n/3);
  const solid=[0,2,5,7,11,14,16].includes(i);
  c.save();c.translate(cx,cy);c.rotate([-.055,.028,-.019,.046,-.038][n%5]);
  c.strokeStyle=pigment;c.fillStyle=pigment;c.lineWidth=5.2;
  c.beginPath();
  if(c.roundRect)c.roundRect(-62,-62,124,124,[9,5,10,6]);else c.rect(-62,-62,124,124);
  c.stroke();
  if(solid){c.fill();c.strokeStyle='#f8ead0';c.lineWidth=2;c.strokeRect(-57,-57,114,114)}
  [...seals[i]].forEach((v,j)=>write(v,(j%2?1:-1)*27,j<2?-27:27,52,solid?'#fff7e4':pigment,'Brush'));
  c.restore();
  write(temples[i].name,cx,cy+101,38,ink,'Zhuque',305)
 });
 rule(1659);
 write('一寺一念，步步长安',600,1768,44,ink);
 write('西 安 十 八 寺 寻 访 留 念',600,1841,26,brown)
}
async function showScroll(){
 if(state.seen.length!==temples.length||ceremony.open)return;
 restoreMusic=music.getAttribute('aria-pressed')==='true';
 if(restoreMusic)music.click();
 $('#firstStop').textContent=temples[state.seen[0]].name;
 $('#lastStop').textContent=temples[state.seen.at(-1)].name;
 const saveBtn=$('#keepPaper');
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
  <p>备份文件含到访顺序、日期和私人手记，请妥善保存。换浏览器或设备时，在这里选取文件，就能接着记录。</p>
  <div><a download="长安寺念·印册与手记.json" href="#" data-backup>下载备份</a>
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
 if(file?.collection!=='长安寺念' || file.version!==1 ||
   !Array.isArray(file.visits)||file.visits.length>temples.length||
   !Array.isArray(file.journal)||file.journal.length>temples.length)throw Error();
 const copy=JSON.parse(JSON.stringify(state));
 let count=0,entries=0;
 const getId=n=>{
  const id=temples.findIndex(t=>t.name===n);
  if(id<0)throw Error();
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
 if(copy.seen.length===temples.length&&!copy.completedOn){
  copy.completedOn=imported.size===temples.length&&validDate(file.finished)?file.finished:localDay()
 }
 return {copy,count,entries}
}
reader.addEventListener('click',e=>{
 const a=e.target.closest('[data-backup]');
 if(a){
  const archive={collection:'长安寺念',version:1,
   visits:state.seen.map(i=>({name:temples[i].name,day:state.days[i]||null})),
   journal:order.filter(i=>state.notes[i]).map(i=>({name:temples[i].name,note:state.notes[i]})),
   finished:state.completedOn||null};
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
   if(previous.seen.length<temples.length&&state.seen.length===temples.length)showScroll();
   else toast('已接续印册与手记')
  };
  info.appendChild(join)
 }catch{info.textContent='无法识别这个文件。请选择从「长安寺念」下载的 JSON 备份。'}
});

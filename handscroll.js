// Original lines for this atlas. The two phrases read right to left in the margin.
const albumLines=[
 ['城隅一院红墙','为远客留灯'],
 ['石上衣纹','犹带长安风'],
 ['雁塔晨钟','漫过十三重檐'],
 ['藤花落尽','才知枝有几弯'],
 ['一行斜阳','读到唐碑末尾'],
 ['乐游原上','樱花有早迟'],
 ['一座石塔','刻下云与海'],
 ['院深人静','夕照渐上塔尖'],
 ['樊川日暮','三塔影相逢'],
 ['人过石阶下','台上又一重天'],
 ['山门两畔','青砖织成锦'],
 ['塔迁高处','潭月留在诗里'],
 ['银杏落一叶','多见一片瓦'],
 ['山路一折','沣声又远些'],
 ['从一根椽','读得一座殿'],
 ['双塔之间','借一笔终南'],
 ['蓝溪入竹','秋蝶引山行'],
 ['一壁人间','侧耳听经'],
 ['两山隔一水','戒本共一灯'],
 ['一塔旁','渐有百塔'],
 ['一层一转身','山色入空门'],
 ['塔边过客','书声出小巷'],
 ['绳垂二百尺','汲得半瓮天'],
 ['众手熔铁','一声满村'],
 ['塔下一扇门','千年才开'],
 ['经卷合时','松风未歇'],
 ['崖开一面','俯见泾河'],
 ['曲江一片花','随水到谁家'],
 ['碑前读一字','墨外有千年'],
 ['台上春风起','犹闻殿上声']
];
function inkCaption(i){
 const line=albumLines[i];
 return `<span class="inscribed-verse"><span>${line[0]}</span><span>${line[1]}</span></span>`
}
function paintSignature(i){
 const n=visibleVisits();
 const haveStart=seen(7)&&seen(8)&&!guestBook;
 const first=haveStart?['香积寺听钟','兴教寺看塔']:cityEdition?['一片花飞','一城旧事']:['古木无人径','深山何处钟'];
 const text=albumLines[i]||first;
 const seal=typeof i==='number'?seals[i]:haveStart?'樊川初记':cityEdition?'长安清游':'过香积寺';
 const el=$('#marginalia');
 if(el.dataset.seal!==seal){
  el.dataset.seal=seal;
  el.innerHTML=`<div><span>${text[0]}</span><span>${text[1]}</span><b>${[...seal].map(c=>`<i>${c}</i>`).join('')}</b></div>`
 }
 const count=['零','一','两','三','四','五','六','七','八','九','十','十一','十二','十三','十四','十五','十六','十七','十八','十九','二十','二十一','二十二','二十三','二十四','二十五','二十六','二十七'];
 const label=cityEdition?'二十一处':'二十七寺';
 const progress=n===0?'尚未落印':n===visibleOrder.length?'圆满':'已访'+count[n]+(cityEdition?'处':'座');
 $('#poetic-count').textContent=label+' · '+progress;
}
function bindPainting(){
 bindTitleBell();
 const ink=$('#pins');
 let left;
 const show=evt=>{
  const t=evt.target.closest('.pin');
  if(!t||t.inert)return;
  clearTimeout(left);
  paintSignature(+t.dataset.i)
 };
 ink.addEventListener('pointerover',evt=>{if(evt.pointerType==='mouse')show(evt)});
 ink.addEventListener('focusin',show);
 ink.addEventListener('pointerleave',()=>{left=setTimeout(()=>{if(!reader.open)paintSignature()},1200)});
 reader.addEventListener('close',()=>{clearTimeout(left);paintSignature()});
 $('#journey-link').onclick=()=>listing('notes');
 $('#music').innerHTML=`<svg viewBox="0 0 48 79" aria-hidden="true">
 <path stroke="#5b442f" stroke-width="1.15" d="M24 0v19M24 44v14"/>
 <g class="fuurin">
 <path d="M20 23q-2-6 4-7 5 0 4 7M24 16c-3-6-7-4-6-2s3 2 6 1c4-3 6-4 6-1s-2 2-6 1" fill="none" stroke="currentColor" stroke-width="1.6"/>
 <path d="M22 20h4l1 2c11 1 11 15 13 17l2 1 1 2q-16 5-38 0l2-3c5-3 1-16 14-17z" fill="currentColor"/>
 <path d="M14 31q10 3 20 0m-21 3q10 3 22 0m-24 6q13 3 27 0M21 24q-4 1-5 5" fill="none" stroke="#e8e0bf" stroke-width=".95"/>
 <path d="M24 44v11" stroke="currentColor" stroke-width="1.1"/>
 <circle cx="24" cy="47" r="2.5" fill="currentColor"/>
 <path d="M24 53q-4 2-1 4l-5 13 5-2 3-9q2-4-2-6Z" fill="#a73d28"/>
 <path d="M25 56l5 18-3-3-3-13" fill="#bd6040"/></g></svg>`;
}

// One strike per gesture. Starting a reading releases the title's voice so
// the bell exercises can use the same synthesizer independently.
function bindTitleBell(){
 const button=$('#strikeBell');
 let timer,request=0;
 function silence(stop=true){
  if(button.getAttribute('aria-pressed')!=='true')return;
  ++request;
  clearTimeout(timer);
  if(stop)zenChime.stop();
  button.setAttribute('aria-pressed','false');
  button.setAttribute('aria-label',button.title='听一声钟')
 }
 button.onclick=async()=>{
  if(button.getAttribute('aria-pressed')==='true')return silence();
  const n=++request;
  button.setAttribute('aria-pressed','true');
  button.setAttribute('aria-label',button.title='止声');
  const playing=await zenChime.play();
  if(n!==request)return;
  if(playing)timer=setTimeout(()=>silence(false),7000);
  else{silence();toast('此设备暂时无法播放声音')}
 };
 document.addEventListener('click',e=>{
  if(!button.contains(e.target)&&e.target.closest('button'))silence()
 },true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')silence()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)silence()});
 window.addEventListener('pagehide',()=>silence())
}

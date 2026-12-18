/* A session is local to this dialog. Only an explicitly saved note reaches the atlas. */
(() => {
 const sit=$('#sit'), pane=sit.querySelector('.z-page'), leave=sit.querySelector('.z-leave');
 const feedback=sit.querySelector('.z-status');
 const modes=['随景','观息','静默'];
 const breath={
  title:'一息之间',intro:'让呼吸照常来去，留意鼻尖或胸腹的一点起伏。',
  cues:['找个舒服的坐姿，任呼吸自然来去','留意一次吸气，和紧接着的一次呼气','若是心思走远了，回来感受下一次呼吸','听一听四周，也感受脚下的地面'],
  reflect:'这一刻，身体哪里最放松？'
 };
 const quiet={title:'一刻无言',intro:'坐得舒服就好。这一段时间，画上不再出现提示。',cues:[],reflect:'静静坐过，什么还留在心里？'};
 let temple=7,mode=0,seconds=60,sound=false,screen='',musicBefore=false,fromReader=false;
 let deadline=0,remaining=0,task=0,run=0,activeCue=-1,paused=false,showTime=false;
 let lock,lockRequest=0,soundRequest=0;
 const practice=()=>[practices[temple],breath,quiet][mode];
 const backLabel=()=>fromReader?'回到寺院':'返回舆图';
 const button=(act,inside,attrs='')=>`<button data-z="${act}" ${attrs}>${inside}</button>`;
 const mark=()=>`<div class="z-image">${art(temple)}<span class="z-corner">${stamp(temple)}</span>
   <div class="z-waves" aria-hidden="true"><i></i><i></i><i></i></div></div>`;
 function page(name,html,focus='h2'){
  screen=name;
  sit.dataset.page=name;
  leave.innerHTML=icon('x')+'<span>'+backLabel()+'</span>';
  feedback.textContent='';
  pane.innerHTML=html;
  sit.scrollTop=0;
  pane.querySelector(focus)?.focus({preventScroll:true})
 }
 function open(i){
  if(sit.open)return;
  temple=i;
  fromReader=reader.open;
  musicBefore=music.getAttribute('aria-pressed')==='true';
  if(musicBefore)music.click();
  hideSearch();
  sit.showModal();
  setup()
 }
 function leaveRoom(){
  stopTimer();
  hush();
  sit.close();
  pane.replaceChildren();
  screen='';
  if(musicBefore&&music.getAttribute('aria-pressed')!=='true')music.click();
  if(location.hash.startsWith('#sit')){try{history.replaceState(null,'',location.pathname+location.search)}catch{}}
 }
 function setup(){
  const p=practice();
  page('ready',`
   <div class="z-place">
    ${button('prev',icon('back'),'aria-label="上一座寺"')}
    ${mark()}
    ${button('next',icon('go'),'aria-label="下一座寺"')}
   </div>
   <div class="z-settings">
    ${button('pick',temples[temple].name+icon('down'),'class="z-choose" aria-label="选择寺院，当前'+temples[temple].name+'"')}
    <h2 tabindex="-1" id="z-title">${p.title}</h2>
    <p class="z-intro">${p.intro}</p>
    <div class="z-option" role="group" aria-label="静坐方式">${modes.map((m,n)=>button('mode',m,`data-value="${n}" aria-pressed="${mode===n}"`)).join('')}</div>
    <div class="z-option z-length" role="group" aria-label="时长">${[1,3,5,10].map(n=>button('length',n+' 分钟',`data-value="${60*n}" aria-pressed="${seconds===60*n}"`)).join('')}</div>
    <div class="z-tools">
     ${button('sound',icon('bell')+'起止钟声<i></i>',`role="switch" aria-checked="${sound}"`)}
     ${button('preview','试听')}
    </div>
    ${button('start',icon('lotus')+'开始静坐','class="z-primary"')}
    ${button('learn','宗派与来历'+icon('go'),'class="z-more"')}
   </div>`)
 }
 function selectTemple(){
  page('select',`<h2 tabindex="-1">择一寺静坐</h2>
   <div class="z-list">${order.map(i=>button('temple',`${art(i)}<span>${temples[i].name}<small>${practices[i].title}</small></span>`,`data-value="${i}" aria-pressed="${i===temple}"`)).join('')}</div>
   ${button('ready',icon('back')+'返回')}`)
 }
 function learn(){
  const l=lineages[temple];
  page('learn',`<div class="z-info">
   ${button('ready',icon('back')+'回到静坐')}
   <h2 tabindex="-1">${temples[temple].name}</h2>
   <h3>${l.school} · ${l.status}</h3>
   <p>${l.line}</p><h3>${l.concept}</h3><p>${l.meaning}</p>
   <h3>从寺院到静坐</h3><p>${meditationOrigin[temple]}</p>
   <p class="z-inspiration">本页是取意于寺院景物的日常静心练习。各宗的正式修持，请向寺院请益。</p>
   ${button('history','读完整寺史'+icon('go'))} ${button('ready','回到静坐','class="z-primary"')}
  </div>`)
 }
 function hush(){soundRequest++;zenChime.stop()}
 async function ring(){
  const id=++soundRequest;
  if(!await zenChime.play()&&soundRequest===id&&sit.open)feedback.textContent='当前设备无法播放钟声，仍可安静地坐一会儿。'
 }
 function release(){
  lockRequest++;
  if(lock){lock.release().catch(()=>{});lock=null}
 }
 async function keepAwake(){
  if(!navigator.wakeLock||document.hidden||lock)return;
  const seq=++lockRequest;
  try{
   const hold=await navigator.wakeLock.request('screen');
   if(seq!==lockRequest){await hold.release();return}
   lock=hold;
   hold.addEventListener('release',()=>{if(lock===hold)lock=null},{once:true})
  }catch{}
 }
 function stopTimer(){clearTimeout(task);run++;release()}
 function start(){
  hush();
  remaining=seconds*1000;
  showTime=false;paused=false;activeCue=-1;
  page('live',`
   <div class="z-horizon">
    ${mark()}
    <h2 tabindex="-1">${temples[temple].name} · ${practice().title}</h2>
   </div>
   <div class="z-quiet">
    <div class="z-verse" role="status" aria-live="polite"></div>
    <div class="z-bottom">
     ${button('clock','','aria-label="显示剩余时间"')}
     <div class="z-controls">
      ${button('sound','','aria-label="钟声"')}
      ${button('pause',icon('pause'),'aria-label="暂停静坐"')}
      ${button('finish','结束')}
     </div>
    </div>
   </div>`);
  sit.classList.remove('z-paused');
  soundControl();
  if(sound)ring();
  resume()
 }
 function soundControl(){
  const b=pane.querySelector('[data-z="sound"]');
  if(screen==='ready'){b.setAttribute('aria-checked',sound);return}
  b.innerHTML=icon('bell')+(sound?'钟声':'静音');
  b.setAttribute('aria-label',sound?'关闭钟声':'开启钟声');
  b.setAttribute('aria-pressed',sound)
 }
 function clock(){
  const b=pane.querySelector('[data-z="clock"]');
  const n=Math.ceil(remaining/1000);
  const display=showTime||paused;
  const text=display?String(Math.floor(n/60)).padStart(2,'0')+' : '+String(n%60).padStart(2,'0'):'看余时';
  if(b.dataset.text===text)return;
  b.dataset.text=text;
  b.innerHTML=(display?'':icon('clock'))+text;
  b.setAttribute('aria-label',display?'剩余 '+text+(paused?'':'，点按隐藏'):'显示剩余时间')
 }
 function updateCue(){
  const elapsed=seconds-remaining/1000;
  const times=[0,Math.min(30,seconds*.24),seconds*.53,seconds-Math.min(22,seconds*.18)];
  const index=times.filter(t=>elapsed>=t).length-1;
  const next=practice().cues[index];
  if(!next||index===activeCue)return;
  activeCue=index;
  const box=pane.querySelector('.z-verse');
  const lines=next.split('，');
  box.innerHTML=`<div>${lines[0]}<br>${lines[1]}</div>`
 }
 function tick(version){
  if(version!==run||paused||screen!=='live')return;
  clearTimeout(task);
  remaining=Math.max(0,deadline-Date.now());
  if(remaining<=0){finish(true);return}
  updateCue();clock();
  task=setTimeout(()=>tick(version),Math.min(remaining,500))
 }
 function resume(){
  deadline=Date.now()+remaining;
  keepAwake();
  tick(++run)
 }
 function pause(){
  if(!paused){
   remaining=Math.max(0,deadline-Date.now());
   if(!remaining){finish(true);return}
   stopTimer();hush()
  }
  paused=!paused;
  sit.classList.toggle('z-paused',paused);
  const b=pane.querySelector('[data-z="pause"]');
  b.setAttribute('aria-label',paused?'继续静坐':'暂停静坐');
  b.innerHTML=icon(paused?'play':'pause');
  pane.querySelector('.z-verse').hidden=paused;
  if(paused){
   b.parentNode.insertAdjacentHTML('beforebegin','<p class="z-rest">已暂停</p>');
   clock()
  }else{
   pane.querySelector('.z-rest')?.remove();
   resume()
  }
 }
 function finish(natural){
  const late=Date.now()-deadline;
  stopTimer();hush();
  sit.classList.remove('z-paused');
  const p=practice();
  page('end',`
   ${mark()}
   <div class="z-after">
    <h2 tabindex="-1">慢慢收心</h2>
    <p class="z-placeName">${temples[temple].name} · ${p.title}</p>
    <label for="z-note">${p.reflect}</label>
    <textarea id="z-note" placeholder="想写的话，留一句在这里……" rows="2" maxlength="600"></textarea>
    <small>写入本机的寺院手记，可跳过。</small>
    <div class="z-endActions">
     ${button('ready','再坐一会儿')}
     ${button('save',icon('write')+'收入手记','class="z-primary" disabled')}
    </div>
    ${button('leave',backLabel()+icon('go'),'class="z-more"')}
   </div>`);
  if(natural&&sound&&late<3500)ring()
 }
 function addNote(){
  const el=pane.querySelector('#z-note'),text=el.value.trim();
  if(!text||el.readOnly)return;
  const date=new Date().toLocaleDateString('zh-CN');
  const previous=state.notes[temple]||'';
  state.notes[temple]=(previous?previous+'\n\n':'')+'〔'+date+' · '+practice().title+'〕\n'+text;
  if(!save()){
   if(previous)state.notes[temple]=previous;else delete state.notes[temple];
   feedback.textContent='未能写入，请复制留存。';return
  }
  if(reader.open&&current===temple&&$('#note'))$('#note').value=state.notes[temple];
  el.readOnly=true;
  const b=pane.querySelector('[data-z="save"]');
  b.disabled=true;b.innerHTML=icon('check')+'已收入手记';
  pane.querySelector('.z-after small').textContent='已追加到「'+temples[temple].name+'」手记，原有文字已保留。'
 }
 sit.addEventListener('input',e=>{
  if(e.target.id==='z-note')pane.querySelector('[data-z="save"]').disabled=!e.target.value.trim()
 });
 sit.addEventListener('click',e=>{
  const b=e.target.closest('button[data-z]');if(!b)return;
  const act=b.dataset.z,n=Number(b.dataset.value);
  switch(act){
   case 'leave':leaveRoom();break;
   case 'prev':case 'next':
    temple=order[(order.indexOf(temple)+(act==='prev'?-1:1)+order.length)%order.length];
    setup();pane.querySelector('[data-z="'+act+'"]').focus({preventScroll:true});break;
   case 'pick':selectTemple();break;
   case 'temple':temple=n;mode=0;setup();break;
   case 'mode':case 'length':
    if(act==='mode')mode=n;else seconds=n;
    setup();pane.querySelector(`[data-z="${act}"][data-value="${n}"]`).focus({preventScroll:true});break;
   case 'sound':sound=!sound;if(!sound)hush();soundControl();break;
   case 'preview':ring();break;
   case 'start':start();break;
   case 'pause':pause();break;
   case 'clock':if(!paused){showTime=!showTime;clock()}break;
   case 'finish':finish(false);break;
   case 'save':addNote();break;
   case 'ready':hush();setup();break;
   case 'learn':learn();break;
   case 'history':leaveRoom();if(temple!==current)origin='';detail(temple,0);break
  }
 });
 sit.addEventListener('cancel',e=>{
  e.preventDefault();
  if(screen==='learn'||screen==='select')setup();else leaveRoom()
 });
 sit.addEventListener('keydown',e=>{
  if(screen==='live'&&e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();pause()}
 });
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden||screen!=='live'||paused)return;
  tick(run);
  if(screen==='live')keepAwake()
 });
 $('#sitNav').onclick=()=>open(temple);
 reader.addEventListener('click',e=>{
  const b=e.target.closest('[data-sit]');
  if(b){mode=0;open(+b.dataset.sit)}
 });
 function direct(){
  if(!/^#sit(?:\/|$)/.test(location.hash))return;
  const i=Number(location.hash.split('/')[1]);
  if(!sit.open)open(Number.isInteger(i)&&temples[i]?i:7)
 }
 window.addEventListener('hashchange',direct);
 direct()
})();

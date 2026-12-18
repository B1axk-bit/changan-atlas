let openSchool=null;
function impression(t){
 return `<span aria-hidden="true" class="impression${t.hue?'':' plain'}" style="--hue:${t.hue||'#665f51'}">${t.seal}</span>`
}
function sealButton(i){
 const t=i===6?middleWay:subjectFor(i),title=i===6?'中观学派 · 三论宗':t.slug?'读懂'+t.name:'寺史专题 · '+t.name;
 return `<button class="seal-key" title="${title}" aria-label="${temples[i].name}，${title}" aria-haspopup="dialog">${i===6?'<span aria-hidden="true" class="impression joined" style="--hue:#33696a"><span>中观</span><span>三论</span></span>':impression(t)}</button>`
}
function applySchoolFilter(t){
 activeSubject=t;
 if(reader.open)reader.close();
 reset();
 for(const pin of $$('.pin'))pin.inert=!!t&&!t.members.includes(+pin.dataset.i);
 const bar=$('.subject-filter');
 $('.legend:not(.subject-filter)').hidden=!!t;
 bar.hidden=!t;
 const tab=$('[data-goto="schools"]');
 tab.classList.toggle('chosen',!!t);
 $('[data-goto="map"]').classList.toggle('chosen',!t);
 if(t){
  bar.innerHTML=`<button data-reopen title="重读${t.name}" aria-label="重读${t.name}，${t.members.length}座">${impression(t)}<span class="filter-title">${t.name} ·</span>${t.members.length}座${icon('go')}</button>
  <button data-clear aria-label="清除筛选，显示全图" title="显示全图">${icon('x')}</button>`;
  bar.querySelector('[data-reopen]').focus({preventScroll:true})
 }else {bar.innerHTML='';map.focus({preventScroll:true})}
}
function mapLink(t,short=false){
 return `<button class="find-on-map" data-locate="${t.slug}" title="在地图上看${t.name}" aria-label="在地图上看${t.name}，${t.members.length}座">${icon('map')}${short?'看图':'地图上看 · '+t.members.length+'座'}</button>`
}
function schoolTop(back,label){
 return `<div class="paper-top">${closeBtn}<button class="backText" ${back}>${icon('back')}${label}</button></div>`
}
function lineageIndex(part=''){
 origin='schools';
 const key=t=>`<section class="catalog-line" style="--hue:${t.hue}">
  <button class="read-row" data-read="${t.slug}">${impression(t)}
   <span><b>${t.name}${icon('go')}</b><span>${t.question}</span></span></button>
  <div class="catalog-links">${t.members.map(i=>`<button data-line="${i}">${temples[i].name}</button>`).join('')}</div>
  ${mapLink(t,true)}</section>`;
 openBook(`${schoolTop('data-more',cityEdition?'舆图名录':'古寺名录')}
  <div class="atlas-title"><h2 id="heading">宗派<span class="joiner">与</span>寺史</h2><button class="hear-story" data-hear="">${icon('bell')}同听一声钟 ${icon('go')}</button></div>
 <p class="map-key">${cityEdition?'八条传承，五处寺史。':'九条传承，十二处寺史。'}循印寻寺，也可以从一部论书读起。</p>
 ${cityEdition?'':sanjieLink()}
 ${comparisonLink('message','in-index')}
 ${middleIntro()}
 <div class="catalog">${traditions.map(key).join('')}</div>
 <section class="themes">
 <div class="themes-head"><h3>寺史专题</h3>${mapLink(topicSet)}</div>
 <p class="map-key">译经、信仰和仪礼常为不同宗派共有。这些寺院的故事，从文献和遗物说起。</p>
 <div class="theme-list">${templeTopics.map(t=>`<button data-line="${t.id}">${impression(t)}<span>${temples[t.id].name}<small>${t.name}</small></span>${icon('go')}</button>`).join('')}</div>
 </section>`,'school-book line-index');
 if(part==='themes')reader.querySelector('.themes').scrollIntoView({block:'start'})
}
function schoolPage(slug){
 const t=schoolBySlug(slug);
 if(!t)return;
 if(t===middleWay)return middlePage();
 if(t===sanjie)return sanjiePage();
 origin='tradition';openSchool=t;
 const citations=t.sources.map(([i,n])=>lineages[i].refs[n]).map(([label,url])=>url?`<a href="${url}" rel="noreferrer noopener" target="_blank">${label} ↗</a>`:`<span>${label}</span>`).join('');
 const places=t.members.map(i=>`<button data-line="${i}">${art(i)}<span>${temples[i].name}<small>${lineages[i].status}</small></span>${icon('go')}</button>`).join('');
 openBook(`${schoolTop('data-schools','宗派与寺史')}
 <div class="school-leaf" style="--hue:${t.hue}">
  <div class="chapter-head">
   ${impression(t)}<div><h2 id="heading">${t.name}</h2><span>${t.lead}</span></div>
   ${mapLink(t)}
  </div>
  <div class="chapter-body">
   <h3>${t.question}</h3><p>${t.opening}</p>
   ${slug==='weishi'?comparisonLink('rope','in-essay'):''}
   ${['sanlun','gelug'].includes(slug)?middleThread():''}
   <h3>${t.idea}</h3><p>${t.teaching}</p>
   <h3>长安因缘</h3><p>${t.history}</p>
   <div class="chapter-stops">${places}</div>
   <div class="aside-reading"><p>${t.aside}</p><button data-line="${t.link}">参读 · ${temples[t.link].name}${icon('go')}</button></div>
   <details class="sources"><summary>原典与延伸阅读</summary>${citations}</details>
   <button data-hear="${slug}" class="compare-link">${icon('bell')}<span>同听一声钟<small>${t.bell[0]}</small></span>${icon('go')}</button>
  </div>
 </div>`,'school-book school-reading')
}
function bellPage(slug='jingtu'){
 origin='schools';
 openBook(`${schoolTop('data-schools','宗派与寺史')}
  <div class="bell-view">
   <div class="bell-scene"><h2 id="heading">同听一声钟</h2>
   <p>选一方印，换一个问题。</p>
   <button class="ring-once" data-sound aria-pressed="false">${icon('bell')}<span>听钟</span></button></div>
   <div class="bell-tabs" role="group" aria-label="选择传承">${[middleWay,...traditions].map(t=>`<button data-listen="${t.slug}" aria-label="${t.name}" title="${t.name}">${impression(t)}</button>`).join('')}</div>
   <div class="bell-words" aria-live="polite"></div>
   <p class="bell-note">这里借一声钟作比喻，帮助理解不同传承的关切。各寺修学仪轨请依本寺指导。</p>
  </div>`,'school-book bell-reading');
 hearAs(slug)
}
function hearAs(slug){
 const t=schoolBySlug(slug);
 reader.querySelectorAll('[data-listen]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.listen===slug));
 reader.querySelector('.bell-words').innerHTML=`<section style="--hue:${t.hue}"><span>${t.name}　·　${t.lead}</span><h3>${t.bell[0]}</h3><p>${t.bell[1]}</p>
 <button data-read="${slug}">读懂${t.name}${icon('go')}</button></section>${['zhongguan','weishi'].includes(slug)?comparisonLink('bell','in-bell'):''}`
}
async function ringOnce(b){
 const label=b.querySelector('span');
 const resetBell=()=>{label.textContent='听钟';b.setAttribute('aria-pressed','false')};
 if(b.getAttribute('aria-pressed')==='true'){
  clearTimeout(b.stopTimer);zenChime.stop();resetBell();return
 }
 b.setAttribute('aria-pressed','true');label.textContent='止声';
 if(await zenChime.play())b.stopTimer=setTimeout(resetBell,7000);
 else if(b.isConnected&&b.getAttribute('aria-pressed')==='true'){resetBell();toast('此设备暂时无法播放声音')}
}
function handleSchoolAction(a,b){
 if(reader.matches('.bell-reading,.twin-book,.sj-reading')&&!('sound' in a||'listen' in a||'core' in a||'topcases' in a||'sjScene' in a||'sjGo' in a||'facsimile' in a))zenChime.stop();
 if(compareAction(a))return true;
 if(a.gatha!==undefined)readVerse(+a.gatha);
 else if(a.read)schoolPage(a.read);
 else if(a.locate)applySchoolFilter(mapSubject(a.locate));
 else if('themes' in a)lineageIndex('themes');
 else if('hear' in a)bellPage(a.hear||undefined);
 else if('listen' in a)hearAs(a.listen);
 else if('sound' in a)ringOnce(b);
 else return false;
 return true
}

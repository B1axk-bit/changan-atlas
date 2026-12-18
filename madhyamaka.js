// One line of thought can cross more than one tradition on the atlas.
const middleWay={
 name:'中观学派',seal:'中观',slug:'zhongguan',hue:'#33696a',members:[6,0],
 aliases:['中观','中观宗','中观宗派','中观派','中观学派','中观学','中观论','中论','《中论》','中道','性空','缘起性空','二谛','龙树','提婆','吉藏','madhyamaka','mādhyamaka'],
 question:'塔是空的，影从何来？',lead:'缘起性空 · 二谛',
 bell:['钟声散去，空是从那时才开始的吗？','钟声最响的那一刻，就已经离不开钟、槌和撞击。它正在响，也正在变。中观说的“空”，在声音响起时就能体会，无须等到万籁俱寂。']
};
const middlePages=[
 ['因缘所生法','缘起','请想象一束斜阳穿过窗格，落在草堂寺的舍利塔上。石面、窗格、日光、地砖都在，才有眼前这一道影。云往前走一点，影子的边缘就淡了。'],
 ['我说即是空','性空','最清楚的那一刻，塔影也已经是“空”的。它找不到一个能够离开光、塔和地面，凭自己成立的本性。中观所破的，正是这种独立自存的“自性”。'],
 ['亦为是假名','假名','你说“看那道塔影”，同伴立刻就知道往哪里看。“塔影”是依着眼前的明暗、轮廓和位置取的名字。这样的名字可以指路，也要经得起察看，不能随口把一片水渍也唤作塔影。'],
 ['亦是中道义','中道','若影子有不依条件的自性，日光变了，它凭什么变？若说全然没有，两个人又怎么能指认同一道影？看见缘起，就能松开对“永远实有”和“全然虚无”两端的执取。中道也就无须在两端之间取一个折中。']
];
function middleIntro(){
 return `<div class="cross-reading">
  <button data-read="zhongguan">${impression(middleWay)}<span><b>中观学派 ${icon('go')}</b>
  <span>同读一部《中论》</span><small>草堂寺的三论　·　广仁寺的格鲁</small></span>
  <span class="pair-ink">${art(6)}${art(0)}</span></button>
  ${mapLink(middleWay,true)}</div>`
}
function middleThread(){
 return `<button class="middle-thread" data-read="zhongguan">${impression(middleWay)}<span>中观学派<small>从草堂寺到广仁寺，同读《中论》</small></span>${icon('go')}</button>`
}
function middleStop(i,slug,study){
 return `<section><button data-line="${i}">${art(i)}<span>${temples[i].name}<small>${i===6?'汉地 · 三论宗':'藏传 · 格鲁派'}</small></span>${icon('go')}</button>
  <p>${study}</p><button class="branch" data-read="${slug}">读懂${schoolBySlug(slug).name} ${icon('go')}</button></section>`
}
function middlePage(){
 origin='tradition';openSchool=middleWay;
 const tower=byTemple(6).find(p=>p.caption.includes('舍利塔'));
 const readRefs=[
  ['龙树造、青目释、鸠摩罗什译《中论》卷四〈观四谛品〉','https://deerpark.app/cbeta/T1564/4'],
  ['吉藏《中观论疏》卷一，引“因缘所生法”偈','https://deerpark.app/cbeta/T1824/1'],
  lineages[6].refs[2],lineages[6].refs[0],lineages[0].refs[0],
  ['斯坦福哲学百科〈中观学派〉（英文）','https://plato.stanford.edu/entries/madhyamaka/'],
  ['斯坦福哲学百科〈宗喀巴〉，生平及中观著作（英文）','https://plato.stanford.edu/entries/tsongkhapa/']
 ];
 openBook(`${schoolTop('data-schools','宗派与寺史')}
 <div class="school-leaf middle-leaf" style="--hue:${middleWay.hue}">
  <div class="chapter-head">${impression(middleWay)}<div><h2 id="heading">中观学派</h2><span>龙树 · 提婆 · 中论</span></div>${mapLink(middleWay)}</div>
  <div class="chapter-body">
   <h3>${middleWay.question}</h3>
   <p>中观学派，又称中观宗，是印度大乘佛教的重要学派。龙树在《中论》里以缘起说明性空，弟子提婆也以论辩破除对事物自性的执著。读到“空”，不妨先看一座塔。</p>
   ${comparisonLink('message','in-essay')}
   <div class="verse-fold">
    <div class="stupa-view"><button data-shot="${allPhotos.indexOf(tower)}" aria-label="看草堂寺鸠摩罗什舍利塔原图与署名">${thumb(tower)}<span>草堂寺 · 罗什塔 ${icon('fit')}</span></button></div>
    <div class="gatha"><div class="gatha-lines" role="group" aria-label="逐句读偈，从右向左">
     ${middlePages.map(([line,part],i)=>`<button data-gatha="${i}" aria-label="${line}，读${part}">${line}</button>`).join('')}
    </div><small>吉藏《中观论疏》引偈</small></div>
   </div>
   <div class="verse-names" role="group" aria-label="四句偈解读">${middlePages.map(([,part],i)=>`<button data-gatha="${i}">${part}</button>`).join('')}</div>
   <div class="gatha-insight" aria-live="polite"></div>
   <div class="tower-source">影像　${credit(tower)}</div>
   <h3>同一道影，怎样理解二谛？</h3>
   <p>顺着日常的经验，说“石塔在这里，塔影在那里”，这是世俗谛。再追问它们凭什么成立，一直追问下去，没有一样东西有独立的自性，这是胜义谛。所谓“二谛”，都可以从同一座塔来理解。连“空”也是依事物而说的，若把它当成藏在万物背后的实体，又会多一层执著。</p>
   <h3>《中论》在长安的两条线索</h3>
   <p>在草堂寺，线索是译出论书的人。在广仁寺，线索是后来为这部论作注的老师。两座寺分别连着汉、藏两支解读传统。</p>
   <div class="branches">
    ${middleStop(6,'sanlun','401年，鸠摩罗什来到长安。他译出的《中论》《十二门论》和《百论》，经后世讲习，成为三论宗所依的三部论书。隋唐之际，吉藏用“破邪显正”讲中道。草堂寺纪念的是这段译经源流。')}
    ${middleStop(0,'gelug','1408年，宗喀巴为龙树的《中论》作注。他很在意一个问题，承认无自性，怎样同时讲清因果依然成立？清代敕建的广仁寺属于藏传佛教格鲁派。这条线索来自格鲁派对中观的研习。')}
   </div>
   <details class="sources"><summary>偈文里的「空」与「无」 · 原典与出处</summary>
    <p>上面引的是吉藏《中观论疏》卷一的文字。《大正藏》本《中论》卷四〈观四谛品〉偈文作“众因缘生法，我说即是无”，紧接着的青目释作“众因缘生法，我说即是空”。这里的“无”指无自性。塔影是本篇为读者所举的例子。</p>
    ${readRefs.map(([name,url])=>external(url,name+' ↗')).join('')}</details>
   <button data-hear="zhongguan" class="compare-link">${icon('bell')}<span>同听一声钟<small>${middleWay.bell[0]}</small></span>${icon('go')}</button>
  </div>
 </div>`,'school-book school-reading middle-reading');
 readVerse(0)
}
function readVerse(i){
 for(const b of reader.querySelectorAll('[data-gatha]'))b.setAttribute('aria-pressed',Number(b.dataset.gatha)===i);
 reader.querySelector('.gatha-insight').innerHTML=`<p>${middlePages[i][2]}</p>`
}

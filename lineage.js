const lineages={};
function bibliography(i){
 const books=lineages[i].refs.map(([name,url])=>url?`<a target="_blank" rel="noopener noreferrer" href="${url}">${name} ↗</a>`:`<span>${name} · 书目</span>`).join('');
 return `<details class="sources"><summary>史料与延伸阅读</summary>${books}</details>`
}
function timeLine(i){
 return `<div class="other"><h3>寺史年表</h3><dl class="years">${lineages[i].dates.map(([year,text])=>`<div><dt>${year}</dt><dd>${text}</dd></div>`).join('')}</dl></div>${bibliography(i)}`
}
function doctrine(i){
 const l=lineages[i],subject=subjectFor(i),related=subject.members||[];
 const links=related.length===2&&origin!=='routes'?related.filter(j=>j!==i).map(j=>`<button class="link" data-line="${j}">相关寺院 · ${temples[j].name}${icon('go')}</button>`).join(''):'';
 return `<div class="doctrine">
  <div class="lin-kicker">${subject.slug?`<button class="read-line" data-read="${subject.slug}" style="--hue:${subject.hue}">读懂${subject.name}${icon('go')}</button>`:`<button class="read-line" data-themes>寺史专题 · ${subject.name}${icon('go')}</button>`}</div><h3>${l.status}</h3><p>${l.line}</p>
  <div class="other"><h3>读懂「${l.concept}」</h3><p>${l.meaning}</p></div>
  <div class="tip"><b>在寺里看</b>${l.tie}</div>
  ${i===19?sanjieLink():''}
  ${[0,6].includes(i)?middleThread():''}
  ${[0,4,6,8].includes(i)?comparisonLink(i===4?'rope':i===8?'message':i===0?'tea':'bell','in-temple'):''}
  ${closeReading(i)}
  ${bibliography(i)}
  <div class="lin-travel">${links}<button class="link" data-schools>宗派与寺史索引${icon('go')}</button></div>
 </div>`
}

// A close reading of the two places that began this atlas.
const readings={
 7:{
  title:'“念”这一个字，落在何处？',
  scene:'在西院的塔下，先听一句唐诗，再读一行善导的注疏。同是把心放在一件事上，两句话里的人，各自在做什么？',
  parts:[
   ['王维 · 听钟','古木无人径，深山何处钟。','王维写《过香积寺》时，先让人听见一声钟，连钟从哪里来都还没弄清楚。诗中那座寺究竟在何处，历来有不同意见。今天地图里的听声练习，从这句诗取意。'],
   ['善导 · 念佛','一心专念弥陀名号，行住坐卧，不问时节久近。','善导《观经疏》讲的是称念阿弥陀佛名号。“行住坐卧”把走路、停留、坐下、躺卧都算了进去。只要愿心不离，在寻常日子里也能念佛。在他的解释里，这与阿弥陀佛接引众生的本愿相应。']
  ],
  closing:'钟声消散以后，诗人的问句还在耳边。再看弟子为善导立的塔，便知道人们为什么还特意在这里写下“净土祖庭”。'
 },
 8:{
  title:'三座塔，一片影子',
  scene:'站在玄奘塔前，若恰好有阳光，看看脚下的塔影。佛经说“一切诸法皆无自性”，难道连这片影子也没有吗？两旁小塔纪念的窥基和圆测，都曾解释过这句话。',
  parts:[
   ['玄奘 · 中塔','此由依他缘力故有，非自然有。','玄奘翻译的《解深密经》讲“生无自性性”时，用幻像打比方。借眼前的塔来读，太阳、砖塔和地面相遇，才有了这一片影子。'],
   ['窥基 · 西塔','依他有缘生，无自然生性。','窥基写《成唯识论述记》，先要分清一个“无”字究竟否定了什么。影子需要条件，不能凭自己生出来。你依旧可以走到它的阴凉里。'],
   ['圆测 · 东塔','是故二经各据一义，故不相违。','圆测在《解深密经疏》里把两部经摊开来读。为何《解深密经》借幻像讲依缘而生，《般若经》又用它说空？他指出，一个比喻可以有两层意思。再看脚下，塔的轮廓宛然，影里却找不到第二座砖塔。']
  ],
  closing:'一位细辨“无”字，一位把两部经放在一起读。塔影是为今天的读者举的例子。两人的解释在这里可以互相照亮。'
 }
};
function closeReading(i){
 const r=readings[i];
 if(!r)return '';
 return `<section class="close-reading other">
  <h3>${r.title}</h3><p>${r.scene}</p>
  ${r.parts.map(([title,quote,note],n)=>`<details class="leaf"${n===0?' open':''}>
    <summary>${title}${icon('down')}</summary>
    <blockquote>${quote}</blockquote><p>${note}</p></details>`).join('')}
  <p class="reading-end">${r.closing}</p>
 </section>`
}
const meditationOrigin=[
 '红墙上的檐影随着光线移动。借眼前这点变化，看看自己怎样给一片明暗取了名字。',
 '柏树林街的声音隔着一道寺门。这段练习从辨认一阵声响开始，留意听见声音之后心里添上的故事。',
 '小雁塔的密檐一层叠一层。这一坐只取其中两道，练习从整座塔回到一处细节。',
 '大兴善寺院里的老藤盘绕，给了这段练习一个弯。走神时，顺着这一个弯回来。',
 '大雁塔塔门边的碑刻是看字的好地方。先注意一笔的深浅，再看看心里何时浮现出字义。',
 '乐游原上樱花开时，人们常常一眼看完整片花林。这一坐是把注意力放回一瓣花上。',
 '从石塔上一朵云的轮廓入手，看看线条怎样在石头上围出一朵柔软的云。',
 '“古木无人径，深山何处钟。”这一坐借王维笔下的钟声练习听觉。善导所倡的称名念佛另有发愿往生的宗教内涵。',
 '三座塔的砖檐与塔刹各不相同，目光往下移，却都落在厚实的台基上。静坐时可以从这里想到身体下方的支撑。',
 '登上高台，视线越过近处的院墙，才看见远处的屋顶。这段练习借高低远近，留意自己把目光放在了哪儿。',
 '《诗经》用“昊天罔极”写养育之恩。这一坐从一碗热汤之类的小事开始。如果回忆令人不舒服，可以改选观息。',
 '白居易在宫中听见计时的漏壶，恍惚以为山泉还在滴。从《禁中寓直梦游仙游寺》的一滴水，听到两滴水间的静。',
 '银杏叶的脉络由一处分向许多处。这段练习从其中一条看起。寺中禅堂有自己的钟板和禅七规程。',
 '五观堂的一餐饭，要经过许多人的手。把一口米饭的香气留一会儿，也给想起这些人的念头留一点地方。',
 '由智俨在山中讲经的旧事，想象窗前摊开的一页书。这一坐，目光停留在行间的空白。',
 '站在少陵原上，先看两塔，再看塔间露出的天。这一片空隙的形状，随着塔身的轮廓而变化。',
 '白居易写过“蓝水色似蓝，日夜长潺潺”。借诗里的蓝溪，留意水流遇上石头前后的变化。',
 '水陆庵壁塑里有许多张脸。独看一人的眉梢，试一试先看到它的形状，稍后再猜他的心情。'
];
function readingLink(){
 const place=places.findIndex(p=>location.hash==='#'+p.slug||location.hash==='#place/'+p.slug);
 if(place!==-1){
  // Keep an old chapter in the city edition when it closes or reloads.
  const url=new URL(location.href);
  if(url.searchParams.get('edition')!=='city'){
   url.searchParams.set('edition','city');
   if(!cityEdition)return location.replace(url);
   try{history.replaceState(null,'',url)}catch{}
  }
  return placeDetail(temples.length+place)
 }
 if(location.hash==='#si'){origin='routes';return openTrail(cityEdition?0:1)}
 if(!cityEdition&&location.hash==='#wenzhong'){origin='routes';return openTrail(0)}
 if(location.hash==='#schools')return lineageIndex();
 const page=location.hash.match(/^#schools\/([a-z]+)(?:\/([a-z]+))?$/);
 if(page){
  if(page[1]==='compare')return comparePage(page[2]);
  if(page[1]==='bell')return bellPage(schoolBySlug(page[2])?.slug);
  if(page[1]==='themes')return lineageIndex('themes');
  if(schoolBySlug(page[1]))return schoolPage(page[1])
 }
 const route=location.hash.match(/^#temple\/(\d+)(?:\/(school|history))?$/);
 if(route&&order.includes(+route[1]))detail(+route[1],route[2]==='school'?5:0)
}

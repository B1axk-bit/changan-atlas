// The four examples are present-day teaching analogies. The primary texts are cited separately.
const comparisons=[
 {
  key:'message',name:'等回信',title:'他在生我的气吗？',art:'映着竹影的手机上，落了一片红叶',
  story:'你发消息约朋友周六去兴教寺。两小时过去，没有回音。想起昨天那句玩笑，你越等越觉得，自己惹他生气了。',
  middle:['沉默里有几分冷淡？','假如有人说他正在开会，同样的两小时，你也许就不觉得受了冷落。若沉默本身就带着冷淡，一句话怎么能改变它？“冷淡”要依着关系、约定和处境才能说。连那个觉得被冷落的“我”，也离不开此刻的期待。'],
  mind:['你从哪里听出了语气？','屏幕上还没有一个新字，你却仿佛听见了他的语气。上回争执后，他也曾一整天没回。那次经验留下的习惯，遇到相似的沉默，又让一个生气的他、一个被嫌弃的我，一起浮现在心里。'],
  turn:'如果他真的在生气呢？',
  after:'屏幕亮了。“昨天那句话，我听了确实有点生气。”你猜中了他的心情。那句玩笑伤了人，值得认真道歉。',
  again:['气有来由，才有消解的可能。承认“他此刻生气”，也给彼此留出余地，不必把他钉在“他永远记仇”里。','先前的担心影响了你怎样读这条回信。你若急着自责，可能只读见责怪，漏掉他愿意说明感受的那份信任。'],
  practice:'下次等消息时，试把“他不理我”说得更准确一点。“我还没等到回复。我有些担心。”',
  hinge:'中观问，离开种种条件，沉默本身是冷淡的吗？唯识问，一条回信都还没见到，心里怎么已经有了“嫌弃我的他”和“被嫌弃的我”？'
 },
 {
  key:'tea',name:'旧茶盏',title:'为什么偏爱这只有裂纹的杯子？',art:'一只青釉旧茶盏，旁边有一瓣落花',
  story:'搬家收拾柜子，你翻出外婆常用的青瓷杯。杯沿有一道细纹。家人说换只新的，你还是把它留下了。',
  middle:['珍贵，藏在瓷釉里吗？','在旧货摊上，你也许会放过一只同样的杯子。眼前这只之所以珍贵，离不开外婆、一起喝过的茶和今天的怀念。这份珍贵依着关系才成立，你仍会仔细地把它包好。'],
  mind:['眼前的杯子，带着谁的手温？','刚碰到杯沿，你就想起外婆吹凉茶水的样子。过去的见闻留下了潜在的影响，唯识借“种子”来讲这种可能。此刻的触感成了条件，旧日的情景重新鲜明起来。'],
  turn:'若换成一只一模一样的新杯呢？',
  after:'把两只杯子放在一起，你分辨不出。家人指出哪一只是旧的，你的手立刻伸向了它。',
  again:['“外婆的杯子”需要一段使用和传递的来历。没有自性，仍可以有凭有据地指认这一只。','听到一句“是这只”，你看它的心情就变了。称呼、记忆和眼前的颜色形状，一起参与了这次辨认。'],
  practice:'挑一件舍不得丢的东西。先说出它经历过的事，再留意你看见它时，哪一幕最先回来。',
  hinge:'中观沿着“珍贵”去找它所依的关系。唯识沿着“看见”去辨认记忆、名字和习惯，如何参与了此刻所见。'
 },
 {
  key:'bell',name:'听晚钟',title:'钟声最响时，已经空了吗？',art:'檐下一口铜钟，木槌悬在旁边',
  story:'想象在香积寺外停步。钟声起时，你想起小时候放学，同行的人却说，听来像远处的火车进站。',
  middle:['声音本来藏在钟里吗？','如果声音自己就住在钟里，为什么还要等敲击？离开钟、槌、撞击和空气，哪里有这一声？最响时它就依赖种种条件，已经是“空”的。余音散尽，才叫寂静。'],
  mind:['耳边是谁的放学铃？','先听见一阵起伏的声响，随即辨出“钟”，又想起校门口等你的那个人。唯识把听见声音和分别、回想细细分开。往日熏习不同，同听一声，眼前浮现的世界也不同。'],
  turn:'两个人都听出是同一口钟呢？',
  after:'你们都听出那是一口钟，都听见尾音慢慢远去。这份相同也值得解释。',
  again:['大家都能听到，说明有共同经验。它仍须依条件才出现。能被验证的事物，一样可以没有自性。','相似的听觉条件、语言和生活经验，使彼此能够辨认同一种声音。唯识还用“共业”讨论众生何以经验到相似的环境。'],
  practice:'听一遍余音。等它散尽，再分一分，刚才哪一刻你还在听，哪一刻已经走进了记忆？',
  hinge:'中观让“空”和“寂静”分开。唯识让“听到”和“认出”分开。两家都还会追问，那个听的人能否离开这次听闻而独立成立。'
 },
 {
  key:'rope',name:'绳与蛇',title:'认出是绳，就看清了吗？',art:'暮色里，一截麻绳弯在石板路上',
  story:'傍晚下山，石阶上一道弯曲的黑影。你猛地缩回脚。朋友把手电照过去，原来是段旧麻绳。',
  middle:['没有蛇，绳又靠什么成立？','绳可以捆东西，刚才那条蛇却咬不了人。再拆开绳股、摊开麻丝，能从中挑出一个单独的“绳”吗？说绳也空，仍然分得清绳能做什么、想象出来的蛇做不了什么。'],
  mind:['没有蛇，惊惧为何是真的？','昏暗的光、弯曲的形状、过去见蛇的经验，让心里显出一条蛇。蛇在那里，我在这里，你还没来得及细看，身体已经紧了。蛇从未出现，这一场误认却有它的因果。'],
  turn:'打开灯以后，还能再问一步吗？',
  after:'《摄大乘论本》的绳蛇譬喻还往下走。知道是绳以后，再把所见的颜色、形状等逐一分开，那个浑然一体的“绳”也经不起追问。',
  again:['在世俗用法上，你确实纠正了一个错误。再追究到底，连“正确认识”也需要光线、眼睛和辨别，不能自己成立。','认出绳，只破了第一层误认。若把“我在看”和“所看的绳”当作两个各自独立的实体，仍有更深的执著。'],
  practice:'回想一次自己看错人的经历。认错的那个人没有到场，心里却已经把见面的话说了一遍。',
  hinge:'中观追问，连那条派得上用场的绳，能离开条件独自成立吗？唯识追问，认出绳以后，心里还抓着一个独立的“我”和一个独立的“它”吗？'
 }
];
const compareByKey=key=>comparisons.find(c=>c.key===key)||comparisons[0];
const compareNames=['对读','中观唯识','唯识中观','中观与唯识','唯识与中观','中观和唯识','唯识和中观','中观与唯识的区别','中观和唯识的区别','中观唯识对比','二谛与三性','一事两读'];
function compareSearch(term,selected){
 const both=term.includes('中观')&&term.includes('唯识');
 if(selected?.slug==='weishi'||selected===middleWay||both||compareNames.includes(term))return 'message';
 return comparisons.find(c=>[c.name,c.title].includes(term))?.key
}
const sceneInk=c=>`<span role="img" aria-label="${c.art}" class="study-ink ink-${c.key}"></span>`;
const pairedTitle='中观<span class="joiner">与</span>唯识';
function comparisonLink(key='message',kind=''){
 const c=compareByKey(key);
 return `<button data-compare="${c.key}" class="twin-link ${kind}">${sceneInk(c)}
   <span><b><span>${pairedTitle}</span><span class="twin-label">对读</span></b><small>${kind==='in-index'?'等回信、旧茶盏、听晚钟、绳与蛇':c.title}</small></span>${icon('go')}</button>`
}
function comparisonTexts(){
 return `<section class="two-texts" id="two-texts">
   <h3 tabindex="-1">同说“空”，两家差在哪儿？</h3>
   <p>两家都承认因果，也都提醒人别抓住一个独立不变的“我”。分歧在于，佛经说“一切法无自性”，这个“无”字究竟怎样理解？</p>
   <h4>中观　<span>把同一个问题问到底</span></h4>
   <p>龙树从缘起讲空。只要一件事得靠条件才能成立，就没有靠自己成立的本性。外物如此，认识它的心也如此。连“空”这个说法也得依着所讨论的事物才说得通。</p>
   <blockquote>未曾有一法，不从因缘生。是故一切法，无不是空者。<cite>龙树《中论》卷四 · 观四谛品</cite></blockquote>
   <h4>唯识　<span>分清经验里哪一层被说成空</span></h4>
   <p>玄奘一系讲“三性”。就拿绳蛇的譬喻来说，同一场惊吓，可以从三个角度看。</p>
   <dl class="three-natures">
    <dt>遍计所执</dt><dd>心里认定，眼前真有一条蛇和一个正受它威胁的我，两边都各自成立。这种被执为实有的主客二分，本来就没有。</dd>
    <dt>依他起</dt><dd>光线、形状、旧经验凑在一起，生起认错和惊惧。这一连串心识活动靠条件而生，确实会让人退一步。</dd>
    <dt>圆成实</dt><dd>在这依缘而起的经验里，那种独立实有的主客二分从来就不成立。看清这一点，才触及唯识所说的真实。</dd>
   </dl>
   <blockquote>既无实境离能取识，宁有实识离所取境？所取、能取相待立故。<cite>玄奘译《成唯识论》卷九</cite></blockquote>
   <p>“能取”是能认识的一面，“所取”是所认识的一面。两者相待而立。读到“唯识”，也要小心，别再设想有一颗能独自存在、随意造出世界的心。</p>
   <h4>那一惊，到底空不空？</h4>
   <p>中观会说，惊惧有条件才发生，正因如此，它当下就空。你那退后的一步，也在缘起之中。</p>
   <p>玄奘一系会先问，你说“空”，空掉的是哪一层？误认和惊惧确实依条件而生，论中说“不空依他”。在这场经验里，本来就没有两个各自独立成立的实体，一个在看，一个被看。</p>
   <p class="reading-endnote">从麻绳到惊吓，乃至事后那句“我看错了”，龙树一路追问下去，有哪一样能靠自己成立？玄奘一系把“无自性”分层讲。你认定的那条蛇从来就没有，那一惊却有来由。两者都说“无”，含义有别。</p>
   <details class="sources three-empties"><summary>再读一层 · 为什么说“三无性”？</summary>
    <p>“即依此前所说三性，立彼后说三种无性，谓即相、生、胜义无性。”《成唯识论》卷九里，同一个“无”字，落在三处，各有用意。</p>
    <p>相无性。把虚构出来的蛇认作眼前实有的蛇，这种被认定的实相根本没有。</p>
    <p>生无性。惊惧得靠条件才生起，自己不能凭空发生。它会让你退后，这份因果作用依然说得通。</p>
    <p>胜义无性。这里就圆成实性来说，亲见那种独立实有的我和法本来就不成立，所显的真实才得以明了。连“真实”二字，也别再想成经验背后藏着的另一件东西。</p>
   </details>
   <details class="sources"><summary>原典与延伸阅读</summary>
    <p>中观取龙树《中论》为线索，唯识取玄奘译传的法相唯识学为线索。各家内部另有不同解读。绳蛇取意于《摄大乘论本》，其余日常情境为本篇所设。</p>
    ${[
     ['龙树《中论》卷四〈观四谛品〉，缘起与空','https://deerpark.app/cbeta/T1564/4'],
     lineages[4].refs[0],lineages[8].refs[0],lineages[8].refs[7],
     ['玄奘译《成唯识论》卷八，三性与“不空依他”','https://deerpark.app/cbeta/T1585/8'],
     ['玄奘译《成唯识论》卷九，三无性、能取与所取','https://deerpark.app/cbeta/T1585/9']
    ].map(([name,url])=>external(url,name+' ↗')).join('')}
   </details></section>`
}
function compareSpread(c){
 const paths=[middleWay,schoolBySlug('weishi')];
 return `<section class="compare-story"><div>
   <h3>${c.title}</h3><p>${c.story}</p>
   ${c.key==='bell'?`<button class="ring-once" data-sound aria-pressed="false">${icon('bell')}<span>听钟</span></button>`:''}
   </div>${sceneInk(c)}</section>
  <div class="two-readings">${[c.middle,c.mind].map(([title,line],j)=>`<section style="--hue:${paths[j].hue}">
    <div class="compare-title">${impression(paths[j])}<div><small>${j?'唯识 · 玄奘一系':'中观 · 龙树'}</small><h4>${title}</h4></div></div>
    <p>${line}</p>
   </section>`).join('')}</div>
  <details class="one-more">
   <summary>${c.turn}${icon('down')}</summary>
   <p>${c.after}</p>
   ${c.again.map((answer,j)=>`<p><b style="--hue:${paths[j].hue}">${paths[j].seal}　</b>${answer}</p>`).join('')}
   <div class="try-line">${c.practice}</div>
  </details>
  <p class="twin-take">${c.hinge}</p>`
}
function comparePage(key){
 const c=compareByKey(key);
 origin='schools';
 openBook(`${schoolTop('data-schools','宗派与寺史')}
  <div class="pair-page">
   <div class="pair-heading"><h2 id="heading">${pairedTitle}</h2><span class="twin-label">对读</span><button data-core>差别在哪里${icon('down')}</button></div>
   <div class="case-choices" role="group" aria-label="选择同一件事来对读">${comparisons.map(scene=>`<button data-case="${scene.key}">${scene.name}</button>`).join('')}</div>
   <div class="compare-content" aria-live="polite"></div>
   ${comparisonTexts()}
   <div class="pair-more"><button data-read="zhongguan">${impression(middleWay)}中观学派 ${icon('go')}</button><button data-read="weishi">${impression(schoolBySlug('weishi'))}法相唯识宗 ${icon('go')}</button></div>
   <button data-topcases>${icon('down')}回到四个故事</button>
  </div>`,'school-book twin-book');
 setCase(c)
}
function setCase(c){
 const panel=reader.querySelector('.compare-content');
 panel.innerHTML=compareSpread(c);
 reader.querySelectorAll('[data-case]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.case===c.key));
 reader.scrollTop=0;
}
function compareAction(a){
 if('compare' in a)comparePage(a.compare);
 else if(a.case)setCase(compareByKey(a.case));
 else if('core' in a){
  const core=reader.querySelector('#two-texts');
  core.querySelector('h3').focus({preventScroll:true});
  core.scrollIntoView({block:'start'})
 }else if('topcases' in a){
  reader.scrollTop=0;
  reader.querySelector('[data-case][aria-pressed="true"]').focus({preventScroll:true})
 }else return false;
 return true
}

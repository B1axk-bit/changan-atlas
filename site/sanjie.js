// 三阶教按历史联系入图。教法、行迹和后来的叙事各有不同的见证。
const sanjie = {
  slug:'sanjie', seal:'三阶', name:'三阶教', hue:'#846039', members:[19],
  aliases:['三阶','三阶教','三阶宗','三阶佛法','第三阶宗','普法宗','信行','信行禅师','普敬','认恶','认恶普敬','普敬认恶','无尽藏','三階教','sanjie','sanjiejiao'],
  question:'看见别人的过失，还要向他行礼吗？',
  lead:'信行 · 普敬与认恶',
  bell:['谁打断了这声钟？','身旁的人说了句话，余音便听不清了。我心里也有一句话冒出来，“这人真没规矩。”三阶教重视认出自己轻慢人的那一念。仍可以轻声请对方小声些，也给他留一分敬意。'],
  refs:[
    ['道宣《续高僧传》卷十六 · 信行传，生平与终南立塔','https://deerpark.app/cbeta/T2060/16'],
    ['《陕西通志》卷二十八 · 百塔寺条所引《冯志》','https://zh.wikisource.org/wiki/陕西通志_(四庫全書本)/卷028'],
    ['西本照真〈三階教典籍における「階」の用法〉，1992 年，页 603–605，附原文（日文）','https://www.jstage.jst.go.jp/article/ibk1952/40/2/40_2_602/_article/-char/ja/'],
    ['鸠摩罗什译《妙法莲华经》卷六 · 常不轻菩萨品第二十','https://deerpark.app/cbeta/T0262/6'],
    ['怀感《释净土群疑论》卷三 · 第三阶人、普法与念佛之辩','https://deerpark.app/cbeta/T1960/3'],
    ['道宣《续高僧传》卷二十四 · 道会传，京师无尽藏与裘鞋','https://deerpark.app/cbeta/T2060/24'],
    ['《太平广记》卷四百九十三 · 裴玄智条，引《辨疑志》','https://zh.wikisource.org/wiki/太平廣記/卷第493#裴玄智'],
    ['智昇《开元释教录》卷十八 · 信行著作目录及历次禁令','https://deerpark.app/cbeta/T2154/18'],
    ['Pei-ying Lin 论信行在六世纪禅修传统中的位置（英文）','https://doi.org/10.1163/25897179-12340003'],
    ['Jamie Hubbard，Absolute Delusion, Perfect Buddhahood，夏威夷大学出版社，2001 年（英文书目）','https://doi.org/10.1515/9780824861346']
  ]
};

function sanjieLink(){
  return `<button class="sj-invite" data-read="sanjie" style="--hue:${sanjie.hue}">
    ${impression(sanjie)}<span>信行与三阶教<small>从终南山的一座塔，读到敦煌的九个字</small></span>${icon('go')}
  </button>`;
}

const sanjieScenes = [
  ['认恶','钟声正好听到一半，身旁的人忽然开口。我皱了皱眉，心想，“这种人，来这里做什么？”','话音确实盖过了钟声。从“我没听清”到“他不配来”，多出的那一句，是我添的。认恶，先认出自己的轻慢。'],
  ['普敬','如果说话的是我一直敬重的人，我还会用同样的口气请他安静吗？','那份差别，正好让“普”字有了着落。可以请他小声一点，也可以先听听他是否需要帮助。敬的是这个人，行为仍可以商量。'],
  ['空观','又一声钟响，他安静了，我却还在心里同他争。','“吵闹的人”和“清静的我”，这两个位置转眼换了。借这一变体会空观，看看刚才的判断，靠哪些因缘才成立。']
];

function sanjiePage(){
  origin='tradition';
  openSchool=sanjie;
  const citations=sanjie.refs.map(([label,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`).join('');
  const chapters=['信行','三阶','一声钟','无尽藏','敦煌'];
  openBook(`${schoolTop('data-schools','宗派与寺史')}
    <div class="school-leaf sj-leaf" style="--hue:${sanjie.hue}">
      <div class="chapter-head">
        ${impression(sanjie)}
        <div><h2 id="heading">三阶教</h2><span>${sanjie.lead}</span></div>
        ${mapLink(sanjie)}
      </div>
      <div class="chapter-body">
        <div class="sj-index" role="group" aria-label="跳读本篇">
          ${chapters.map((name,i)=>`<button data-sj-go="${i}">${name}</button>`).join('')}
        </div>
        <section class="sj-part">
          <h3 tabindex="-1">行礼也要练习吗？</h3>
          <p>想一想，每天出门都要经过的那座塔。初见时，你也许会特意绕到另一侧，仰头看塔檐。走过一百次以后呢？道宣笔下的信行，恰恰担心自己走熟了，就会慢慢失掉敬意。</p>
          <blockquote>凡有影塔，皆周行礼拜。<cite>道宣《续高僧传》卷十六〈信行传〉</cite></blockquote>
          <p>无论远近，遇见佛像、佛塔，他都走到跟前，绕行、仰望、礼拜。传记接着说，“因为来世敬佛之习”。把一件小事做久了，盼它能成为带到来世的习惯。</p>
          <p>信行（540—594）生活在北朝末年和隋初。道宣用“以时勘教，以病验人”写他的学问。说得直白些，眼下这个人究竟病在哪里，哪一味药才用得上？在相州法藏寺，他舍去具足戒，亲自做杂役，向出家人和在家人都行礼。后来他受邀入京，在真寂寺立院，身边渐渐有了一群以礼拜、乞食为日课的同行者。</p>
          <h4>从长安回到山下</h4>
          <p>开皇十四年，信行去世。送葬的人从化度寺出发，往终南山去。道宣记“树塔立碑在于山足”，还提到至相寺北岩。读到百塔寺，要留心两层时间。隋代的送葬故事见于唐人僧传。清代《陕西通志》又引旧志说，仰慕信行的人葬在他塔的左右，“故名百塔”。</p>
          <p>这条地方记忆连起了寺名与塔群。只是旧志把信行写成了“唐僧”，对照僧传便知道，他在隋代已经去世。寺名里的“百”，也很难拿来逐座清点。</p>
          <button class="sj-source-leaf" data-facsimile>${thumb(byTemple(19)[0],true)}<span>翻看《陕西通志》原页 ${icon('fit')}<small>卷二十八 · 左页右起前三栏</small></span></button>
          <div class="chapter-stops">
            <button data-line="19">${art(19)}<span>百塔寺<small>回到终南山下，接着读寺史</small></span>${icon('go')}</button>
          </div>
        </section>
        <section class="sj-part">
          <h3 tabindex="-1">“阶”字，量的是谁？</h3>
          <p>佛教把人领受教法的条件和能力称作“根机”。信行一系相信，离佛在世的日子越远，修行越容易走偏。这种对“末法”的忧虑也见于其他隋唐佛教传统。三阶教特别追问，连我挑选良药的眼光都可能偏了，该怎么办？</p>
          <dl class="sj-three">
            <div><dt>第一阶</dt><dd><strong>一乘根机</strong>能从不同的教说中，领会一切众生都可趋向成佛的用意。好比见到不同的药方，仍懂得医者救人的本心。</dd></div>
            <div><dt>第二阶</dt><dd><strong>三乘根机</strong>各人有适合自己的路。佛教所说的声闻、缘觉、菩萨三乘，可以随根机分别施教。辨得清病，就能选药。</dd></div>
            <div><dt>第三阶</dt><dd><strong>容易把偏见当正见</strong>挑中了合心意的药，便断言别人的方子全错。越用功，轻慢他人的心反倒越重。三阶教把这个危险放到自己身上看。</dd></div>
          </dl>
          <p>于是有了“普法”。面对佛、法、僧，先放下只肯尊崇自己所选一门的习气。落实在人与人之间，便有了普敬。这里的三阶是为不同处境开出的教法，无须逐级过关。</p>
          <details class="sj-margin"><summary>三阶和正法、像法、末法能一一对上吗？</summary>
            <p>把三时看作时代背景，有助于理解信行的忧虑。可若只画一条年表，容易漏掉“人”。西本照真比较写本发现，《对根起行法》多按根机说阶，敦煌本《三阶佛法》还兼论世界与时机。后来的注释又添了别的层次。上面的药方是今天的譬喻。</p>
          </details>
        </section>
        <section class="sj-part">
          <h3 tabindex="-1">${sanjie.question}</h3>
          <p>《法华经》里的常不轻菩萨，见人便礼拜，说“我深敬汝等，不敢轻慢”，因为他相信眼前的人日后可以成佛。有人拿杖木瓦石打他，他便跑远一些，仍从远处表明敬意。这个“远”字也值得停一停。尊重他人，容得下保护自己的距离。</p>
          <blockquote>一者普敬，二者认恶，三者空观。<cite>《对根起行法》，据西本照真所引，转为简体</cite></blockquote>
          <div class="sj-hear">
            <div class="sj-overline">今日小景　·　钟声里的一句话</div>
            <div class="sj-choices" role="group" aria-label="同一件小事的三种观照">
              ${sanjieScenes.map(([name],i)=>`<button aria-pressed="${i===0}" data-sj-scene="${i}">${name}</button>`).join('')}
            </div>
            <div class="sj-thought" aria-live="polite" aria-atomic="true"><p></p><p></p></div>
            <div class="sj-sound">
              <button class="ring-once" data-sound aria-pressed="false">${icon('bell')}<span>听钟</span></button>
              <button data-hear="sanjie">听各家如何解读${icon('go')}</button>
            </div>
          </div>
          <h4>同样忧心末法，为什么还会争论？</h4>
          <p>净土教中有人把希望寄托在阿弥陀佛的本愿，哪怕只能称念几声佛号。三阶教则警惕凡夫执一排他。怀感《释净土群疑论》卷三记下一种主张，第三阶人须修普法才得往生。怀感追问，经中说的“十念”，究竟算普法，还是专念一佛的别法？</p>
          <p>两边都在替自觉能力有限的人想出路。读怀感，还要记得他正与人辩论，不能用他笔下的一种主张概括三阶教所有人的想法。</p>
          <div class="sj-related"><button data-read="jingtu">参读 · 净土宗${icon('go')}</button><button data-read="zhongguan">参读 · 中观学派${icon('go')}</button></div>
        </section>
        <section class="sj-part">
          <h3 tabindex="-1">无尽藏，先从一双鞋说起</h3>
          <p>唐初，僧人道会与十几位僧人被关在狱里。从春天熬到冬天，衣服已经挡不住寒气。道会写信求援。道宣记下了信送到以后的事。</p>
          <blockquote>书达，即送裘鞋给之。<cite>《续高僧传》卷二十四〈道会传〉</cite></blockquote>
          <p>“藏”在这里读 <span lang="zh-Latn">zàng</span>，是聚存财物的地方。把许多人陆续给出的钱物汇在一起，让后来遇难的人仍能得到接济。这个愿望，可以帮助理解“无尽”二字。</p>
          <div class="sj-traces">
            <details class="sj-margin"><summary>这双鞋从化度寺来吗？</summary><p>道宣只说“京师有无尽藏，恒施为事”，没有写寺名。我们能读到无尽藏怎样救急，却还不能把这双鞋落到化度寺的账上。</p></details>
            <details class="sj-margin"><summary>为何常把化度寺和三阶教连在一起？</summary><p>《太平广记》卷四九三引《辨疑志》，说有僧人“以三阶为业”，在化度寺置无尽藏。故事写到有人整车运来钱绢，放下就走，也写到修寺、济饥和供养三种用途。这是笔记留下的景象，实际收支仍须另找凭证。</p></details>
            <details class="sj-margin"><summary>能确定是信行亲手创办的吗？</summary><p>智昇把《明大乘无尽藏法》列在信行名下，说明有这一条著述线索。可《太平广记》这则故事把创设年代写作唐武德年间，僧名作“信义”，旁注《两京新记》作“信行”。武德元年是 618 年，已距信行去世二十四年。书目的归属、后来流传的故事、实际经办人的身份，需要分别求证。</p></details>
          </div>
        </section>
        <section class="sj-part">
          <h3 tabindex="-1">隔墙拆了，九个字留下来</h3>
          <p>道宣说，京师先后有化度、光明等五处寺院与信行一系有关。三阶教渐有自己的住处和规约，围绕它的禁令也屡次出现。唐代智昇在《开元释教录》里一边批评信行，一边把三十五部、四十四卷的书名列了下来。</p>
          <dl class="sj-years">
            <div><dt>600 年</dt><dd>隋开皇二十年，朝廷下令禁传。智昇自己也承认，禁令没能阻断流传。</dd></div>
            <div><dt>699 年</dt><dd>武周圣历二年，学三阶者仍可乞食、持戒、坐禅等，允许的活动受限。</dd></div>
            <div><dt>725 年</dt><dd>唐开元十三年，诏令要求诸寺三阶院“除去隔障”，同寺僧人混居，并禁毁所行集录。独立的院落和书籍都难以维系。</dd></div>
          </dl>
          <details class="sj-margin"><summary>一道院墙，为什么值得写进诏令？</summary>
            <p>想象同住一寺的人，平日各有院落，依不同的书读诵修习。拆去隔墙、改为混居，日课如何安排，年轻僧人跟谁学，都可能跟着改变。再把书从学人手里收走，口传和抄写两条路就都窄了。</p>
            <p>有人会把这道命令同无尽藏积聚的钱物联系起来。这里读到的，是智昇转述的命令，具体涉及住处、僧众和集录。要把禁令的动机归到钱物上，还需要另外的证据。</p>
          </details>
          <p>从诏令可以知道朝廷要拆什么，很难知道最后一位奉行者何时放下手里的书。许多世纪后，敦煌写本让我们有机会读到这一系怎样解释自己。</p>
          <blockquote class="sj-nine">第一阶　第二阶　第三阶<cite>敦煌写本《三阶佛法》　S.2684</cite></blockquote>
          <p>写本特意说这九个字是“人语”。另一件注本《三阶佛法密记》（P.2412）随即解释，人们用这九个字来解释诸经。原来抄书人留给我们的，还有一条细细的界线。一边是经中的话，一边是读经的人给它安排的次序。</p>
          <p>从书页抬起头来，再走一次那条熟路。迎面走来的人，或许也是一个见过一百次、从未好好看过的人。</p>
        </section>
        <details class="sources sj-sources"><summary>原典与研究 · 从哪里读起</summary>
          <p>传记、佛经、经录与笔记的写法各有用意。本文引古籍转用简体，写本编号和《对根起行法》引句据西本照真论文。听钟场景为今人的阅读练习。</p>
          ${citations}
        </details>
        <button data-line="19" class="compare-link">${icon('map')}<span>百塔寺<small>循着信行的足迹，回到终南山下</small></span>${icon('go')}</button>
      </div>
    </div>`,'school-book school-reading sj-reading');

  reader.querySelector('[data-facsimile]').onclick=()=>openPhoto(byTemple(19),0);
  const headings=reader.querySelectorAll('.sj-part h3');
  const contents=reader.querySelector('.sj-index');
  const jumps=contents.querySelectorAll('[data-sj-go]');
  let previous=-1;
  function markChapter(){
    const edge=contents.getBoundingClientRect().bottom+32;
    let n=0;
    for(let i=1;i<headings.length;i++)if(headings[i].getBoundingClientRect().top<=edge)n=i;
    if(n===previous)return;
    jumps[previous]?.removeAttribute('aria-current');
    jumps[n].setAttribute('aria-current','location');
    previous=n;
  }
  reader.onscroll=markChapter;
  markChapter();
  for(const btn of jumps){
    btn.onclick=()=>{
      const title=headings[Number(btn.dataset.sjGo)];
      title.scrollIntoView({block:'start'});
      title.focus({preventScroll:true});
    };
  }
  const choices=reader.querySelectorAll('[data-sj-scene]');
  const paragraphs=reader.querySelectorAll('.sj-thought p');
  function consider(n){
    choices.forEach((button,i)=>button.setAttribute('aria-pressed',String(n===i)));
    paragraphs.forEach((p,i)=>p.textContent=sanjieScenes[n][i+1]);
  }
  choices.forEach((button,i)=>button.onclick=()=>consider(i));
  consider(0);
}

traditions.push(sanjie);

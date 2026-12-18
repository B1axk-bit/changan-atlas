// These chapters share the temple reader and the local atlas journal.
const placeStories = [
  {
    title: "一片花飞减却春",
    body: `<p>唐人游曲江，一场宴席散了，乐声却还没散。</p>
   <p>王定保在《唐摭言》里记下进士宴的一个细节。「既彻馔，则移乐泛舟。」菜撤下了，人们把乐声也带上了船。</p>
   <p>读杜甫的《曲江二首》，同一片水边，开头却很轻。</p>
   <blockquote>一片花飞减却春，<br>风飘万点正愁人。</blockquote>
   <p>一树的花还开得好好的，掉一片算什么呢？可杜甫用了一个「减」字。只落这一片，春天就已经少了一点。</p>
   <p>风一过，「一片」成了「万点」。再往下读，「且看欲尽花经眼」，目光又收回到眼前，恰好够看一朵花经过。</p>
   <p>今天曲江池遗址公园的水系经过恢复。杜甫当年站在哪一段岸，我们已很难指认。</p>`,
    cue: "选一片落花，看到它离开视线。没有花，就看一道水纹。", pause: "看一会水",
    refs: [
      ["杜甫《曲江二首》其一", "https://zh.wikisource.org/wiki/曲江二首#其一"],
      ["王定保《唐摭言》卷三", "https://zh.wikisource.org/wiki/唐摭言/卷三#慈恩寺題名遊賞賦詠雜紀"],
      ["西安市政府 · 曲江池遗址公园（英文）", "https://en.xa.gov.cn/CultureTravel/Attractions/1691691507830607874.html"],
    ],
    mapQuery: "西安市曲江池遗址公园", related: 4
  },
  {
    title: "一部书的重量",
    body: `<p>平常翻一页书，两根手指就够了。到了碑林，想读一页的背面，得先绕过一块两米多高的石头。</p>
   <p>唐开成二年，十二部儒家经典刻成。《诗经》《论语》都在里面。一百一十四块石头，两面刻字，共六十五万多字。后来的人叫它《开成石经》。</p>
   <p>唐末长安城缩小，这部书落在了城外。后梁开平三年，幕吏尹玉羽想把石经运进城，守将刘鄩正忙着备战，顾不上这些。</p>
   <p>尹玉羽换了个说法。万一敌兵到了城下，把这些石头敲碎，就有了现成的石块攻城。将军这才答应。</p>
   <p>又过了一百多年，北宋元祐二年，吕大忠将石经等移到府学北墙一带。今天的碑林，由此渐渐长成。</p>`,
    cue: "隔着护栏挑一个字。顺着一笔横画，看它从哪里起，在哪里收。", pause: "读一笔",
    refs: [
      ["西安碑林博物馆 · 开成石经", "https://www.beilin-museum.com/index.php?m=home&amp;c=View&amp;a=index&amp;aid=2583"],
      ["西安碑林博物馆 · 大事记", "https://www.beilin-museum.com/index.php?m=home&amp;c=Lists&amp;a=index&amp;tid=82"],
      ["参观指南 · 请提前查询预约安排", "https://www.beilin-museum.com/index.php?m=home&amp;c=Lists&amp;a=index&amp;tid=68"],
    ],
    mapQuery: "西安碑林博物馆", related: 1
  },
  {
    title: "前殿的笑声",
    body: `<p>站在未央宫前殿的夯土台基外，若想不出当年的殿宇有多大，可以先想一想，一殿的人同时笑起来，声音会传多远。</p>
   <p>《史记》里，刘邦回到长安，见到萧何营建的壮丽宫阙，发了火。天下还在打仗，盖这么大的宫室做什么？萧何答他，「非壮丽无以重威」。</p>
   <p>等未央宫落成，刘邦在前殿设宴。他捧起玉杯给父亲祝寿，忽然翻出一桩旧事。</p>
   <p>从前父亲常说他不务正业，置办家业的本事比不上二哥。如今呢？刘邦问父亲，您看我和二哥，谁的家业大些？</p>
   <blockquote>殿上群臣皆呼万岁，大笑为乐。</blockquote>
   <p>司马迁记下了满殿的笑声。父亲回了哪一句，书里却没有写。</p>`,
    cue: "沿开放步道远望，让目光走到台基尽头。听一听此刻的风。", pause: "听一会风",
    refs: [
      ["司马迁《史记》卷八 · 高祖本纪", "https://zh.wikisource.org/zh-hans/史記/卷008"],
      ["联合国教科文组织 · 丝绸之路遗产地图（英文）", "https://whc.unesco.org/en/list/1442/maps/"],
    ],
    mapQuery: "西安市汉长安城未央宫遗址前殿遗址", related: 0
  },
];

function placeDetail(i, write = false) {
  const k = i - temples.length;
  const place = places[k], story = placeStories[k];
  if (!story || !place) return;
  const from = origin === 'list' ? '名录' : origin === 'notes' ? '手记' : origin === 'routes' ? '寻访' : '';
  const outward = 'target="_blank" rel="noopener noreferrer"';
  const pictureTitle = place.slug === 'weiyang' ? '未央宫前殿遗址' : place.name;
  const prev = (k + places.length - 1) % places.length;
  const next = (k + 1) % places.length;
  const address = 'https://uri.amap.com/search?keyword=' + encodeURIComponent(story.mapQuery) + '&amp;city=西安&amp;callnative=0';
  openBook(`
    <div class="place-top">
      <div class="place-bar">
        ${from ? `<button data-return>${icon('back')}${from}</button>` : `<a href="${address}" ${outward}>${icon('route')}高德地图</a>`}
        <button type="button" data-place-visit class="mark" aria-controls="place-undo"></button>
        <button type="button" data-place-write aria-controls="place-journal"></button>
        ${closeBtn}
      </div>
      <div id="place-undo" hidden>
        <span></span><button data-place-keep>保留</button><button data-place-remove>撤销打卡</button>
      </div>
    </div>
    <div class="place-spread">
      <div class="place-front">
        ${sceneArt(i)}
        <h2 id="heading" tabindex="-1"><span>${story.title}</span><small>${place.kind}　·　${pictureTitle}</small></h2>
      </div>
      <div class="place-body">
        <div class="place-text">${story.body}</div>
        <div id="place-journal" hidden>
          <label for="place-note">在${place.name}，记下这一刻。</label>
          <textarea id="place-note" placeholder="一声鸟鸣，或是一句旧诗……"></textarea>
          <small role="status">手记只保存在当前浏览器里</small>
        </div>
        <div class="place-cue"><p>${story.cue}</p><button data-pause aria-haspopup="dialog">${story.pause}</button></div>
        <div class="place-more">
          <details>
            <summary>翻阅出处</summary>
            ${story.refs.map(([text, url]) => `<a href="${url}" ${outward}>${text}</a>`).join('')}
          </details>
          ${origin === 'routes' ? '' : `<button data-place-temple>延伸阅读 · ${temples[story.related].name}${icon('go')}</button>`}
          ${from ? `<a href="${address}" ${outward}>${icon('route')}高德地图</a>` : ''}
        </div>
        ${origin === 'routes' ? nextStation(i) : `<div class="place-next">
          <button data-place-jump="${prev + temples.length}">${icon('back')}${places[prev].name}</button>
          <button data-place-jump="${next + temples.length}">${places[next].name}${icon('go')}</button>
        </div>`}
      </div>
    </div>
  `, 'place-book');

  const find = selector => reader.querySelector(selector);
  const mark = find('[data-place-visit]');
  const undo = find('#place-undo');
  function updateVisit() {
    const visited = seen(i);
    mark.classList.toggle('marked', visited);
    mark.innerHTML = visited ? icon('check') + '已到访' : icon('plus') + '到访打卡';
    mark.setAttribute('aria-expanded', 'false');
    undo.hidden = true;
  }
  function changeVisit() {
    const saved = placeCheckIn(i);
    updateVisit();
    mark.focus({preventScroll:true});
    if (!saved) toast('保存失败，请检查浏览器存储');
    else toast(seen(i) ? '已在' + place.name + '落印' : '已撤销打卡，手记仍保留');
  }
  updateVisit();
  mark.onclick = () => {
    if (!seen(i)) return changeVisit();
    undo.hidden = !undo.hidden;
    mark.setAttribute('aria-expanded', String(!undo.hidden));
    undo.querySelector('span').textContent = state.days[i] || '已到访';
    if (!undo.hidden) find('[data-place-keep]').focus({preventScroll:true});
  };
  find('[data-place-keep]').onclick = () => {
    updateVisit();
    mark.focus({preventScroll:true});
  };
  find('[data-place-remove]').onclick = changeVisit;

  const journal = find('#place-journal'), text = find('.place-text');
  const input = find('#place-note'), toggle = find('[data-place-write]');
  input.value = state.notes[i] || '';
  input.oninput = () => {
    if (input.value.trim()) state.notes[i] = input.value;
    else delete state.notes[i];
    journal.querySelector('small').textContent = save()
      ? '已自动保存在当前浏览器里' : '未能保存，请复制留存';
  };
  function showJournal(on) {
    updateVisit();
    journal.hidden = !on;
    text.hidden = on;
    find('.place-more').hidden = on;
    toggle.innerHTML = on ? icon('book') + '故事' : icon('write') + '手记';
    toggle.setAttribute('aria-expanded', String(on));
    reader.scrollTop = 0;
    if (on) input.focus();
    else find('#heading').focus({preventScroll:true});
  }
  toggle.onclick = () => showJournal(journal.hidden);
  showJournal(!!write);
  find('[data-pause]').onclick = () => placeStill(place.slug, story);
  find('[data-place-temple]')?.addEventListener('click', () => detail(story.related));
  for (const button of reader.querySelectorAll('[data-place-jump]')) {
    button.onclick = () => placeDetail(Number(button.dataset.placeJump));
  }
}

function placeStill(slug, story) {
  const still = document.createElement('dialog');
  still.id = 'place-still';
  still.dataset.kind = slug;
  still.setAttribute('aria-label', story.pause);
  const water = `<svg class="place-water" viewBox="0 0 240 70" aria-hidden="true">
    <g fill="none" stroke="#605848">
      <ellipse cx="120" cy="36" rx="66" ry="7"/>
      <ellipse cx="120" cy="36" rx="66" ry="7"/>
    </g>
    <path fill="#ab4e38" d="M119 36Q110 28 105 33L108 35 106 36Q110 39 119 36Z"/>
  </svg>`;
  still.innerHTML = `<form method="dialog">
    <button aria-label="结束静观，回到原处" aria-describedby="place-invite">
      <span id="place-invite">${story.cue}</span>
      ${slug === 'qujiang' ? water : slug === 'beilin' ? '<span class="place-stroke" aria-hidden="true">一</span>' : ''}
      <span class="place-leave">轻触画面，回到原处</span>
    </button>
  </form>`;
  document.body.append(still);
  const resume = music.getAttribute('aria-pressed') === 'true';
  if (resume) music.click();
  still.addEventListener('close', () => {
    still.remove();
    if (resume && music.getAttribute('aria-pressed') === 'false') music.click();
  }, {once:true});
  still.showModal();
}

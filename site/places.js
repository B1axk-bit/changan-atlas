// City chapters follow the full set of temples. See the journal migration in app.js.
const places=[
 {slug:'qujiang',name:'曲江池',kind:'水岸',district:'雁塔区',person:'杜甫',hue:'#3d706f',
  aliases:'曲江池遗址公园 水边 一片花飞减却春 王定保',image:"brand/qujiang.svg"},
 {slug:'beilin',name:'西安碑林',kind:'碑石',district:'碑林区',person:'尹玉羽',hue:'#586074',
  aliases:'西安碑林博物馆 开成石经 书法 碑刻',image:"brand/beilin.svg"},
 {slug:'weiyang',name:'未央宫',kind:'宫阙',district:'未央区',person:'刘邦',hue:'#8d543c',
  aliases:'汉长安城未央宫遗址 前殿遗址 汉高祖 萧何',image:"brand/weiyang.svg"}
];
for(const place of places)place.seal=place.kind;
const atlas=[...temples,...places];
seals.push('曲江花影','碑林读石','未央听风');
function sceneArt(i){
 return `<img class="scene-art" alt="" draggable="false" width="120" height="85" src="${atlas[i].image}">`
}

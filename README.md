# 西安人文舆图

一张可缩放的水墨舆图，收录长安十八寺、曲江池、西安碑林与未央宫遗址。图上题「长安」二字，标明所在，书名待定。

点选画中小景或地名，可以读到与此处相关的人物和往事。寺旁的彩色小印可进入宗派与寺史专题。水岸、碑石与宫阙用空心印标注。「寻访」里的《长安的四个字》把汉宫、碑林、大慈恩寺和曲江池串在一起。

## 预览

在项目根目录启动静态服务器。站点无需安装前端依赖。

```sh
python3 -m http.server 3000 --directory site
```

- [全图](http://localhost:3000/) · 同行版的两枚初始印记是香积寺和护国兴教寺。
- [访客版](http://localhost:3000/?book=visitor) · 新读者从空白印册开始。
- [曲江池](http://localhost:3000/#qujiang) · 看一片落花，读杜甫的一个「减」字。
- [西安碑林](http://localhost:3000/#beilin) · 一本搬回城里的书。
- [未央宫](http://localhost:3000/#weiyang) · 从一阵笑声想象前殿。
- [中观与唯识](http://localhost:3000/#schools/compare) · 从日常经历进入两种观法。

先前的 `jingchu.html` 链接现直接进入舆图，保留访客参数与章节定位。静态托管时以 `site/` 为网站根目录。页面默认静音，轻触画面或按 Esc 结束静观。

图中位置仅示方向，未央宫建筑为历史意象。出行可从各地详情进入高德地图，开放范围与参观安排以现场和场馆公告为准。

## 印册与手记

两种印册分别保存在当前浏览器和站点的本地存储中。换设备、换域名或清理浏览器前，请在「手记」中的「备份与接续印册」下载备份，文件包含个人手记，请自行妥善保管。旧版十八寺备份仍可合并到新图。

十八寺走完，可展开十八寺长卷。集齐全图二十一枚印记，还可以另存按实际到访顺序排印的全图长卷。两种长卷在「手记」中均可重看、题字与下载。

## 内容与制作

- `site/temples.js` 与 `site/newtemples.js` 收录十八寺。`site/places.js` 和 `site/place-reader.js` 收录三处人文景物和静观。编号同时关联地图、照片和本地记录，增补时保留现有编号。
- `site/lineage*.js`、`site/madhyamaka.js` 与 `site/comparison.js` 保存寺史、宗派与比较阅读，内附资料出处。
- `site/photos.js` 逐幅列出五十幅影像的作者、原图地址、授权协议与说明。图像包含 WebP 与 JPEG，部分作品限制商用及改编。转载前请逐幅核对许可并保留相应署名。
- `site/brand/` 保存题字及手绘小景。字体子集与授权随站点提供，见 `site/OFL-*.txt` 与 `site/CC0-Huiwen.txt`。
- 运行 `python3 pack.py` 可分别生成独立的 `西安人文舆图.html`、`西安人文舆图访客版.html` 及 `site/offline.html`。地图、手记、影像、静观和长卷支持离线使用。外部地图和文献原文需要联网。

若要更新字库，安装 fonttools 并在 `FONT_DIR` 指定的目录准备 `LongCang.ttf`、`ZhuqueFangsong-Regular.ttf`、`wenRegular.ttf` 与 `SongMedium.otf`。运行 `FONT_DIR=/path/to/fonts sh subset.sh` 和 `python3 quiet_type.py /path/to/fonts` 后复核题字与排印。

## 校验

运行 `python3 tests/preview.py`。测试使用 Python Playwright 包和 Chromium，在独立浏览器会话中检查地图点选、路由、搜索、静观、手记、主题寻访、十八寺和二十一处两款长卷、印册隔离与宗派对读。若已运行 `pack.py`，还会检查断网下单文件舆图的点选及插图。

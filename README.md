# 长安寺念

一幅西安十八寺手绘游览示意图。可从寺名、人物、宗派或故事入卷，翻阅五十幅实景照片，在地图上留下到访印记和手记，也可以择一寺静坐。十八寺走完，可展开纪念长卷。

## 预览

从项目根目录启动静态服务器，不需要安装前端依赖。

```sh
python3 -m http.server 3000 --directory site
```

- [十八寺舆图](http://localhost:3000/) · 同行版初始印记是香积寺、护国兴教寺。
- [访客版](http://localhost:3000/?book=visitor) · 独立的空白印册，适合新读者。
- [中观与唯识](http://localhost:3000/#schools/compare) · 从日常经历进入两种观法。
- [题字六式](http://localhost:3000/tizi.html) · 题字设计存档，现用 F「疏竹」。

静态托管时，以 `site/` 为网站根目录。到访与手记仅保存在读者当前浏览器的本地存储中，换设备或清理浏览器前请先导出。地图表达方位关系，出行以实际地图、场馆公告及开放范围为准。

## 内容与制作

- `site/temples.js` 与 `site/newtemples.js` 收录十八寺。编号同时关联地图、照片、宗派和本地到访记录，增补时保留既有编号。
- `site/lineage*.js`、`site/madhyamaka.js` 与 `site/comparison.js` 保存寺史、宗派与比较阅读，内附延伸阅读出处。
- `site/photos.js` 逐幅列出原作者、原图地址、授权协议与说明。照片经缩放及 WebP 转换，使用或转载请保留相应署名及许可信息。水墨绘景作意境示意。
- `site/brand/` 保存题字与图标。字体子集及相应授权随站点提供，见 `site/OFL-*.txt` 与 `site/CC0-Huiwen.txt`。
- 用 `python3 pack.py` 生成独立的十八寺同行版和访客版 HTML 以及 `site/offline.html`。生成物不重复纳入版本控制。

站点直接使用成品字体。若要修改字库，需安装 fonttools 并在 `FONT_DIR` 指定的目录准备 `LongCang.ttf`、`ZhuqueFangsong-Regular.ttf`、`wenRegular.ttf` 与 `SongMedium.otf`。运行 `FONT_DIR=/path/to/fonts sh subset.sh` 后复核标题排印。

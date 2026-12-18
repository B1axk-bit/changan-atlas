# 长安寺念

一幅西安十八寺手绘游览示意图。可从寺名、人物、宗派或故事入卷，翻阅五十幅影像，在地图上留下到访印记和手记，也可以择一寺静坐。十八寺走完，可展开纪念长卷。

## 预览

从项目根目录启动静态服务器，不需要安装前端依赖。

```sh
python3 -m http.server 3000 --directory site
```

- [十八寺舆图](http://localhost:3000/) · 同行版初始印记是香积寺、护国兴教寺。
- [访客版](http://localhost:3000/?book=visitor) · 独立的空白印册，适合新读者。
- [中观与唯识](http://localhost:3000/#schools/compare) · 从日常经历进入两种观法。
- [题字六式](http://localhost:3000/tizi.html) · 题字设计存档，现用 F「疏竹」。

## 长安静处 · 试读

[打开卷首](http://localhost:3000/jingchu.html)。原图鉴仍是首页。这里试着把十八寺放进一本更大的西安人文图鉴。古寺、水岸、碑石与宫阙各有入口，具体地点可通过链接直接抵达。

- [曲江池](http://localhost:3000/jingchu.html#qujiang) · 读杜甫的一个「减」字，在水边看一片落花。
- [西安碑林](http://localhost:3000/jingchu.html#beilin) · 一本搬回城里的书。
- [未央宫](http://localhost:3000/jingchu.html#weiyang) · 试着从一阵笑声想象前殿。

页面不会自动发声。轻触画面或按 Esc 结束静观。卷首山水与图标为意象绘景，具体遗址形制与历史图样请查阅文内出处。三处试读独立于十八寺印册，保留原有集印完成条件。

## 使用说明

静态托管时，以 `site/` 为网站根目录。到访与手记仅保存在读者当前浏览器的本地存储中，换设备或清理浏览器前请先导出。地图表达方位关系，出行以实际地图、场馆公告及开放范围为准。

## 内容与制作

- `site/temples.js` 与 `site/newtemples.js` 收录十八寺。编号同时关联地图、照片、宗派和本地到访记录，增补时保留既有编号。
- `site/lineage*.js`、`site/madhyamaka.js` 与 `site/comparison.js` 保存寺史、宗派与比较阅读，内附延伸阅读出处。
- `site/photos.js` 逐幅列出原作者、原图地址、授权协议与说明。图像包含 WebP 与 JPEG，部分作品限制商用及改编。使用或转载前须逐幅核对许可并保留相应署名。水墨绘景作意境示意。
- `site/brand/` 保存题字与图标。字体子集及相应授权随站点提供，见 `site/OFL-*.txt` 与 `site/CC0-Huiwen.txt`。
- 用 `python3 pack.py` 生成独立的十八寺同行版和访客版 HTML 以及 `site/offline.html`。同时生成试读页 `长安静处.html`，与 `长安寺念.html` 放在同一目录即可从试读页进入原图。外部地图及参考资料需要联网。生成物不重复纳入版本控制。

站点直接使用成品字体。若要修改字库，需安装 fonttools 并在 `FONT_DIR` 指定的目录准备 `LongCang.ttf`、`ZhuqueFangsong-Regular.ttf`、`wenRegular.ttf` 与 `SongMedium.otf`。运行 `FONT_DIR=/path/to/fonts sh subset.sh` 后复核标题排印。试读页独立使用 `python3 quiet_type.py /path/to/fonts` 更新竖题和字库。

## 校验

用 `python3 tests/preview.py` 测试卷首、四篇文字、静观、十八处到访、长卷导出、印册隔离与宗派对读。测试使用 Python 的 Playwright 包和 Chromium，自动启动临时本地服务和独立浏览器会话。若已运行 `pack.py`，还会模拟只提供两份离线 HTML 的环境，检查从卷首翻回舆图的路径。

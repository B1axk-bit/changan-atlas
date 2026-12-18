# 闻钟 · A Distant Bell

在一张水墨舆图上寻访西安与关中二十七处古寺、石窟与遗址。点寺院，读寺史、人物和故事。点寺旁的印章，读宗派传承和寺史专题。也可以先听一声钟。

左上角的檐下钟和题字共用一个按钮，轻点鸣钟，再点或按 Esc 止声。钟声由浏览器合成，打开页面时默认静音。右上角可以独立开关琴声。

## 预览

在项目根目录启动静态服务器。站点无需安装前端依赖。

```sh
python3 -m http.server 3000 --directory site
```

- [全图](http://localhost:3000/) · 同行版的两枚初始印记是香积寺和护国兴教寺。
- [访客版](http://localhost:3000/?book=visitor) · 新读者从空白印册开始。
- [寻访第一卷《闻钟》](http://localhost:3000/#wenzhong) · 在香积寺读王维的诗，在荐福寺寻雁塔晨钟，到卧龙寺静听街声。
- [宗派与寺史](http://localhost:3000/#schools) · 读一座寺的来历，找同一脉传承的古寺。
- [信行与三阶教](http://localhost:3000/#schools/sanjie) · 从百塔寺走到敦煌写本，翻看《陕西通志》原页，听一声钟，读普敬、认恶和空观。
- [中观与唯识](http://localhost:3000/#schools/compare) · 从日常经历进入两种观法。

「名录」中的「新收九寺」可单独查看丰德寺、百塔寺、圣寿寺、宝庆寺华塔、石瓮寺、胜光寺、法门寺、玉华寺遗址与大佛寺石窟。「寻访」新增《一盏灯，分给谁》《玄奘合卷时》《山河有声》。

旧版[人文舆图](http://localhost:3000/?edition=city)仍可打开曲江池、碑林和未央宫三处旧章。原有的深层链接和 `jingchu.html` 书签可直接进入对应章节。静态托管时以 `site/` 为网站根目录。

图中位置仅示方向。出行可从各地详情进入高德地图，开放范围与参观安排以现场和场馆公告为准。

## 印册与手记

两种印册分别保存在当前浏览器和站点的本地存储中。换设备、换域名或清理浏览器前，请在「手记」中的「备份与接续印册」下载备份，文件包含个人手记，请自行妥善保管。旧版十八寺备份仍可合并到新图。

集齐二十七枚寺印后，可展开纪念长卷、落款并下载。原有十八寺单独成卷，集齐后可从「手记」打开。默认舆图只统计古寺。同一印册在新版与旧版之间共享，备份仍包含旧版三处景物的印记和手记。切换到人文舆图可查看这些记录，集齐二十一处还能另存一卷。

## 内容与制作

- `site/temples.js` 与 `site/newtemples.js` 收录初卷十八寺。新九寺的图文和专题阅读见 `site/volume*.js` 与 `site/sanjie.js`。`site/places.js` 和 `site/place-reader.js` 收录三处人文景物和静观。编号同时关联地图、照片和本地记录，更新时，应用按版本将旧版三处景物及其记录从 18–20 迁至 27–29。
- `site/lineage*.js`、`site/madhyamaka.js` 与 `site/comparison.js` 保存寺史、宗派与比较阅读，内附资料出处。
- `site/photos*.js` 逐幅列出七十三幅影像的作者、原图地址、授权协议与说明。图像包含 WebP 与 JPEG，部分作品限制商用及改编。转载前请逐幅核对许可并保留相应署名。
- `site/brand/` 保存题字及手绘小景。字体子集与授权随站点提供，见 `site/OFL-*.txt` 与 `site/CC0-Huiwen.txt`。
- 运行 `python3 pack.py` 可分别生成独立的 `闻钟.html`、`闻钟访客版.html` 及 `site/offline.html`。地图、手记、影像、静观和长卷支持离线使用。标为联网查看的原站实景、外部地图和文献链接需要联网。

若要更新字库，安装 fonttools 并在 `FONT_DIR` 指定的目录准备 `LongCang.ttf`、`ZhuqueFangsong-Regular.ttf`、`wenRegular.ttf` 与 `SongMedium.otf`。运行 `FONT_DIR=/path/to/fonts sh subset.sh` 和 `python3 quiet_type.py /path/to/fonts` 后复核题字与排印。

## 校验

运行 `python3 tests/preview.py`。测试使用 Python Playwright 包和 Chromium，在独立浏览器会话中检查地图点选、路由、搜索、静观、手记、主题寻访、三阶教专题、十八寺、二十一处和二十七寺三款长卷、印册隔离与宗派对读。若已运行 `pack.py`，还会检查断网下单文件舆图的点选及插图。

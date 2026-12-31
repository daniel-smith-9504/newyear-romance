# 涩谷站前 · 数据与参考

## 几何和坐标

- 建筑和道路数据来自日本国土交通省的 [3D都市モデル 渋谷区 2025年度](https://www.geospatial.jp/ckan/dataset/plateau-13113-shibuya-ku-2025)，使用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。本项目对 CityGML 数据进行了范围筛选、米制局部坐标换算、合并、简化、地面平整及轮廓重建。局部原点为北纬 35.659482 度、东经 139.700572 度。
- `data/survey.json` 包含近区 266 条建筑记录、道路及人行区轮廓。渲染按距离取其中一部分，部分地标另建弧形立面、店铺和屋顶结构。`data/skyline.json` 另含 32 栋外围较高建筑的简化轮廓。
- 过街线、站前广场地点、铁路、部分行道树和地铁口来自 [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。从站前小范围数据中选择相关要素并换算为局部坐标。`data/streets.json` 按 [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 共享。也可以在成品网页左下角点 PLATEAU，再点“下载位置数据”。
- 图底采用公开数据。街景中的楼体高度、招牌位置、店铺细节、交通组织、车流与步态还包含手工调整和模拟。实际道路存在坡度，街景会随运营和施工变化。本场景不用于导航。

## 视觉观察

[夜景参考](https://github.com/Asagawa-jp/shibuya-crossing/blob/main/docs/night.jpg) 用于对照街头视角、色彩、明暗和层次。此项目独立搭建，未收录该仓库的代码、截图、模型或贴图。网页内的夜景、橱窗、招牌画稿、树木及人群通过几何体、Canvas 画图指令和着色器生成，没有生成式图片背景。

下列实景资料仅用于核对空间关系和外观。网页没有收录这些资料中的图片。

- 涩谷站前大楼参考 [设备厂商安装案例](https://chromatek.hibino.co.jp/usecase/shibuyaekimaevision/)、[媒体规格](https://universal-ooh.jeki.co.jp/media_search/okugai-100/) 和 [L’OCCITANE 门店资料](https://jp.loccitane.com/store?id=24OCST056)。屋顶曲面看板采用公布的 21.60 米展开宽、16.32 米高，弧度和安装位置按街角关系估计。
- 大盛堂方向参考 [毎日広告社 Rakuten Vision](https://www.maiko.co.jp/solution/media_solution/shibuya_vision/) 和 [户外媒体规格](https://www.ooh-cmedia.com/media/mighty-vision-shibuyadhc-channel/)。上段画面按宽 9.92 米、高 5.60 米搭建。
- QFRONT 参考 [物业资料](https://www.tokyu-reit.co.jp/portfolio/detail?id=1) 及 [Q’s EYE 媒体资料](https://www.yunikavision.jp/findoohmedia/search/RTwbNVua)。
- MAGNET 参考 [街角实景](https://livejapan.com/en/in-tokyo/in-pref-tokyo/in-shibuya/article-a0003129/) 和 [建筑立面资料](https://shibuya109square.com/pdf/MAGNET%E3%83%AD%E3%83%B3%E3%82%AF%E3%82%99%E3%83%8F%E3%82%99%E3%83%8A%E3%83%BC%E5%AA%92%E4%BD%93%E8%B3%87%E6%96%99.pdf)。
- 站房、广场与雕像参考 [八公口改札](https://shibukichi.net/2025/01/27/hachikoukaisatsu_repo/)、[涩谷站高架](https://news.allabout.co.jp/articles/o/78985/) 和 [JAPAN HOUSE 的八公介绍](https://www.japanhouse.jp/stories/10-dog.html)。

招牌中的店名和品牌用于辨认地点。立面艺术、文字与陈列为场景示意，不能据此判断当前广告排期、店铺营业或品牌合作关系。

QFRONT 的上下灯带限定本作品的整块弧形屏幕范围。街头广告与人物照片使用同一曲率和边界。三个可编辑的电子条屏、CITY FM 动画广告、店招内容及点按细看的交互均属于创作设计。电子屏没有接入实时广告、交通数据或广播源。

## 沥青、照片和烟花

路面近景用了 [Poly Haven 的 Asphalt 02](https://polyhaven.com/a/asphalt_02)，按 [CC0](https://polyhaven.com/license) 使用。将表面法线方向和颗粒信息合并在 `assets/aggregate.jpg`。路口标线形状、磨损、积水、检修井和实时倒影由网页单独绘制。

开场的街头旅行广告使用四张 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) 摄影作品。广告画面和字幕分别取样，导出个人网页后仍保留这组街景。照片来源和作者如下。

- [目黑川夜樱](https://commons.wikimedia.org/wiki/File:Meguro_cherry_blossoms_2023-03-22_19_35.jpg)，Photos of Japan
- [东京塔](https://commons.wikimedia.org/wiki/File:Shiba-koen,_aerial_view_on_Tokyo_Tower_at_dusk_%28Unsplash%29.jpg)，Kazuend
- [父母滨夕潮](https://commons.wikimedia.org/wiki/File:Chichibugahama_sunset_30.jpg)，Photos of Japan
- [江之电 300 型](https://commons.wikimedia.org/wiki/File:Enoden_Type_300_001.jpg)，Ocdp

公开演示中的照片位置用项目自绘的英文字卡表示。卡片、店铺广告和霓虹灯带分别由 `sample.mjs`、`src/house.js`、`src/print.js` 与 `src/ticker.js` 生成。用户选入照片后，示意卡全部退出。相册不足 14 张时，演出空位由街头广告接续。公开仓库不含私人相册。

烟花和烟效来自同一作者的 [《2027 跨年烟火大会》](https://github.com/cccwinp/flight-to-2027)。源作者为 [吮指原味小p（cccwinp）](https://v.douyin.com/0xs1NcfouF0/)。在 `src/fireworks/` 中保留并改编粒子轨迹、烟雾、爆闪、升空声音及爆破声音，调整发射位置、数量、暖色配色、移动端粒子预算和声音混合。原工程中的跨年场景、数字和音乐没有带入网页。含烟花的改编依照 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 分享，保留了[原许可说明](src/fireworks/LICENSE)。演出结束后增加了沿屋顶展开的独立 3D 烟花、点击发射、视线巡航和扇形齐射。第三方数据、材质及依赖仍保留各自的许可。

## 声音与演出

`street.mp3`、`metro.mp3`、`jingle.mp3`、`shop.mp3`、`song.mp3`、`air.mp3` 为本版用 Sound 生成的人群氛围、道路声、广告短乐、远处店内的器乐、主配乐和烟花回声。街头交谈与广告是环境声音设计，未使用现场录音或实景视频背景。店铺音乐按听者与店门的距离和方位调节响度、左右声像与高频，另有一次经对面墙面传回的模拟反射。

本版以 Three.js 重新安排五种视线起点、14 个主要照片节拍、楼面照明和镜头轨迹。以原烟火效果为基础增加了 3D 慢燃星体、背光、反射和三组升空时序。大屏显示、弧面亮度、模组接缝、四角取色和窗框反光均在浏览器本机实时合成。首颗主花在钢琴起音后约 30 秒炸开。照片、题字和用户另行选入的音频仍归各自权利人所有。

新版自建了果品店转角牌的支撑和边框、主楼外层玻璃和灯带。转角安装面、霓虹边灯和演出中合并的大屏是创作调整。

悬停的雨滴通过独立的深度遮挡渲染层绘制。近景水滴取当前街景和环境反射的颜色。灯珠和细缝会随屏幕缩放与实际显示密度减弱。远处用尺寸与速度不同的雨丝。人群、交通和路面水纹跟随同一段时间变化。照片从实际显示区域估算色光，多块屏按方位近似为四组光源。人体、衣料、路面和玻璃采用各自的受光近似。烟花光色、方向和衰减取自同一套演出时间轴。地面采用独立的镜像相机，略微扩大反射视野，低于主视图分辨率。浅水、半湿粗面、磨损标线的反光清晰度各不相同。脚步在世界坐标里产生短时波纹，和雨点一起扰动倒影。行人阴影按人体和伞的投影近似。雨滴、落点与水纹分别采样，不做逐滴流体仿真。第二块屏的提示音截自本版原配钢琴，使用自选音乐时关闭。

## 图解和示例

四张内置玩法图解来自本项目的编辑面板和公开演示版实机画面。导向标记为 SVG，辅助定位绿灯、灯带和互动区域。仓库封面、夜景截图和 9 秒无声演示均由本项目渲染，来源和署名与页面一致。示意文字 YOUR NAME、YOUR MESSAGE 和 YOUR PHOTO 仅用于展示可替换的位置。下载后的定制网页含有制作者主动选入的内容。发布者须自行确认素材可以分享，并保留来源与许可。

## 渲染依赖

[Three.js](https://github.com/mrdoob/three.js/) 采用 MIT 许可。完整许可文字随 `third-party/three/LICENSE.txt` 和打包网页分发。构建工具 [esbuild](https://esbuild.github.io/) 只用于本地打包。

# 第三方开源项目与许可证

本站点为纯静态整合，**全部页面均为跨年主题**。使用的开源项目以 MIT / ISC 宽松许可为主；其中 2 个页面（`flight2027/`、`shibuya/`）为同一作者「吮指原味小p」的作品，采用 **CC BY-NC-SA 4.0** 非商用共享许可，已在页面与下方显著标注。所有第三方 JS / CSS / 字体 / 素材均已放在本仓库内，不依赖任何在线 CDN。

| 项目 | 作者 | 许可证 | 用在哪里 | 我们做的改动 |
| --- | --- | --- | --- | --- |
| [flight-to-2027](https://github.com/cccwinp/flight-to-2027) | 吮指原味小p (cccwinp) | **CC BY-NC-SA 4.0**（`licenses/flight-to-2027.LICENSE`、`flight2027/LICENSE`） | `flight2027/`（2027 跨年烟火大会：FPV 第一视角 + 30 秒音乐卡点烟花演出） | 原样保留全部代码、素材与署名（左下角「by 吮指原味小p」及 LICENSE 头部声明完整保留）；仅新增左上角「← 全部作品」返回链接样式。**仅限非商业个人使用，不得商用、不得移除署名、二次分发须沿用本协议** |
| [shibuya-for-you](https://github.com/cccwinp/shibuya-for-you) | 吮指原味小p (cccwinp) | **CC BY-NC-SA 4.0**（`licenses/shibuya-for-you.LICENSE`、`shibuya/LICENSE`、`shibuya/SOURCES.md`） | `shibuya/`（涩谷烟火 · Shibuya for You：雨夜涩谷站前 3D 街景 + 五朵金色烟花 + 巨幕「YOUR PHOTO」跨年贺卡） | 仅保留构建产物 `index.html`、`style.css`、`assets/`、`data/` 与许可/来源说明（未带 `docs/` 说明图与构建源码）；新增右下角「← 全部作品」返回链接。原作者署名与数据来源声明（OpenStreetMap ODbL、PLATEAU、Poly Haven 等，见 `shibuya/SOURCES.md`）完整保留。**仅限非商业个人使用** |
| [whale-2027](https://github.com/qingsong782-svg/whale-2027) | qingsong782-svg | MIT（`licenses/whale-2027.LICENSE`）；内嵌字体 Ma Shan Zheng 为 SIL OFL 1.1（`licenses/whale-2027-OFL-MaShanZheng.txt`、`whale/OFL.txt`） | `whale/`（鲸过零点 · 一起跨年：银蓝光丝爱心 + 金鱼穿过灯城 + 鲸尾扫过夜空 + 名字烟花 + 片尾约定） | 默认收件人由「你的名字」改为「看烟花的你」（文件开头 `id="gift"` 的 JSON 即可再改）；页面标题改为「鲸过零点 · 一起跨年 2027」；新增左下角「← 全部作品」返回链接。其余代码与内嵌字体未动 |
| [fireworks-js](https://github.com/crashmax-dev/fireworks-js) v2.10.8 | Vitalij Ryndin (crashmax) | MIT（`licenses/fireworks-js.LICENSE`） | `fireworks/`（全屏烟花库，`vendor/fireworks.umd.js` 本地化） | 无改动，本地引入 |
| [canvas-confetti](https://github.com/catdad/canvas-confetti) v1.9.4 | Kiril Vatev (catdad) | ISC（`licenses/canvas-confetti.LICENSE`） | `fireworks/`（彩带与文字祝福，`vendor/confetti.min.js`） | 无改动，本地引入 |
| [ryanchen-dev/Happy-New-Year-Countdown](https://github.com/ryanchen-dev/Happy-New-Year-Countdown) | Ryan Chen | MIT（`licenses/happy-new-year-countdown.LICENSE`） | `neon-countdown/`（霓虹灯牌 + 倒计时 + Canvas 烟花） | 倒计时目标从写死的 2024 改为自动取「下一个 1 月 1 日」；去掉 Google Fonts 改为本地 Vibur 字体；音效由自动播放改为手动开关；支持触控/点击手动放烟花；窗口缩放时同步画布尺寸；增加返回合集入口 |
| [trananhtuat/new-year-countdown-fireworks](https://github.com/trananhtuat/new-year-countdown-fireworks) | Tran Anh Tuat | MIT（`licenses/new-year-countdown-fireworks.LICENSE`、`countdown-fireworks/LICENSE`） | `countdown-fireworks/`（城市夜景 + 倒计时 + 烟花） | 界面文案全部中文化（距离 2027 新年还有 / 天时分秒）；倒计时改成自动取「下一个元旦」并在归零时切换为 HAPPY NEW YEAR；去掉 Google Fonts 改用系统中文字体；数字补零；增加返回合集入口 |
| [cscscs006/happy-new-year](https://github.com/cscscs006/happy-new-year) | cscscs006 | MIT（`licenses/happy-new-year.LICENSE`、`wish-board/LICENSE`） | `wish-board/`（跨年倒计时 + 吞葡萄仪式 + 新年愿望板） | 由 Flask 模板改为纯静态页面；目标时间由写死 2026 改为自动取「下一个元旦」；缺省背景视频改为仓库自带烟花照片做背景；png 下载文件名年份动态化；html2canvas 由 CDN 改为本地 `vendor/html2canvas.min.js`；去掉在线纸纹贴图；增加返回合集入口 |
| [html2canvas](https://github.com/niklasvh/html2canvas) v1.4.1 | Niklas von Hertzen | MIT（`licenses/html2canvas.LICENSE`） | `wish-board/` 与 `vendor/html2canvas.min.js`（愿望清单保存为图片） | 原样下载到本地，替代在线 CDN |

## 说明

- 首页 `index.html`（合集入口、星空背景、跨年倒计时）为本项目原创代码。
- 站点已收拢为**纯跨年主题**，以下页面已移除且对应许可证文件已从 `licenses/` 删除：原创「时光隧道」（`tunnel/`）；`word-love/`、`heart-words/`、`love-notes/`、`flower-heart/`、`snow-heart/`；`starry-countdown/`（new-year-countdown-template）；`valentine/`（Will-you-be-my-Valentine-）；`name-fireworks/`（2027-new-year-fireworks）；`starry-home/`（Starry-Home）；`flowers/`（flowers-for-someone）；`love-letter/`（ForMyLove）；`bubble-hearts/`（bubble-hearts）；`love-matrix/`（romance-main）；`love/`（Love）。
- 所有被引用的许可证原文均保存在 `licenses/` 目录，部分项目同时在各自页面目录内保留一份 `LICENSE`。
- `flight2027/` 与 `shibuya/` 的来源协议为 CC BY-NC-SA 4.0：**站点整体仅用于个人、非商业的跨年场景**才可包含这两个页面；如需商用，请移除这两个目录并从 `index.html` 删掉对应卡片与页脚链接。

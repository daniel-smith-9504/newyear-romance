# 第三方开源项目与许可证

本站点为纯静态整合，使用的开源项目均采用宽松许可（MIT / ISC），可商用、可修改、可再分发，保留版权声明即可。所有第三方 JS / CSS / 字体 / 素材均已下载到本仓库内，不依赖任何在线 CDN。

| 项目 | 作者 | 许可证 | 用在哪里 | 我们做的改动 |
| --- | --- | --- | --- | --- |
| [fireworks-js](https://github.com/crashmax-dev/fireworks-js) v2.10.8 | Vitalij Ryndin (crashmax) | MIT（`licenses/fireworks-js.LICENSE`） | `fireworks/`（全屏烟花库，`vendor/fireworks.umd.js` 本地化） | 无改动，本地引入 |
| [canvas-confetti](https://github.com/catdad/canvas-confetti) v1.9.4 | Kiril Vatev (catdad) | ISC（`licenses/canvas-confetti.LICENSE`） | `fireworks/`、`valentine/yes.html`（彩带与爱心雨，`vendor/confetti.min.js`） | 无改动，本地引入 |
| [three.js](https://github.com/mrdoob/three.js) r152 | three.js authors | MIT（`licenses/three.js.LICENSE`） | `love/`（3D 星空渲染，`vendor/three.min.js` 本地化） | 无改动，本地引入 |
| [yu-anka/Love](https://github.com/yu-anka/Love) | yu.anka | MIT（`licenses/love.LICENSE`） | `love/`（360° 环绕文字星空 + 爱心粒子 + 流星） | 去掉 YouTube/Plyr 在线音乐改为可选本地 bgm；文字纹理按内容缓存复用；支持 URL 参数自定义文案；字体加载完成后再绘制；限制流星粒子数量；适配移动端 |
| [ryanchen-dev/Happy-New-Year-Countdown](https://github.com/ryanchen-dev/Happy-New-Year-Countdown) | Ryan Chen | MIT（`licenses/happy-new-year-countdown.LICENSE`） | `neon-countdown/`（霓虹灯牌 + 倒计时 + Canvas 烟花） | 倒计时目标从写死的 2024 改为自动取「下一个 1 月 1 日」；去掉 Google Fonts 改为本地 Vibur 字体；音效由自动播放改为手动开关；支持触控/点击手动放烟花；窗口缩放时同步画布尺寸；增加返回合集入口 |
| [trananhtuat/new-year-countdown-fireworks](https://github.com/trananhtuat/new-year-countdown-fireworks) | Tran Anh Tuat | MIT（`licenses/new-year-countdown-fireworks.LICENSE`、`countdown-fireworks/LICENSE`） | `countdown-fireworks/`（城市夜景 + 倒计时 + 烟花） | 界面文案全部中文化（距离 2027 新年还有 / 天时分秒）；倒计时改成自动取「下一个元旦」并在归零时切换为 HAPPY NEW YEAR；去掉 Google Fonts 改用系统中文字体；数字补零；增加返回合集入口 |
| [cscscs006/happy-new-year](https://github.com/cscscs006/happy-new-year) | cscscs006 | MIT（`licenses/happy-new-year.LICENSE`、`wish-board/LICENSE`） | `wish-board/`（跨年倒计时 + 吞葡萄仪式 + 新年愿望板） | 由 Flask 模板改为纯静态页面；目标时间由写死 2026 改为自动取「下一个元旦」；缺省背景视频改为仓库自带烟花照片做背景；png 下载文件名年份动态化；html2canvas 由 CDN 改为本地 `vendor/html2canvas.min.js`；去掉在线纸纹贴图；增加返回合集入口 |
| [ziadelhabashy/new-year-countdown-template](https://github.com/ziadelhabashy/new-year-countdown-template) | Ziad El-Habashy | MIT（`licenses/new-year-countdown-template.LICENSE`、`starry-countdown/LICENSE`） | `starry-countdown/`（星夜倒数 + 零点解锁的新年信笺 + Canvas 烟花） | 全部文案中文化并写入 2027 专属信笺内容；时区改为 `+08:00`（北京时间）；去掉 Google Fonts 与 SEO/社交外链标签，改用系统中文字体（楷体/宋体）；增加返回合集入口与出处署名 |
| [FIQTOR/flowers-for-someone](https://github.com/FIQTOR/flowers-for-someone) | FIQTOR | MIT（`licenses/flowers-for-someone.LICENSE`、`flowers/LICENSE`） | `flowers/`（星夜发光花束礼物页：`index.html` 礼物入口 + `flower.html` 花开 + I LOVE U 打字） | 入口文案改为中文「我有一份礼物想送给你 / 打开这份礼物」；花页加落款「2027 新年快乐 · 这束花只送给你」；补黑色底避免滚动露白；增加返回合集入口与出处署名 |
| [ivysone/Will-you-be-my-Valentine-](https://github.com/ivysone/Will-you-be-my-Valentine-) | ivysone | MIT（`licenses/will-you-be-my-valentine.LICENSE`、`valentine/LICENSE`） | `valentine/`（Yes / No 追问小游戏 + 答应后的爱心彩带页） | 重写为中文版（「再想想」越点越小、「好呀」越点越大，文案逐级变委屈）；去掉原版 Giphy 外链动图与版本检查脚本，改为自绘 SVG 小可爱；答应页加入本地 canvas-confetti 爱心雨；两款页面均重排样式并保留返回入口 |
| [lixinliang/bubble-hearts](https://github.com/lixinliang/bubble-hearts) | lixinliang | MIT（`licenses/bubble-hearts.LICENSE`、`bubble-hearts/LICENSE`） | `bubble-hearts/`（直播间点赞爱心泡泡动画库） | 仅使用其压缩版库文件与原仓库的 3 张爱心图片；自建全屏展示页（渐变夜空背景 + 自动冒泡 + 点击连发 + 标题文案） |
| [mafeng166/romance-main](https://github.com/mafeng166/romance-main) | mafeng166 | MIT（`licenses/romance-main.LICENSE`） | `love-matrix/`（原 love4：LOVE 字符雨 + 爱心「我永远为你着迷」） | 标题与中心文案加入「2027 新年快乐」；补充移动端 viewport；删除指向版权音乐 `<audio>` 的注释；增加返回合集入口与出处署名 |
| [as7748/ForMyLove](https://github.com/as7748/ForMyLove) | as7748 | MIT（`licenses/for-my-love.LICENSE`、`love-letter/LICENSE`） | `love-letter/`（红色信封 → 打字机情书 + 飘落爱心） | 原仓库样式表误命名为 `assets/css/css.js`，本站以 `style.css` 正常引入；情书文案改写为 2027 跨年内容并加快打字速度；删除缺失的 favicon 引用；增加返回合集入口 |
| [html2canvas](https://github.com/niklasvh/html2canvas) v1.4.1 | Niklas von Hertzen | MIT（`licenses/html2canvas.LICENSE`） | `wish-board/` 与 `vendor/html2canvas.min.js`（愿望清单保存为图片） | 原样下载到本地，替代在线 CDN |

## 说明

- 首页 `index.html`（合集入口、星空背景、跨年倒计时）为本项目原创代码。
- 已移除的页面：原创「时光隧道」（`tunnel/`）；上一版里效果较弱的 `word-love/`、`heart-words/`、`love-notes/`、`flower-heart/`、`snow-heart/`（对应许可证若不再被任何页面使用，也已一并从 `licenses/` 删除）。
- 所有被引用的许可证原文均保存在 `licenses/` 目录，部分项目同时在各自页面目录内保留一份 `LICENSE`。
- 页面底部/角落的「改编自 xxx · MIT」为对应页面的出处署名，可自行保留或删除（删除时请同步阅读各项目许可证中的署名要求）。

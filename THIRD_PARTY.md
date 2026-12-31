# 第三方开源项目与许可证

本站点为纯静态整合，使用的开源项目如下（均为宽松许可，可商用、可修改、可再分发，保留版权声明即可）。

| 项目 | 作者 | 许可证 | 用在哪里 | 我们做的改动 |
| --- | --- | --- | --- | --- |
| [fireworks-js](https://github.com/crashmax-dev/fireworks-js) v2.10.8 | Vitalij Ryndin (crashmax) | MIT（`licenses/fireworks-js.LICENSE`） | `fireworks/`（全屏烟花库，`vendor/fireworks.umd.js` 本地化） | 无改动，本地引入 |
| [canvas-confetti](https://github.com/catdad/canvas-confetti) v1.9.4 | Kiril Vatev (catdad) | ISC（`licenses/canvas-confetti.LICENSE`） | `fireworks/`（点击彩带与文字祝福，`vendor/confetti.min.js`） | 无改动，本地引入 |
| [three.js](https://github.com/mrdoob/three.js) r152 | three.js authors | MIT（`licenses/three.js.LICENSE`） | `love/`（3D 星空渲染，`vendor/three.min.js` 本地化） | 无改动，本地引入 |
| [yu-anka/Love](https://github.com/yu-anka/Love) | yu.anka | MIT（`licenses/love.LICENSE`） | `love/`（360° 环绕文字星空 + 爱心粒子 + 流星） | 去掉 YouTube/Plyr 在线音乐改为可选本地 bgm；文字纹理按内容缓存复用（原版每个文字单独建纹理，内存占用高）；支持 URL 参数自定义文案；字体加载完成后再绘制；限制流星粒子数量；适配移动端 |
| [ryanchen-dev/Happy-New-Year-Countdown](https://github.com/ryanchen-dev/Happy-New-Year-Countdown) | Ryan Chen | MIT（`licenses/happy-new-year-countdown.LICENSE`） | `neon-countdown/`（霓虹灯牌 + 倒计时 + Canvas 烟花） | 倒计时目标从写死的 2024 改为自动取「下一个 1 月 1 日」；去掉 Google Fonts 改为本地 Vibur 字体；音效由自动播放改为手动开关；支持触控/点击手动放烟花；窗口缩放时同步画布尺寸；增加返回合集入口 |

## 说明

- `tunnel/`（时光隧道）与首页 `index.html` 为本项目原创代码（含其自带的倒计时、环形文字、粒子与「修改内容」功能）。
- 以上许可证原文均保存在 `licenses/` 目录，`neon-countdown/LICENSE`、`love/LICENSE` 同时保留在各自目录内。

# 2027 跨年合集（Cloudflare Pages 静态站点）

一套纯静态、零构建的**纯跨年主题**网站合集，共 **7 个小页面**（没有任何表白、情书、恋爱向内容），全部围绕「跨年 + 烟花 + 倒计时」。页面改编自 GitHub 上的开源项目（以 MIT / ISC 为主；`flight2027/` 与 `shibuya/` 为同一作者的 CC BY-NC-SA 4.0 非商用共享作品），所有依赖与素材都已放在仓库内，**不依赖任何外部 CDN**，直接丢到 Cloudflare Pages 就能用。

- 线上地址：<https://newyear-romance.pages.dev/>
- GitHub 仓库：<https://github.com/daniel-smith-9504/newyear-romance>（已与 Cloudflare Pages 连接，push 到 `main` 即自动重新部署）

## 页面一览（7 个）

| 路径 | 页面 | 效果 |
| --- | --- | --- |
| `flight2027/` | 2027 跨年烟火大会 | FPV 第一视角飞越城市夜空，30 秒音乐卡点烟花演出（星环、垂柳、爱心、满屏金色四尺玉终场）。点「点击开启音乐」开始；底部按钮可切巡航/齐射/2027 终场；支持本地换照片与手势（需要摄像头）。**CC BY-NC-SA 4.0，作者：吮指原味小p** |
| `shibuya/` | 涩谷烟火 · Shibuya for You | 雨夜涩谷站前 3D 街景：等一次绿灯、跟着撑伞的人过街，抬头是五朵金色烟花和写着「YOUR PHOTO」的巨幕；可以在街景里「放烟花」「换照片·写名字」。手机请横握、建议戴耳机。**CC BY-NC-SA 4.0，作者：吮指原味小p** |
| `whale/` | 鲸过零点 · 一起跨年 | 几百条银蓝光丝汇成一颗发光爱心；点「点亮烟花」，金鱼穿过灯城、鲸尾扫过夜空，名字在零点前亮起，片尾留一句给明年的话。可点「写祝福」改名字并保存网页。**MIT** |
| `fireworks/` | 烟花秀 | fireworks-js 驱动的全屏烟花自动绽放 + 点击彩带与新年祝福 |
| `countdown-fireworks/` | 烟花之夜 | 城市夜景 + 天/时/分/秒倒计时 + 实时烟花，零点变 HAPPY NEW YEAR |
| `neon-countdown/` | 霓虹倒计时 | 复古霓虹灯牌 + 跨年倒计时 + Canvas 烟花 + 音效开关 |
| `wish-board/` | 新年愿望清单 | 倒计时 + 最后 12 秒「吞葡萄」仪式 + 本地愿望板，可存成图片 |

## 目录结构

```
.
├── index.html                 # 合集首页（星空背景 + 跨年倒计时 + 7 个入口卡片）
├── flight2027/                # 2027 跨年烟火大会：index.html、css/、js/、vendor/（three.js 等）、assets/（音乐）
├── shibuya/                   # 涩谷烟火：index.html、style.css、assets/（音频、街景图）、data/、SOURCES.md
├── whale/                     # 鲸过零点 · 一起跨年（单文件 index.html + 内嵌字体）
├── fireworks/                 # 烟花秀
├── countdown-fireworks/       # 烟花之夜：css / js / assets
├── neon-countdown/            # 霓虹倒计时：style.css / timer.js / fireworks.js / audio / fonts
├── wish-board/                # 新年愿望清单：media（背景图与音乐）
├── vendor/                    # 本地化第三方库：fireworks-js / canvas-confetti / html2canvas
├── licenses/                  # 各开源项目的许可证原文（含字体 OFL）
├── THIRD_PARTY.md             # 开源致谢、许可证与逐页改动说明
└── README.md
```

## 本地预览

```bash
# 在项目根目录执行
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```

> 建议走 http 服务并用现代浏览器（Chrome / Edge / Safari）打开；`flight2027/`、`shibuya/`、`whale/` 都用到 WebGL，建议电脑或较新的手机打开；`shibuya/` 首次载入街景约十几 MB，建议横屏 + 耳机。

## 部署到 Cloudflare Pages

### 方式一：已连接 Git 仓库（当前使用中，push 即部署）

仓库 `daniel-smith-9504/newyear-romance` 的 `main` 分支已绑定 Cloudflare Pages 项目 `newyear-romance`，本地 `git push` 后 Cloudflare 会自动重新构建发布；也可以在 Cloudflare 控制台 → **Workers & Pages** → `newyear-romance` → **Deployments** 手动触发重新部署。

### 方式二：网页控制台上传（Direct Upload）

1. 登录 <https://dash.cloudflare.com> → 左侧 **Workers & Pages** → **Create** → **Pages** → **Upload assets**。
2. 输入项目名（例如 `newyear-romance`）。
3. 把本文件夹整体拖进去（或先压缩成 zip 再上传）。**注意：上传的目录里必须直接有 `index.html`**。
4. 点击 **Deploy site**，几十秒后得到 `https://newyear-romance.pages.dev`。
5. 自定义域名：项目 → **Custom domains** → 添加域名并按提示加 CNAME 记录。

### 方式三：Wrangler 命令行

```bash
# 在项目根目录执行（首次会要求登录 / 创建 API Token）
npx wrangler pages deploy . --project-name=newyear-romance
```

## 自定义内容

| 页面 | 怎么改 |
| --- | --- |
| 合集首页 `index.html` | 卡片在 `<section class="grid">` 里，复制一段 `<a class="card ...">` 即可加新页面；配色类为 `c-blue / c-violet / c-pink / c-rose`；页脚署名在 `<footer>`；顶部倒计时自动取「下一个 1 月 1 日」。 |
| 2027 跨年烟火大会 `flight2027/` | 文案/字幕在 `js/`（搜 `sub-cn`、`subtitle`），照片可在页面右下角「照片」菜单里本地替换；音乐在 `assets/`；原作者的署名与 LICENSE 请保留（CC BY-NC-SA 4.0）。 |
| 涩谷烟火 `shibuya/` | 进入街景后可在页面顶部「换照片·写名字」里本地换照片与巨幕文案；原作者的署名、`LICENSE` 与 `SOURCES.md` 请保留（CC BY-NC-SA 4.0）。 |
| 鲸过零点 `whale/` | 文件开头的 `<script type="application/json" id="gift">{"to":"看烟花的你","note":"明年也一起看吧"}</script>`：`to` 是画面上的称呼（1–6 个字），`note` 是片尾那句话（1–10 个字）；也可在页面里点「写祝福」改完后保存网页。 |
| 烟花秀 `fireworks/` | 改 `fireworks/index.html` 里的 `<h1>新年快乐</h1>`、副标题、彩带文字数组 `words`，烟花密度在 `new FW(...)` 参数里。 |
| 烟花之夜 `countdown-fireworks/` | 倒计时自动指向「下一个元旦」；标题与文案在 `index.html`，时间逻辑在 `js/app.js`，背景图在 `assets/`。 |
| 霓虹倒计时 `neon-countdown/` | 倒计时自动指向「下一个 1 月 1 日」；灯牌文字在 `index.html` 的 `#banner`；音效在 `audio/fireworks.mp3`。 |
| 新年愿望清单 `wish-board/` | 倒计时自动指向「下一个元旦」（元旦当天直接进愿望板）；标题与按钮文案在 `index.html`；背景图 `media/bj1.jpg`，音乐在 `media/bj*.mp3`；愿望存在浏览器 IndexedDB。 |

## 开源致谢

详见 [THIRD_PARTY.md](./THIRD_PARTY.md)。除 `flight2027/`、`shibuya/`（CC BY-NC-SA 4.0，仅限个人非商业使用、须保留署名）外，其余均为 MIT / ISC 许可，可自由使用、修改与部署。

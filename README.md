# 跨年 · 浪漫 合集（Cloudflare Pages 静态站点）

一套纯静态、零构建的跨年 + 浪漫主题网站合集，共 **13 个小页面**：
**跨年系**（烟花秀 / 烟花之夜倒计时 / 霓虹倒计时 / 新年愿望清单）与 **浪漫系**（爱心代码 / 心动泡泡 / 写给你的便签 / 心花怒放 / 来自计算机系的浪漫 / 字符雨里的心动 / 新年祝福气泡 / 一封特别的信 / 星河告白）。

全部页面改编自 GitHub 上的 MIT / ISC 开源项目，所有依赖（fireworks-js、canvas-confetti、three.js、Tailwind、html2canvas、字体、图片、音频）都已下载到仓库内，**不依赖任何外部 CDN**，直接丢到 Cloudflare Pages 就能用。

- 线上地址：<https://newyear-romance.pages.dev/>
- GitHub 仓库：<https://github.com/daniel-smith-9504/newyear-romance>（已与 Cloudflare Pages 连接，push 到 `main` 即自动重新部署）

## 目录结构

```
.
├── index.html                 # 合集首页（星空背景 + 跨年倒计时 + 13 个入口卡片）
├── fireworks/                 # ① 烟花秀：fireworks-js 全屏烟花 + 点击彩带/文字祝福
├── countdown-fireworks/       # ② 烟花之夜：城市夜景 + 天/时/分/秒倒计时 + 实时烟花（零点变 HAPPY NEW YEAR）
├── neon-countdown/            # ③ 霓虹倒计时：霓虹灯牌 + 跨年倒计时 + Canvas 烟花 + 音效开关
├── wish-board/                # ④ 新年愿望清单：倒计时 + 最后 12 秒吞葡萄仪式 + 本地愿望板（可存图）
├── word-love/                 # ⑤ 爱心代码：粒子 3·2·1 倒计时 → 粒子爱心 + 粉色字符雨
├── bubble-hearts/             # ⑥ 心动泡泡：直播间同款点赞爱心，自动冒泡 + 点击连发
├── love-notes/                # ⑦ 写给你的便签：彩色便签不停冒出，可拖动 / 最小化 / 点开
├── flower-heart/              # ⑧ 心花怒放：文字拼成心形，点「绽放爱意」炸成漫天鲜花
├── heart-words/               # ⑨ 来自计算机系的浪漫：代码拼成粉红爱心 + 满屏文字雨
├── love-matrix/               # ⑩ 字符雨里的心动：LOVE 字符雨汇成爱心「我永远为你着迷」
├── snow-heart/                # ⑪ 新年祝福气泡：气泡飞成爱心，点击让雪花爱心碎裂 + 飘雪
├── love-letter/               # ⑫ 一封特别的信：红色信封 → 打字机情书 + 飘落爱心
├── love/                      # ⑬ 星河告白：Three.js 360° 环绕文字星空 + 爱心粒子 + 流星
├── vendor/                    # 本地化第三方库：fireworks-js / canvas-confetti / three.js / tailwind / html2canvas
├── licenses/                  # 各开源项目的许可证原文
├── THIRD_PARTY.md             # 开源致谢、许可证与逐页改动说明
└── README.md
```

## 本地预览

```bash
# 在项目根目录执行
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```

> 也可以直接双击 `index.html` 预览；`love/` 用到 WebGL，`word-love/`、`heart-words/`、`love-matrix/`、`bubble-hearts/`、`flower-heart/` 等用到 Canvas / 动画，建议走 http 服务并用现代浏览器（Chrome / Edge / Safari）打开。

## 部署到 Cloudflare Pages

### 方式一：已连接 Git 仓库（当前使用中，push 即部署）

仓库 `daniel-smith-9504/newyear-romance` 的 `main` 分支已绑定 Cloudflare Pages 项目 `newyear-romance`，本地 `git push` 后 Cloudflare 会自动重新构建发布；也可以在 Cloudflare 控制台 → **Workers & Pages** → `newyear-romance` → **Deployments** → **Retry deployment / Create deployment** 手动触发。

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
| 合集首页 `index.html` | 卡片在 `<section class="grid">` 里，复制一段 `<a class="card ...">` 即可加新页面；配色类为 `c-blue / c-violet / c-pink / c-rose`；页脚署名在 `<footer>`。 |
| 烟花秀 `fireworks/` | 改 `fireworks/index.html` 里的 `<h1>新年快乐</h1>`、副标题、彩带文字数组 `words`，烟花密度在 `new FW(...)` 参数里。 |
| 烟花之夜 `countdown-fireworks/` | 倒计时自动指向「下一个元旦」；标题与文案在 `index.html`，时间逻辑在 `js/app.js`，背景图在 `assets/`。 |
| 霓虹倒计时 `neon-countdown/` | 倒计时自动指向「下一个 1 月 1 日」；灯牌文字在 `index.html` 的 `#banner`；音效在 `audio/fireworks.mp3`。 |
| 新年愿望清单 `wish-board/` | 倒计时自动指向「下一个元旦」（元旦当天直接进愿望板）；标题与按钮文案在 `index.html`；背景图 `media/bj1.jpg`，音乐在 `media/bj*.mp3`；愿望存在浏览器 IndexedDB。 |
| 爱心代码 `word-love/` | 粒子文字在 `js/index.js` 的 `S.UI.simulate("|#countdown 3||Happy|New|Year|2027||#rectangle|")`；落款在 `index.html` 的 `.namebox h1`；字符雨内容在 `js/matrix.js` 的 `letters`。 |
| 心动泡泡 `bubble-hearts/` | 标题文案在 `index.html`；冒泡频率改 `setInterval(..., 650)`；爱心图片在 `img/`，可换成自己的图片。 |
| 写给你的便签 `love-notes/` | 便签文案在 `index.html` 里的 `const messages = [...]`；颜色在 `const colors`。 |
| 心花怒放 `flower-heart/` | 组成心形的文字在 `const loveTexts`；花朵素材在 `flowers/f1~f4.svg`，可直接替换图片文件。 |
| 来自计算机系的浪漫 `heart-words/` | 满屏文字在 `index.html` 里 `ctx.fillText("来自计算机代码的浪漫", ...)` 一处。 |
| 字符雨里的心动 `love-matrix/` | 中心文字搜 `我永远为你着迷`；字符雨字符集与颜色搜索 `fillStyle` / `fillText`。 |
| 新年祝福气泡 `snow-heart/` | 祝福语数组在 `index.html` 里的 `directions` 附近的文案列表。 |
| 一封特别的信 `love-letter/` | 收信人、正文、落款、日期都在 `assets/js/script.js` 顶部 `const config = {...}`；背景音乐 `assets/audio/love_song.mp3` 可替换。 |
| 星河告白 `love/` | 改 `love/script.js` 顶部 `DEFAULT_TEXTS`；也支持链接参数：`love/?to=小美&from=阿强&texts=新年快乐,2027,我喜欢你`；把任意 mp3 命名为 `bgm.mp3` 放进 `love/audio/` 会自动出现音乐开关。 |

## 开源致谢

详见 [THIRD_PARTY.md](./THIRD_PARTY.md)。全部为 MIT / ISC 许可，可自由使用、修改与部署。

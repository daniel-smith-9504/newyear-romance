# 跨年 · 浪漫 合集（Cloudflare Pages 静态站点）

一套纯静态、零构建的跨年 + 浪漫主题网站合集，共 **12 个精选小页面**。页面改编自 GitHub 上的开源项目（以 MIT / ISC 为主，`flight2027/` 为 CC BY-NC-SA 4.0 非商用共享），所有依赖与素材都已放在仓库内，**不依赖任何外部 CDN**，直接丢到 Cloudflare Pages 就能用。

- 线上地址：<https://newyear-romance.pages.dev/>
- GitHub 仓库：<https://github.com/daniel-smith-9504/newyear-romance>（已与 Cloudflare Pages 连接，push 到 `main` 即自动重新部署）

## 页面一览

**跨年系（6 个）**

| 路径 | 页面 | 效果 |
| --- | --- | --- |
| `flight2027/` | 2027 跨年烟火大会 | FPV 第一视角飞越城市夜空，30 秒音乐卡点烟花演出（星环、垂柳、爱心、满屏金色四尺玉终场）。点「点击开启音乐」开始；底部按钮可切巡航/齐射/2027 终场；支持本地换照片与手势（需要摄像头）。**CC BY-NC-SA 4.0，作者：吮指原味小p** |
| `name-fireworks/` | 2027 名字烟花 · 跨年情书 | 夜空用粒子炸出「最特别的你」+ 2027 北京时间倒计时；「炸名字」再来一次、「拆信件」弹出打字机情书与「点不到的不愿意按钮」、「海报」生成纪念图；轻点屏幕亲手放烟花。四套夜空主题（流金/樱粉/极光/绯红） |
| `fireworks/` | 烟花秀 | fireworks-js 全屏烟花自动绽放 + 点击彩带与文字祝福 |
| `countdown-fireworks/` | 烟花之夜 | 城市夜景 + 天/时/分/秒倒计时 + 实时烟花，零点变 HAPPY NEW YEAR |
| `neon-countdown/` | 霓虹倒计时 | 复古霓虹灯牌 + 跨年倒计时 + Canvas 烟花 + 音效开关 |
| `wish-board/` | 新年愿望清单 | 倒计时 + 最后 12 秒「吞葡萄」仪式 + 本地愿望板，可存成图片 |

**浪漫系（6 个）**

| 路径 | 页面 | 效果 |
| --- | --- | --- |
| `starry-home/` | 星海拾心 | 几百颗金色星光随指尖/鼠标聚拢，拼成一颗会心跳的爱心；轻点屏幕落一场红白花瓣雨 |
| `flowers/` | 星夜花开 · 送你的花 | 「我有一份礼物想送给你」→ 暗夜中发光花束缓缓绽放 + 逐字打出 I LOVE U |
| `love-letter/` | 一封特别的信 | 红色信封 → 打字机情书 + 飘落爱心 |
| `bubble-hearts/` | 心动泡泡 | 直播间同款点赞爱心，自动冒泡 + 点击连发 |
| `love-matrix/` | 字符雨里的心动 | 满屏 LOVE 字符雨落下，汇成一颗粉色爱心「我永远为你着迷」 |
| `love/` | 星河告白 | Three.js 360° 环绕文字星空 + 爱心粒子 + 流星，可拖拽旋转 |

## 目录结构

```
.
├── index.html                 # 合集首页（星空背景 + 跨年倒计时 + 12 个入口卡片）
├── flight2027/                # 2027 跨年烟火大会：index.html、css/、js/、vendor/（three.js 等）、assets/（音乐）
├── name-fireworks/            # 2027 名字烟花 · 跨年情书（单文件 index.html）
├── fireworks/                 # 烟花秀
├── countdown-fireworks/       # 烟花之夜：css / js / assets
├── neon-countdown/            # 霓虹倒计时：style.css / timer.js / fireworks.js / audio / fonts
├── wish-board/                # 新年愿望清单：media（背景图与音乐）
├── starry-home/               # 星海拾心：index.html / styles.css / scripts（stars.js、characters.js、app.js）
├── flowers/                   # 星夜花开：index.html（礼物入口）+ flower.html（花束）+ css / js / images
├── love-letter/               # 一封特别的信：assets/js/script.js、assets/css/style.css、音频
├── bubble-hearts/             # 心动泡泡：bubble-hearts.min.js + img/like01~03.png
├── love-matrix/               # 字符雨里的心动（单文件）
├── love/                      # 星河告白：script.js / src/heart.png / 可选 audio/bgm.mp3
├── vendor/                    # 本地化第三方库：fireworks-js / canvas-confetti / three.js / html2canvas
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

> 建议走 http 服务并用现代浏览器（Chrome / Edge / Safari）打开；`love/` 与 `flight2027/` 用到 WebGL，`flight2027/` 的 3D 烟火建议电脑或较新的手机打开；`name-fireworks/` 的倒计时固定为北京时间 2027-01-01 00:00。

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
| 名字烟花 `name-fireworks/` | 默认文案在 `index.html` 的 `PRESETS.love`：`to`（收礼人「最特别的你」）、`from`（落款「想和你一起跨年的人」）、`msg`（情书正文）、`q`（结尾提问）、`th`（主题：gold / sakura / aurora / crimson）；倒计时目标搜 `2027-01-01`。 |
| 星海拾心 `starry-home/` | 中文标题与副标题在 `index.html` 的 `.sh-overlay`；星星数量、爱心大小与花瓣数量在 `scripts/stars.js` 顶部常量。 |
| 烟花秀 `fireworks/` | 改 `fireworks/index.html` 里的 `<h1>新年快乐</h1>`、副标题、彩带文字数组 `words`，烟花密度在 `new FW(...)` 参数里。 |
| 烟花之夜 `countdown-fireworks/` | 倒计时自动指向「下一个元旦」；标题与文案在 `index.html`，时间逻辑在 `js/app.js`，背景图在 `assets/`。 |
| 霓虹倒计时 `neon-countdown/` | 倒计时自动指向「下一个 1 月 1 日」；灯牌文字在 `index.html` 的 `#banner`；音效在 `audio/fireworks.mp3`。 |
| 新年愿望清单 `wish-board/` | 倒计时自动指向「下一个元旦」（元旦当天直接进愿望板）；标题与按钮文案在 `index.html`；背景图 `media/bj1.jpg`，音乐在 `media/bj*.mp3`；愿望存在浏览器 IndexedDB。 |
| 星夜花开 `flowers/` | 入口文字在 `js/index.js` 的 `const text` 和 `index.html` 的按钮文案；花页落款在 `flower.html` 的 `.subtitle`；花的颜色/形状在 `css/style.css`。 |
| 一封特别的信 `love-letter/` | 收信人、正文、落款、日期都在 `assets/js/script.js` 顶部 `const config = {...}`；音乐 `assets/audio/love_song.mp3` 可替换。 |
| 心动泡泡 `bubble-hearts/` | 标题文案在 `index.html`；冒泡频率改 `setInterval(..., 650)`；爱心图片在 `img/`，可换成自己的图片。 |
| 字符雨里的心动 `love-matrix/` | 中心文字搜 `我永远为你着迷`；字符雨字符集与颜色搜 `fillText` / `fillStyle`。 |
| 星河告白 `love/` | 改 `love/script.js` 顶部 `DEFAULT_TEXTS`；也支持链接参数：`love/?to=小美&from=阿强&texts=新年快乐,2027,我喜欢你`；把任意 mp3 命名为 `bgm.mp3` 放进 `love/audio/` 会自动出现音乐开关。 |

## 开源致谢

详见 [THIRD_PARTY.md](./THIRD_PARTY.md)。除 `flight2027/`（CC BY-NC-SA 4.0，仅限个人非商业使用、须保留署名）外，其余均为 MIT / ISC 许可，可自由使用、修改与部署。

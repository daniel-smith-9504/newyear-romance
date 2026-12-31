# 跨年 · 浪漫 合集（Cloudflare Pages 静态站点）

一套纯静态、零构建的跨年主题网站合集：**时光隧道倒计时 / 全屏烟花 / 霓虹倒计时 / 3D 星河告白**，
由多个 MIT / ISC 开源项目改造整合而成，所有依赖（fireworks-js、canvas-confetti、three.js、字体）都已本地化，不依赖任何外部 CDN，直接丢到 Cloudflare Pages 就能用。

## 目录结构

```
.
├── index.html              # 合集首页（跨年倒计时 + 四个入口卡片）
├── tunnel/
│   └── index.html          # ① 时光隧道：3·2·1 倒计时 + 环形祝福语 + 祝福绽放（可「修改内容」）
├── fireworks/
│   └── index.html          # ② 烟花秀：fireworks-js 全屏烟花 + 点击彩带/文字祝福
├── neon-countdown/
│   ├── index.html          # ③ 霓虹倒计时：霓虹灯牌 + 跨年倒计时 + 烟花 + 音效开关
│   ├── style.css
│   ├── timer.js            #    倒计时逻辑（自动取下一个 1 月 1 日）
│   ├── fireworks.js        #    原项目烟花脚本
│   ├── audio/fireworks.mp3
│   └── fonts/vibur.woff2
├── love/
│   ├── index.html          # ④ 星河告白：Three.js 360° 环绕文字星空 + 爱心粒子 + 流星
│   ├── script.js
│   └── src/heart.png
├── vendor/
│   ├── fireworks.umd.js    # fireworks-js v2.10.8 (MIT)
│   ├── confetti.min.js     # canvas-confetti v1.9.4 (ISC)
│   └── three.min.js        # three.js r152 (MIT)
├── licenses/               # 各开源项目的许可证原文
├── THIRD_PARTY.md          # 开源致谢与改动说明
└── README.md
```

## 本地预览

```bash
# 在项目根目录执行
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```

> 也可以直接双击 `index.html` 预览；`love/` 页面用到了 WebGL 与本地资源，建议走 http 服务。

## 部署到 Cloudflare Pages

### 方式一：网页控制台上传（最简单，无需 Git）

1. 登录 <https://dash.cloudflare.com> → 左侧 **Workers & Pages** → **Create** → 选择 **Pages** → **Upload assets**（Direct Upload）。
2. 输入项目名（例如 `newyear-romance`）。
3. 把本文件夹整体拖进去（或先压缩成 zip 再上传）。**注意：上传的目录里必须直接有 `index.html`**，不要把外层文件夹多包一层。
4. 点击 **Deploy site**，几十秒后就会得到 `https://newyear-romance.pages.dev`。
5. 想用自己的域名：项目 → **Custom domains** → 添加域名并按提示加一条 CNAME 记录即可（Cloudflare 会自动签发 HTTPS）。

### 方式二：连接 Git 仓库（之后改代码自动重新部署）

1. 把本目录推送到 GitHub / GitLab 仓库。
2. Cloudflare 控制台 → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → 选择仓库。
3. 构建配置：
   - Framework preset：`None`
   - Build command：**留空**
   - Build output directory：`/`（或填 `.`）
4. **Save and Deploy**。之后每次 push，Cloudflare 会自动重新发布。

### 方式三：Wrangler 命令行

```bash
# 在项目根目录执行（首次会要求登录 / 创建 API Token）
npx wrangler pages deploy . --project-name=newyear-romance
```

部署成功后会输出形如 `https://<hash>.newyear-romance.pages.dev` 的访问地址。

## 自定义内容

| 页面 | 怎么改 |
| --- | --- |
| 时光隧道 `tunnel/` | 页面上点「**修改内容**」即可改：致谁、年份、主标题、祝福语、副标题（保存在浏览器 localStorage）；要改默认值，编辑 `tunnel/index.html` 里的 `DEFAULT_STATE`。 |
| 烟花秀 `fireworks/` | 改 `fireworks/index.html` 里的 `<h1>新年快乐</h1>`、副标题、彩带文字数组 `words`，烟花密度在 `new FW(...)` 的参数里（`particles` / `explosion` / `delay`）。 |
| 霓虹倒计时 `neon-countdown/` | 倒计时自动指向**下一个 1 月 1 日**，无需改日期；灯牌文字在 `index.html` 的 `#banner`；音量与音效文件在 `audio/fireworks.mp3`。 |
| 星河告白 `love/` | 改 `love/script.js` 顶部 `DEFAULT_TEXTS`（默认 `['新年快乐','2027','我喜欢你','❤']`）；也支持链接参数：`love/?to=小美&from=阿强&texts=新年快乐,2027,我喜欢你`。把任意 mp3 命名为 `bgm.mp3` 放进 `love/audio/` 会自动出现音乐开关。 |

## 开源致谢

详见 [THIRD_PARTY.md](./THIRD_PARTY.md)。全部为 MIT / ISC 许可，可自由使用、修改与部署。

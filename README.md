<div align="center">

# 📺 直播源订阅代理

### 基于 Cloudflare Workers 的 M3U 订阅服务

☁️ 免服务器 · ⚡ 全球加速 · 🆓 免费部署 · 🔄 自动更新

</div>

---

## ✨ 项目亮点

| | 特性 | 说明 |
|---|---|---|
| ☁️ | **零服务器成本** | 运行在 Cloudflare Workers 上，无需购买 VPS，免费额度足够个人使用 |
| ⚡ | **全球边缘加速** | 内容由 Cloudflare 边缘节点缓存，访问速度快、稳定性高 |
| 🔄 | **1 分钟缓存** | 兼顾实时性与性能，上游更新后最多 1 分钟即可生效 |
| 🧭 | **多路径订阅** | 电信、移动、全部，三个独立地址，按需选择 |
| 📖 | **内置使用说明书** | 访问根路径即可看到 emoji 风格的说明页，支持一键复制、深色模式、手机适配 |
| 🙈 | **隐藏上游地址** | 源地址不以明文出现在代码中，用户只能看到你自己的域名 |
| 🌐 | **跨域友好** | 已开启 CORS，网页端播放器也能直接使用 |
| 🪶 | **单文件部署** | 整个项目只有一个 `worker.js`，复制粘贴即可上线 |

---

## 🗺️ 路径一览

| 路径 | 说明 |
|---|---|
| `/` | 📖 使用说明书 |
| `/ct.m3u` | 📡 电信直播源 |
| `/cm.m3u` | 📱 移动直播源 |
| `/all.m3u` | 🌈 全部直播源 |

> 其他路径一律返回 `404 Not Found`。

---

## 🚀 部署方式

### 方式一：控制台粘贴部署（🌟 最简单，推荐新手）

1. 🔑 登录 [Cloudflare 控制台](https://dash.cloudflare.com/)
2. 📂 左侧菜单进入 **Workers & Pages** → 点击 **Create**（创建）
3. 🆕 选择 **Create Worker**，随意取个名字，点击 **Deploy**
4. ✏️ 部署完成后点击 **Edit code**（编辑代码）
5. 📋 删除默认代码，把本项目的 `worker.js` 全部内容粘贴进去
6. 💾 点击右上角 **Deploy**（部署）
7. 🎉 打开 `https://你的worker名.你的子域.workers.dev/` 即可看到说明书

---

### 方式二：Wrangler 命令行部署（💻 适合开发者）

**1️⃣ 安装环境**

```bash
npm install -g wrangler
wrangler login
```

**2️⃣ 创建项目目录并放入文件**

```
live-proxy-worker/
├── worker.js
└── wrangler.toml
```

**3️⃣ 编写 `wrangler.toml`**

```toml
name = "live-proxy"
main = "worker.js"
compatibility_date = "2024-01-01"
```

**4️⃣ 一键部署**

```bash
wrangler deploy
```

看到输出的 `https://live-proxy.xxx.workers.dev` 就说明成功啦 🎊

---

### 方式三：GitHub 自动部署（🤖 适合长期维护）

1. 📤 把 `worker.js` 和 `wrangler.toml` 推送到你的 GitHub 仓库
2. ☁️ Cloudflare 控制台 → **Workers & Pages** → **Create** → **Import a repository**
3. 🔗 授权并选择你的仓库
4. ✅ 之后每次 `git push`，Cloudflare 都会自动重新部署

---

## 🌍 绑定自定义域名（可选）

用自己的域名，链接更短更好记 ✨

1. 🌐 确保域名已托管在 Cloudflare
2. ⚙️ 进入你的 Worker → **Settings** → **Domains & Routes**
3. ➕ 点击 **Add** → **Custom Domain**
4. ⌨️ 输入如 `tv.example.com`，保存即可

绑定后订阅地址变为：

```
https://tv.example.com/ct.m3u
https://tv.example.com/cm.m3u
https://tv.example.com/all.m3u
```

---

## 📲 如何使用

1. 📋 打开 Worker 根路径，复制对应运营商的订阅地址
2. 📺 在播放器中添加 M3U 订阅
3. 🔄 刷新频道列表，开始观看

✅ 兼容：**TVBox、Kodi、VLC、PotPlayer、IINA** 等所有支持 M3U 的播放器。

---

## ⚙️ 自定义配置

打开 `worker.js`，可修改以下内容：

| 想改什么 | 怎么改 |
|---|---|
| ⏱️ 缓存时间 | 修改 `CACHE_TTL`，单位为秒（默认 `60`） |
| 🔗 上游地址 | 修改 `ROUTES_B64` 中对应路径的 Base64 字符串 |
| ➕ 新增路径 | 在 `ROUTES_B64` 里添加一项，如 `"/xx.m3u": "Base64地址"` |

🔧 **生成 Base64 地址：**

```bash
echo -n "https://example.com/list.m3u" | base64 -w0
```

---

## ❓ 常见问题

<details>
<summary>🤔 打开链接显示 Not Found？</summary>

检查路径是否拼写正确，只有 `/`、`/ct.m3u`、`/cm.m3u`、`/all.m3u` 可用。

</details>

<details>
<summary>🤔 修改了上游内容，为什么没有马上生效？</summary>

内容缓存 1 分钟，请稍等片刻后再刷新。

</details>

<details>
<summary>🤔 提示 502 Bad Gateway？</summary>

说明 Worker 访问上游失败，可能是上游地址失效或网络暂时异常，请检查上游链接是否能正常打开。

</details>

<details>
<summary>🤔 Base64 安全吗？</summary>

Base64 只是编码，不是加密，它的作用是避免上游地址在代码里明文显示。请不要把它当作真正的保密手段。另外，m3u 文件里的直播源地址，拿到订阅链接的人都能看到。

</details>

<details>
<summary>🤔 免费额度够用吗？</summary>

Cloudflare Workers 免费版每天有固定的请求次数额度，个人和小范围分享一般足够，具体额度请以 Cloudflare 官方说明为准。

</details>

---

## ⚠️ 免责声明

- 📚 本项目仅供个人学习与技术交流使用
- 🚫 请勿用于任何商业用途
- 📺 本项目仅做请求转发，不存储、不制作任何直播内容
- ⚖️ 使用者需自行遵守所在地区的法律法规

---

<div align="center">

### 💖 如果觉得有用，欢迎点个 ⭐ Star 支持一下

Made with ❤️ and ☁️ Cloudflare Workers

</div>

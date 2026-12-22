<div align="center">

<img src="doc/banner.svg" alt="IPTV-ISP" width="100%">

<br><br>

<a href="https://github.com/mrgaoshuiquan/IPTV-ISP/stargazers"><img src="https://img.shields.io/github/stars/mrgaoshuiquan/IPTV-ISP?style=for-the-badge&logo=github&color=ffcb47" alt="Stars"></a>
<a href="https://github.com/mrgaoshuiquan/IPTV-ISP/forks"><img src="https://img.shields.io/github/forks/mrgaoshuiquan/IPTV-ISP?style=for-the-badge&logo=github&color=8b5cf6" alt="Forks"></a>
<a href="https://github.com/mrgaoshuiquan/IPTV-ISP/commits/main"><img src="https://img.shields.io/github/last-commit/mrgaoshuiquan/IPTV-ISP?style=for-the-badge&color=22c55e" alt="Last commit"></a>
<img src="https://img.shields.io/badge/Cloudflare-Workers-f38020?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Workers">

<h3><a href="#zh">🇨🇳 简体中文</a> ｜ <a href="#en">🇬🇧 English</a></h3>

**⭐ 点个 Star 收藏，换电视、换盒子时不怕找不到**

</div>

---

<a id="zh"></a>

> [!IMPORTANT]
> ## 📶 按自己的运营商选取线路(选对秒加载)
> **📡 电信用户选电信　📱 移动用户选移动**，独立订阅地址，一眼就能选对。
>
> 🔁 遇到卡顿？同一频道常有多条播放源，在播放器里换一条即可。

## 🌟 六大亮点

<div align="center">

<table>
<tr>
<td width="33%" align="center" valign="top"><h3>🧭<br>运营商分线</h3><p>电信、移动、全部<br>各有独立订阅地址<br>可分别维护</p></td>
<td width="33%" align="center" valign="top"><h3>📖<br>自带说明书页面</h3><p>打开域名就是教程<br>发给爸妈朋友<br>不用再手把手教</p></td>
<td width="33%" align="center" valign="top"><h3>🪶<br>单文件部署</h3><p>只要一个 worker.js<br>复制、粘贴、上线<br>零服务器零数据库</p></td>
</tr>
<tr>
<td width="33%" align="center" valign="top"><h3>🔁<br>一频道多线路</h3><p>270+ 频道<br>500+ 条播放源<br>一条不通换一条</p></td>
<td width="33%" align="center" valign="top"><h3>🔀<br>网页部署</h3><p>Cloudflare 网页上<br>点几下完成<br>不用敲命令</p></td>
<td width="33%" align="center" valign="top"><h3>🏷️<br>订阅地址不变</h3><p>上游换了改配置<br>家里的电视<br>不用重新输网址</p></td>
</tr>
</table>

</div>

## ⚡ 直接使用（推荐）

不用注册、不用部署，复制地址粘贴到播放器即可。

📡 **🔵 电信专线(电信不卡)**

```text
https://iptv.gaoops.top/dianxin/live.m3u
```

📱 **📶 移动专线(移动不卡)**

```text
https://iptv.gaoops.top/yidong/live.m3u
```

🌈 **全部（不确定运营商就用它）**

```text
https://iptv.gaoops.top/live.m3u
```

支持 M3U 的播放器均可使用：**FongMi TV · TVTVBox · 影视仓 · Kodi · VLC · PotPlayer · IINA**

## 👀 效果预览


| 📡 频道列表 | 🎬 播放效果 |
|:-:|:-:|
| <img src="doc/channels.png" alt="频道列表" width="420"> | <img src="doc/playing.png" alt="播放效果" width="420"> |

</div>

## 🆚 和直接用一个 m3u 链接有什么不同？

| 场景 | 😐 只给一个 m3u | 😎 IPTV-ISP |
|---|---|---|
| 家人问怎么用 | 截图、打字、远程指导 | 发一个网址，页面自己会教 |
| 上游地址换了 | 每台设备重新输入 | 改一处配置，订阅地址不变 |
| 电信 / 移动 | 混在一个链接里 | 各走各的入口 |
| 想自己掌控 | 依赖别人的链接 | 部署在自己账号下 |

## 📺 频道一览

<sub>按 2026-12-22 的电信主列表统计，频道会随列表更新变化。</sub>

| 分类 | 频道数 | 内容 |
|---|:-:|---|
| 📺 央视 | 28 | CCTV 系列 |
| 📡 卫视 | 33 | 各省级卫视 |
| 🏘️ 地方台 | 140+ | 25 个省市区：浙江 29、江苏 17、四川 15、广东 11、河南 9 …… |
| 🌏 更多 | 60+ | 国际、港澳台、体育、音乐、少儿动画等 |

✅ 按 emoji 分组　✅ 带台标地址　✅ 内置 EPG 节目单地址

## 🚀 不想用别人的？自己部署一个

| 方式 | 适合 | 订阅列表来源 |
|---|---|---|
| 🐳 **Docker Compose（推荐）** | NAS、服务器、常开的电脑 | 容器自动抓取、测速、生成 |
| 📦 Docker | 同上，只想用一条命令 | 同上 |
| ☁️ Cloudflare Worker | 没有设备，也不想敲命令 | 网页上点鼠标,不用敲命令，不用硬件设备 |

> [!NOTE]
> Docker 版生成的是自己的列表，不提供上面的电信 / 移动分线地址。镜像支持 amd64、arm64、arm/v7。

### 🐳 方式一：Docker Compose（推荐）

1. 新建一个文件夹，在里面创建 `docker-compose.yml`：

```yaml
services:
  gaoops-iptv:
    image: ghcr.io/mrgaoshuiquan/gaoops-iptv:latest
    container_name: gaoops-iptv
    restart: unless-stopped
    ports:
      - "8082:8080"   # 左边的端口可改，右边 8080 不要改
    volumes:
      - ./output:/iptv-api/output   # 保存生成结果
    environment:
      PUBLIC_URL: "http://192.168.1.10:8082"   # 改成你设备的 IP，端口与上面一致
```

2. 在该文件夹里启动：

```bash
docker compose up -d
```

3. 首次启动需要等列表生成完成（可用 `docker compose logs -f` 查看进度），然后在播放器里添加：

```text
http://192.168.1.10:8082/ipv4/m3u
```

更新到最新镜像：

```bash
docker compose pull && docker compose up -d
```

### 📦 方式二：Docker

```bash
docker run -d --name gaoops-iptv --restart unless-stopped \
  -p 8082:8080 \
  -v "$(pwd)/output:/iptv-api/output" \
  -e PUBLIC_URL="http://192.168.1.10:8082" \
  ghcr.io/mrgaoshuiquan/gaoops-iptv:latest
```

订阅地址同样是 `http://你的设备IP:8082/ipv4/m3u`。

### ☁️ 方式三：Cloudflare Worker

全程在网页上点鼠标，**不用敲任何命令**，也不用买服务器。

#### 第 1 步：注册 Cloudflare

打开 [Cloudflare 控制台](https://dash.cloudflare.com/)，用邮箱注册并完成邮箱验证。免费套餐即可。

#### 第 2 步：创建 Worker

1. 左侧菜单找到 **Workers & Pages**（有时归在 **Compute** 分组下）
2. 点击 **Create** / **Create application**
3. 选择 **Start with Hello World** 或 **Create Worker**
4. 给它起个名字，例如 `my-tv`（会出现在网址里）
5. 点击 **Deploy**

> 首次使用时，可能会让你先设置一个 `workers.dev` 子域名，按提示填写即可。

#### 第 3 步：粘贴代码

1. 打开本仓库的 [`worker.js`](worker.js)，点右上角的 **复制** 图标（Copy raw file）
2. 回到 Cloudflare，点击 **Edit code**
3. 在左侧代码框里全选（`Ctrl + A` / `⌘ + A`），删除
4. 粘贴刚才复制的代码

#### 第 4 步：换成你自己的列表

在代码里搜索 `ROUTES_B64`，把引号里的内容换成你的 m3u 网址，**直接填网址就行**：

> 只想搭一个自己的入口、继续用本项目列表的话，这一步可以跳过。

#### 第 5 步：发布

点击右上角 **Deploy**，等几秒钟。

#### 第 6 步：打开你的页面

访问 `https://my-tv.你的子域.workers.dev/`，看到说明书页面就成功了 🎉 在页面上点 **复制**，粘贴到播放器。

#### 第 7 步：绑定自己的域名（建议）

`workers.dev` 在中国大陆经常打不开，有自己的域名建议绑定：

1. 先把域名添加到 Cloudflare 账号，并按提示修改域名服务器（NS）
2. 进入你的 Worker → **Settings** → **Domains & Routes**
3. 点击 **Add** → **Custom Domain**
4. 填入 `tv.你的域名.com` → 确认
5. 等证书生效后访问 `https://tv.你的域名.com/`

<sub>Cloudflare 的菜单文字可能随版本调整，找意思相近的按钮即可。</sub>

## ❓ 常见问题

<details><summary>🤔 有些频道打不开？</summary><br>直播源可能暂时失效或与你的网络不兼容，换同名的另一条线路试试。</details>

<details><summary>🤔 改了代码没生效？</summary><br>确认点过右上角 Deploy。列表内容另有几分钟缓存。</details>

<details><summary>🤔 打开是 Not Found 或 502？</summary><br>Not Found：检查路径拼写。502：填写的列表网址打不开。</details>

---

<a id="en"></a>

# 🇬🇧 English

> [!IMPORTANT]
> ## 📶 Pick the line for your ISP
> **Separate subscription URLs for China Telecom and China Mobile.**
>
> 🔁 Buffering? Many channels have more than one source, so switch in your player.

## 🌟 Highlights

<div align="center">

<table>
<tr>
<td width="33%" align="center" valign="top"><h3>🧭<br>Per-ISP routes</h3><p>Separate URLs for<br>Telecom, Mobile and All</p></td>
<td width="33%" align="center" valign="top"><h3>📖<br>Built-in guide page</h3><p>Your domain explains itself<br>with one-click copy<br>(Chinese UI)</p></td>
<td width="33%" align="center" valign="top"><h3>🪶<br>Single file</h3><p>One worker.js<br>No server, no database</p></td>
</tr>
<tr>
<td width="33%" align="center" valign="top"><h3>🔁<br>Multiple sources</h3><p>270+ channels<br>500+ stream sources</p></td>
<td width="33%" align="center" valign="top"><h3>🔀<br>Browser-only setup</h3><p>Deploy from the<br>Cloudflare dashboard</p></td>
<td width="33%" align="center" valign="top"><h3>🏷️<br>Stable URLs</h3><p>Change the upstream,<br>keep the same link</p></td>
</tr>
</table>

</div>

## 📺 What's inside

| Category | Channels |
|---|:-:|
| 📺 CCTV | 28 |
| 📡 Satellite TV | 33 |
| 🏘️ Local (25 regions) | 140+ |
| 🌏 International, HK/Macau/Taiwan, sports, music, kids and more | 60+ |

<sub>Counted from the Telecom list on 2026-12-22. Includes logo URLs and an EPG address.</sub>

## ⚡ Just use it

| ISP | Subscription URL |
|---|---|
| 📡 China Telecom | `https://iptv.gaoops.top/dianxin/live.m3u` |
| 📱 China Mobile | `https://iptv.gaoops.top/yidong/live.m3u` |
| 🌈 All | `https://iptv.gaoops.top/live.m3u` |

## 🚀 Or deploy your own

The Docker image builds its own playlist (fetch, speed-test, generate). It does not serve the per-ISP URLs above. Platforms: amd64, arm64, arm/v7.

### 🐳 Option 1: Docker Compose (recommended)

Save as `docker-compose.yml`:

```yaml
services:
  gaoops-iptv:
    image: ghcr.io/mrgaoshuiquan/gaoops-iptv:latest
    container_name: gaoops-iptv
    restart: unless-stopped
    ports:
      - "8082:8080"   # change the left port only
    volumes:
      - ./output:/iptv-api/output   # generated results
    environment:
      PUBLIC_URL: "http://192.168.1.10:8082"   # your device IP and the same port
```

```bash
docker compose up -d
```

Wait for the first update to finish (`docker compose logs -f`), then add `http://192.168.1.10:8082/m3u` to your player.

To upgrade: `docker compose pull && docker compose up -d`

### 📦 Option 2: Docker

```bash
docker run -d --name gaoops-iptv --restart unless-stopped \
  -p 8082:8080 \
  -v "$(pwd)/output:/iptv-api/output" \
  -e PUBLIC_URL="http://192.168.1.10:8082" \
  ghcr.io/mrgaoshuiquan/gaoops-iptv:latest
```

Subscription URL: `http://<device-ip>:8082/m3u`

### ☁️ Option 3: Cloudflare Worker (browser only)

1. Sign up at [Cloudflare](https://dash.cloudflare.com/)
2. **Workers & Pages** → **Create** → Hello World / Create Worker → name it → **Deploy**
3. **Edit code** → delete everything → paste [`worker.js`](worker.js)
4. Replace the values in `ROUTES_B64` with your own m3u URLs (plain URLs work)
5. **Deploy**, then open `https://<name>.<subdomain>.workers.dev/`
6. Optional: **Settings** → **Domains & Routes** → **Add** → **Custom Domain**

---

## 🙏 致谢 Credits

[Guovin/iptv-api](https://github.com/Guovin/iptv-api)

## ⚠️ 免责声明 Disclaimer

- 📚 本项目仅供个人学习与技术交流使用 / For personal learning and technical exchange only
- 🚫 请勿用于任何商业用途 / No commercial use
- 📺 本项目仅做请求转发，不存储、不制作任何直播内容 / Forwards requests only; stores and produces no live content
- ⚖️ 使用者需自行遵守所在地区的法律法规 / Users must comply with local laws

---

<div align="center">

## ⭐ Star History

[![Star History Chart](https://api.star-history.com/svg?repos=mrgaoshuiquan/IPTV-ISP&type=Date)](https://star-history.com/#mrgaoshuiquan/IPTV-ISP&Date)

**如果帮到了你，请点一个 ⭐ · If it helps, please leave a ⭐**

</div>

// Cloudflare Worker: M3U 播放列表代理，缓存 60 秒
//
//   /         📖 使用说明书
//   /ct.m3u   📡 电信直播源
//   /cm.m3u   📱 移动直播源
//   /all.m3u  🌈 全部直播源

const CACHE_TTL = 60; // 秒

// ───────────────────────── 使用说明书页面 ─────────────────────────
function manualPage(origin) {
  const items = [
    { icon: "📡", name: "电信", desc: "中国电信宽带用户首选", path: "/ct.m3u" },
    { icon: "📱", name: "移动", desc: "中国移动宽带用户首选", path: "/cm.m3u" },
    { icon: "🌈", name: "全部", desc: "不确定运营商？用这个", path: "/all.m3u" },
  ];

  const cards = items
    .map(
      (i) => `
    <div class="card">
      <div class="card-head">
        <span class="icon">${i.icon}</span>
        <div>
          <div class="name">${i.name}源</div>
          <div class="desc">${i.desc}</div>
        </div>
      </div>
      <div class="url-row">
        <code>${origin}${i.path}</code>
        <button onclick="copyUrl(this, '${origin}${i.path}')">📋 复制</button>
      </div>
    </div>`
    )
    .join("");

  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>📺 直播源订阅 · 使用说明书</title>
<style>
  :root {
    --bg: #f5f7fb; --card: #ffffff; --text: #1f2430; --sub: #6b7280;
    --line: #e6e9f0; --code: #f1f4fa; --accent: #6366f1;
  }
  @media (prefers-color-scheme: dark) {
    :root {
      --bg: #12141a; --card: #1b1e27; --text: #e8eaf0; --sub: #9aa1b2;
      --line: #2a2e3a; --code: #242836; --accent: #8b8ff5;
    }
  }
  * { box-sizing: border-box; }
  body {
    margin: 0; background: var(--bg); color: var(--text);
    font-family: -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
    line-height: 1.7;
  }
  .hero {
    background: linear-gradient(135deg, #6366f1, #8b5cf6 50%, #ec4899);
    color: #fff; text-align: center; padding: 48px 20px 56px;
  }
  .hero .big { font-size: 56px; margin-bottom: 8px; }
  .hero h1 { margin: 0; font-size: 1.8rem; letter-spacing: 1px; }
  .hero p { margin: 10px 0 0; opacity: .92; }
  .wrap { max-width: 760px; margin: -28px auto 40px; padding: 0 16px; }
  .section {
    background: var(--card); border: 1px solid var(--line);
    border-radius: 16px; padding: 20px 22px; margin-bottom: 18px;
    box-shadow: 0 4px 18px rgba(0,0,0,.04);
  }
  .section h2 { margin: 0 0 14px; font-size: 1.2rem; }
  .card { border: 1px solid var(--line); border-radius: 12px; padding: 14px; margin-bottom: 12px; }
  .card:last-child { margin-bottom: 0; }
  .card-head { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; }
  .icon { font-size: 30px; }
  .name { font-weight: 700; }
  .desc { color: var(--sub); font-size: .88rem; }
  .url-row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
  code {
    flex: 1; min-width: 0; background: var(--code); padding: 8px 10px;
    border-radius: 8px; font-size: .85rem; word-break: break-all;
  }
  button {
    border: 0; background: var(--accent); color: #fff; padding: 8px 14px;
    border-radius: 8px; cursor: pointer; font-size: .85rem; white-space: nowrap;
  }
  button:active { transform: scale(.96); }
  ol, ul { margin: 0; padding-left: 1.3em; }
  li { margin: 6px 0; }
  .tag {
    display: inline-block; background: var(--code); border-radius: 6px;
    padding: 0 8px; font-size: .85rem;
  }
  footer { text-align: center; color: var(--sub); font-size: .85rem; padding-bottom: 30px; }
</style>
</head>
<body>
  <div class="hero">
    <div class="big">📺</div>
    <h1>直播源订阅 · 使用说明书</h1>
    <p>✨ 一个链接，轻松订阅 · 自动更新 · 开箱即用 ✨</p>
  </div>

  <div class="wrap">
    <div class="section">
      <h2>🔗 订阅地址</h2>
      ${cards}
    </div>

    <div class="section">
      <h2>🚀 使用方法</h2>
      <ol>
        <li>👆 根据你的宽带运营商，选择上面对应的订阅地址。</li>
        <li>📋 点击「复制」按钮，复制链接。</li>
        <li>📥 打开播放器，找到 <span class="tag">直播源 / 订阅 / 添加 M3U</span>，粘贴保存。</li>
        <li>🔄 刷新频道列表，开始观看 🎉</li>
      </ol>
    </div>

    <div class="section">
      <h2>💡 小贴士</h2>
      <ul>
        <li>⏱️ 内容缓存 <b>1 分钟</b>，之后自动获取最新列表。</li>
        <li>🔧 个别频道打不开？可能源暂时失效，稍后再试或换一个地址。</li>
        <li>🌐 支持 TVBox、Kodi、VLC、PotPlayer 等所有支持 M3U 的播放器。</li>
        <li>❓ 提示 Not Found？请检查地址是否完整，只有上面 3 个路径可用。</li>
      </ul>
    </div>

    <footer>🙏 仅供个人学习交流使用，请勿用于商业用途</footer>
  </div>

<script>
  function copyUrl(btn, text) {
    const done = () => {
      const old = btn.textContent;
      btn.textContent = "✅ 已复制";
      setTimeout(() => (btn.textContent = old), 1500);
    };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else {
      fallback();
    }
    function fallback() {
      const t = document.createElement("textarea");
      t.value = text;
      document.body.appendChild(t);
      t.select();
      try { document.execCommand("copy"); done(); } catch (e) {}
      document.body.removeChild(t);
    }
  }
</script>
</body>
</html>`;
}

const ROUTES_B64 = {
  "/ct.m3u":
    "aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL21yZ2Fvc2h1aXF1YW4vbGl2ZS1wcm94eS9tYWluL2FwaS9UZWxlY29tLm0zdQ==",
  "/cm.m3u":
    "aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL21yZ2Fvc2h1aXF1YW4vbGl2ZS1wcm94eS9tYWluL2FwaS9DTUNDLm0zdQ==",
  "/all.m3u":
    "aHR0cHM6Ly9tcmdhb3NodWlxdWFuLmdpdGh1Yi5pby9pcHR2LWFwaS9yZXN1bHQubTN1",
};

// ───────────────────────── 入口 ─────────────────────────
export default {
  async fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", { status: 405 });
    }

    const url = new URL(request.url);

    // 根路径：使用说明书
    if (url.pathname === "/") {
      return new Response(manualPage(url.origin), {
        status: 200,
        headers: { "Content-Type": "text/html; charset=utf-8" },
      });
    }

    const encoded = ROUTES_B64[url.pathname];
    if (!encoded) {
      return new Response(
        "Not Found\n可用路径: /ct.m3u  /cm.m3u  /all.m3u\n使用说明请访问 /\n",
        { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } }
      );
    }
    const target = atob(encoded);

    let upstream;
    try {
      upstream = await fetch(target, {
        cf: { cacheEverything: true, cacheTtl: CACHE_TTL },
      });
    } catch (e) {
      return new Response("Bad Gateway", { status: 502 });
    }

    if (!upstream.ok) {
      return new Response("Bad Gateway", { status: 502 });
    }

    return new Response(upstream.body, {
      status: 200,
      headers: {
        "Content-Type": "audio/x-mpegurl; charset=utf-8",
        "Cache-Control": `public, max-age=${CACHE_TTL}`,
        "Access-Control-Allow-Origin": "*",
      },
    });
  },
};

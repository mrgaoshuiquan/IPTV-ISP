import { gunzipSync, gzipSync } from "node:zlib";

// EPG 转换：上游节目单 → 与播放列表一致的台名（CCTV-1）
// 换上游：改这一行，或在 Vercel 环境变量里设置 EPG_URL
const DEFAULT_EPG_URL = "https://raw.githubusercontent.com/kuke31/xmlgz/main/e.xml.gz";
// 修改上游EPG地址修改上面的地址
// CCTV1、CCTV 1、CCTV--01、cctv_5+ 都识别；CCTV4K、CCTV8K 不处理
const CCTV = /^\s*(CCTV|CETV)[-_\s]*0?(\d{1,2})(?![\dKk])(.*)$/i;

// 有些节目单写成“CCTV1综合”“CCTV-5体育 高清”，去掉这些后缀
const SUFFIX = /(\s*(综合|财经|综艺|中文国际|体育赛事|体育|电影|国防军事|电视剧|纪录|科教|戏曲|社会与法|新闻|少儿|音乐|奥林匹克|农业农村|高清|HD|频道))+\s*$/i;

function transform(xml) {
  const ids = new Map(); // 上游频道 id → 新 id
  xml = xml.replace(/<channel\s[^>]*?id="([^"]*)"[^>]*>[\s\S]*?<\/channel>/g, (block, id) => {
    const name = block.match(/<display-name[^>]*>([^<]*)<\/display-name>/)?.[1];
    const m = name?.match(CCTV);
    if (!m) return block;
    const [, prefix, num, tail] = m;
    const rest = tail.replace(SUFFIX, "");
    const main = `${prefix.toUpperCase()}-${num}${rest.trim()}`;
    const names = new Set([main, main.replace("-", ""), name]);
    ids.set(id, main);
    const tags = [...names].map((n) => `<display-name lang="zh">${n}</display-name>`).join("");
    return `<channel id="${main}">${tags}</channel>`;
  });
  return xml.replace(/(<programme\s[^>]*?channel=")([^"]*)(")/g,
    (all, a, id, b) => (ids.has(id) ? a + ids.get(id) + b : all));
}

export default async function handler(req, res) {
  try {
    const upstream = await fetch(process.env.EPG_URL || DEFAULT_EPG_URL);
    if (!upstream.ok) throw new Error("HTTP " + upstream.status);

    const buf = Buffer.from(await upstream.arrayBuffer());
    const isGzip = buf[0] === 0x1f && buf[1] === 0x8b;
    const xml = transform((isGzip ? gunzipSync(buf) : buf).toString("utf8"));
    // 错误页面或空文件不能进缓存
    if (!xml.includes("<programme")) throw new Error("上游内容里没有节目数据");

    res.setHeader("Content-Type", "application/gzip");
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400");
    res.status(200).send(gzipSync(xml));
  } catch (e) {
    res.setHeader("Cache-Control", "no-store");
    res.status(502).send("EPG 获取失败: " + e.message);
  }
}

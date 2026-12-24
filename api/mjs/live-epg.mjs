// 转发 GitHub Actions 生成的播放列表，只把节目单地址换成自己的反代
const M3U_URL = "https://mrgaoshuiquan.github.io/iptv-api/result.m3u";
const EPG_URL = "https://iptv.gaoops.top/epg/epg.gz";

export default async function handler(req, res) {
  try {
    const upstream = await fetch(M3U_URL);
    if (!upstream.ok) throw new Error("HTTP " + upstream.status);
    const m3u = (await upstream.text()).replace(/x-tvg-url="[^"]*"/, `x-tvg-url="${EPG_URL}"`);

    res.setHeader("Content-Type", "audio/x-mpegurl; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=600");
    res.status(200).send(m3u);
  } catch (e) {
    res.setHeader("Cache-Control", "no-store");
    res.status(502).send("播放列表获取失败: " + e.message);
  }
}

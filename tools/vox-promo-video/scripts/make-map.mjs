// 下載 world-atlas 陸地資料（與 exchange-globe 相同來源），投影成太平洋置中的 SVG 路徑
// 輸出 src/map.json：{ d: 陸地路徑, w, h, view: 經緯度範圍 }；用法：npm run map
import { writeFileSync } from "node:fs";

const URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/land-110m.json";
export const VIEW = { lon0: 95, lon1: 285, lat0: -48, lat1: 58 }; // 經度 95°E → 75°W（跨換日線）
const W = 1920, H = Math.round((W * (VIEW.lat1 - VIEW.lat0)) / (VIEW.lon1 - VIEW.lon0) / Math.cos((15 * Math.PI) / 180) * 1);

const topo = await (await fetch(URL)).json();
const { scale, translate } = topo.transform;
// 解碼 arcs（delta 編碼）
const arcs = topo.arcs.map((arc) => {
  let x = 0, y = 0;
  return arc.map(([dx, dy]) => { x += dx; y += dy; return [x * scale[0] + translate[0], y * scale[1] + translate[1]]; });
});
const ring = (idx) => {
  const out = [];
  for (const i of idx) {
    const a = i >= 0 ? arcs[i] : arcs[~i].slice().reverse();
    out.push(...(out.length ? a.slice(1) : a));
  }
  return out;
};
const px = ([L, lat]) => [((L - VIEW.lon0) / (VIEW.lon1 - VIEW.lon0)) * W, ((VIEW.lat1 - lat) / (VIEW.lat1 - VIEW.lat0)) * H];
// 經度連續展開（跨換日線時 ±360），避免多邊形被拉成橫跨畫面的大三角形
const unwrap = (pts) => {
  let prev = null;
  return pts.map(([lon, lat]) => {
    let L = prev === null ? (lon < 0 ? lon + 360 : lon) : lon;
    if (prev !== null) while (L - prev > 180) L -= 360;
    if (prev !== null) while (prev - L > 180) L += 360;
    prev = L;
    return [L, lat];
  });
};
let d = "";
const geoms = topo.objects.land.geometries;
for (const g of geoms) {
  const polys = g.type === "Polygon" ? [g.arcs] : g.arcs;
  for (const poly of polys)
    for (const r of poly) {
      const pts = unwrap(ring(r));
      // 跳過完全在畫面外的多邊形
      const P = pts.map(px);
      if (P.every(([x, y]) => x < -50 || x > W + 50 || y < -50 || y > H + 50)) continue;
      d += P.map(([x, y], k) => (k ? "L" : "M") + x.toFixed(1) + "," + y.toFixed(1)).join("") + "Z";
    }
}
writeFileSync("src/map.json", JSON.stringify({ d, w: W, h: H, view: VIEW }) + "\n");
console.log(`map ${W}×${H}, path ${(d.length / 1024).toFixed(0)} KB`);

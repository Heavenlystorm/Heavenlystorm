import { day, esc, fmt, fontFaces, measure, MONO, r1, SANS } from "./lib.mjs";

// A small paper relief. The front of each fin carries the measurement, starting
// at the same baseline. The cut edges sit behind it and add no data height.
export function printActivity(days) {
  const count = days.reduce((sum, d) => sum + d.count, 0);
  const max = Math.max(1, ...days.map(d => d.count));
  const start = days[0]?.date;
  const end = days.at(-1)?.date;
  const range = start ? `${day(start, false)} – ${day(end, false)}` : "No data";
  const label = count === 1 ? "contribution" : "contributions";
  const title = `${fmt(count)} ${label}, ${range}`;
  const size = Math.min(93, Math.floor(222 / measure(fmt(count), "semibold", 1)));
  const x = 299;
  const pitch = 20;
  const bottom = 181;
  const chart = days.map((d, i) => {
    const pos = x + (31 - days.length + i) * pitch;
    const h = r1(d.count * 144 / max);
    const hot = d.count === max;
    const face = hot ? "#e0391b" : "#1d4bb6";
    const side = hot ? "#8f250e" : "#0a235b";
    const top = hot ? "#ff8660" : "#739beb";
    return `<g transform="translate(${pos},${bottom})">
      <title>${esc(day(d.date))}, ${fmt(d.count)}</title>
      <circle cx="6" cy="16" r="3.1" fill="#806842"/>${h > 0 ? `
      <path fill="#604226" opacity=".22" d="M0 0l11 6h12l-11-6Z"/>
      <path fill="${side}" d="M12 0l4-4v-${h}l-4 4Z"/>
      <path fill="${top}" d="M0 -${h}l4-4h12l-4 4Z"/>
      <rect y="-${h}" width="12" height="${h}" fill="${face}"/>` : ""}
    </g>`;
  }).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="228" viewBox="0 0 960 228" role="img" aria-label="${esc(title)}">
  <title>${esc(title)}</title>
  <desc>One column per day, oldest on the left. The tallest column marks the busiest day. ${days.map(d => day(d.date, false) + " " + d.count).join(", ")}.</desc>
  <style>${fontFaces({regular:false})}</style>
  <defs>
    <pattern id="grid" x="305" y="37" width="20" height="18" patternUnits="userSpaceOnUse"><path d="M0 0H20M0 0V18" stroke="#173572" stroke-opacity=".22" fill="none"/></pattern>
    <linearGradient id="stock" x2="0.9" y2="1"><stop stop-color="#fff5da"/><stop offset="1" stop-color="#f0e2be"/></linearGradient>
  </defs>
  <rect width="960" height="228" fill="url(#stock)"/>
  <rect x="295" y="25" width="626" height="156" fill="url(#grid)"/>
  <path d="M295 181H921" stroke="#0c266d" stroke-width="2"/>
  <g fill="#102968" font-family="${SANS}" font-weight="600">
    <text x="31" y="100" font-size="${size}" letter-spacing="-0.04em">${fmt(count)}</text>
    <text x="35" y="139" font-size="34" letter-spacing="-0.03em">${label}</text>
  </g>
  <text x="36" y="191" font-family="${MONO}" fill="#712410" font-size="28">${esc(range)}</text>
  ${chart}
</svg>\n`;
}

export function printContributions(groups, login) {
  if (!groups.length) return "";
  const lines = groups.map(({repo, merged, open}) => {
    const name = repo.nameWithOwner.split("/").pop();
    const links = [];
    for (const [status, prs] of [["merged", merged], ["open", open]]) {
      if (!prs.length) continue;
      const q = encodeURIComponent(`is:pr author:${login} is:${status}`);
      links.push(`[${fmt(prs.length)} ${status}](${repo.url}/pulls?q=${q})`);
    }
    return `- **[${name}](${repo.url})** · ${links.join(" · ")}`;
  });
  return lines.join("\n");
}

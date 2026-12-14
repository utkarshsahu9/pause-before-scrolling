// Builds watchlist.json from the YouTube playlists in watchlist.config.json.
// Uses each playlist's public feed (no API key). A feed lists the playlist's first 15 videos.
import { readFile, writeFile } from 'node:fs/promises';

const cfg = JSON.parse(await readFile('watchlist.config.json', 'utf8'));
const dec = s => s.replace(/&(amp|lt|gt|quot|apos|#39|#(\d+)|#x([0-9a-f]+));/gi, (m, n, d, h) =>
  d ? String.fromCodePoint(+d) : h ? String.fromCodePoint(parseInt(h, 16)) :
  ({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", '#39': "'" })[n.toLowerCase()]);
const tag = (x, t) => (x.match(new RegExp(`<${t}>([\\s\\S]*?)</${t}>`)) || [])[1] || '';

const items = [], seen = new Set();
let failed = 0;
for (const p of cfg.playlists || []) {
  if (!/^[\w-]{10,64}$/.test(p.id || '')) { console.log('Skipping bad playlist id:', p.id); continue; }
  try {
    const r = await fetch(`https://www.youtube.com/feeds/videos.xml?playlist_id=${p.id}`,
      { headers: { 'user-agent': 'Mozilla/5.0' } });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const entries = (await r.text()).split('<entry>').slice(1);
    for (const e of entries) {
      const id = tag(e, 'yt:videoId');
      if (!/^[\w-]{11}$/.test(id) || seen.has(id)) continue;
      seen.add(id);
      items.push({ id, title: dec(tag(e, 'title')), channel: dec(tag(e, 'name')), list: p.label || '' });
    }
    console.log(`${p.label || p.id}: ${entries.length} videos`);
  } catch (err) { failed++; console.log(`Could not read ${p.id}: ${err.message}`); }
}
// If every playlist failed, stop so the last good deployment stays live.
if (failed && failed === (cfg.playlists || []).length) process.exit(1);
await writeFile('watchlist.json', JSON.stringify({ updated: new Date().toISOString(), items }, null, 1));
console.log(`watchlist.json: ${items.length} videos`);

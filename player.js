/* Plays songs with a plain <audio> element, from Apple's official 30-second previews. They stream straight from Apple; nothing is copied or stored.
   It answers to the few YouTube player calls the game uses, so index.html treats both players the same. config.js picks which one runs. */
(() => {
if (window.CONFIG?.player === 'youtube') return;
const ALT = { puttjamtelao: 'puttjamtelau', louisv: 'louiev' };  // spelled differently on Apple Music
const name = s => s.toLowerCase().replace(/\(.*?\)|\[.*?\]|feat\..*$/g, '').normalize('NFKD').replace(/[^a-z0-9]/g, '');
const all = ALBUMS.a.concat(ALBUMS.e), url = {}, wait = {};
for (const i of all) if (i.am) i.y = (i.y || []).map(e => [i.id + '/' + name(e[2]), 0, e[2]]);

/* Ask Apple where the previews are: eight albums per request, and an album that failed is asked for again when it's next needed */
const ask = async L => {
  const q = 'https://itunes.apple.com/lookup?country=ca&entity=song&limit=200&id=' + L.map(i => i.am).join();
  let R;
  for (let n = 0; n < 3 && !R; n++) try { R = (await (await fetch(q)).json()).results } catch (e) { await new Promise(r => setTimeout(r, 700 * (n + 1))) }
  for (const t of R || []) {
    const i = t.wrapperType === 'track' && t.previewUrl && L.find(i => i.am === t.collectionId);
    if (i) url[i.id + '/' + name(t.trackName)] = t.previewUrl;
  }
  for (const i of L) for (const e of i.y) { const [a, b] = e[0].split('/'); if (!url[e[0]] && ALT[b]) url[e[0]] = url[a + '/' + ALT[b]] }
  if (!R) for (const i of L) delete wait[i.id];
};
const list = all.filter(i => i.am);
for (let k = 0; k < list.length; k += 8) { const L = list.slice(k, k + 8), p = ask(L); for (const i of L) wait[i.id] = p }
const find = async k => { if (url[k]) return url[k]; const id = k.split('/')[0]; await (wait[id] ??= ask([all.find(i => i.id === id)])); return url[k] };

/* A moment of silence, played inside the first tap, is what lets Safari start every later song by itself */
const HUSH = 'data:audio/wav;base64,UklGRrQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YZABAACA' + 'gICA'.repeat(133);
const els = [], make = () => { const a = document.createElement('audio'); a.preload = 'auto'; els.push(a); return a }, pool = [make(), make()];
let tapped = false;
for (const t of ['touchend', 'click', 'keydown']) document.addEventListener(t, () => {
  if (tapped) return; tapped = true;
  for (const a of els) if (!a.dataset.k) { a.src = HUSH; a.play().catch(() => { tapped = false }) }
}, true);

window.Preview = class {
  constructor(el, o) {
    const a = this.a = pool.shift() || make(); this.ev = o.events; this.st = -1; this.n = 0; el.remove();
    const mine = () => this.k && a.dataset.k === this.k;
    a.addEventListener('playing', () => mine() && this.say(1));
    a.addEventListener('pause', () => mine() && !a.ended && this.st === 1 && this.say(2));
    a.addEventListener('ended', () => mine() && this.say(0));
    a.addEventListener('error', () => mine() && this.ev.onError({ data: 5 }));
    /* the thin line under the song's name */
    setInterval(() => this.side()?.style.setProperty('--pr', a.duration ? a.currentTime / a.duration : 0), 100);
    setTimeout(() => this.ev.onReady(), 0);
  }
  side() { const id = this.k?.split('/')[0]; return id && document.querySelector(`[data-id="${id}"].live`) }
  say(d) { this.st = d; this.side()?.classList.toggle('held', d === 2); this.ev.onStateChange({ data: d }) }
  async go(k, play) {
    const n = ++this.n, a = this.a; this.k = k; this.st = -1; if (!a.paused) a.pause();
    const u = url[k] || await find(k); if (n !== this.n) return;
    if (!u) { this.ev.onError({ data: 100 }); return }
    if (a.dataset.k !== k || a.error) { a.dataset.k = k; a.src = u } else a.currentTime = 0;
    if (play) this.run();
  }
  run() {
    const n = this.n;
    this.a.play().catch(e => { if (n === this.n && e.name === 'NotAllowedError') { tapped = false; this.ev.onBlocked?.() } });
  }
  loadVideoById(q) { this.go(q.videoId, true) }
  cueVideoById(q) { this.go(q.videoId, false) }
  playVideo() { this.run() }
  pauseVideo() { this.a.pause() }
  getCurrentTime() { return this.a.currentTime }
  getPlayerState() { return this.st }
  getVolume() { return 100 }
  setVolume(v) { this.a.volume = Math.max(0, Math.min(1, v / 100)) }
};
})();

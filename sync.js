/* Run after changing albums.js: node sync.js
   Updates the counts, the structured data and the plain list for search engines, and raises ?v= so browsers fetch the new files. */
const fs = require('fs'); global.window = {}; require('./albums.js');
const { a, e } = window.ALBUMS, A = a.length, E = e.length;
const edit = (f, F) => fs.writeFileSync(f, F(fs.readFileSync(f, 'utf8')));
const sub = (s, re, to) => { if (!re.test(s)) throw Error('not found: ' + re); re.lastIndex = 0; return s.replace(re, to) };
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const li = L => L.map(i => `<li>${esc(i.t)} by ${esc(i.a)}</li>`).join('');
edit('index.html', s => {
  s = sub(s, /\d+ albums and \d+ EPs/g, `${A} albums and ${E} EPs`);
  s = sub(s, /(ld\+json">)([\s\S]*?)(<\/script>)/, (_, x, j, z) => {
    j = JSON.parse(j); const l = j['@graph'].find(g => g.itemListElement);
    l.itemListElement = [...a, ...e].map((i, n) => ({ '@type': 'ListItem', position: n + 1, item: { '@type': 'MusicAlbum', name: i.t, byArtist: { '@type': 'MusicGroup', name: i.a }, albumReleaseType: 'https://schema.org/' + (n < A ? 'AlbumRelease' : 'EPRelease') } }));
    l.numberOfItems = A + E; return x + JSON.stringify(j) + z;
  });
  s = sub(s, /<ul>(?:<li>[^\n]*?<\/li>)+<\/ul>(<h2>Punjabi EPs[^<]*<\/h2>)<ul>.*?<\/ul>/, (_, h) => `<ul>${li(a)}</ul>${h}<ul>${li(e)}</ul>`);
  return sub(s, /\.js\?v=(\d+)"/g, (_, v) => `.js?v=${+v + 1}"`);
});
edit('README.md', s => sub(sub(s, /\(\d+ albums\)/, `(${A} albums)`), /\(\d+ EPs\)/, `(${E} EPs)`));
edit('albums-2026/index.html', s => sub(sub(s, /\d+ albums/g, `${A} albums`), /\d+ quick/g, `${A - 1} quick`));
edit('eps-2026/index.html', s => sub(sub(s, /\d+ EPs/g, `${E} EPs`), /\d+ quick/g, `${E - 1} quick`));
console.log(`${A} albums, ${E} EPs`);

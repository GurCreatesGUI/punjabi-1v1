# Punjabi albums 1v1

Two 2026 Punjabi albums at a time. Tap the better one, the winner stays on, and your album of the year is whoever's left. Then the EPs.

**Play:** https://gurcreatesgui.github.io/punjabi-1v1/

- One go each. Picks save to a Google Sheet through a small Apps Script (`backend/`), and everyone sees all the picks after locking in their own. With no script URL in `config.js`, picks travel inside WhatsApp links instead.
- Plain HTML, CSS and JavaScript with no build step. Open `index.html` through any static server.
- Run it locally with `npx live-server`, which reloads as files change.
- Albums live in `albums.js`. The list order is part of every shared link, so add new ones at the end.
- Enigma isn't on Deezer, so its cover and song come from the label's official YouTube upload (`yt` in `albums.js`).
- Covers load from Deezer, and 30-second previews play in [Deezer's widget](https://widget.deezer.com). No cover files are stored here. The drawings in `art.js` are original and appear only when a cover isn't available. To use your own file, save it under `covers/` and add `img: 'covers/name.jpg'` to that album.

A personal, non-commercial project. Not affiliated with Deezer, YouTube or any artist or label.

## Testing, then going live

1. While `testing: true` in `config.js`, every saved row shows **TEST** in the Album and Device columns, and players get a **Play again** button.
2. When testing is done, delete all the TEST rows in the Sheet.
3. Set `testing: false` and push. Every browser gets a fresh go, and the one-go rule applies.

The icons in `icons/` come from [Simple Icons](https://simpleicons.org) (CC0). The logos belong to their owners.

After changing `config.js` or `albums.js`, raise the `?v=` number on the script tags in `index.html`, so browsers do not use an old saved copy.

Fonts: Instrument Serif and Archivo are open source and published here. Bethany Elingston, Preparatori and Amarieta are demos the makers offer for personal use, so they stay in `fonts/local/` on your computer (ignored by git) until you have a web licence.

## Trying it on your computer

Double-click `start.cmd` (needs Node), or run `node serve.js`, then open http://localhost:5173. Opening `index.html` directly won't work, because YouTube only plays on a web address.

Songs come from the `y` list in `albums.js`: YouTube video ID, then the second where the clip starts.

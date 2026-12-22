# Takkar (ਟੱਕਰ)

Two 2026 Punjabi albums at a time. Tap the better one, the winner stays on, and your album of the year is whoever's left. Then the EPs.

**Play:** https://gurcreatesgui.github.io/punjabi-1v1/

- One go each. Picks save to a Google Sheet through a small Apps Script (`backend/`), and everyone sees all the picks after locking in their own. With no script URL in `config.js`, picks travel inside WhatsApp links instead.
- Plain HTML, CSS and JavaScript with no build step. Open `index.html` through any static server.
- Albums live in `albums.js`. The list order is part of every shared link, so add new ones at the end.
- Songs play from Apple's official 30-second previews, streamed straight from Apple (`player.js`). Each album links to Apple Music. Apple offers previews to promote its store, so if it ever objects, set `player: 'youtube'` in `config.js` to go back to YouTube's own player.
- Covers load from Deezer (Enigma's comes from YouTube). No cover or music files are stored here. The drawings in `art.js` are original and appear only when a cover isn't available.

A personal, non-commercial project. Not affiliated with Apple, Deezer, YouTube or any artist or label.

## Testing, then going live

1. While `testing: true` in `config.js`, every saved row shows **TEST** in the Album and Device columns, and the start screen has a font switcher.
2. When testing is done, delete all the TEST rows in the Sheet.
3. Set `testing: false` and push. Every browser gets a fresh go, and the one-go rule applies.

The icons in `icons/` come from [Simple Icons](https://simpleicons.org) (CC0). The logos belong to their owners.

After changing `config.js` or `albums.js`, raise the `?v=` number on the script tags in `index.html`, so browsers do not use an old saved copy.

Fonts: Instrument Serif, Gloock, Gilda Display, Archivo and Anek Gurmukhi are open source and published here. Bethany Elingston, Preparatori and Amarieta are demos the makers offer for personal use, so they stay in `fonts/local/` on your computer (ignored by git) until you have a web licence.

## Trying it on your computer

Double-click `start.cmd` (needs Node), or run `node serve.js`, then open http://localhost:5173. Opening `index.html` directly won't work, because browsers block parts of it outside a web address.

Previews are matched by song name to the album's Apple Music ID (`am`). Songs come from the `y` list in `albums.js`: YouTube video ID, then the second where the clip starts.

## Search engines

The page has a description, link preview tags, structured data and a plain list of the albums that search engines can read before the game loads. `sitemap.xml` can be submitted in Google Search Console. If you add albums, add them to the list in `index.html` too.

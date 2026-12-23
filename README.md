# Takkar (ਟੱਕਰ)

[![Takkar: which one's better?](og.png)](https://takkar.online/)

A quick game for settling which Punjabi music is best. You get two albums at a time. Listen, pick the better one, and the winner stays on for the next round. *Takkar* is Punjabi for a clash.

**[Play Takkar](https://takkar.online/)**

## How it works

- **Two battles so far:** [Albums of 2026](https://takkar.online/albums-2026/) (26 albums) and [EPs of 2026](https://takkar.online/eps-2026/) (26 EPs). Those links drop a friend straight into the battle.
- **Everyone gets a different order,** so no album has the edge of always going first.
- **Like, dislike or super like** anything along the way. You get three super likes in each battle, and each reaction gets its own column in the results. Number one picks count most in the ranking, and reactions decide the rest.
- **First time playing?** Four short tooltips point out the songs, the Pick button, the reactions and undo.
- **Every song has a preview:** 30 seconds each. The next one starts by itself, or you can skip through them.
- **Change your mind:** undo a pick or start over any time before you lock in.
- **See how everyone voted:** results open once your own picks are locked in. After that you can play again just for fun.
- **Works on phones and computers,** with nothing to install.

## Under the hood

Plain HTML, CSS and JavaScript, with no framework and no build step. It's hosted on GitHub Pages at [takkar.online](https://takkar.online/), and picks are saved to a Google Sheet through a small Apps Script.

| File | What it does |
|---|---|
| `index.html` | The whole game: layout, styles and logic |
| `albums.js` | The albums, EPs and their songs, the battle names, and the start screen's wall of classics |
| `albums-2026/`, `eps-2026/` | Direct links into each battle, with their own share previews |
| `player.js` | Plays the song previews |
| `config.js` | Settings: where picks are saved, test mode, which player to use |
| `art.js` | Original drawings, shown only if a cover can't load |
| `sync.js` | Run after changing `albums.js`, to update everything that depends on it |
| `backend/` | The Google Apps Script and how to set it up |

## Run it on your computer

You need [Node](https://nodejs.org).

```
git clone https://github.com/GurCreatesGUI/punjabi-1v1.git
cd punjabi-1v1
node serve.js
```

Then open http://localhost:5173. On Windows you can double-click `start.cmd` instead. Opening `index.html` directly won't work, because browsers block parts of it outside a web address.

<details>
<summary><b>Notes for changing things</b></summary>

- **Adding albums:** add them to the end of the list in `albums.js`, then run `node sync.js`. It updates the counts, the direct-link pages and the list search engines read, and raises `?v=` so browsers fetch the new files.
- **Taking albums out or reordering:** saved picks depend on the order, so only do this while testing, and raise `list` in `config.js`.
- **Songs:** each entry in `y` is a YouTube video ID, the second its clip starts, and the song's name. Previews are matched by that name to the album's Apple Music ID (`am`).
- **After changing any other `.js` file:** raise its `?v=` number in `index.html`, or run `node sync.js`.
- **Pause between songs:** `GAP` at the top of `player.js`, in milliseconds.
- **Going back to YouTube:** Apple offers its previews to promote its store. If it ever objects, set `player: 'youtube'` in `config.js`.
- **No script URL:** with `api` empty in `config.js`, picks travel inside WhatsApp links instead.
- **What gets saved:** each player's picks, their own shuffled order and their reactions, as up to 60 digits per battle. `pack` and `open4` in `index.html` write and read them. That leaves room for 32 releases in a battle.
- **Testing:** set `testing: true` in `config.js` to mark new rows **TEST** and let people play again. Everyone gets a fresh go when it changes.

</details>

## About me

I'm Guri, a developer. I build Roku apps for a living and make things like this for fun. I made Takkar so my friends and I could pick our favourite Punjabi albums.

More of my projects: [github.com/GurCreatesGUI](https://github.com/GurCreatesGUI)

## Credits

- Song previews stream from Apple Music and covers load from Deezer (Enigma's comes from YouTube). No music or cover files are stored here.
- Fonts: Gilda Display, Instrument Serif, Instrument Sans and Anek Gurmukhi, all under the [SIL Open Font License](fonts/OFL.txt).
- Icons: [Simple Icons](https://simpleicons.org) (CC0). The logos belong to their owners.

This is a personal, non-commercial project. It isn't affiliated with Apple, Deezer, YouTube, Spotify or any artist or label.

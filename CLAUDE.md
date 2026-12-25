# Updating Takkar

The owner ticks music on a private page called "Takkar list" (a Claude artifact). When they say "update Takkar":

1. **Read the list.** The artifact's database has `wants/*`, `lists/game` (what is in the game, with its songs in `s`) and `lists/found` (what is waiting). Each want has `want` (`add` or `remove`), `note` (a change they asked for in their own words) or `move: true` (from albums to EPs, or back). IDs match `id` in `albums.js`, and ones starting `own-` were typed in by hand.
2. **Find each release.** Seven or more songs is an album, six or fewer is an EP. Get the Apple album ID (`am`) and the Deezer album ID (`dz`). Use `img` for the cover when Deezer doesn't have the release.
3. **Check the songs.** `https://itunes.apple.com/lookup?country=ca&entity=song&limit=200&id=<am>` must return a preview for every song. If it returns nothing, Apple has re-released it: search by name for the new ID. List songs most popular first.
4. **Edit `albums.js`.** The real game is on (`testing: false`), so only ever add to the end of `a` (albums) or `e` (EPs). Saved votes point at positions in this list, so removing, moving or reordering breaks them. Say so before doing it. Keep each battle to 32 releases or fewer: the Sheet script takes 60 digits per battle. `mix()` in `vote.html` works out each player's shuffled order from a saved number, so never change it.
5. **Run `node sync.js`.** It updates the counts, the structured data, the list for search engines, the README and both direct-link pages, and raises every `?v=`. If anything was removed, moved or reordered, also raise `list` in `config.js`.
6. **Test and push.** Play both battles through, then push to `main`. GitHub Pages takes about a minute.
7. **Check it live**: covers load and every song plays.
8. **Update the page's database**: make `lists/game` match `albums.js` (`{id, t, a, k: 'a' or 'e', n, s}`), take them out of `lists/found`, and delete the finished `wants`.

# This branch: Dost di Takkar

Not live. The site is built from `main` only, so don't merge without the owner's yes.

- `index.html` is the new home screen and the friend game: pick 10, send the link, the friend guesses. `vote.html` is the 2026 voting game, unchanged.
- `dost/` is where friends' links land. It passes them on to the home screen.
- `rounds()` in `index.html` works out the ten rounds from the link. Changing it, or removing or reordering anything in `albums.js`, breaks links already sent.
- `config.js` only connects to the Google Sheet on takkar.online, so playing anywhere else can't add votes.
- Keep it simple: one question and one main button per screen.

# Updating Takkar

The owner ticks music on a private page called "Takkar list" (a Claude artifact). When they say "update Takkar":

1. **Read the list.** The artifact's database has `wants/*` (each `want: add` or `remove`), `lists/game` (what is in the game) and `lists/found` (what is waiting).
2. **Find each release.** Seven or more songs is an album, six or fewer is an EP. Get the Apple album ID (`am`) and the Deezer album ID (`dz`). Use `img` for the cover when Deezer doesn't have the release.
3. **Check the songs.** `https://itunes.apple.com/lookup?country=ca&entity=song&limit=200&id=<am>` must return a preview for every song. If it returns nothing, Apple has re-released it: search by name for the new ID. List songs most popular first.
4. **Edit `albums.js`.** Only ever add to the end of `a` (albums) or `e` (EPs). Picks are saved by position, so reordering or removing breaks votes already in the Sheet. Say so before removing anything.
5. **Match the counts and names** in `index.html` (descriptions, the structured data, the hidden list), `README.md`, `albums-2026/index.html` and `eps-2026/index.html`. Quick picks are one fewer than the number of releases.
6. **Raise every `?v=`** in `index.html`, play both battles through, then push to `main`. GitHub Pages takes about a minute.
7. **Check it live**: covers load and every song plays.
8. **Update the page's database**: put the new releases in `lists/game`, take them out of `lists/found`, and delete the finished `wants`.

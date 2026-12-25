window.CONFIG = {
  /* Google Apps Script web app URL (see backend/README.md). Empty means picks travel in WhatsApp links instead. */
  api: location.hostname === 'takkar.online' ? 'https://script.google.com/macros/s/AKfycbx53FGtkuxc-L0pK6UI9GClyDqJmfahUpjm79YuqCnaQ-ikLK8yLLI-MvzzX42cfb2HAA/exec' : '',
  /* true while testing: rows are marked TEST in the Sheet, and players can go again. Set to false for the real thing. */
  testing: false,
  /* Raise this whenever something in albums.js is removed, moved or reordered. Half-played games saved in people's browsers then start over instead of pointing at the wrong music. */
  list: 3,
  /* 'apple' plays Apple's 30-second previews. 'youtube' goes back to YouTube's player, which can show ads. */
  player: 'apple',
  /* Only for 'youtube'. Your own Deezer app ID from https://developers.deezer.com/myapps. Deezer hides its "Listen to the full content" pop-up only for registered apps. */
  deezerApp: '',
};

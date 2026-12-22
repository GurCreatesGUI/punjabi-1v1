/* Deezer album ids (dz) power the covers and 30-second previews.
   The order of each list is part of every shared link, so once people are playing
   only add to the end, and never reorder or remove. am is the Apple Music album ID, sp the Spotify album ID, yl a full YouTube link. Without one, that icon opens a search for the album.
   dz: 0 means Deezer doesn't have it;
   then yt is the label's official YouTube upload, used for the cover and the song. */
window.ALBUMS = {
  a: [
    { id: 'csn', dz: 1001164211, t: 'Can’t Stop Now', a: 'Gurinder Gill' },
    { id: 'majha', am: 6781808946, dz: 1009097881, t: 'Majhaestic', a: 'Prem Dhillon' },
    { id: 'victory', am: 6787140362, dz: 1020597081, t: 'Victory Lap', a: 'Parmish Verma' },
    { id: 'bipolar', am: 6770745505, dz: 996146821, t: 'Bipolar', a: 'Navaan Sandhu' },
    { id: 'untamed', am: 6795109097, dz: 1040721622, t: 'Untamed', a: 'Hustinder' },
    { id: 'area51', am: 6838298907, dz: 1153575041, t: 'Area 51', a: 'Cheema Y & Gur Sidhu' },
    { id: 'hazir', am: 6814275321, dz: 1101149552, t: 'Hazir', a: 'Amrinder Gill' },
    { id: 'persona', am: 6816001738, dz: 1104540002, t: 'PERSONA', a: 'Nirvair Pannu' },
    { id: 'godsfav', am: 6788414470, dz: 1023372331, t: 'God’s Favorite', a: 'Jordan Sandhu' },
    { id: 'enigma', am: 6771755371, yl: 'https://www.youtube.com/playlist?list=OLAK5uy_lV3YYMJAEsnTxV6aG8MsrQ3Hs_fnMjWa0', dz: 0, yt: 'tE6JdwtCZ2o', t: 'Enigma', a: 'Arjan Dhillon' },
    { id: 'misund', dz: 920222141, t: 'Misunderstood', a: 'Tegi Pannu' },
    { id: 'bermuda', am: 6769093931, dz: 981924871, t: 'Bermuda Triangle', a: 'Cheema Y & Gur Sidhu' },
    { id: 'bw', am: 6804711106, dz: 1061763602, t: 'BLACK AND WHITE', a: 'Wazir Patar' },
    { id: 'inferno', dz: 1045908192, t: 'Inferno', a: 'Jxggi' },
    { id: 'known', dz: 1103098782, t: 'Known Unknowns', a: 'Gur Sidhu & Kaptaan' },
    { id: 'artist', am: 6807688467, dz: 1068748031, t: 'I’m an Artist Bro', a: 'Diljit Dosanjh & Intense' },
  ],
  e: [
    { id: 'rumour', am: 1886927534, dz: 944684621, t: 'RUMOUR HAS IT', a: 'Sukha & Manni Sandhu' },
    { id: 'call', am: 1894792752, dz: 965292371, t: 'The Call of Panjab', a: 'Diljit Dosanjh & Tru-Skool' },
    { id: 'farmacy', am: 6815144843, dz: 1102574072, t: 'Farmacy', a: 'Amrit Maan' },
    { id: 'ch4', dz: 955272611, t: 'Chapter IV', a: 'Shubh' },
    { id: 'takeover', am: 6829129549, dz: 1135318491, t: 'The Takeover', a: 'Jass Goraya & Prem Dhillon' },
    { id: 'paint', am: 6811083372, dz: 1128018181, t: 'Paiinted Feeliings', a: 'Talwiinder' },
    { id: 'since', am: 6833446097, dz: 1144150731, t: 'Since 2003', a: 'Tarsem Jassar & Kulbir Jhinjer' },
    { id: 'real', am: 6802286385, dz: 1056115812, t: 'REAL PROBLEMS', a: 'Chani Nattan, Inderpal Moga & Byg Byrd' },
    { id: 'szn1', am: 6814002539, dz: 1102454922, t: 'AUJLA SZN 1', a: 'Karan Aujla & Mxrci' },
    { id: 'losing', dz: 1109318902, t: 'Losing My Mind', a: 'Zehr Vibe & Gminxr' },
    { id: 'blink', am: 6833766775, dz: 1144777311, t: 'BLINK TWICE', a: 'Sukha' },
    { id: 'h2h', am: 6843950572, sp: '1KHlcMERtqEOS7tWU058is', dz: 1163705832, t: 'Heart 2 Heart', a: 'Prem Dhillon' },
    { id: 'rich', dz: 1153574881, t: 'RICH and RUTHLESS', a: 'Baggh-E, BIG KAY & Farmaan SMG' },
  ],
};

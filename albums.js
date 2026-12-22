/* y: official YouTube uploads, best song first, each with the second its most replayed part starts. The game plays 30 seconds from there.
   Deezer album ids (dz) power the covers and 30-second previews.
   The order of each list is part of every shared link, so once people are playing
   only add to the end, and never reorder or remove. am is the Apple Music album ID, sp the Spotify album ID, yl a full YouTube link. Without one, that icon opens a search for the album.
   dz: 0 means Deezer doesn't have it;
   then yt is the label's official YouTube upload, used for the cover and the song. */
window.ALBUMS = {
  a: [
    { id: 'csn', dz: 1001164211, t: 'Can’t Stop Now', a: 'Gurinder Gill', y: [['VJYZuXUygsI', 60], ['4BWDgEbhC44', 31]] },
    { id: 'majha', am: 6781808946, dz: 1009097881, t: 'Majhaestic', a: 'Prem Dhillon', y: [['_0GeMSVUfzI', 80], ['qsfHJ4LVF-M', 32]] },
    { id: 'victory', am: 6787140362, dz: 1020597081, t: 'Victory Lap', a: 'Parmish Verma', y: [['HHMmEBg4MKo', 70], ['aBNEUgcJCtQ', 73]] },
    { id: 'bipolar', am: 6770745505, dz: 996146821, t: 'Bipolar', a: 'Navaan Sandhu', y: [['nMozMETeCyw', 143], ['GE6w7DRyqcM', 96]] },
    { id: 'untamed', am: 6795109097, dz: 1040721622, t: 'Untamed', a: 'Hustinder', y: [['TZ8aHsBerxY', 25], ['1j0yO0K7PqI', 25]] },
    { id: 'area51', am: 6838298907, dz: 1153575041, t: 'Area 51', a: 'Cheema Y & Gur Sidhu', y: [['IOoPL_zmLqk', 30], ['NUCu7Y7CfAc', 25]] },
    { id: 'hazir', am: 6814275321, dz: 1101149552, t: 'Hazir', a: 'Amrinder Gill', y: [['0tnbKiLiPt0', 25], ['Gy7nd_A9AIE', 69]] },
    { id: 'persona', am: 6816001738, dz: 1104540002, t: 'PERSONA', a: 'Nirvair Pannu', y: [['CzXxIzI4qL8', 66], ['eJuHX9WFBPM', 32]] },
    { id: 'godsfav', am: 6788414470, dz: 1023372331, t: 'God’s Favorite', a: 'Jordan Sandhu', y: [['Tw5QQsSflYc', 99], ['Scpn84xUtTo', 51]] },
    { id: 'enigma', am: 6771755371, yl: 'https://www.youtube.com/playlist?list=OLAK5uy_lV3YYMJAEsnTxV6aG8MsrQ3Hs_fnMjWa0', dz: 0, yt: 'tE6JdwtCZ2o', t: 'Enigma', a: 'Arjan Dhillon', y: [['tE6JdwtCZ2o', 36], ['w1HifS-RdY4', 85]] },
    { id: 'misund', dz: 920222141, t: 'Misunderstood', a: 'Tegi Pannu', y: [['ZAYJVJ7_R10', 31], ['Be47oLjS7RQ', 23]] },
    { id: 'bermuda', am: 6769093931, dz: 981924871, t: 'Bermuda Triangle', a: 'Cheema Y & Gur Sidhu', y: [['fHE2rqtF_n8', 45], ['WBYD8BjHO4s', 25]] },
    { id: 'bw', am: 6804711106, dz: 1061763602, t: 'BLACK AND WHITE', a: 'Wazir Patar', y: [['CPVaQ0a9hkw', 61], ['MuNVJ0Y0yl0', 84]] },
    { id: 'inferno', dz: 1045908192, t: 'Inferno', a: 'Jxggi', y: [['rXLcHtVbtJE', 49], ['ay4T7Q7NhBM', 44]] },
    { id: 'known', dz: 1103098782, t: 'Known Unknowns', a: 'Gur Sidhu & Kaptaan', y: [['5Q10Oekze9w', 64], ['eqN9sLmRZpQ', 82]] },
    { id: 'artist', am: 6807688467, dz: 1068748031, t: 'I’m an Artist Bro', a: 'Diljit Dosanjh & Intense', y: [['staXTmRJVVM', 51], ['XXzafdGFCRE', 64]] },
  ],
  e: [
    { id: 'rumour', am: 1886927534, dz: 944684621, t: 'RUMOUR HAS IT', a: 'Sukha & Manni Sandhu', y: [['i9ZBe2jMj8E', 25], ['1p4SNXVu50c', 38]] },
    { id: 'call', am: 1894792752, dz: 965292371, t: 'The Call of Panjab', a: 'Diljit Dosanjh & Tru-Skool', y: [['1ETXQYO5baE', 104], ['OQWKRVJURMc', 14]] },
    { id: 'farmacy', am: 6815144843, dz: 1102574072, t: 'Farmacy', a: 'Amrit Maan', y: [['pZ4x10XRHic', 84], ['HW0_8GOuaVI', 82]] },
    { id: 'ch4', dz: 955272611, t: 'Chapter IV', a: 'Shubh', y: [['tlkb3cLfaOQ', 45], ['o-iWYlgdUHw', 44]] },
    { id: 'takeover', am: 6829129549, dz: 1135318491, t: 'The Takeover', a: 'Jass Goraya & Prem Dhillon', y: [['9D5abYD4GI0', 25], ['r0z8-epX7g8', 82]] },
    { id: 'paint', am: 6811083372, dz: 1128018181, t: 'Paiinted Feeliings', a: 'Talwiinder', y: [['G9BEPYH9vqs', 87], ['oUrZyZamDbw', 98]] },
    { id: 'since', am: 6833446097, dz: 1144150731, t: 'Since 2003', a: 'Tarsem Jassar & Kulbir Jhinjer', y: [['7wVufXnZ64A', 70], ['eG_s7IXJ4x0', 40]] },
    { id: 'real', am: 6802286385, dz: 1056115812, t: 'REAL PROBLEMS', a: 'Chani Nattan, Inderpal Moga & Byg Byrd', y: [['6MwbGrpQxZA', 15], ['eUh40EHGYrc', 53]] },
    { id: 'szn1', am: 6814002539, dz: 1102454922, t: 'AUJLA SZN 1', a: 'Karan Aujla & Mxrci', y: [['Pd1yGW_g2T8', 24], ['Brtv3u22m2I', 106]] },
    { id: 'losing', dz: 1109318902, t: 'Losing My Mind', a: 'Zehr Vibe & Gminxr', y: [['XiWQiqzmj1k', 45], ['kmOVdbmz_VA', 45]] },
    { id: 'blink', am: 6833766775, dz: 1144777311, t: 'BLINK TWICE', a: 'Sukha', y: [['Qkyw27N2xFs', 14], ['EJjp1LRfAHw', 12]] },
    { id: 'h2h', am: 6843950572, sp: '1KHlcMERtqEOS7tWU058is', dz: 1163705832, t: 'Heart 2 Heart', a: 'Prem Dhillon', y: [['R4IoKYDuWnc', 45], ['M8gc7debDpg', 87]] },
    { id: 'rich', dz: 1153574881, t: 'RICH and RUTHLESS', a: 'Baggh-E, BIG KAY & Farmaan SMG', y: [['qOJ-Ra6QBWY', 25], ['HgUd2Md94Ww', 84]] },
  ],
};

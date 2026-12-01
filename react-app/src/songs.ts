export type Song = { date: string; youtubeId: string; artist: string; title: string }

export const SONGS: Song[] = [
  { date: '2026-10-07', youtubeId: 'sBtJ9_zTqdE', artist: 'The Smile', title: 'Bending Hectic' },
  { date: '2026-10-08', youtubeId: '2jna3dWEnzo', artist: 'The Strokes', title: 'Brooklyn Bridge To Chorus' },
  { date: '2026-10-09', youtubeId: '1elgQ-zSYKU', artist: 'PANTERA BLUE', title: 'Anticuada' },
  { date: '2026-10-10', youtubeId: 'Ty9Pcg3qrmU', artist: 'Fontaines D.C.', title: 'I Love You' },
  { date: '2026-10-11', youtubeId: 'InyT9Gyoz_o', artist: 'Max Richter', title: 'On The Nature Of Daylight' },
  { date: '2026-10-12', youtubeId: 'PEM0Vs8jf1w', artist: 'JVKE', title: 'golden hour' },
  { date: '2026-10-13', youtubeId: 'KvMY1uzSC1E', artist: 'Rosa Walton, Hallie Coggins', title: 'I Really Want to Stay at Your House' },
  { date: '2026-10-14', youtubeId: 'yS2KyK3pqj4', artist: 'Matt Maltese', title: 'As the World Caves In' },
  { date: '2026-10-15', youtubeId: 'H7-7TXXnw8I', artist: 'Bad Bunny', title: 'TURiSTA' },
  { date: '2026-10-16', youtubeId: '5OsIwKHppho', artist: 'Fontaines D.C.', title: 'Tongue' },
  { date: '2026-10-17', youtubeId: 'RrO2D_4_KUs', artist: 'Hakdo', title: 'when the devil falls in love' },
  { date: '2026-10-18', youtubeId: 'GoLJJRIWCLU', artist: 'Radiohead', title: 'Jigsaw Falling Into Place' },
  { date: '2026-10-19', youtubeId: 'ks_qOI0lzho', artist: 'The Cure', title: 'Lovesong' },
  { date: '2026-10-20', youtubeId: '8SbUC-UaAxE', artist: 'Guns N\' Roses', title: 'November Rain' },
  { date: '2026-10-21', youtubeId: 'LmVw3u3SxoA', artist: 'Billie Eilish', title: 'BITTERSUITE' },
  { date: '2026-10-22', youtubeId: 'BnnbP7pCIvQ', artist: 'Dawid Podsiadło', title: 'Let You Down' },
  { date: '2026-10-23', youtubeId: 'QefkH28Iwds', artist: 'Not For Radio', title: 'Not the Only One' },
  { date: '2026-12-01', youtubeId: '1Bu1I7AMRIw', artist: 'Beach House', title: 'PPP' },
]
  
export const currentSong = SONGS.reduce((latest, song) => (song.date > latest.date ? song : latest))

export const RECORDS = [
  {
    id: "midnight-hours",
    title: "Midnight Hours",
    artist: "Lena Cortez",
    genre: "Jazz",
    year: 1998,
    price: 28,
    condition: "Near Mint",
    featured: true,
    description:
      "A late-night quartet session recorded live in a single take. Warm, unhurried, and pressed on 180g vinyl from the original master tapes.",
    tracklist: [
      { no: 1, title: "Blue Hour", length: "5:42" },
      { no: 2, title: "Midnight Hours", length: "6:18" },
      { no: 3, title: "Slow Burn", length: "4:55" },
      { no: 4, title: "Last Call", length: "7:03" },
    ],
    cover: "https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?w=900&q=80",
  },
  {
    id: "static-bloom",
    title: "Static Bloom",
    artist: "Field Radio",
    genre: "Indie Rock",
    year: 2016,
    price: 24,
    condition: "Mint",
    featured: true,
    description:
      "The breakout second album from Field Radio, all fuzzy guitars and driving rhythm sections. This pressing includes the original gatefold artwork.",
    tracklist: [
      { no: 1, title: "Static Bloom", length: "3:24" },
      { no: 2, title: "Paper Weight", length: "3:58" },
      { no: 3, title: "Low Light", length: "4:12" },
      { no: 4, title: "Coast Road", length: "3:41" },
    ],
    cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=900&q=80",
  },
  {
    id: "concrete-garden",
    title: "Concrete Garden",
    artist: "Nova Reyes",
    genre: "Electronic",
    year: 2021,
    price: 32,
    condition: "Mint",
    featured: true,
    description:
      "A textured, ambient-leaning electronic record built from field recordings and modular synth. Pressed on translucent green vinyl.",
    tracklist: [
      { no: 1, title: "Concrete Garden", length: "6:05" },
      { no: 2, title: "Signal Drift", length: "5:20" },
      { no: 3, title: "Underpass", length: "4:47" },
    ],
    cover: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=900&q=80",
  },
  {
    id: "southbound",
    title: "Southbound",
    artist: "The Rail Line",
    genre: "Folk",
    year: 2005,
    price: 20,
    condition: "Very Good",
    featured: false,
    description:
      "A road-trip record about leaving home, built on acoustic guitar and pedal steel. Some light surface noise consistent with its age.",
    tracklist: [
      { no: 1, title: "Southbound", length: "4:02" },
      { no: 2, title: "Interstate", length: "3:35" },
      { no: 3, title: "Porch Light", length: "4:48" },
    ],
    cover: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=900&q=80",
  },
  {
    id: "night-shift",
    title: "Night Shift",
    artist: "DJ Marrow",
    genre: "Electronic",
    year: 2019,
    price: 26,
    condition: "Near Mint",
    featured: false,
    description:
      "Four extended club cuts built for a 3am dance floor. Heavy low end, minimal vocals, pressed on standard black vinyl.",
    tracklist: [
      { no: 1, title: "Night Shift", length: "7:12" },
      { no: 2, title: "Afterglow", length: "6:44" },
    ],
    cover: "https://images.unsplash.com/photo-1461784180009-27c1303a64b6?w=900&q=80",
  },
  {
    id: "old-porch-sessions",
    title: "Old Porch Sessions",
    artist: "Wren & Cobalt",
    genre: "Folk",
    year: 2012,
    price: 22,
    condition: "Very Good",
    featured: false,
    description:
      "Recorded on an actual porch with two microphones and no overdubs. Intimate, imperfect, and better for it.",
    tracklist: [
      { no: 1, title: "Old Porch Sessions", length: "3:50" },
      { no: 2, title: "Honeysuckle", length: "4:20" },
      { no: 3, title: "Quiet Roads", length: "3:58" },
    ],
    cover: "https://images.unsplash.com/photo-1490376943712-7719d4592f0d?w=900&q=80",
  },
  {
    id: "brass-and-bone",
    title: "Brass & Bone",
    artist: "The Coalyard Seven",
    genre: "Jazz",
    year: 1987,
    price: 34,
    condition: "Good",
    featured: false,
    description:
      "A hard-bop session from a short-lived septet, out of print for over a decade before this reissue. Some surface wear expected on a record this old.",
    tracklist: [
      { no: 1, title: "Brass & Bone", length: "8:15" },
      { no: 2, title: "Coalyard Blues", length: "6:32" },
    ],
    cover: "https://images.unsplash.com/photo-1445985543470-41fba5c3144a?w=900&q=80",
  },
  {
    id: "amber-waves",
    title: "Amber Waves",
    artist: "Field Radio",
    genre: "Indie Rock",
    year: 2019,
    price: 25,
    condition: "Mint",
    featured: false,
    description:
      "Field Radio's third record, a little slower and stranger than the last. Includes a printed lyric insert.",
    tracklist: [
      { no: 1, title: "Amber Waves", length: "4:05" },
      { no: 2, title: "Sinking Feeling", length: "3:47" },
      { no: 3, title: "Halfway Gone", length: "4:29" },
    ],
    cover: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=900&q=80",
  },
];

export function getRecordById(id) {
  return RECORDS.find((r) => r.id === id);
}

export const GENRES = [...new Set(RECORDS.map((r) => r.genre))];

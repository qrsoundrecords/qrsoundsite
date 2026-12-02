export interface ArtistLinks {
  instagram?: string;
  soundcloud?: string;
  spotify?: string;
  beatport?: string;
  bandcamp?: string;
  youtube?: string;
}

export interface Artist {
  id: string;
  slug: string;
  name: string;
  /** Path to portrait. If missing, an abstract generated visual is rendered instead of a face. */
  image?: string;
  bio: string;
  genres: string[];
  links: ArtistLinks;
  /** Location / country, optional. */
  location?: string;
}

/**
 * QR SOUND RECORDS — artist roster.
 *
 * `releaseIds` are NOT stored here: an artist's releases are derived
 * automatically from `releases.ts` by matching the `artists` array.
 * Add a new artist = add one entry + (optional) portrait in
 * /public/images/artists/<slug>.jpg. See README.md → "Adding an artist".
 *
 * NOTE: bios are clearly marked placeholder copy — replace with real texts.
 * Portraits are absent on purpose: the UI shows abstract generated visuals
 * instead of inventing photos of real people.
 */
export const artists: Artist[] = [
  {
    id: "art-qbas",
    slug: "qbas",
    name: "QBAS",
    bio: "PLACEHOLDER BIO — QBAS is one of the core artists of QR Sound Records. His productions move between melodic techno, indie tech and raw club pressure — concrete textures, broken geometry and relentless low end. Co-author of many of the label's key collaborations as one half of the MOLEX. & QBAS duo. [Replace this text in src/data/artists.ts]",
    genres: ["Melodic Techno", "Indie Tech", "Raw"],
    links: {},
    location: "PLACEHOLDER",
  },
  {
    id: "art-molex",
    slug: "molex",
    name: "MOLEX.",
    bio: "PLACEHOLDER BIO — MOLEX. is a resident producer of the label and a constant studio partner of QBAS. Precision-engineered melodic techno and house with wide, cinematic spaces and modular machine detail. [Replace this text in src/data/artists.ts]",
    genres: ["Melodic Techno", "Melodic House"],
    links: {},
    location: "PLACEHOLDER",
  },
  {
    id: "art-alex-grafton",
    slug: "alex-grafton",
    name: "Alex Grafton",
    bio: "PLACEHOLDER BIO — Alex Grafton writes melodic house and progressive grooves with an ear for detail and airy vocal arrangements. [Replace this text in src/data/artists.ts]",
    genres: ["Melodic House", "Progressive"],
    links: {},
  },
  {
    id: "art-pashura",
    slug: "pashura",
    name: "Pashura",
    bio: "PLACEHOLDER BIO — Pashura bridges indie dance and melodic techno: restless arpeggios, textured percussion and emotional drive. [Replace this text in src/data/artists.ts]",
    genres: ["Melodic Techno", "Indie Dance"],
    links: {},
  },
  {
    id: "art-acidoma",
    slug: "acidoma",
    name: "ACIDOMA",
    bio: "PLACEHOLDER BIO — ACIDOMA builds slow-burning melodic techno with progressive depth and emotional tension. [Replace this text in src/data/artists.ts]",
    genres: ["Melodic Techno", "Progressive"],
    links: {},
  },
  {
    id: "art-gutenn",
    slug: "gutenn",
    name: "Gutenn",
    bio: "PLACEHOLDER BIO — Gutenn translates human feeling into machine sound: melodic techno with indie-dance warmth and machine-soul detail. [Replace this text in src/data/artists.ts]",
    genres: ["Melodic Techno", "Indie Dance"],
    links: {},
  },
  {
    id: "art-alex-kasman",
    slug: "alex-kasman",
    name: "Alex Kasman",
    bio: "PLACEHOLDER BIO — Alex Kasman constructs monumental melodic techno — fortified grooves, dark pads and precision percussion. [Replace this text in src/data/artists.ts]",
    genres: ["Melodic Techno", "Electronic"],
    links: {},
  },
  {
    id: "art-rocco-lazzaro",
    slug: "rocco-lazzaro",
    name: "Rocco Lazzaro",
    bio: "PLACEHOLDER BIO — Rocco Lazzaro sets deep melodic currents in motion; his 'Flow' EP became one of the label's most remixed releases. [Replace this text in src/data/artists.ts]",
    genres: ["Melodic House", "Indie Dance"],
    links: {},
  },
  {
    id: "art-the-khitrov",
    slug: "the-khitrov",
    name: "The Khitrov",
    bio: "PLACEHOLDER BIO — The Khitrov crafts late-night melodic journeys with cinematic tension and hypnotic low end. [Replace this text in src/data/artists.ts]",
    genres: ["Melodic Techno", "Electronic"],
    links: {},
  },
  {
    id: "art-kholina",
    slug: "kholina",
    name: "Kholina",
    bio: "PLACEHOLDER BIO — Kholina joins The Khitrov for 'Love Is', adding vocal fragments and cinematic texture to the label's late-night palette. [Replace this text in src/data/artists.ts]",
    genres: ["Melodic Techno"],
    links: {},
  },
  {
    id: "art-kompaniets",
    slug: "kompaniets",
    name: "Kompaniets",
    bio: "PLACEHOLDER BIO — Kompaniets balances warmth and melancholy in wide-melodic house constructions. [Replace this text in src/data/artists.ts]",
    genres: ["Melodic House"],
    links: {},
  },
  {
    id: "art-ailly-great",
    slug: "ailly-great",
    name: "Ailly Great",
    bio: "PLACEHOLDER BIO — Ailly Great — melodic house with human groove and wide reverb spaces. [Replace this text in src/data/artists.ts]",
    genres: ["Melodic House"],
    links: {},
  },
  {
    id: "art-ninelya",
    slug: "ninelya",
    name: "Ninelya",
    bio: "PLACEHOLDER BIO — Ninelya is a vocalist and co-author of progressive daydreams with Alex Grafton. [Replace this text in src/data/artists.ts]",
    genres: ["Progressive"],
    links: {},
  },
  {
    id: "art-margaryan",
    slug: "margaryan",
    name: "Margaryan",
    bio: "PLACEHOLDER BIO — Margaryan appears across the label's compilations and collaborations with a raw, percussive club style. [Replace this text in src/data/artists.ts]",
    genres: ["Melodic Techno", "Raw"],
    links: {},
  },
  {
    id: "art-titorenko",
    slug: "titorenko",
    name: "Titorenko",
    bio: "PLACEHOLDER BIO — Titorenko — after-hours atmospheres and machined detail across label collaborations. [Replace this text in src/data/artists.ts]",
    genres: ["Electronic"],
    links: {},
  },
  {
    id: "art-sham-jam",
    slug: "sham-jam",
    name: "Sham Jam",
    bio: "PLACEHOLDER BIO — Sham Jam contributes mirage-like house edits and percussion work to the MOLEX. & QBAS collaborations. [Replace this text in src/data/artists.ts]",
    genres: ["House"],
    links: {},
  },
  {
    id: "art-roma-busha",
    slug: "roma-busha",
    name: "Roma Busha",
    bio: "PLACEHOLDER BIO — Roma Busha brings bouncing hybrid rhythm into 'Tikita'. [Replace this text in src/data/artists.ts]",
    genres: ["Melodic House", "Indie Dance"],
    links: {},
  },
  {
    id: "art-nenastoyashchaya",
    slug: "nenastoyashchaya",
    name: "Nenastoyashchaya",
    bio: "PLACEHOLDER BIO — Nenastoyashchaya is the voice of 'Stay Alive' — melancholic pop presence inside dark melodic techno. [Replace this text in src/data/artists.ts]",
    genres: ["Melodic Techno", "Vocal"],
    links: {},
  },
  {
    id: "art-vagabandos",
    slug: "vagabandos",
    name: "Vagabandos",
    bio: "PLACEHOLDER BIO — Vagabandos featured on Compilation Vol.1 with the tribal-house mover 'Capoeira'. [Replace this text in src/data/artists.ts]",
    genres: ["House"],
    links: {},
  },
  {
    id: "art-gar1sson",
    slug: "gar1sson",
    name: "Gar1sson",
    bio: "PLACEHOLDER BIO — Gar1sson co-produced 'HOT' with Margaryan on Compilation Vol.1. [Replace this text in src/data/artists.ts]",
    genres: ["Melodic Techno"],
    links: {},
  },
  {
    id: "art-jebby-jay",
    slug: "jebby-jay",
    name: "Jebby Jay",
    bio: "PLACEHOLDER BIO — Jebby Jay remixed Gutenn's 'Electric Soul' for the label. [Replace this text in src/data/artists.ts]",
    genres: ["Melodic Techno"],
    links: {},
  },
  {
    id: "art-kovax",
    slug: "kovax",
    name: "Kovax",
    bio: "PLACEHOLDER BIO — Kovax reshaped Rocco Lazzaro's 'Flow' for darker rooms. [Replace this text in src/data/artists.ts]",
    genres: ["Melodic Techno"],
    links: {},
  },

  // — artists credited on real releases but without their own roster page yet —
  // Genres shown on the site are derived from their releases (see catalog.ts);
  // the list below is only a fallback for artists with no credited releases.
  {
    id: "art-alma-flow",
    slug: "alma-flow",
    name: "Alma Flow",
    bio: "PLACEHOLDER BIO — Alma Flow co-produced 'IN DA CLUB' (QRS052) with ZELENIN. [Replace this text in src/data/artists.ts]",
    genres: ["Indie Dance"],
    links: {},
  },
  {
    id: "art-zelenin",
    slug: "zelenin",
    name: "ZELENIN",
    bio: "PLACEHOLDER BIO — ZELENIN co-produced 'IN DA CLUB' (QRS052) with Alma Flow. [Replace this text in src/data/artists.ts]",
    genres: ["Indie Dance"],
    links: {},
  },
  {
    id: "art-nacho-division",
    slug: "nacho-division",
    name: "Nacho Division",
    bio: "PLACEHOLDER BIO — Nacho Division teamed up with Marcus Gonda on 'OVERTIME' (QRS034). [Replace this text in src/data/artists.ts]",
    genres: ["Melodic House & Techno"],
    links: {},
  },
  {
    id: "art-marcus-gonda",
    slug: "marcus-gonda",
    name: "Marcus Gonda",
    bio: "PLACEHOLDER BIO — Marcus Gonda co-produced 'OVERTIME' (QRS034) with Nacho Division. [Replace this text in src/data/artists.ts]",
    genres: ["Melodic House & Techno"],
    links: {},
  },
  {
    id: "art-y-y",
    slug: "y-y",
    name: "Y.Y",
    bio: "PLACEHOLDER BIO — Y.Y appears on 'GLOW' (QRS032). [Replace this text in src/data/artists.ts]",
    genres: ["Indie Dance"],
    links: {},
  },
  {
    id: "art-jackie-jeff",
    slug: "jackie-jeff",
    name: "Jackie Jeff",
    bio: "PLACEHOLDER BIO — Jackie Jeff appears on 'CONNECTION' (QRS031). [Replace this text in src/data/artists.ts]",
    genres: ["Melodic House & Techno"],
    links: {},
  },
  {
    id: "art-jahaya",
    slug: "jahaya",
    name: "JAHAYA",
    bio: "PLACEHOLDER BIO — JAHAYA released 'THE SIGN' (QRS028) and 'I AM' (QRS013) on the label. [Replace this text in src/data/artists.ts]",
    genres: ["Melodic House & Techno"],
    links: {},
  },
  {
    id: "art-anton-kuznetsoff",
    slug: "anton-kuznetsoff",
    name: "Anton Kuznetsoff",
    bio: "PLACEHOLDER BIO — Anton Kuznetsoff appears on 'BABARAMANANA' (QRS027). [Replace this text in src/data/artists.ts]",
    genres: ["Indie Dance"],
    links: {},
  },
  {
    id: "art-dj-andy-de-gage",
    slug: "dj-andy-de-gage",
    name: "DJ Andy de Gage'",
    bio: "PLACEHOLDER BIO — DJ Andy de Gage' appears on 'THE LADDER' (QRS023). [Replace this text in src/data/artists.ts]",
    genres: ["Melodic House & Techno"],
    links: {},
  },
  {
    id: "art-reotsuji",
    slug: "reotsuji",
    name: "Reotsuji",
    bio: "PLACEHOLDER BIO — Reotsuji appears on 'COLD HEART' (QRS021). [Replace this text in src/data/artists.ts]",
    genres: ["Melodic House & Techno"],
    links: {},
  },
  {
    id: "art-baoure",
    slug: "baoure",
    name: "BAOURE",
    bio: "PLACEHOLDER BIO — BAOURE is one of the label's most consistent voices: 'NO RUSH' (QRS009N), 'ISSUE' (QRS011), 'AMULET' (QRS017) and 'NIGHT CALL' (QRS020). [Replace this text in src/data/artists.ts]",
    genres: ["Melodic House & Techno"],
    links: {},
  },
  {
    id: "art-yasinskiy",
    slug: "yasinskiy",
    name: "Yasinskiy",
    bio: "PLACEHOLDER BIO — Yasinskiy appears on 'CRIMEA NOT SLEEP' (QRS015). [Replace this text in src/data/artists.ts]",
    genres: ["Melodic House & Techno"],
    links: {},
  },
  {
    id: "art-astrotrain",
    slug: "astrotrain",
    name: "Astrotrain",
    bio: "PLACEHOLDER BIO — Astrotrain released 'AWAKENING' (QRS005) and 'CHIMERA' (QRS012). [Replace this text in src/data/artists.ts]",
    genres: ["Melodic House & Techno"],
    links: {},
  },
  {
    id: "art-the-dual-personality",
    slug: "the-dual-personality",
    name: "The Dual Personality",
    bio: "PLACEHOLDER BIO — The Dual Personality released 'Clock Work' (QRS003), the label's earliest catalogued single. [Replace this text in src/data/artists.ts]",
    genres: ["Melodic House & Techno"],
    links: {},
  },
  {
    id: "art-k-a-v-e-r",
    slug: "k-a-v-e-r",
    name: "K A V E R",
    bio: "PLACEHOLDER BIO — K A V E R released 'Kairouan Is Life' (QRS002). [Replace this text in src/data/artists.ts]",
    genres: ["Melodic House & Techno"],
    links: {},
  },
  {
    id: "art-manjit-makhni",
    slug: "manjit-makhni",
    name: "Manjit Makhni",
    bio: "PLACEHOLDER BIO — Manjit Makhni released 'It Will Be Alright' (QRS001), the label's first catalogued release. [Replace this text in src/data/artists.ts]",
    genres: ["Melodic House & Techno"],
    links: {},
  },
];

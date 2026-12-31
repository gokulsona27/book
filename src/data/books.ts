import bookBotanicalAtlasImg from '../assets/images/book_botanical_atlas_1798723949870.jpg';
import bookGlassLabyrinthImg from '../assets/images/book_glass_labyrinth_1798723949912.jpg';
import bookNorthernStoneImg from '../assets/images/book_northern_stone_1798723949557.jpg';
import bookQuietHoursImg from '../assets/images/book_quiet_hours_1798723950095.jpg';
import craftBookbindingImg from '../assets/images/craft_bookbinding_studio_1798723950376.jpg';
import heroRareBookshopImg from '../assets/images/hero_rare_bookshop_1798723947387.jpg';
import type { Book, BookCategory, Testimonial } from '../types';

export const HERO_IMAGE = heroRareBookshopImg;
export const CRAFT_IMAGE = craftBookbindingImg;

export const BOOK_CATEGORIES: BookCategory[] = [
  'All Volumes',
  'Fiction',
  'Architecture',
  'Natural History',
  'Philosophy',
  'Essays',
];

export const FREE_SHIPPING_THRESHOLD = 150;
export const STANDARD_SHIPPING_FEE = 14;
export const GIFT_WRAP_FEE = 12;

export const PROMO_CODES: Record<string, { rate: number; label: string }> = {
  FOLIO10: { rate: 0.1, label: '10% Collector Courtesy' },
  FIRST15: { rate: 0.15, label: '15% First Acquisition' },
};

export const BOOKS: Book[] = [
  {
    id: 'glass-labyrinth',
    title: 'The Glass Labyrinth',
    subtitle: 'A Novel of Brass Instruments, Winter Observatories, and Lost Charts',
    author: 'Eleanor Vance',
    category: 'Fiction',
    year: 2025,
    editionNote: 'First Printing · Numbered',
    featured: true,
    spotlight: true,
    imageUrl: bookGlassLabyrinthImg,
    coverColor: '#4A1E24',
    foilColor: '#D4B475',
    motif: 'astrolabe',
    spineRoman: 'I',
    isbn: '978-1-914820-11-4',
    pages: 416,
    dimensions: '156 × 234 mm',
    paper: '115gsm Munken Pure Cream',
    binding: 'Smyth-sewn oxblood linen, brass foil stamp',
    language: 'English',
    origin: 'Printed & bound in Edinburgh',
    synopsis:
      'Set across the fog-drenched observatories of nineteenth-century Prague and Aberdeen, The Glass Labyrinth follows an apprentice horologist who discovers that her late mentor’s brass astrolabes record more than the drift of stars—they chart a vanished library hidden between river locks.',
    excerpt: {
      chapter: 'Chapter I · The Brass Meridian',
      paragraphs: [
        'At four in the morning the observatory smelled of lamp oil, damp limestone, and the resinous cedar used to line instrument cases that had survived three Baltic winters. Beneath the iron dome, the meridian circle rested like the ribcage of a sleeping vessel.',
        'Mara turned the micrometer screw half a degree and waited for the silver vernier scale to catch the amber flicker of her tallow candle. The engraving was unmistakable: not a constellation from Flamsteed, but the ground plan of a room with six vaulted alcoves.',
      ],
    },
    tableOfContents: [
      'I. The Brass Meridian',
      'II. Letters from the River Lock',
      'III. An Inventory of Ash and Glass',
      'IV. Winter Solstice in Aberdeen',
      'V. The Sixth Alcove',
      'VI. Ephemeris for a Returning Tide',
    ],
    editions: [
      {
        format: 'Cloth Hardcover',
        price: 58,
        stock: 19,
        note: 'Deckle edges with silk ribbon marker',
      },
      {
        format: 'Signed Slipcase',
        price: 112,
        stock: 7,
        note: 'Hand-numbered copy signed by the author',
      },
      {
        format: 'Collector Leather',
        price: 215,
        stock: 3,
        note: 'Full goatskin binding, gilded edges, clamshell box',
      },
    ],
  },
  {
    id: 'northern-stone',
    title: 'Northern Stone & Silence',
    subtitle: 'Quiet Monoliths and Masonry Traditions of the North Atlantic',
    author: 'Henrik Solberg',
    category: 'Architecture',
    year: 2024,
    editionNote: 'Monograph · Third State',
    featured: true,
    imageUrl: bookNorthernStoneImg,
    coverColor: '#252628',
    foilColor: '#DDD0B2',
    motif: 'arch',
    spineRoman: 'II',
    isbn: '978-1-914820-08-4',
    pages: 328,
    dimensions: '210 × 280 mm',
    paper: '140gsm Artic Volume Ivory',
    binding: 'Charcoal matte linen, debossed archway motif',
    language: 'English',
    origin: 'Printed in Milan, bound in London',
    synopsis:
      'An authoritative visual survey of stone chapels, sea walls, and timber-vaulted reading halls from the Faroe Islands to northern Scotland. With 140 duotone architectural plates and measured elevation drawings.',
    excerpt: {
      chapter: 'Introduction · Weight Against Weather',
      paragraphs: [
        'Where wind travels uninterrupted across eight hundred miles of salt water, ornament becomes an indulgence swiftly edited out by time. What endures is proportion: the depth of a lintel, the gentle inward batter of a drystone gable, the exact curve required to turn a storm.',
        'These buildings do not announce themselves against the hillside. They emerge from it as though quarried in silence and left to gather lichen until the distinction between shelter and geology fades.',
      ],
    },
    tableOfContents: [
      'Foreword: Notes on Acoustic Stillness',
      '1. Basalt Chapels of the Outer Isles',
      '2. Vaulted Harbours & Timber Piers',
      '3. Hearth Rooms and Deep Embrasures',
      '4. Measured Plates & Quarry Index',
    ],
    editions: [
      {
        format: 'Cloth Hardcover',
        price: 84,
        stock: 14,
        note: 'Includes 140 duotone archival plates',
      },
      {
        format: 'Signed Slipcase',
        price: 148,
        stock: 5,
        note: 'Signed folio with loose-leaf blueprint foldout',
      },
      {
        format: 'Collector Leather',
        price: 265,
        stock: 2,
        note: 'Quarter calfskin over oak-grained boards',
      },
    ],
  },
  {
    id: 'botanical-atlas',
    title: 'Botanical Atlas',
    subtitle: 'Alpine Flora, Medicinal Herbaria, and Woodcut Plates — Vol. I',
    author: 'Clara Lindqvist',
    category: 'Natural History',
    year: 2024,
    editionNote: 'Limited Run · 500 Copies',
    featured: true,
    imageUrl: bookBotanicalAtlasImg,
    coverColor: '#1B3D30',
    foilColor: '#CFAF6E',
    motif: 'botanical',
    spineRoman: 'III',
    isbn: '978-1-914820-19-0',
    pages: 384,
    dimensions: '220 × 300 mm',
    paper: '150gsm Hahnemuhle archival rag',
    binding: 'Emerald woven cloth, gilt edges, raised spine bands',
    language: 'English & Latin',
    origin: 'Letterpress & bound in Oxford',
    synopsis:
      'Compiling eighty-six restored copperplate engravings alongside field journals recorded across three botanical expeditions between 1872 and 1914. Bound in deep emerald cloth with full gilt fore-edges.',
    excerpt: {
      chapter: 'Plate XIV · Olea europaea & Highland Mosses',
      paragraphs: [
        'Pressed specimens lose their scent within the first decade, yet the silver underside of the leaf keeps its quiet sheen for a century if sheltered between rag sheets free of acid.',
        'At dawn above the limestone terrace, dew pools along each midrib like tiny glass beads. One understands why early herbalists catalogued plants not merely as remedies, but as calendars of light.',
      ],
    },
    tableOfContents: [
      'Preface to the Archival Restoration',
      'I. Mediterranean Grove Specimens',
      'II. Highland Lichens & Shade Ferns',
      'III. Medicinal Root Compendium',
      'IV. Index of Latin Binomials',
    ],
    editions: [
      {
        format: 'Cloth Hardcover',
        price: 124,
        stock: 9,
        note: 'Gilt fore-edges, raised spine bands',
      },
      {
        format: 'Signed Slipcase',
        price: 195,
        stock: 4,
        note: 'Presented in blind-stamped linen slipcase',
      },
      {
        format: 'Collector Leather',
        price: 340,
        stock: 2,
        note: 'Hand-gilded emerald morocco leather, 24k edges',
      },
    ],
  },
  {
    id: 'quiet-hours',
    title: 'Hours of the Quiet Moon',
    subtitle: 'Twelve Nocturnes on Reading, Memory, and Solitude',
    author: 'Julian Ashford',
    category: 'Essays',
    year: 2025,
    editionNote: 'New Release · Fine Press',
    featured: true,
    imageUrl: bookQuietHoursImg,
    coverColor: '#362720',
    foilColor: '#CFAF6E',
    motif: 'crescent',
    spineRoman: 'IV',
    isbn: '978-1-914820-24-4',
    pages: 264,
    dimensions: '140 × 216 mm',
    paper: '110gsm Fedrigoni Arena Natural',
    binding: 'Espresso buckram, celestial foil rule stamping',
    language: 'English',
    origin: 'Printed & bound in Edinburgh',
    synopsis:
      'Twelve luminous essays written between midnight and first light across winter seasons. Ashford considers marginalia left by strangers, the sound of rain against leaded windows, and the slow endurance of printed paper.',
    excerpt: {
      chapter: 'Essay III · On Penciled Margins',
      paragraphs: [
        'A secondhand book arrives with its previous weather still tucked between chapters: a dry grass blade from a forgotten July, a train ticket softened along the crease, a vertical bar drawn in soft graphite beside a sentence that once altered a stranger’s mind.',
        'To read in that company is to realize no library is ever wholly silent; it simply lowers its voice to the pitch of thought.',
      ],
    },
    tableOfContents: [
      'I. After the Bells Stop',
      'II. Reading by a Brass Shade',
      'III. On Penciled Margins',
      'IV. The Grammar of Fog',
      'V. Paper That Outlives Its Printer',
      'VI. Turning Out the Lamp',
    ],
    editions: [
      {
        format: 'Cloth Hardcover',
        price: 46,
        stock: 28,
        note: 'Pocket-sized octavo with braided head-bands',
      },
      {
        format: 'Signed Slipcase',
        price: 88,
        stock: 11,
        note: 'Signed by author with letterpress bookplate',
      },
      {
        format: 'Collector Leather',
        price: 175,
        stock: 5,
        note: 'Brown bridle calfskin with marbled endpapers',
      },
    ],
  },
  {
    id: 'letters-on-proportion',
    title: 'Letters on Proportion',
    subtitle: 'Foundations of Classical Civic Rooms and Daylight',
    author: 'Matteo Bellini',
    category: 'Architecture',
    year: 2023,
    editionNote: 'Second Printing',
    featured: false,
    coverColor: '#1F2A38',
    foilColor: '#CBB17A',
    motif: 'column',
    spineRoman: 'V',
    isbn: '978-1-914820-02-2',
    pages: 296,
    dimensions: '170 × 245 mm',
    paper: '120gsm Munken Lynx',
    binding: 'Midnight slate buckram, blind-stamped border',
    language: 'English',
    origin: 'Printed in Verona',
    synopsis:
      'Translated anew from the Venetian correspondence of an architect and glassmaker, these twenty-four letters explore how ceiling height, aperture depth, and limestone tone shape calm public interiors.',
    excerpt: {
      chapter: 'Letter VII · The Height of a Reading Room',
      paragraphs: [
        'Give a room too low a ceiling and conversation bends inward toward grievance; raise it twice its width and the ear forgets the street outside. Daylight requires a wall to soften against before it meets the page.',
      ],
    },
    tableOfContents: [
      'I. On Thresholds and Steps',
      'II. Shadow as a Structural Material',
      'III. Courtyards & Rainwater Basins',
      'IV. The Double-Cube Library',
    ],
    editions: [
      { format: 'Cloth Hardcover', price: 62, stock: 12, note: 'Annotated translation with 24 diagrams' },
      { format: 'Signed Slipcase', price: 118, stock: 4, note: 'Translator-signed numbered edition' },
      { format: 'Collector Leather', price: 220, stock: 2, note: 'Navy morocco binding, gold tooling' },
    ],
  },
  {
    id: 'on-unhurried-thought',
    title: 'On Unhurried Thought',
    subtitle: 'A Treatise on Attention, Craft, and the Quiet Mind',
    author: 'Dr. Hannah Mercer',
    category: 'Philosophy',
    year: 2025,
    editionNote: 'First Edition',
    featured: false,
    coverColor: '#2D2129',
    foilColor: '#D6B882',
    motif: 'prism',
    spineRoman: 'VI',
    isbn: '978-1-914820-27-5',
    pages: 248,
    dimensions: '145 × 220 mm',
    paper: '115gsm Holmen Book Cream',
    binding: 'Plum-umber woven cloth, foil-stamped title',
    language: 'English',
    origin: 'Printed & bound in Cambridge',
    synopsis:
      'Drawing from Stoic notebooks, seventeenth-century commonplace books, and modern cognitive observation, Mercer builds a lucid case for protecting deep, slow inquiry in an impatient century.',
    excerpt: {
      chapter: 'Chapter II · The Geometry of Patience',
      paragraphs: [
        'Urgency borrows the costume of importance, yet nearly every sentence worth keeping arrived only after its author refused to hurry past the first awkward draft.',
      ],
    },
    tableOfContents: [
      'I. The Architecture of Noise',
      'II. The Geometry of Patience',
      'III. Keeping a Commonplace Book',
      'IV. On Changing One’s Mind Slowly',
    ],
    editions: [
      { format: 'Cloth Hardcover', price: 42, stock: 34, note: 'Sewn flat-opening binding' },
      { format: 'Signed Slipcase', price: 82, stock: 9, note: 'Signed with archival bookmark' },
      { format: 'Collector Leather', price: 168, stock: 4, note: 'Aubergine calfskin, blind fillets' },
    ],
  },
  {
    id: 'salt-and-meridian',
    title: 'Salt & Meridian',
    subtitle: 'Chronicles of Maritime Cartographers and Winter Voyages',
    author: 'Thomas Aldridge',
    category: 'Natural History',
    year: 2023,
    editionNote: 'Archival Reprint',
    featured: false,
    coverColor: '#1E3133',
    foilColor: '#D4B678',
    motif: 'compass',
    spineRoman: 'VII',
    isbn: '978-1-914820-15-2',
    pages: 352,
    dimensions: '165 × 240 mm',
    paper: '120gsm Munken Pure',
    binding: 'Deep sea-slate linen, brass compass rose',
    language: 'English',
    origin: 'Printed in Amsterdam',
    synopsis:
      'A richly researched narrative tracing how copper engravers, sextant makers, and hydrographers turned blank stretches of southern ocean into legible ink lines across two centuries.',
    excerpt: {
      chapter: 'Chapter IV · Sounding the Shelf',
      paragraphs: [
        'Before a coastline entered an atlas it existed only as a strip of wet graphite on a deck table, corrected by lead weights hauled hand-over-hand through freezing swell.',
      ],
    },
    tableOfContents: [
      'I. The Sounding Lead',
      'II. Copper Plates of Amsterdam',
      'III. Longitude and Brass Springs',
      'IV. Epilogue: Uncharted Shoals',
    ],
    editions: [
      { format: 'Cloth Hardcover', price: 68, stock: 16, note: 'Two tip-in folded chart reproductions' },
      { format: 'Signed Slipcase', price: 126, stock: 6, note: 'Slipcase with linen map portfolio' },
      { format: 'Collector Leather', price: 245, stock: 2, note: 'Teal calfskin with raised cords' },
    ],
  },
  {
    id: 'winter-correspondence',
    title: 'The Winter Correspondence',
    subtitle: 'A Novel Told in Postscripts, Receipts, and Notebooks',
    author: 'Isabelle Moreau',
    category: 'Fiction',
    year: 2024,
    editionNote: 'Prize Shortlist Edition',
    featured: false,
    coverColor: '#3A231E',
    foilColor: '#D8BA84',
    motif: 'sunburst',
    spineRoman: 'VIII',
    isbn: '978-1-914820-17-6',
    pages: 312,
    dimensions: '148 × 224 mm',
    paper: '105gsm Munken Print White',
    binding: 'Burnt sienna cloth, marbled endpapers',
    language: 'English',
    origin: 'Printed & bound in Lyon',
    synopsis:
      'When two archivists in Lyon and Vienna exchange letters regarding an uncatalogued harpsichord manuscript, their formal footnotes quietly unravel a family secret spanning fifty winters.',
    excerpt: {
      chapter: 'Letter 12 · Vienna, 19 November',
      paragraphs: [
        'Forgive the haste of this blue ink. The snow has covered the courtyard fountain since noon, and between the pages of Folio 48 I found a second signature written in a much younger hand.',
      ],
    },
    tableOfContents: [
      'Part I. Lyon to Vienna',
      'Part II. The Uncatalogued Folio',
      'Part III. Postscripts in January',
      'Part IV. What Remains in the Margin',
    ],
    editions: [
      { format: 'Cloth Hardcover', price: 52, stock: 22, note: 'French-flap endpapers with ribbon' },
      { format: 'Signed Slipcase', price: 96, stock: 8, note: 'Signed by author and translator' },
      { format: 'Collector Leather', price: 190, stock: 3, note: 'Russet leather over bevelled boards' },
    ],
  },
  {
    id: 'ethics-of-keeping',
    title: 'The Ethics of Keeping',
    subtitle: 'On Archives, Libraries, and Stewardship Across Generations',
    author: 'Prof. Arthur Pendelton',
    category: 'Philosophy',
    year: 2022,
    editionNote: 'Collector Reserve',
    featured: false,
    coverColor: '#242923',
    foilColor: '#CBB17A',
    motif: 'laurel',
    spineRoman: 'IX',
    isbn: '978-1-914820-05-3',
    pages: 280,
    dimensions: '150 × 228 mm',
    paper: '120gsm Acid-Free Cotton Blend',
    binding: 'Moss-charcoal buckram, gilt title block',
    language: 'English',
    origin: 'Printed in Oxford',
    synopsis:
      'A thoughtful inquiry into what communities owe the physical record: how curators decide what to repair, what to let age gracefully, and why holding a primary text resists revision.',
    excerpt: {
      chapter: 'Chapter I · Dust as Witness',
      paragraphs: [
        'To preserve an object is not to freeze it out of history, but to grant it the structural dignity needed to survive another conversation with a future reader.',
      ],
    },
    tableOfContents: [
      'I. Dust as Witness',
      'II. Against Erasure',
      'III. Private Shelves & Public Trust',
      'IV. The Long Room',
    ],
    editions: [
      { format: 'Cloth Hardcover', price: 56, stock: 15, note: 'Archival cloth with sewn headband' },
      { format: 'Signed Slipcase', price: 104, stock: 5, note: 'Hand-numbered edition of 150' },
      { format: 'Collector Leather', price: 210, stock: 1, note: 'Dark olive goatskin, gilt top' },
    ],
  },
  {
    id: 'notebooks-from-kyoto',
    title: 'Notebooks from the Timber Room',
    subtitle: 'Essays on Joinery, Paper Mills, and Quiet Craft',
    author: 'Kenji Takahashi',
    category: 'Essays',
    year: 2025,
    editionNote: 'First English Edition',
    featured: false,
    coverColor: '#2A2520',
    foilColor: '#D6BC88',
    motif: 'lattice',
    spineRoman: 'X',
    isbn: '978-1-914820-29-9',
    pages: 224,
    dimensions: '140 × 210 mm',
    paper: '110gsm Takeo Tant Ivory',
    binding: 'Warm charcoal Japanese linen, blind lattice stamp',
    language: 'English',
    origin: 'Bound in Kyoto & Edinburgh',
    synopsis:
      'Dispatches from rural papermaking valleys, cypress joinery workshops, and secondhand book stalls. Each brief chapter studies how humble materials acquire clarity through repetition and restraint.',
    excerpt: {
      chapter: 'Note IV · Kozo Fiber in Cold Water',
      paragraphs: [
        'The finest sheets are lifted in January when the mountain stream bites the wrists. Cold water tightens the fiber, leaving no hurry in the grain and a soft bell-like tone when the dry page turns.',
      ],
    },
    tableOfContents: [
      'I. Cedar Shavings at Dusk',
      'II. Iron Kettles & Quiet Tea',
      'III. Wooden Type Cases',
      'IV. Kozo Fiber in Cold Water',
    ],
    editions: [
      { format: 'Cloth Hardcover', price: 48, stock: 21, note: 'Exposed Smyth-sewn Japanese spine option' },
      { format: 'Signed Slipcase', price: 92, stock: 6, note: 'Includes handmade kozo endleaf sheet' },
      { format: 'Collector Leather', price: 185, stock: 2, note: 'Smoked walnut cloth & leather quarter-binding' },
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Every shipment from Alder & Folio arrives wrapped like a private museum loan. The Botanical Atlas sits permanently open on our studio lectern—its paper weight and ink density are unmatched.',
    name: 'Margaret Hollins',
    role: 'Principal Curator',
    organization: 'Northbridge Architectural Archive',
  },
  {
    id: 't2',
    quote:
      'I consigned fourteen nineteenth-century monographs through their desk in Edinburgh. Valuation took forty-eight hours, every edition was documented transparently, and settlement arrived the week the lot closed.',
    name: 'David Kensington',
    role: 'Private Collector',
    organization: 'Bath Literary Society',
  },
  {
    id: 't3',
    quote:
      'These are books engineered to open flat without cracking a spine. You feel the linen thread and cotton rag the moment you lift one from the table.',
    name: 'Sora Takahashi',
    role: 'Editorial Director',
    organization: 'Kestrel Press, London',
  },
];

export function formatCurrency(amount: number): string {
  return `$${amount.toLocaleString('en-US', {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export function getStartingPrice(book: Book): number {
  return Math.min(...book.editions.map((e) => e.price));
}

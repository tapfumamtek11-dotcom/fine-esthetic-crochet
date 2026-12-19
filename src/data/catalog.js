export const BRAND = {
  name: 'Fine Esthetic Crochet',
  shortName: 'Fine Esthetic',
  tagline: 'Every stitch >>> esthetic',
  subTagline: 'Bespoke Handmade Atelier',
  instagramHandle: '@fine_esthetic_crochet',
  instagramUrl: 'https://www.instagram.com/fine_esthetic_crochet',
  whatsappNumber: '263779143726',
  whatsappDisplay: '077 914 3726',
  locationNote: 'Handcrafted in Harare · Pickup & Courier Available',
  heroImage: '/images/hero-lookbook.jpg',
};

export const ORDER_POLICIES = [
  {
    id: 'quote',
    title: 'Private Quote First',
    detail: 'No payment is taken on this site. Receive your itemized quote and completion schedule on WhatsApp.',
  },
  {
    id: 'deposit',
    title: 'Deposit to Begin Crafting',
    detail: 'Once you approve your quote, crafting begins upon deposit confirmation with the concierge.',
  },
  {
    id: 'delivery',
    title: 'Pickup & Courier',
    detail: 'Collection in Harare or reliable courier delivery arranged to your destination.',
  },
];

export const YARN_COLORS = [
  { id: 'ivory', name: 'Ivory White', hex: '#FAF5EB', border: '#D4C8B8', tone: 'light' },
  { id: 'espresso', name: 'Jet Black', hex: '#1E1A18', border: '#1E1A18', tone: 'dark' },
  { id: 'crimson', name: 'Crimson Red', hex: '#B8293D', border: '#B8293D', tone: 'dark' },
  { id: 'burgundy', name: 'Burgundy Wine', hex: '#6E1E2B', border: '#6E1E2B', tone: 'dark' },
  { id: 'rust', name: 'Burnt Rust', hex: '#C85A32', border: '#C85A32', tone: 'dark' },
  { id: 'mustard', name: 'Mustard Gold', hex: '#DFA42B', border: '#C68E1E', tone: 'light' },
  { id: 'hotpink', name: 'Hot Pink', hex: '#E04785', border: '#E04785', tone: 'dark' },
  { id: 'blush', name: 'Baby Blush', hex: '#F2B8C6', border: '#DB96A8', tone: 'light' },
  { id: 'plum', name: 'Deep Plum', hex: '#4B2349', border: '#4B2349', tone: 'dark' },
  { id: 'emerald', name: 'Emerald Teal', hex: '#1E7A6E', border: '#1E7A6E', tone: 'dark' },
  { id: 'dustyblue', name: 'Dusty Blue', hex: '#6E8296', border: '#6E8296', tone: 'dark' },
  { id: 'sage', name: 'Sage Olive', hex: '#7E8F76', border: '#7E8F76', tone: 'dark' },
];

export const CATEGORIES = ['All', 'Tops', 'Sets', 'Bags', 'Accessories'];

export const SIZE_OPTIONS = ['XS', 'S', 'M', 'L', 'XL', 'Made-to-Measure'];

export const CUSTOM_PIECE_TYPES = [
  'Top / Halter',
  'Two-Piece Set',
  'Dress / Skirt',
  'Handbag / Tote',
  'Accessories / Scrunchies',
  'Other Bespoke Piece',
];

export const TIMELINE_OPTIONS = [
  'Atelier Standard (Normal Pace)',
  'Priority Commission (Within 14 Days)',
  'Express Deadline (Within 7 Days)',
  'Specific Event Date (Specify in Notes)',
];

export const PRODUCTS = [
  {
    id: 'tie-front-set',
    name: 'Tie-Front Top & Skirt Set',
    category: 'Sets',
    badge: 'Signature Set',
    image: '/images/tie-front-set-mannequin.jpg',
    turnaround: '7–12 days',
    description:
      'An architectural tie-front crop paired with a hand-striped skirt. Sculpted to your silhouette with adjustable handmade ties.',
    details: [
      'Hand-crocheted to order in soft breathable yarn',
      'Adjustable tie-front bodice and contoured waistband',
      'Available in standard sizing or made-to-measure',
    ],
    supportsTrimColor: true,
    primaryLabel: 'Primary Yarn',
    trimLabel: 'Skirt Stripe Contrast',
    defaultPrimary: 'ivory',
    defaultTrim: 'burgundy',
    availableColors: ['ivory', 'blush', 'espresso', 'burgundy', 'rust', 'sage', 'dustyblue', 'mustard'],
    sizes: SIZE_OPTIONS,
  },
  {
    id: 'open-mesh-halter',
    name: 'Open-Mesh Contrast Halter',
    category: 'Tops',
    badge: 'Atelier Classic',
    image: '/images/mesh-halter-top.jpg',
    turnaround: '5–8 days',
    description:
      'Airy open-work crochet mesh balanced with a structured solid bust band and crisp contrast piping along the collar and hem.',
    details: [
      'Breathable open-mesh weave with solid bust coverage',
      'Featured in Crimson Trim and Jet Black Band on Instagram',
      'Custom tie length and neckline piping available',
    ],
    supportsTrimColor: true,
    primaryLabel: 'Body & Mesh Yarn',
    trimLabel: 'Neckline & Hem Piping',
    defaultPrimary: 'ivory',
    defaultTrim: 'crimson',
    availableColors: ['ivory', 'espresso', 'crimson', 'emerald', 'hotpink', 'blush', 'mustard', 'dustyblue'],
    sizes: SIZE_OPTIONS,
  },
  {
    id: 'scalloped-plunge-halter',
    name: 'Scalloped Plunge Halter Bralette',
    category: 'Tops',
    badge: 'Sculpted Fit',
    image: '/images/plunge-halter-top.jpg',
    turnaround: '5–8 days',
    description:
      'Contoured plunge silhouette featuring precision horizontal striping and a hand-finished scalloped hem.',
    details: [
      'Structured cups with refined halter ties',
      'Signature two-tone stripe pattern and scalloped bottom edge',
      'Tailored comfortably to your exact bust & band size',
    ],
    supportsTrimColor: true,
    primaryLabel: 'Primary Stripe',
    trimLabel: 'Contrast & Scallop Edge',
    defaultPrimary: 'rust',
    defaultTrim: 'ivory',
    availableColors: ['rust', 'ivory', 'mustard', 'burgundy', 'hotpink', 'blush', 'sage', 'espresso'],
    sizes: SIZE_OPTIONS,
  },
  {
    id: 'fringed-striped-halter',
    name: 'Fringed Striped Halter Top',
    category: 'Tops',
    badge: 'Editorial Piece',
    image: '/images/fringed-halter-top.jpg',
    turnaround: '5–8 days',
    description:
      'Two-tone linear crochet halter finished with individually knotted artisan fringe for fluid movement and texture.',
    details: [
      'High-contrast two-tone striped knit construction',
      'Hand-knotted full-hem fringe cut to desired length',
      'Adjustable neck and back lace-up closure',
    ],
    supportsTrimColor: true,
    primaryLabel: 'Primary Stripe',
    trimLabel: 'Contrast & Fringe',
    defaultPrimary: 'hotpink',
    defaultTrim: 'blush',
    availableColors: ['hotpink', 'blush', 'ivory', 'crimson', 'emerald', 'plum', 'mustard', 'espresso'],
    sizes: SIZE_OPTIONS,
  },
  {
    id: 'collared-vneck-halter',
    name: 'Collared V-Neck Halter Crop',
    category: 'Tops',
    badge: 'Tailored Knit',
    image: '/images/collared-halter-top.jpg',
    turnaround: '5–9 days',
    description:
      'Dense, fine-gauge ribbed crochet halter crowned with a structured lapel collar and elongated V-neckline.',
    details: [
      'Dense vertical ribbing holds a crisp tailored shape',
      'Classic folded collar with open halter back',
      'Single-shade minimalism or custom contrast collar on request',
    ],
    supportsTrimColor: false,
    primaryLabel: 'Yarn Shade',
    defaultPrimary: 'mustard',
    availableColors: ['mustard', 'ivory', 'espresso', 'burgundy', 'sage', 'dustyblue', 'rust', 'blush'],
    sizes: SIZE_OPTIONS,
  },
  {
    id: 'fringed-artisan-tote',
    name: 'Fringed Artisan Tote Bag',
    category: 'Bags',
    badge: 'Statement Bag',
    image: '/images/fringed-handbag.jpg',
    turnaround: '6–10 days',
    description:
      'Structured hand-crocheted carryall with braided shoulder handles and cascading layered fringe along the base.',
    details: [
      'Firm stitch density built to carry daily essentials',
      'Reinforced braided crochet handles',
      'Color-blocked body and fringe customized to your palette',
    ],
    supportsTrimColor: true,
    primaryLabel: 'Body Yarn',
    trimLabel: 'Fringe & Handle Accent',
    defaultPrimary: 'plum',
    defaultTrim: 'emerald',
    availableColors: ['plum', 'emerald', 'ivory', 'espresso', 'rust', 'mustard', 'burgundy', 'dustyblue'],
    sizes: ['Standard Tote', 'Petite Tote', 'Weekender'],
  },
  {
    id: 'scrunchies-headbands-duo',
    name: 'Ruffled Scrunchies & Ribbed Headbands',
    category: 'Accessories',
    badge: 'Finishing Touches',
    image: '/images/scrunchies-headbands.jpg',
    turnaround: '3–5 days',
    description:
      'Plush ruffled crochet scrunchies and cozy ribbed headbands crafted in small batches—order solo or as a curated matching suite.',
    details: [
      'Gentle on hair with secure elastic core',
      'Available individually or matched to any top or set',
      'Quick turnaround ideal for gifting',
    ],
    supportsTrimColor: true,
    primaryLabel: 'Primary Shade',
    trimLabel: 'Contrast / Ribbed Shade',
    defaultPrimary: 'blush',
    defaultTrim: 'mustard',
    availableColors: ['blush', 'ivory', 'mustard', 'espresso', 'crimson', 'hotpink', 'dustyblue', 'sage', 'plum'],
    sizes: ['Curated Trio', 'Single Headband', 'Single Scrunchie', '5-Piece Suite'],
  },
];

export function getColorById(colorId) {
  return YARN_COLORS.find((c) => c.id === colorId) || YARN_COLORS[0];
}

/**
 * Product packs. Module-level constant — hoisted (server-hoist-static-io).
 * When a CMS is wired in, this file becomes the fallback seed.
 */
export const PACKS = [
  {
    id: 'school',
    name: 'Starter School Pack',
    badge: 'Best for school',
    flagTone: 'default',
    bg: 'yellow',
    price: '14.99',
    description: '60 stick-on labels, 30 iron-ons, 12 shoe tags. Enough for a full primary year.',
    items: ['60 × Stick-on labels', '30 × Iron-on name tags', '12 × Shoe labels'],
  },
  {
    id: 'nursery',
    name: 'Nursery Essentials',
    badge: 'Most loved',
    flagTone: 'pop',
    bg: 'sky',
    price: '9.99',
    description: 'Soft, baby-safe stickers perfect for bottles, dummies and tiny hands. Phthalate-free.',
    items: ['40 × Mini stick-on labels', '20 × Bottle wraps', '1 × Personalised bookmark'],
  },
  {
    id: 'iron-on',
    name: 'Iron-On Pack',
    badge: 'For clothes',
    flagTone: 'default',
    bg: 'lemon',
    price: '12.99',
    description: 'Pre-cut iron-on labels for uniforms, PE kits, socks and hats. Applies in 12 seconds.',
    items: ['80 × Iron-on labels', '2 × Application sheets', 'Care instructions EN & MT'],
  },
  {
    id: 'camp',
    name: 'Camp Adventure',
    badge: 'For summer',
    flagTone: 'default',
    bg: 'coral',
    price: '17.99',
    description: 'Built for summer camps in Gozo and beyond. Includes luggage tags and swim labels.',
    items: ['50 × Stick-on labels', '2 × Luggage tags', '10 × Swim-safe labels'],
  },
];

/**
 * "Perfect for" category grid. Emoji intentionally used as visual
 * shorthand; the design treats them as typographic marks.
 */
export const FITS = [
  { emoji: '👕', name: 'School uniforms',  hint: 'Iron-on, soft finish',  bg: 'yellow' },
  { emoji: '🍼', name: 'Water bottles',    hint: 'Wrap-around stickers',  bg: 'sky'    },
  { emoji: '🍱', name: 'Lunchboxes',       hint: 'Dishwasher safe',       bg: 'blush'  },
  { emoji: '🎒', name: 'Backpacks',        hint: 'Big bold names',        bg: 'lemon'  },
  { emoji: '👟', name: 'Shoes',            hint: 'Shoe-specific shape',   bg: 'sage'   },
  { emoji: '📚', name: 'Books',            hint: 'Personalised bookmarks',bg: 'cream'  },
  { emoji: '🏕️', name: 'Camp gear',       hint: 'Luggage & swim tags',   bg: 'coral'  },
  { emoji: '🧸', name: 'Favourite toys',   hint: 'Soft, safe adhesive',   bg: 'ink'    },
];

/**
 * Letter-from-parents reviews. Lead = featured big pull-quote.
 */
export const REVIEWS = [
  {
    lead: true,
    stars: 5,
    quote: "Perfect for my son's nursery bag. The labels survived every wash, every lunchbox, every puddle. Honestly, the only thing in our house that's still going strong.",
    name: 'Sarah',
    place: 'Sliema',
    role: 'mum of Theo, 3',
    initial: 'S',
    initialBg: '#FFD4D4',
  },
  {
    lead: false,
    stars: 5,
    quote: "Loved the cute icons. My daughter can finally spot her bottle in the kindergarten sea of sippy cups.",
    name: 'Mark',
    place: 'Birkirkara',
    role: 'dad of Mia, 5',
    initial: 'M',
    initialBg: '#A8D8E8',
  },
  {
    lead: false,
    stars: 5,
    quote: "Fast delivery to Mosta and the quality is beautiful. Already ordered a second pack for grandma's house.",
    name: 'Elena',
    place: 'Mosta',
    role: 'mum of Lara, 7',
    initial: 'E',
    initialBg: '#F5E89B',
  },
];

export const COLOPHON = ['Malta Today', 'Parent & Co.', 'Isle FM', 'Sunday Circle'];

/**
 * FAQ entries. Numbering is automatic via index.
 */
export const FAQS = [
  {
    q: 'Are the labels really waterproof?',
    a: 'Yes. Our stick-on labels are tested for over 60 dishwasher cycles and constant contact with water, juice and sand. The print never fades and the edges never lift.',
  },
  {
    q: 'Do you deliver across Malta and Gozo?',
    a: 'We deliver island-wide, including Gozo and Comino. Standard delivery is 2–3 working days, express is 24h across Malta. Free delivery on orders over €25.',
  },
  {
    q: 'Can I use them on clothes?',
    a: 'Our iron-on labels are designed exactly for that. Apply with a hot iron for 12 seconds and they fuse permanently onto cotton, polyester and most school-uniform fabrics.',
  },
  {
    q: 'How long does delivery take?',
    a: 'Once you approve your design, we print and pack within 24h. Most orders arrive in 2 working days anywhere in Malta, 3 days for Gozo.',
  },
  {
    q: 'Can I order labels for siblings?',
    a: 'Absolutely. Add as many names as you like in the configurator. Each sibling gets a unique colour and icon so nobody fights over the right bottle.',
  },
];

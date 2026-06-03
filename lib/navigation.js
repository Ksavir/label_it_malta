/**
 * Navigation links used by the masthead, mobile nav, and footer.
 * Single source of truth (server-hoist-static-io pattern).
 */
export const NAV_LINKS = [
  { href: '#why', label: 'Why' },
  { href: '#how', label: 'How' },
  { href: '#shop', label: 'Shop' },
  { href: '#try', label: 'Try' },
  { href: '#letters', label: 'Letters' },
  { href: '#faq', label: 'FAQ' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Shop',
    links: [
      { href: '#shop', label: 'School pack' },
      { href: '#shop', label: 'Nursery pack' },
      { href: '#shop', label: 'Iron-on pack' },
      { href: '#shop', label: 'Camp pack' },
    ],
  },
  {
    title: 'Help',
    links: [
      { href: '#faq', label: 'FAQ' },
      { href: '#', label: 'Delivery' },
      { href: '#', label: 'Returns' },
      { href: '#', label: 'Contact' },
    ],
  },
  {
    title: 'Follow',
    links: [
      { href: '#', label: 'Instagram' },
      { href: '#', label: 'Facebook' },
      { href: '#', label: 'TikTok' },
      { href: 'mailto:hello@labelit.mt', label: 'hello@labelit.mt' },
    ],
  },
];

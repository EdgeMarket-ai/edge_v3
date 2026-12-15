import { ROUTES } from "./routes";

// Hamburger menu (components/layout/HamburgerMenu.jsx), the same drawer on every
// screen size. `icon` is a key of MENU_ICONS in HamburgerMenu.jsx; a key with no
// icon there yet keeps an empty slot of the same size until its SVG is added.
// Links starting with "http" open in a new tab and show the external-link icon.

// Placeholder addresses until the real accounts and contract pages are known
const EXTERNAL_LINKS = {
  bscScan: "https://bscscan.com",
  youtube: "https://www.youtube.com",
  x: "https://x.com",
  telegram: "https://t.me",
  linkedin: "https://www.linkedin.com",
  instagram: "https://www.instagram.com",
  github: "https://github.com",
};

export const MENU_COPY = {
  label: "Site menu",
  tagline: "Truth Validation Layer",
  socialLabel: "Edge Market elsewhere",
  newTabLabel: "(opens in a new tab)",
  // Bottom of the drawer. The year is fixed text (update it each January).
  copyright: "Copyright © EdgeMarket.ai 2026",
};

export const MENU_SECTIONS = [
  {
    title: "Legal & Support",
    icon: "shield",
    links: [
      { label: "Terms of Use", href: ROUTES.terms, icon: "document" },
      { label: "Privacy Policy", href: ROUTES.privacy, icon: "lock" },
      { label: "Risk Disclosure", href: ROUTES.riskDisclosure, icon: "warning" },
      { label: "DAO", href: ROUTES.dao, icon: "people" },
      { label: "Contact", href: ROUTES.contact, icon: "mail" },
    ],
  },
  {
    title: "Developers",
    icon: "code",
    links: [
      { label: "Smart Contracts", href: ROUTES.smartContracts, icon: "cube" },
      { label: "Audit Report", href: ROUTES.auditReport, icon: "shieldCheck" },
      { label: "BSC Scan", href: EXTERNAL_LINKS.bscScan, icon: "externalLink" },
    ],
  },
  {
    title: "Bots",
    icon: "robot",
    links: [
      { label: "Predict", href: ROUTES.predictBot, icon: "lightning" },
      { label: "Validate", href: ROUTES.validateBot, icon: "layers" },
      { label: "Vote", href: ROUTES.voteBot, icon: "checkbox" },
    ],
  },
  {
    title: "Protocol",
    icon: "layers",
    links: [
      { label: "Whitepaper", href: ROUTES.whitepaper, icon: "document" },
      { label: "Litepaper", href: ROUTES.litepaper, icon: "document" },
      { label: "One Pager", href: ROUTES.onePager, icon: "copy" },
      { label: "Protocol Economy", href: ROUTES.protocolEconomy, icon: "layers" },
    ],
  },
];

export const MENU_SOCIAL_LINKS = [
  { label: "YouTube", href: EXTERNAL_LINKS.youtube, icon: "youtube" },
  { label: "X", href: EXTERNAL_LINKS.x, icon: "x" },
  { label: "Telegram", href: EXTERNAL_LINKS.telegram, icon: "telegram" },
  { label: "LinkedIn", href: EXTERNAL_LINKS.linkedin, icon: "linkedin" },
  { label: "Instagram", href: EXTERNAL_LINKS.instagram, icon: "instagram" },
  { label: "GitHub", href: EXTERNAL_LINKS.github, icon: "github" },
  { label: "Network Status", href: ROUTES.status, icon: "pulse" },
];

export const MENU_TOUR_LINK = { label: "Take a Tour", href: ROUTES.tour, icon: "help" };

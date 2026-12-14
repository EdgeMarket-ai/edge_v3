// Mock data until the markets API exists.
// `endsAt` is an ISO date so markets can be sorted; the card formats it ("13 Nov").
export const MARKETS = [
  {
    id: "egypt-malawi",
    title: "Egypt vs Malawi",
    question: "Egypt vs Malawi who will win?",
    category: "sports",
    image: "/images/markets/egypt-malawi.png",
    participants: 5,
    createdAt: "2026-11-01",
    endsAt: "2026-11-13",
    options: [
      { id: "egypt", label: "Egypt", tone: "home" },
      { id: "draw", label: "Draw", tone: "draw" },
      { id: "malawi", label: "Malawi", tone: "away" },
    ],
  },
  {
    id: "scotland-north-macedonia",
    title: "Scotland vs North Macedonia",
    question: "Scotland vs North Macedonia who will win?",
    category: "sports",
    image: "/images/markets/scotland-north-macedonia.png",
    participants: 5,
    createdAt: "2026-11-02",
    endsAt: "2026-11-13",
    options: [
      { id: "scotland", label: "Scotland", tone: "home" },
      { id: "draw", label: "Draw", tone: "draw" },
      { id: "north-macedonia", label: "N. Macedonia", tone: "away" },
    ],
  },
  {
    id: "serbia-germany",
    title: "Serbia vs Germany",
    question: "Serbia vs Germany who will win?",
    category: "sports",
    image: "/images/markets/serbia-germany.png",
    participants: 5,
    createdAt: "2026-11-03",
    endsAt: "2026-11-13",
    options: [
      { id: "serbia", label: "Serbia", tone: "home" },
      { id: "draw", label: "Draw", tone: "draw" },
      { id: "germany", label: "Germany", tone: "away" },
    ],
  },
];

export const ACTIVE_MARKETS_COUNT = 39800;

export const SORT_OPTIONS = [
  { id: "ending-soon", label: "Ending Soon" },
  { id: "most-participants", label: "Most Participants" },
  { id: "newest", label: "Newest" },
];

export const DEFAULT_SORT = SORT_OPTIONS[0].id;

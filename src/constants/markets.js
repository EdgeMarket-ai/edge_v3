// Mock data until the markets API exists.
// `endsAt` is an ISO date so markets can be sorted; the card formats it ("13 Nov").
// `bannerShowsDetails`: the image is a designed banner that already shows the teams,
// crests, league and date, so the card draws only the ACTIVE and chain badges on it.
export const MARKETS = [
  {
    id: "egypt-malawi",
    title: "Egypt vs Malawi",
    homeTeam: "Egypt",
    awayTeam: "Malawi",
    league: "AFCON",
    dateLabel: "NOVEMBER 13",
    question: "Egypt vs Malawi who will win?",
    category: "sports",
    image: "/images/markets/Banner.png",
    bannerShowsDetails: true,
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
    homeTeam: "Scotland",
    awayTeam: "North Macedonia",
    league: "UEFA NATIONS LEAGUE",
    dateLabel: "NOVEMBER 13",
    question: "Scotland vs North Macedonia who will win?",
    category: "sports",
    image: "/images/markets/Banner2.png",
    bannerShowsDetails: true,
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
    homeTeam: "Serbia",
    awayTeam: "Germany",
    league: "UEFA NATIONS LEAGUE",
    dateLabel: "NOVEMBER 13",
    question: "Serbia vs Germany who will win?",
    category: "sports",
    image: "/images/markets/Banner3.png",
    bannerShowsDetails: true,
    participants: 5,
    createdAt: "2026-11-03",
    endsAt: "2026-11-13",
    options: [
      { id: "serbia", label: "Serbia", tone: "home" },
      { id: "draw", label: "Draw", tone: "draw" },
      { id: "germany", label: "Germany", tone: "away" },
    ],
  }
];

export const ACTIVE_MARKETS_COUNT = 39800;

export const SORT_OPTIONS = [
  { id: "ending-soon", label: "Ending Soon" },
  { id: "most-participants", label: "Most Participants" },
  { id: "newest", label: "Newest" },
];

export const DEFAULT_SORT = SORT_OPTIONS[0].id;

export const MARKET_OPTION_STYLES = {
  home: {
    idle: "border-orange pill-orange",
    selected: "border-orange pill-orange-active",
  },
  draw: {
    idle: "border-blue pill-blue",
    selected: "border-blue pill-blue-active brightness-110",
  },
  away: {
    idle: "border-purple pill-purple",
    selected: "border-purple pill-purple-active brightness-110",
  },
};

export const MARKET_CAROUSEL_BREAKPOINTS = {
  560: { slidesPerView: 1.25, spaceBetween: 16 },
  768: { slidesPerView: 1.5, spaceBetween: 18 },
  1024: { slidesPerView: 2, spaceBetween: 20 },
  1360: { slidesPerView: 3, spaceBetween: 20 },
};

export const MARKET_SWIPER_PAGINATION = {
  bulletClass: "market-dot",
  bulletActiveClass: "market-dot-active",
};

export const FILTER_BAR_COPY = {
  categoriesLabel: "Categories",
  categoriesMenuLabel: "Filter by category",
  createMarketLabel: "Create Market",
  shuffleLabel: "Shuffle markets",
  searchSrLabel: "Search markets",
  searchPlaceholder: "Search markets, categories, teams...",
  activeMarketsLabel: "Active Markets",
  sortMenuLabel: "Sort markets",
  // Below md (mobile design)
  activeMarketsMobileLabel: "Active Markets:",
  closeSearchLabel: "Close search",
};

export const MARKET_CARD_COPY = {
  activeBadge: "ACTIVE",
  activeBadgeTitle: "Market is active and open for predictions",
  liveOnPrefix: "Live on",
  chainName: "BNB CHAIN",
  chainBadgeTitle: "Click to toggle BNB Chain status",
  chainVerifiedText: "BNB CHAIN · LIVE",
  vsLabel: "vs",
  participantsLabel: "Participants",
  marketEndsLabel: "Market Ends:",
  pickOutcomeHint: "Pick an outcome first.",
  predictNowLabel: "Predict Now",
  predictedPrefix: "Predicted:",
  changePredictionLabel: "Change prediction",
  // Mobile card: "Earn +5 SIGNAL for a correct prediction"
  earnPrefix: "Earn",
  earnReward: "+5 SIGNAL",
  earnSuffix: "for a correct prediction",
};

export const MARKETS_EMPTY_COPY = {
  message: "No markets match the selected filter.",
  resetLabel: "Reset filters",
};

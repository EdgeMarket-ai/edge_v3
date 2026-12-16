// Validations page (app/(public)/validate/page.js). Stand-in data until the
// validation API exists; search, category and sort will then come from the API.

export const VALIDATIONS_COPY = {
  brandStart: "Edge",
  brandEnd: "Market",
  activeBadge: "ACTIVE",
  vsLabel: "vs",
  validatorsLabel: "Validators",
  rewardsLabel: "Validator Rewards",
  convictionSuffix: "CONVICTION",
  convictionInfo: "Conviction: how strongly validators agree on the outcome",
  validateLabel: "VALIDATE OUTCOME",
  categoriesLabel: "Categories",
  sortLabel: "Sort by",
  searchLabel: "Search validations",
  searchPlaceholder: "Search events, markets, categories...",
  emptyMessage: "No validations match your search.",
};

export const VALIDATION_TABS = [
  { id: "truth", label: "Validate Truth" },
  { id: "history", label: "Validation History" },
];

export const VALIDATION_SORT_OPTIONS = [
  { id: "newest", label: "Newest" },
  { id: "validators", label: "Most Validators" },
  { id: "rewards", label: "Highest Rewards" },
];

export const DEFAULT_VALIDATION_SORT = VALIDATION_SORT_OPTIONS[0].id;

// The large card at the top
export const FEATURED_VALIDATION = {
  id: "nigeria-next-match",
  category: "sports",
  image: "/images/categories/football.png",
  imageAlt: "Football in a floodlit stadium",
  titleLead: "Will the Nigerian Super Eagles",
  titleHighlight: "Win Their Next Match?",
  question: "Did the Nigerian Super Eagles win their next match on November 13 2026?",
  outcomes: [
    { id: "yes", label: "Yes", share: 0 },
    { id: "no", label: "No", share: 0 },
  ],
  validators: 0,
  rewards: 8.19,
  conviction: 0,
  createdAt: "2026-11-10",
};

// The row of cards below it (photos without text: the title, league and team
// emblems are drawn on top)
export const VALIDATIONS = [
  {
    id: "scotland-north-macedonia",
    category: "sports",
    image: "/images/markets/Generated-Image-3.png",
    homeTeam: "Scotland",
    awayTeam: "North Macedonia",
    league: "UEFA NATIONS LEAGUE",
    validators: 4,
    rewards: 6.5,
    createdAt: "2026-11-09",
  },
  {
    id: "serbia-germany",
    category: "sports",
    image: "/images/markets/Generated-Image-2.png",
    homeTeam: "Serbia",
    awayTeam: "Germany",
    league: "UEFA NATIONS LEAGUE",
    validators: 7,
    rewards: 5.2,
    createdAt: "2026-11-08",
  },
  {
    id: "slovenia-switzerland",
    category: "sports",
    image: "/images/markets/Generated-Image-1.png",
    homeTeam: "Slovenia",
    awayTeam: "Switzerland",
    league: "UEFA NATIONS LEAGUE",
    validators: 2,
    rewards: 7.9,
    createdAt: "2026-11-07",
  },
];

// Page title and subtitle per tab
export const VALIDATION_TAB_HEADINGS = {
  truth: { title: "Validations", subtitle: "Validate market outcomes, earn rewards and build your credibility." },
  history: { title: "Validation History", subtitle: "Review your past validations, track results and SIGNAL rewards." },
};

// Validation History tab (ValidationHistory.jsx). Stand-in data until the
// validation history API exists; filtering, sorting and paging will then come
// from the API.
export const VALIDATION_HISTORY_COPY = {
  totalLabel: "Total Validations",
  correctLabel: "Correct",
  incorrectLabel: "Incorrect",
  pendingLabel: "Pending",
  accuracyLabel: "Validation Accuracy",
  sortLabel: "Sort by",
  searchLabel: "Search validation history",
  searchPlaceholder: "Search events, markets...",
  noReward: "--",
  emptyMessage: "No validations match this filter.",
  pagesLabel: "Validation history pages",
  previousPageLabel: "Previous page",
  nextPageLabel: "Next page",
};

export const VALIDATION_HISTORY_COLUMNS = {
  event: "Event / Market",
  validation: "Your Validation",
  result: "Result",
  reward: "SIGNAL Reward",
  date: "Validated On",
};

export const VALIDATION_RESULT_LABELS = {
  pending: "Pending",
  correct: "Correct",
  incorrect: "Incorrect",
};

// Status filter pills; counts come from VALIDATION_HISTORY_STATS
export const VALIDATION_HISTORY_FILTERS = [
  { id: "all", label: "All" },
  { id: "pending", label: "Pending" },
  { id: "correct", label: "Correct" },
  { id: "incorrect", label: "Incorrect" },
];

export const VALIDATION_HISTORY_SORT_OPTIONS = [
  { id: "recent", label: "Most Recent" },
  { id: "oldest", label: "Oldest" },
  { id: "reward", label: "Highest Reward" },
];

// Totals across all of the visitor's validations (not just this page of rows)
export const VALIDATION_HISTORY_STATS = { total: 12, correct: 8, incorrect: 1, pending: 3 };

export const VALIDATION_HISTORY_PAGES = 4;

export const VALIDATION_HISTORY = [
  { id: "egypt-malawi", image: "/images/markets/Generated-Image-1.png", league: "AFCON", title: "Egypt vs Malawi", validation: "Yes", result: "pending", reward: null, validatedAt: "2026-11-13T14:32", validatedLabel: "Nov 13, 2026 – 14:32" },
  { id: "scotland-north-macedonia", image: "/images/markets/Generated-Image-3.png", league: "UEFA", title: "Scotland vs North Macedonia", validation: "Yes", result: "correct", reward: 5, validatedAt: "2026-11-12T20:11", validatedLabel: "Nov 12, 2026 – 20:11" },
  { id: "serbia-germany", image: "/images/markets/Generated-Image-2.png", league: "UEFA", title: "Serbia vs Germany", validation: "No", result: "correct", reward: 5, validatedAt: "2026-11-11T18:47", validatedLabel: "Nov 11, 2026 – 18:47" },
  { id: "slovenia-switzerland", image: "/images/markets/Generated-Image-3.png", league: "UEFA", title: "Slovenia vs Switzerland", validation: "Yes", result: "incorrect", reward: 0, validatedAt: "2026-11-10T16:22", validatedLabel: "Nov 10, 2026 – 16:22" },
];

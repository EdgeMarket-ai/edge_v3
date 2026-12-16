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

const FOOTBALL_IMAGE = "/images/categories/football.png";

// The large card at the top
export const FEATURED_VALIDATION = {
  id: "nigeria-next-match",
  category: "sports",
  image: FOOTBALL_IMAGE,
  imageAlt: "Football in a floodlit stadium",
  titleLead: "Will the Nigerian Super Eagles",
  titleHighlight: "Win Their Next Match?",
  question: "Did the Nigerian Super Eagles win their next match on November 13, 2026?",
  league: "AFCON",
  eventDate: "2026-11-13",
  // `tone` colours the outcome on the Validate Outcome page (MARKET_OPTION_STYLES);
  // `validations` is how many validators picked it; `consensus` is its share (%)
  // of all validations, shown as a ring on the Chart tab
  outcomes: [
    { id: "yes", label: "Yes", share: 0, tone: "home", validations: 0, consensus: 72 },
    { id: "no", label: "No", share: 0, tone: "away", validations: 0, consensus: 28 },
  ],
  validators: 0,
  rewards: 8.19,
  conviction: 0,
  createdAt: "2026-11-10",
};

// Home / Draw / Away for a match (coloured orange / blue / purple)
function matchOutcomes(homeTeam, awayTeam) {
  return [
    { id: "home", label: homeTeam, tone: "home", validations: 0, consensus: 48 },
    { id: "draw", label: "Draw", tone: "draw", validations: 0, consensus: 22 },
    { id: "away", label: awayTeam, tone: "away", validations: 0, consensus: 30 },
  ];
}

// The row of cards below it (photos without text: the title, league and team
// emblems are drawn on top)
export const VALIDATIONS = [
  {
    id: "scotland-north-macedonia",
    category: "sports",
    image: FOOTBALL_IMAGE,
    homeTeam: "Scotland",
    awayTeam: "North Macedonia",
    league: "UEFA NATIONS LEAGUE",
    eventDate: "2026-11-13",
    outcomes: matchOutcomes("Scotland", "North Macedonia"),
    validators: 4,
    rewards: 6.5,
    createdAt: "2026-11-09",
  },
  {
    id: "serbia-germany",
    category: "sports",
    image: FOOTBALL_IMAGE,
    homeTeam: "Serbia",
    awayTeam: "Germany",
    league: "UEFA NATIONS LEAGUE",
    eventDate: "2026-11-13",
    outcomes: matchOutcomes("Serbia", "Germany"),
    validators: 7,
    rewards: 5.2,
    createdAt: "2026-11-08",
  },
  {
    id: "slovenia-switzerland",
    category: "sports",
    image: FOOTBALL_IMAGE,
    homeTeam: "Slovenia",
    awayTeam: "Switzerland",
    league: "UEFA NATIONS LEAGUE",
    eventDate: "2026-11-13",
    outcomes: matchOutcomes("Slovenia", "Switzerland"),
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

// Validate Outcome page (app/(public)/validate/[id]/page.js), opened from a
// validation's VALIDATE OUTCOME button or card. Stand-in data until the API exists.
export const ALL_VALIDATIONS = [FEATURED_VALIDATION, ...VALIDATIONS];

// Each market closes after this many validations; a correct one earns the reward
export const VALIDATION_LIMIT = 50;
export const VALIDATION_REWARD = 5;

export const OUTCOME_COPY = {
  backLabel: "Back",
  title: "Validate Outcome",
  subtitle: "Verify the real outcome and earn validator rewards.",
  matchQuestionLead: "Who won",
  matchQuestionOn: "on",
  mobileMatchQuestion: "Who won?",
  rewardLabel: "Validator Reward:",
  rewardSuffix: "SIGNAL",
  rewardNote: "(for a correct validation)",
  validationsLabel: "Validations:",
  validationsNote: "(per market)",
  outcomeValidationsLabel: "Validations",
  validatorsLabel: "Validators:",
  truthLabel: "Truth Validations:",
  validateLabel: "VALIDATE",
  selectedLabel: "SELECTED",
  confirmLabel: "CONFIRM",
  confirmedLabel: "CONFIRMED",
  mobileValidateLabel: "Validate Outcome",
  validatedPrefix: "Validated:",
  pickHint: "Pick an outcome first.",
  eventDateLabel: "Event Date:",
  previousLabel: "Previous Market",
  nextLabel: "Next Market",
  previousArrowLabel: "Previous validation",
  nextArrowLabel: "Next validation",
  dotsLabel: "Validations",
  dotLabel: "Go to validation",
  validationsTab: "Validations",
  mobileValidationsTab: "Validate",
  chartTab: "Chart",
  statsTab: "Validation Stats",
  consensusSuffix: "Consensus",
  statsTotal: "Total Validations",
  statsYours: "Your Validations",
  statsCorrect: "Correct Validations",
  statsIncorrect: "Incorrect Validations",
  statsPending: "Pending Validations",
  statsAccuracy: "Your Accuracy",
  statsRewards: "Your Rewards",
  statsPool: "Total Market Pool",
  statsValidators: "Validators",
  chartTitle: "Outcome Probability (Consensus)",
  chartInfo: "Each outcome's share of validations over the last week",
  chartLabel: "Outcome probability over the last week",
  chartDayHeader: "Day",
  chartValidations: "Validations",
  chartReward: "Validator Reward",
  chartRewardNote: "(for correct validation)",
  chartPerMarket: "Total per Market",
  chartAdversarial: "Adversarial Consensus",
  marketInfoTitle: "Market Info",
  infoEventDate: "Event Date",
  infoCategory: "Category",
  infoTotal: "Total Validations",
  infoReward: "Reward (Correct)",
  categoryName: "Sports",
  categorySeparator: "•",
};

// Chart tab totals (the same stand-in for every validation until the API exists)
export const OUTCOME_STATS = {
  total: 18427,
  yours: 12,
  correct: 8,
  incorrect: 1,
  pending: 3,
  accuracy: 89,
  rewards: 40,
  pool: 250,
  validators: 5832,
  perMarket: 50,
  adversarial: 0,
};

// Chart tab: each outcome's consensus (%) on each day, ending at its `consensus`
export const OUTCOME_TREND_DAYS = [
  "2026-11-07",
  "2026-11-08",
  "2026-11-09",
  "2026-11-10",
  "2026-11-11",
  "2026-11-12",
  "2026-11-13",
];

export const OUTCOME_TRENDS = {
  yes: [42, 48, 55, 52, 57, 58, 72],
  no: [40, 30, 22, 24, 19, 21, 28],
  home: [30, 35, 40, 42, 44, 46, 48],
  draw: [30, 28, 25, 24, 23, 22, 22],
  away: [40, 37, 35, 34, 33, 32, 30],
};

export const OUTCOME_CHART_TICKS = [0, 20, 40, 60, 80, 100];

// Number format for the stats ("18,427")
export const OUTCOME_STATS_LOCALE = "en-US";

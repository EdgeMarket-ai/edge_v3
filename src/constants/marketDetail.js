// "Place Your Prediction" page (app/(public)/predict/[id]/page.js), opened from a
// market card's Predict Now button.

export const MARKET_DETAIL_COPY = {
  backLabel: "Back",
  title: "Place Your Prediction",
  subtitle: "Choose the outcome for this event.",
  historyTab: "History",
  analyticsTab: "Analytics",
  eventDateLabel: "Event Date:",
  question: "Which team will win?",
  correctLabel: "Correct Prediction:",
  correctReward: "+5 SIGNAL",
  incorrectLabel: "Incorrect Prediction:",
  incorrectReward: "+0 SIGNAL",
  placeLabel: "Place Prediction",
  placedPrefix: "Predicted:",
  changeLabel: "Change prediction",
  pickHint: "Pick an outcome first.",
  previousLabel: "Previous Market",
  nextLabel: "Next Market",
  historyTitle: "User History",
  pagesLabel: "User history pages",
  previousPageLabel: "Previous page",
  nextPageLabel: "Next page",
};

export const USER_HISTORY_COLUMNS = {
  userId: "User ID",
  date: "Date (UTC)",
  market: "Market",
  prediction: "Prediction",
  result: "Result",
  signal: "SIGNAL",
};

export const USER_HISTORY_RESULTS = {
  correct: "Correct",
  incorrect: "Incorrect",
};

// Border (and fill) of the "Your Prediction" pill, per row `tone`
export const USER_HISTORY_PICK_STYLES = {
  blue: "border-blue",
  purple: "border-purple-tile bg-purple-glow/70",
  teal: "border-teal",
};

// Stand-in rows until the history API exists: one page of results, with a pager
// showing USER_HISTORY_PAGES pages (search, sort and paging will come from the API)
export const USER_HISTORY = [
  {
    id: "h1",
    userId: "USR-82941",
    date: "08 Nov 16:20",
    market: "Argentina vs Brazil",
    prediction: "Brazil",
    tone: "blue",
    result: "correct",
    signal: 5,
  },
  {
    id: "h2",
    userId: "USR-19375",
    date: "07 Nov 21:05",
    market: "USA vs Mexico",
    prediction: "USA",
    tone: "blue",
    result: "incorrect",
    signal: 0,
  },
  {
    id: "h3",
    userId: "USR-57208",
    date: "06 Nov 18:31",
    market: "France vs Italy",
    prediction: "Draw",
    tone: "purple",
    result: "correct",
    signal: 5,
  },
  {
    id: "h4",
    userId: "USR-64092",
    date: "05 Nov 14:17",
    market: "Germany vs Spain",
    prediction: "Spain",
    tone: "teal",
    result: "correct",
    signal: 5,
  },
];

export const USER_HISTORY_PAGES = 10;

// Analytics tab (MarketAnalytics.jsx): each outcome's share of predictions over the
// last 24 hours, one point every 2 hours ending now, and the SIGNAL behind it. Keys
// are the outcomes' `tone`s. Stand-in values until the analytics API exists; at
// every point the three shares add up to 100.
export const MARKET_ANALYTICS = {
  stepHours: 2,
  series: {
    home: [52, 53, 51, 50, 49, 48, 47, 45, 44, 43, 41, 40, 40],
    away: [36, 35, 36, 37, 37, 37, 37, 38, 38, 38, 40, 40, 40],
    draw: [12, 12, 13, 13, 14, 15, 16, 17, 18, 19, 19, 20, 20],
  },
  signal: { home: 241, away: 528, draw: 172 },
};

// Legend and card order, as in the design: home team, away team, draw
export const MARKET_ANALYTICS_ORDER = ["home", "away", "draw"];

export const MARKET_ANALYTICS_Y_TICKS = [0, 10, 20, 30, 40, 50, 60];

// Every other point gets an x-axis label (every 4 hours)
export const MARKET_ANALYTICS_X_LABEL_EVERY = 2;

export const MARKET_ANALYTICS_COPY = {
  title: "Market Analytics",
  nowLabel: "Now",
  hoursAgoSuffix: "h",
  signalUnit: "SIGNAL",
  chartLabel: "Share of predictions for each outcome over the last 24 hours",
  timeHeader: "Time",
};

// Line, area and card colours per outcome, as in the design (home gold, away
// blue, draw purple)
export const MARKET_ANALYTICS_TONES = {
  home: {
    line: "var(--color-gold)",
    dot: "bg-gold",
    card: "pill-orange-neon",
    icon: "text-gold",
  },
  away: {
    line: "var(--color-brand-blue)",
    dot: "bg-brand-blue",
    card: "pill-blue border-2 border-blue",
    icon: "text-brand-blue",
  },
  draw: {
    line: "var(--color-icon-purple)",
    dot: "bg-icon-purple",
    card: "border-2 border-icon-purple bg-purple-glow/60",
    icon: "text-icon-purple",
  },
};

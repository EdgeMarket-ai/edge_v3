// Profile page (app/(public)/profile). Everything here is demo data from the design:
// replace it with the API's answer when it exists. `icon` values are keys of
// PROFILE_ICONS in components/pages/profile/profileUi.js.

export const PROFILE_COPY = {
  reputationLabel: "Reputation",
  rankLabel: "Global Rank",
  levelLabel: "Level",
  verifiedLabel: "Verified account",
  messageLabel: "Send a message",
  settingsLabel: "Profile settings",
  followLabel: "Follow",
  followingLabel: "Following",
  statsLabel: "Profile totals",
  tabsLabel: "Profile sections",
  summaryLabel: "Profile summary",
};

export const PROFILE_USER = {
  name: "Richard",
  initial: "R",
  handle: "@DubaiLabs5",
  verified: true,
  socials: [
    { id: "telegram", label: "Telegram", handle: "@DubaiLabs5" },
    { id: "x", label: "X", handle: "@DubaiLabs5" },
  ],
  reputation: 503,
  rank: "#128",
  level: "Advanced",
};

// Strip under the header; an item has one or two values
export const PROFILE_STATS = [
  {
    id: "social",
    icon: "people",
    title: "Social Markets",
    values: [
      { value: 24, label: "Created" },
      { value: 186, label: "Votes" },
    ],
  },
  {
    id: "prediction",
    icon: "bars",
    title: "Prediction Markets",
    values: [
      { value: 424, label: "Participations" },
      { value: 68, label: "Created" },
    ],
  },
  {
    id: "truth",
    icon: "shield",
    title: "Truth Validations",
    values: [{ value: 32 }, { value: 18, label: "Approved" }],
  },
  { id: "sponsorship", icon: "handshake", title: "Sponsorship", values: [{ value: 3000, label: "USD" }] },
  { id: "liquidity", icon: "coins", title: "Liquidity", values: [{ value: 25000, label: "SIGNAL" }] },
  { id: "rewards", icon: "gift", title: "Creator Rewards", values: [{ value: 12500, label: "SIGNAL" }] },
];

export const PROFILE_TABS = [
  { id: "reputation", label: "Reputation", icon: "star" },
  { id: "predictions", label: "Predictions", icon: "bars" },
  { id: "social", label: "Social Votes", icon: "people" },
  { id: "truth", label: "Truth Validity", icon: "shield" },
];

// `points` is null where the visitor has no score of that kind yet
export const REPUTATION_BREAKDOWN = {
  title: "Reputational Breakdown",
  noPoints: "--",
  rows: [
    { label: "True Validations", points: 71 },
    { label: "Incorrect Validations", points: -25 },
    { label: "Predictions Participation", points: 431 },
    { label: "Correct Predictions", points: 193 },
    { label: "Incorrect Predictions", points: -216 },
    { label: "Social Signals Participation", points: 49 },
    { label: "Create Prediction Market", points: 0 },
    { label: "Create Social Signal Market", points: 0 },
    { label: "Governance Vote", points: null },
    { label: "Sponsorship", points: null },
  ],
};

// `id` picks the colour in PredictionsByCategory.jsx
export const PREDICTION_CATEGORIES = {
  title: "Predictions by Category",
  totalLabel: "Predictions",
  rows: [
    { id: "football", label: "Football", count: 219 },
    { id: "meme", label: "Meme", count: 86 },
    { id: "sports", label: "Sports", count: 29 },
    { id: "politics", label: "Politics", count: 18 },
    { id: "crypto", label: "Crypto", count: 15 },
    { id: "web3", label: "Web3", count: 20 },
    { id: "other", label: "Other", count: 37 },
  ],
};

export const REPUTATION_HISTORY = {
  title: "Reputation History",
  info: "Your reputation score over the last weeks",
  change: "+18% (30D)",
  dateHeader: "Date",
  scoreHeader: "Reputation",
  ticks: [300, 350, 400, 450, 500, 550, 600],
  points: [
    { date: "Oct 7", score: 408 },
    { date: "Oct 14", score: 426 },
    { date: "Oct 21", score: 449 },
    { date: "Oct 28", score: 463 },
    { date: "Nov 4", score: 481 },
    { date: "Nov 11", score: 496 },
    { date: "Nov 13", score: 503 },
  ],
};

export const RECENT_ACTIVITY = {
  title: "Recent Activity",
  viewAllLabel: "View All",
  pointsLabel: "Reputation",
  rows: [
    { id: "a1", title: "Incorrect prediction", points: -1, time: "10h ago" },
    { id: "a2", title: "Voted on social signal", points: 1, time: "Yesterday" },
    { id: "a3", title: "Correct validation", points: 1, time: "5d ago" },
    { id: "a4", title: "Correct prediction", points: 1, time: "6d ago" },
    { id: "a5", title: "Placed prediction", points: 1, time: "9d ago" },
  ],
};

export const PROFILE_RESULT_LABELS = {
  correct: "Correct",
  incorrect: "Incorrect",
  pending: "Pending",
};

// Lists of the Predictions, Social Votes and Truth Validity tabs (ProfileTabTable.jsx).
// `points` is null until the result is known.
export const PROFILE_TAB_TABLES = {
  predictions: {
    title: "Recent Predictions",
    icon: "bars",
    columns: {
      title: "Market",
      category: "Category",
      choice: "Prediction",
      result: "Result",
      points: "Reputation",
      date: "Date",
    },
    rows: [
      { id: "p1", title: "Egypt vs Malawi", category: "Football", choice: "Egypt", result: "pending", points: null, date: "Nov 13" },
      { id: "p2", title: "Bitcoin above $120k this month", category: "Crypto", choice: "Yes", result: "incorrect", points: -1, date: "Nov 12" },
      { id: "p3", title: "Germany vs Slovakia", category: "Football", choice: "Germany", result: "correct", points: 1, date: "Nov 11" },
      { id: "p4", title: "DOGE closes the week green", category: "Meme", choice: "Yes", result: "correct", points: 1, date: "Nov 9" },
      { id: "p5", title: "Canada vs Ecuador", category: "Football", choice: "Draw", result: "correct", points: 1, date: "Nov 8" },
      { id: "p6", title: "Budget vote passes this week", category: "Politics", choice: "No", result: "incorrect", points: -1, date: "Nov 6" },
      { id: "p7", title: "Tennis final goes to three sets", category: "Sports", choice: "Yes", result: "correct", points: 1, date: "Nov 4" },
      { id: "p8", title: "ETH gas stays under 5 gwei", category: "Web3", choice: "Yes", result: "correct", points: 1, date: "Nov 2" },
      { id: "p9", title: "Malaysia vs Nepal", category: "Football", choice: "Malaysia", result: "correct", points: 1, date: "Oct 30" },
      { id: "p10", title: "PEPE enters the top 20", category: "Meme", choice: "No", result: "incorrect", points: -1, date: "Oct 28" },
    ],
  },
  social: {
    title: "Recent Social Votes",
    icon: "people",
    columns: {
      title: "Social Signal",
      category: "Category",
      choice: "Vote",
      result: "Result",
      points: "Reputation",
      date: "Date",
    },
    rows: [
      { id: "s1", title: "Should cities ban cars downtown?", category: "Society", choice: "Yes", result: "pending", points: null, date: "Nov 12" },
      { id: "s2", title: "Is remote work here to stay?", category: "Work", choice: "Yes", result: "correct", points: 1, date: "Nov 11" },
      { id: "s3", title: "Will AI tutors replace homework?", category: "Education", choice: "No", result: "correct", points: 1, date: "Nov 9" },
      { id: "s4", title: "Should VAR be used in every league?", category: "Sports", choice: "Yes", result: "correct", points: 1, date: "Nov 7" },
      { id: "s5", title: "Is a four-day week better?", category: "Work", choice: "Yes", result: "correct", points: 1, date: "Nov 5" },
      { id: "s6", title: "Should tickets be sold on-chain?", category: "Web3", choice: "Yes", result: "incorrect", points: -1, date: "Nov 3" },
      { id: "s7", title: "Are electric cars greener overall?", category: "Climate", choice: "Yes", result: "correct", points: 1, date: "Oct 31" },
      { id: "s8", title: "Should phones be banned in schools?", category: "Education", choice: "No", result: "incorrect", points: -1, date: "Oct 29" },
      { id: "s9", title: "Will cash disappear in ten years?", category: "Finance", choice: "No", result: "correct", points: 1, date: "Oct 27" },
      { id: "s10", title: "Is space tourism worth it?", category: "Science", choice: "No", result: "correct", points: 1, date: "Oct 24" },
    ],
  },
  truth: {
    title: "Recent Truth Validations",
    icon: "shield",
    columns: {
      title: "Event",
      category: "Category",
      choice: "Validation",
      result: "Result",
      points: "Reputation",
      date: "Date",
    },
    rows: [
      { id: "t1", title: "Canada vs Ecuador: final score", category: "Football", choice: "Draw", result: "pending", points: null, date: "Nov 13" },
      { id: "t2", title: "Germany vs Slovakia: winner", category: "Football", choice: "Germany", result: "correct", points: 1, date: "Nov 11" },
      { id: "t3", title: "Bitcoin weekly close above $100k", category: "Crypto", choice: "Yes", result: "correct", points: 1, date: "Nov 10" },
      { id: "t4", title: "Budget vote result", category: "Politics", choice: "No", result: "incorrect", points: -1, date: "Nov 7" },
      { id: "t5", title: "Malaysia vs Nepal: winner", category: "Football", choice: "Malaysia", result: "correct", points: 1, date: "Nov 5" },
      { id: "t6", title: "Tennis final: number of sets", category: "Sports", choice: "Three", result: "correct", points: 1, date: "Nov 4" },
      { id: "t7", title: "Network upgrade went live", category: "Web3", choice: "Yes", result: "correct", points: 1, date: "Nov 1" },
      { id: "t8", title: "Film passes $500m worldwide", category: "Entertainment", choice: "Yes", result: "incorrect", points: -1, date: "Oct 30" },
      { id: "t9", title: "Egypt vs Malawi: first goal", category: "Football", choice: "Egypt", result: "correct", points: 1, date: "Oct 26" },
      { id: "t10", title: "DOGE listed on a new exchange", category: "Meme", choice: "Yes", result: "correct", points: 1, date: "Oct 22" },
    ],
  },
};

// Strip at the bottom; `highlight` draws the icon and the value in yellow
export const PROFILE_SUMMARY = [
  { id: "accuracy", icon: "trophy", title: "Prediction Accuracy", value: "76%", highlight: true },
  { id: "rewards", icon: "coins", title: "Total Rewards", value: "+1,842 SIGNAL", highlight: true },
  { id: "validations", icon: "people", title: "Total Validations", value: "32", highlight: false },
  { id: "pool", icon: "coins", title: "Market Pool Contribution", value: "250 SIGNAL", highlight: true },
  { id: "followers", icon: "people", title: "Followers", value: "5,832", highlight: false },
];

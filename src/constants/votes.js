// Vote page (app/(public)/vote/page.js). Stand-in data until the vote API exists;
// search, category, country and sort will then come from the API.

export const VOTE_COPY = {
  title: "Vote",
  badge: "SOCIAL INTELLIGENCE • ON CHAIN",
  taglineLead: "Your Voice.",
  taglineStrong: "Real Change.",
  taglineRest: "Shape public opinion on the issues that matter to you.",
  trendingLabel: "Trending –",
  createLabel: "Create Vote",
  categoriesLabel: "Categories",
  countriesLabel: "All Countries",
  sortLabel: "Sort votes",
  searchLabel: "Search votes",
  searchPlaceholder: "Search votes, topics, countries...",
  activeLabel: "Active Votes:",
  yesLabel: "Yes",
  noLabel: "No",
  participantsLabel: "Participants",
  detailsLabel: "Details",
  sponsorLabel: "Sponsor",
  shareOnX: "Share on X",
  shareOnTelegram: "Share on Telegram",
  emptyMessage: "No votes match your search.",
  poolPrefix: "$",
};

export const ALL_VOTE_CATEGORIES = "all";
export const ALL_COUNTRIES = "all";

// `icon` is a key of CATEGORY_ICONS in VoteCard.jsx; `tone` colours it
export const VOTE_CATEGORIES = [
  { id: "energy", label: "Energy & Environment", icon: "leaf", tone: "text-vote-green" },
  { id: "agriculture", label: "Agriculture & Food Security", icon: "sprout", tone: "text-vote-green" },
  { id: "health", label: "Health & Public Policy", icon: "heart", tone: "text-vote-pink" },
  { id: "education", label: "Education & Innovation", icon: "cap", tone: "text-vote-cyan" },
  { id: "economy", label: "Economy & Jobs", icon: "coin", tone: "text-gold" },
  { id: "technology", label: "Technology & Society", icon: "cpu", tone: "text-vote-cyan" },
];

export const VOTE_CATEGORY_OPTIONS = [
  { id: ALL_VOTE_CATEGORIES, label: "All Categories" },
  ...VOTE_CATEGORIES.map(({ id, label }) => ({ id, label })),
];

export const VOTE_COUNTRIES = [
  { id: "liechtenstein", label: "Liechtenstein", flag: "/images/flags/liechtenstein.png" },
  { id: "malaysia", label: "Malaysia", flag: "/images/flags/malaysia.png" },
  { id: "canada", label: "Canada", flag: "/images/flags/canada.png" },
  { id: "united-kingdom", label: "United Kingdom", flag: "/images/flags/united-kingdom.png" },
  { id: "germany", label: "Germany", flag: "/images/flags/germany.png" },
  { id: "united-states", label: "United States", flag: "/images/flags/united-states.png" },
];

export const VOTE_COUNTRY_OPTIONS = [
  { id: ALL_COUNTRIES, label: "All Countries" },
  ...VOTE_COUNTRIES.map(({ id, label }) => ({ id, label })),
];

export const VOTE_SORT_OPTIONS = [
  { id: "trending", label: "Trending" },
  { id: "newest", label: "Newest" },
  { id: "participants", label: "Most Participants" },
];

export const DEFAULT_VOTE_SORT = VOTE_SORT_OPTIONS[0].id;

// Across every vote, not just the ones listed
export const ACTIVE_VOTES = 4824;

export const TRENDING_QUESTION = "Should AI adoption in public services be accelerated?";

// `yesShare` is the Yes share (%) of `participants`; `pool` is the sponsor pool ($)
export const VOTES = [
  { id: "C8958A", category: "energy", country: "liechtenstein", question: "Should Liechtenstein increase investment in sustainable transport?", yesShare: 100, participants: 4, pool: 0, trend: 98, createdAt: "2026-12-10" },
  { id: "12F99D", category: "agriculture", country: "malaysia", question: "Should agricultural infrastructure receive additional funding?", yesShare: 100, participants: 2, pool: 0, trend: 95, createdAt: "2026-12-12" },
  { id: "7E3AB1", category: "health", country: "canada", question: "Should the government expand universal healthcare coverage?", yesShare: 72, participants: 18, pool: 0, trend: 92, createdAt: "2026-12-08" },
  { id: "4B21C7", category: "education", country: "united-kingdom", question: "Should AI tools be allowed in national exams?", yesShare: 64, participants: 37, pool: 0, trend: 90, createdAt: "2026-12-05" },
  { id: "9D03E2", category: "economy", country: "germany", question: "Should the minimum wage be increased in 2026?", yesShare: 42, participants: 29, pool: 0, trend: 87, createdAt: "2026-12-11" },
  { id: "5AF7B0", category: "technology", country: "united-states", question: "Should social media platforms face stricter regulation?", yesShare: 67, participants: 51, pool: 0, trend: 85, createdAt: "2026-12-09" },
];

// Number format for counts ("4,824")
export const VOTE_NUMBER_LOCALE = "en-US";

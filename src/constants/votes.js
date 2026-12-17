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

// `yesShare` is the Yes share (%) of `participants`; `pool` is the sponsor pool ($);
// `description`, `keyPoints` and `comments` fill the Vote Details modal. An
// optional `image` is its Overview photo (VOTE_DETAIL_IMAGE until votes have their own).
export const VOTES = [
  { id: "C8958A", category: "energy", country: "liechtenstein", question: "Should Liechtenstein increase investment in sustainable transport?", yesShare: 100, participants: 4, pool: 0, trend: 98, createdAt: "2026-12-10", comments: 0, description: "A public opinion vote on whether Liechtenstein should increase investment in sustainable transport, such as electric buses, cycling infrastructure, and low-emission mobility.", keyPoints: ["Expands clean and sustainable transport options", "Reduces emissions and traffic congestion", "Supports long-term environmental goals", "Enhances quality of life for residents"] },
  { id: "12F99D", category: "agriculture", country: "malaysia", question: "Should agricultural infrastructure receive additional funding?", yesShare: 100, participants: 2, pool: 0, trend: 95, createdAt: "2026-12-12", comments: 0, description: "A public opinion vote on whether Malaysia should direct additional funding to agricultural infrastructure, such as irrigation, storage, and rural roads.", keyPoints: ["Strengthens national food security", "Raises farm productivity and incomes", "Cuts post-harvest losses", "Supports rural communities"] },
  { id: "7E3AB1", category: "health", country: "canada", question: "Should the government expand universal healthcare coverage?", yesShare: 72, participants: 18, pool: 0, trend: 92, createdAt: "2026-12-08", comments: 0, description: "A public opinion vote on whether Canada should expand universal healthcare coverage to include services such as dental care, prescriptions, and mental health.", keyPoints: ["Widens access to essential care", "Lowers out-of-pocket costs for families", "Encourages earlier treatment", "Affects public health spending"] },
  { id: "4B21C7", category: "education", country: "united-kingdom", question: "Should AI tools be allowed in national exams?", yesShare: 64, participants: 37, pool: 0, trend: 90, createdAt: "2026-12-05", comments: 0, description: "A public opinion vote on whether students in the United Kingdom should be allowed to use AI tools during national exams.", keyPoints: ["Reflects how AI is used at work", "Raises questions of fairness and integrity", "Would change how exams are designed", "Needs clear rules on permitted tools"] },
  { id: "9D03E2", category: "economy", country: "germany", question: "Should the minimum wage be increased in 2026?", yesShare: 42, participants: 29, pool: 0, trend: 87, createdAt: "2026-12-11", comments: 0, description: "A public opinion vote on whether Germany should raise the minimum wage in 2026 to keep pace with living costs.", keyPoints: ["Boosts take-home pay for low earners", "Helps households with rising costs", "May raise costs for small businesses", "Affects employment and prices"] },
  { id: "5AF7B0", category: "technology", country: "united-states", question: "Should social media platforms face stricter regulation?", yesShare: 67, participants: 51, pool: 0, trend: 85, createdAt: "2026-12-09", comments: 0, description: "A public opinion vote on whether social media platforms in the United States should face stricter rules on content, data, and protections for young users.", keyPoints: ["Strengthens user privacy protections", "Adds safeguards for young users", "Raises free-speech considerations", "Increases platform accountability"] },
];

// Number format for counts ("4,824")
export const VOTE_NUMBER_LOCALE = "en-US";

// Vote Details modal (VoteDetailsModal.jsx)
export const VOTE_DETAIL_COPY = {
  title: "Vote Details",
  closeLabel: "Close vote details",
  statusActive: "Active (No End Date)",
  overviewTab: "Overview",
  discussionTab: "Discussion",
  relatedTab: "Related Votes",
  tabsLabel: "Vote details sections",
  keyPointsTitle: "Key Points",
  aboutTitle: "About This Vote",
  countryLabel: "Country",
  categoryLabel: "Category",
  participantsLabel: "Participants",
  sponsorshipTitle: "Sponsorship",
  sponsorshipInfo: "Sponsors add to a vote's pool to raise its visibility",
  sponsorAmountLabel: "Current Sponsor Amount",
  sponsorText: "Support this vote and help increase its visibility across the EdgeMarket community.",
  sponsorCta: "Sponsor This Vote",
  shareTitle: "Share This Vote",
  copyLinkLabel: "Copy link",
  linkCopied: "Link copied",
  discussionEmpty: "No comments yet. Be the first to start the discussion.",
  relatedEmpty: "No related votes yet.",
};

// Overview photo for votes without their own `image`
export const VOTE_DETAIL_IMAGE = "/images/hero-earth.jpg";

// How many votes the Related Votes tab lists
export const RELATED_VOTES_LIMIT = 3;

// How long "Link copied" shows after copying a vote's link (ms)
export const LINK_COPIED_MS = 2000;

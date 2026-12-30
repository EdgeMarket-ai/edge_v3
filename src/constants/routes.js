export const ROUTES = {
  // The predict (markets) page is the home page; "/" redirects here
  home: "/predict",
  validation: "/validate",
  vote: "/vote",
  socialSignals: "#social-signals",
  leaderboard: "/leaderboard",
  profile: "/profile",

  // Profile dropdown pages (placeholders until the pages exist)
  predictions: "#predictions",
  settings: "#settings",

  // Profile page buttons (placeholders until the pages exist)
  messages: "#messages",
  activity: "#activity",

  // Hamburger menu pages (placeholders until the pages exist)
  terms: "#terms",
  privacy: "#privacy",
  riskDisclosure: "#risk-disclosure",
  dao: "#dao",
  contact: "#contact",
  smartContracts: "#smart-contracts",
  auditReport: "#audit-report",
  predictBot: "#predict-bot",
  validateBot: "#validate-bot",
  voteBot: "#vote-bot",
  whitepaper: "#whitepaper",
  litepaper: "#litepaper",
  onePager: "#one-pager",
  protocolEconomy: "#protocol-economy",
  status: "#status",
  tour: "#tour",
};

// A market's "Place Your Prediction" page (/predict/[id]); `pick` preselects an
// outcome there
export function marketPath(id, pick) {
  const path = `${ROUTES.home}/${id}`;
  return pick ? `${path}?pick=${encodeURIComponent(pick)}` : path;
}

// Whether a nav link points at the current page (or one of its sub-pages, e.g.
// /predict for /predict/egypt-malawi)
export function isActivePath(pathname, href) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

// Validate Outcome page for one validation; `query` (e.g. { tab: "chart" })
// carries the open tabs over to it
export function validationPath(id, query) {
  const search = query ? new URLSearchParams(query).toString() : "";
  return `${ROUTES.validation}/${id}${search ? `?${search}` : ""}`;
}

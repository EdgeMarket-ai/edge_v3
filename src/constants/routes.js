export const ROUTES = {
  // The predict (markets) page is the home page; "/" redirects here
  home: "/predict",
  validation: "#validation",
  socialSignals: "#social-signals",
  leaderboard: "#leaderboard",
  profile: "#profile",

  // Profile dropdown pages (placeholders until the pages exist)
  predictions: "#predictions",
  settings: "#settings",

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

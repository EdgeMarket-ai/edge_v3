import { BNB_CHAIN } from "@/config/chain";
import { ROUTES } from "./routes";

// `icon` maps to the NAV_ICONS registry exported from components/layout/Navbar.jsx.
export const PRIMARY_LINK = {
  label: "Predict",
  href: ROUTES.home,
  icon: "trend",
};

export const NAV_LINKS = [
  { label: "Validate", href: ROUTES.validation, icon: "shield" },
  { label: "Votes", href: ROUTES.vote, icon: "people" },
  { label: "Leaderboard", href: ROUTES.leaderboard, icon: "trophy" },
  { label: "Profile", href: ROUTES.profile, icon: "profile" },
];

// Below xl the top bar has no room for the page links, so all of them (Profile
// included) are tabs in the bottom bar.
export const BOTTOM_NAV_LINKS = [PRIMARY_LINK, ...NAV_LINKS];

export const SIGNAL_BALANCE = 0;

// Whole numbers, cut off and not rounded, so nobody sees more than they have
export const SIGNAL_FORMAT_OPTIONS = {
  maximumFractionDigits: 0,
  roundingMode: "trunc",
};

// SIGNAL menu text by the user's `balanceType`, as the backend sends it
export const SIGNAL_BALANCE_COPY = {
  "on-chain": { network: BNB_CHAIN.name, mode: "Real SIGNAL" },
  "off-chain": { network: "Off-chain", mode: "Free to Predict" },
};

// Account dropdown (components/layout/ProfileMenu.jsx): phones only, whether or
// not the visitor has connected. `icon` is a key of PROFILE_MENU_ICONS there (a key with
// no icon yet keeps an empty slot); `tone` colours the icon as in the design.
export const PROFILE_MENU = {
  buttonLabel: "Account menu",
  title: "My Profile",
  notConnected: "Not connected", // in the account's place until the visitor connects
  themeLabel: "Theme",
  disconnectLabel: "Disconnect",
  links: [
    {
      label: "Predictions",
      href: ROUTES.predictions,
      icon: "predictions",
      tone: "blue",
    },
    {
      label: "Social Signals",
      href: ROUTES.socialSignals,
      icon: "socialSignals",
      tone: "purple",
    },
    {
      label: "Validations",
      href: ROUTES.validation,
      icon: "validations",
      tone: "green",
    },
    {
      label: "Settings",
      href: ROUTES.settings,
      icon: "settings",
      tone: "muted",
    },
  ],
};

export const NAV_COPY = {
  brandAriaLabel: "Edge Market home",
  // Wordmark next to the logo below md, drawn in two colours
  brandNameStart: "Edge",
  brandNameEnd: "Market",
  signalLabel: "SIGNAL",
  signalMenuTitle: "SIGNAL Balance",
  // Shown instead of the amount when the blockchain could not be read
  signalUnknown: "–",
  signalNetworkLabel: "Network",
  signalStatusLabel: "Mode",
  connectLabel: "Connect",
  checkingLabel: "Checking your login",
  connectedWithLabel: "Connected with",
  profileLabel: "My profile",
  openMenuLabel: "Open menu",
  closeMenuLabel: "Close menu",
  bottomNavLabel: "Main",
};

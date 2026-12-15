import { ROUTES } from "./routes";

// `icon` maps to the icon registry inside components/layout/Navbar.jsx.
export const PRIMARY_LINK = { label: "Markets", href: ROUTES.home, icon: "trend" };

export const NAV_LINKS = [
  { label: "Validation", href: ROUTES.validation, icon: "shield" },
  { label: "Social Signals", href: ROUTES.socialSignals, icon: "people" },
  { label: "Leaderboard", href: ROUTES.leaderboard, icon: "trophy" },
  { label: "Profile", href: ROUTES.profile, icon: "profile" },
];

export const SIGNAL_BALANCE = 3910;

export const NAV_COPY = {
  brandAriaLabel: "Edge Market home",
  signalLabel: "SIGNAL",
  connectLabel: "Connect",
  openMenuLabel: "Open menu",
  closeMenuLabel: "Close menu",
};

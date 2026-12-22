import {
  PeopleIcon,
  BarChartIcon,
  ShieldCheckIcon,
  CoinsIcon,
  PlusIcon,
} from "@/components/icons";

export const LEADERBOARD_COPY = {
  title: "SIGNAL",
  subtitle: "Leaderboard",
  description: "Top contributors ranked by their SIGNAL balance.",
};

export const BOARDS = [
  { id: "signal", label: "SIGNAL Leaderboard", icon: CoinsIcon },
  {
    id: "truth",
    label: "Truth Leaderboard",
    icon: ShieldCheckIcon,
    subtitle: "(Validations)",
  },
  { id: "predictions", label: "Predictions Leaderboard", icon: BarChartIcon },
  { id: "social", label: "Social Votes Leaderboard", icon: PeopleIcon },
  { id: "creators", label: "Creators Leaderboard", icon: PlusIcon },
];

export const LEADERBOARD_STATS = {
  totalClaimed: 1250000,
  claimedGrowth: "12.5%",
  circulatingSupply: 5000000,
  supplyGrowth: "5.2%",
};

export const LEADERBOARD_RECORDS = [
  {
    rank: 1,
    username: "CryptoWolf",
    wallet: "0x38f1...e7d2",
    signalBalance: 9782,
    claimed: true,
  },
  {
    rank: 2,
    username: "OutlawDev",
    wallet: "0x632c...09af",
    signalBalance: 6785,
    claimed: true,
  },
  {
    rank: 3,
    username: "SignalQueen",
    wallet: "0x9a71...d4b3",
    signalBalance: 6298,
    claimed: true,
  },
  {
    rank: 4,
    username: "MarketHawk",
    wallet: "0x7c2d...f1e8",
    signalBalance: 5941,
    claimed: true,
  },
  {
    rank: 5,
    username: "AlphaTrader",
    wallet: "0xaa19...b8e4",
    signalBalance: 5732,
    claimed: true,
  },
];

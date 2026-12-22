import {
  PeopleIcon,
  BarChartIcon,
  ShieldCheckIcon,
  CoinsIcon,
  PlusIcon,
  TrophyIcon,
} from "@/components/icons";

export const LEADERBOARD_COPY = {
  title: "SIGNAL",
  subtitle: "Leaderboard",
  description: "Top contributors ranked by their SIGNAL balance.",
  icon: TrophyIcon,
};

export const BOARDS = [
  { id: "signal", label: "SIGNAL Leaderboard", icon: CoinsIcon },
  {
    id: "truth",
    label: "Truth Leaderboard",
    icon: ShieldCheckIcon,
    subtitle: "(Validations)",
  },
  { id: "predictions", label: "Prediction Leaderboard", icon: BarChartIcon },
  { id: "social", label: "Social Votes Leaderboard", icon: PeopleIcon },
  { id: "creators", label: "Creators Leaderboard", icon: PlusIcon },
];

export const LEADERBOARD_STATS = [
  {
    title: "Total Claimed",
    value: 1250000,
    growth: "12.5%",
    icon: PeopleIcon,
  },
  {
    title: "Circulating Supply",
    value: 5000000,
    growth: "5.2%",
    icon: CoinsIcon,
  },
];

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
  {
    rank: 6,
    username: "ChainSage",
    wallet: "0x4e12...91c4",
    signalBalance: 5410,
    claimed: true,
  },
  {
    rank: 7,
    username: "OracleVee",
    wallet: "0x1d8a...3f77",
    signalBalance: 5184,
    claimed: true,
  },
  {
    rank: 8,
    username: "PulseKing",
    wallet: "0x8b02...c61e",
    signalBalance: 4890,
    claimed: true,
  },
];

export const UNCLAIMED_RECORDS = [
  {
    rank: 1,
    username: "CryptoWolf",
    wallet: "0x38f1...e7d2",
    unclaimedSignal: 12500,
    claimed: false,
  },
  {
    rank: 2,
    username: "OutlawDev",
    wallet: "0x632c...09af",
    unclaimedSignal: 8900,
    claimed: false,
  },
  {
    rank: 3,
    username: "SignalQueen",
    wallet: "0x9a71...d4b3",
    unclaimedSignal: 8250,
    claimed: false,
  },
  {
    rank: 4,
    username: "MarketHawk",
    wallet: "0x7c2d...f1e8",
    unclaimedSignal: 7620,
    claimed: false,
  },
  {
    rank: 5,
    username: "AlphaTrader",
    wallet: "0xaa19...b8e4",
    unclaimedSignal: 7310,
    claimed: false,
  },
  {
    rank: 6,
    username: "EdgeRunner",
    wallet: "0x5f42...d1a9",
    unclaimedSignal: 6840,
    claimed: false,
  },
  {
    rank: 7,
    username: "VaultPilot",
    wallet: "0x2c78...e4f0",
    unclaimedSignal: 6215,
    claimed: false,
  },
  {
    rank: 8,
    username: "SignalNova",
    wallet: "0x9d11...b3c2",
    unclaimedSignal: 5890,
    claimed: false,
  },
];

export const SIGNAL_CLAIMED_COLUMNS = [
  { key: "rank", label: "Rank", type: "rank" },
  { key: "username", label: "User", type: "user" },
  { key: "wallet", label: "BNB Wallet Address", type: "wallet" },
  {
    key: "signalBalance",
    label: "SIGNAL Balance",
    type: "numberHighlight",
    icon: CoinsIcon,
    align: "right",
    sortable: true,
  },
];

export const SIGNAL_UNCLAIMED_COLUMNS = [
  { key: "rank", label: "Rank", type: "rank" },
  { key: "username", label: "User", type: "user" },
  {
    key: "unclaimedSignal",
    label: "Unclaimed SIGNAL",
    type: "numberHighlight",
    icon: PlusIcon,
    align: "right",
    sortable: true,
  },
];

export const SIGNAL_VIEWS = {
  claimed: {
    stats: LEADERBOARD_STATS,
    columns: SIGNAL_CLAIMED_COLUMNS,
    records: LEADERBOARD_RECORDS,
    defaultSortKey: "signalBalance",
    tableHeader: null,
  },
  unclaimed: {
    stats: [
      {
        title: "Total Users",
        value: 2692,
        growth: "12.4%",
        icon: PeopleIcon,
      },
      {
        title: "Total Unclaimed SIGNAL",
        value: 86430,
        growth: "7.9%",
        icon: PlusIcon,
      },
    ],
    columns: SIGNAL_UNCLAIMED_COLUMNS,
    records: UNCLAIMED_RECORDS,
    defaultSortKey: "unclaimedSignal",
    tableHeader: {
      icon: PlusIcon,
      title: "Unclaimed SIGNAL Rewards",
      infoTooltip:
        "SIGNAL tokens earned by contributors that have not yet been claimed to a wallet.",
      badgeLabel: "Total Users (Unclaimed): 417",
    },
  },
};

import {
  PeopleIcon,
  BarChartIcon,
  ShieldCheckIcon,
  CoinsIcon,
  PlusIcon,
  TrophyIcon,
  TargetIcon,
} from "@/components/icons";

export const TIMEFRAME_OPTIONS = [
  { id: "7d", label: "7D" },
  { id: "30d", label: "30D" },
  { id: "90d", label: "90D" },
  { id: "all", label: "All Time" },
];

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

export const TRUTH_COLUMNS = [
  { key: "rank", label: "Rank", type: "rank" },
  { key: "username", label: "User", type: "user", showVerified: true },
  {
    key: "validations",
    label: "Validations",
    type: "number",
    icon: BarChartIcon,
    align: "right",
    sortable: true,
  },
  {
    key: "accuracy",
    label: "Accuracy",
    type: "accuracy",
    icon: TargetIcon,
    align: "center",
    sortable: true,
  },
  {
    key: "rewards",
    label: "Rewards",
    type: "numberHighlight",
    icon: CoinsIcon,
    align: "right",
    sortable: true,
  },
];

export const TRUTH_SORT_OPTIONS = [
  { key: "validations", label: "Validations", icon: BarChartIcon },
  { key: "accuracy", label: "Accuracy", icon: TargetIcon },
  { key: "rewards", label: "Rewards", icon: CoinsIcon },
];

const TRUTH_TIMEFRAME_DATA = {
  "7d": {
    stats: [
      {
        title: "Total Validators",
        value: 1284,
        growth: "14.6%",
        icon: PeopleIcon,
      },
      {
        title: "Validation Actions",
        value: 2461,
        growth: "18.2%",
        icon: ShieldCheckIcon,
      },
      {
        title: "Truth Accuracy",
        value: "96.8%",
        growth: "1.4%",
        icon: TargetIcon,
      },
    ],
    records: [
      {
        rank: 1,
        username: "CryptoWolf",
        wallet: "0x38f1...e7d2",
        verified: true,
        validations: 548,
        accuracy: 98.9,
        rewards: 5421,
      },
      {
        rank: 2,
        username: "OutlawDev",
        wallet: "0x632c...09af",
        verified: true,
        validations: 442,
        accuracy: 97.6,
        rewards: 4319,
      },
      {
        rank: 3,
        username: "SignalQueen",
        wallet: "0x9a71...d4b3",
        verified: true,
        validations: 398,
        accuracy: 97.5,
        rewards: 3881,
      },
      {
        rank: 4,
        username: "MarketHawk",
        wallet: "0x7c2d...f1e8",
        verified: true,
        validations: 375,
        accuracy: 96.7,
        rewards: 3626,
      },
      {
        rank: 5,
        username: "AlphaTrader",
        wallet: "0xaa19...b8e4",
        verified: true,
        validations: 327,
        accuracy: 96.4,
        rewards: 3156,
      },
      {
        rank: 6,
        username: "VerityNode",
        wallet: "0x4e12...91c4",
        verified: true,
        validations: 294,
        accuracy: 95.8,
        rewards: 2840,
      },
      {
        rank: 7,
        username: "TruthSeeker",
        wallet: "0x1d8a...3f77",
        verified: false,
        validations: 271,
        accuracy: 95.2,
        rewards: 2595,
      },
    ],
  },
  "30d": {
    stats: [
      {
        title: "Total Validators",
        value: 3420,
        growth: "21.3%",
        icon: PeopleIcon,
      },
      {
        title: "Validation Actions",
        value: 10940,
        growth: "26.5%",
        icon: ShieldCheckIcon,
      },
      {
        title: "Truth Accuracy",
        value: "96.2%",
        growth: "1.1%",
        icon: TargetIcon,
      },
    ],
    records: [
      {
        rank: 1,
        username: "CryptoWolf",
        wallet: "0x38f1...e7d2",
        verified: true,
        validations: 2140,
        accuracy: 98.4,
        rewards: 21480,
      },
      {
        rank: 2,
        username: "SignalQueen",
        wallet: "0x9a71...d4b3",
        verified: true,
        validations: 1895,
        accuracy: 97.9,
        rewards: 18910,
      },
      {
        rank: 3,
        username: "OutlawDev",
        wallet: "0x632c...09af",
        verified: true,
        validations: 1762,
        accuracy: 97.1,
        rewards: 17205,
      },
      {
        rank: 4,
        username: "MarketHawk",
        wallet: "0x7c2d...f1e8",
        verified: true,
        validations: 1510,
        accuracy: 96.5,
        rewards: 14830,
      },
      {
        rank: 5,
        username: "AlphaTrader",
        wallet: "0xaa19...b8e4",
        verified: true,
        validations: 1428,
        accuracy: 96.0,
        rewards: 13690,
      },
      {
        rank: 6,
        username: "VerityNode",
        wallet: "0x4e12...91c4",
        verified: true,
        validations: 1290,
        accuracy: 95.4,
        rewards: 12450,
      },
    ],
  },
  "90d": {
    stats: [
      {
        title: "Total Validators",
        value: 6815,
        growth: "34.1%",
        icon: PeopleIcon,
      },
      {
        title: "Validation Actions",
        value: 34280,
        growth: "29.8%",
        icon: ShieldCheckIcon,
      },
      {
        title: "Truth Accuracy",
        value: "95.9%",
        growth: "0.9%",
        icon: TargetIcon,
      },
    ],
    records: [
      {
        rank: 1,
        username: "SignalQueen",
        wallet: "0x9a71...d4b3",
        verified: true,
        validations: 6210,
        accuracy: 98.1,
        rewards: 61840,
      },
      {
        rank: 2,
        username: "CryptoWolf",
        wallet: "0x38f1...e7d2",
        verified: true,
        validations: 5980,
        accuracy: 97.8,
        rewards: 59120,
      },
      {
        rank: 3,
        username: "OutlawDev",
        wallet: "0x632c...09af",
        verified: true,
        validations: 5240,
        accuracy: 97.0,
        rewards: 51300,
      },
      {
        rank: 4,
        username: "MarketHawk",
        wallet: "0x7c2d...f1e8",
        verified: true,
        validations: 4780,
        accuracy: 96.4,
        rewards: 46190,
      },
      {
        rank: 5,
        username: "AlphaTrader",
        wallet: "0xaa19...b8e4",
        verified: true,
        validations: 4412,
        accuracy: 95.9,
        rewards: 42810,
      },
    ],
  },
  all: {
    stats: [
      {
        title: "Total Validators",
        value: 12490,
        growth: "42.7%",
        icon: PeopleIcon,
      },
      {
        title: "Validation Actions",
        value: 128540,
        growth: "38.4%",
        icon: ShieldCheckIcon,
      },
      {
        title: "Truth Accuracy",
        value: "95.6%",
        growth: "0.7%",
        icon: TargetIcon,
      },
    ],
    records: [
      {
        rank: 1,
        username: "CryptoWolf",
        wallet: "0x38f1...e7d2",
        verified: true,
        validations: 18420,
        accuracy: 98.2,
        rewards: 184200,
      },
      {
        rank: 2,
        username: "SignalQueen",
        wallet: "0x9a71...d4b3",
        verified: true,
        validations: 16980,
        accuracy: 97.7,
        rewards: 168450,
      },
      {
        rank: 3,
        username: "OutlawDev",
        wallet: "0x632c...09af",
        verified: true,
        validations: 15110,
        accuracy: 97.2,
        rewards: 149300,
      },
      {
        rank: 4,
        username: "MarketHawk",
        wallet: "0x7c2d...f1e8",
        verified: true,
        validations: 13890,
        accuracy: 96.3,
        rewards: 134780,
      },
      {
        rank: 5,
        username: "AlphaTrader",
        wallet: "0xaa19...b8e4",
        verified: true,
        validations: 12460,
        accuracy: 95.8,
        rewards: 120540,
      },
    ],
  },
};

export const BOARD_CONFIGS = {
  signal: {
    copy: LEADERBOARD_COPY,
    searchPlaceholder: "Search username or wallet...",
    views: SIGNAL_VIEWS,
  },
  truth: {
    copy: {
      title: "Truth",
      subtitle: "Leaderboard",
      description:
        "Top Validators ranked by Validations Accuracy and Rewards.",
      icon: ShieldCheckIcon,
    },
    searchPlaceholder: "Search username or wallet...",
    columns: TRUTH_COLUMNS,
    sortOptions: TRUTH_SORT_OPTIONS,
    defaultSortKey: "accuracy",
    showTimeframes: true,
    timeframes: TRUTH_TIMEFRAME_DATA,
    tableHeader: {
      icon: ShieldCheckIcon,
      title: "Truth Leaderboard",
      subtitle: "(Validations)",
      infoTooltip:
        "Top validators ranked by resolved validation volume, accuracy rate, and earned SIGNAL rewards.",
    },
  },
};

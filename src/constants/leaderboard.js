import {
  PeopleIcon,
  BarChartIcon,
  ShieldCheckIcon,
  CoinsIcon,
  PlusIcon,
  TrophyIcon,
  TargetIcon,
  TrendingUpIcon,
  WalletIcon,
  StarIcon,
  GiftIcon,
  BarChartV2Icon,
} from "@/components/icons";

export const TIMEFRAME_OPTIONS = [
  { id: "7d", label: "7D" },
  { id: "30d", label: "30D" },
  { id: "90d", label: "90D" },
  { id: "all", label: "All Time" },
];

const TIMEFRAME_MULTIPLIERS = {
  "7d": 1,
  "30d": 3.4,
  "90d": 8.9,
  all: 21.5,
};

function buildTimeframeSeries(baseStats, baseRecords, numericKeys) {
  return Object.fromEntries(
    Object.entries(TIMEFRAME_MULTIPLIERS).map(([tf, mult]) => [
      tf,
      {
        stats: baseStats.map((stat) =>
          typeof stat.value === "number"
            ? { ...stat, value: Math.round(stat.value * mult) }
            : stat,
        ),
        records: baseRecords.map((record) => {
          const next = { ...record };
          numericKeys.forEach((key) => {
            if (typeof record[key] === "number") {
              next[key] =
                key === "profit"
                  ? Number((record[key] * mult).toFixed(2))
                  : Math.round(record[key] * mult);
            }
          });
          return next;
        }),
      },
    ]),
  );
}

export const LEADERBOARD_COPY = {
  title: "SIGNAL",
  subtitle: "Leaderboard",
  description: "Top contributors ranked by their SIGNAL balance.",
  icon: TrophyIcon,
};

export const BOARDS = [
  { id: "signal", label: "SIGNAL Leaderboard", shortLabel: "SIGNAL", icon: CoinsIcon },
  {
    id: "truth",
    label: "Truth Leaderboard",
    shortLabel: "Validators",
    icon: ShieldCheckIcon,
    subtitle: "(Validations)",
  },
  { id: "predictions", label: "Prediction Leaderboard", shortLabel: "Predictions", icon: BarChartIcon },
  { id: "social", label: "Social Votes Leaderboard", shortLabel: "Social Votes", icon: PeopleIcon },
  { id: "creators", label: "Creators Leaderboard", shortLabel: "Creators", icon: StarIcon },
];

export const LEADERBOARD_STATS = [
  { title: "Total Claimed", value: 1250000, growth: "12.5%", icon: PeopleIcon },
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
    icon: GiftIcon,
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
      { title: "Total Users", value: 2692, growth: "12.4%", icon: PeopleIcon },
      {
        title: "Total Unclaimed SIGNAL",
        value: 86430,
        growth: "7.9%",
        icon: GiftIcon,
      },
    ],
    columns: SIGNAL_UNCLAIMED_COLUMNS,
    records: UNCLAIMED_RECORDS,
    defaultSortKey: "unclaimedSignal",
    tableHeader: {
      icon: GiftIcon,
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

const TRUTH_BASE_STATS = [
  { title: "Total Validators", value: 1284, growth: "14.6%", icon: PeopleIcon },
  {
    title: "Validation Actions",
    value: 2461,
    growth: "18.2%",
    icon: ShieldCheckIcon,
  },
  { title: "Truth Accuracy", value: "96.8%", growth: "1.4%", icon: TargetIcon },
];

const TRUTH_BASE_RECORDS = [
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
];

export const PREDICTION_SOURCE_TABS = [
  {
    id: "edgemarket",
    label: "EdgeMarket",
    logoSrc: "/images/logo.png",
    theme: "gold",
  },
  {
    id: "gatepredict",
    label: "GatePredict",
    logoSrc: "/images/leaderboard/GatePredictlogo.svg",
    theme: "purple",
  },
];

const EDGEMARKET_COLUMNS = [
  { key: "rank", label: "#", type: "rank" },
  { key: "username", label: "User", type: "user", showVerified: true },
  {
    key: "predictions",
    label: "Total Predictions",
    type: "number",
    align: "right",
    sortable: true,
  },
  {
    key: "accuracy",
    label: "Accuracy",
    type: "accuracy",
    align: "center",
    sortable: true,
  },
  {
    key: "rewards",
    label: "Rewards",
    type: "numberHighlight",
    icon: PlusIcon,
    align: "right",
    sortable: true,
  },
];

const GATEPREDICT_COLUMNS = [
  { key: "rank", label: "#", type: "rank" },
  { key: "wallet", label: "Wallet Address", type: "walletAvatar" },
  {
    key: "predictions",
    label: "Total Predictions",
    type: "number",
    align: "right",
    sortable: true,
  },
  {
    key: "accuracy",
    label: "Accuracy",
    type: "accuracy",
    align: "center",
    sortable: true,
  },
  {
    key: "profit",
    label: "Profit (USDT)",
    type: "currency",
    align: "right",
    sortable: true,
  },
];

const EDGEMARKET_BASE_STATS = [
  {
    title: "Total Participants",
    value: 4892,
    growth: "16.8%",
    icon: PeopleIcon,
  },
  {
    title: "Total Predictions",
    value: 452731,
    growth: "24.3%",
    icon: BarChartIcon,
  },
  {
    title: "Prediction Accuracy",
    value: "93.7%",
    growth: "1.2%",
    icon: TargetIcon,
  },
];

const EDGEMARKET_BASE_RECORDS = [
  {
    rank: 1,
    username: "CryptoWolf",
    wallet: "0x38f1...e7d2",
    verified: true,
    predictions: 12540,
    accuracy: 98.6,
    rewards: 8420,
  },
  {
    rank: 2,
    username: "OutlawDev",
    wallet: "0x632c...09af",
    verified: true,
    predictions: 10872,
    accuracy: 97.9,
    rewards: 7853,
  },
  {
    rank: 3,
    username: "SignalQueen",
    wallet: "0x9a71...d4b3",
    verified: true,
    predictions: 9765,
    accuracy: 97.5,
    rewards: 6942,
  },
  {
    rank: 4,
    username: "MarketHawk",
    wallet: "0x7c2d...f1e8",
    verified: true,
    predictions: 8210,
    accuracy: 96.8,
    rewards: 6120,
  },
  {
    rank: 5,
    username: "AlphaTrader",
    wallet: "0xaa19...b8e4",
    verified: true,
    predictions: 7983,
    accuracy: 96.1,
    rewards: 5775,
  },
  {
    rank: 6,
    username: "EdgePulse",
    wallet: "0x4e12...91c4",
    verified: true,
    predictions: 7120,
    accuracy: 95.4,
    rewards: 5210,
  },
];

const GATEPREDICT_BASE_STATS = [
  {
    title: "Connected Wallets",
    value: 3276,
    growth: "12.9%",
    icon: WalletIcon,
  },
  {
    title: "Total Predictions",
    value: 286417,
    growth: "18.7%",
    icon: BarChartIcon,
  },
  {
    title: "Prediction Accuracy",
    value: "94.2%",
    growth: "1.8%",
    icon: TargetIcon,
  },
];

const GATEPREDICT_BASE_RECORDS = [
  {
    rank: 1,
    wallet: "0x8F3d...A4E7",
    swatch: "purple",
    predictions: 12540,
    accuracy: 98.6,
    profit: 28430.75,
  },
  {
    rank: 2,
    wallet: "0x4B91...7D2F",
    swatch: "green",
    predictions: 10872,
    accuracy: 97.9,
    profit: 21970.4,
  },
  {
    rank: 3,
    wallet: "0xE2C9...B8A1",
    swatch: "pink",
    predictions: 9765,
    accuracy: 97.5,
    profit: 18642.1,
  },
  {
    rank: 4,
    wallet: "0x7A6E...4C3D",
    swatch: "blue",
    predictions: 8210,
    accuracy: 96.8,
    profit: 15830.25,
  },
  {
    rank: 5,
    wallet: "0x9D74...E1F9",
    swatch: "orange",
    predictions: 7983,
    accuracy: 96.1,
    profit: 14275.6,
  },
  {
    rank: 6,
    wallet: "0x3C18...9B5A",
    swatch: "purple",
    predictions: 7140,
    accuracy: 95.5,
    profit: 12190.8,
  },
];

const SOCIAL_COLUMNS = [
  { key: "rank", label: "Rank", type: "rank" },
  { key: "username", label: "User", type: "user", showVerified: true },
  {
    key: "votes",
    label: "Votes Cast",
    type: "number",
    icon: PeopleIcon,
    align: "right",
    sortable: true,
  },
  {
    key: "consensus",
    label: "Consensus",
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

const SOCIAL_BASE_STATS = [
  { title: "Total Voters", value: 6412, growth: "15.2%", icon: PeopleIcon },
  { title: "Votes Cast", value: 84290, growth: "21.6%", icon: BarChartIcon },
  { title: "Consensus Rate", value: "91.4%", growth: "2.1%", icon: TargetIcon },
];

const SOCIAL_BASE_RECORDS = [
  {
    rank: 1,
    username: "SignalQueen",
    wallet: "0x9a71...d4b3",
    verified: true,
    votes: 1482,
    consensus: 95.8,
    rewards: 6410,
  },
  {
    rank: 2,
    username: "CryptoWolf",
    wallet: "0x38f1...e7d2",
    verified: true,
    votes: 1320,
    consensus: 94.3,
    rewards: 5980,
  },
  {
    rank: 3,
    username: "PulseKing",
    wallet: "0x8b02...c61e",
    verified: true,
    votes: 1195,
    consensus: 93.7,
    rewards: 5340,
  },
  {
    rank: 4,
    username: "MarketHawk",
    wallet: "0x7c2d...f1e8",
    verified: false,
    votes: 1084,
    consensus: 92.1,
    rewards: 4870,
  },
  {
    rank: 5,
    username: "AlphaTrader",
    wallet: "0xaa19...b8e4",
    verified: true,
    votes: 960,
    consensus: 91.5,
    rewards: 4215,
  },
];

const CREATORS_COLUMNS = [
  { key: "rank", label: "Rank", type: "rank" },
  { key: "username", label: "Creator", type: "user", showVerified: true },
  {
    key: "markets",
    label: "Markets",
    type: "number",
    icon: PlusIcon,
    align: "right",
    sortable: true,
  },
  {
    key: "volume",
    label: "Volume (USDT)",
    type: "currency",
    align: "right",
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

const CREATORS_BASE_STATS = [
  { title: "Total Creators", value: 942, growth: "11.8%", icon: PeopleIcon },
  { title: "Markets Created", value: 3814, growth: "19.4%", icon: PlusIcon },
  {
    title: "Creator Volume",
    value: "$1.42M",
    growth: "14.2%",
    icon: CoinsIcon,
  },
];

const CREATORS_BASE_RECORDS = [
  {
    rank: 1,
    username: "OutlawDev",
    wallet: "0x632c...09af",
    verified: true,
    markets: 184,
    volume: 342500,
    rewards: 12840,
  },
  {
    rank: 2,
    username: "CryptoWolf",
    wallet: "0x38f1...e7d2",
    verified: true,
    markets: 162,
    volume: 289400,
    rewards: 10920,
  },
  {
    rank: 3,
    username: "SignalQueen",
    wallet: "0x9a71...d4b3",
    verified: true,
    markets: 141,
    volume: 241850,
    rewards: 9410,
  },
  {
    rank: 4,
    username: "ChainSage",
    wallet: "0x4e12...91c4",
    verified: true,
    markets: 128,
    volume: 198320,
    rewards: 7850,
  },
  {
    rank: 5,
    username: "OracleVee",
    wallet: "0x1d8a...3f77",
    verified: false,
    markets: 112,
    volume: 174600,
    rewards: 6730,
  },
];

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
      description: "Top Validators ranked by Validations Accuracy and Rewards.",
      icon: ShieldCheckIcon,
    },
    searchPlaceholder: "Search username or wallet...",
    columns: TRUTH_COLUMNS,
    sortOptions: TRUTH_SORT_OPTIONS,
    defaultSortKey: "accuracy",
    showTimeframes: true,
    timeframes: buildTimeframeSeries(TRUTH_BASE_STATS, TRUTH_BASE_RECORDS, [
      "validations",
      "rewards",
    ]),
    tableHeader: {
      icon: ShieldCheckIcon,
      title: "Truth Leaderboard",
      subtitle: "(Validations)",
      infoTooltip:
        "Top validators ranked by resolved validation volume, accuracy rate, and earned SIGNAL rewards.",
    },
  },
  predictions: {
    sourceTabs: PREDICTION_SOURCE_TABS,
    sourceLabel: "Prediction Source:",
    sourceInfoTooltip:
      "Switch between EdgeMarket native predictions and connected GatePredict wallet performance.",
    defaultSource: "edgemarket",
    sources: {
      edgemarket: {
        copy: {
          title: "Prediction",
          subtitle: "Leaderboard",
          description:
            "Top participants ranked by prediction accuracy and rewards.",
          icon: BarChartV2Icon,
        },
        searchPlaceholder: "Search username or wallet...",
        columns: EDGEMARKET_COLUMNS,
        sortOptions: [
          { key: "predictions", label: "Predictions", icon: BarChartIcon },
          { key: "accuracy", label: "Accuracy", icon: TargetIcon },
          { key: "rewards", label: "Rewards", icon: PlusIcon },
        ],
        defaultSortKey: "accuracy",
        showTimeframes: true,
        timeframes: buildTimeframeSeries(
          EDGEMARKET_BASE_STATS,
          EDGEMARKET_BASE_RECORDS,
          ["predictions", "rewards"],
        ),
      },
      gatepredict: {
        copy: {
          title: "Prediction",
          subtitle: "Leaderboard",
          description:
            "Top participants ranked by prediction accuracy and profit.",
          icon: TrendingUpIcon,
        },
        searchPlaceholder: "Search wallet address...",
        columns: GATEPREDICT_COLUMNS,
        sortOptions: [
          { key: "predictions", label: "Predictions", icon: BarChartIcon },
          { key: "accuracy", label: "Accuracy", icon: TargetIcon },
          { key: "profit", label: "Profit", icon: CoinsIcon },
        ],
        defaultSortKey: "predictions",
        showTimeframes: true,
        timeframes: buildTimeframeSeries(
          GATEPREDICT_BASE_STATS,
          GATEPREDICT_BASE_RECORDS,
          ["predictions", "profit"],
        ),
      },
    },
  },
  // social: {
  //   copy: {
  //     title: "Social Votes",
  //     subtitle: "Leaderboard",
  //     description:
  //       "Top community voters ranked by participation, consensus, and rewards.",
  //     icon: PeopleIcon,
  //   },
  //   searchPlaceholder: "Search username or wallet...",
  //   columns: SOCIAL_COLUMNS,
  //   sortOptions: [
  //     { key: "votes", label: "Votes", icon: PeopleIcon },
  //     { key: "consensus", label: "Consensus", icon: TargetIcon },
  //     { key: "rewards", label: "Rewards", icon: CoinsIcon },
  //   ],
  //   defaultSortKey: "votes",
  //   showTimeframes: true,
  //   timeframes: buildTimeframeSeries(SOCIAL_BASE_STATS, SOCIAL_BASE_RECORDS, [
  //     "votes",
  //     "rewards",
  //   ]),
  //   tableHeader: {
  //     icon: PeopleIcon,
  //     title: "Social Votes Leaderboard",
  //     infoTooltip:
  //       "Top community voters ranked by active votes, consensus alignment, and SIGNAL rewards.",
  //   },
  // },
  // creators: {
  //   copy: {
  //     title: "Creators",
  //     subtitle: "Leaderboard",
  //     description:
  //       "Top market creators ranked by markets created, volume, and rewards.",
  //     icon: PlusIcon,
  //   },
  //   searchPlaceholder: "Search username or wallet...",
  //   columns: CREATORS_COLUMNS,
  //   sortOptions: [
  //     { key: "markets", label: "Markets", icon: PlusIcon },
  //     { key: "volume", label: "Volume", icon: CoinsIcon },
  //     { key: "rewards", label: "Rewards", icon: BarChartIcon },
  //   ],
  //   defaultSortKey: "markets",
  //   showTimeframes: true,
  //   timeframes: buildTimeframeSeries(
  //     CREATORS_BASE_STATS,
  //     CREATORS_BASE_RECORDS,
  //     ["markets", "volume", "rewards"],
  //   ),
  //   tableHeader: {
  //     icon: PlusIcon,
  //     title: "Creators Leaderboard",
  //     infoTooltip:
  //       "Top market creators ranked by published markets, total liquidity volume, and earned rewards.",
  //   },
  // },
};

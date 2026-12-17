// "Connect to Edge Market" modal (components/modals/ConnectModal.jsx), opened by
// the Connect button in the top bar. Choosing "Connect with Wallet" opens
// ConnectWalletModal; picking any other option signs the visitor in directly
// (a stand-in until the sign-in API exists).

export const CONNECT_MODAL_COPY = {
  // "Connect to Edge Market", with "Edge" highlighted
  titleStart: "Connect to",
  titleHighlight: "Edge",
  titleEnd: "Market",
  // Two lines on desktop, broken where the Figma modal breaks them; they run on as
  // one paragraph on phones
  subtitleLines: [
    "Connect your account to place predictions,",
    "earn SIGNAL rewards and track your performance.",
  ],
  closeLabel: "Close",
};

// `id` picks the button's look and icon in ConnectModal.jsx
export const CONNECT_OPTIONS = [
  { id: "wallet", label: "Connect with Wallet" },
  { id: "telegram", label: "Continue with Telegram" },
  { id: "x", label: "Continue with X" },
  { id: "email", label: "Continue with Email" },
];

// "Connect Wallet" modal (components/modals/ConnectWalletModal.jsx)
export const CONNECT_WALLET_MODAL_COPY = {
  title: "Connect Wallet",
  subtitle: "Choose your wallet to connect and start predicting.",
  closeLabel: "Close",
};

export const WALLET_OPTIONS = [
  { id: "metamask", label: "MetaMask", featured: true },
  { id: "trust-wallet", label: "Trust Wallet" },
  { id: "wallet-connect", label: "WalletConnect" },
  { id: "coinbase-wallet", label: "Coinbase Wallet" },
  { id: "okx-wallet", label: "OKX Wallet" },
  { id: "gate-wallet", label: "Gate Wallet" },
];

export const WALLET_TRUST_BADGES = [
  { id: "secure", label: "Secure Connection" },
  { id: "non-custodial", label: "Non-Custodial" },
  { id: "keys", label: "Your Keys, Your Assets" },
];

export const CONNECT_WALLET_GLOBE_IMAGE = "/images/hero-earth.jpg";

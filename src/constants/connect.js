// "Connect to Edge Market" modal (components/modals/ConnectModal.jsx), opened by
// the Connect button in the top bar. Wallet opens ConnectWalletModal, Telegram
// opens ConnectTelegramModal, X opens ConnectXModal and Email opens ConnectEmailModal.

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
  // Takes the subtitle's place while the wallet is open
  pending: "Confirm in your wallet. Signing in is free.",
  closeLabel: "Close",
};

// Shown in the subtitle's place too, so keep them about as short as the subtitle
export const WALLET_LOGIN_ERRORS = {
  rejected: "You cancelled the request in your wallet.",
  alreadyOpen: "Open your wallet, a request is waiting there.",
  unsupported: "This type of wallet is not supported yet.",
  blocked: "This account is blocked.",
  tooMany: "Too many tries. Please wait a few minutes.",
  offline: "Could not reach the server. Please try again.",
  failed: "Could not sign in. Please try again.",
};

// `thirdwebId` is the wallet's name in thirdweb (lib/thirdweb.js). thirdweb does not
// list Gate Wallet, so it connects by scanning the WalletConnect QR code.
export const WALLET_OPTIONS = [
  { id: "metamask", label: "MetaMask", featured: true, thirdwebId: "io.metamask" },
  { id: "trust-wallet", label: "Trust Wallet", thirdwebId: "com.trustwallet.app" },
  { id: "wallet-connect", label: "WalletConnect", thirdwebId: "walletConnect" },
  { id: "coinbase-wallet", label: "Coinbase Wallet", thirdwebId: "com.coinbase.wallet" },
  { id: "okx-wallet", label: "OKX Wallet", thirdwebId: "com.okex.wallet" },
  { id: "gate-wallet", label: "Gate Wallet", thirdwebId: "walletConnect" },
];

export const WALLET_TRUST_BADGES = [
  { id: "secure", label: "Secure Connection" },
  { id: "non-custodial", label: "Non-Custodial" },
  { id: "keys", label: "Your Keys, Your Assets" },
];

// Size shared by the Connect Wallet, X, Email (and Telegram) modals from md up, so
// moving between them never changes the modal's size: 768px wide at every width
// from md (the bottom padding leaves room for the globe)
export const CONNECT_STEP_DIALOG_SIZE = "md:h-160 md:max-w-3xl md:px-8 md:pt-7 md:pb-24";

// Globe along the bottom of the Connect Wallet, Telegram, X and Email modals (ModalGlobe.jsx)
export const CONNECT_GLOBE_IMAGE = "/images/hero-earth.jpg";

// "Connect with X" modal (components/modals/ConnectXModal.jsx)
export const CONNECT_X_MODAL_COPY = {
  title: "Connect with X",
  subtitle: "Link your X account to join, predict and earn SIGNAL rewards.",
  stepsLabel: "How it works",
  connectLabel: "Connect with X",
  cancelLabel: "Cancel",
  closeLabel: "Close",
};

// `icon` is a key of STEP_ICONS in ConnectXModal.jsx
export const CONNECT_X_STEPS = [
  { id: "open", icon: "x", label: "Open the X app or X.com" },
  { id: "authorise", icon: "sign-in", label: "Sign in and authorise EdgeMarket" },
  { id: "connected", icon: "check", label: "Your X account will be connected" },
];

// "Connect with Telegram" modal (components/modals/ConnectTelegramModal.jsx)
export const CONNECT_TELEGRAM_MODAL_COPY = {
  title: "Connect with Telegram",
  subtitle: "Link your Telegram account to join, predict and earn SIGNAL rewards.",
  stepsLabel: "How it works",
  connectLabel: "Connect Telegram",
  cancelLabel: "Cancel",
  closeLabel: "Close",
};

// `icon` is a key of STEP_ICONS in ConnectTelegramModal.jsx
export const CONNECT_TELEGRAM_STEPS = [
  { id: "open", icon: "telegram", label: "Open Telegram" },
  { id: "start", icon: "user", label: "Tap “Start” in our official bot" },
  { id: "connected", icon: "check", label: "Your account will be connected automatically", compact: true },
];

// "Connect with Email" modal (components/modals/ConnectEmailModal.jsx)
export const CONNECT_EMAIL_MODAL_COPY = {
  title: "Connect with Email",
  subtitle: "Create your EdgeMarket account with your email to start predicting and earn SIGNAL rewards.",
  emailPlaceholder: "Enter your email address",
  passwordPlaceholder: "Create a password",
  confirmPlaceholder: "Confirm your password",
  showPassword: "Show password",
  hidePassword: "Hide password",
  showLabel: "Show",
  hideLabel: "Hide",
  termsStart: "I agree to the",
  termsLink: "Terms of Use",
  termsAnd: "and",
  privacyLink: "Privacy Policy",
  submitLabel: "Create Account",
  orLabel: "or",
  haveAccount: "Already have an account?",
  logInLabel: "Log In",
  closeLabel: "Close",
  passwordTooShort: "Use at least 8 characters.",
  passwordMismatch: "Passwords don't match.",
};

export const MIN_PASSWORD_LENGTH = 8;

// Illustrations beside the Telegram, X and Email modals (desktop only), from public/images
export const CONNECT_ART = {
  phoneX: "/images/PhoneX.png",
  phoneTelegram: "/images/phoneTelegram.png",
  ringGlow: "/images/Ring glow.png",
  envelope: "/images/Envelope.png",
  card: "/images/EdgeMarket card.png",
  platformRing: "/images/Platform ring.png",
};

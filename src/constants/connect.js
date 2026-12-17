// "Connect to Edge Market" modal (components/modals/ConnectModal.jsx), opened by
// the Connect button in the top bar. Wallet opens ConnectWalletModal, X opens
// ConnectXModal and Email opens ConnectEmailModal; Telegram signs the visitor in
// directly (a stand-in until the sign-in API exists).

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

// Size shared by the Connect Wallet, X and Email modals from md up, so moving
// between them never changes the modal's size (the bottom padding leaves room
// for the globe)
export const CONNECT_STEP_DIALOG_SIZE = "md:h-160 md:max-w-3xl md:px-8 md:pt-7 md:pb-24 lg:max-w-4xl";

// Globe along the bottom of the Connect Wallet, X and Email modals (ModalGlobe.jsx)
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

// Illustrations beside the X and Email modals (desktop only), from public/images
export const CONNECT_ART = {
  phoneX: "/images/PhoneX.png",
  ringGlow: "/images/Ring glow.png",
  envelope: "/images/Envelope.png",
  card: "/images/EdgeMarket card.png",
  platformRing: "/images/Platform ring.png",
};

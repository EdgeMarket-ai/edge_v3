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

// How the visitor signed in, by the user's `loginProvider`, as the backend sends it
export const LOGIN_PROVIDER_LABELS = {
  wallet: "Wallet",
  telegram: "Telegram",
  x: "X",
  email: "Email",
};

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
  // Takes the subtitle's place while the window of X is open
  pending: "Waiting for X. Please sign in and authorise in the window that opens.",
  pendingLabel: "Please wait...",
  cancelLabel: "Cancel",
  closeLabel: "Close",
};

// Shown in the subtitle's place too, so keep them about as short as the subtitle
export const X_LOGIN_ERRORS = {
  cancelled: "The X window was closed. Please try again to connect.",
  windowBlocked: "Your browser blocked the X window. Allow pop-ups and try again.",
  expired: "This X login has expired. Please try again to connect.",
  blocked: "This account is blocked.",
  tooMany: "Too many tries. Please wait a few minutes and try again.",
  offline: "Could not reach the server. Please try again in a moment.",
  failed: "Could not sign in with X. Please try again.",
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
  // Takes the subtitle's place while Telegram's window is open
  pending: "Waiting for Telegram. Please confirm in the window that it opens.",
  pendingLabel: "Please wait...",
  cancelLabel: "Cancel",
  closeLabel: "Close",
};

// Shown in the subtitle's place too, so keep them about as short as the subtitle
export const TELEGRAM_LOGIN_ERRORS = {
  cancelled: "The Telegram window was closed. Please try again to connect.",
  unreachable: "Telegram did not open. Check your connection or VPN and try again.",
  expired: "This Telegram login has expired. Please try again to connect.",
  blocked: "This account is blocked.",
  tooMany: "Too many tries. Please wait a few minutes and try again.",
  offline: "Could not reach the server. Please try again in a moment.",
  failed: "Could not sign in with Telegram. Please try again.",
};

// `icon` is a key of STEP_ICONS in ConnectTelegramModal.jsx
export const CONNECT_TELEGRAM_STEPS = [
  { id: "phone", icon: "user", label: "Enter your phone number" },
  { id: "confirm", icon: "telegram", label: "Confirm in your Telegram app" },
  { id: "connected", icon: "check", label: "Your account will be connected automatically", compact: true },
];

// "Connect with Email" modal (components/modals/ConnectEmailModal.jsx)
export const CONNECT_EMAIL_MODAL_COPY = {
  title: "Connect with Email",
  emailPlaceholder: "Enter your email address",
  confirmPlaceholder: "Confirm your password",
  showPassword: "Show password",
  hidePassword: "Hide password",
  showLabel: "Show",
  hideLabel: "Hide",
  termsStart: "I agree to the",
  termsLink: "Terms of Use",
  termsAnd: "and",
  privacyLink: "Privacy Policy",
  pendingLabel: "Please wait...",
  orLabel: "or",
  logInLabel: "Log In",
  closeLabel: "Close",
  passwordTooShort: "Use at least 8 characters.",
  passwordMismatch: "Passwords don't match.",
  forgotLabel: "Forgot password?",
  codeSentTo: "We sent a code to",
  codePlaceholder: "Enter the 6-digit code",
  codeHint: "The code works for 10 minutes. No email? Check your spam folder.",
  changeEmailLabel: "Change email",
  resendLabel: "Send a new code",
  resendInLabel: "New code in",
};

// Fits the tallest step with an error line, so no step changes the modal's size on phones
export const EMAIL_MODAL_PHONE_HEIGHT = "h-150";

// The steps of that modal. All have the same size; only the form and the subtitle change.
export const EMAIL_STEPS = {
  signup: {
    subtitle: "Create your EdgeMarket account with your email to start predicting and earn SIGNAL rewards.",
    passwordPlaceholder: "Create a password",
    submitLabel: "Create Account",
    switchQuestion: "Already have an account?",
  },
  login: {
    subtitle: "Log in with your email to keep predicting and earning SIGNAL rewards.",
    passwordPlaceholder: "Enter your password",
    submitLabel: "Log In",
    switchQuestion: "New to EdgeMarket?",
  },
  // Also for accounts from the old site, which have no password yet
  reset: {
    subtitle: "Choose a new password. We will email you a code to confirm it is you.",
    passwordPlaceholder: "Create a new password",
    submitLabel: "Send Code",
    switchQuestion: "Remember your password?",
  },
  code: {
    subtitle: "Almost done. Confirm your email with the code we just sent you.",
    submitLabel: "Confirm",
  },
};

export const EMAIL_LOGIN_ERRORS = {
  invalid: "Check your email address and try again.",
  wrongPassword: "Wrong email or password. From the old site? Use “Forgot password?” once.",
  wrongCode: "This code is wrong or has expired.",
  blocked: "This account is blocked.",
  tooMany: "Too many tries. Please wait a little and try again.",
  notSent: "We could not send the email. Please try again.",
  offline: "Could not reach the server. Please try again.",
  failed: "Something went wrong. Please try again.",
};

// The same rules as the backend (utils/password.js and services/emailCode.js)
export const MIN_PASSWORD_LENGTH = 8;
export const MAX_PASSWORD_LENGTH = 128;
export const EMAIL_CODE_LENGTH = 6;
export const RESEND_WAIT_SECONDS = 60;

// Illustrations beside the Telegram, X and Email modals (desktop only), from public/images
export const CONNECT_ART = {
  phoneX: "/images/PhoneX.png",
  phoneTelegram: "/images/phoneTelegram.png",
  ringGlow: "/images/Ring glow.png",
  envelope: "/images/Envelope.png",
  card: "/images/EdgeMarket card.png",
  platformRing: "/images/Platform ring.png",
};

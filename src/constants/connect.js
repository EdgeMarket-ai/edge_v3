// "Connect to Edge Market" modal (components/modals/ConnectModal.jsx), opened by
// the Connect button in the top bar. Picking any option connects the visitor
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

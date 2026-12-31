import { BNB_CHAIN } from "@/config/chain";
import { THIRDWEB_CLIENT_ID } from "@/config/env";

// thirdweb is large, so it is not part of the page: it is downloaded the first
// time this function runs. The browser keeps it, later calls are instant.
const loadThirdweb = () => Promise.all([import("thirdweb"), import("thirdweb/wallets"), import("thirdweb/chains")]);

/** The visitor closed the QR code: they changed their mind, nothing went wrong. */
export class WalletCancelledError extends Error {
  constructor() {
    super("The wallet QR code was closed");
    this.name = "WalletCancelledError";
  }
}

/**
 * Downloads thirdweb ahead of the click. Without this a wallet that opens a popup
 * (Coinbase) can be blocked, because browsers allow popups only right after a click.
 */
export function preloadThirdweb() {
  loadThirdweb().catch(() => {}); // the real call reports the error
}

/**
 * Connects a wallet and returns `{ address, signMessage, disconnect }`.
 * An installed browser extension opens directly. Otherwise thirdweb shows a
 * WalletConnect QR code on a computer and opens the wallet's app on a phone.
 */
export async function connectWallet(thirdwebId) {
  if (!THIRDWEB_CLIENT_ID) throw new Error("NEXT_PUBLIC_THIRDWEB_CLIENT_ID is missing (see .env.example)");

  const [{ createThirdwebClient }, { createWallet, injectedProvider }, { defineChain }] = await loadThirdweb();
  const client = createThirdwebClient({ clientId: THIRDWEB_CLIENT_ID });

  const isCoinbase = thirdwebId === "com.coinbase.wallet";
  // Coinbase can also make "smart" wallets. Those are contracts and their signatures
  // cannot be checked the way the backend does it, so only normal wallets are offered.
  const wallet = isCoinbase
    ? createWallet(thirdwebId, { walletConfig: { options: "eoaOnly" } })
    : createWallet(thirdwebId);

  let account;
  if (isCoinbase || (thirdwebId !== "walletConnect" && injectedProvider(thirdwebId))) {
    console.log(`[wallet] opening ${thirdwebId}`);
    // No chain here: signing in works on any network, so nobody is asked to switch
    account = await wallet.connect({ client });
  } else {
    console.log("[wallet] no browser extension for this choice, using WalletConnect");
    // Closing the QR code leaves thirdweb's own promise waiting forever, so it is
    // raced against one that ends when the QR code is closed.
    account = await new Promise((resolve, reject) => {
      const qrOptions = { onCancel: () => reject(new WalletCancelledError()) };
      const options = thirdwebId === "walletConnect" ? qrOptions : { walletConnect: qrOptions };
      wallet.connect({ client, chain: defineChain(BNB_CHAIN.id), ...options }).then(resolve, reject);
    });
  }

  return {
    address: account.address,
    signMessage: (message) => account.signMessage({ message }),
    disconnect: () => wallet.disconnect(),
  };
}

/** The browser did not let thirdweb open the window of X. */
export class XWindowBlockedError extends Error {
  constructor() {
    super("The browser blocked the window of X");
    this.name = "XWindowBlockedError";
    this.reason = "windowBlocked"; // key of X_LOGIN_ERRORS
  }
}

async function createXWallet() {
  if (!THIRDWEB_CLIENT_ID) throw new Error("NEXT_PUBLIC_THIRDWEB_CLIENT_ID is missing (see .env.example)");
  const [{ createThirdwebClient }, { inAppWallet }] = await loadThirdweb();
  return { wallet: inAppWallet(), client: createThirdwebClient({ clientId: THIRDWEB_CLIENT_ID }) };
}

/**
 * Downloads what the X login needs ahead of the click, as preloadThirdweb() does for wallets.
 * thirdweb loads these parts only when it is used, so we ask it for a saved login. There is
 * never one, because connectX() is always followed by disconnect().
 */
export function preloadX() {
  createXWallet()
    .then(({ wallet, client }) => wallet.autoConnect({ client }))
    .catch(() => {}); // no saved login, or the real call reports the error
}

/**
 * Opens the window of X. Returns the wallet thirdweb keeps for that X account, with the same
 * shape as connectWallet(), or null when the visitor closed the window. Always disconnect it.
 */
export async function connectX() {
  const { wallet, client } = await createXWallet();
  let account;
  try {
    account = await wallet.connect({ client, strategy: "x" });
  } catch (error) {
    // thirdweb has no error codes for these, only texts
    if (/closed login window/i.test(error?.message)) return null;
    if (/opening pop-?up/i.test(error?.message)) throw new XWindowBlockedError();
    throw error;
  }
  return {
    address: account.address,
    signMessage: (message) => account.signMessage({ message }),
    disconnect: () => wallet.disconnect(),
  };
}

/** 0x1234...abcd */
export function shortAddress(address) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

/** thom...@gmail.com. A short name stays whole: ali@gmail.com */
export function shortEmail(email) {
  const at = email.lastIndexOf("@");
  return at <= 7 ? email : `${email.slice(0, 4)}...${email.slice(at)}`;
}

/** The wallet or email a visitor signed in with, short enough for the top bar. Null when unknown. */
export function shortAccount(loginProvider, account) {
  if (!account) return null;
  if (loginProvider === "wallet") return shortAddress(account);
  if (loginProvider === "email") return shortEmail(account);
  return `@${account}`;
}

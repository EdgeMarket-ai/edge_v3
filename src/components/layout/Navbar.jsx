"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronIcon,
  ConnectIcon,
  LogoutIcon,
  MailIcon,
  MenuIcon,
  PeopleIcon,
  ProfileIcon,
  ShieldIcon,
  TelegramIcon,
  TrendIcon,
  TrophyIcon,
  WalletIcon,
  XLogoIcon,
} from "@/components/icons";
import { LOGIN_PROVIDER_LABELS } from "@/constants/connect";
import {
  NAV_COPY,
  NAV_LINKS,
  PRIMARY_LINK,
  PROFILE_MENU,
  SIGNAL_BALANCE,
  SIGNAL_BALANCE_COPY,
  SIGNAL_FORMAT_OPTIONS,
} from "@/constants/navigation";
import { ROUTES, isActivePath } from "@/constants/routes";
import ConnectModal from "@/components/modals/ConnectModal";
import ConnectEmailModal from "@/components/modals/ConnectEmailModal";
import ConnectTelegramModal from "@/components/modals/ConnectTelegramModal";
import ConnectWalletModal from "@/components/modals/ConnectWalletModal";
import ConnectXModal from "@/components/modals/ConnectXModal";
import { useSession } from "@/hooks/useSession";
import { useSlidingPill } from "@/hooks/useSlidingPill";
import { useWalletAuth } from "@/hooks/useWalletAuth";
import { preloadThirdweb } from "@/lib/thirdweb";
import { shortAccount } from "@/utils/account";
import HamburgerMenu from "./HamburgerMenu";
import ProfileMenu from "./ProfileMenu";
import ThemeToggle from "./ThemeToggle";

// Shared with BottomNav.jsx
export const NAV_ICONS = {
  trend: TrendIcon,
  shield: ShieldIcon,
  people: PeopleIcon,
  trophy: TrophyIcon,
  profile: ProfileIcon,
};

// Icon of each way to sign in (keys are the ids in constants/connect.js)
const LOGIN_PROVIDER_ICONS = {
  wallet: WalletIcon,
  telegram: TelegramIcon,
  x: XLogoIcon,
  email: MailIcon,
};

// Connect options that open a modal of their own (the rest sign in straight away)
const NEXT_MODALS = ["wallet", "telegram", "x", "email"];

const PILL_CLASS = "flex items-center rounded-full border transition";
const POPOVER_CLASS =
  "absolute right-0 top-full z-50 mt-2 w-60 rounded-2xl border border-blue/40 bg-surface p-3 shadow-[0_12px_32px_rgba(0,0,0,0.5),0_0_16px_rgba(37,99,235,0.28)] light:shadow-[0_12px_32px_rgba(15,23,42,0.15)]";

export default function Navbar({ onConnect }) {
  const [openMenu, setOpenMenu] = useState(null);
  // Stand-in for X until its sign-in API exists
  const [mockProvider, setMockProvider] = useState(null);
  const { user, checking, logout } = useSession();
  const { pendingWallet, error: walletError, login, cancelLogin } = useWalletAuth();
  // How the visitor is signed in, for the top bar and the account menu. Null when they are not.
  const provider = user?.loginProvider ?? mockProvider;
  const connection = provider
    ? {
        Icon: LOGIN_PROVIDER_ICONS[provider],
        label: LOGIN_PROVIDER_LABELS[provider],
        account: shortAccount(provider, user?.account),
      }
    : null;
  // The backend picks the amount by how the visitor signed in: a wallet gives the tokens in it,
  // anything else the SIGNAL earned here. Null when the blockchain could not be read.
  const balance = user ? user.balance : SIGNAL_BALANCE;
  const balanceCopy = SIGNAL_BALANCE_COPY[user?.balanceType ?? "off-chain"];
  const signalBalance =
    balance?.toLocaleString("en-US", SIGNAL_FORMAT_OPTIONS) ??
    NAV_COPY.signalUnknown;
  const headerRef = useRef(null);
  const PrimaryIcon = NAV_ICONS[PRIMARY_LINK.icon];
  const pathname = usePathname();
  const primaryActive = isActivePath(pathname, PRIMARY_LINK.href);
  const profileActive = isActivePath(pathname, ROUTES.profile);
  const navIndex = NAV_LINKS.findIndex(({ href }) => isActivePath(pathname, href));
  const { containerRef: navRef, pillRef: navPillRef, moveTo: moveNavPill } = useSlidingPill(navIndex);

  const menuOpen = openMenu === "nav";
  const signalOpen = openMenu === "signal";
  const connectOpen = openMenu === "connect";
  const walletOpen = openMenu === "wallet";
  const telegramOpen = openMenu === "telegram";
  const xOpen = openMenu === "x";
  const emailOpen = openMenu === "email";
  const profileOpen = openMenu === "profile";

  useEffect(() => {
    if (!openMenu) return;
    const onPointerDown = (e) => {
      // While a wallet signs in, clicks outside belong to thirdweb's QR code
      if (pendingWallet) return;
      if (!headerRef.current?.contains(e.target)) setOpenMenu(null);
    };
    // Escape from a sign-in method's modal steps back to the Connect chooser
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      if (openMenu === "wallet") cancelLogin();
      setOpenMenu(NEXT_MODALS.includes(openMenu) ? "connect" : null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenu, pendingWallet, cancelLogin]);

  // Wallet, Telegram, X and Email each open their own next modal (NEXT_MODALS).
  // X does not really sign in yet; this is a stand-in until its API exists.
  function finishConnect(method, detail) {
    setMockProvider(method);
    setOpenMenu(null);
    onConnect?.(method, detail);
  }

  // The modal stays open while the wallet signs in, and after an error to try again
  async function handleWalletSelect(walletId) {
    const signedInUser = await login(walletId);
    if (!signedInUser) return;
    setOpenMenu(null);
    onConnect?.("wallet", walletId);
  }

  function handleSignedIn(method) {
    setOpenMenu(null);
    onConnect?.(method);
  }

  function handleConnectSelect(method) {
    if (method === "wallet") preloadThirdweb();
    if (NEXT_MODALS.includes(method)) {
      setOpenMenu(method);
      return;
    }
    finishConnect(method);
  }

  // Closing a sign-in method's modal (×, Cancel or backdrop) returns to the Connect chooser
  const backToConnect = () => setOpenMenu("connect");

  function closeWalletModal() {
    cancelLogin();
    backToConnect();
  }

  function handleDisconnect() {
    logout();
    setMockProvider(null);
    setOpenMenu(null);
  }

  return (
    <header
      ref={headerRef}
      className="site-header sticky top-0 z-50 w-full border-b border-blue/15 bg-nav light:border-black/5"
    >
      {/* From xl up, sizes come from the --nav-* variables in globals.css, which
          scale with the screen so everything fits on one line at any desktop width. */}
      <div className="flex h-14 items-center justify-between gap-2 whitespace-nowrap px-4 sm:px-8 md:h-16 md:gap-3 lg:px-16 xl:h-(--nav-height) xl:px-(--nav-pad-x)">
        {/* Left: the hamburger stays in the top-left corner on every screen size */}
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-3 md:shrink-0 md:gap-5 xl:gap-(--nav-gap-left)">
          <button
            type="button"
            onClick={() => setOpenMenu((cur) => (cur === "nav" ? null : "nav"))}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={NAV_COPY.openMenuLabel}
            className="-ml-1.5 flex size-8 shrink-0 cursor-pointer items-center justify-center text-primary md:ml-0 md:size-10 xl:size-(--nav-pill-h)"
          >
            {/* Glowing bars, no outline (the SVG's box includes room for the glow) */}
            <MenuIcon size={36} className="pointer-events-none shrink-0 md:size-11" />
          </button>

          <Link
            href={ROUTES.home}
            className="flex min-w-0 items-center gap-1"
            aria-label={NAV_COPY.brandAriaLabel}
          >
            <Image
              src="/images/logo.png"
              alt=""
              width={88}
              height={74}
              preload
              className="h-7 w-auto shrink-0 md:h-9 xl:h-(--nav-logo-h) light:hidden"
            />
            <Image
              src="/images/logo2.png"
              alt=""
              width={1297}
              height={1213}
              preload
              className="hidden h-7 w-auto shrink-0 md:h-9 xl:h-(--nav-logo-h) light:block"
            />
            <span className="truncate text-wordmark font-bold tracking-tight md:hidden">
              <span className="text-orange-text">{NAV_COPY.brandNameStart}</span>
              <span className="text-blue">{NAV_COPY.brandNameEnd}</span>
            </span>
          </Link>

          {/* The current page's link is the orange pill; the others are plain */}
          <Link
            href={PRIMARY_LINK.href}
            aria-current={primaryActive ? "page" : undefined}
            className={`${PILL_CLASS} hidden h-10 gap-2 px-4 text-base font-medium text-primary xl:flex xl:h-(--nav-pill-h) xl:gap-(--nav-pill-gap) xl:px-(--nav-pill-px) xl:text-(length:--nav-font) ${
              primaryActive ? "pill-orange-neon" : "border-transparent hover:text-yellow"
            }`}
          >
            <PrimaryIcon size={18} className="shrink-0 text-yellow xl:size-(--nav-icon)" />
            {PRIMARY_LINK.label}
          </Link>

          <nav
            ref={navRef}
            aria-label="Primary"
            // No inner padding: the active page's pill sits flush against the group's border
            className={`${PILL_CLASS} relative hidden h-10 gap-1 border-neutral-outline/60 xl:flex xl:h-(--nav-pill-h)`}
          >
            {/* The current page's orange pill, sliding from link to link (useSlidingPill) */}
            <span
              ref={navPillRef}
              aria-hidden="true"
              className="pill-orange-neon pointer-events-none absolute inset-y-0 left-0 rounded-full opacity-0 transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            />
            {NAV_LINKS.map(({ label, href, icon }, index) => {
              const NavIcon = NAV_ICONS[icon];
              const active = isActivePath(pathname, href);
              return (
                <Link
                  key={label}
                  href={href}
                  data-pill-item
                  onClick={() => moveNavPill(index)}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex h-full items-center gap-2 rounded-full border-2 border-transparent px-3 text-base font-medium transition-colors xl:gap-(--nav-pill-gap) xl:px-(--nav-link-px) xl:text-(length:--nav-font) ${
                    active ? "text-primary" : "text-body hover:text-yellow"
                  }`}
                >
                  <NavIcon size={18} className="shrink-0 xl:size-(--nav-icon)" />
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right: theme switch (md up), then Connect until the visitor connects and
            the SIGNAL dropdown after, on every screen size; then the profile icon
            (md up, once connected) or the account menu on phones. The dropdown's button also names the wallet or email from md up;
            phones have no room for it and mark the account menu's button instead. */}
        <div className="flex shrink-0 items-center gap-1.5 md:gap-4 xl:gap-(--nav-gap-right)">
          <ThemeToggle className="hidden md:flex" />

          {connection ? (
            <div className="relative">
              <button
                type="button"
                aria-expanded={signalOpen}
                aria-haspopup="menu"
                onClick={() => setOpenMenu((cur) => (cur === "signal" ? null : "signal"))}
                className={`${PILL_CLASS} h-8 cursor-pointer gap-1 border-2 border-yellow/80 px-2.5 md:h-10 md:gap-2 md:px-4 xl:h-(--nav-pill-h) xl:gap-(--nav-pill-gap) xl:px-(--nav-pill-px)`}
              >
                <span className="hidden items-center gap-2 text-primary md:flex">
                  <span
                    aria-hidden="true"
                    className="size-2 shrink-0 rounded-full bg-success shadow-[0_0_6px_var(--success)] xl:size-2.5"
                  />
                  <connection.Icon size={18} className="shrink-0 xl:size-(--nav-icon)" />
                  <span className="max-w-44 truncate text-sm font-medium">
                    {connection.account ?? connection.label}
                  </span>
                  <span aria-hidden="true" className="h-5 w-px shrink-0 bg-yellow/50" />
                </span>
                <span className="text-xs font-bold tracking-tight text-yellow md:text-base xl:text-(length:--nav-font)">
                  {NAV_COPY.signalLabel}
                </span>
                <span className="text-xs font-medium text-yellow md:text-base md:text-primary xl:text-(length:--nav-font)">
                  {signalBalance}
                </span>
                <ChevronIcon
                  direction="down"
                  size={12}
                  className={`text-yellow transition-transform ${signalOpen ? "rotate-180" : ""}`}
                />
              </button>

              {signalOpen ? (
                <div role="menu" aria-label={NAV_COPY.signalMenuTitle} className={POPOVER_CLASS}>
                  <div className="mb-3 flex items-center gap-2.5 border-b border-blue/20 pb-3 text-primary">
                    <connection.Icon size={22} className="shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-1.5 text-xs font-semibold text-success">
                        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-success" />
                        {NAV_COPY.connectedWithLabel} {connection.label}
                      </p>
                      {connection.account ? (
                        <p className="truncate text-sm font-semibold" title={user.account}>
                          {connection.account}
                        </p>
                      ) : null}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-x-3 border-b border-blue/20 pb-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-muted">
                      {NAV_COPY.signalMenuTitle}
                    </span>
                    <span className="ml-auto text-sm font-bold text-yellow">
                      {signalBalance} {NAV_COPY.signalLabel}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-col gap-1.5 text-sm">
                    <div className="flex items-center justify-between text-body">
                      <span className="text-muted">{NAV_COPY.signalNetworkLabel}</span>
                      <span className="font-semibold text-primary">
                        {balanceCopy.network}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-body">
                      <span className="text-muted">{NAV_COPY.signalStatusLabel}</span>
                      <span className="font-semibold text-blue">{balanceCopy.mode}</span>
                    </div>
                  </div>
                  {/* From md up only: phones have Disconnect in the account menu */}
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleDisconnect}
                    className="mt-2 hidden w-full cursor-pointer items-center gap-2 border-t border-blue/20 pt-3 text-left text-sm font-semibold text-danger transition hover:brightness-125 md:flex"
                  >
                    <LogoutIcon size={18} className="shrink-0" />
                    {PROFILE_MENU.disconnectLabel}
                  </button>
                </div>
              ) : null}
            </div>
          ) : checking ? (
            // An empty pill of Connect's size, so someone who is signed in never sees "Connect" first
            <span
              role="status"
              aria-label={NAV_COPY.checkingLabel}
              className="h-8 w-26 animate-pulse rounded-full border border-divider/40 bg-control/60 md:h-10 md:w-32 xl:h-(--nav-pill-h)"
            />
          ) : (
            <button
              type="button"
              aria-haspopup="dialog"
              aria-expanded={connectOpen}
              onClick={() => setOpenMenu("connect")}
              className={`pill-orange-neon flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-sm font-medium text-primary transition md:h-10 md:gap-2 md:px-4 md:text-base xl:h-(--nav-pill-h) xl:gap-(--nav-pill-gap) xl:px-(--nav-pill-px) xl:text-(length:--nav-font)`}
            >
              <ConnectIcon size={16} className="shrink-0 text-yellow xl:size-(--nav-icon)" />
              {NAV_COPY.connectLabel}
            </button>
          )}

          {/* Profile page, once connected (phones have My Profile in the account menu) */}
          {connection ? (
            <Link
              href={ROUTES.profile}
              aria-label={NAV_COPY.profileLabel}
              title={NAV_COPY.profileLabel}
              aria-current={profileActive ? "page" : undefined}
              className={`hidden size-10 shrink-0 items-center justify-center rounded-full text-primary transition md:flex xl:size-(--nav-pill-h) ${
                profileActive ? "pill-orange-neon" : "pill-blue border-2 border-blue"
              }`}
            >
              <ProfileIcon size={18} className="shrink-0 xl:size-(--nav-icon)" />
            </Link>
          ) : null}

          {/* Account menu: phones only, whether or not the visitor has connected
              (from md up the theme switch is in the bar and Profile is a page link) */}
          <span aria-hidden="true" className="hidden h-6 w-px bg-divider/40 xs:block md:hidden" />
          <ProfileMenu
            className="md:hidden"
            connection={connection}
            open={profileOpen}
            onToggle={() => setOpenMenu((cur) => (cur === "profile" ? null : "profile"))}
            onClose={() => setOpenMenu(null)}
            onDisconnect={handleDisconnect}
          />
        </div>
      </div>

      {/* Hamburger drawer, on every screen size */}
      <HamburgerMenu open={menuOpen} onClose={() => setOpenMenu(null)} />

      <ConnectModal
        open={connectOpen}
        onClose={() => setOpenMenu(null)}
        onSelect={handleConnectSelect}
      />
      <ConnectWalletModal
        open={walletOpen}
        onClose={closeWalletModal}
        onSelectWallet={handleWalletSelect}
        pendingWallet={pendingWallet}
        error={walletError}
      />
      <ConnectTelegramModal
        open={telegramOpen}
        onClose={backToConnect}
        onSignedIn={() => handleSignedIn("telegram")}
      />
      <ConnectXModal open={xOpen} onClose={backToConnect} onConnect={() => finishConnect("x")} />
      <ConnectEmailModal
        open={emailOpen}
        onClose={backToConnect}
        onSignedIn={() => handleSignedIn("email")}
      />
    </header>
  );
}

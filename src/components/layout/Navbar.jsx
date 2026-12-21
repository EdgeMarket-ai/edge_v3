"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronIcon,
  ConnectIcon,
  MenuIcon,
  PeopleIcon,
  ProfileIcon,
  ShieldIcon,
  TrendIcon,
  TrophyIcon,
} from "@/components/icons";
import {
  NAV_COPY,
  NAV_LINKS,
  PRIMARY_LINK,
  SIGNAL_BALANCE,
} from "@/constants/navigation";
import { ROUTES, isActivePath } from "@/constants/routes";
import ConnectModal from "@/components/modals/ConnectModal";
import ConnectEmailModal from "@/components/modals/ConnectEmailModal";
import ConnectTelegramModal from "@/components/modals/ConnectTelegramModal";
import ConnectWalletModal from "@/components/modals/ConnectWalletModal";
import ConnectXModal from "@/components/modals/ConnectXModal";
import { useSlidingPill } from "@/hooks/useSlidingPill";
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

// Connect options that open a modal of their own (the rest sign in straight away)
const NEXT_MODALS = ["wallet", "telegram", "x", "email"];

const PILL_CLASS = "flex items-center rounded-full border transition";
const POPOVER_CLASS =
  "absolute right-0 top-full z-50 mt-2 w-60 rounded-2xl border border-blue/40 bg-surface p-3 shadow-[0_12px_32px_rgba(0,0,0,0.5),0_0_16px_rgba(37,99,235,0.28)] light:shadow-[0_12px_32px_rgba(15,23,42,0.15)]";

export default function Navbar({ onConnect }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [connected, setConnected] = useState(false);
  const headerRef = useRef(null);
  const PrimaryIcon = NAV_ICONS[PRIMARY_LINK.icon];
  const pathname = usePathname();
  const primaryActive = isActivePath(pathname, PRIMARY_LINK.href);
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
      if (!headerRef.current?.contains(e.target)) setOpenMenu(null);
    };
    // Escape from a sign-in method's modal steps back to the Connect chooser
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpenMenu(NEXT_MODALS.includes(openMenu) ? "connect" : null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenu]);

  // Wallet, Telegram, X and Email each open their own next modal (NEXT_MODALS).
  // Signing in is a stand-in until the sign-in API exists.
  function finishConnect(method, detail) {
    setConnected(true);
    setOpenMenu(null);
    onConnect?.(method, detail);
  }

  function handleConnectSelect(method) {
    if (NEXT_MODALS.includes(method)) {
      setOpenMenu(method);
      return;
    }
    finishConnect(method);
  }

  // Closing a sign-in method's modal (×, Cancel or backdrop) returns to the Connect chooser
  const backToConnect = () => setOpenMenu("connect");

  function handleDisconnect() {
    setConnected(false);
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
            the SIGNAL dropdown after, on every screen size; then the account menu
            on phones */}
        <div className="flex shrink-0 items-center gap-1.5 md:gap-4 xl:gap-(--nav-gap-right)">
          <ThemeToggle className="hidden md:flex" />

          {connected ? (
            <div className="relative">
              <button
                type="button"
                aria-expanded={signalOpen}
                aria-haspopup="menu"
                onClick={() => setOpenMenu((cur) => (cur === "signal" ? null : "signal"))}
                className={`${PILL_CLASS} h-8 cursor-pointer gap-1 border-2 border-yellow/80 px-2.5 md:h-10 md:gap-2 md:px-4 xl:h-(--nav-pill-h) xl:gap-(--nav-pill-gap) xl:px-(--nav-pill-px)`}
              >
                <span
                  aria-hidden="true"
                  className="hidden size-2 rounded-full bg-yellow shadow-[0_0_6px_var(--yellow)] md:block xl:size-2.5"
                />
                <span className="text-xs font-bold tracking-tight text-yellow md:text-base xl:text-(length:--nav-font)">
                  {NAV_COPY.signalLabel}
                </span>
                <span className="text-xs font-medium text-yellow md:text-base md:text-primary xl:text-(length:--nav-font)">
                  {SIGNAL_BALANCE.toLocaleString("en-US")}
                </span>
                <ChevronIcon
                  direction="down"
                  size={12}
                  className={`text-yellow transition-transform ${signalOpen ? "rotate-180" : ""}`}
                />
              </button>

              {signalOpen ? (
                <div role="menu" aria-label={NAV_COPY.signalMenuTitle} className={POPOVER_CLASS}>
                  <div className="flex items-center justify-between border-b border-blue/20 pb-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-muted">
                      {NAV_COPY.signalMenuTitle}
                    </span>
                    <span className="text-sm font-bold text-yellow">
                      {SIGNAL_BALANCE.toLocaleString("en-US")} {NAV_COPY.signalLabel}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-col gap-1.5 text-sm">
                    <div className="flex items-center justify-between text-body">
                      <span className="text-muted">{NAV_COPY.signalNetworkLabel}</span>
                      <span className="font-semibold text-primary">
                        {NAV_COPY.signalNetworkValue}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-body">
                      <span className="text-muted">{NAV_COPY.signalStatusLabel}</span>
                      <span className="font-semibold text-blue">{NAV_COPY.signalStatusValue}</span>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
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

          {/* Account menu: phones only, whether or not the visitor has connected
              (from md up the theme switch is in the bar and Profile is a page link) */}
          <span aria-hidden="true" className="hidden h-6 w-px bg-divider/40 xs:block md:hidden" />
          <ProfileMenu
            className="md:hidden"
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
        onClose={backToConnect}
        onSelectWallet={(walletId) => finishConnect("wallet", walletId)}
      />
      <ConnectTelegramModal
        open={telegramOpen}
        onClose={backToConnect}
        onConnect={() => finishConnect("telegram")}
      />
      <ConnectXModal open={xOpen} onClose={backToConnect} onConnect={() => finishConnect("x")} />
      <ConnectEmailModal
        open={emailOpen}
        onClose={backToConnect}
        onCreate={(email) => finishConnect("email", email)}
        onLogIn={() => finishConnect("email")}
      />
    </header>
  );
}

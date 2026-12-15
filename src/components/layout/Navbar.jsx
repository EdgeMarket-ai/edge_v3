"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronIcon,
  CloseIcon,
  ConnectIcon,
  MenuIcon,
  PeopleIcon,
  ProfileIcon,
  ShieldIcon,
  TrendIcon,
  TrophyIcon,
} from "@/components/icons";
import { NAV_COPY, NAV_LINKS, PRIMARY_LINK, SIGNAL_BALANCE } from "@/constants/navigation";
import { ROUTES } from "@/constants/routes";
import ThemeToggle from "./ThemeToggle";

const NAV_ICONS = {
  trend: TrendIcon,
  shield: ShieldIcon,
  people: PeopleIcon,
  trophy: TrophyIcon,
  profile: ProfileIcon,
};

const pill = "flex items-center rounded-full border transition";

export default function Navbar({ onConnect }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const PrimaryIcon = NAV_ICONS[PRIMARY_LINK.icon];

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header sticky top-0 z-40 w-full border-b border-white/10 bg-nav/85 backdrop-blur-md light:border-black/5">
      {/* From xl up, sizes come from the --nav-* variables in globals.css, which
          scale with the screen so everything fits on one line at any desktop width. */}
      <div className="flex h-16 items-center justify-between gap-3 whitespace-nowrap px-4 sm:px-8 lg:px-16 xl:h-(--nav-height) xl:px-(--nav-pad-x)">
        {/* Left: logo, Markets, grouped links */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-6 xl:gap-(--nav-gap-left)">
          <Link href={ROUTES.home} className="shrink-0" aria-label={NAV_COPY.brandAriaLabel}>
            <Image
              src="/images/logo.png"
              alt=""
              width={88}
              height={74}
              preload
              className="h-9 w-auto xl:h-(--nav-logo-h)"
            />
          </Link>

          <Link
            href={PRIMARY_LINK.href}
            aria-current="page"
            className={`${pill} pill-orange hidden h-10 gap-2 border-2 border-orange px-4 text-base font-medium text-primary sm:flex xl:h-(--nav-pill-h) xl:gap-(--nav-pill-gap) xl:px-(--nav-pill-px) xl:text-(length:--nav-font)`}
          >
            <PrimaryIcon size={18} className="shrink-0 text-yellow xl:size-(--nav-icon)" />
            {PRIMARY_LINK.label}
          </Link>

          <nav
            aria-label="Primary"
            className={`${pill} hidden h-10 gap-1 border-neutral-outline/60 px-2 xl:flex xl:h-(--nav-pill-h) xl:px-(--nav-group-px)`}
          >
            {NAV_LINKS.map(({ label, href, icon }) => {
              const NavIcon = NAV_ICONS[icon];
              return (
                <Link
                  key={label}
                  href={href}
                  className="flex h-full items-center gap-2 rounded-full px-3 text-base font-medium text-body transition hover:text-yellow xl:gap-(--nav-pill-gap) xl:px-(--nav-link-px) xl:text-(length:--nav-font)"
                >
                  <NavIcon size={18} className="shrink-0 xl:size-(--nav-icon)" />
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right: theme, SIGNAL, Connect, menu */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-4 xl:gap-(--nav-gap-right)">
          <ThemeToggle className="hidden sm:flex" />

          <div
            className={`${pill} hidden h-10 gap-2 border-2 border-yellow/80 px-4 md:flex xl:h-(--nav-pill-h) xl:gap-(--nav-pill-gap) xl:px-(--nav-pill-px)`}
          >
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-yellow shadow-[0_0_6px_var(--yellow)] xl:size-2.5"
            />
            <span className="text-base font-bold tracking-tight text-yellow xl:text-(length:--nav-font)">
              {NAV_COPY.signalLabel}
            </span>
            <span className="text-base font-medium text-primary xl:text-(length:--nav-font)">
              {SIGNAL_BALANCE}
            </span>
            <ChevronIcon direction="down" size={12} className="text-yellow" />
          </div>

          <button
            type="button"
            onClick={onConnect}
            className={`${pill} pill-orange h-10 cursor-pointer gap-2 border-2 border-orange px-3 text-sm font-medium text-primary sm:px-4 sm:text-base xl:h-(--nav-pill-h) xl:gap-(--nav-pill-gap) xl:px-(--nav-pill-px) xl:text-(length:--nav-font)`}
          >
            <ConnectIcon size={16} className="shrink-0 text-yellow xl:size-(--nav-icon)" />
            {NAV_COPY.connectLabel}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? NAV_COPY.closeMenuLabel : NAV_COPY.openMenuLabel}
            className={`${pill} size-10 cursor-pointer justify-center border-neutral-outline/60 text-primary xl:hidden`}
          >
            {menuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      {/* Menu for screens narrower than xl, where the grouped links are hidden */}
      {menuOpen ? (
        <div
          id="mobile-menu"
          className="border-t border-white/10 bg-nav/95 px-4 pb-5 pt-3 backdrop-blur-md sm:px-8 xl:hidden light:border-black/5"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {[PRIMARY_LINK, ...NAV_LINKS].map(({ label, href, icon }) => {
              const NavIcon = NAV_ICONS[icon];
              const isPrimary = label === PRIMARY_LINK.label;
              return (
                <Link
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isPrimary ? "page" : undefined}
                  className={`flex h-12 items-center gap-3 rounded-xl px-3 text-base font-medium transition ${
                    isPrimary ? "bg-orange-fill text-primary" : "text-body hover:bg-control"
                  }`}
                >
                  <NavIcon size={20} className={isPrimary ? "text-yellow" : ""} />
                  {label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-3 flex items-center justify-between gap-3 border-t border-white/10 pt-4 light:border-black/5">
            <div className="flex items-center gap-2 text-base">
              <span aria-hidden="true" className="size-2 rounded-full bg-yellow" />
              <span className="font-bold text-yellow">{NAV_COPY.signalLabel}</span>
              <span className="font-medium text-primary">{SIGNAL_BALANCE}</span>
            </div>
            <ThemeToggle className="sm:hidden" />
          </div>
        </div>
      ) : null}
    </header>
  );
}

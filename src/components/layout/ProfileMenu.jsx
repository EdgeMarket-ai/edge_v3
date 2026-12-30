"use client";

import { useId } from "react";
import Link from "next/link";
import {
  ChevronIcon,
  LogoutIcon,
  MegaphoneIcon,
  ProfileIcon,
  SettingsIcon,
  ShieldCheckIcon,
  TrendingUpIcon,
} from "@/components/icons";
import { PROFILE_MENU } from "@/constants/navigation";
import { ROUTES } from "@/constants/routes";
import ThemeToggle from "./ThemeToggle";

// Icons for the `icon` keys in PROFILE_MENU
const PROFILE_MENU_ICONS = {
  predictions: TrendingUpIcon,
  socialSignals: MegaphoneIcon,
  validations: ShieldCheckIcon,
  settings: SettingsIcon,
  logout: LogoutIcon,
};

// Icon colour per row (`tone` in PROFILE_MENU), as in the design
const ICON_TONES = {
  blue: "text-brand-blue",
  purple: "text-icon-purple",
  green: "text-active-badge",
  muted: "text-body",
};

function renderIcon(name, className = "") {
  const IconComponent = PROFILE_MENU_ICONS[name];
  return IconComponent ? <IconComponent size={22} className={className} /> : null;
}

const ROW_CLASS =
  "flex h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-2 text-left text-sm font-semibold transition hover:bg-control/60";

/**
 * Account button and its dropdown: My Profile, the theme switch, account pages
 * and Disconnect, as in the design. Navbar shows it on phones whether or not the
 * visitor has connected, owns the open state and closes it on Escape or a click
 * outside the header.
 * `connection` is null until the visitor connects, then `{ Icon, label, account }`: how they
 * signed in and their short wallet address or email. The button then shows that icon and a green dot.
 */
export default function ProfileMenu({
  connection,
  open,
  onToggle,
  onClose,
  onDisconnect,
  className = "",
}) {
  const panelId = useId();
  const ButtonIcon = connection?.Icon ?? ProfileIcon;

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={PROFILE_MENU.buttonLabel}
        onClick={onToggle}
        className="pill-blue relative flex size-8 cursor-pointer items-center justify-center gap-0.5 rounded-full border-2 border-blue text-primary transition xs:w-auto xs:px-2"
      >
        <ButtonIcon size={16} className="shrink-0" />
        {connection ? (
          <span
            aria-hidden="true"
            className="absolute -top-1 -right-1 size-3 rounded-full border-2 border-nav bg-success"
          />
        ) : null}
        <ChevronIcon
          direction="down"
          size={10}
          className={`hidden shrink-0 transition-transform xs:block ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open ? (
        <div
          id={panelId}
          className="card-neon-blue absolute top-full right-0 z-50 mt-3 w-60 rounded-2xl border-2 border-blue p-2 font-mulish"
        >
          {/* Caret pointing up at the button */}
          <span
            aria-hidden="true"
            className="absolute -top-1.5 right-2.5 size-3 rotate-45 border-t-2 border-l-2 border-blue bg-card"
          />

          <Link
            href={ROUTES.profile}
            onClick={onClose}
            className="flex w-full items-center gap-3 rounded-xl p-2 transition hover:bg-control/60"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-blue bg-page text-primary">
              <ProfileIcon size={20} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-base font-bold text-primary">
                {PROFILE_MENU.title}
              </span>
              {connection ? (
                <span className="flex items-center gap-1.5 text-xs text-body">
                  <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-success" />
                  <span className="truncate">{connection.account ?? connection.label}</span>
                </span>
              ) : (
                <span className="block truncate text-xs text-body/70">{PROFILE_MENU.notConnected}</span>
              )}
            </span>
            <ChevronIcon size={12} strokeWidth={2.5} className="shrink-0 text-body/80" />
          </Link>

          {/* Theme switch, right below the profile (phones have no switch in the top bar) */}
          <div className="flex items-center justify-between px-2 py-2">
            <span className="text-sm font-semibold text-primary">{PROFILE_MENU.themeLabel}</span>
            <ThemeToggle />
          </div>

          <ul className="mt-1">
            {PROFILE_MENU.links.map(({ label, href, icon, tone }) => (
              <li key={label} className="border-b border-divider/15">
                <Link href={href} onClick={onClose} className={`${ROW_CLASS} text-primary`}>
                  <span className="flex w-6 shrink-0 justify-center">
                    {renderIcon(icon, ICON_TONES[tone])}
                  </span>
                  <span className="min-w-0 flex-1 truncate">{label}</span>
                  <ChevronIcon size={12} strokeWidth={2.5} className="shrink-0 text-body/80" />
                </Link>
              </li>
            ))}
          </ul>

          {connection ? (
            <button type="button" onClick={onDisconnect} className={`${ROW_CLASS} mt-1 text-danger`}>
              <span className="flex w-6 shrink-0 justify-center">{renderIcon("logout")}</span>
              {PROFILE_MENU.disconnectLabel}
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

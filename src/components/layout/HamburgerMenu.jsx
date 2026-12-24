"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckboxIcon,
  ChevronIcon,
  CloseIcon,
  CodeIcon,
  CopyIcon,
  CubeIcon,
  DocumentIcon,
  ExternalLinkIcon,
  GithubIcon,
  HeartbeatIcon,
  InstagramIcon,
  LayersIcon,
  LightningIcon,
  LinkedinIcon,
  LockIcon,
  MailIcon,
  PeopleIcon,
  QuestionIcon,
  RobotIcon,
  ShieldCheckIcon,
  ShieldIcon,
  TelegramIcon,
  WarningIcon,
  XLogoIcon,
  YoutubeIcon,
} from "@/components/icons";
import {
  MENU_COPY,
  MENU_SECTIONS,
  MENU_SOCIAL_LINKS,
  MENU_TOUR_LINK,
} from "@/constants/menu";
import { NAV_COPY } from "@/constants/navigation";
import { ROUTES } from "@/constants/routes";
import { useScrollLock } from "@/hooks/useScrollLock";

function ShieldOutlineIcon(props) {
  return <ShieldIcon withCheck={false} {...props} />;
}

// The ACTIVE badge's pulse, at the size of the 13px social logos beside it
function PulseIcon({ size = 10, ...props }) {
  return <HeartbeatIcon size={size} {...props} />;
}

// Take a Tour's yellow badge with the dark question mark
function HelpBadgeIcon({ className = "" }) {
  return (
    <span className={`grid size-5 place-items-center rounded-full bg-gold text-on-accent ${className}`}>
      <QuestionIcon size={11} className="md:size-3.5" />
    </span>
  );
}

// Icons for the `icon` keys in constants/menu.js
const MENU_ICONS = {
  // Section headings (20px)
  shield: ShieldOutlineIcon,
  code: CodeIcon,
  robot: RobotIcon,
  layers: LayersIcon,
  // Rows (17px)
  document: DocumentIcon,
  lock: LockIcon,
  warning: WarningIcon,
  people: PeopleIcon,
  mail: MailIcon,
  cube: CubeIcon,
  shieldCheck: ShieldCheckIcon,
  externalLink: ExternalLinkIcon,
  copy: CopyIcon,
  lightning: LightningIcon,
  checkbox: CheckboxIcon,
  // Social links (their own 13px)
  youtube: YoutubeIcon,
  x: XLogoIcon,
  telegram: TelegramIcon,
  linkedin: LinkedinIcon,
  instagram: InstagramIcon,
  github: GithubIcon,
  pulse: PulseIcon,
  // Take a Tour
  help: HelpBadgeIcon,
};

function renderIcon(name, size, className) {
  const MenuIconComponent = MENU_ICONS[name];
  return MenuIconComponent ? <MenuIconComponent size={size} className={className} /> : null;
}

const isExternal = (href) => href.startsWith("http");

/**
 * Drawer that slides in from the left when the hamburger is pressed, on every
 * screen size. Phones get the Mobile / Menu design (232px wide); from md up it is
 * 30% of the screen (at least 320px) with roomier rows and larger type. The page
 * links aren't repeated here: they are in the top bar from xl up and in the bottom
 * tab bar below it.
 */
export default function HamburgerMenu({ open, onClose }) {
  const drawerRef = useRef(null);

  // While open, the page behind stays still. Focus moves to the drawer itself, not
  // a button, so no focus ring shows until the visitor presses Tab.
  useScrollLock(open);
  useEffect(() => {
    if (open) drawerRef.current?.focus();
  }, [open]);

  const renderRow = ({ label, href }, icon, isLast) => {
    const external = isExternal(href);
    return (
      <li key={label}>
        <Link
          href={href}
          onClick={onClose}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="group flex h-8 items-center gap-2 pl-4 text-13 font-medium text-primary md:h-10 md:gap-3 md:pl-6 md:text-base"
        >
          <span className="flex w-4.25 shrink-0 justify-center md:w-5">{icon}</span>
          <span
            className={`flex h-full min-w-0 flex-1 items-center justify-between gap-2 pl-1.5 md:pl-2 ${isLast ? "" : "border-b border-divider/10"
              }`}
          >
            <span className="truncate transition group-hover:text-orange-text">
              {label}
              {external ? <span className="sr-only"> {MENU_COPY.newTabLabel}</span> : null}
            </span>
            {external ? (
              <span className="flex w-3.5 shrink-0 justify-center text-body/80 md:w-4">
                {renderIcon("externalLink", 14, "md:size-4")}
              </span>
            ) : (
              <ChevronIcon size={13} strokeWidth={2.5} className="shrink-0 text-body/80 md:size-4" />
            )}
          </span>
        </Link>
      </li>
    );
  };

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-50 bg-backdrop transition-[opacity,visibility] duration-300 motion-reduce:transition-none ${open ? "visible opacity-100" : "invisible opacity-0"
          }`}
      />

      <div
        ref={drawerRef}
        id="mobile-menu"
        role="dialog"
        tabIndex={-1}
        aria-modal="true"
        aria-label={MENU_COPY.label}
        inert={!open}
        className={`card-neon-blue fixed inset-y-0 left-0 z-50 flex w-58 flex-col outline-none rounded-r-3xl border border-l-0 border-blue pr-5 pl-3 font-mulish md:w-3/10 md:min-w-80 md:pr-10 md:pl-7 duration-300 motion-reduce:transition-none ${
          // Shown at once on open (so the close button can take focus), hidden only
          // once it has slid out
          open
            ? "visible translate-x-0 transition-[translate]"
            : "invisible -translate-x-full transition-[translate,visibility]"
          }`}
      >
        {/* Brand and close: pinned to the top */}
        <div className="shrink-0 border-b-2 border-menu-line pt-5 pb-4.5 pl-0.5 md:pt-8 md:pb-6">
          <div className="flex items-center gap-3 md:gap-4">
            <Link href={ROUTES.home} onClick={onClose} aria-label={NAV_COPY.brandAriaLabel}>
              <Image src="/images/logo.png" alt="" width={88} height={74} className="size-8 object-contain mix-blend-lighten md:size-11 light:mix-blend-normal" />
            </Link>
            <div className="min-w-0 flex-1">
              <p className="truncate text-19 font-extrabold leading-none tracking-tight md:text-26">
                <span className="text-orange-text">{NAV_COPY.brandNameStart}</span>
                <span className="text-brand-blue">{NAV_COPY.brandNameEnd}</span>
              </p>
              <p className="mt-2 truncate text-menu-tagline font-semibold leading-none tracking-widest text-body/80 uppercase md:mt-2.5 md:text-10">
                {MENU_COPY.tagline}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={NAV_COPY.closeMenuLabel}
              className="-mt-3 -mr-1.5 flex size-6 shrink-0 cursor-pointer items-center justify-center self-start text-primary transition hover:text-orange-text md:-mt-4 md:size-8"
            >
              <CloseIcon size={14} strokeWidth={1.75} className="md:size-5" />
            </button>
          </div>
        </div>

        {/* The links scroll between the pinned header and footer on short screens */}
        <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain">
          {MENU_SECTIONS.map((section, sectionIndex) => (
            <nav
              key={section.title}
              aria-label={section.title}
              className={`py-2 md:py-4 [@media(min-width:1300px)_and_(max-width:1360px)]:py-[clamp(0rem,1.2vh,0.75rem)] ${sectionIndex === MENU_SECTIONS.length - 1 ? "" : "border-b-2 border-menu-line"
                }`}
            >
              <h2 className="flex h-7 items-center gap-3 pl-1 text-15 font-bold text-orange-text md:h-10 md:gap-3.5 md:text-lg">
                <span className="flex w-5 shrink-0 justify-center md:w-6">
                  {renderIcon(section.icon, 20, "md:size-6")}
                </span>
                {section.title}
              </h2>
              <ul>
                {section.links.map((link, index) =>
                  renderRow(link, renderIcon(link.icon, 17, "md:size-5"), index === section.links.length - 1),
                )}
              </ul>
            </nav>
          ))}
        </div>

        {/* Social links, Take a Tour and the copyright: pinned to the bottom */}
        <div className="shrink-0 border-t-2 border-menu-line pt-5 pb-4 md:pt-6 md:pb-5">
          <ul aria-label={MENU_COPY.socialLabel} className="grid grid-cols-7 gap-1 md:flex md:justify-center md:gap-2.5">
            {MENU_SOCIAL_LINKS.map(({ label, href, icon }) => {
              const external = isExternal(href);
              return (
                <li key={label} className="md:max-w-12 md:flex-1">
                  <Link
                    href={href}
                    onClick={external ? undefined : onClose}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-label={external ? `${label} ${MENU_COPY.newTabLabel}` : label}
                    title={label}
                    className="surface-neon-blue flex aspect-square items-center justify-center rounded-lg border border-blue/80 text-primary transition hover:border-blue hover:text-orange-text md:rounded-xl"
                  >
                    {renderIcon(icon, undefined, "md:size-5")}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href={MENU_TOUR_LINK.href}
            onClick={onClose}
            className="pill-orange mt-7.5 flex h-10 items-center justify-center gap-2 rounded-2xl border-2 border-yellow px-6 text-base font-bold text-primary transition md:mt-6 md:h-12 md:text-lg"
          >
            <span className="flex size-5 shrink-0 items-center justify-center md:size-6">
              {renderIcon(MENU_TOUR_LINK.icon, 20, "md:size-6")}
            </span>
            {MENU_TOUR_LINK.label}
          </Link>

          <div aria-hidden="true" className="mt-4 h-px bg-linear-to-r from-transparent via-menu-line to-transparent md:mt-5" />
          <p className="mt-2.5 text-center font-mono text-10 leading-none text-body/80 md:mt-3 md:text-xs">
            {MENU_COPY.copyright}
          </p>
        </div>
      </div>
    </>
  );
}

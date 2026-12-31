"use client";

import { useEffect, useId, useRef } from "react";
import ModalGlobe from "@/components/common/ModalGlobe";
import { CloseIcon } from "@/components/icons";
import { CONNECT_STEP_DIALOG_SIZE } from "@/constants/connect";
import { useScrollLock } from "@/hooks/useScrollLock";
import ConnectModalHeader from "./ConnectModalHeader";

// Ring colours around a method's round badge (as in the designs)
const BADGE_RINGS = {
  x: "from-brand-blue via-purple-tile to-yellow",
  email: "from-brand-blue to-purple-tile",
  telegram: "from-white/90 to-telegram",
};

// Disc inside the ring: dark, except Telegram's brand-blue disc
const BADGE_DISCS = {
  telegram: "bg-telegram",
};

const BADGE_SIZES = {
  sm: "size-16 p-0.5",
  lg: "size-32 p-1",
};

/** A sign-in method's round badge: a disc (dark, or Telegram blue) in a gradient ring with a soft glow. */
export function ConnectBadge({ tone, size = "sm", className = "", children }) {
  return (
    <span
      className={`grid shrink-0 rounded-full bg-linear-to-br shadow-[0_0_18px_var(--color-purple-glow)] light:shadow-none ${BADGE_RINGS[tone]} ${BADGE_SIZES[size]} ${className}`}
    >
      <span className={`grid place-items-center rounded-full text-white ${BADGE_DISCS[tone] ?? "bg-on-accent"}`}>{children}</span>
    </span>
  );
}

/**
 * The subtitle of a modal that signs in through another window: `error` or, while it waits, a
 * status takes its place. Always two lines high, so the modal keeps its size.
 */
export function ConnectStatus({ error, children }) {
  return (
    <span role="status" className={`block min-h-[2lh] ${error ? "text-danger" : ""}`}>
      {error || children}
    </span>
  );
}

/**
 * Frame shared by the "Connect with Telegram", "Connect with X" and "Connect with Email" modals: a modal
 * below the top bar with the globe along its bottom. Two stacked parts:
 * - ConnectModalHeader: the badge (`badgeLarge` from md, `badge` on phones), title and subtitle.
 * - The body: from md, `art` on the left sized to the art itself, `gap-4` from `children`
 *   on the right; phones show `children` only (no art and no globe).
 * `phoneHeight` is a height class for phones, for a modal whose content changes while it is open.
 * The header and × stay put; only `children` scrolls on short screens. Escape and
 * clicks outside the header close it through Navbar; the backdrop and × close it here.
 */
export default function ConnectMethodModal({
  open,
  onClose,
  closeLabel,
  title,
  subtitle,
  badge,
  badgeLarge,
  art,
  phoneHeight = "",
  children,
}) {
  const titleId = useId();
  const subtitleId = useId();
  const dialogRef = useRef(null);

  useScrollLock(open);
  useEffect(() => {
    if (open) dialogRef.current?.focus();
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-x-0 top-14 bottom-16 z-60 flex items-center justify-center p-3 md:top-16 md:p-6 xl:top-(--nav-height) xl:bottom-0">
      <div aria-hidden="true" onClick={onClose} className="fixed inset-0 bg-backdrop backdrop-blur-xs" />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={subtitleId}
        tabIndex={-1}
        className={`modal-neon relative flex max-h-full w-full max-w-sm flex-col overflow-hidden rounded-3xl px-5 pt-6 pb-6 font-mulish outline-none md:rounded-[28px] md:pl-6 ${phoneHeight} ${CONNECT_STEP_DIALOG_SIZE}`}
      >
        <ModalGlobe className="hidden md:block" />

        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute top-3.5 right-3.5 z-30 flex size-8 cursor-pointer items-center justify-center text-primary transition hover:text-orange-text md:top-5 md:right-5 md:size-9"
        >
          <CloseIcon size={20} className="md:size-6" />
        </button>

        {/* Above the body (the art tucks under the large badge, as in the designs) but below the × */}
        <div className="relative z-20">
          <ConnectModalHeader
            titleId={titleId}
            subtitleId={subtitleId}
            title={title}
            subtitle={subtitle}
            badge={badge}
            badgeLarge={badgeLarge}
          />
        </div>

        <div className="relative z-10 mt-2 flex min-h-0 flex-1 md:-mt-4 md:gap-4">
          <div aria-hidden="true" className="hidden shrink-0 md:flex md:items-center">
            {art}
          </div>

          {/* The only part that scrolls; its padding keeps the buttons' glow visible */}
          <div className="no-scrollbar -mx-3 min-h-0 min-w-0 flex-1 overflow-y-auto px-3 py-2.5 md:max-h-full md:self-center">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useId, useRef } from "react";
import ModalGlobe from "@/components/common/ModalGlobe";
import { CloseIcon } from "@/components/icons";
import { CONNECT_STEP_DIALOG_SIZE } from "@/constants/connect";
import { useScrollLock } from "@/hooks/useScrollLock";

// Ring colours around a method's round badge (as in the designs)
const BADGE_RINGS = {
  x: "from-brand-blue via-purple-tile to-yellow",
  email: "from-brand-blue to-purple-tile",
};

const BADGE_SIZES = {
  sm: "size-16 p-0.5",
  lg: "size-32 p-1",
};

/** A sign-in method's round badge: a dark disc in a gradient ring with a soft glow. */
export function ConnectBadge({ tone, size = "sm", className = "", children }) {
  return (
    <span
      className={`grid shrink-0 rounded-full bg-linear-to-br shadow-[0_0_18px_var(--color-purple-glow)] light:shadow-none ${BADGE_RINGS[tone]} ${BADGE_SIZES[size]} ${className}`}
    >
      <span className="grid place-items-center rounded-full bg-on-accent text-white">{children}</span>
    </span>
  );
}

/**
 * Frame shared by the "Connect with X" and "Connect with Email" modals: a modal
 * below the top bar with the globe along its bottom.
 * - From md: `art` (the badge and illustration) on the left; the title, subtitle
 *   and `children` on the right.
 * - Phones: one centred column, `badge` above the title, no art and no globe.
 * The title and × stay put; only `children` scrolls on short screens. Escape and
 * clicks outside the header close it through Navbar; the backdrop and × close it here.
 */
export default function ConnectMethodModal({ open, onClose, closeLabel, title, subtitle, badge, art, children }) {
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
        className={`modal-neon relative flex max-h-full w-full max-w-sm flex-col overflow-hidden rounded-3xl px-5 pt-6 pb-6 font-mulish outline-none md:flex-row md:gap-6 md:rounded-[28px] md:pl-6 ${CONNECT_STEP_DIALOG_SIZE}`}
      >
        <ModalGlobe className="hidden md:block" />

        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute top-3.5 right-3.5 z-20 flex size-8 cursor-pointer items-center justify-center text-primary transition hover:text-orange-text md:top-5 md:right-5 md:size-9"
        >
          <CloseIcon size={20} className="md:size-6" />
        </button>

        <div aria-hidden="true" className="relative z-10 hidden w-2/5 shrink-0 md:flex md:items-center">
          {art}
        </div>

        <div className="relative z-10 flex min-h-0 min-w-0 flex-1 flex-col md:justify-center">
          <div className="flex shrink-0 flex-col items-center text-center md:items-start md:pr-8 md:text-left">
            <div className="md:hidden">{badge}</div>
            <h2 id={titleId} className="mt-3 text-2xl font-extrabold leading-tight text-primary md:mt-0 md:text-4xl">
              {title}
            </h2>
            <p id={subtitleId} className="mt-1.5 text-xs leading-snug text-body/80 md:mt-2 md:text-base">
              {subtitle}
            </p>
          </div>

          {/* The only part that scrolls; its padding keeps the buttons' glow visible */}
          <div className="no-scrollbar -mx-3 mt-2 min-h-0 overflow-y-auto px-3 py-2.5 md:mt-3">{children}</div>
        </div>
      </div>
    </div>
  );
}

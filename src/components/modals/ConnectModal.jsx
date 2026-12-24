"use client";

import { useEffect, useId, useRef } from "react";
import {
  BrainIcon,
  CloseIcon,
  MailIcon,
  TelegramBadgeIcon,
  WalletIcon,
  XLogoIcon,
} from "@/components/icons";
import { CONNECT_MODAL_COPY, CONNECT_OPTIONS } from "@/constants/connect";
import { useScrollLock } from "@/hooks/useScrollLock";
import Image from "next/image";

// The look of each sign-in option (keys are the `id`s in constants/connect.js)
const OPTION_STYLES = {
  wallet: "pill-orange-neon",
  telegram: "pill-blue-active border-blue",
  x: "border-arrow-border bg-page/80 hover:bg-control",
  email: "pill-purple border-purple-tile",
};

function renderOptionIcon(id) {
  switch (id) {
    case "wallet":
      return <WalletIcon size={24} className="text-gold md:size-8.5" />;
    case "telegram":
      return <TelegramBadgeIcon size={28} className="text-white md:size-10" />;
    case "x":
      return <XLogoIcon size={20} className="md:size-7" />;
    case "email":
      return <MailIcon size={24} className="md:size-8.5" />;
    default:
      return null;
  }
}

/**
 * "Connect to Edge Market": four ways to sign in. Picking one calls `onSelect`
 * with its id. Escape and outside clicks close it through Navbar, which renders it
 * inside the header; the backdrop and × close it here. The brain icon, title and ×
 * stay in place; only the options scroll when the screen is too short.
 */
export default function ConnectModal({ open, onClose, onSelect }) {
  const titleId = useId();
  const dialogRef = useRef(null);

  // Focus goes to the dialog itself, not a button, so no focus ring shows until
  // the visitor presses Tab
  useScrollLock(open);
  useEffect(() => {
    if (open) dialogRef.current?.focus();
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-backdrop"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="modal-neon relative flex max-h-full w-full max-w-sm flex-col overflow-hidden rounded-[28px] px-5 pt-6 pb-6 text-center font-mulish outline-none md:max-w-136 md:px-14 md:pt-4 md:pb-10"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={CONNECT_MODAL_COPY.closeLabel}
          className="absolute top-4 right-4 flex size-8 cursor-pointer items-center justify-center text-primary transition hover:text-orange-text md:size-10"
        >
          <CloseIcon size={18} className="md:size-8" />
        </button>

        <span className="mx-auto grid size-22 shrink-0 place-items-center overflow-hidden rounded-full border-6 border-arrow-border bg-page shadow-[0_0_16px_var(--color-arrow-glow)] md:size-25">
          <Image
            src="/images/edge-market-logo.jpeg"
            alt="Edge Market logo"
            width={120}
            height={120}
            className="h-full w-full rounded-full object-cover"
          />
        </span>

        <h2
          id={titleId}
          className="mt-4 shrink-0 text-2xl font-extrabold text-primary md:mt-1 md:text-4xl md:leading-tight"
        >
          {CONNECT_MODAL_COPY.titleStart}{" "}
          <span className="text-yellow">
            {CONNECT_MODAL_COPY.titleHighlight}
          </span>{" "}
          {CONNECT_MODAL_COPY.titleEnd}
        </h2>
        <p className="mx-auto mt-2 max-w-xs shrink-0 text-sm leading-snug text-body/80 md:mt-3 md:max-w-none md:text-lg">
          {CONNECT_MODAL_COPY.subtitleLines.map((line) => (
            <span key={line} className="md:block">
              {line}{" "}
            </span>
          ))}
        </p>

        {/* Only the options scroll on short screens; the heading and × stay put.
            The side and vertical padding keep the buttons' glow from being cut off. */}
        <div className="no-scrollbar -mx-3 mt-3 min-h-0 overflow-y-auto px-3 py-3 md:mt-1">
          <ul className="flex flex-col gap-3">
            {CONNECT_OPTIONS.map(({ id, label }) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => onSelect(id)}
                  className={`flex h-14 w-full cursor-pointer items-center rounded-full border-2 px-5 text-base font-bold text-primary transition hover:brightness-110 md:text-22 ${OPTION_STYLES[id]}`}
                >
                  {/* Same-width column centred in every button, so the icons line up
                      above each other and the labels start at the same point */}
                  <span className="mx-auto flex w-60 items-center gap-6 md:w-80">
                    <span className="flex w-7 shrink-0 justify-center md:w-10">
                      {renderOptionIcon(id)}
                    </span>
                    {label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

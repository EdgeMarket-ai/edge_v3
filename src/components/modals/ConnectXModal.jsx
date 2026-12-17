"use client";

import Image from "next/image";
import { ArrowRightIcon, CheckIcon, XLogoIcon } from "@/components/icons";
import { CONNECT_ART, CONNECT_X_MODAL_COPY, CONNECT_X_STEPS } from "@/constants/connect";
import ConnectMethodModal, { ConnectBadge } from "./ConnectMethodModal";

// Keys are the `icon`s of CONNECT_X_STEPS (constants/connect.js)
const STEP_ICONS = {
  x: <XLogoIcon size={18} className="md:size-5" />,
  // Stand-in until the design's sign-in (arrow into a door) icon is provided
  "sign-in": <ArrowRightIcon size={20} className="md:size-6" />,
  check: (
    <span className="grid size-5 place-items-center rounded-full border-2 border-current md:size-6">
      <CheckIcon className="size-2.5 md:size-3" strokeWidth={3.5} />
    </span>
  ),
};

/** Desktop art: the X badge over a tilted phone with a glowing ring behind it. */
function XArt() {
  return (
    <div className="relative h-105 w-full">
      <Image src={CONNECT_ART.ringGlow} alt="" width={367} height={367} loading="eager" className="absolute top-31 -left-3 w-64" />
      <Image src={CONNECT_ART.phoneX} alt="" width={350} height={525} loading="eager" className="absolute top-24 left-3 w-52" />
      <ConnectBadge tone="x" size="lg" className="relative ml-3">
        <XLogoIcon size={56} />
      </ConnectBadge>
    </div>
  );
}

/**
 * "Connect with X": the three steps, Connect with X and Cancel. Connect signs the
 * visitor in (`onConnect`, a stand-in until X sign-in exists); Cancel closes it.
 */
export default function ConnectXModal({ open, onClose, onConnect }) {
  return (
    <ConnectMethodModal
      open={open}
      onClose={onClose}
      closeLabel={CONNECT_X_MODAL_COPY.closeLabel}
      title={CONNECT_X_MODAL_COPY.title}
      subtitle={CONNECT_X_MODAL_COPY.subtitle}
      badge={
        <ConnectBadge tone="x">
          <XLogoIcon size={26} />
        </ConnectBadge>
      }
      art={<XArt />}
    >
      <ol aria-label={CONNECT_X_MODAL_COPY.stepsLabel} className="flex flex-col gap-2.5 md:gap-3">
        {CONNECT_X_STEPS.map(({ id, icon, label }, index) => (
          <li
            key={id}
            className="flex h-11 items-center gap-3 rounded-full border border-divider/50 bg-page/60 pr-4 pl-1.5 text-sm text-primary md:h-12 md:gap-4 md:pl-2 md:text-base lg:text-lg"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-linear-to-b from-vote-cyan to-brand-blue text-base font-bold text-on-accent shadow-[0_0_10px_var(--color-vote-cyan)] light:shadow-none md:size-9 md:text-lg">
              {index + 1}
            </span>
            <span aria-hidden="true" className="hidden h-7 w-px shrink-0 bg-divider/40 md:block" />
            <span aria-hidden="true" className="hidden w-6 shrink-0 justify-center text-vote-cyan md:flex">
              {STEP_ICONS[icon]}
            </span>
            <span className="min-w-0">{label}</span>
          </li>
        ))}
      </ol>

      <div className="mt-5 flex flex-col gap-3 md:mt-6 md:items-center md:gap-4">
        <button
          type="button"
          onClick={onConnect}
          className="btn-predict flex h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-full text-lg font-bold text-on-accent transition hover:brightness-105 md:h-14 md:max-w-md md:text-2xl"
        >
          <XLogoIcon size={18} className="md:size-6" />
          {CONNECT_X_MODAL_COPY.connectLabel}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="flex h-11 w-full cursor-pointer items-center justify-center rounded-full border border-divider/60 bg-page/60 text-base font-semibold text-primary transition hover:border-primary md:h-12 md:max-w-md md:text-xl"
        >
          {CONNECT_X_MODAL_COPY.cancelLabel}
        </button>
      </div>
    </ConnectMethodModal>
  );
}

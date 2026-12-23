"use client";

import Image from "next/image";
import { ArrowRightIcon, CheckIcon, XLogoIcon } from "@/components/icons";
import { CONNECT_ART, CONNECT_X_MODAL_COPY, CONNECT_X_STEPS } from "@/constants/connect";
import ConnectMethodModal, { ConnectBadge } from "./ConnectMethodModal";
import ConnectSteps from "./ConnectSteps";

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

/** Desktop art: a tilted phone with a glowing ring behind it (the X badge is in the header). */
function XArt() {
  return (
    <div className="relative h-80 w-64">
      <Image src={CONNECT_ART.ringGlow} alt="" width={367} height={367} loading="eager" className="absolute top-7 -left-3 w-64" />
      <Image src={CONNECT_ART.phoneX} alt="" width={350} height={525} loading="eager" className="absolute top-0 left-3 w-52" />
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
      badgeLarge={
        <ConnectBadge tone="x" size="lg">
          <XLogoIcon size={56} />
        </ConnectBadge>
      }
      art={<XArt />}
    >
      <ConnectSteps
        stepsLabel={CONNECT_X_MODAL_COPY.stepsLabel}
        steps={CONNECT_X_STEPS}
        icons={STEP_ICONS}
        connectIcon={<XLogoIcon size={18} className="md:size-6" />}
        connectLabel={CONNECT_X_MODAL_COPY.connectLabel}
        cancelLabel={CONNECT_X_MODAL_COPY.cancelLabel}
        onConnect={onConnect}
        onCancel={onClose}
      />
    </ConnectMethodModal>
  );
}

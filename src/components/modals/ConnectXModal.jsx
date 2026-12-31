"use client";

import Image from "next/image";
import { ArrowRightIcon, CheckIcon, XLogoIcon } from "@/components/icons";
import { CONNECT_ART, CONNECT_X_MODAL_COPY as COPY, CONNECT_X_STEPS } from "@/constants/connect";
import { useXAuth } from "@/hooks/useXAuth";
import ConnectMethodModal, { ConnectBadge, ConnectStatus } from "./ConnectMethodModal";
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

/** Its own component so every opening starts without an old error, and closing it cancels the login. */
function XModalContent({ onClose, onSignedIn }) {
  const { pending, error, logIn } = useXAuth();

  async function handleConnect() {
    if (await logIn()) onSignedIn();
  }

  return (
    <ConnectMethodModal
      open
      onClose={onClose}
      closeLabel={COPY.closeLabel}
      title={COPY.title}
      subtitle={<ConnectStatus error={error}>{pending ? COPY.pending : COPY.subtitle}</ConnectStatus>}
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
        stepsLabel={COPY.stepsLabel}
        steps={CONNECT_X_STEPS}
        icons={STEP_ICONS}
        connectIcon={<XLogoIcon size={18} className="md:size-6" />}
        connectLabel={COPY.connectLabel}
        pendingLabel={COPY.pendingLabel}
        pending={pending}
        cancelLabel={COPY.cancelLabel}
        onConnect={handleConnect}
        onCancel={onClose}
      />
    </ConnectMethodModal>
  );
}

/**
 * "Connect with X": the three steps, Connect with X and Cancel. Connect opens the window of X.
 * `onSignedIn` runs once the visitor is in; Cancel closes the modal.
 */
export default function ConnectXModal({ open, onClose, onSignedIn }) {
  return open ? <XModalContent onClose={onClose} onSignedIn={onSignedIn} /> : null;
}

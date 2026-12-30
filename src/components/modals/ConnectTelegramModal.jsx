"use client";

import Image from "next/image";
import { CheckIcon, ProfileIcon, TelegramIcon } from "@/components/icons";
import { CONNECT_ART, CONNECT_TELEGRAM_MODAL_COPY as COPY, CONNECT_TELEGRAM_STEPS } from "@/constants/connect";
import { useTelegramAuth } from "@/hooks/useTelegramAuth";
import ConnectMethodModal, { ConnectBadge } from "./ConnectMethodModal";
import ConnectSteps from "./ConnectSteps";

// Keys are the `icon`s of CONNECT_TELEGRAM_STEPS (constants/connect.js)
const STEP_ICONS = {
  telegram: <TelegramIcon size={20} className="fill-current md:size-6" />,
  user: <ProfileIcon size={20} className="md:size-6" />,
  check: (
    <span className="grid size-5 place-items-center rounded-full border-2 border-current md:size-6">
      <CheckIcon className="size-2.5 md:size-3" strokeWidth={3.5} />
    </span>
  ),
};

/** Desktop art: the tilted Telegram phone with a glowing ring behind it (the badge is in the header). */
function TelegramArt() {
  return (
    <div className="relative h-80 w-64">
      <Image src={CONNECT_ART.ringGlow} alt="" width={367} height={367} loading="eager" className="absolute top-7 -left-3 w-64" />
      <Image src={CONNECT_ART.phoneTelegram} alt="" width={350} height={525} loading="eager" className="absolute top-0 left-3 w-52" />
    </div>
  );
}

/** Its own component so every opening starts without an old error, and closing it cancels the login. */
function TelegramModalContent({ onClose, onSignedIn }) {
  const { pending, error, logIn } = useTelegramAuth();

  async function handleConnect() {
    if (await logIn()) onSignedIn();
  }

  return (
    <ConnectMethodModal
      open
      onClose={onClose}
      closeLabel={COPY.closeLabel}
      title={COPY.title}
      // Status and errors take the subtitle's place, so the modal keeps its size
      subtitle={
        <span role="status" className={`block min-h-[2lh] ${error ? "text-danger" : ""}`}>
          {error || (pending ? COPY.pending : COPY.subtitle)}
        </span>
      }
      badge={
        <ConnectBadge tone="telegram">
          <TelegramIcon size={30} className="-ml-0.5 fill-current" />
        </ConnectBadge>
      }
      badgeLarge={
        <ConnectBadge tone="telegram" size="lg">
          <TelegramIcon size={64} strokeWidth={0.8} className="-ml-1 fill-current" />
        </ConnectBadge>
      }
      art={<TelegramArt />}
    >
      <ConnectSteps
        stepsLabel={COPY.stepsLabel}
        steps={CONNECT_TELEGRAM_STEPS}
        icons={STEP_ICONS}
        connectIcon={<TelegramIcon size={20} className="fill-current md:size-7" />}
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
 * "Connect with Telegram": the three steps, Connect Telegram and Cancel. Connect opens Telegram's
 * own window. `onSignedIn` runs once the visitor is in; Cancel closes the modal.
 */
export default function ConnectTelegramModal({ open, onClose, onSignedIn }) {
  return open ? <TelegramModalContent onClose={onClose} onSignedIn={onSignedIn} /> : null;
}

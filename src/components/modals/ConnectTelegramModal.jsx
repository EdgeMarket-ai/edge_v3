"use client";

import Image from "next/image";
import { CheckIcon, ProfileIcon, TelegramIcon } from "@/components/icons";
import { CONNECT_ART, CONNECT_TELEGRAM_MODAL_COPY as COPY, CONNECT_TELEGRAM_STEPS } from "@/constants/connect";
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

/**
 * "Connect with Telegram": the three steps, Connect Telegram and Cancel. Connect signs
 * the visitor in (`onConnect`, a stand-in until Telegram sign-in exists); Cancel closes it.
 */
export default function ConnectTelegramModal({ open, onClose, onConnect }) {
  return (
    <ConnectMethodModal
      open={open}
      onClose={onClose}
      closeLabel={COPY.closeLabel}
      title={COPY.title}
      subtitle={COPY.subtitle}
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
        cancelLabel={COPY.cancelLabel}
        onConnect={onConnect}
        onCancel={onClose}
      />
    </ConnectMethodModal>
  );
}

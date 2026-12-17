"use client";

import { useEffect, useId, useRef } from "react";
import Image from "next/image";
import {
  CloseIcon,
  CoinbaseWalletIcon,
  GateWalletIcon,
  LinkIcon,
  LockIcon,
  MetaMaskIcon,
  OkxWalletIcon,
  ShieldCheckIcon,
  TrustWalletIcon,
  WalletConnectIcon,
  WalletIcon,
} from "@/components/icons";
import {
  CONNECT_WALLET_GLOBE_IMAGE,
  CONNECT_WALLET_MODAL_COPY,
  WALLET_OPTIONS,
  WALLET_TRUST_BADGES,
} from "@/constants/connect";
import { useScrollLock } from "@/hooks/useScrollLock";

const WALLET_ICONS = {
  metamask: MetaMaskIcon,
  "trust-wallet": TrustWalletIcon,
  "wallet-connect": WalletConnectIcon,
  "coinbase-wallet": CoinbaseWalletIcon,
  "okx-wallet": OkxWalletIcon,
  "gate-wallet": GateWalletIcon,
};

const TRUST_ICONS = {
  secure: ShieldCheckIcon,
  "non-custodial": LinkIcon,
  keys: LockIcon,
};

/**
 * "Connect Wallet": second step opened when clicking "Connect with Wallet" in
 * ConnectModal. Displays a 2x3 wallet grid on mobile and 3x2 on desktop, with
 * the header and close button pinned at the top and a trust strip below.
 */
export default function ConnectWalletModal({ open, onClose, onSelectWallet }) {
  const titleId = useId();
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
        tabIndex={-1}
        className="modal-neon relative flex max-h-full w-full max-w-sm flex-col overflow-hidden rounded-3xl px-4 pt-5 pb-16 font-mulish outline-none md:max-w-2xl md:rounded-[28px] md:px-7 md:pt-6 md:pb-18"
      >
        {/* Globe along the bottom edge: the photo's globe sits right of centre (its arc
            centred at about 70% of the width), so the photo is centred on that point and drawn twice
            the modal's width, a little flattened, so the arc is level and meets both
            bottom corners. Its own edges stay outside the modal. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 overflow-hidden opacity-(--globe-opacity) mix-blend-lighten [mask-image:linear-gradient(to_bottom,transparent,black_30%)] md:h-24 light:mix-blend-normal"
        >
          <Image
            src={CONNECT_WALLET_GLOBE_IMAGE}
            alt=""
            width={1792}
            height={768}
            sizes="(min-width: 768px) 1344px, 200vw"
            className="absolute top-4 left-1/2 h-100 w-[200%] max-w-none -translate-x-[69.5%] md:top-6 md:h-115"
          />
        </div>

        <div className="relative z-10 flex shrink-0 items-start gap-3 md:items-center md:gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl border-2 border-yellow bg-page/75 shadow-[0_0_14px_rgba(254,227,52,0.45),inset_0_0_10px_rgba(254,227,52,0.2)] light:shadow-none md:size-15 md:rounded-2xl">
            <WalletIcon size={24} className="text-yellow md:size-8" />
          </span>

          <div className="min-w-0 flex-1 pr-1">
            <h2 id={titleId} className="text-xl font-extrabold leading-tight text-primary sm:text-2xl md:text-3xl">
              {CONNECT_WALLET_MODAL_COPY.title}
            </h2>
            <p className="mt-0.5 text-xs leading-snug text-body/75 md:mt-1 md:text-base">
              {CONNECT_WALLET_MODAL_COPY.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={CONNECT_WALLET_MODAL_COPY.closeLabel}
            className="ml-auto flex size-8 shrink-0 cursor-pointer items-center justify-center self-start text-primary transition hover:text-orange-text md:size-9"
          >
            <CloseIcon size={18} className="md:size-6" />
          </button>
        </div>

        <div className="no-scrollbar relative z-10 -mx-2 mt-4 flex min-h-0 flex-col gap-4 overflow-y-auto px-2 py-2 md:mt-5 md:gap-5">
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {WALLET_OPTIONS.map(({ id, label, featured }) => {
              const IconComponent = WALLET_ICONS[id];
              return (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onSelectWallet(id)}
                    className={`flex w-full cursor-pointer flex-col items-center justify-center gap-2.5 rounded-2xl px-3 py-4 text-center transition hover:brightness-110 md:gap-3 md:rounded-[18px] md:px-4 md:py-5 ${
                      featured ? "pill-orange-neon" : "pill-blue border-2 border-blue/80 hover:border-blue"
                    }`}
                  >
                    <span className="grid size-10 place-items-center md:size-12">
                      {IconComponent ? <IconComponent size={40} className="size-10 md:size-12" /> : null}
                    </span>
                    <span className="whitespace-nowrap text-xs font-semibold text-primary sm:text-sm md:text-base">
                      {label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex flex-col items-start gap-2.5 rounded-2xl border border-divider/40 bg-page/60 px-5 py-3.5 md:flex-row md:items-center md:justify-between md:rounded-full md:px-6 md:py-2.5">
            {WALLET_TRUST_BADGES.map(({ id, label }) => {
              const TrustIcon = TRUST_ICONS[id];
              return (
                <span key={id} className="flex items-center gap-2 text-xs font-medium text-body/90 md:text-sm">
                  {TrustIcon ? <TrustIcon size={16} className="shrink-0 text-yellow" /> : null}
                  {label}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

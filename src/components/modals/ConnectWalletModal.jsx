"use client";

import { useEffect, useId, useRef } from "react";
import ModalGlobe from "@/components/common/ModalGlobe";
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
 * `pendingWallet` is the id of the wallet that is signing in: the buttons are off
 * meanwhile. `error` says why the last try failed.
 */
export default function ConnectWalletModal({ open, onClose, onSelectWallet, pendingWallet = null, error = null }) {
  const titleId = useId();
  const dialogRef = useRef(null);

  useScrollLock(open);
  useEffect(() => {
    if (open) dialogRef.current?.focus();
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-x-0 top-14 bottom-16 z-60 flex items-center justify-center p-2.5 sm:p-3 md:top-16 md:p-4 xl:top-(--nav-height) xl:bottom-0 xl:p-5">
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-backdrop backdrop-blur-xs"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="modal-neon relative flex max-h-full w-full max-w-sm flex-col overflow-hidden rounded-3xl px-3.5 pt-3.5 pb-10 font-mulish outline-none sm:max-w-md sm:px-4 sm:pt-4 sm:pb-12 md:max-w-2xl md:rounded-[28px] md:px-6 md:pt-[clamp(1rem,2.4vh,1.75rem)] md:pb-[clamp(3.25rem,8vh,4.75rem)] lg:max-w-3xl lg:px-7 xl:px-8"
      >
        <ModalGlobe className="h-12! sm:h-14! md:h-24!" />

        <div className="relative z-10 flex shrink-0 items-center gap-2.5 sm:gap-3 md:gap-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl border-2 border-yellow bg-page/75 shadow-[0_0_14px_rgba(254,227,52,0.45),inset_0_0_10px_rgba(254,227,52,0.2)] light:shadow-none sm:size-11 md:size-[clamp(3rem,6.5vh,3.75rem)] md:rounded-2xl">
            <WalletIcon
              size={20}
              className="text-yellow sm:size-6 md:size-[clamp(1.5rem,3.4vh,2rem)]"
            />
          </span>

          <div className="min-w-0 flex-1 pr-1">
            <h2
              id={titleId}
              className="text-lg font-extrabold leading-tight text-primary sm:text-xl md:text-[clamp(1.5rem,3.4vh,1.875rem)]"
            >
              {CONNECT_WALLET_MODAL_COPY.title}
            </h2>
            {/* Status and errors take the subtitle's place, so the modal keeps its size */}
            <p
              aria-live="polite"
              className={`mt-0.5 line-clamp-2 min-h-[2lh] text-xs leading-snug md:mt-1 md:min-h-[1lh] md:text-[clamp(0.8125rem,1.7vh,1rem)] ${
                error ? "text-danger" : "text-body/75"
              }`}
            >
              {error ?? (pendingWallet ? CONNECT_WALLET_MODAL_COPY.pending : CONNECT_WALLET_MODAL_COPY.subtitle)}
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

        <div className="no-scrollbar relative z-10 -mx-2 mt-2.5 flex min-h-0 flex-1 flex-col overflow-y-auto px-2 py-1.5 sm:mt-3 md:mt-[clamp(0.75rem,2.2vh,1.35rem)] md:py-2">
          <div className="my-auto flex flex-col gap-2.5 sm:gap-3 md:gap-[clamp(0.75rem,2.2vh,1.35rem)]">
            <ul className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3 md:gap-[clamp(0.625rem,1.8vh,1.125rem)]">
              {WALLET_OPTIONS.map(({ id, label, featured }) => {
                const IconComponent = WALLET_ICONS[id];
                return (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => onSelectWallet(id)}
                      disabled={pendingWallet !== null}
                      aria-busy={pendingWallet === id}
                      className={`flex w-full cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl px-2 py-2.5 text-center transition hover:brightness-110 disabled:cursor-default sm:gap-2 sm:px-3 sm:py-3 md:gap-[clamp(0.5rem,1.4vh,0.875rem)] md:rounded-[20px] md:px-4 md:py-[clamp(0.75rem,2.5vh,1.5rem)] ${
                        featured
                          ? "pill-orange-neon"
                          : "pill-blue border-2 border-blue/80 hover:border-blue"
                      } ${pendingWallet && pendingWallet !== id ? "opacity-50" : ""}`}
                    >
                      <span className="grid size-8 place-items-center sm:size-9 md:size-[clamp(2.25rem,6vh,3.5rem)]">
                        {IconComponent ? (
                          <IconComponent
                            size={36}
                            className="size-8 sm:size-9 md:size-[clamp(2.25rem,6vh,3.5rem)]"
                          />
                        ) : null}
                      </span>
                      <span className="whitespace-nowrap text-xs font-semibold text-primary sm:text-sm md:text-[clamp(0.875rem,1.9vh,1.125rem)]">
                        {label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-row flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-2xl border border-divider/45 bg-page/70 px-3 py-2 md:flex-nowrap md:justify-between md:gap-4 md:rounded-full md:px-6 md:py-[clamp(0.5rem,1.3vh,0.75rem)] lg:px-7">
              {WALLET_TRUST_BADGES.map(({ id, label }) => {
                const TrustIcon = TRUST_ICONS[id];
                return (
                  <span
                    key={id}
                    className="flex items-center gap-1.5 whitespace-nowrap text-xs font-medium text-body/90 md:gap-2 md:text-[clamp(0.8125rem,1.7vh,0.95rem)]"
                  >
                    {TrustIcon ? (
                      <TrustIcon
                        size={14}
                        className="shrink-0 text-yellow md:size-[clamp(0.95rem,2vh,1.125rem)]"
                      />
                    ) : null}
                    {label}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

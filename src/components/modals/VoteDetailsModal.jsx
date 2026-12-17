"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CloseIcon, DocumentIcon } from "@/components/icons";
import VoteAboutCard from "@/components/pages/vote/details/VoteAboutCard";
import VoteDetailsSummary from "@/components/pages/vote/details/VoteDetailsSummary";
import VoteDetailsTabs from "@/components/pages/vote/details/VoteDetailsTabs";
import VoteShareCard from "@/components/pages/vote/details/VoteShareCard";
import VoteSponsorCard from "@/components/pages/vote/details/VoteSponsorCard";
import { ROUTES } from "@/constants/routes";
import { LINK_COPIED_MS, VOTE_DETAIL_COPY } from "@/constants/votes";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { useScrollLock } from "@/hooks/useScrollLock";

/**
 * Vote Details for one vote (VoteClient renders it while a card's Details is open):
 * a modal below the top bar on every screen. Phones stack the cards and scroll
 * inside the modal; from lg the vote and the tabs sit on the left and About,
 * Sponsorship and Share on the right. Its size never depends on the open tab.
 * The title and × stay put; only the cards below them scroll.
 * Escape, the backdrop and × close it. Picking a related vote shows that one.
 */
export default function VoteDetailsModal({ vote, yesShare, participants, myVote, onVote, onClose, onSelectVote }) {
  const titleId = useId();
  const questionId = useId();
  const dialogRef = useRef(null);
  const bodyRef = useRef(null);
  const [tab, setTab] = useState("overview");
  const [copied, copy] = useCopyToClipboard(LINK_COPIED_MS);

  useScrollLock(true);
  useEffect(() => {
    dialogRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const copyLink = () => copy(`${window.location.origin}${ROUTES.vote}`);
  const selectVote = (id) => {
    setTab("overview");
    bodyRef.current?.scrollTo({ top: 0 });
    onSelectVote(id);
  };

  return (
    // Below the top bar on every screen (and above the bottom tab bar below xl)
    <div className="fixed inset-x-0 top-14 bottom-16 z-60 flex items-center justify-center p-3 md:top-16 md:px-6 md:py-4 lg:px-10 xl:top-(--nav-height) xl:bottom-0 xl:py-5">
      <div aria-hidden="true" onClick={onClose} className="absolute inset-0 bg-backdrop backdrop-blur-xs" />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={questionId}
        tabIndex={-1}
        className="modal-neon relative flex max-h-full w-full flex-col gap-3 overflow-hidden rounded-3xl p-3 outline-none md:max-w-340 md:rounded-[28px] md:p-4 xl:px-5"
      >
        <div className="flex shrink-0 items-center gap-2.5 md:gap-3">
          <DocumentIcon size={22} className="shrink-0 text-gold md:size-6.5" />
          <h2 id={titleId} className="text-xl font-extrabold italic text-primary md:text-2xl">
            {VOTE_DETAIL_COPY.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={VOTE_DETAIL_COPY.closeLabel}
            className="ml-auto flex size-9 cursor-pointer items-center justify-center text-primary transition hover:text-orange-text"
          >
            <CloseIcon size={22} className="md:size-6" />
          </button>
        </div>

        {/* The only part that scrolls. Its 8px inner margin keeps the cards' glow
            from being cut off at the scroll edges. From lg the right column sets the
            height, and the tabs card on the left stretches (or shrinks) to it, so
            both columns end level. */}
        <div
          ref={bodyRef}
          className="no-scrollbar -m-2 grid min-h-0 gap-3 overflow-y-auto p-2 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"
        >
          <div className="flex min-w-0 flex-col gap-3">
            <VoteDetailsSummary
              vote={vote}
              yesShare={yesShare}
              participants={participants}
              myVote={myVote}
              onVote={onVote}
              titleId={questionId}
            />
            <VoteDetailsTabs vote={vote} tab={tab} onTabChange={setTab} onSelectVote={selectVote} />
          </div>

          <div className="flex min-w-0 flex-col gap-3">
            <VoteAboutCard vote={vote} participants={participants} />
            <VoteSponsorCard vote={vote} />
            <VoteShareCard vote={vote} copied={copied} onCopyLink={copyLink} />
          </div>
        </div>
      </div>
    </div>
  );
}

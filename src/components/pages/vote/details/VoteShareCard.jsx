import { CheckIcon, LinkIcon, ShareIcon, TelegramIcon, XLogoIcon } from "@/components/icons";
import { VOTE_COPY, VOTE_DETAIL_COPY } from "@/constants/votes";
import { DETAIL_CARD, shareLinks } from "../voteUi";

const BUTTON =
  "flex h-9 flex-1 cursor-pointer items-center justify-center rounded-full border-2 border-primary/80 text-primary transition hover:bg-primary/10";

/** Share This Vote: post on X or Telegram, or copy the vote's link. */
export default function VoteShareCard({ vote, copied, onCopyLink }) {
  const links = shareLinks(vote.question);

  return (
    <section className={`${DETAIL_CARD} flex flex-col gap-6`}>
      <h3 className="flex items-center gap-2 text-base font-semibold text-primary md:text-lg">
        <ShareIcon size={20} className="shrink-0 md:size-6" />
        {VOTE_DETAIL_COPY.shareTitle}
      </h3>
      <div className="flex gap-3">
        <a href={links.x} target="_blank" rel="noopener noreferrer" aria-label={VOTE_COPY.shareOnX} className={BUTTON}>
          <XLogoIcon size={18} />
        </a>
        <a href={links.telegram} target="_blank" rel="noopener noreferrer" aria-label={VOTE_COPY.shareOnTelegram} className={BUTTON}>
          <TelegramIcon size={20} strokeWidth={1.4} />
        </a>
        <button
          type="button"
          onClick={onCopyLink}
          aria-label={copied ? VOTE_DETAIL_COPY.linkCopied : VOTE_DETAIL_COPY.copyLinkLabel}
          className={BUTTON}
        >
          {copied ? <CheckIcon size={20} className="text-success" /> : <LinkIcon size={20} />}
        </button>
      </div>
      <p aria-live="polite" className="sr-only">
        {copied ? VOTE_DETAIL_COPY.linkCopied : ""}
      </p>
    </section>
  );
}

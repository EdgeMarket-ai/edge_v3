import { TelegramBadgeIcon, XLogoIcon } from "@/components/icons";
import { VOTE_COPY } from "@/constants/votes";

/** Share the vote's question on X or Telegram (opens in a new tab). */
export default function VoteCardActions({ question }) {
  const text = encodeURIComponent(question);
  return (
    <span className="flex shrink-0 items-center gap-1.5">
      <a
        href={`https://x.com/intent/post?text=${text}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={VOTE_COPY.shareOnX}
        className="grid size-6 place-items-center rounded-full border border-primary/80 text-primary transition hover:bg-primary/10 md:size-7"
      >
        <XLogoIcon size={10} className="md:size-3" />
      </a>
      <a
        href={`https://t.me/share/url?text=${text}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={VOTE_COPY.shareOnTelegram}
        className="text-white transition hover:brightness-110"
      >
        <TelegramBadgeIcon size={24} className="md:size-7" />
      </a>
    </span>
  );
}

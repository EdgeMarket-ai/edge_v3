import Image from "next/image";
import { ProfileIcon } from "@/components/icons";
import { VOTE_COPY } from "@/constants/votes";
import VoteCardActions from "./VoteCardActions";
import VoteChoices from "./VoteChoices";
import { voteMeta } from "./voteUi";

const FOOT_PILL =
  "flex h-6 items-center rounded-full border px-2.5 text-xs font-medium transition md:h-7 md:px-3 md:text-sm";

/**
 * One vote: category, id (phones) and share links, the question and country,
 * Yes / No, the split bar, then participants, the pool (phones), Details and
 * Sponsor. `myVote` is the visitor's pick, already counted in `yesShare` and
 * `participants` by VoteClient. Details opens the Vote Details modal (`onDetails`).
 */
export default function VoteCard({
  vote,
  yesShare,
  participants,
  myVote,
  onVote,
  onDetails,
}) {
  const { category, country, CategoryIcon } = voteMeta(vote);

  return (
    <article className="card-neon-blue flex flex-col gap-2 rounded-[20px] border-2 border-menu-line p-3 md:p-3.5">
      <div className="flex items-center gap-2">
        <span className="flex min-w-0 items-center gap-1.5 rounded-full border border-neutral-outline/70 px-2 py-0.5 text-xs text-primary md:text-sm">
          <CategoryIcon
            size={14}
            className={`shrink-0 md:size-4 ${category.tone}`}
          />
          <span className="truncate">{category.label}</span>
        </span>
        <span className="ml-auto text-xs text-body/80 md:hidden">
          #{vote.id}
        </span>
        <span className="md:ml-auto">
          <VoteCardActions question={vote.question} />
        </span>
      </div>

      <h2 className="text-sm font-bold italic leading-snug text-primary md:text-base">
        {vote.question}
      </h2>

      <p className="flex items-center gap-2 text-xs text-primary md:text-sm">
        <Image
          src={country.flag}
          alt=""
          width={24}
          height={14}
          className="h-3.5 w-6 rounded-sm object-cover"
        />
        {country.label}
      </p>

      <div className="mt-auto flex flex-col gap-2">
        <VoteChoices
          voteId={vote.id}
          yesShare={yesShare}
          myVote={myVote}
          onVote={onVote}
        />
      </div>

      <div className="flex items-center gap-2 text-xs text-body/90 md:text-sm">
        <ProfileIcon size={14} className="shrink-0" />
        <span>
          {participants} {VOTE_COPY.participantsLabel}
        </span>
        {/* The design's database icon goes before the pool once its SVG is provided */}
        <strong className="ml-2 font-semibold text-yellow md:hidden">
          {VOTE_COPY.poolPrefix}
          {vote.pool}
        </strong>
        <span className="ml-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onDetails(vote.id)}
            className={`${FOOT_PILL} cursor-pointer border-neutral-outline/70 text-primary hover:border-primary`}
          >
            {VOTE_COPY.detailsLabel}
          </button>
          <button
            type="button"
            className={`${FOOT_PILL} cursor-pointer border-gold bg-gold/10 text-yellow hover:bg-gold/20`}
          >
            {VOTE_COPY.sponsorLabel}
          </button>
        </span>
      </div>
    </article>
  );
}

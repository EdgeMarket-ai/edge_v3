import Image from "next/image";
import { CalendarIcon, ProfileIcon } from "@/components/icons";
import { VOTE_COPY, VOTE_DETAIL_COPY } from "@/constants/votes";
import VoteCardActions from "../VoteCardActions";
import VoteChoices from "../VoteChoices";
import { DETAIL_CARD, voteMeta } from "../voteUi";

/**
 * Top card of Vote Details: category, id and share links, the question and
 * country, Yes / No with the split bar, then participants and status.
 */
export default function VoteDetailsSummary({ vote, yesShare, participants, myVote, onVote, titleId }) {
  const { category, country, CategoryIcon } = voteMeta(vote);

  return (
    <section className={`${DETAIL_CARD} flex flex-col gap-3`}>
      <div className="flex items-center gap-2">
        <span className="flex min-w-0 items-center gap-1.5 rounded-full border border-neutral-outline/70 px-2 py-0.5 text-xs text-primary md:text-sm">
          <CategoryIcon size={14} className={`shrink-0 md:size-4 ${category.tone}`} />
          <span className="truncate">{category.label}</span>
        </span>
        <span className="ml-auto text-xs text-body/80 md:text-sm">#{vote.id}</span>
        <VoteCardActions question={vote.question} />
      </div>

      <h3 id={titleId} title={vote.question} className="line-clamp-3 text-lg md:line-clamp-2 font-extrabold italic leading-snug text-primary md:text-2xl md:leading-tight">
        {vote.question}
      </h3>

      <p className="flex items-center gap-2 text-sm text-primary md:text-base">
        <Image src={country.flag} alt="" width={28} height={16} className="h-4 w-7 rounded-sm object-cover" />
        {country.label}
      </p>

      <VoteChoices voteId={vote.id} yesShare={yesShare} myVote={myVote} onVote={onVote} size="details" />

      <div className="flex items-center gap-2 text-xs text-body/90 md:text-sm xl:text-base">
        <ProfileIcon size={16} className="shrink-0 md:size-5" />
        <span>
          {participants} {VOTE_COPY.participantsLabel}
        </span>
        <span aria-hidden="true" className="mx-auto h-5 w-px bg-divider/40" />
        <CalendarIcon size={16} className="shrink-0 md:size-5" />
        <span>{VOTE_DETAIL_COPY.statusActive}</span>
      </div>
    </section>
  );
}

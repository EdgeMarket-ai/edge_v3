import { PeopleIcon, PlusIcon } from "@/components/icons";
import { TRENDING_QUESTION, VOTE_COPY } from "@/constants/votes";

export const CREATE_VOTE_CLASS =
  "flex cursor-pointer items-center justify-center gap-2.5 rounded-full font-bold italic text-primary transition";

/**
 * Gold people icon, "Vote" and the cyan SOCIAL INTELLIGENCE badge, the tagline,
 * then (from md up) the Trending question and Create Vote. Phones get Create Vote
 * under the filters instead (VoteClient).
 */
export default function VoteHeader() {
  return (
    <div className="flex flex-col gap-3 lg:gap-4">
      <div>
        <h1 className="flex flex-wrap items-center gap-x-3 gap-y-1 leading-none">
          <PeopleIcon size={34} className="shrink-0 text-gold md:size-12 lg:size-16" />
          <span className="text-4xl font-extrabold italic text-primary md:text-5xl lg:text-6xl">{VOTE_COPY.title}</span>
          <span className="hidden sm:block rounded-full border-2 border-vote-cyan px-2.5 py-0.5 text-10 font-semibold tracking-wide whitespace-nowrap text-vote-cyan sm:text-xs lg:text-sm">
            {VOTE_COPY.badge}
          </span>
        </h1>
        <p className="mt-1.5 text-xs italic text-body/90 sm:text-sm md:not-italic lg:text-base">
          {VOTE_COPY.taglineLead} <strong className="font-bold text-primary">{VOTE_COPY.taglineStrong}</strong>{" "}
          <em className="italic">{VOTE_COPY.taglineRest}</em>
        </p>
      </div>

      <div className="hidden items-center gap-6 md:flex lg:gap-10">
        <p className="pill-blue flex h-11 min-w-0 flex-1 items-center gap-3 rounded-full border-2 border-blue/80 px-5 text-primary lg:h-12">
          <strong className="shrink-0 text-lg font-extrabold italic lg:text-xl">{VOTE_COPY.trendingLabel}</strong>
          <span className="truncate text-base lg:text-lg">{TRENDING_QUESTION}</span>
        </p>
        <button type="button" className={`${CREATE_VOTE_CLASS} pill-orange-neon h-12 px-8 text-xl lg:h-14 lg:px-12 lg:text-2xl`}>
          <PlusIcon size={22} className="shrink-0" />
          {VOTE_COPY.createLabel}
        </button>
      </div>
    </div>
  );
}

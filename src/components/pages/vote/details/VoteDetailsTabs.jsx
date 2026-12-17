import Image from "next/image";
import { ChatIcon, CheckIcon, LayersIcon } from "@/components/icons";
import { RELATED_VOTES_LIMIT, VOTE_DETAIL_COPY, VOTE_DETAIL_IMAGE, VOTES } from "@/constants/votes";
import { DETAIL_CARD, voteMeta } from "../voteUi";

const TAB_CLASS =
  "flex h-9 min-w-0 flex-auto cursor-pointer items-center justify-center gap-1 rounded-full border-2 px-1 text-xs xs:gap-1.5 xs:px-2 font-medium text-primary transition sm:text-sm md:h-9 md:gap-2 md:text-base lg:text-sm xl:text-base";

// Same category or country first, then the rest
function relatedVotes(vote) {
  const score = (other) => (other.category === vote.category ? 2 : 0) + (other.country === vote.country ? 1 : 0);
  return VOTES.filter((other) => other.id !== vote.id)
    .sort((a, b) => score(b) - score(a) || b.trend - a.trend)
    .slice(0, RELATED_VOTES_LIMIT);
}

function KeyPoints({ vote }) {
  return (
    // Fills the panel's height: the photo takes it all, and long key points scroll
    // beside it
    <div className="flex h-full gap-3 md:gap-4">
      <div className="relative w-2/5 shrink-0 overflow-hidden rounded-xl border border-divider/30">
        <Image src={vote.image ?? VOTE_DETAIL_IMAGE} alt="" fill sizes="(min-width: 80rem) 20vw, 40vw" className="object-cover" />
      </div>
      <div className="no-scrollbar min-w-0 flex-1 overflow-y-auto py-0.5">
        <h4 className="text-base font-semibold text-primary">{VOTE_DETAIL_COPY.keyPointsTitle}</h4>
        <ul className="mt-1.5 flex flex-col gap-1.5">
          {vote.keyPoints.map((point) => (
            <li key={point} className="flex items-start gap-2 text-xs text-body/90">
              <span aria-hidden="true" className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border-2 border-success text-success">
                <CheckIcon className="size-2.5" strokeWidth={3.5} />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function RelatedVotes({ vote, onSelectVote }) {
  const related = relatedVotes(vote);
  if (related.length === 0) return <p className="py-6 text-center text-sm text-body/80">{VOTE_DETAIL_COPY.relatedEmpty}</p>;

  return (
    <ul className="flex flex-col gap-2">
      {related.map((other) => {
        const { category, country, CategoryIcon } = voteMeta(other);
        return (
          <li key={other.id}>
            <button
              type="button"
              onClick={() => onSelectVote(other.id)}
              className="flex w-full cursor-pointer items-center gap-3 rounded-xl border-2 border-blue/50 bg-page/50 px-3 py-2 text-left transition hover:border-blue"
            >
              <CategoryIcon size={18} className={`shrink-0 ${category.tone}`} />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-sm font-semibold italic text-primary">{other.question}</span>
                <span className="flex items-center gap-1.5 text-xs text-body/80">
                  <Image src={country.flag} alt="" width={16} height={10} className="h-2.5 w-4 rounded-xs object-cover" />
                  {country.label}
                </span>
              </span>
              <span className="shrink-0 text-sm font-semibold text-vote-green">{other.yesShare}%</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Overview (the photo and key points), Discussion and Related Votes. The panel's
 * size never depends on what a tab holds; its content scrolls inside. Below lg it
 * is a fixed height; from lg it fills whatever height the right column gives the
 * row (at least h-32), so the two columns end level.
 */
export default function VoteDetailsTabs({ vote, tab, onTabChange, onSelectVote }) {
  const comments = vote.comments ?? 0;
  const tabs = [
    { id: "overview", label: VOTE_DETAIL_COPY.overviewTab, icons: null },
    {
      id: "discussion",
      label: VOTE_DETAIL_COPY.discussionTab,
      suffix: ` (${comments})`,
      icons: <ChatIcon size={14} className="shrink-0 md:size-5" />,
    },
    {
      id: "related",
      label: VOTE_DETAIL_COPY.relatedTab,
      icons: <LayersIcon size={14} className="shrink-0 md:size-5" />,
    },
  ];

  return (
    <section className={`${DETAIL_CARD} flex flex-col gap-3 lg:flex-1`}>
      <div
        role="tablist"
        aria-label={VOTE_DETAIL_COPY.tabsLabel}
        className="flex gap-1 border-b border-divider/30 pb-3 md:gap-3"
      >
        {tabs.map(({ id, label, suffix, icons }) => {
          const active = id === tab;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onTabChange(id)}
              className={`${TAB_CLASS} ${active ? "pill-orange-neon" : "border-transparent hover:border-neutral-outline/60"}`}
            >
              {icons}
              <span className="truncate">
                {label}
                {suffix ? <span className="hidden md:inline">{suffix}</span> : null}
              </span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="no-scrollbar h-52 overflow-y-auto sm:h-44 lg:h-0 lg:min-h-32 lg:grow lg:basis-0">
        {tab === "overview" ? <KeyPoints vote={vote} /> : null}
        {tab === "discussion" ? (
          <p className="grid h-full place-items-center px-4 text-center text-sm text-body/80">
            {VOTE_DETAIL_COPY.discussionEmpty}
          </p>
        ) : null}
        {tab === "related" ? <RelatedVotes vote={vote} onSelectVote={onSelectVote} /> : null}
      </div>
    </section>
  );
}

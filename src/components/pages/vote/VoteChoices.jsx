import { CheckIcon, CloseIcon } from "@/components/icons";
import { VOTE_COPY } from "@/constants/votes";
import { barBackground } from "./voteUi";

const SIZES = {
  card: {
    button: "h-8 text-sm md:h-9 md:text-base",
    icon: "size-3.5",
    bar: "h-2",
    shares: "text-xs md:text-sm",
  },
  // Vote Details modal: bigger, as in its design
  details: {
    button: "h-9 text-lg italic md:h-10 md:text-xl",
    icon: "size-4 md:size-5",
    bar: "h-2 md:h-2.5",
    shares: "text-sm md:text-base",
  },
};

const OPTIONS = [
  { id: "yes", label: VOTE_COPY.yesLabel, Icon: CheckIcon, className: "btn-vote-yes" },
  { id: "no", label: VOTE_COPY.noLabel, Icon: CloseIcon, className: "btn-vote-no" },
];

/**
 * Yes / No buttons and the split bar under them. `myVote` is the visitor's pick
 * (the buttons lock once there is one).
 */
export default function VoteChoices({ voteId, yesShare, myVote, onVote, size = "card" }) {
  const sizes = SIZES[size];
  const voted = Boolean(myVote);

  return (
    <>
      <div className="grid grid-cols-2 gap-2.5">
        {OPTIONS.map(({ id, label, Icon, className }) => (
          <button
            key={id}
            type="button"
            aria-pressed={myVote === id}
            disabled={voted}
            onClick={() => onVote(voteId, id)}
            className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-full font-bold text-primary transition disabled:cursor-default ${sizes.button} ${className} ${myVote === id ? "ring-2 ring-primary/80" : ""} ${voted && myVote !== id ? "opacity-40" : ""}`}
          >
            <Icon strokeWidth={3} className={`shrink-0 ${sizes.icon}`} />
            {label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <span
          role="img"
          aria-label={`${VOTE_COPY.yesLabel} ${yesShare}%, ${VOTE_COPY.noLabel} ${100 - yesShare}%`}
          className={`flex-1 rounded-full ${sizes.bar}`}
          style={{ background: barBackground(yesShare) }}
        />
        <span aria-hidden="true" className={`flex shrink-0 gap-3 font-semibold text-primary ${sizes.shares}`}>
          <span>{yesShare}%</span>
          <span>{100 - yesShare}%</span>
        </span>
      </div>
    </>
  );
}

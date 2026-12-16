import Image from "next/image";
import {
  CheckIcon,
  CloseIcon,
  CoinIcon,
  CpuIcon,
  GraduationCapIcon,
  HeartIcon,
  LeafIcon,
  ProfileIcon,
  SproutIcon,
} from "@/components/icons";
import { VOTE_CATEGORIES, VOTE_COPY, VOTE_COUNTRIES } from "@/constants/votes";
import VoteCardActions from "./VoteCardActions";

const CATEGORY_ICONS = { leaf: LeafIcon, sprout: SproutIcon, heart: HeartIcon, cap: GraduationCapIcon, coin: CoinIcon, cpu: CpuIcon };

const CHOICE_CLASS =
  "flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-full text-sm font-bold text-primary transition disabled:cursor-default md:h-9 md:text-base";

const FOOT_PILL = "flex h-6 items-center rounded-full border px-2.5 text-xs font-medium transition md:h-7 md:px-3 md:text-sm";

// Green up to the Yes share, a short gold blend, then red for No
function barBackground(yes) {
  if (yes >= 100) return "var(--color-vote-green)";
  if (yes <= 0) return "var(--color-vote-no-border)";
  return `linear-gradient(90deg, var(--color-vote-green) 0%, var(--color-vote-green) ${Math.max(yes - 6, 0)}%, var(--color-gold) ${yes}%, var(--color-vote-no-border) ${Math.min(yes + 6, 100)}%, var(--color-vote-no-border) 100%)`;
}

/**
 * One vote: category, id (phones) and share links, the question and country,
 * Yes / No, the split bar, then participants, the pool (phones), Details and
 * Sponsor. `myVote` is the visitor's pick, already counted in `yesShare` and
 * `participants` by VoteClient.
 */
export default function VoteCard({ vote, yesShare, participants, myVote, onVote }) {
  const category = VOTE_CATEGORIES.find((item) => item.id === vote.category);
  const country = VOTE_COUNTRIES.find((item) => item.id === vote.country);
  const CategoryIcon = CATEGORY_ICONS[category.icon];
  const voted = Boolean(myVote);

  return (
    <article className="card-neon-blue flex flex-col gap-2 rounded-[20px] border-2 border-menu-line p-3 md:p-3.5">
      <div className="flex items-center gap-2">
        <span className="flex min-w-0 items-center gap-1.5 rounded-full border border-neutral-outline/70 px-2 py-0.5 text-xs text-primary md:text-sm">
          <CategoryIcon size={14} className={`shrink-0 md:size-4 ${category.tone}`} />
          <span className="truncate">{category.label}</span>
        </span>
        <span className="ml-auto text-xs text-body/80 md:hidden">#{vote.id}</span>
        <span className="md:ml-auto">
          <VoteCardActions question={vote.question} />
        </span>
      </div>

      <h2 className="text-sm font-bold italic leading-snug text-primary md:text-base">{vote.question}</h2>

      <p className="flex items-center gap-2 text-xs text-primary md:text-sm">
        <Image src={country.flag} alt="" width={24} height={14} className="h-3.5 w-6 rounded-sm object-cover" />
        {country.label}
      </p>

      <div className="mt-auto grid grid-cols-2 gap-2.5">
        {[
          { id: "yes", label: VOTE_COPY.yesLabel, Icon: CheckIcon, className: "btn-vote-yes" },
          { id: "no", label: VOTE_COPY.noLabel, Icon: CloseIcon, className: "btn-vote-no" },
        ].map(({ id, label, Icon, className }) => (
          <button
            key={id}
            type="button"
            aria-pressed={myVote === id}
            disabled={voted}
            onClick={() => onVote(vote.id, id)}
            className={`${CHOICE_CLASS} ${className} ${myVote === id ? "ring-2 ring-primary/80" : ""} ${voted && myVote !== id ? "opacity-40" : ""}`}
          >
            <Icon size={14} strokeWidth={3} className="shrink-0" />
            {label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <span
          role="img"
          aria-label={`${VOTE_COPY.yesLabel} ${yesShare}%, ${VOTE_COPY.noLabel} ${100 - yesShare}%`}
          className="h-2 flex-1 rounded-full"
          style={{ background: barBackground(yesShare) }}
        />
        <span aria-hidden="true" className="flex shrink-0 gap-3 text-xs font-semibold text-primary md:text-sm">
          <span>{yesShare}%</span>
          <span>{100 - yesShare}%</span>
        </span>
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
          <button type="button" className={`${FOOT_PILL} cursor-pointer border-neutral-outline/70 text-primary hover:border-primary`}>
            {VOTE_COPY.detailsLabel}
          </button>
          <button type="button" className={`${FOOT_PILL} cursor-pointer border-gold bg-gold/10 text-yellow hover:bg-gold/20`}>
            {VOTE_COPY.sponsorLabel}
          </button>
        </span>
      </div>
    </article>
  );
}

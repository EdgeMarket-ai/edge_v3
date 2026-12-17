import { CoinsIcon, InfoIcon } from "@/components/icons";
import { VOTE_COPY, VOTE_DETAIL_COPY } from "@/constants/votes";
import { DETAIL_CARD } from "../voteUi";

/** Sponsorship: the current sponsor amount, a note and Sponsor This Vote. */
export default function VoteSponsorCard({ vote }) {
  return (
    <section className={`${DETAIL_CARD} flex flex-col gap-3`}>
      <div className="flex items-center gap-3 border-b border-divider/30 pb-3">
        <h3 className="flex min-w-0 items-center gap-2 text-base font-semibold text-primary md:text-lg">
          <CoinsIcon size={24} className="shrink-0 text-gold md:size-6" />
          {VOTE_DETAIL_COPY.sponsorshipTitle}
          <InfoIcon size={14} title={VOTE_DETAIL_COPY.sponsorshipInfo} className="shrink-0 text-body/80 md:size-4" />
        </h3>
        <p className="ml-auto flex flex-col items-center border-l border-divider/30 pl-3 leading-tight">
          <span className="text-xs whitespace-nowrap text-body/80">{VOTE_DETAIL_COPY.sponsorAmountLabel}</span>
          <strong className="text-xl font-extrabold text-yellow xl:text-2xl">
            {VOTE_COPY.poolPrefix}
            {vote.pool}
          </strong>
        </p>
      </div>

      <p className="text-xs leading-relaxed text-body/90">{VOTE_DETAIL_COPY.sponsorText}</p>

      <button
        type="button"
        className="btn-predict flex h-10 cursor-pointer items-center justify-center gap-2.5 rounded-full text-lg font-extrabold italic text-on-accent transition hover:brightness-105"
      >
        <CoinsIcon size={22} className="shrink-0" />
        {VOTE_DETAIL_COPY.sponsorCta}
      </button>
    </section>
  );
}

import Image from "next/image";
import { BarChartIcon, BrainIcon, CalendarIcon } from "@/components/icons";
import { MARKET_CARD_COPY } from "@/constants/markets";
import { MARKET_DETAIL_COPY } from "@/constants/marketDetail";
import { formatMarketEventDate } from "@/utils/date";

/**
 * The market's banner with the brain badge and league tag, and its event date. A
 * designed banner already shows the teams; a plain photo also gets the match title
 * drawn on top. Sizes in cqw are shares of the banner's width.
 */
export default function MarketEventCard({ market }) {
  const designedBanner = Boolean(market.bannerShowsDetails);

  return (
    <div className="flex flex-col gap-3">
      <div className="@container card-neon-blue relative aspect-[462/186] overflow-hidden rounded-[22px] border-2 border-menu-line">
        <Image
          src={market.image}
          alt={market.title}
          fill
          preload
          sizes="(min-width: 1280px) 45vw, 100vw"
          className="object-cover"
        />

        <span className="absolute top-[2.5cqw] left-[2.5cqw] grid size-[9cqw] place-items-center rounded-full border-2 border-arrow-border bg-page/80">
          <BrainIcon className="size-[5cqw] text-gold" />
        </span>

        <span className="league-badge absolute top-[2.5cqw] right-[2.5cqw] flex h-[7cqw] items-center gap-[1.2cqw] rounded-full px-[2.8cqw] font-mulish text-banner-label font-extrabold text-banner-yellow uppercase">
          <BarChartIcon className="size-[3.6cqw] text-banner-league" />
          {market.league}
        </span>

        {designedBanner ? null : (
          <>
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-banner-shade/80 to-transparent"
            />
            <p className="absolute inset-x-[4cqw] bottom-[3cqw] text-center text-banner-title font-extrabold italic leading-none text-white">
              {market.homeTeam} <span className="text-banner-yellow">{MARKET_CARD_COPY.vsLabel}</span>{" "}
              {market.awayTeam}
            </p>
          </>
        )}
      </div>

      <p className="flex h-8 items-center justify-center gap-2 rounded-full border border-divider/40 bg-page/60 text-xs font-medium text-primary md:h-10 md:text-base">
        <CalendarIcon size={14} className="shrink-0 md:size-4.5" />
        {MARKET_DETAIL_COPY.eventDateLabel}
        <span className="font-semibold text-yellow">{formatMarketEventDate(market.endsAt)}</span>
      </p>
    </div>
  );
}

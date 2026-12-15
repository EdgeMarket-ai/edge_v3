"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRightIcon,
  BarChartIcon,
  CheckIcon,
  DiamondIcon,
  HeartbeatIcon,
  PeopleIcon,
  ProfileIcon,
  ShieldIcon,
  TrophyIcon,
} from "@/components/icons";
import { MARKET_CARD_COPY, MARKET_OPTION_STYLES } from "@/constants/markets";
import { formatMarketEndDate, formatMarketShortDate } from "@/utils/date";

/**
 * One market: banner photo with the match details on top, the question, the
 * outcomes and the Predict button. `compact` is the mobile design (the stacked
 * list below md): no emblems or date on the banner, date and participants above
 * the question, and the SIGNAL reward line.
 */
export default function MarketCard({ market, eager = false, compact = false }) {
  const [selectedId, setSelectedId] = useState(null);
  const [placed, setPlaced] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [chainToast, setChainToast] = useState(false);
  const selected = market.options.find((option) => option.id === selectedId);

  function handlePredict() {
    if (!selected) {
      setShowHint(true);
      return;
    }
    setPlaced(true);
  }

  const designedBanner = Boolean(market.bannerShowsDetails);

  // Titles shrink to fit the space they have: between the emblems on desktop,
  // nearly the full banner on mobile (cqw = share of the banner's width).
  const titleFont = compact
    ? `min(var(--text-banner-title-compact), ${(88 / (0.56 * market.title.length)).toFixed(2)}cqw)`
    : `min(var(--text-banner-title), ${(58 / (0.56 * market.title.length)).toFixed(2)}cqw)`;

  const outcomes = (
    <div
      // Same outcome buttons on phones and desktop; sizes follow the card's width
      className="grid grid-cols-3 gap-2 [--option-font:14px] @[340px]:[--option-font:16px] @[360px]:gap-3 @[440px]:gap-3.5 @[440px]:[--option-font:21px]"
      aria-label="Outcomes"
    >
      {market.options.map((option) => {
        const isSelected = option.id === selectedId;
        const style = MARKET_OPTION_STYLES[option.tone];
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={isSelected}
            disabled={placed}
            onClick={() => {
              setSelectedId(isSelected ? null : option.id);
              setShowHint(false);
            }}
            className={`@container h-10 cursor-pointer rounded-[14px] border-2 px-1 font-bold text-primary transition disabled:cursor-default disabled:opacity-60 @[340px]:h-11 @[440px]:h-[50px] ${
              isSelected ? style.selected : style.idle
            } ${
              isSelected && placed ? "disabled:opacity-100" : ""
            }`}
          >
            {/* Long labels ("N. Macedonia") shrink to fit their button: the size is
                the smaller of the card's option size and what the label's length
                allows (cqw = 1% of the button's inner width). */}
            <span
              className="block truncate"
              style={{
                fontSize: `min(var(--option-font), ${(100 / (0.6 * option.label.length)).toFixed(2)}cqw)`,
              }}
            >
              {option.label}
            </span>
          </button>
        );
      })}
    </div>
  );

  const actions = (
    <>
      {showHint && !selected ? (
        <p role="alert" className="text-center text-sm font-semibold text-orange-text">
          {MARKET_CARD_COPY.pickOutcomeHint}
        </p>
      ) : null}

      <button
        type="button"
        onClick={handlePredict}
        disabled={placed}
        className={`btn-predict mt-auto flex w-full cursor-pointer items-center justify-center gap-2 rounded-full font-extrabold text-on-accent transition hover:brightness-105 active:scale-[0.99] disabled:cursor-default ${
          compact
            ? "h-9 text-base italic"
            : "h-11 text-base @[340px]:text-lg @[440px]:h-[49px] @[440px]:text-25"
        }`}
      >
        {placed ? (
          <>
            {MARKET_CARD_COPY.predictedPrefix} {selected.label}
            <CheckIcon size={20} />
          </>
        ) : (
          <>
            {MARKET_CARD_COPY.predictNowLabel}
            <ArrowRightIcon size={20} className={compact ? "" : "@[440px]:size-6"} />
          </>
        )}
      </button>

      {placed ? (
        <button
          type="button"
          onClick={() => setPlaced(false)}
          className="cursor-pointer self-center text-sm font-semibold text-body underline underline-offset-4"
        >
          {MARKET_CARD_COPY.changePredictionLabel}
        </button>
      ) : null}
    </>
  );

  return (
    // `@container`: text inside scales with the card's own width (@[…px]: classes),
    // not the screen's, because the carousel shows 1–3 cards depending on the screen.
    <article className="@container card-neon-blue flex h-full flex-col rounded-[22px] border-2 border-blue p-[3px] font-mulish">
      {/* Banner: the photo with the match details drawn on top, as in the Figma
          card (a designed banner already has them, so it gets only the badges). It
          is its own @container, so every size below is a share of the banner's
          width (cqw) and scales with it. Values from the 462px Figma banner. */}
      <div className="@container relative aspect-[462/186] overflow-hidden rounded-t-[19px] rounded-b-lg border-b border-blue/25">
        <Image
          src={market.image}
          alt={market.title}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(max-width: 768px) 90vw, (max-width: 1280px) 45vw, 468px"
          className={designedBanner ? "object-cover" : "origin-top scale-[1.18] object-cover object-top"}
        />

        {designedBanner ? null : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-banner-shade/80 via-banner-shade/35 to-transparent"
          />
        )}

        {/* Top corners: market status and chain */}
        <span
          title={MARKET_CARD_COPY.activeBadgeTitle}
          className="absolute top-[2cqw] left-[2.2cqw] z-10 flex h-[6cqw] cursor-pointer items-center justify-center gap-[1.2cqw] rounded-full border-2 border-active-badge bg-banner-badge/85 px-[2.2cqw] font-sans text-banner-label font-semibold leading-none tracking-wide text-active-badge transition hover:bg-banner-badge"
        >
          <HeartbeatIcon className="h-[2.8cqw] w-[3.5cqw] shrink-0" />
          <span>{MARKET_CARD_COPY.activeBadge}</span>
        </span>

        <button
          type="button"
          onClick={() => setChainToast((prev) => !prev)}
          aria-pressed={chainToast}
          title={MARKET_CARD_COPY.chainBadgeTitle}
          className="absolute top-[2cqw] right-[2.2cqw] z-10 flex h-[6cqw] cursor-pointer items-center justify-center gap-[1.2cqw] rounded-full border-2 border-banner-yellow bg-banner-badge/85 px-[2.2cqw] font-sans text-banner-label font-medium leading-none text-banner-yellow transition hover:bg-banner-badge"
        >
          <span>{MARKET_CARD_COPY.liveOnPrefix}</span>
          <DiamondIcon className="size-[3.4cqw] shrink-0" />
          <span>{MARKET_CARD_COPY.chainName}</span>
        </button>

        {/* Team emblems (68px circles, desktop design): a shield until team crests exist */}
        {compact || designedBanner
          ? null
          : ["left-[5.6cqw]", "right-[5.6cqw]"].map((side) => (
              <span
                key={side}
                aria-hidden="true"
                className={`absolute top-[21.6cqw] ${side} grid size-[14.7cqw] place-items-center rounded-full border-[0.65cqw] border-white bg-banner-emblem text-white`}
              >
                <ShieldIcon withCheck={false} className="h-[6cqw] w-[5cqw]" />
              </span>
            ))}

        {/* Match title and league (plus the date on desktop), centred at the bottom */}
        {designedBanner ? null : (
          <div
            className={`absolute flex flex-col items-center text-center ${
              compact ? "inset-x-[6cqw] bottom-[1.4cqw]" : "inset-x-[21cqw] bottom-[0.9cqw]"
            }`}
          >
            <p
              className="pb-1 font-extrabold whitespace-nowrap italic leading-none text-white [text-shadow:0_2px_6px_rgba(0,0,0,0.85)]"
              style={{ fontSize: titleFont }}
            >
              {market.homeTeam}{" "}
              <span className={compact ? "text-banner-yellow" : ""}>{MARKET_CARD_COPY.vsLabel}</span>{" "}
              {market.awayTeam}
            </p>

            <span
              className={`flex items-center justify-center gap-[1cqw] bg-banner-league text-banner-label leading-none whitespace-nowrap uppercase text-on-accent ${
                compact
                  ? "h-[4.2cqw] rounded-full px-[2.6cqw] font-bold"
                  : "h-[4.6cqw] rounded-[1cqw] px-[2cqw] font-extrabold italic"
              }`}
            >
              <TrophyIcon className="size-[2.8cqw] shrink-0" />
              {market.league}
            </span>

            {compact ? null : (
              <span className="mt-[1cqw] flex h-[5.6cqw] items-center justify-center gap-[1.2cqw] rounded-full border border-banner-pill-border/70 bg-banner-pill px-[2.6cqw] font-sans text-banner-label font-bold leading-none whitespace-nowrap uppercase text-white">
                {chainToast ? MARKET_CARD_COPY.chainVerifiedText : market.dateLabel}
              </span>
            )}
          </div>
        )}
      </div>

      {compact ? (
        <div className="flex flex-1 flex-col gap-2 px-3 pt-2 pb-2.5">
          {/* Date and participants sit right on top of the question, as in the design */}
          <div className="flex flex-col gap-0.5">
            <p className="flex items-center justify-center gap-2.5 text-xs text-muted">
              <span className="whitespace-nowrap">
                {chainToast ? MARKET_CARD_COPY.chainVerifiedText : formatMarketShortDate(market.endsAt)}
              </span>
              <span aria-hidden="true" className="h-3 w-px shrink-0 bg-divider/60" />
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <ProfileIcon size={13} className="shrink-0" />
                {market.participants} {MARKET_CARD_COPY.participantsLabel}
              </span>
            </p>

            <h3 className="text-center text-sm font-semibold leading-snug text-primary">
              {market.question}
            </h3>
          </div>

          {outcomes}

          <p className="text-center text-xs text-primary">
            {MARKET_CARD_COPY.earnPrefix}{" "}
            <span className="font-semibold text-yellow">{MARKET_CARD_COPY.earnReward}</span>{" "}
            {MARKET_CARD_COPY.earnSuffix}
          </p>

          {actions}
        </div>
      ) : (
        <div className="flex flex-1 flex-col gap-3 px-3 pb-3 pt-3 @[360px]:px-4 @[440px]:gap-3.5 @[440px]:pb-4">
          <h3 className="text-center text-base font-medium leading-snug text-body @[360px]:text-lg @[440px]:text-21">
            {market.question}
          </h3>

          {outcomes}

          <p className="flex flex-wrap items-center justify-center gap-x-2 text-xs font-medium text-muted @[340px]:gap-x-2.5 @[340px]:text-sm @[440px]:text-19">
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <PeopleIcon size={15} className="shrink-0 @[440px]:size-5" />
              {market.participants} {MARKET_CARD_COPY.participantsLabel}
            </span>
            <span
              aria-hidden="true"
              className="h-4 w-0.5 shrink-0 rounded-full bg-divider @[440px]:h-6"
            />
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <BarChartIcon size={15} className="shrink-0 @[440px]:size-5" />
              {MARKET_CARD_COPY.marketEndsLabel}
              <strong className="font-bold text-orange-text">
                {formatMarketEndDate(market.endsAt)}
              </strong>
            </span>
          </p>

          {actions}
        </div>
      )}
    </article>
  );
}

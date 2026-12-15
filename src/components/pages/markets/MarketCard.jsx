"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRightIcon, BarChartIcon, CheckIcon, PeopleIcon } from "@/components/icons";
import { MARKET_CARD_COPY, MARKET_OPTION_STYLES } from "@/constants/markets";
import { formatMarketEndDate } from "@/utils/date";

export default function MarketCard({ market, eager = false }) {
  const [selectedId, setSelectedId] = useState(null);
  const [placed, setPlaced] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const selected = market.options.find((option) => option.id === selectedId);

  function handlePredict() {
    if (!selected) {
      setShowHint(true);
      return;
    }
    setPlaced(true);
  }

  return (
    // `@container`: text inside scales with the card's own width (@[…px]: classes),
    // not the screen's, because the carousel shows 1–3 cards depending on the screen.
    <article className="@container card-neon-blue flex h-full flex-col rounded-[22px] border-2 border-blue p-[3px] font-mulish">
      <div className="relative aspect-[462/186] overflow-hidden rounded-t-[19px] rounded-b-md">
        <Image
          src={market.image}
          alt={market.title}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(max-width: 768px) 90vw, (max-width: 1280px) 45vw, 468px"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 px-3 pb-3 pt-3 @[360px]:px-4 @[440px]:gap-3.5 @[440px]:pb-4">
        <h3 className="text-center text-base font-medium leading-snug text-body @[360px]:text-lg @[440px]:text-21">
          {market.question}
        </h3>

        <div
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
                } ${isSelected && placed ? "disabled:opacity-100" : ""}`}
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

        {showHint && !selected ? (
          <p role="alert" className="text-center text-sm font-semibold text-orange-text">
            {MARKET_CARD_COPY.pickOutcomeHint}
          </p>
        ) : null}

        <button
          type="button"
          onClick={handlePredict}
          disabled={placed}
          className="btn-predict mt-auto flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full text-base font-extrabold text-on-accent transition hover:brightness-105 active:scale-[0.99] disabled:cursor-default @[340px]:text-lg @[440px]:h-[49px] @[440px]:text-25"
        >
          {placed ? (
            <>
              {MARKET_CARD_COPY.predictedPrefix} {selected.label}
              <CheckIcon size={20} />
            </>
          ) : (
            <>
              {MARKET_CARD_COPY.predictNowLabel}
              <ArrowRightIcon size={20} className="@[440px]:size-6" />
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
      </div>
    </article>
  );
}

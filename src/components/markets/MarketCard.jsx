"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRightIcon, BarChartIcon, CheckIcon, PeopleIcon } from "@/components/svg";

const OPTION_STYLES = {
  home: {
    idle: "border-orange pill-orange",
    selected: "border-orange pill-orange-active",
  },
  draw: {
    idle: "border-blue pill-blue",
    selected: "border-blue pill-blue-active brightness-110",
  },
  away: {
    idle: "border-purple pill-purple",
    selected: "border-purple pill-purple-active brightness-110",
  },
};

// UTC so the server and the browser format the same day.
const formatEndDate = (iso) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }).format(
    new Date(iso),
  );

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
        <h3 className="text-center text-base font-medium leading-snug text-body @[360px]:text-lg @[440px]:text-21px">
          {market.question}
        </h3>

        <div
          className="grid grid-cols-3 gap-2 [--option-font:14px] @[340px]:[--option-font:16px] @[360px]:gap-3 @[440px]:gap-3.5 @[440px]:[--option-font:21px]"
          aria-label="Outcomes"
        >
          {market.options.map((option) => {
            const isSelected = option.id === selectedId;
            const style = OPTION_STYLES[option.tone];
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

        <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm font-medium text-muted @[400px]:gap-x-2.5 @[440px]:text-19px">
          <span className="flex items-center gap-1.5">
            <PeopleIcon size={15} className="@[440px]:size-5" />
            {market.participants} Participants
          </span>
          {/* Divider only where both halves fit on one line */}
          <span aria-hidden="true" className="hidden h-4 w-0.5 rounded-full bg-divider @[400px]:block @[440px]:h-6" />
          <span className="flex items-center gap-1.5">
            <BarChartIcon size={15} className="@[440px]:size-5" />
            Market Ends:
            <strong className="font-bold text-orange-text">{formatEndDate(market.endsAt)}</strong>
          </span>
        </p>

        {showHint && !selected ? (
          <p role="alert" className="text-center text-sm font-semibold text-orange-text">
            Pick an outcome first.
          </p>
        ) : null}

        <button
          type="button"
          onClick={handlePredict}
          disabled={placed}
          className="mt-auto flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-linear-to-b from-cta-start via-cta-mid to-cta-end text-base font-extrabold text-on-accent shadow-[0_0_16px_rgba(254,171,5,0.45)] transition hover:brightness-105 active:scale-[0.99] disabled:cursor-default @[340px]:text-lg @[440px]:h-[49px] @[440px]:text-25px"
        >
          {placed ? (
            <>
              Predicted: {selected.label}
              <CheckIcon size={20} />
            </>
          ) : (
            <>
              Predict Now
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
            Change prediction
          </button>
        ) : null}
      </div>
    </article>
  );
}

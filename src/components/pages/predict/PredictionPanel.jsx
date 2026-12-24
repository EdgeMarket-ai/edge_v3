"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  CheckIcon,
  ChevronIcon,
  InfoIcon,
} from "@/components/icons";
import { MARKET_OPTION_STYLES } from "@/constants/markets";
import { MARKET_DETAIL_COPY } from "@/constants/marketDetail";
import { marketPath } from "@/constants/routes";

const NEIGHBOUR_CLASS =
  "flex h-8 items-center gap-1.5 rounded-full border border-divider/60 px-3.5 text-xs font-semibold text-primary transition md:h-9 md:px-4 md:text-sm";

function renderNeighbour(market, label, direction) {
  const content =
    direction === "left" ? (
      <>
        <ChevronIcon direction="left" size={12} />
        {label}
      </>
    ) : (
      <>
        {label}
        <ChevronIcon direction="right" size={12} />
      </>
    );
  return market ? (
    <Link
      href={marketPath(market.id)}
      className={`${NEIGHBOUR_CLASS} hover:border-blue`}
    >
      {content}
    </Link>
  ) : (
    <span aria-disabled="true" className={`${NEIGHBOUR_CLASS} opacity-40`}>
      {content}
    </span>
  );
}

/**
 * "Which team will win?": the outcomes, the SIGNAL reward note, Place Prediction
 * and links to the previous and next markets. The first outcome starts picked,
 * unless `initialPick` (the outcome chosen on the market card) names another.
 */
export default function PredictionPanel({
  market,
  initialPick,
  previousMarket,
  nextMarket,
}) {
  // The outcome picked on the card if there was one, otherwise the first (home) one
  const [selectedId, setSelectedId] = useState(
    market.options.some((option) => option.id === initialPick)
      ? initialPick
      : (market.options[0]?.id ?? null),
  );
  const [placed, setPlaced] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const selected = market.options.find((option) => option.id === selectedId);

  function handlePlace() {
    if (!selected) {
      setShowHint(true);
      return;
    }
    setPlaced(true);
  }

  return (
    <section className="card-neon-blue flex flex-col gap-3 rounded-[22px] border-2 border-menu-line p-3 sm:p-4 md:p-5">
      <h2 className="text-center text-base font-semibold text-primary md:text-xl">
        {MARKET_DETAIL_COPY.question}
      </h2>

      <div className="grid grid-cols-3 gap-2 md:gap-3">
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
              // Plain outline until picked; the picked one takes its colour
              // (home orange, draw blue, away purple)
              className={`h-9 cursor-pointer truncate rounded-full border-2 px-2 text-base font-bold text-primary transition disabled:cursor-default md:h-12 md:text-lg ${
                isSelected
                  ? style.selected
                  : "border-neutral-outline/50 bg-card/40 hover:border-neutral-outline"
              } ${placed && !isSelected ? "opacity-50" : ""}`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <p className="flex items-center justify-center gap-[0.6em] rounded-full border border-divider/40 bg-page/60 px-[1em] py-1.5 font-mulish text-reward-note whitespace-nowrap text-primary md:text-sm">
        <span className="flex items-center gap-[0.4em]">
          <span className="grid size-[1.35em] shrink-0 place-items-center rounded-full bg-success text-on-accent">
            <CheckIcon className="size-[0.85em]" />
          </span>
          {MARKET_DETAIL_COPY.correctLabel}
          <strong className="font-semibold text-yellow">
            {MARKET_DETAIL_COPY.correctReward}
          </strong>
        </span>
        <span
          aria-hidden="true"
          className="h-[1.3em] w-px shrink-0 bg-divider/40"
        />
        <span className="flex items-center gap-[0.4em]">
          <InfoIcon className="size-[1.3em] shrink-0" />
          {MARKET_DETAIL_COPY.incorrectLabel}
          <strong className="font-semibold text-yellow">
            {MARKET_DETAIL_COPY.incorrectReward}
          </strong>
        </span>
      </p>

      {showHint && !selected ? (
        <p
          role="alert"
          className="text-center text-sm font-semibold text-orange-text"
        >
          {MARKET_DETAIL_COPY.pickHint}
        </p>
      ) : null}

      <button
        type="button"
        onClick={handlePlace}
        disabled={placed}
        className="btn-predict mx-auto flex h-10 w-2/3 max-w-sm cursor-pointer items-center justify-center gap-2 rounded-full text-base font-extrabold italic text-on-accent transition hover:brightness-105 disabled:cursor-default md:h-12 md:w-full md:text-lg md:font-bold md:not-italic"
      >
        {placed ? (
          <>
            {MARKET_DETAIL_COPY.placedPrefix} {selected.label}
            <CheckIcon size={20} />
          </>
        ) : (
          <>
            {MARKET_DETAIL_COPY.placeLabel}
            <ArrowRightIcon size={20} />
          </>
        )}
      </button>

      {placed ? (
        <button
          type="button"
          onClick={() => setPlaced(false)}
          className="cursor-pointer self-center text-sm font-semibold text-body underline underline-offset-4"
        >
          {MARKET_DETAIL_COPY.changeLabel}
        </button>
      ) : null}

      <div className="flex items-center justify-between gap-3">
        {renderNeighbour(
          previousMarket,
          MARKET_DETAIL_COPY.previousLabel,
          "left",
        )}
        {renderNeighbour(nextMarket, MARKET_DETAIL_COPY.nextLabel, "right")}
      </div>
    </section>
  );
}

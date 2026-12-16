"use client";

import Link from "next/link";
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckIcon,
  ChevronIcon,
  CoinsIcon,
  PeopleIcon,
} from "@/components/icons";
import { MARKET_OPTION_STYLES } from "@/constants/markets";
import { validationPath } from "@/constants/routes";
import { OUTCOME_COPY, VALIDATION_LIMIT, VALIDATION_REWARD, VALIDATIONS_COPY } from "@/constants/validations";
import { formatMarketEventDate } from "@/utils/date";

const REWARD = `+${VALIDATION_REWARD} ${OUTCOME_COPY.rewardSuffix}`;

const NEIGHBOUR_CLASS =
  "flex h-8 items-center gap-1.5 rounded-full border border-divider/60 px-3.5 text-xs font-semibold text-primary transition hover:border-blue md:h-9 md:px-4 md:text-sm";

/**
 * Pick the real outcome and confirm it. From lg up: ACTIVE, the question, reward and
 * validation counts, one row per outcome with its VALIDATE button, and CONFIRM. On
 * phones: event date, the question, coloured outcome pills, the reward note,
 * Validate Outcome and the previous / next markets. Selection lives in OutcomeClient.
 */
export default function OutcomeVotePanel({
  item,
  question,
  total,
  selectedId,
  confirmed,
  showHint,
  onSelect,
  onConfirm,
  previous,
  next,
  hidden = false,
  className = "",
}) {
  const selected = item.outcomes.find((outcome) => outcome.id === selectedId);
  const counted = (outcome) => outcome.validations + (confirmed && outcome.id === selectedId ? 1 : 0);
  const hint = showHint && !selected ? (
    <p role="alert" className="text-center text-sm font-semibold text-orange-text">
      {OUTCOME_COPY.pickHint}
    </p>
  ) : null;

  return (
    // `hidden`: gone below lg (the shown card fits its content); from lg up it keeps
    // its space so both cards share one height (OutcomeClient stacks them)
    <section aria-hidden={hidden} className={`card-neon-blue flex flex-col gap-3 rounded-[22px] border-2 border-menu-line p-3 sm:p-4 lg:justify-center lg:gap-3 lg:px-5 lg:py-4 xl:px-6 ${hidden ? "hidden lg:invisible lg:flex" : ""} ${className}`}>
      {/* ---------- lg and up ---------- */}
      <span className="hidden h-8 items-center gap-1.5 self-center rounded-full border-2 border-active-badge bg-banner-badge/70 px-3 text-sm font-semibold text-active-badge lg:flex">
        <span className="grid size-4 place-items-center rounded-full border-2 border-active-badge">
          <CheckIcon className="size-2.5" strokeWidth={3.5} />
        </span>
        {VALIDATIONS_COPY.activeBadge}
      </span>

      <h2 className="hidden text-center text-lg font-semibold leading-snug text-primary lg:block xl:text-xl">{question}</h2>

      <div className="hidden grid-cols-2 divide-x divide-divider/30 rounded-xl border border-divider/40 bg-page/50 py-1.5 text-xs text-body/85 lg:grid xl:text-sm">
        <p className="flex items-center gap-2 px-3">
          <CoinsIcon size={22} className="shrink-0 text-gold" />
          <span>
            {OUTCOME_COPY.rewardLabel} <strong className="font-semibold whitespace-nowrap text-yellow">{REWARD}</strong>
            <span className="block text-10 text-body/70 xl:text-xs">{OUTCOME_COPY.rewardNote}</span>
          </span>
        </p>
        <p className="flex items-center justify-center gap-2 px-3">
          <PeopleIcon size={22} className="shrink-0" />
          <span>
            {OUTCOME_COPY.validationsLabel}{" "}
            <strong className="font-semibold text-yellow">
              {total} / {VALIDATION_LIMIT}
            </strong>
            <span className="block text-10 text-body/70 xl:text-xs">{OUTCOME_COPY.validationsNote}</span>
          </span>
        </p>
      </div>

      <ul className="hidden flex-col gap-2 lg:flex">
        {item.outcomes.map((outcome) => {
          const isSelected = outcome.id === selectedId;
          return (
            <li
              key={outcome.id}
              className={`grid h-10 grid-cols-3 items-center rounded-full border-2 pr-1.5 pl-4 text-primary transition xl:h-11 ${
                isSelected ? MARKET_OPTION_STYLES[outcome.tone].selected : "pill-blue border-blue/80"
              }`}
            >
              <span className="truncate text-base font-semibold xl:text-lg">{outcome.label}</span>
              <span className="text-center text-xs text-body/85 xl:text-sm">
                {OUTCOME_COPY.outcomeValidationsLabel}{" "}
                <strong className="ml-1 font-medium text-primary">
                  {counted(outcome)} / {VALIDATION_LIMIT}
                </strong>
              </span>
              <button
                type="button"
                aria-pressed={isSelected}
                disabled={confirmed}
                onClick={() => onSelect(outcome.id)}
                className={`h-7 cursor-pointer justify-self-end rounded-full px-5 text-xs font-semibold tracking-wide xl:h-8 xl:px-6 xl:text-sm text-primary transition disabled:cursor-default ${
                  isSelected ? "pill-orange-neon" : "border-2 border-blue/80 bg-page/60 hover:border-blue"
                } ${confirmed && !isSelected ? "opacity-50" : ""}`}
              >
                {isSelected ? OUTCOME_COPY.selectedLabel : OUTCOME_COPY.validateLabel}
              </button>
            </li>
          );
        })}
      </ul>

      <div className="hidden lg:contents">{hint}</div>

      <button
        type="button"
        onClick={onConfirm}
        disabled={confirmed}
        className="btn-confirm hidden h-11 cursor-pointer items-center justify-center gap-2 rounded-full text-lg font-bold xl:h-12 xl:text-xl tracking-wider text-neon-stroke transition hover:brightness-110 disabled:cursor-default lg:flex"
      >
        {confirmed ? (
          <>
            {OUTCOME_COPY.confirmedLabel}
            <CheckIcon size={20} strokeWidth={3} />
          </>
        ) : (
          OUTCOME_COPY.confirmLabel
        )}
      </button>

      {/* ---------- phones and tablets ---------- */}
      <p className="flex h-8 items-center justify-center gap-2 rounded-full border border-divider/40 bg-page/60 text-xs font-medium text-primary md:h-10 md:text-base lg:hidden">
        <CalendarIcon size={14} className="shrink-0 md:size-4.5" />
        {OUTCOME_COPY.eventDateLabel}
        <span className="font-semibold text-yellow">{formatMarketEventDate(item.eventDate)}</span>
      </p>

      <h2 className="text-center text-lg font-bold italic leading-snug text-primary md:text-xl lg:hidden">
        {item.homeTeam ? OUTCOME_COPY.mobileMatchQuestion : question}
      </h2>

      <div className={`grid gap-2 md:gap-3 lg:hidden ${item.outcomes.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
        {item.outcomes.map((outcome) => {
          const isSelected = outcome.id === selectedId;
          const style = MARKET_OPTION_STYLES[outcome.tone];
          return (
            <button
              key={outcome.id}
              type="button"
              aria-pressed={isSelected}
              disabled={confirmed}
              onClick={() => onSelect(outcome.id)}
              className={`h-10 cursor-pointer truncate rounded-full border-2 px-2 text-base font-bold text-primary transition disabled:cursor-default md:h-12 md:text-lg ${
                isSelected ? `${style.selected} ring-2 ring-primary/70` : style.idle
              } ${confirmed && !isSelected ? "opacity-50" : ""}`}
            >
              {outcome.label}
            </button>
          );
        })}
      </div>

      <p className="flex items-center justify-center gap-[0.6em] rounded-full border border-divider/40 bg-page/60 px-[1em] py-1.5 font-mulish text-reward-note whitespace-nowrap text-primary md:text-sm lg:hidden">
        <span className="flex items-center gap-[0.4em]">
          <PeopleIcon className="size-[1.4em] shrink-0" />
          {OUTCOME_COPY.validatorsLabel}
          <strong className="font-semibold text-yellow">
            {total} / {VALIDATION_LIMIT}
          </strong>
        </span>
        <span aria-hidden="true" className="h-[1.3em] w-px shrink-0 bg-divider/40" />
        <span className="flex items-center gap-[0.4em]">
          <span className="grid size-[1.35em] shrink-0 place-items-center rounded-full bg-success text-on-accent">
            <CheckIcon className="size-[0.85em]" />
          </span>
          {OUTCOME_COPY.truthLabel}
          <strong className="font-semibold text-yellow">{REWARD}</strong>
        </span>
      </p>

      <div className="contents lg:hidden">{hint}</div>

      <button
        type="button"
        onClick={onConfirm}
        disabled={confirmed}
        className="btn-predict mx-auto flex h-11 w-2/3 max-w-sm cursor-pointer items-center justify-center gap-2 rounded-full text-base font-extrabold italic text-on-accent transition hover:brightness-105 disabled:cursor-default md:h-12 md:text-lg lg:hidden"
      >
        {confirmed ? (
          <>
            {OUTCOME_COPY.validatedPrefix} {selected?.label}
            <CheckIcon size={20} />
          </>
        ) : (
          <>
            {OUTCOME_COPY.mobileValidateLabel}
            <ArrowRightIcon size={20} />
          </>
        )}
      </button>

      <div className="flex items-center justify-between gap-3 lg:hidden">
        <Link href={validationPath(previous.id)} scroll={false} className={NEIGHBOUR_CLASS}>
          <ChevronIcon direction="left" size={12} />
          {OUTCOME_COPY.previousLabel}
        </Link>
        <Link href={validationPath(next.id)} scroll={false} className={NEIGHBOUR_CLASS}>
          {OUTCOME_COPY.nextLabel}
          <ChevronIcon direction="right" size={12} />
        </Link>
      </div>
    </section>
  );
}

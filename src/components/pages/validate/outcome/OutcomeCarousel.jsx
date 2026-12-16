import Link from "next/link";
import { ChevronIcon } from "@/components/icons";
import { ALL_VALIDATIONS, OUTCOME_COPY } from "@/constants/validations";
import { validationPath } from "@/constants/routes";

/**
 * Orange round arrow to the previous or next validation (wrapping round). Beside
 * the cards from lg up; on phones it sits on the banner's side, sized by the
 * banner (`className` sets that). `query` keeps the open tabs, and the page
 * stays where it is scrolled.
 */
export function OutcomeArrow({ target, direction, query, className = "" }) {
  return (
    <Link
      href={validationPath(target.id, query)}
      scroll={false}
      aria-label={direction === "left" ? OUTCOME_COPY.previousArrowLabel : OUTCOME_COPY.nextArrowLabel}
      className={`pill-orange-neon grid shrink-0 place-items-center rounded-full text-primary transition hover:scale-105 active:scale-95 ${className}`}
    >
      <ChevronIcon direction={direction} className="size-1/2" />
    </Link>
  );
}

/** One dot per validation; the current one is a longer orange pill. */
export default function OutcomeDots({ currentId, query, className = "" }) {
  return (
    <nav aria-label={OUTCOME_COPY.dotsLabel} className={`flex items-center justify-center gap-2 ${className}`}>
      {ALL_VALIDATIONS.map(({ id }, index) => {
        const current = id === currentId;
        return (
          <Link
            key={id}
            href={validationPath(id, query)}
            scroll={false}
            aria-current={current ? "page" : undefined}
            aria-label={`${OUTCOME_COPY.dotLabel} ${index + 1}`}
            className={`h-2.5 rounded-full transition ${current ? "w-7 bg-orange" : "w-2.5 bg-divider/50 hover:bg-divider"}`}
          />
        );
      })}
    </nav>
  );
}

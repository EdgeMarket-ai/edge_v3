import { useId } from "react";
import { InfoIcon } from "@/components/icons";
import { OUTCOME_CHART_TICKS, OUTCOME_COPY, OUTCOME_TREND_DAYS, OUTCOME_TRENDS } from "@/constants/validations";
import { formatMarketShortDate } from "@/utils/date";

// Line, fill and label colour per outcome on the chart, and its dot
const LINE_TONES = { yes: "text-success", no: "text-danger", home: "text-orange", draw: "text-blue", away: "text-purple" };
const DOT_TONES = { yes: "bg-success", no: "bg-danger", home: "bg-orange", draw: "bg-blue", away: "bg-purple" };
const BADGE_TONES = {
  yes: "border-success",
  no: "border-danger",
  home: "border-orange",
  draw: "border-blue",
  away: "border-purple",
};

const DAYS = OUTCOME_TREND_DAYS.length;
const Y_MAX = OUTCOME_CHART_TICKS.at(-1);
const chartX = (index) => (index / (DAYS - 1)) * 100;
const chartY = (value) => 100 - (value / Y_MAX) * 100;

// Where each outcome's end-value badge sits (% from the top): at its line's end,
// nudged apart so close values don't overlap
const BADGE_GAP = 16;
function badgeTops(series) {
  const placed = [...series].sort((a, b) => b.consensus - a.consensus).map((s) => ({ ...s, top: chartY(s.consensus) }));
  placed.forEach((badge, i) => {
    if (i > 0) badge.top = Math.max(badge.top, placed[i - 1].top + BADGE_GAP);
  });
  return placed;
}

/**
 * "Outcome Probability (Consensus)": each outcome's share of validations per day
 * over the last week, as filled lines with a dot per day and today's value at the
 * end. The values are also in a table for screen readers.
 */
export default function OutcomeConsensusChart({ outcomes }) {
  const gradientId = useId();
  const series = outcomes.map((outcome) => ({ ...outcome, values: OUTCOME_TRENDS[outcome.id] ?? [] }));

  return (
    <figure className="m-0 flex flex-col gap-2">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs text-primary xl:text-sm">
        <span className="flex items-center gap-1.5 font-medium">
          {OUTCOME_COPY.chartTitle}
          <span title={OUTCOME_COPY.chartInfo}>
            <InfoIcon size={14} className="shrink-0 text-body/80" />
            <span className="sr-only">{OUTCOME_COPY.chartInfo}</span>
          </span>
        </span>
        <span className="flex items-center gap-3 rounded-full border border-divider/40 bg-page/60 px-3 py-0.5">
          {series.map(({ id, label, consensus }) => (
            <span key={id} className={`flex items-center gap-1.5 ${LINE_TONES[id]}`}>
              <span aria-hidden="true" className={`size-2 rounded-full ${DOT_TONES[id]}`} />
              {label} {consensus}%
            </span>
          ))}
        </span>
      </figcaption>

      <div className="flex">
        <div aria-hidden="true" className="relative mr-2 w-8 shrink-0 text-right text-10 text-body/70">
          {OUTCOME_CHART_TICKS.map((tick) => (
            <span key={tick} className="absolute right-0 -translate-y-1/2" style={{ top: `${chartY(tick)}%` }}>
              {tick}%
            </span>
          ))}
        </div>

        <div className="relative mr-10 h-28 flex-1 border-b border-l border-divider/40 xl:h-32">
          <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
            {series.map(({ id, values }) => {
              const points = values.map((value, i) => `${chartX(i)},${chartY(value)}`).join(" L");
              return (
                <g key={id} className={LINE_TONES[id]}>
                  <defs>
                    <linearGradient id={`${gradientId}-${id}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="currentColor" stopOpacity="0.55" />
                      <stop offset="100%" stopColor="currentColor" stopOpacity="0.1" />
                    </linearGradient>
                  </defs>
                  <path d={`M${points} L100,100 L0,100 Z`} fill={`url(#${gradientId}-${id})`} />
                  <path d={`M${points}`} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                </g>
              );
            })}
          </svg>

          {series.flatMap(({ id, values }) =>
            values.map((value, i) => (
              <span
                key={`${id}-${i}`}
                aria-hidden="true"
                className={`absolute size-1.5 -translate-1/2 rounded-full ${DOT_TONES[id]}`}
                style={{ left: `${chartX(i)}%`, top: `${chartY(value)}%` }}
              />
            )),
          )}

          {badgeTops(series).map(({ id, consensus, top }) => (
            <span
              key={id}
              aria-hidden="true"
              className={`absolute left-full ml-1.5 -translate-y-1/2 rounded-full border-2 bg-page/80 px-1.5 text-10 font-semibold text-primary ${BADGE_TONES[id]}`}
              style={{ top: `${top}%` }}
            >
              {consensus}%
            </span>
          ))}
        </div>
      </div>

      <div aria-hidden="true" className="relative mr-10 ml-10 h-4 text-10 text-body/70">
        {OUTCOME_TREND_DAYS.map((day, i) => (
          <span
            key={day}
            className={`absolute top-0 whitespace-nowrap ${i % 2 ? "hidden sm:inline" : ""} ${i === 0 ? "" : i === DAYS - 1 ? "-translate-x-full" : "-translate-x-1/2"}`}
            style={{ left: `${chartX(i)}%` }}
          >
            {formatMarketShortDate(day)}
          </span>
        ))}
      </div>

      <table className="sr-only">
        <caption>{OUTCOME_COPY.chartLabel}</caption>
        <thead>
          <tr>
            <th scope="col">{OUTCOME_COPY.chartDayHeader}</th>
            {series.map(({ id, label }) => (
              <th key={id} scope="col">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {OUTCOME_TREND_DAYS.map((day, i) => (
            <tr key={day}>
              <th scope="row">{formatMarketShortDate(day)}</th>
              {series.map(({ id, values }) => (
                <td key={id}>{values[i]}%</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

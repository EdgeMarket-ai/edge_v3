import { useId } from "react";
import { InfoIcon } from "@/components/icons";
import { REPUTATION_HISTORY } from "@/constants/profile";
import ProfilePanel from "./ProfilePanel";
import { PROFILE_ICONS } from "./profileUi";

const TitleIcon = PROFILE_ICONS.bars;

/**
 * The reputation score over time as a filled line, with today's score at its end.
 * Pointing at a date shows its score; the values are also in a table for screen readers.
 */
export default function ReputationHistory({ history = REPUTATION_HISTORY, className = "" }) {
  const gradientId = useId();
  const { points, ticks } = history;
  const lastIndex = points.length - 1;
  const minTick = ticks[0];
  const maxTick = ticks.at(-1);
  const chartX = (index) => (index / lastIndex) * 100;
  const chartY = (score) => 100 - ((score - minTick) / (maxTick - minTick)) * 100;
  const line = points.map(({ score }, index) => `${chartX(index)},${chartY(score)}`).join(" L");

  return (
    <ProfilePanel
      icon={<TitleIcon className="size-8" />}
      title={
        <>
          <span className="truncate">{history.title}</span>
          <span title={history.info} className="hidden shrink-0 sm:block md:hidden lg:block">
            <InfoIcon size={20} className="text-body/80" />
            <span className="sr-only">{history.info}</span>
          </span>
        </>
      }
      action={
        <span className="shrink-0 rounded-full border border-success px-2.5 py-0.5 text-xs font-semibold text-success 2xl:text-sm">
          <span aria-hidden="true">▲</span> {history.change}
        </span>
      }
      className={className}
      bodyClassName="flex flex-col pt-2"
    >
      <div aria-hidden="true" className="flex min-h-0 flex-1">
        <div className="relative mr-2 w-7 shrink-0 text-right text-xs text-primary">
          {ticks.map((tick) => (
            <span key={tick} className="absolute right-0 -translate-y-1/2" style={{ top: `${chartY(tick)}%` }}>
              {tick}
            </span>
          ))}
        </div>

        <div className="relative mr-14 flex-1 border-b border-l border-divider/60">
          {ticks.slice(1).map((tick) => (
            <span
              key={tick}
              className="absolute inset-x-0 border-t border-divider/15"
              style={{ top: `${chartY(tick)}%` }}
            />
          ))}

          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible text-gold">
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="currentColor" stopOpacity="0.7" />
                <stop offset="100%" stopColor="currentColor" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <path d={`M${line} L100,100 L0,100 Z`} fill={`url(#${gradientId})`} />
            <path d={`M${line}`} fill="none" stroke="currentColor" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          </svg>

          {/* One hover column per date: its guide line, dot and score */}
          {points.map(({ date, score }, index) => (
            <span
              key={date}
              className="group absolute inset-y-0 -translate-x-1/2"
              style={{ left: `${chartX(index)}%`, width: `${100 / points.length}%` }}
            >
              <span className="absolute inset-y-0 left-1/2 w-px bg-divider/70 opacity-0 group-hover:opacity-100" />
              <span
                className="absolute left-1/2 size-2 -translate-1/2 rounded-full bg-white shadow-[0_0_6px_2px_var(--color-sun)]"
                style={{ top: `${chartY(score)}%` }}
              />
              <span
                className="pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 rounded-lg border border-electric bg-electric-card px-2 py-0.5 text-xs whitespace-nowrap text-body opacity-0 group-hover:opacity-100"
                style={{ top: `calc(${chartY(score)}% + 12px)` }}
              >
                <span className="font-bold text-primary">{score}</span> {date}
              </span>
            </span>
          ))}

          <span
            className="pill-orange-neon absolute! left-full ml-2 -translate-y-1/2 rounded-full px-2 text-sm font-bold text-primary"
            style={{ top: `${chartY(points[lastIndex].score)}%` }}
          >
            {points[lastIndex].score}
          </span>
        </div>
      </div>

      <div aria-hidden="true" className="relative mt-1.5 mr-14 ml-9 h-5 shrink-0 text-xs text-primary">
        {points.map(({ date }, index) => (
          <span
            key={date}
            className={`absolute top-0 -translate-x-1/2 whitespace-nowrap ${index % 2 ? "hidden xl:inline" : ""}`}
            style={{ left: `${chartX(index)}%` }}
          >
            {date}
          </span>
        ))}
      </div>

      {/* On a wrapper: a table itself ignores the 1px height of sr-only and would make the card scroll */}
      <div className="sr-only">
        <table>
          <caption>{history.title}</caption>
          <thead>
            <tr>
              <th scope="col">{history.dateHeader}</th>
              <th scope="col">{history.scoreHeader}</th>
            </tr>
          </thead>
          <tbody>
            {points.map(({ date, score }) => (
              <tr key={date}>
                <th scope="row">{date}</th>
                <td>{score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ProfilePanel>
  );
}

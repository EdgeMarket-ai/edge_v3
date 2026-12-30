import { Fragment } from "react";
import { PROFILE_COPY, PROFILE_STATS } from "@/constants/profile";
import { PROFILE_ICONS } from "./profileUi";

/** What this user has made, joined and earned, in one strip (a grid below xl). */
export default function ProfileStatsBar({ stats = PROFILE_STATS }) {
  return (
    <section
      aria-label={PROFILE_COPY.statsLabel}
      className="card-electric grid grid-cols-2 gap-x-3 gap-y-4 rounded-[20px] px-3 py-4 sm:px-5 md:grid-cols-3 xl:flex xl:items-center xl:justify-between xl:gap-0 xl:divide-x xl:divide-divider/60 xl:px-2 2xl:h-21 2xl:px-4"
    >
      {stats.map(({ id, icon, title, values }) => {
        const StatIcon = PROFILE_ICONS[icon];
        return (
          <div key={id} className="flex min-w-0 items-center gap-2 xl:grow xl:justify-center xl:px-2 2xl:gap-3.5 2xl:px-4">
            <StatIcon className="size-8 shrink-0 text-yellow 2xl:size-10" />
            <div className="min-w-0 xl:text-center">
              <h2 className="text-xs font-semibold text-yellow sm:text-sm 2xl:text-lg">{title}</h2>
              <p className="flex flex-wrap items-baseline gap-x-2 text-xs text-body xl:flex-nowrap xl:justify-center xl:gap-x-1.5 2xl:gap-x-2 2xl:text-base">
                {values.map(({ value, label }, index) => (
                  <Fragment key={label ?? index}>
                    {index > 0 ? (
                      // Below xl the values may wrap, so the line only stays after a number with no label
                      <span
                        aria-hidden="true"
                        className={`h-3.5 w-px self-center bg-divider ${values[index - 1].label ? "hidden xl:block" : ""}`}
                      />
                    ) : null}
                    <span className="whitespace-nowrap">
                      <span className="text-sm font-bold text-primary 2xl:text-lg">{value.toLocaleString("en-US")}</span>
                      {label ? ` ${label}` : null}
                    </span>
                  </Fragment>
                ))}
              </p>
            </div>
          </div>
        );
      })}
    </section>
  );
}

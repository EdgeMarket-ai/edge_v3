import { LEADERBOARD_STATS } from "@/constants/leaderboard";

function GrowthBadge({ value, compact = false }) {
  const formatted =
    value.startsWith("+") || value.startsWith("-") ? value : `+${value}`;

  return (
    <span
      className={`shrink-0 items-center gap-0.5 rounded-full
      border border-[#16c765] bg-[#062619] font-medium text-[#4ce98c] sm:inline-flex sm:gap-1 sm:px-2.5 sm:py-0.5 sm:text-sm ${
        compact
          ? "inline-flex whitespace-nowrap px-1.5 py-0.5 text-8"
          : "hidden"
      }`}
    >
      <span>▲</span>
      {formatted} (7d)
    </span>
  );
}

export function LeaderboardStats({ stats = LEADERBOARD_STATS }) {
  const isThreeColumns = stats.length >= 3;
  const gridClass = isThreeColumns
    ? "grid-cols-3"
    : "grid-cols-2";

  return (
    <section
      className={`grid rounded-2xl
      border border-[#369cff] bg-[#061322]/95
      shadow-[0_0_12px_rgba(54,156,255,0.45)]
      sm:gap-4 sm:px-5 sm:py-4 ${gridClass} ${
        isThreeColumns ? "gap-1.5 px-2 py-2.5" : "gap-2.5 px-3 py-2.5"
      }`}
    >
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        const formattedValue =
          typeof stat.value === "number"
            ? stat.value.toLocaleString("en-US")
            : stat.value;

        const dividerClass =
          index === 0
            ? ""
            : isThreeColumns
              ? "border-l border-[#52677b] pl-1.5 sm:pl-4"
              : "border-l border-[#52677b] pl-2.5 sm:pl-4";

        return (
          <div
            key={stat.title}
            className={`flex min-w-0 flex-col items-center justify-center gap-1 sm:flex-row sm:gap-3.5 ${dividerClass}`}
          >
            {isThreeColumns ? (
              <>
                <div className="flex w-full min-w-0 items-center justify-center gap-1.5 sm:w-auto sm:gap-3.5">
                  <Icon className="h-5 w-5 shrink-0 text-[#ffcf35] sm:h-8 sm:w-8 md:h-9 md:w-9" />

                  <div className="min-w-0">
                    <p className="truncate text-8 text-[#e0eaf4] sm:text-sm">
                      {stat.title}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                      <h2 className="whitespace-nowrap text-sm font-extrabold leading-tight tracking-wide text-[#ffdf48] sm:text-2xl 2xl:text-3xl">
                        {formattedValue}
                      </h2>

                      {stat.growth ? (
                        <span className="hidden sm:inline-flex">
                          <GrowthBadge value={stat.growth} />
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>

                {stat.growth ? (
                  <div className="sm:hidden">
                    <GrowthBadge value={stat.growth} compact />
                  </div>
                ) : null}
              </>
            ) : (
              <div className="flex items-center justify-center gap-2 sm:gap-3.5">
                <Icon className="h-6 w-6 shrink-0 text-[#ffcf35] sm:h-8 sm:w-8 md:h-9 md:w-9" />

                <div className="min-w-0">
                  <p className="truncate text-10 text-[#e0eaf4] sm:text-sm">
                    {stat.title}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <h2 className="text-lg font-extrabold leading-tight tracking-wide text-[#ffdf48] sm:text-2xl 2xl:text-3xl">
                      {formattedValue}
                    </h2>

                    {stat.growth ? <GrowthBadge value={stat.growth} /> : null}
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}

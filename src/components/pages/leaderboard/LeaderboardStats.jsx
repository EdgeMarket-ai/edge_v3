import { LEADERBOARD_STATS } from "@/constants/leaderboard";

function GrowthBadge({ value }) {
  const formatted =
    value.startsWith("+") || value.startsWith("-") ? value : `+${value}`;

  return (
    <span
      className="inline-flex shrink-0 items-center gap-1 rounded-full
      border border-[#16c765] bg-[#062619] px-2.5 py-0.5
      text-xs font-medium text-[#4ce98c] sm:text-sm"
    >
      <span>▲</span>
      {formatted} (7d)
    </span>
  );
}

export function LeaderboardStats({ stats = LEADERBOARD_STATS }) {
  const isThreeColumns = stats.length >= 3;
  const gridClass = isThreeColumns
    ? "sm:grid-cols-2 xl:grid-cols-3"
    : "sm:grid-cols-2";

  return (
    <section
      className={`grid grid-cols-1 gap-3 rounded-2xl
      border border-[#369cff] bg-[#061322]/95 p-3
      shadow-[0_0_12px_rgba(54,156,255,0.45)]
      sm:gap-4 sm:px-5 sm:py-4 ${gridClass}`}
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
              ? index === 1
                ? "border-t border-[#52677b] pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0"
                : "border-t border-[#52677b] pt-3 sm:col-span-2 xl:col-span-1 xl:border-l xl:border-t-0 xl:pl-4 xl:pt-0"
              : "border-t border-[#52677b] pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0";

        return (
          <div
            key={stat.title}
            className={`flex items-center justify-center gap-3 sm:gap-3.5 ${dividerClass}`}
          >
            <Icon className="h-8 w-8 shrink-0 text-[#ffcf35] sm:h-9 sm:w-9" />

            <div className="min-w-0">
              <p className="text-xs text-[#e0eaf4] sm:text-sm">{stat.title}</p>

              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <h2 className="text-xl font-extrabold tracking-wide text-[#ffdf48] sm:text-2xl 2xl:text-3xl">
                  {formattedValue}
                </h2>

                {stat.growth ? <GrowthBadge value={stat.growth} /> : null}
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}

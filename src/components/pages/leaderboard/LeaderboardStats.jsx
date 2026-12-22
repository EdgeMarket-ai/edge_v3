import { PeopleIcon, CoinsIcon } from "@/components/icons";
import { LEADERBOARD_STATS } from "@/constants/leaderboard";

function GrowthBadge({ value }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full
      border border-[#16c765] bg-[#062619] px-3 py-1
      text-xs font-medium text-[#4ce98c] sm:text-sm"
    >
      <span>▲</span>
      {value} (7d)
    </span>
  );
}

export function LeaderboardStats() {
  const stats = [
    {
      title: "Total Claimed",
      value: LEADERBOARD_STATS.totalClaimed,
      growth: LEADERBOARD_STATS.claimedGrowth,
      icon: PeopleIcon,
    },
    {
      title: "Circulating Supply",
      value: LEADERBOARD_STATS.circulatingSupply,
      growth: LEADERBOARD_STATS.supplyGrowth,
      icon: CoinsIcon,
    },
  ];

  return (
    <section
      className="grid grid-cols-1 gap-3 rounded-2xl
      border border-[#369cff] bg-[#061322]/95 p-3
      shadow-[0_0_12px_rgba(54,156,255,0.45)]
      sm:grid-cols-2 sm:gap-5 sm:px-6 sm:py-4"
    >
      {stats.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className={`flex items-center justify-center gap-3 sm:gap-4 ${
              index === 1
                ? "border-t border-[#52677b] pt-3 sm:border-l sm:border-t-0 sm:pt-0"
                : ""
            }`}
          >
            <Icon className="h-8 w-8 shrink-0 text-[#ffcf35] sm:h-9 sm:w-9" />

            <div className="min-w-0">
              <p className="text-sm text-[#e0eaf4] sm:text-base">
                {stat.title}
              </p>

              <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                <h2 className="text-2xl font-extrabold tracking-wide text-[#ffdf48] sm:text-3xl">
                  {stat.value.toLocaleString("en-US")}
                </h2>

                <GrowthBadge value={stat.growth} />
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}

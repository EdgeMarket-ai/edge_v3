import { TrophyIcon } from "@/components/icons";
import { LEADERBOARD_COPY } from "@/constants/leaderboard";

export const CREATE_VOTE_CLASS =
  "flex cursor-pointer items-center justify-center gap-2.5 rounded-full font-bold italic text-primary transition";

export function LeaderboardHeader({ copy = LEADERBOARD_COPY }) {
  const HeaderIcon = copy.icon ?? TrophyIcon;

  return (
    <div className="flex flex-col gap-3 lg:gap-4">
      <div>
        <h1 className="flex flex-wrap items-center gap-x-3 gap-y-1 leading-none">
          <HeaderIcon
            size={34}
            className="shrink-0 text-gold md:size-12 lg:size-16"
          />
          <span className="text-3xl font-extrabold italic text-gold md:text-4xl lg:text-5xl">
            {copy.title}
          </span>
          <span className="text-3xl font-extrabold italic text-primary md:text-4xl lg:text-5xl">
            {copy.subtitle}
          </span>
        </h1>
        <p className="ml-11 mt-1.5 text-xs italic text-body/90 sm:text-sm md:ml-15 md:not-italic lg:ml-19 lg:text-base">
          {copy.description}
        </p>
      </div>
    </div>
  );
}

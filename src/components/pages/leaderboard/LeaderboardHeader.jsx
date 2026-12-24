import { TrophyIcon } from "@/components/icons";
import { LEADERBOARD_COPY } from "@/constants/leaderboard";

export const CREATE_VOTE_CLASS =
  "flex cursor-pointer items-center justify-center gap-2.5 rounded-full font-bold italic text-primary transition";

export function LeaderboardHeader({ copy = LEADERBOARD_COPY }) {
  const HeaderIcon = copy.icon ?? TrophyIcon;

  return (
    <div className="flex flex-col gap-2 px-1 sm:px-0 lg:gap-4">
      <div>
        <h1 className="flex items-center gap-x-2 leading-none sm:gap-x-3">
          <HeaderIcon
            size={30}
            className="shrink-0 text-gold sm:size-10 md:size-12 lg:size-16"
          />
          <span className="flex flex-wrap items-baseline gap-x-2 sm:gap-x-3">
            <span className="text-2xl font-extrabold italic text-gold sm:text-3xl md:text-4xl lg:text-5xl">
              {copy.title}
            </span>
            <span className="text-2xl font-extrabold italic text-primary sm:text-3xl md:text-4xl lg:text-5xl">
              {copy.subtitle}
            </span>
          </span>
        </h1>
        <p className="ml-9.5 mt-1 text-xs text-body/90 sm:ml-13 sm:text-sm md:ml-15 lg:ml-19 lg:text-base">
          {copy.description}
        </p>
      </div>
    </div>
  );
}

import { REPUTATION_BREAKDOWN } from "@/constants/profile";
import ProfilePanel from "./ProfilePanel";
import { PROFILE_ICONS, pointsTone, signedPoints } from "./profileUi";
import StatusDot from "./StatusDot";

const TitleIcon = PROFILE_ICONS.bars;

/** Where the reputation score comes from, one row per kind of action. */
export default function ReputationBreakdown({ breakdown = REPUTATION_BREAKDOWN, className = "" }) {
  return (
    <ProfilePanel icon={<TitleIcon className="size-9" />} title={breakdown.title} className={className}>
      <ul className="flex min-h-full flex-col">
        {breakdown.rows.map(({ label, points }) => (
          <li key={label} className="flex min-h-9 flex-1 items-center gap-4 md:gap-3 lg:gap-6">
            <span className="flex w-8 shrink-0 justify-center">
              <StatusDot points={points} className="size-6 2xl:size-7" />
            </span>
            <span className="flex min-w-0 flex-1 items-center justify-between gap-3 self-stretch border-t border-divider/50 text-sm text-primary lg:text-base 2xl:text-lg">
              <span className="truncate" title={label}>
                {label}
              </span>
              <span className={`shrink-0 font-semibold tabular-nums ${pointsTone(points)}`}>
                {points === null ? breakdown.noPoints : signedPoints(points)}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </ProfilePanel>
  );
}

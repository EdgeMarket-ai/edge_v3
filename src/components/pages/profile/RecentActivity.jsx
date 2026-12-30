import Link from "next/link";
import { ArrowRightIcon, ClockIcon } from "@/components/icons";
import { RECENT_ACTIVITY } from "@/constants/profile";
import { ROUTES } from "@/constants/routes";
import ProfilePanel from "./ProfilePanel";
import { signedPoints } from "./profileUi";
import StatusDot from "./StatusDot";

/** The latest actions that changed the reputation score. */
export default function RecentActivity({ activity = RECENT_ACTIVITY, className = "" }) {
  return (
    <ProfilePanel
      // The clock's own box has room for a glow, so it is drawn larger to match the others
      icon={<ClockIcon className="-m-3 size-14 shrink-0" />}
      title={activity.title}
      action={
        <Link
          href={ROUTES.activity}
          className="flex shrink-0 items-center gap-2 text-sm text-primary transition hover:text-yellow 2xl:text-lg"
        >
          {activity.viewAllLabel}
          <ArrowRightIcon size={20} />
        </Link>
      }
      className={className}
    >
      <ul>
        {activity.rows.map(({ id, title, points, time }) => (
          <li key={id} className="flex h-16 items-center gap-4 md:gap-3 lg:gap-4">
            <StatusDot points={points} className="size-9 2xl:size-11" />
            <div className="flex min-w-0 flex-1 items-center justify-between gap-3 self-stretch border-t border-divider/50">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-primary lg:text-base 2xl:text-lg" title={title}>
                  {title}
                </p>
                <p className={`text-sm 2xl:text-base ${points < 0 ? "text-danger" : "text-body"}`}>
                  {signedPoints(points)} {activity.pointsLabel}
                </p>
              </div>
              <span className="shrink-0 text-xs text-body lg:text-sm 2xl:text-base">{time}</span>
            </div>
          </li>
        ))}
      </ul>
    </ProfilePanel>
  );
}

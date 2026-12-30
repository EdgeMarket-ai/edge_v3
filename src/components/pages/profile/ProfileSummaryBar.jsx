import { PROFILE_COPY, PROFILE_SUMMARY } from "@/constants/profile";
import { PROFILE_ICONS } from "./profileUi";

/** Headline numbers at the bottom of the page, in one strip (a grid below xl). */
export default function ProfileSummaryBar({ items = PROFILE_SUMMARY }) {
  return (
    <section
      aria-label={PROFILE_COPY.summaryLabel}
      className="card-electric grid grid-cols-2 gap-x-3 gap-y-4 rounded-[20px] px-3 py-4 sm:px-5 md:grid-cols-3 xl:flex xl:items-center xl:gap-0 xl:divide-x xl:divide-divider/60 xl:px-2 xl:py-3 2xl:h-23"
    >
      {items.map(({ id, icon, title, value, highlight }) => {
        const ItemIcon = PROFILE_ICONS[icon];
        return (
          <div key={id} className="flex min-w-0 items-center gap-2.5 xl:grow xl:justify-center xl:px-3 2xl:gap-6">
            <ItemIcon className={`size-9 shrink-0 2xl:size-14 ${highlight ? "text-yellow" : "text-primary"}`} />
            <div className="min-w-0 xl:text-center">
              <h2 className="text-xs font-medium text-primary sm:text-sm 2xl:text-lg">{title}</h2>
              <p className={`text-base font-bold sm:text-lg 2xl:text-2xl ${highlight ? "text-yellow" : "text-primary"}`}>
                {value}
              </p>
            </div>
          </div>
        );
      })}
    </section>
  );
}

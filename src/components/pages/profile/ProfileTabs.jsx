import { PROFILE_COPY, PROFILE_TABS } from "@/constants/profile";
import { PROFILE_ICONS } from "./profileUi";

/** Reputation / Predictions / Social Votes / Truth Validity; two by two on phones. */
export default function ProfileTabs({ activeTab, onTabChange }) {
  return (
    <div role="group" aria-label={PROFILE_COPY.tabsLabel} className="grid grid-cols-2 gap-3 md:grid-cols-4 2xl:gap-5">
      {PROFILE_TABS.map(({ id, label, icon }) => {
        const TabIcon = PROFILE_ICONS[icon];
        const active = id === activeTab;
        return (
          <button
            key={id}
            type="button"
            aria-pressed={active}
            onClick={() => onTabChange(id)}
            className={`flex h-12 cursor-pointer items-center justify-center gap-2 rounded-2xl text-sm font-semibold whitespace-nowrap text-primary transition sm:text-base xl:gap-6 xl:text-lg 2xl:h-14 2xl:gap-10 2xl:rounded-[20px] 2xl:text-xl ${
              active ? "pill-orange-neon" : "border-2 border-electric/80 bg-electric-card hover:border-electric hover:text-yellow"
            }`}
          >
            <TabIcon
              fill={active && icon === "star" ? "currentColor" : "none"}
              className={`size-6 shrink-0 2xl:size-9 ${active ? "text-yellow" : ""}`}
            />
            {label}
          </button>
        );
      })}
    </div>
  );
}

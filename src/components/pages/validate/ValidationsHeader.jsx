import { ClockIcon, ProfileIcon, RhombusIcon, ShieldIcon } from "@/components/icons";
import { VALIDATION_TAB_HEADINGS, VALIDATION_TABS } from "@/constants/validations";

// Each tab's title icon (changes with the open tab)
const TITLE_ICONS = {
  truth: <ShieldIcon size={36} className="shrink-0 text-gold lg:size-11" />,
  history: <ClockIcon glow size={44} className="shrink-0 text-gold lg:size-14" />,
};

// Each tab button's icon: the same whichever tab is open
const TAB_ICONS = { truth: RhombusIcon, history: ProfileIcon };

const INACTIVE_TAB_CLASS = "pill-blue border-2 border-blue/80 hover:border-blue";

/**
 * Page title with the gold shield, and the Validate Truth / Validation History tabs
 * (on the subtitle's row at the right from lg up, a two-column row below on phones).
 */
export default function ValidationsHeader({ activeTab, onTabChange }) {
  const heading = VALIDATION_TAB_HEADINGS[activeTab];

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <h1 className="flex items-center gap-2.5 text-3xl font-extrabold italic leading-tight text-primary sm:text-4xl lg:text-5xl">
          {TITLE_ICONS[activeTab]}
          {heading.title}
        </h1>
        <p className="mt-1 text-sm text-body/85 md:text-base lg:text-lg">{heading.subtitle}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:flex sm:justify-end">
        {VALIDATION_TABS.map(({ id, label }) => {
          const Icon = TAB_ICONS[id];
          const active = id === activeTab;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => onTabChange(id)}
              className={`flex h-11 cursor-pointer items-center justify-center gap-2.5 rounded-full px-4 text-sm font-medium whitespace-nowrap text-primary transition sm:px-8 sm:text-base lg:h-12 lg:text-lg ${
                active ? "pill-orange-neon" : INACTIVE_TAB_CLASS
              }`}
            >
              <Icon size={20} className="shrink-0 lg:size-6" />
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

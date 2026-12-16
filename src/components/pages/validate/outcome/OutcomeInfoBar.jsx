import {
  BarChartIcon,
  CalendarIcon,
  CoinsIcon,
  InfoIcon,
  MenuIcon,
  PeopleIcon,
  ShieldCheckIcon,
  TrophyIcon,
} from "@/components/icons";
import { OUTCOME_COPY, VALIDATION_LIMIT, VALIDATION_REWARD } from "@/constants/validations";
import { formatMarketLongDate } from "@/utils/date";

const INACTIVE_TAB_CLASS = "pill-blue border-2 border-blue/80 hover:border-blue";

/**
 * Validations / Chart tabs and, under Validations, the Market Info box (event date,
 * category, total validations and the reward). Chart also swaps
 * the vote panel above for the stats panel.
 * The tabs sit in a row: beside the box from xl up, above it below xl.
 */
export default function OutcomeInfoBar({ item, total, tab, onTabChange }) {
  const tabs = [
    {
      id: "validations",
      label: (
        <>
          <MenuIcon glow={false} size={22} className="hidden shrink-0 lg:block" />
          <ShieldCheckIcon size={18} className="shrink-0 lg:hidden" />
          <span className="lg:hidden">{OUTCOME_COPY.mobileValidationsTab}</span>
          <span className="hidden lg:inline">{OUTCOME_COPY.validationsTab}</span>
        </>
      ),
    },
    {
      id: "chart",
      label: (
        <>
          <BarChartIcon size={18} className="shrink-0" />
          {OUTCOME_COPY.chartTab}
        </>
      ),
    },
  ];

  const info = [
    { id: "date", Icon: CalendarIcon, label: OUTCOME_COPY.infoEventDate, value: formatMarketLongDate(item.eventDate) },
    {
      id: "category",
      Icon: TrophyIcon,
      label: OUTCOME_COPY.infoCategory,
      value: `${OUTCOME_COPY.categoryName} ${OUTCOME_COPY.categorySeparator} ${item.league}`,
    },
    { id: "total", Icon: PeopleIcon, label: OUTCOME_COPY.infoTotal, value: `${total} / ${VALIDATION_LIMIT}` },
    {
      id: "reward",
      Icon: CoinsIcon,
      label: OUTCOME_COPY.infoReward,
      value: `+${VALIDATION_REWARD} ${OUTCOME_COPY.rewardSuffix}`,
      highlight: true,
    },
  ];

  return (
    <section className="card-neon-blue flex flex-col gap-3 rounded-[22px] border-2 border-menu-line p-3 sm:p-4 lg:p-5 xl:flex-row xl:items-stretch xl:gap-5">
      <div className="grid grid-cols-2 gap-3 sm:flex sm:shrink-0 sm:items-center">
        {tabs.map(({ id, label }) => {
          const active = id === tab;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => onTabChange(id)}
              className={`flex h-11 cursor-pointer items-center justify-center gap-2.5 rounded-full px-4 text-base font-semibold text-primary transition lg:h-12 lg:px-6 lg:text-lg ${
                active ? "pill-orange-neon" : INACTIVE_TAB_CLASS
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Market Info shows under both tabs so the bar keeps its layout. A table look:
          a line under the title and lines between the cells */}
      <div className="min-w-0 flex-1 overflow-hidden rounded-2xl border border-blue/40 bg-page/50">
        <h2 className="flex items-center gap-2 border-b border-blue/30 px-3 py-2 text-base font-semibold text-primary md:px-4 md:text-lg">
          <InfoIcon size={18} className="shrink-0" />
          {OUTCOME_COPY.marketInfoTitle}
        </h2>
        <dl className="grid grid-cols-2 md:grid-cols-4">
          {info.map(({ id, Icon, label, value, highlight }, index) => (
            <div
              key={id}
              // Two columns on phones (lines right of the left column and under the
              // top row), one row of four from md up
              className={`flex min-w-0 items-center gap-2.5 border-blue/30 px-3 py-2.5 md:px-4 md:py-3 ${
                index % 2 === 0 ? "border-r" : ""
              } ${index < 2 ? "border-b md:border-b-0" : ""} ${index < info.length - 1 ? "md:border-r" : "md:border-r-0"}`}
            >
              <Icon size={22} className={`shrink-0 ${id === "reward" ? "text-gold" : "text-body"}`} />
              <div className="min-w-0 leading-tight">
                <dt className="text-xs text-body/75 md:text-sm">{label}</dt>
                <dd className={`text-sm font-semibold md:text-base ${highlight ? "text-yellow" : "text-primary"}`}>
                  {value}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

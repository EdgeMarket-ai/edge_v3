import Link from "next/link";
import { ArrowRightIcon, BarChartIcon, HistoryIcon } from "@/components/icons";
import { MARKET_DETAIL_COPY } from "@/constants/marketDetail";
import { ROUTES } from "@/constants/routes";

const TABS = [
  { id: "history", label: MARKET_DETAIL_COPY.historyTab, Icon: HistoryIcon },
  { id: "analytics", label: MARKET_DETAIL_COPY.analyticsTab, Icon: BarChartIcon },
];

/**
 * Back link, page title and the History / Analytics tabs. From xl up the tabs sit
 * beside the title, over the right-hand column; below xl they fill a row under it.
 */
export default function PredictionHeader({ activeTab, onTabChange }) {
  return (
    <div className="flex flex-col gap-3 xl:grid xl:grid-cols-11 xl:items-end xl:gap-6">
      <div className="xl:col-span-5">
        <Link
          href={ROUTES.home}
          className="inline-flex items-center gap-1.5 text-sm text-body/80 transition hover:text-primary"
        >
          <ArrowRightIcon size={14} className="rotate-180" />
          {MARKET_DETAIL_COPY.backLabel}
        </Link>
        <h1 className="mt-1 text-2xl font-extrabold italic leading-tight text-primary sm:text-3xl lg:text-4xl">
          {MARKET_DETAIL_COPY.title}
        </h1>
        <p className="text-sm italic text-body/80 md:not-italic">{MARKET_DETAIL_COPY.subtitle}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:flex xl:col-span-6 xl:pb-1">
        {TABS.map(({ id, label, Icon }) => {
          const active = id === activeTab;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => onTabChange(id)}
              className={`flex h-11 cursor-pointer items-center justify-center gap-2.5 rounded-full px-8 text-base font-semibold text-primary transition ${
                active ? "pill-orange-neon" : "pill-blue border-2 border-blue"
              }`}
            >
              <Icon size={18} className="shrink-0" />
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

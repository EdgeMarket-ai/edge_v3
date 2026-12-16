"use client";

import Dropdown from "@/components/common/Dropdown";
import { CheckIcon, CloseIcon, SearchIcon, SlidersIcon } from "@/components/icons";
import {
  VALIDATION_HISTORY_COPY,
  VALIDATION_HISTORY_FILTERS,
  VALIDATION_HISTORY_SORT_OPTIONS,
} from "@/constants/validations";

// Shared pill shape; each pill sets its own text size and padding
const PILL_BASE =
  "flex h-9 items-center justify-center rounded-full border-2 font-medium whitespace-nowrap text-primary transition md:h-10";
const PILL = `${PILL_BASE} gap-1.5 px-2 text-xs md:px-5 md:text-base`;

// Small ringed icon on the Correct / Incorrect pills
const FILTER_ICONS = {
  correct: { Icon: CheckIcon, tone: "border-success text-success" },
  incorrect: { Icon: CloseIcon, tone: "border-danger text-danger" },
};

/**
 * Status pills (All / Pending / Correct / Incorrect with their counts) and sort.
 * From md up: pills on the left, "Sort by" and the sort menu on the right. On
 * phones: the pills in one row, then search and Sort by.
 */
export default function HistoryFilters({ counts, filter, onFilterChange, sort, onSortChange, query, onQueryChange }) {
  const sortLabel = VALIDATION_HISTORY_SORT_OPTIONS.find((option) => option.id === sort)?.label;

  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div className="flex gap-1 md:gap-3">
        {VALIDATION_HISTORY_FILTERS.map(({ id, label }) => {
          const active = id === filter;
          const icon = FILTER_ICONS[id];
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => onFilterChange(id)}
              className={`${PILL_BASE} flex-auto cursor-pointer gap-1 px-1.5 text-10 xs:text-xs md:flex-none md:gap-1.5 md:px-5 md:text-base ${
                active ? "pill-orange-neon" : "border-blue/50 bg-page/60 hover:border-blue"
              }`}
            >
              {icon ? (
                <span className={`grid size-3.5 shrink-0 place-items-center rounded-full border-[1.5px] md:size-4 ${icon.tone}`}>
                  <icon.Icon className="size-2 md:size-2.5" strokeWidth={3.5} />
                </span>
              ) : null}
              {label} ({counts[id]})
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        <label className={`${PILL} pill-blue min-w-0 flex-1 cursor-text justify-start border-blue/80 px-4 md:hidden`}>
          <SearchIcon size={16} className="shrink-0" />
          <span className="sr-only">{VALIDATION_HISTORY_COPY.searchLabel}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder={VALIDATION_HISTORY_COPY.searchPlaceholder}
            className="min-w-0 flex-1 bg-transparent text-primary outline-none placeholder:text-body/60"
          />
        </label>

        <span className={`${PILL} hidden border-neutral-outline/60 bg-page/60 md:flex`}>
          {VALIDATION_HISTORY_COPY.sortLabel}
        </span>

        <Dropdown
          label={
            <>
              <span className="flex items-center gap-2 md:hidden">
                <SlidersIcon size={16} className="shrink-0 text-primary" />
                {VALIDATION_HISTORY_COPY.sortLabel}
              </span>
              <span className="hidden md:inline">{sortLabel}</span>
            </>
          }
          value={sort}
          options={VALIDATION_HISTORY_SORT_OPTIONS}
          onChange={onSortChange}
          menuLabel={VALIDATION_HISTORY_COPY.sortLabel}
          menuAlign="right"
          buttonClassName={`${PILL} pill-blue border-blue/80 px-4 hover:border-blue`}
        />
      </div>
    </div>
  );
}

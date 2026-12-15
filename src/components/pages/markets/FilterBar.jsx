"use client";

import Dropdown from "@/components/common/Dropdown";
import { PlusIcon, SearchIcon, ShuffleIcon } from "@/components/icons";
import { ALL_CATEGORIES, CATEGORIES, CATEGORY_FILTER_OPTIONS } from "@/constants/categories";
import { ACTIVE_MARKETS_COUNT, FILTER_BAR_COPY, SORT_OPTIONS } from "@/constants/markets";

const PILL_CLASS =
  "flex h-10 shrink-0 items-center gap-2 rounded-full border-2 px-4 text-sm text-primary transition sm:text-base 2xl:h-[46px] 2xl:gap-2.5 2xl:px-5 2xl:text-xl";
const BLUE_PILL_CLASS = `${PILL_CLASS} border-blue/80 pill-blue hover:border-blue`;

export default function FilterBar({
  category,
  onCategoryChange,
  sort,
  onSortChange,
  searchQuery,
  onSearchChange,
  shuffled,
  onShuffle,
  onCreateMarket,
}) {
  const categoryLabel =
    category === ALL_CATEGORIES
      ? FILTER_BAR_COPY.categoriesLabel
      : CATEGORIES.find((c) => c.id === category)?.label ?? FILTER_BAR_COPY.categoriesLabel;
  const sortLabel = SORT_OPTIONS.find((o) => o.id === sort)?.label ?? SORT_OPTIONS[0].label;

  return (
    <section
      aria-label="Market filters"
      className="surface-neon-blue relative z-20 flex flex-wrap items-center gap-2.5 rounded-[28px] border border-blue/25 p-3 backdrop-blur-sm sm:gap-3 xl:flex-nowrap xl:rounded-full xl:px-4 2xl:gap-[22px] 2xl:px-7 2xl:py-3.5"
    >
      <Dropdown
        label={categoryLabel}
        value={category}
        options={CATEGORY_FILTER_OPTIONS}
        onChange={onCategoryChange}
        menuLabel={FILTER_BAR_COPY.categoriesMenuLabel}
        buttonClassName={`${BLUE_PILL_CLASS} font-medium`}
      />

      <button
        type="button"
        onClick={onCreateMarket}
        className={`${PILL_CLASS} pill-orange cursor-pointer border-orange font-bold`}
      >
        <PlusIcon size={16} className="text-yellow 2xl:size-[22px]" />
        {FILTER_BAR_COPY.createMarketLabel}
      </button>

      <button
        type="button"
        onClick={onShuffle}
        aria-pressed={shuffled}
        aria-label={FILTER_BAR_COPY.shuffleLabel}
        title={FILTER_BAR_COPY.shuffleLabel}
        className={`${BLUE_PILL_CLASS} cursor-pointer justify-center px-4 2xl:w-[70px] ${
          shuffled ? "border-yellow/80 bg-blue-fill" : ""
        }`}
      >
        <ShuffleIcon size={18} className="text-primary 2xl:size-[22px]" />
      </button>

      <label className="pill-blue order-first flex h-10 w-full min-w-0 items-center gap-2 rounded-full border-2 border-blue/80 px-4 text-sm focus-within:border-blue sm:text-base xl:order-none xl:w-auto xl:flex-1 2xl:h-[46px] 2xl:gap-3 2xl:px-5 2xl:text-xl">
        <SearchIcon size={18} className="shrink-0 text-primary 2xl:size-[22px]" />
        <span className="sr-only">{FILTER_BAR_COPY.searchSrLabel}</span>
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={FILTER_BAR_COPY.searchPlaceholder}
          className="h-full min-w-0 flex-1 bg-transparent text-primary placeholder:text-muted/70 focus:outline-none"
        />
      </label>

      <div className={`${BLUE_PILL_CLASS} font-normal`}>
        {FILTER_BAR_COPY.activeMarketsLabel}
        <span className="font-bold">{ACTIVE_MARKETS_COUNT.toLocaleString("en-US")}</span>
      </div>

      <Dropdown
        label={sortLabel}
        value={sort}
        options={SORT_OPTIONS}
        onChange={onSortChange}
        menuLabel={FILTER_BAR_COPY.sortMenuLabel}
        buttonClassName={`${BLUE_PILL_CLASS} font-medium`}
      />
    </section>
  );
}

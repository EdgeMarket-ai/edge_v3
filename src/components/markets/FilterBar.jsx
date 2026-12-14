"use client";

import Dropdown from "@/components/common/Dropdown";
import { PlusIcon, SearchIcon, ShuffleIcon } from "@/components/svg";
import { ALL_CATEGORIES, CATEGORIES } from "@/constants/categories";
import { ACTIVE_MARKETS_COUNT, SORT_OPTIONS } from "@/constants/markets";

const CATEGORY_OPTIONS = [{ id: ALL_CATEGORIES, label: "All categories" }, ...CATEGORIES];

const pill =
  "flex h-10 shrink-0 items-center gap-2 rounded-full border-2 px-4 text-sm text-primary transition sm:text-base 2xl:h-[46px] 2xl:gap-2.5 2xl:px-5 2xl:text-xl";
const bluePill = `${pill} border-blue/80 pill-blue hover:border-blue`;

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
      ? "Categories"
      : CATEGORIES.find((c) => c.id === category)?.label ?? "Categories";
  const sortLabel = SORT_OPTIONS.find((o) => o.id === sort)?.label ?? SORT_OPTIONS[0].label;

  return (
    <section
      aria-label="Market filters"
      className="surface-neon-blue relative z-20 flex flex-wrap items-center gap-2.5 rounded-[28px] border border-blue/25 p-3 backdrop-blur-sm sm:gap-3 xl:flex-nowrap xl:rounded-full xl:px-4 2xl:gap-[22px] 2xl:px-7 2xl:py-3.5"
    >
      <Dropdown
        label={categoryLabel}
        value={category}
        options={CATEGORY_OPTIONS}
        onChange={onCategoryChange}
        menuLabel="Filter by category"
        buttonClassName={`${bluePill} font-medium`}
      />

      <button
        type="button"
        onClick={onCreateMarket}
        className={`${pill} pill-orange cursor-pointer border-orange font-bold`}
      >
        <PlusIcon size={16} className="text-yellow 2xl:size-[22px]" />
        Create Market
      </button>

      <button
        type="button"
        onClick={onShuffle}
        aria-pressed={shuffled}
        aria-label="Shuffle markets"
        title="Shuffle markets"
        className={`${bluePill} cursor-pointer justify-center px-4 2xl:w-[70px] ${
          shuffled ? "border-yellow/80 bg-blue-fill" : ""
        }`}
      >
        <ShuffleIcon size={18} className="text-primary 2xl:size-[22px]" />
      </button>

      <label className="pill-blue order-first flex h-10 w-full min-w-0 items-center gap-2 rounded-full border-2 border-blue/80 px-4 text-sm focus-within:border-blue sm:text-base xl:order-none xl:w-auto xl:flex-1 2xl:h-[46px] 2xl:gap-3 2xl:px-5 2xl:text-xl">
        <SearchIcon size={18} className="shrink-0 text-primary 2xl:size-[22px]" />
        <span className="sr-only">Search markets</span>
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search markets, categories, teams..."
          className="h-full min-w-0 flex-1 bg-transparent text-primary placeholder:text-muted/70 focus:outline-none"
        />
      </label>

      <div className={`${bluePill} font-normal`}>
        Active Markets
        <span className="font-bold">{ACTIVE_MARKETS_COUNT.toLocaleString("en-US")}</span>
      </div>

      <Dropdown
        label={sortLabel}
        value={sort}
        options={SORT_OPTIONS}
        onChange={onSortChange}
        menuLabel="Sort markets"
        buttonClassName={`${bluePill} font-medium`}
      />
    </section>
  );
}

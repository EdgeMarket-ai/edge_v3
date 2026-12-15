"use client";

import { useId, useState } from "react";
import Dropdown from "@/components/common/Dropdown";
import { CloseIcon, PlusIcon, SearchIcon, ShuffleIcon } from "@/components/icons";
import { ALL_CATEGORIES, CATEGORIES, CATEGORY_FILTER_OPTIONS } from "@/constants/categories";
import { MEDIA_QUERIES } from "@/constants/config";
import { ACTIVE_MARKETS_COUNT, FILTER_BAR_COPY, SORT_OPTIONS } from "@/constants/markets";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const PILL_CLASS =
  "flex h-10 shrink-0 items-center gap-2 rounded-full border-2 px-4 text-sm text-primary transition sm:text-base 2xl:h-[46px] 2xl:gap-2.5 2xl:px-5 2xl:text-xl";
const BLUE_PILL_CLASS = `${PILL_CLASS} border-blue/80 pill-blue hover:border-blue`;

// Below md (mobile design): smaller pills. Heights, padding and border colours
// are added per pill so no two classes set the same property. The text pills
// grow to fill the row, so px-2 is only their minimum padding (on 360px phones).
const MOBILE_PILL_BASE =
  "flex items-center justify-center gap-1.5 rounded-full border-2 text-filter-pill text-primary transition";
const MOBILE_TEXT_PILL = `${MOBILE_PILL_BASE} h-9 min-w-0 px-2`;
const MOBILE_ICON_PILL = `${MOBILE_PILL_BASE} pill-blue size-9 shrink-0 cursor-pointer hover:border-blue`;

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
  const isMdUp = useMediaQuery(MEDIA_QUERIES.mdUp);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchFieldId = useId();

  const categoryLabel =
    category === ALL_CATEGORIES
      ? FILTER_BAR_COPY.categoriesLabel
      : CATEGORIES.find((c) => c.id === category)?.label ?? FILTER_BAR_COPY.categoriesLabel;
  const sortLabel = SORT_OPTIONS.find((o) => o.id === sort)?.label ?? SORT_OPTIONS[0].label;
  const activeMarketsCount = ACTIVE_MARKETS_COUNT.toLocaleString("en-US");

  const categoryDropdownProps = {
    label: categoryLabel,
    value: category,
    options: CATEGORY_FILTER_OPTIONS,
    onChange: onCategoryChange,
    menuLabel: FILTER_BAR_COPY.categoriesMenuLabel,
  };
  const sortDropdownProps = {
    label: sortLabel,
    value: sort,
    options: SORT_OPTIONS,
    onChange: onSortChange,
    menuLabel: FILTER_BAR_COPY.sortMenuLabel,
  };
  const shuffleButtonProps = {
    type: "button",
    onClick: onShuffle,
    "aria-pressed": shuffled,
    "aria-label": FILTER_BAR_COPY.shuffleLabel,
    title: FILTER_BAR_COPY.shuffleLabel,
  };

  const renderSearchInput = (autoFocus = false) => (
    <input
      type="search"
      value={searchQuery}
      onChange={(e) => onSearchChange(e.target.value)}
      placeholder={FILTER_BAR_COPY.searchPlaceholder}
      autoFocus={autoFocus}
      className="h-full min-w-0 flex-1 bg-transparent text-primary placeholder:text-muted/70 focus:outline-none"
    />
  );

  if (!isMdUp) {
    // The search field stays open while it holds text, so a query never filters
    // the list out of sight. Closing it clears the query.
    const showSearch = searchOpen || searchQuery !== "";
    const toggleSearch = () => {
      if (showSearch) {
        setSearchOpen(false);
        onSearchChange("");
      } else {
        setSearchOpen(true);
      }
    };

    return (
      // Mobile design: no panel; a row of actions, the search field when it's
      // open, then the market count and sort.
      <section aria-label="Market filters" className="relative z-20 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <Dropdown
            {...categoryDropdownProps}
            className="flex min-w-0 grow"
            buttonClassName={`${MOBILE_TEXT_PILL} pill-blue w-full border-blue/80 font-medium hover:border-blue`}
          />

          <button
            type="button"
            onClick={onCreateMarket}
            className={`${MOBILE_TEXT_PILL} pill-orange grow cursor-pointer border-orange font-semibold`}
          >
            <PlusIcon size={14} className="shrink-0 text-yellow" />
            <span className="truncate">{FILTER_BAR_COPY.createMarketLabel}</span>
          </button>

          <button
            {...shuffleButtonProps}
            className={`${MOBILE_ICON_PILL} ${shuffled ? "border-yellow/80" : "border-blue/80"}`}
          >
            <ShuffleIcon size={16} />
          </button>

          <button
            type="button"
            onClick={toggleSearch}
            aria-expanded={showSearch}
            aria-controls={searchFieldId}
            aria-label={showSearch ? FILTER_BAR_COPY.closeSearchLabel : FILTER_BAR_COPY.searchSrLabel}
            className={`${MOBILE_ICON_PILL} ${showSearch ? "border-yellow/80" : "border-blue/80"}`}
          >
            {showSearch ? <CloseIcon size={16} /> : <SearchIcon size={16} />}
          </button>
        </div>

        {showSearch ? (
          <label
            id={searchFieldId}
            className="pill-blue flex h-10 items-center gap-2 rounded-full border-2 border-blue/80 px-4 text-sm focus-within:border-blue"
          >
            <SearchIcon size={16} className="shrink-0 text-primary" />
            <span className="sr-only">{FILTER_BAR_COPY.searchSrLabel}</span>
            {renderSearchInput(true)}
          </label>
        ) : null}

        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium whitespace-nowrap text-primary">
            {FILTER_BAR_COPY.activeMarketsMobileLabel}{" "}
            <span className="font-bold text-yellow">{activeMarketsCount}</span>
          </p>
          <span aria-hidden="true" className="h-5 w-px shrink-0 bg-divider/50" />
          <Dropdown
            {...sortDropdownProps}
            menuAlign="right"
            buttonClassName={`${MOBILE_PILL_BASE} pill-blue h-8 border-blue/60 px-3 font-medium hover:border-blue`}
          />
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Market filters"
      className="surface-neon-blue relative z-20 flex flex-wrap items-center gap-2.5 rounded-[28px] border border-blue/25 p-3 backdrop-blur-sm sm:gap-3 xl:flex-nowrap xl:rounded-full xl:px-4 2xl:gap-[22px] 2xl:px-7 2xl:py-3.5"
    >
      <Dropdown {...categoryDropdownProps} buttonClassName={`${BLUE_PILL_CLASS} font-medium`} />

      <button
        type="button"
        onClick={onCreateMarket}
        className={`${PILL_CLASS} pill-orange cursor-pointer border-orange font-bold`}
      >
        <PlusIcon size={16} className="text-yellow 2xl:size-[22px]" />
        {FILTER_BAR_COPY.createMarketLabel}
      </button>

      <button
        {...shuffleButtonProps}
        className={`${BLUE_PILL_CLASS} cursor-pointer justify-center px-4 2xl:w-[70px] ${
          shuffled ? "border-yellow/80 bg-blue-fill" : ""
        }`}
      >
        <ShuffleIcon size={18} className="text-primary 2xl:size-[22px]" />
      </button>

      <label className="pill-blue order-first flex h-10 w-full min-w-0 items-center gap-2 rounded-full border-2 border-blue/80 px-4 text-sm focus-within:border-blue sm:text-base xl:order-none xl:w-auto xl:flex-1 2xl:h-[46px] 2xl:gap-3 2xl:px-5 2xl:text-xl">
        <SearchIcon size={18} className="shrink-0 text-primary 2xl:size-[22px]" />
        <span className="sr-only">{FILTER_BAR_COPY.searchSrLabel}</span>
        {renderSearchInput()}
      </label>

      <div className={`${BLUE_PILL_CLASS} font-normal`}>
        {FILTER_BAR_COPY.activeMarketsLabel}
        <span className="font-bold">{activeMarketsCount}</span>
      </div>

      <Dropdown {...sortDropdownProps} buttonClassName={`${BLUE_PILL_CLASS} font-medium`} />
    </section>
  );
}

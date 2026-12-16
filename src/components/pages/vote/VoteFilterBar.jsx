"use client";

import Dropdown from "@/components/common/Dropdown";
import { BarChartIcon, SearchIcon } from "@/components/icons";
import {
  ALL_COUNTRIES,
  ALL_VOTE_CATEGORIES,
  VOTE_CATEGORY_OPTIONS,
  VOTE_COPY,
  VOTE_COUNTRY_OPTIONS,
  VOTE_SORT_OPTIONS,
} from "@/constants/votes";

const PILL =
  "pill-blue flex h-9 items-center gap-0.5 rounded-full border-2 border-blue/80 px-2 text-xs xs:gap-1 xs:px-2.5 font-medium text-primary transition hover:border-blue sm:gap-2 sm:px-3 sm:text-sm md:h-11 md:px-5 md:text-base";

const labelFor = (options, id) => options.find((option) => option.id === id)?.label;

/**
 * Categories, countries, search and sort. From md up they share one row with
 * search filling the middle; on phones the three menus fill the first row and
 * search takes the second.
 */
export default function VoteFilterBar({
  category,
  onCategoryChange,
  country,
  onCountryChange,
  sort,
  onSortChange,
  query,
  onQueryChange,
}) {
  return (
    <div className="grid grid-cols-3 gap-1.5 sm:gap-2 md:flex md:items-center md:gap-4 lg:gap-6">
      <Dropdown
        label={category === ALL_VOTE_CATEGORIES ? VOTE_COPY.categoriesLabel : labelFor(VOTE_CATEGORY_OPTIONS, category)}
        value={category}
        options={VOTE_CATEGORY_OPTIONS}
        onChange={onCategoryChange}
        menuLabel={VOTE_COPY.categoriesLabel}
        className="min-w-0"
        buttonClassName={`${PILL} w-full justify-between md:w-auto`}
      />

      <Dropdown
        label={country === ALL_COUNTRIES ? VOTE_COPY.countriesLabel : labelFor(VOTE_COUNTRY_OPTIONS, country)}
        value={country}
        options={VOTE_COUNTRY_OPTIONS}
        onChange={onCountryChange}
        menuLabel={VOTE_COPY.countriesLabel}
        className="min-w-0"
        buttonClassName={`${PILL} w-full justify-between md:w-auto md:min-w-44`}
      />

      <label className={`${PILL} col-span-3 row-start-2 cursor-text md:row-auto md:flex-1`}>
        <SearchIcon size={18} className="shrink-0" />
        <span className="sr-only">{VOTE_COPY.searchLabel}</span>
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={VOTE_COPY.searchPlaceholder}
          className="min-w-0 flex-1 bg-transparent text-primary outline-none placeholder:text-body/60"
        />
      </label>

      <Dropdown
        label={
          <span className="flex items-center gap-1 md:gap-2">
            <BarChartIcon size={16} className="shrink-0 text-gold md:size-5" />
            {labelFor(VOTE_SORT_OPTIONS, sort)}
          </span>
        }
        value={sort}
        options={VOTE_SORT_OPTIONS}
        onChange={onSortChange}
        menuLabel={VOTE_COPY.sortLabel}
        menuAlign="right"
        className="min-w-0"
        buttonClassName={`${PILL} w-full justify-between md:w-auto md:min-w-40`}
      />
    </div>
  );
}

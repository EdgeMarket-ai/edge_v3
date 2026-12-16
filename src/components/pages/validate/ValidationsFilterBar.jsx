"use client";

import Dropdown from "@/components/common/Dropdown";
import { SearchIcon, SlidersIcon } from "@/components/icons";
import { ALL_CATEGORIES, CATEGORY_FILTER_OPTIONS } from "@/constants/categories";
import { VALIDATION_SORT_OPTIONS, VALIDATIONS_COPY } from "@/constants/validations";

const PILL =
  "pill-blue flex h-11 items-center gap-2 rounded-full border-2 border-blue/80 px-5 text-base font-medium text-primary transition hover:border-blue lg:h-12";

/**
 * Categories, search and Sort by. From md up: Categories on the left, Sort by on
 * the right and search filling the middle with a clear gap each side; on phones
 * Categories and Sort by share the first row and search takes the second.
 */
export default function ValidationsFilterBar({
  category,
  onCategoryChange,
  sort,
  onSortChange,
  query,
  onQueryChange,
}) {
  const categoryLabel =
    category === ALL_CATEGORIES
      ? VALIDATIONS_COPY.categoriesLabel
      : CATEGORY_FILTER_OPTIONS.find((option) => option.id === category)?.label;

  return (
    <div className="grid grid-cols-2 gap-3 md:flex md:items-center md:justify-between md:gap-8 lg:gap-12">
      <Dropdown
        label={categoryLabel}
        value={category}
        options={CATEGORY_FILTER_OPTIONS}
        onChange={onCategoryChange}
        menuLabel={VALIDATIONS_COPY.categoriesLabel}
        buttonClassName={`${PILL} w-full justify-between md:w-auto`}
      />

      <label className={`${PILL} col-span-2 row-start-2 cursor-text md:row-auto md:flex-1`}>
        <SearchIcon size={18} className="shrink-0" />
        <span className="sr-only">{VALIDATIONS_COPY.searchLabel}</span>
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={VALIDATIONS_COPY.searchPlaceholder}
          className="min-w-0 flex-1 bg-transparent text-primary outline-none placeholder:text-body/60"
        />
      </label>

      <Dropdown
        label={
          <span className="flex items-center gap-2">
            <SlidersIcon size={18} className="shrink-0 text-gold" />
            {VALIDATIONS_COPY.sortLabel}
          </span>
        }
        value={sort}
        options={VALIDATION_SORT_OPTIONS}
        onChange={onSortChange}
        menuLabel={VALIDATIONS_COPY.sortLabel}
        menuAlign="right"
        buttonClassName={`${PILL} w-full justify-between md:w-auto`}
      />
    </div>
  );
}

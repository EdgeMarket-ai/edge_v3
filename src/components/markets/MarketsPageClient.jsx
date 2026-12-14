"use client";

import { useMemo, useState } from "react";
import MarketsHero from "./MarketsHero";
import FilterBar from "./FilterBar";
import MarketCarousel from "./MarketCarousel";
import { ALL_CATEGORIES, CATEGORIES } from "@/constants/categories";
import { DEFAULT_SORT, MARKETS } from "@/constants/markets";

const SORTERS = {
  "ending-soon": (a, b) => a.endsAt.localeCompare(b.endsAt),
  "most-participants": (a, b) => b.participants - a.participants,
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
};

function matchesQuery(market, query) {
  if (!query) return true;
  const categoryLabel = CATEGORIES.find((c) => c.id === market.category)?.label ?? "";
  return [market.title, market.question, categoryLabel, ...market.options.map((o) => o.label)].some(
    (text) => text.toLowerCase().includes(query),
  );
}

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export default function MarketsPageClient() {
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [sort, setSort] = useState(DEFAULT_SORT);
  const [searchQuery, setSearchQuery] = useState("");
  const [shuffledIds, setShuffledIds] = useState(null);

  const markets = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = MARKETS.filter(
      (market) =>
        (category === ALL_CATEGORIES || market.category === category) && matchesQuery(market, query),
    );
    if (shuffledIds) {
      return list.sort((a, b) => shuffledIds.indexOf(a.id) - shuffledIds.indexOf(b.id));
    }
    return list.sort(SORTERS[sort]);
  }, [category, searchQuery, sort, shuffledIds]);

  function resetFilters() {
    setCategory(ALL_CATEGORIES);
    setSearchQuery("");
    setSort(DEFAULT_SORT);
    setShuffledIds(null);
  }

  return (
    <div className="flex w-full flex-col gap-4 px-4 pb-16 pt-4 sm:gap-5 sm:px-8 lg:px-16">
      <MarketsHero selectedCategory={category} onSelectCategory={setCategory} />

      <FilterBar
        category={category}
        onCategoryChange={setCategory}
        sort={sort}
        onSortChange={(id) => {
          setSort(id);
          setShuffledIds(null);
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        shuffled={shuffledIds !== null}
        onShuffle={() => setShuffledIds(shuffle(MARKETS.map((m) => m.id)))}
      />

      {markets.length > 0 ? (
        // Remount when the list changes so the carousel starts from the first page.
        <MarketCarousel key={markets.map((m) => m.id).join()} markets={markets} />
      ) : (
        <div className="rounded-[22px] border border-blue/40 bg-card p-8 text-center text-base text-body sm:p-10 sm:text-xl">
          No markets match the selected filter.{" "}
          <button
            type="button"
            onClick={resetFilters}
            className="cursor-pointer font-bold text-yellow underline underline-offset-4"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}

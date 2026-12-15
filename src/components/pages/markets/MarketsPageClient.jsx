"use client";

import { useMemo, useState } from "react";
import Loader from "@/components/common/Loader";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { ALL_CATEGORIES } from "@/constants/categories";
import { DEFAULT_SORT, MARKETS, MARKETS_EMPTY_COPY } from "@/constants/markets";
import { useIsHydrated } from "@/hooks/useIsHydrated";
import { MARKET_SORTERS, matchesMarketQuery, shuffleIds } from "@/utils/markets";
import FilterBar from "./FilterBar";
import MarketCarousel from "./MarketCarousel";
import MarketsHero from "./MarketsHero";

export default function MarketsPageClient() {
  const isHydrated = useIsHydrated();
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [sort, setSort] = useState(DEFAULT_SORT);
  const [searchQuery, setSearchQuery] = useState("");
  const [shuffledIds, setShuffledIds] = useState(null);

  const markets = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = MARKETS.filter(
      (market) =>
        (category === ALL_CATEGORIES || market.category === category) &&
        matchesMarketQuery(market, query),
    );
    if (shuffledIds) {
      return list.sort((a, b) => shuffledIds.indexOf(a.id) - shuffledIds.indexOf(b.id));
    }
    return list.sort(MARKET_SORTERS[sort]);
  }, [category, searchQuery, sort, shuffledIds]);

  function resetFilters() {
    setCategory(ALL_CATEGORIES);
    setSearchQuery("");
    setSort(DEFAULT_SORT);
    setShuffledIds(null);
  }

  if (!isHydrated) {
    return <Loader />;
  }

  return (
    <SectionWrapper as="div">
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
        onShuffle={() => setShuffledIds(shuffleIds(MARKETS.map((m) => m.id)))}
      />

      {markets.length > 0 ? (
        // Remount when the list changes so the carousel starts from the first page.
        <MarketCarousel key={markets.map((m) => m.id).join()} markets={markets} />
      ) : (
        <div className="rounded-[22px] border border-blue/40 bg-card p-8 text-center text-base text-body sm:p-10 sm:text-xl">
          {MARKETS_EMPTY_COPY.message}{" "}
          <button
            type="button"
            onClick={resetFilters}
            className="cursor-pointer font-bold text-yellow underline underline-offset-4"
          >
            {MARKETS_EMPTY_COPY.resetLabel}
          </button>
        </div>
      )}
    </SectionWrapper>
  );
}

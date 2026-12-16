"use client";

import { useMemo, useState } from "react";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { ALL_CATEGORIES } from "@/constants/categories";
import {
  DEFAULT_VALIDATION_SORT,
  FEATURED_VALIDATION,
  VALIDATIONS,
  VALIDATIONS_COPY,
} from "@/constants/validations";
import FeaturedValidation from "./FeaturedValidation";
import ValidationHistory from "./ValidationHistory";
import ValidationCard from "./ValidationCard";
import ValidationsFilterBar from "./ValidationsFilterBar";
import ValidationsHeader from "./ValidationsHeader";

const SORTERS = {
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  validators: (a, b) => b.validators - a.validators,
  rewards: (a, b) => b.rewards - a.rewards,
};

function matches(item, category, query) {
  if (category !== ALL_CATEGORIES && item.category !== category) return false;
  if (!query) return true;
  const text = [item.titleLead, item.titleHighlight, item.question, item.homeTeam, item.awayTeam, item.league, item.category]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return text.includes(query);
}

/**
 * Validations page: header and tabs, filters, then the featured validation and the
 * cards below it (Validate Truth), or the visitor's Validation History.
 */
export default function ValidationsClient() {
  const [tab, setTab] = useState("truth");
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [sort, setSort] = useState(DEFAULT_VALIDATION_SORT);
  const [query, setQuery] = useState("");

  const search = query.trim().toLowerCase();
  const showFeatured = matches(FEATURED_VALIDATION, category, search);
  const cards = useMemo(
    () => VALIDATIONS.filter((item) => matches(item, category, search)).sort(SORTERS[sort]),
    [category, search, sort],
  );

  return (
    <SectionWrapper as="div" className="gap-4 sm:gap-5">
      <ValidationsHeader activeTab={tab} onTabChange={setTab} />

      {tab === "truth" ? (
        <>
          <ValidationsFilterBar
            category={category}
            onCategoryChange={setCategory}
            sort={sort}
            onSortChange={setSort}
            query={query}
            onQueryChange={setQuery}
          />

          {showFeatured ? <FeaturedValidation item={FEATURED_VALIDATION} /> : null}

          {cards.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {cards.map((item) => (
                <ValidationCard key={item.id} item={item} />
              ))}
            </div>
          ) : null}

          {!showFeatured && cards.length === 0 ? (
            <p className="py-10 text-center text-body/80">{VALIDATIONS_COPY.emptyMessage}</p>
          ) : null}
        </>
      ) : (
        <ValidationHistory />
      )}
    </SectionWrapper>
  );
}

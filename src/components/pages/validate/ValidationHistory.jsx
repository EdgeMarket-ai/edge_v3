"use client";

import { useMemo, useState } from "react";
import {
  VALIDATION_HISTORY,
  VALIDATION_HISTORY_SORT_OPTIONS,
  VALIDATION_HISTORY_STATS,
} from "@/constants/validations";
import HistoryFilters from "./HistoryFilters";
import HistoryStats from "./HistoryStats";
import HistoryTable from "./HistoryTable";

const SORTERS = {
  recent: (a, b) => b.validatedAt.localeCompare(a.validatedAt),
  oldest: (a, b) => a.validatedAt.localeCompare(b.validatedAt),
  reward: (a, b) => (b.reward ?? -1) - (a.reward ?? -1),
};

// Pill counts from the totals (they cover every page, not just these rows)
const COUNTS = {
  all: VALIDATION_HISTORY_STATS.total,
  pending: VALIDATION_HISTORY_STATS.pending,
  correct: VALIDATION_HISTORY_STATS.correct,
  incorrect: VALIDATION_HISTORY_STATS.incorrect,
};

/**
 * Validation History tab: totals, status filters and sort, then the table. Stand-in
 * rows are filtered and sorted in the browser until the history API takes over.
 */
export default function ValidationHistory() {
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState(VALIDATION_HISTORY_SORT_OPTIONS[0].id);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const rows = useMemo(() => {
    const search = query.trim().toLowerCase();
    return VALIDATION_HISTORY.filter(
      (row) =>
        (filter === "all" || row.result === filter) &&
        (!search || `${row.title} ${row.league}`.toLowerCase().includes(search)),
    ).sort(SORTERS[sort]);
  }, [filter, query, sort]);

  return (
    <div className="flex flex-col gap-4">
      <HistoryStats stats={VALIDATION_HISTORY_STATS} />
      <HistoryFilters
        counts={COUNTS}
        filter={filter}
        onFilterChange={setFilter}
        sort={sort}
        onSortChange={setSort}
        query={query}
        onQueryChange={setQuery}
      />
      <HistoryTable rows={rows} page={page} onPageChange={setPage} />
    </div>
  );
}

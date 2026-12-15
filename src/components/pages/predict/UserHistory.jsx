"use client";

import { useState } from "react";
import { createColumnHelper } from "@tanstack/react-table";
import Table from "@/components/common/Table";
import { BarChartIcon, CheckIcon, ChevronIcon, CloseIcon, ProfileIcon } from "@/components/icons";
import {
  MARKET_DETAIL_COPY,
  USER_HISTORY,
  USER_HISTORY_COLUMNS,
  USER_HISTORY_PAGES,
  USER_HISTORY_PICK_STYLES,
  USER_HISTORY_RESULTS,
} from "@/constants/marketDetail";

const column = createColumnHelper();

const COLUMNS = [
  column.accessor("date", { header: USER_HISTORY_COLUMNS.date, meta: { wrap: true } }),
  column.accessor("market", { header: USER_HISTORY_COLUMNS.market, meta: { wrap: true } }),
  column.accessor("prediction", {
    header: USER_HISTORY_COLUMNS.prediction,
    meta: { className: "text-center" },
    cell: ({ getValue, row }) => (
      <span
        className={`inline-flex min-w-14 items-center justify-center gap-1 rounded-full border-2 px-2 py-0.5 font-semibold text-primary sm:min-w-20 sm:gap-1.5 sm:px-3 ${USER_HISTORY_PICK_STYLES[row.original.tone]}`}
      >
        <ProfileIcon size={11} className="shrink-0 sm:size-3.5" />
        {getValue()}
      </span>
    ),
  }),
  column.accessor("result", {
    header: USER_HISTORY_COLUMNS.result,
    cell: ({ getValue }) => {
      const correct = getValue() === "correct";
      return (
        <span className={`inline-flex items-center gap-1 font-medium sm:gap-1.5 ${correct ? "text-success" : "text-danger"}`}>
          {correct ? <CheckIcon size={13} className="sm:size-4" /> : <CloseIcon size={13} strokeWidth={2.6} className="sm:size-4" />}
          {USER_HISTORY_RESULTS[getValue()]}
        </span>
      );
    },
  }),
  column.accessor("signal", {
    header: USER_HISTORY_COLUMNS.signal,
    meta: { className: "text-center" },
    cell: ({ getValue }) => (
      <span className={`font-bold ${getValue() > 0 ? "text-success" : "text-primary"}`}>+{getValue()}</span>
    ),
  }),
];

// Page buttons: first three, a gap, then the last page
const PAGE_ITEMS = [1, 2, 3, "gap", USER_HISTORY_PAGES];

/**
 * The visitor's past predictions (TanStack table) with a pager. Stand-in rows until
 * the history API exists; paging will then fetch each page from the API.
 */
export default function UserHistory() {
  const [page, setPage] = useState(1);

  return (
    <section className="card-neon-blue flex flex-col rounded-[22px] border-2 border-menu-line p-3 md:p-5">
      <h2 className="flex items-center gap-2.5 border-b border-divider/45 px-1 pb-3 text-xl font-semibold text-primary md:text-2xl">
        <BarChartIcon size={24} className="shrink-0" />
        {MARKET_DETAIL_COPY.historyTitle}
      </h2>

      <Table
        columns={COLUMNS}
        data={USER_HISTORY}
        getRowId={(row) => row.id}
        className="text-10 text-primary sm:text-sm 2xl:text-base"
      />

      <nav aria-label={MARKET_DETAIL_COPY.pagesLabel} className="mt-3 flex items-center justify-center gap-1 text-sm text-primary md:text-base">
        <button
          type="button"
          aria-label={MARKET_DETAIL_COPY.previousPageLabel}
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          className="grid size-8 cursor-pointer place-items-center rounded-full transition hover:bg-control/60 disabled:cursor-default disabled:opacity-40"
        >
          <ChevronIcon direction="left" size={12} />
        </button>
        {PAGE_ITEMS.map((item) =>
          item === "gap" ? (
            <span key={item} aria-hidden="true" className="px-1">
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              aria-current={item === page ? "page" : undefined}
              onClick={() => setPage(item)}
              className={`grid size-8 cursor-pointer place-items-center rounded-full font-semibold transition ${
                item === page ? "border-2 border-yellow" : "hover:bg-control/60"
              }`}
            >
              {item}
            </button>
          ),
        )}
        <button
          type="button"
          aria-label={MARKET_DETAIL_COPY.nextPageLabel}
          disabled={page === USER_HISTORY_PAGES}
          onClick={() => setPage((p) => p + 1)}
          className="grid size-8 cursor-pointer place-items-center rounded-full transition hover:bg-control/60 disabled:cursor-default disabled:opacity-40"
        >
          <ChevronIcon direction="right" size={12} />
        </button>
      </nav>
    </section>
  );
}

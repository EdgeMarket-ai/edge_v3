"use client";

import { useState } from "react";
import { createColumnHelper } from "@tanstack/react-table";
import Pagination from "@/components/common/Pagination";
import Table from "@/components/common/Table";
import {
  BarChartIcon,
  CheckIcon,
  CloseIcon,
  ProfileIcon,
} from "@/components/icons";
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
  column.accessor("userId", {
    header: USER_HISTORY_COLUMNS.userId,
    meta: { wrap: true },
  }),
  column.accessor("date", {
    header: USER_HISTORY_COLUMNS.date,
    meta: { wrap: true },
  }),
  column.accessor("market", {
    header: USER_HISTORY_COLUMNS.market,
    meta: { wrap: true },
  }),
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
        <span
          className={`inline-flex items-center gap-1 font-medium sm:gap-1.5 ${correct ? "text-success" : "text-danger"}`}
        >
          {correct ? (
            <CheckIcon size={13} className="sm:size-4" />
          ) : (
            <CloseIcon size={13} strokeWidth={2.6} className="sm:size-4" />
          )}
          {USER_HISTORY_RESULTS[getValue()]}
        </span>
      );
    },
  }),
  column.accessor("signal", {
    header: USER_HISTORY_COLUMNS.signal,
    meta: { className: "text-center" },
    cell: ({ getValue }) => (
      <span
        className={`font-bold ${getValue() > 0 ? "text-success" : "text-primary"}`}
      >
        +{getValue()}
      </span>
    ),
  }),
];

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

      <Pagination
        page={page}
        totalPages={USER_HISTORY_PAGES}
        onPageChange={setPage}
        labels={{
          nav: MARKET_DETAIL_COPY.pagesLabel,
          previous: MARKET_DETAIL_COPY.previousPageLabel,
          next: MARKET_DETAIL_COPY.nextPageLabel,
        }}
        className="mt-3 text-sm md:text-base"
      />
    </section>
  );
}

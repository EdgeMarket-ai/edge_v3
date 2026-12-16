"use client";

import Image from "next/image";
import { createColumnHelper } from "@tanstack/react-table";
import Pagination from "@/components/common/Pagination";
import Table from "@/components/common/Table";
import { CheckIcon, ClockIcon, CloseIcon } from "@/components/icons";
import {
  VALIDATION_HISTORY_COLUMNS,
  VALIDATION_HISTORY_COPY,
  VALIDATION_HISTORY_PAGES,
  VALIDATION_RESULT_LABELS,
} from "@/constants/validations";

const column = createColumnHelper();

const RESULT_STYLES = {
  pending: { className: "text-gold", icon: <ClockIcon glow className="size-5 md:size-7" /> },
  correct: { className: "text-success", icon: <CheckIcon className="size-3.5 md:size-5" strokeWidth={3} /> },
  incorrect: { className: "text-danger", icon: <CloseIcon className="size-3.5 md:size-5" strokeWidth={3} /> },
};

function rewardCell(reward) {
  if (reward === null) return <span className="text-body/80">{VALIDATION_HISTORY_COPY.noReward}</span>;
  return <span className={reward > 0 ? "text-success" : "text-primary"}>+{reward}</span>;
}

const COLUMNS = [
  column.accessor("title", {
    header: VALIDATION_HISTORY_COLUMNS.event,
    meta: { wrap: true },
    cell: ({ row }) => (
      <span className="flex items-center gap-1 sm:gap-1.5 md:gap-3">
        <span className="relative h-6 w-9 shrink-0 overflow-hidden rounded-md sm:h-7 sm:w-12 md:h-10 md:w-24">
          <Image src={row.original.image} alt="" fill sizes="96px" className="object-cover" />
        </span>
        <span className="flex min-w-0 flex-col items-start gap-0.5">
          <span className="rounded bg-banner-yellow px-1.5 text-10 font-extrabold leading-tight text-on-accent md:text-xs">
            {row.original.league}
          </span>
          <span className="leading-tight">{row.original.title}</span>
        </span>
      </span>
    ),
  }),
  column.accessor("validation", {
    header: VALIDATION_HISTORY_COLUMNS.validation,
    meta: { className: "text-center", wrap: true },
    cell: ({ getValue }) => (
      <span className="inline-flex min-w-9 justify-center rounded-full border-2 border-blue/80 px-1.5 py-0.5 font-semibold sm:min-w-10 sm:px-2 md:min-w-20 md:px-4">
        {getValue()}
      </span>
    ),
  }),
  column.accessor("result", {
    header: VALIDATION_HISTORY_COLUMNS.result,
    meta: { className: "text-center", wrap: true },
    cell: ({ getValue }) => {
      const style = RESULT_STYLES[getValue()];
      return (
        <span className={`inline-flex items-center gap-1 font-medium md:gap-2 md:text-lg ${style.className}`}>
          {style.icon}
          {VALIDATION_RESULT_LABELS[getValue()]}
        </span>
      );
    },
  }),
  column.accessor("reward", {
    header: VALIDATION_HISTORY_COLUMNS.reward,
    meta: { className: "text-center", wrap: true },
    cell: ({ getValue }) => <span className="text-sm font-bold md:text-2xl">{rewardCell(getValue())}</span>,
  }),
  column.accessor("validatedLabel", {
    header: VALIDATION_HISTORY_COLUMNS.date,
    meta: { className: "text-center", wrap: true },
    cell: ({ getValue }) => {
      const [date, time] = getValue().split(" – ");
      return (
        <span>
          <span className="block md:inline">{date}</span>
          <span className="hidden md:inline"> – </span>
          <span className="block md:inline">{time}</span>
        </span>
      );
    },
  }),
];

/**
 * The visitor's past validations (TanStack table) with the pager. On phones the
 * text gets smaller and long names and dates wrap so all five columns fit.
 */
export default function HistoryTable({ rows, page, onPageChange }) {
  return (
    <section className="card-neon-blue flex flex-col rounded-[22px] border-2 border-menu-line p-2 md:p-4">
      {rows.length > 0 ? (
        <Table
          columns={COLUMNS}
          data={rows}
          getRowId={(row) => row.id}
          className="text-10 text-primary sm:text-sm lg:text-base"
        />
      ) : (
        <p className="py-10 text-center text-body/80">{VALIDATION_HISTORY_COPY.emptyMessage}</p>
      )}

      <Pagination
        page={page}
        totalPages={VALIDATION_HISTORY_PAGES}
        onPageChange={onPageChange}
        labels={{
          nav: VALIDATION_HISTORY_COPY.pagesLabel,
          previous: VALIDATION_HISTORY_COPY.previousPageLabel,
          next: VALIDATION_HISTORY_COPY.nextPageLabel,
        }}
        activeClassName="pill-orange-neon"
        className="mt-3 text-sm md:text-lg"
      />
    </section>
  );
}

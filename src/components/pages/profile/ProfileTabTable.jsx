"use client";

import { createColumnHelper } from "@tanstack/react-table";
import Table from "@/components/common/Table";
import { CheckIcon, ClockIcon, CloseIcon } from "@/components/icons";
import { PROFILE_RESULT_LABELS, PROFILE_TAB_TABLES, REPUTATION_BREAKDOWN } from "@/constants/profile";
import ProfilePanel from "./ProfilePanel";
import { PROFILE_ICONS, pointsTone, signedPoints } from "./profileUi";

const column = createColumnHelper();

const RESULT_STYLES = {
  correct: { className: "text-success", icon: <CheckIcon className="size-4 shrink-0" strokeWidth={3} /> },
  incorrect: { className: "text-danger", icon: <CloseIcon className="size-4 shrink-0" strokeWidth={3} /> },
  pending: { className: "text-gold", icon: <ClockIcon className="-m-1 size-6 shrink-0" /> },
};

// Phones have no room for the category and the date
const WIDE_ONLY = "hidden text-center md:table-cell";

function buildColumns(headers) {
  return [
    column.accessor("title", {
      header: headers.title,
      meta: { wrap: true },
      cell: ({ getValue }) => <span className="font-medium">{getValue()}</span>,
    }),
    column.accessor("category", { header: headers.category, meta: { className: WIDE_ONLY } }),
    column.accessor("choice", {
      header: headers.choice,
      meta: { className: "text-center" },
      cell: ({ getValue }) => (
        <span className="inline-flex min-w-14 justify-center rounded-full border border-electric px-2 py-0.5 sm:min-w-20 sm:px-3">
          {getValue()}
        </span>
      ),
    }),
    column.accessor("result", {
      header: headers.result,
      meta: { className: "text-center" },
      cell: ({ getValue }) => {
        const { className, icon } = RESULT_STYLES[getValue()];
        return (
          <span className={`inline-flex items-center gap-1.5 align-middle font-medium ${className}`}>
            {icon}
            <span className="sr-only sm:not-sr-only">{PROFILE_RESULT_LABELS[getValue()]}</span>
          </span>
        );
      },
    }),
    column.accessor("points", {
      header: headers.points,
      meta: { className: "text-center" },
      cell: ({ getValue }) => (
        <span className={`font-semibold ${pointsTone(getValue())}`}>
          {getValue() === null ? REPUTATION_BREAKDOWN.noPoints : signedPoints(getValue())}
        </span>
      ),
    }),
    column.accessor("date", { header: headers.date, meta: { className: WIDE_ONLY } }),
  ];
}

// Built once: TanStack Table needs columns that stay the same between renders
const COLUMNS = Object.fromEntries(
  Object.entries(PROFILE_TAB_TABLES).map(([id, { columns }]) => [id, buildColumns(columns)]),
);

/** The list of the Predictions, Social Votes or Truth Validity tab. Scrolls inside its card. */
export default function ProfileTabTable({ tab, className = "" }) {
  const { title, icon, rows } = PROFILE_TAB_TABLES[tab];
  const TitleIcon = PROFILE_ICONS[icon];

  return (
    <ProfilePanel icon={<TitleIcon className="size-8" />} title={title} className={className}>
      <Table
        columns={COLUMNS[tab]}
        data={rows}
        getRowId={(row) => row.id}
        className="text-xs text-primary sm:text-sm 2xl:text-base"
      />
    </ProfilePanel>
  );
}

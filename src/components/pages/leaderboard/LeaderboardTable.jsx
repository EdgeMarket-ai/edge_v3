"use client";

import { useMemo, useState } from "react";
import {
  CoinsIcon,
  CopyIcon,
  CheckIcon,
  ChevronIcon,
} from "@/components/icons";

export function LeaderboardTable({
  records = [],
  pageSize = 5,
  currentPage,
  totalPages,
  onPageChange,
}) {
  const [localPage, setLocalPage] = useState(1);
  const [sortDescending, setSortDescending] = useState(true);
  const [copiedWallet, setCopiedWallet] = useState(null);

  const page = currentPage ?? localPage;

  const sortedRecords = useMemo(() => {
    return [...records].sort((a, b) =>
      sortDescending
        ? b.signalBalance - a.signalBalance
        : a.signalBalance - b.signalBalance,
    );
  }, [records, sortDescending]);

  const calculatedPages = Math.max(
    1,
    Math.ceil(sortedRecords.length / pageSize),
  );

  const pages = totalPages ?? calculatedPages;

  const visibleRecords =
    currentPage !== undefined
      ? sortedRecords
      : sortedRecords.slice((page - 1) * pageSize, page * pageSize);

  const changePage = (nextPage) => {
    if (nextPage < 1 || nextPage > pages) return;

    setLocalPage(nextPage);
    onPageChange?.(nextPage);
  };

  const copyWallet = async (wallet) => {
    try {
      await navigator.clipboard.writeText(wallet);
      setCopiedWallet(wallet);

      window.setTimeout(() => setCopiedWallet(null), 1500);
    } catch {
      console.error("Unable to copy wallet address.");
    }
  };

  const getInitials = (username) => username.slice(0, 2).toUpperCase();

  const getRankStyle = (rank) => {
    if (rank === 1)
      return "border-[#ffc928] text-[#ffcf32] shadow-[0_0_9px_rgba(255,201,40,0.65)]";

    if (rank === 2)
      return "border-[#d7e4f2] text-[#e5edf7] shadow-[0_0_8px_rgba(220,235,255,0.5)]";

    if (rank === 3)
      return "border-[#ff9635] text-[#ff9635] shadow-[0_0_9px_rgba(255,150,53,0.6)]";

    return "border-[#4daeff] text-white";
  };

  const getPageNumbers = () => {
    if (pages <= 6) {
      return Array.from({ length: pages }, (_, i) => i + 1);
    }

    if (page <= 3) return [1, 2, 3, 4, 5, "...", pages];

    if (page >= pages - 2) {
      return [1, "...", pages - 4, pages - 3, pages - 2, pages - 1, pages];
    }

    return [1, "...", page - 1, page, page + 1, "...", pages];
  };

  return (
    <section
      className="overflow-hidden rounded-3xl border
      border-[#369cff] bg-[#061322]/95 p-3
      shadow-[0_0_12px_rgba(54,156,255,0.45)]
      sm:p-4 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col"
    >
      <div className="overflow-auto lg:min-h-0 lg:flex-1">
        <table className="w-full min-w-182.5 border-collapse text-left">
          <thead>
            <tr className="border-b border-[#53677a] text-sm text-[#e0eaf4]">
              <th className="px-3 py-1 font-semibold">Rank</th>

              <th className="px-3 py-1 font-semibold">User</th>

              <th className="px-3 py-1 font-semibold">
                <span className="flex items-center gap-2">
                  <span className="text-lg text-[#ffce35]">✥</span>
                  BNB Wallet Address
                </span>
              </th>

              <th className="px-3 py-1 text-right">
                <button
                  onClick={() => setSortDescending((prev) => !prev)}
                  className="ml-auto flex items-center gap-2 font-semibold
                    transition hover:text-[#ffcf35]"
                >
                  <CoinsIcon className="h-5 w-5 text-[#ffcf35]" />
                  SIGNAL Balance
                  <ChevronIcon
                    className={`h-4 w-4 transition-transform ${
                      sortDescending ? "rotate-90" : "rotate-270"
                    }`}
                  />
                </button>
              </th>
            </tr>
          </thead>

          <tbody>
            {visibleRecords.length > 0 ? (
              visibleRecords.map((record) => (
                <tr
                  key={record.rank}
                  className="border-b border-[#263b50]
                    transition hover:bg-[#102337]/70"
                >
                  {/* Rank */}
                  <td className="px-3 py-1.5">
                    <div
                      className={`flex h-9 w-11 items-center
                      justify-center rounded-xl border-2 font-bold
                      text-xl ${getRankStyle(record.rank)}`}
                    >
                      {record.rank <= 3 ? (
                        <span className="text-2xl">♕</span>
                      ) : (
                        record.rank
                      )}
                    </div>
                  </td>

                  {/* User */}
                  <td className="px-3 py-1.5">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-10 w-10 shrink-0
                        items-center justify-center rounded-full
                        border-2 border-[#47b5ff] bg-linear-to-br
                        from-[#182b70] to-[#851c9b] text-sm
                        font-bold text-white shadow-[0_0_8px_rgba(52,163,255,0.5)]"
                      >
                        {getInitials(record.username)}
                      </div>

                      <span className="font-semibold text-[#f0f5fb]">
                        @{record.username}
                      </span>
                    </div>
                  </td>

                  {/* Wallet */}
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-[#d4e0ed]">
                        {record.wallet}
                      </span>

                      <button
                        onClick={() => copyWallet(record.wallet)}
                        aria-label="Copy wallet address"
                        className="text-[#40baff] transition
                          hover:text-white"
                      >
                        {copiedWallet === record.wallet ? (
                          <CheckIcon className="h-5 w-5 text-[#35e98b]" />
                        ) : (
                          <CopyIcon className="h-5 w-5" />
                        )}
                      </button>
                    </div>
                  </td>

                  {/* Balance */}
                  <td className="px-3 py-2.5 text-right">
                    <span
                      className="text-2xl font-extrabold
                      tracking-wide text-[#ffdf48]"
                    >
                      {record.signalBalance.toLocaleString("en-US")}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="py-12 text-center text-[#a6b8ca]">
                  No leaderboard records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div
        className="mt-3 flex items-center justify-center gap-2
        rounded-full border border-[#b6c7d8] px-2 py-1.5 sm:gap-4"
      >
        {/* Previous */}
        <button
          onClick={() => changePage(page - 1)}
          disabled={page <= 1}
          aria-label="Previous page"
          className="flex h-9 w-9 shrink-0 items-center justify-center
            rounded-full border border-[#dce7f2] text-white
            transition hover:bg-white/10 disabled:opacity-30"
        >
          <ChevronIcon className="h-5 w-5 rotate-180" />
        </button>

        {/* Page Numbers */}
        <div className="flex min-w-0 items-center justify-center gap-1 sm:gap-3">
          {getPageNumbers().map((number, index) => (
            <button
              key={`${number}-${index}`}
              disabled={number === "..."}
              onClick={() => typeof number === "number" && changePage(number)}
              className={`flex h-9 min-w-9 items-center justify-center
                rounded-full px-2 text-sm font-bold transition ${
                  number === page
                    ? "bg-linear-to-b from-[#ffca37] to-[#ff8d18] text-[#111827] shadow-[0_0_12px_rgba(255,165,30,0.75)]"
                    : "text-[#e6eef7] hover:bg-white/10"
                }`}
            >
              {number}
            </button>
          ))}
        </div>

        {/* Next */}
        <button
          onClick={() => changePage(page + 1)}
          disabled={page >= pages}
          aria-label="Next page"
          className="flex h-9 w-9 shrink-0 items-center justify-center
            rounded-full border border-[#dce7f2] text-white
            transition hover:bg-white/10 disabled:opacity-30"
        >
          <ChevronIcon className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}

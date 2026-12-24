"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  CopyIcon,
  CheckIcon,
  ChevronIcon,
  InfoIcon,
  RankIcon,
} from "@/components/icons";
import {
  SIGNAL_CLAIMED_COLUMNS,
  TIMEFRAME_OPTIONS,
} from "@/constants/leaderboard";

const WALLET_SWATCH_STYLES = {
  purple:
    "border-[#b44dff] bg-[#2a1242] shadow-[0_0_8px_rgba(180,77,255,0.45)]",
  green: "border-[#28e070] bg-[#092b1a] shadow-[0_0_8px_rgba(40,224,112,0.45)]",
  pink: "border-[#e040fb] bg-[#36113b] shadow-[0_0_8px_rgba(224,64,251,0.45)]",
  blue: "border-[#369cff] bg-[#0b2340] shadow-[0_0_8px_rgba(54,156,255,0.45)]",
  orange:
    "border-[#ff9635] bg-[#381d0a] shadow-[0_0_8px_rgba(255,150,53,0.45)]",
};

function getInitials(username = "") {
  return username.slice(0, 2).toUpperCase();
}

function getRankStyle(rank) {
  if (rank === 1) {
    return "rounded-full border-[#ffc928] text-[#ffcf32] shadow-[0_0_9px_rgba(255,201,40,0.65)]";
  }

  if (rank === 2) {
    return "rounded-full border-[#d7e4f2] text-[#e5edf7] shadow-[0_0_8px_rgba(220,235,255,0.5)]";
  }

  if (rank === 3) {
    return "rounded-full border-[#ff9635] text-[#ff9635] shadow-[0_0_9px_rgba(255,150,53,0.6)]";
  }

  return "rounded-xl border-[#4daeff] text-white";
}

function getPageNumbers(page, pages) {
  if (pages <= 6) {
    return Array.from({ length: pages }, (_, i) => i + 1);
  }

  if (page <= 3) return [1, 2, 3, 4, 5, "...", pages];

  if (page >= pages - 2) {
    return [1, "...", pages - 4, pages - 3, pages - 2, pages - 1, pages];
  }

  return [1, "...", page - 1, page, page + 1, "...", pages];
}

export function LeaderboardTable({
  records = [],
  columns = SIGNAL_CLAIMED_COLUMNS,
  tableHeader = null,
  sourceTabs = [],
  sourceLabel = "",
  sourceInfoTooltip = "",
  activeSource = "",
  onSourceChange,
  showTimeframes = false,
  timeframe = "7d",
  onTimeframeChange,
  sortOptions = [],
  pageSize = 5,
  currentPage,
  totalPages,
  onPageChange,
  sortKey,
  sortDescending,
  onSortChange,
}) {
  const [localPage, setLocalPage] = useState(1);
  const [localSortKey, setLocalSortKey] = useState(
    columns.find((col) => col.sortable)?.key ?? "signalBalance",
  );
  const [localSortDesc, setLocalSortDesc] = useState(true);
  const [copiedWallet, setCopiedWallet] = useState(null);

  const page = currentPage ?? localPage;
  const activeSortKey = sortKey ?? localSortKey;
  const isDescending = sortDescending ?? localSortDesc;

  const sortedRecords = useMemo(() => {
    return [...records].sort((a, b) => {
      const valA = Number(a[activeSortKey] ?? 0);
      const valB = Number(b[activeSortKey] ?? 0);
      return isDescending ? valB - valA : valA - valB;
    });
  }, [records, activeSortKey, isDescending]);

  const calculatedPages = Math.max(
    1,
    Math.ceil(sortedRecords.length / pageSize),
  );

  const pages = totalPages ?? calculatedPages;
  const safePage = Math.min(page, pages);

  const visibleRecords = sortedRecords.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize,
  );

  const handleSort = (key) => {
    if (onSortChange) {
      onSortChange(key);
      return;
    }

    if (activeSortKey === key) {
      setLocalSortDesc((prev) => !prev);
    } else {
      setLocalSortKey(key);
      setLocalSortDesc(true);
    }
    setLocalPage(1);
  };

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

  const renderCell = (column, record, displayRank) => {
    const value = record[column.key];

    if (column.type === "rank") {
      const rank = Number(displayRank);

      const rankColors = {
        1: "#FFC62E",
        2: "#E6F0FFB2",
        3: "#FF9A2EB2",
      };

      if (rank <= 3) {
        return (
          <div className="flex h-8 w-8 items-center justify-center sm:h-13 sm:w-13">
            <RankIcon
              number={rank}
              color={rankColors[rank]}
              className="h-8 w-8 sm:h-13 sm:w-13"
            />
          </div>
        );
      }

      return (
        <div
          className={`flex h-7 w-7 items-center justify-center
          border-2 text-xs font-bold sm:h-12 sm:w-12 sm:text-lg ${getRankStyle(displayRank)}`}
        >
          {displayRank}
        </div>
      );
    }

    if (column.type === "user") {
      return (
        <div className="flex items-center gap-1.5 sm:gap-3">
          <div
            className="flex h-7 w-7 shrink-0 items-center justify-center
            rounded-full border-2 border-[#47b5ff] bg-linear-to-br
            from-[#182b70] to-[#851c9b] text-10 font-bold text-white
            shadow-[0_0_8px_rgba(52,163,255,0.5)] sm:h-10 sm:w-10 sm:text-sm"
          >
            {getInitials(value)}
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5">
            <span className="whitespace-nowrap text-10 font-semibold text-[#f0f5fb] sm:text-sm">
              @{value}
            </span>
            {column.showVerified && record.verified ? (
              <span
                title="Verified validator"
                className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[#2ea8ff] text-white sm:h-4.5 sm:w-4.5"
              >
                <CheckIcon className="h-2.5 w-2.5 sm:h-3 sm:w-3" strokeWidth={3.2} />
              </span>
            ) : null}
          </div>
        </div>
      );
    }

    if (column.type === "wallet") {
      return (
        <div className="flex items-center gap-1.5 sm:gap-3">
          <span className="whitespace-nowrap font-mono text-10 text-[#d4e0ed] sm:font-sans sm:text-sm">
            {value}
          </span>

          <button
            type="button"
            onClick={() => copyWallet(value)}
            aria-label="Copy wallet address"
            className="shrink-0 cursor-pointer text-[#40baff] transition hover:text-white"
          >
            {copiedWallet === value ? (
              <CheckIcon className="h-3.5 w-3.5 text-[#35e98b] sm:h-5 sm:w-5" />
            ) : (
              <CopyIcon className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
            )}
          </button>
        </div>
      );
    }

    if (column.type === "number") {
      return (
        <span className="whitespace-nowrap text-xs font-bold tracking-wide text-[#f0f5fb] sm:text-lg">
          {Number(value ?? 0).toLocaleString("en-US")}
        </span>
      );
    }

    if (column.type === "accuracy") {
      return (
        <span
          className="inline-flex min-w-13 items-center justify-center rounded-[19px]
          border-2 border-[#29E85A] bg-linear-to-b from-[#0A3A1B] to-[#0D5A28]
          px-2 py-0.5 text-10 font-bold text-white
          shadow-[0_0_6px_rgba(41,232,90,0.6)] sm:min-w-24 sm:px-4 sm:py-1 sm:text-sm"
        >
          {Number(value ?? 0).toFixed(1)}%
        </span>
      );
    }

    if (column.type === "walletAvatar") {
      const swatchClass =
        WALLET_SWATCH_STYLES[record.swatch] ?? WALLET_SWATCH_STYLES.blue;

      return (
        <div className="flex items-center gap-3">
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 ${swatchClass}`}
          >
            <span className="h-4 w-4 rounded-sm border-2 border-white/80" />
          </span>

          <span className="font-mono text-sm font-semibold text-[#f0f5fb]">
            {value}
          </span>

          <button
            type="button"
            onClick={() => copyWallet(value)}
            aria-label="Copy wallet address"
            className="cursor-pointer text-[#a6b8ca] transition hover:text-white"
          >
            {copiedWallet === value ? (
              <CheckIcon className="h-4.5 w-4.5 text-[#35e98b]" />
            ) : (
              <CopyIcon className="h-4.5 w-4.5" />
            )}
          </button>
        </div>
      );
    }

    if (column.type === "currency") {
      return (
        <span className="whitespace-nowrap text-sm font-extrabold tracking-wide text-[#4ce98c] sm:text-xl">
          $
          {Number(value ?? 0).toLocaleString("en-US", {
            minimumFractionDigits: Number.isInteger(Number(value)) ? 0 : 2,
            maximumFractionDigits: 2,
          })}
        </span>
      );
    }

    if (column.type === "numberHighlight") {
      return (
        <span className="whitespace-nowrap text-xs font-extrabold tracking-wide text-[#ffdf48] sm:text-2xl">
          {Number(value ?? 0).toLocaleString("en-US")}
        </span>
      );
    }

    return (
      <span className="text-xs font-semibold text-[#f0f5fb] sm:text-sm">
        {value}
      </span>
    );
  };

  const minWidthClass = "min-w-0 sm:min-w-120 lg:min-w-182.5";
  const HeaderIcon = tableHeader?.icon;

  return (
    <section
      className="overflow-hidden rounded-2xl border
      border-[#369cff] bg-[#061322]/95 p-2
      shadow-[0_0_12px_rgba(54,156,255,0.45)]
      sm:rounded-3xl sm:p-4 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col"
    >
      {/* Optional source switcher bar (e.g. EdgeMarket / GatePredict) */}
      {sourceTabs.length > 0 ? (
        <div className="mb-2.5 flex items-center justify-between gap-1.5 border-b border-[#263b50] pb-2.5 sm:mb-3 sm:flex-wrap sm:gap-3 sm:pb-3">
          <div className="flex min-w-0 flex-1 items-center gap-1.5 sm:flex-none sm:flex-wrap sm:gap-10 sm:px-5">
            {sourceLabel ? (
              <span className="whitespace-nowrap text-10 font-semibold text-[#f0f5fb] sm:text-base">
                {sourceLabel}
              </span>
            ) : null}

            <div className="flex min-w-0 flex-1 items-center gap-1.5 sm:flex-none sm:flex-wrap sm:gap-10">
              {sourceTabs.map((tab) => {
                const active = activeSource === tab.id;
                const activeClass =
                  tab.theme === "purple"
                    ? "border-[#b44dff] bg-[#1a0d2e] text-white shadow-[0_0_12px_rgba(180,77,255,0.75)]"
                    : "border-[#ffb52e] bg-[#211707] text-white shadow-[0_0_12px_rgba(255,174,34,0.75)]";

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onSourceChange?.(tab.id)}
                    className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5
                      whitespace-nowrap rounded-full border px-2.5 py-1.5 text-10 font-semibold
                      transition-all sm:flex-none sm:gap-2 sm:px-15 sm:py-2 sm:text-sm ${
                        active
                          ? activeClass
                          : "border-[#a5b8ca] bg-[#071725] text-[#dce7f2] hover:bg-white/5"
                      }`}
                  >
                    {tab.logoSrc ? (
                      <Image
                        src={tab.logoSrc}
                        alt=""
                        width={20}
                        height={20}
                        className="h-3.5 w-3.5 shrink-0 object-contain sm:h-5 sm:w-5"
                      />
                    ) : tab.monogram ? (
                      <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#4285f4] via-[#34a853] to-[#fbbc05] text-8 font-extrabold text-white sm:h-5 sm:w-5 sm:text-xs">
                        {tab.monogram}
                      </span>
                    ) : null}
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {sourceInfoTooltip ? (
            <span
              title={sourceInfoTooltip}
              aria-label={sourceInfoTooltip}
              className="inline-flex shrink-0 cursor-help items-center text-[#9bbbd5] transition hover:text-white"
            >
              <InfoIcon className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
          ) : null}
        </div>
      ) : null}

      {/* Optional table header bar */}
      {tableHeader ? (
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2.5 border-b border-[#263b50] pb-2.5 sm:mb-3 sm:gap-3 sm:pb-3">
          <div className="flex min-w-0 flex-wrap items-center gap-1.5 sm:gap-2">
            {HeaderIcon ? (
              <HeaderIcon className="h-5 w-5 shrink-0 text-[#ffcf35] sm:h-6 sm:w-6" />
            ) : null}

            <h3 className="text-sm font-bold text-[#f0f5fb] sm:text-lg">
              {tableHeader.title}
            </h3>

            {tableHeader.subtitle ? (
              <span className="text-xs font-normal text-[#a6b8ca] sm:text-sm">
                {tableHeader.subtitle}
              </span>
            ) : null}

            {tableHeader.infoTooltip ? (
              <span
                title={tableHeader.infoTooltip}
                aria-label={tableHeader.infoTooltip}
                className="inline-flex cursor-help items-center text-[#9bbbd5] transition hover:text-white"
              >
                <InfoIcon className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
              </span>
            ) : null}
          </div>

          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            {showTimeframes ? (
              <div className="grid w-full grid-cols-4 items-center rounded-full border border-[#8ba2b8] bg-[#071725] p-0.5 sm:inline-flex sm:w-auto">
                {TIMEFRAME_OPTIONS.map((option) => {
                  const active = timeframe === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => onTimeframeChange?.(option.id)}
                      className={`cursor-pointer whitespace-nowrap rounded-full px-2 py-1 text-xs font-semibold transition sm:px-3.5 sm:text-sm ${
                        active
                          ? "bg-linear-to-b from-[#ffae24] to-[#e06a00] text-white shadow-[0_0_10px_rgba(255,150,30,0.65)]"
                          : "text-[#d4e0ed] hover:text-white"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            ) : null}

            {tableHeader.badgeLabel ? (
              <span
                className="rounded-full border border-[#a5b8ca] bg-[#0a1d30]
                px-3 py-1 text-xs font-medium text-[#e0eaf4] sm:px-4 sm:text-sm"
              >
                {tableHeader.badgeLabel}
              </span>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* Optional Sort By bar (with inline timeframes when source tabs are shown) */}
      {sortOptions.length > 0 || (sourceTabs.length > 0 && showTimeframes) ? (
        <div
          className={`mb-2.5 flex flex-wrap items-center gap-2 border-b border-[#263b50] pb-2.5 sm:mb-3 sm:gap-3 sm:pb-3 ${
            sourceTabs.length > 0 && showTimeframes
              ? "justify-center xl:justify-between"
              : "justify-center"
          }`}
        >
          {sourceTabs.length > 0 && showTimeframes ? (
            <>
              <div className="grid w-full shrink-0 grid-cols-4 items-center rounded-full border border-[#8ba2b8] bg-[#071725] p-0.5 sm:inline-flex sm:w-auto">
                {TIMEFRAME_OPTIONS.map((option) => {
                  const active = timeframe === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => onTimeframeChange?.(option.id)}
                      className={`cursor-pointer whitespace-nowrap rounded-full px-2 py-1 text-xs font-semibold transition sm:px-8 sm:text-sm ${
                        active
                          ? "bg-linear-to-b from-[#ffae24] to-[#e06a00] text-white shadow-[0_0_10px_rgba(255,150,30,0.65)]"
                          : "text-[#d4e0ed] hover:text-white"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
              <span
                aria-hidden="true"
                className="hidden h-6 w-px shrink-0 bg-[#52677b] xl:inline-block"
              />
            </>
          ) : null}

          {sortOptions.length > 0 ? (
            <div
              className={`flex w-full flex-nowrap items-center justify-center gap-1.5 sm:flex-wrap sm:gap-2 ${
                sourceTabs.length > 0 && showTimeframes ? "sm:w-auto" : "sm:w-full"
              }`}
            >
              <span className="shrink-0 whitespace-nowrap text-10 font-medium text-[#e0eaf4] sm:mr-0.5 sm:text-sm">
                Sort By:
              </span>

              {sortOptions.map((option) => {
                const SortIcon = option.icon;
                const active = activeSortKey === option.key;

                return (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => handleSort(option.key)}
                    className={`inline-flex shrink-0 cursor-pointer items-center gap-1
                      whitespace-nowrap rounded-full border px-2.5 py-1 text-10 font-semibold
                      transition-all sm:gap-2 sm:px-4 sm:py-1.5 sm:text-sm ${
                        active
                          ? "border-[#ffb52e] bg-[#211707] text-white shadow-[0_0_12px_rgba(255,174,34,0.7)]"
                          : "border-[#a5b8ca] text-[#dce7f2] hover:bg-white/5"
                      }`}
                  >
                    {SortIcon ? (
                      <SortIcon
                        className={`h-3 w-3 shrink-0 sm:h-4 sm:w-4 ${
                          active ? "text-[#ffca36]" : "text-[#dce7f2]"
                        }`}
                      />
                    ) : null}
                    {option.label}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="overflow-x-auto lg:min-h-0 lg:flex-1 lg:overflow-auto">
        <table className={`w-full border-collapse text-left ${minWidthClass}`}>
          <thead>
            <tr className="border-b border-[#53677a] text-10 text-[#e0eaf4] sm:text-sm">
              {columns.map((column, colIndex) => {
                const ColIcon = column.icon;
                const hideIconOnMobile =
                  columns.length >= 5 && colIndex < columns.length - 1;
                const alignClass =
                  column.align === "right"
                    ? "text-right"
                    : column.align === "center"
                      ? "text-center"
                      : "text-left";
                const flexAlignClass =
                  column.align === "right"
                    ? "ml-auto"
                    : column.align === "center"
                      ? "mx-auto"
                      : "";
                const isActiveSort = activeSortKey === column.key;

                return (
                  <th
                    key={column.key}
                    className={`whitespace-nowrap px-1 py-1.5 font-semibold sm:px-3 ${alignClass}`}
                  >
                    {column.sortable ? (
                      <button
                        type="button"
                        onClick={() => handleSort(column.key)}
                        className={`inline-flex cursor-pointer items-center gap-0.5
                          font-semibold transition hover:text-[#ffcf35] sm:gap-2 ${flexAlignClass} ${
                            isActiveSort ? "text-[#f0f5fb]" : ""
                          }`}
                      >
                        {ColIcon ? (
                          <ColIcon
                            className={`h-3.5 w-3.5 shrink-0 text-[#ffcf35] sm:h-4.5 sm:w-4.5 ${
                              hideIconOnMobile ? "hidden sm:block" : ""
                            }`}
                          />
                        ) : null}
                        {column.label}
                        <ChevronIcon
                          direction={
                            isActiveSort && !isDescending ? "up" : "down"
                          }
                          className={`h-2.5 w-2.5 transition-opacity sm:h-3.5 sm:w-3.5 ${
                            isActiveSort ? "opacity-100" : "opacity-50"
                          }`}
                        />
                      </button>
                    ) : (
                      <span
                        className={`inline-flex items-center gap-1 sm:gap-2 ${flexAlignClass}`}
                      >
                        {ColIcon ? (
                          <ColIcon
                            className={`h-3.5 w-3.5 shrink-0 text-[#ffcf35] sm:h-4.5 sm:w-4.5 ${
                              hideIconOnMobile ? "hidden sm:block" : ""
                            }`}
                          />
                        ) : null}
                        {column.label}
                      </span>
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody>
            {visibleRecords.length > 0 ? (
              visibleRecords.map((record, index) => {
                const displayRank =
                  record.rank ?? (safePage - 1) * pageSize + index + 1;

                return (
                  <tr
                    key={`${record.username ?? record.wallet}-${displayRank}`}
                    className="border-b border-[#263b50]
                      transition hover:bg-[#102337]/70"
                  >
                    {columns.map((column) => (
                      <td
                        key={column.key}
                        className={`px-1 py-2 sm:px-3 ${
                          column.align === "right"
                            ? "text-right"
                            : column.align === "center"
                              ? "text-center"
                              : ""
                        }`}
                      >
                        {renderCell(column, record, displayRank)}
                      </td>
                    ))}
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="py-12 text-center text-[#a6b8ca]"
                >
                  No leaderboard records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div
        className="mt-2.5 flex items-center justify-center gap-1
        rounded-full border border-[#b6c7d8] px-1.5 py-1 sm:mt-3 sm:gap-4 sm:px-2 sm:py-1.5"
      >
        {/* Previous */}
        <button
          type="button"
          onClick={() => changePage(safePage - 1)}
          disabled={safePage <= 1}
          aria-label="Previous page"
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center
            rounded-full border border-[#dce7f2] text-white
            transition hover:bg-white/10 disabled:cursor-default disabled:opacity-30 sm:h-9 sm:w-9"
        >
          <ChevronIcon direction="left" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </button>

        {/* Page Numbers */}
        <div className="flex min-w-0 items-center justify-center gap-1 sm:gap-3">
          {getPageNumbers(safePage, pages).map((number, index) => (
            <button
              key={`${number}-${index}`}
              type="button"
              disabled={number === "..."}
              onClick={() => typeof number === "number" && changePage(number)}
              className={`flex h-7 min-w-7 items-center justify-center
                rounded-full px-1.5 text-xs font-bold transition sm:h-9 sm:min-w-9 sm:px-2 sm:text-sm ${
                  number === safePage
                    ? "bg-linear-to-b from-[#ffca37] to-[#ff8d18] text-[#111827] shadow-[0_0_12px_rgba(255,165,30,0.75)]"
                    : number === "..."
                      ? "cursor-default text-[#a6b8ca]"
                      : "cursor-pointer text-[#e6eef7] hover:bg-white/10"
                }`}
            >
              {number}
            </button>
          ))}
        </div>

        {/* Next */}
        <button
          type="button"
          onClick={() => changePage(safePage + 1)}
          disabled={safePage >= pages}
          aria-label="Next page"
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center
            rounded-full border border-[#dce7f2] text-white
            transition hover:bg-white/10 disabled:cursor-default disabled:opacity-30 sm:h-9 sm:w-9"
        >
          <ChevronIcon direction="right" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </button>
      </div>
    </section>
  );
}

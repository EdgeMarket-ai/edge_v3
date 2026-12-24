"use client";

import { useMemo, useState } from "react";

import { LeaderboardHeader } from "./LeaderboardHeader";
import { LeaderboardSidebar } from "./LeaderboardSidebar";
import { LeaderboardStats } from "./LeaderboardStats";
import { LeaderboardTable } from "./LeaderboardTable";

import { BOARD_CONFIGS, SIGNAL_VIEWS } from "@/constants/leaderboard";
import SectionWrapper from "@/components/layout/SectionWrapper";

function resolveBoardView(boardId, claimFilter, timeframe, activeSource) {
  const board = BOARD_CONFIGS[boardId] ?? BOARD_CONFIGS.signal;

  if (board.views) {
    const view = board.views[claimFilter] ?? board.views.claimed;
    return {
      copy: board.copy,
      searchPlaceholder: board.searchPlaceholder,
      stats: view.stats,
      columns: view.columns,
      records: view.records,
      tableHeader: view.tableHeader,
      sourceTabs: [],
      sourceLabel: "",
      sourceInfoTooltip: "",
      sortOptions: [],
      showTimeframes: false,
      defaultSortKey: view.defaultSortKey,
    };
  }

  if (board.sources) {
    const sourceKey = board.sources[activeSource]
      ? activeSource
      : board.defaultSource;
    const source = board.sources[sourceKey];
    const tfData = source.timeframes?.[timeframe] ?? source.timeframes?.["7d"];
    return {
      copy: source.copy,
      searchPlaceholder: source.searchPlaceholder,
      stats: tfData?.stats ?? [],
      columns: source.columns,
      records: tfData?.records ?? [],
      tableHeader: null,
      sourceTabs: board.sourceTabs ?? [],
      sourceLabel: board.sourceLabel ?? "",
      sourceInfoTooltip: board.sourceInfoTooltip ?? "",
      sortOptions: source.sortOptions ?? [],
      showTimeframes: Boolean(source.showTimeframes),
      defaultSortKey: source.defaultSortKey,
    };
  }

  const tfData = board.timeframes?.[timeframe] ?? board.timeframes?.["7d"];
  return {
    copy: board.copy,
    searchPlaceholder: board.searchPlaceholder,
    stats: tfData?.stats ?? [],
    columns: board.columns,
    records: tfData?.records ?? [],
    tableHeader: board.tableHeader,
    sourceTabs: [],
    sourceLabel: "",
    sourceInfoTooltip: "",
    sortOptions: board.sortOptions ?? [],
    showTimeframes: Boolean(board.showTimeframes),
    defaultSortKey: board.defaultSortKey,
  };
}

export function LeaderboardClient() {
  const [activeBoard, setActiveBoard] = useState("signal");
  const [claimFilter, setClaimFilter] = useState("claimed");
  const [activeSource, setActiveSource] = useState("edgemarket");
  const [timeframe, setTimeframe] = useState("7d");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortState, setSortState] = useState({
    key: SIGNAL_VIEWS.claimed.defaultSortKey,
    descending: true,
  });

  const activeView = resolveBoardView(
    activeBoard,
    claimFilter,
    timeframe,
    activeSource,
  );

  const filteredRecords = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return activeView.records;

    return activeView.records.filter(
      (record) =>
        record.username?.toLowerCase().includes(query) ||
        record.wallet?.toLowerCase().includes(query),
    );
  }, [activeView.records, search]);

  const handleBoardChange = (boardId) => {
    const nextView = resolveBoardView(
      boardId,
      claimFilter,
      timeframe,
      activeSource,
    );
    setActiveBoard(boardId);
    setSearch("");
    setCurrentPage(1);
    setSortState({
      key: nextView.defaultSortKey,
      descending: true,
    });
  };

  const handleSourceChange = (sourceId) => {
    const nextView = resolveBoardView(
      activeBoard,
      claimFilter,
      timeframe,
      sourceId,
    );
    setActiveSource(sourceId);
    setSearch("");
    setCurrentPage(1);
    setSortState({
      key: nextView.defaultSortKey,
      descending: true,
    });
  };

  const handleClaimFilterChange = (nextFilter) => {
    setActiveBoard("signal");
    setClaimFilter(nextFilter);
    setCurrentPage(1);
    setSortState({
      key: SIGNAL_VIEWS[nextFilter].defaultSortKey,
      descending: true,
    });
  };

  const handleTimeframeChange = (nextTimeframe) => {
    setTimeframe(nextTimeframe);
    setCurrentPage(1);
  };

  const handleSearchChange = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleSortChange = (key) => {
    setSortState((prev) =>
      prev.key === key
        ? { key, descending: !prev.descending }
        : { key, descending: true },
    );
    setCurrentPage(1);
  };

  return (
    <SectionWrapper
      as="div"
      className="gap-2.5 px-2.5! pb-24! pt-3! sm:gap-4 sm:px-8! sm:pb-6! sm:pt-4! lg:px-16! lg:pb-3!"
      medium
    >
      <LeaderboardHeader copy={activeView.copy} />

      <div className="flex flex-col gap-3 sm:gap-4 lg:h-[calc(100dvh-225px)] lg:min-h-0 lg:flex-row lg:items-stretch lg:gap-4">
        <LeaderboardSidebar
          activeBoard={activeBoard}
          onBoardChange={handleBoardChange}
          claimFilter={claimFilter}
          showActiveClaimFilter={activeBoard === "signal"}
          onClaimFilterChange={handleClaimFilterChange}
          search={search}
          searchPlaceholder={activeView.searchPlaceholder}
          onSearchChange={handleSearchChange}
        />

        <main className="min-w-0 flex-1 space-y-3 sm:space-y-4 lg:flex lg:min-h-0 lg:flex-col">
          <LeaderboardStats stats={activeView.stats} />

          <LeaderboardTable
            records={filteredRecords}
            columns={activeView.columns}
            tableHeader={activeView.tableHeader}
            sourceTabs={activeView.sourceTabs}
            sourceLabel={activeView.sourceLabel}
            sourceInfoTooltip={activeView.sourceInfoTooltip}
            activeSource={activeSource}
            onSourceChange={handleSourceChange}
            showTimeframes={activeView.showTimeframes}
            timeframe={timeframe}
            onTimeframeChange={handleTimeframeChange}
            sortOptions={activeView.sortOptions}
            pageSize={5}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            sortKey={sortState.key}
            sortDescending={sortState.descending}
            onSortChange={handleSortChange}
          />
        </main>
      </div>
    </SectionWrapper>
  );
}

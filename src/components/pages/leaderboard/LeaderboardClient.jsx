"use client";

import { useMemo, useState } from "react";

import { LeaderboardHeader } from "./LeaderboardHeader";
import { LeaderboardSidebar } from "./LeaderboardSidebar";
import { LeaderboardStats } from "./LeaderboardStats";
import { LeaderboardTable } from "./LeaderboardTable";

import { LEADERBOARD_COPY, SIGNAL_VIEWS } from "@/constants/leaderboard";
import SectionWrapper from "@/components/layout/SectionWrapper";

export function LeaderboardClient() {
  const [activeBoard, setActiveBoard] = useState("signal");
  const [claimFilter, setClaimFilter] = useState("claimed");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortState, setSortState] = useState({
    key: SIGNAL_VIEWS.claimed.defaultSortKey,
    descending: true,
  });

  const activeView = SIGNAL_VIEWS[claimFilter] ?? SIGNAL_VIEWS.claimed;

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
    setActiveBoard(boardId);
    setCurrentPage(1);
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
    <SectionWrapper as="div" className="gap-3 md:gap-4" medium>
      <LeaderboardHeader copy={LEADERBOARD_COPY} />

      <div className="flex flex-col gap-5 lg:h-[calc(100dvh-225px)] lg:min-h-0 lg:flex-row lg:items-stretch lg:gap-4">
        <LeaderboardSidebar
          activeBoard={activeBoard}
          onBoardChange={handleBoardChange}
          claimFilter={claimFilter}
          showActiveClaimFilter={activeBoard === "signal"}
          onClaimFilterChange={handleClaimFilterChange}
          search={search}
          onSearchChange={handleSearchChange}
        />

        <main className="min-w-0 flex-1 space-y-4 lg:flex lg:min-h-0 lg:flex-col">
          <LeaderboardStats stats={activeView.stats} />

          <LeaderboardTable
            records={filteredRecords}
            columns={activeView.columns}
            tableHeader={activeView.tableHeader}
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

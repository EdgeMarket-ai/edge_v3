"use client";

import { useMemo, useState } from "react";

import { LeaderboardHeader } from "./LeaderboardHeader";
import { LeaderboardSidebar } from "./LeaderboardSidebar";
import { LeaderboardStats } from "./LeaderboardStats";
import { LeaderboardTable } from "./LeaderboardTable";

import { LEADERBOARD_RECORDS } from "@/constants/leaderboard";
import SectionWrapper from "@/components/layout/SectionWrapper";

export function LeaderboardClient() {
  const [activeBoard, setActiveBoard] = useState("signal");

  const [claimFilter, setClaimFilter] = useState("claimed");

  const [search, setSearch] = useState("");

  const filteredRecords = useMemo(() => {
    return LEADERBOARD_RECORDS.filter((record) => {
      const matchesClaim =
        claimFilter === "claimed" ? record.claimed : !record.claimed;

      const matchesSearch =
        record.username.toLowerCase().includes(search.toLowerCase()) ||
        record.wallet.toLowerCase().includes(search.toLowerCase());

      return matchesClaim && matchesSearch;
    });
  }, [claimFilter, search]);

  return (
    <SectionWrapper as="div" className="gap-3 md:gap-4" medium>
      <LeaderboardHeader />

      <div className="flex flex-col gap-5 lg:h-[calc(100dvh-225px)] lg:min-h-0 lg:flex-row lg:items-stretch lg:gap-4">
        <LeaderboardSidebar
          activeBoard={activeBoard}
          onBoardChange={setActiveBoard}
          claimFilter={claimFilter}
          onClaimFilterChange={setClaimFilter}
          onSearchChange={setSearch}
        />

        <main className="min-w-0 flex-1 space-y-4">
          <LeaderboardStats />

          <LeaderboardTable records={filteredRecords} pageSize={5} />
        </main>
      </div>
    </SectionWrapper>
  );
}

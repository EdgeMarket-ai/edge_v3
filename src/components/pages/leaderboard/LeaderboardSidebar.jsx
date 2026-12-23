"use client";

import { SearchIcon, CoinsIcon, GiftIcon } from "@/components/icons";
import { BOARDS } from "@/constants/leaderboard";

export function LeaderboardSidebar({
  activeBoard = "signal",
  onBoardChange,
  claimFilter = "claimed",
  showActiveClaimFilter = true,
  onClaimFilterChange,
  search = "",
  searchPlaceholder = "Search username or wallet...",
  onSearchChange,
}) {
  return (
    <aside
      className="w-full rounded-3xl border border-[#369cff]
      bg-[#061322]/95 p-4 shadow-[0_0_12px_rgba(54,156,255,0.45)]
      sm:p-5 lg:w-73.75 lg:shrink-0"
    >
      {/* Search */}
      <div
        className="flex h-11 items-center gap-3 rounded-xl
        border border-[#9bbbd5] bg-[#071725] px-3"
      >
        <SearchIcon className="h-5 w-5 shrink-0 text-[#c8d8e8]" />

        <input
          value={search}
          onChange={(e) => onSearchChange?.(e.target.value)}
          placeholder={searchPlaceholder}
          className="min-w-0 w-full bg-transparent text-sm text-white
            outline-none placeholder:text-[#a6b8ca]"
        />
      </div>

      {/* Navigation */}
      <nav className="mt-6 space-y-2">
        {BOARDS.map((board, index) => {
          const Icon = board.icon;
          const active = activeBoard === board.id;

          return (
            <button
              key={board.id}
              type="button"
              onClick={() => onBoardChange?.(board.id)}
              className={`flex w-full cursor-pointer items-center gap-3 
              border-b-2 px-4 py-3 text-left text-sm font-semibold transition-all
              ${
                active
                  ? `border-[#ffb52e] bg-[#211707] text-white shadow-[0_0_12px_rgba(255,174,34,0.75)] rounded-full`
                  : `${
                      index === BOARDS.length - 1
                        ? "border-none"
                        : "border-[#263b50]"
                    }  text-[#e3edf7] hover:bg-white/5`
              }`}
            >
              <Icon
                className={`h-6 w-6 shrink-0 ${
                  active ? "text-[#ffca36]" : "text-[#e3edf7]"
                }`}
              />

              <span className="min-w-0">
                {board.label}

                {board.subtitle && (
                  <span className="block text-xs font-normal text-[#a6b8ca]">
                    {board.subtitle}
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Claim filters */}
      <div className="my-6 border-t border-[#263b50]" />

      <div className="flex flex-wrap gap-2">
        {/* Claimed */}
        <button
          type="button"
          onClick={() => onClaimFilterChange?.("claimed")}
          className={`flex flex-1 cursor-pointer items-center justify-center gap-2
            rounded-full border px-3 py-2.5 text-sm font-semibold
            transition-all ${
              showActiveClaimFilter && claimFilter === "claimed"
                ? "border-[#ffb52e] bg-[#211707] text-white shadow-[0_0_12px_rgba(255,174,34,0.7)]"
                : "border-[#a5b8ca] text-[#dce7f2] hover:bg-white/5"
            }`}
        >
          <CoinsIcon
            className={`h-5 w-5 ${
              showActiveClaimFilter && claimFilter === "claimed"
                ? "text-[#ffca36]"
                : "text-[#dce7f2]"
            }`}
          />
          Claimed
        </button>

        {/* Unclaimed */}
        <button
          type="button"
          onClick={() => onClaimFilterChange?.("unclaimed")}
          className={`flex flex-1 cursor-pointer items-center justify-center gap-2
            rounded-full border px-3 py-2.5 text-sm font-semibold
            transition-all ${
              showActiveClaimFilter && claimFilter === "unclaimed"
                ? "border-[#ffb52e] bg-[#211707] text-white shadow-[0_0_12px_rgba(255,174,34,0.7)]"
                : "border-[#a5b8ca] text-[#dce7f2] hover:bg-white/5"
            }`}
        >
          <GiftIcon
            className={`h-5 w-5 ${
              showActiveClaimFilter && claimFilter === "unclaimed"
                ? "text-[#ffca36]"
                : "text-[#dce7f2]"
            }`}
          />
          Unclaimed
        </button>
      </div>
    </aside>
  );
}

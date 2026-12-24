"use client";

import { SearchIcon, CoinsIcon, GiftIcon } from "@/components/icons";
import { BOARDS } from "@/constants/leaderboard";

const MOBILE_ROW_ONE_IDS = ["signal", "predictions", "truth"];
const MOBILE_ROW_TWO_IDS = ["social", "creators"];

function ClaimFilterButtons({
  claimFilter,
  showActiveClaimFilter,
  onClaimFilterChange,
  compact = false,
}) {
  const items = [
    { id: "claimed", label: "Claimed", Icon: CoinsIcon },
    { id: "unclaimed", label: "Unclaimed", Icon: GiftIcon },
  ];

  return (
    <div className={`flex gap-2 ${compact ? "px-0.5" : "flex-wrap"}`}>
      {items.map(({ id, label, Icon }) => {
        const active = showActiveClaimFilter && claimFilter === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onClaimFilterChange?.(id)}
            className={`flex cursor-pointer items-center justify-center gap-2
              rounded-full border font-semibold transition-all ${
                compact
                  ? "px-4 py-1.5 text-xs sm:px-5 sm:py-2 sm:text-sm"
                  : "flex-1 px-3 py-2.5 text-sm"
              } ${
                active
                  ? "border-[#ffb52e] bg-[#211707] text-white shadow-[0_0_12px_rgba(255,174,34,0.7)]"
                  : "border-[#a5b8ca] bg-[#061322]/90 text-[#dce7f2] hover:bg-white/5"
              }`}
          >
            <Icon
              className={`${compact ? "h-4 w-4" : "h-5 w-5"} ${
                active ? "text-[#ffca36]" : "text-[#dce7f2]"
              }`}
            />
            {label}
          </button>
        );
      })}
    </div>
  );
}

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
  const boardById = Object.fromEntries(BOARDS.map((b) => [b.id, b]));
  const mobileRowOne = MOBILE_ROW_ONE_IDS.map((id) => boardById[id]).filter(Boolean);
  const mobileRowTwo = MOBILE_ROW_TWO_IDS.map((id) => boardById[id]).filter(Boolean);
  const hideMobileClaimFilters =
    activeBoard === "truth" || activeBoard === "predictions";

  return (
    <div className="flex w-full flex-col gap-2.5 lg:w-73.75 lg:shrink-0">
      <aside
        className="w-full rounded-2xl border border-[#369cff]
        bg-[#061322]/95 p-2.5 shadow-[0_0_12px_rgba(54,156,255,0.45)]
        sm:p-3 lg:rounded-3xl lg:p-5"
      >
        {/* Search */}
        <div
          className="flex h-9.5 items-center gap-2.5 rounded-xl
          border border-[#9bbbd5] bg-[#071725] px-3 lg:h-11 lg:gap-3"
        >
          <SearchIcon className="h-4.5 w-4.5 shrink-0 text-[#c8d8e8] lg:h-5 lg:w-5" />

          <input
            value={search}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder={searchPlaceholder}
            className="min-w-0 w-full bg-transparent text-xs text-white
              outline-none placeholder:text-[#a6b8ca] sm:text-sm"
          />
        </div>

        {/* Mobile compact 2-row board tabs (matches Figma mobile layout) */}
        <nav className="mt-2.5 lg:hidden">
          <div className="grid grid-cols-3 items-center gap-1 pb-2">
            {mobileRowOne.map((board, index) => {
              const Icon = board.icon;
              const active = activeBoard === board.id;

              return (
                <button
                  key={board.id}
                  type="button"
                  onClick={() => onBoardChange?.(board.id)}
                  className={`flex min-w-0 cursor-pointer items-center justify-center gap-1.5
                    px-1.5 py-2 text-xs font-semibold transition-all ${
                      active
                        ? "rounded-full border border-[#ffb52e] bg-[#211707] text-white shadow-[0_0_10px_rgba(255,174,34,0.75)]"
                        : `${index > 0 ? "border-l border-[#263b50]" : ""} text-[#e3edf7] hover:bg-white/5`
                    }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      active ? "text-[#ffca36]" : "text-[#e3edf7]"
                    }`}
                  />
                  <span className="truncate">{board.shortLabel ?? board.label}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 items-center border-t border-[#263b50] pt-2">
            {mobileRowTwo.map((board, index) => {
              const Icon = board.icon;
              const active = activeBoard === board.id;

              return (
                <button
                  key={board.id}
                  type="button"
                  onClick={() => onBoardChange?.(board.id)}
                  className={`flex min-w-0 cursor-pointer items-center justify-center gap-1.5
                    px-2 py-2 text-xs font-semibold transition-all ${
                      active
                        ? "rounded-full border border-[#ffb52e] bg-[#211707] text-white shadow-[0_0_10px_rgba(255,174,34,0.75)]"
                        : `${index > 0 ? "border-l border-[#263b50]" : ""} text-[#e3edf7] hover:bg-white/5`
                    }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      active ? "text-[#ffca36]" : "text-[#e3edf7]"
                    }`}
                  />
                  <span className="truncate">{board.shortLabel ?? board.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Desktop vertical navigation */}
        <nav className="mt-6 hidden space-y-2 lg:block">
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
                    ? "rounded-full border-[#ffb52e] bg-[#211707] text-white shadow-[0_0_12px_rgba(255,174,34,0.75)]"
                    : `${
                        index === BOARDS.length - 1
                          ? "border-none"
                          : "border-[#263b50]"
                      } text-[#e3edf7] hover:bg-white/5`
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

        {/* Desktop claim filters (inside card) */}
        <div className="my-6 hidden border-t border-[#263b50] lg:block" />
        <div className="hidden lg:block">
          <ClaimFilterButtons
            claimFilter={claimFilter}
            showActiveClaimFilter={showActiveClaimFilter}
            onClaimFilterChange={onClaimFilterChange}
          />
        </div>
      </aside>

      {/* Mobile claim filters (outside card, below tabs; hidden on Validators & Predictions) */}
      {!hideMobileClaimFilters ? (
        <div className="lg:hidden">
          <ClaimFilterButtons
            claimFilter={claimFilter}
            showActiveClaimFilter={showActiveClaimFilter}
            onClaimFilterChange={onClaimFilterChange}
            compact
          />
        </div>
      ) : null}
    </div>
  );
}

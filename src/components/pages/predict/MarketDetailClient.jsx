"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { MARKETS } from "@/constants/markets";
import MarketAnalytics from "./MarketAnalytics";
import MarketEventCard from "./MarketEventCard";
import PredictionHeader from "./PredictionHeader";
import PredictionPanel from "./PredictionPanel";
import UserHistory from "./UserHistory";

/**
 * "Place Your Prediction": the event and outcomes on the left, User History (or
 * Market Analytics) on the right from xl up, stacked below xl. `?pick=`
 * carries the outcome chosen on the market card.
 */
export default function MarketDetailClient({ marketId }) {
  const searchParams = useSearchParams();
  const [tab, setTab] = useState("history");

  const index = MARKETS.findIndex((market) => market.id === marketId);
  const market = MARKETS[index];

  return (
    <SectionWrapper as="div">
      <PredictionHeader activeTab={tab} onTabChange={setTab} />

      {/* minmax(0) columns and min-w-0 let the history table scroll inside its panel
          instead of widening the page */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-11 xl:items-start xl:gap-6">
        <div className="flex min-w-0 flex-col gap-3 xl:col-span-5">
          <MarketEventCard market={market} />
          {/* Keyed so the picked outcome resets when moving to another market */}
          <PredictionPanel
            key={market.id}
            market={market}
            initialPick={searchParams.get("pick")}
            // Wrapping round, so the first market's Previous is the last market
            previousMarket={MARKETS.length > 1 ? MARKETS[(index - 1 + MARKETS.length) % MARKETS.length] : null}
            nextMarket={MARKETS.length > 1 ? MARKETS[(index + 1) % MARKETS.length] : null}
          />
        </div>

        <div className="min-w-0 xl:col-span-6">
          {tab === "history" ? <UserHistory /> : <MarketAnalytics market={market} />}
        </div>
      </div>
    </SectionWrapper>
  );
}

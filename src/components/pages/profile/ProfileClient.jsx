"use client";

import { useState } from "react";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { PROFILE_TABS } from "@/constants/profile";
import PredictionsByCategory from "./PredictionsByCategory";
import ProfileHeader from "./ProfileHeader";
import ProfileStatsBar from "./ProfileStatsBar";
import ProfileSummaryBar from "./ProfileSummaryBar";
import ProfileTabs from "./ProfileTabs";
import ProfileTabTable from "./ProfileTabTable";
import RecentActivity from "./RecentActivity";
import ReputationBreakdown from "./ReputationBreakdown";
import ReputationHistory from "./ReputationHistory";

const REPUTATION_TAB = PROFILE_TABS[0].id;

// One height per screen size whichever tab is open, so nothing moves on a switch. On
// phones the cards stack and scroll inside it; the padding keeps their glow from being cut.
const TAB_AREA_CLASS =
  "no-scrollbar relative -m-4 h-168 overflow-y-auto p-4 md:h-188 md:overflow-visible xl:h-116 2xl:h-117";

/** Profile page: who it is, their totals, four tabs and the headline numbers. */
export default function ProfileClient() {
  const [activeTab, setActiveTab] = useState(REPUTATION_TAB);

  return (
    <SectionWrapper as="div" className="pb-8! lg:px-8! 2xl:gap-4!">
      <ProfileHeader />
      <ProfileStatsBar />
      <ProfileTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Keyed by tab, so each one opens at its top */}
      <div key={activeTab} className={TAB_AREA_CLASS}>
        {activeTab === REPUTATION_TAB ? (
          <div className="grid gap-4 md:h-full md:grid-cols-2 md:grid-rows-[minmax(0,1fr)_17rem] xl:grid-cols-[31fr_38fr_31fr] xl:grid-rows-[minmax(0,1.25fr)_minmax(0,1fr)]">
            <ReputationBreakdown className="h-108 md:h-auto xl:row-span-2" />
            <PredictionsByCategory className="h-60 md:h-auto" />
            <RecentActivity className="h-100 md:col-start-2 md:row-start-1 md:h-auto xl:col-start-3 xl:row-span-2" />
            <ReputationHistory className="h-64 md:h-auto" />
          </div>
        ) : (
          <ProfileTabTable tab={activeTab} className="h-full" />
        )}
      </div>

      <ProfileSummaryBar />
    </SectionWrapper>
  );
}

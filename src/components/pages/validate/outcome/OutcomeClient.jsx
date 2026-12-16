"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import SectionWrapper from "@/components/layout/SectionWrapper";
import {
  ALL_VALIDATIONS,
  OUTCOME_COPY,
  VALIDATIONS_COPY,
} from "@/constants/validations";
import { formatMarketLongDate } from "@/utils/date";
import OutcomeDots, { OutcomeArrow } from "./OutcomeCarousel";
import OutcomeEventCard from "./OutcomeEventCard";
import OutcomeHeader from "./OutcomeHeader";
import OutcomeInfoBar from "./OutcomeInfoBar";
import OutcomeStatsPanel from "./OutcomeStatsPanel";
import OutcomeVotePanel from "./OutcomeVotePanel";

// A match asks who won; other validations bring their own question
function questionFor(item) {
  if (!item.homeTeam) return item.question;
  return `${OUTCOME_COPY.matchQuestionLead} ${item.homeTeam} ${VALIDATIONS_COPY.vsLabel} ${item.awayTeam} ${
    OUTCOME_COPY.matchQuestionOn
  } ${formatMarketLongDate(item.eventDate)}?`;
}

/**
 * Validate Outcome: the event and vote panel side by side between the carousel
 * arrows from lg up (arrows on the banner on phones), the dots, then the
 * Validations / Chart bar. Chart swaps the vote panel for the stats panel. The
 * page keys this by id, so the picked outcome starts fresh on each validation;
 * the open tabs come along in the URL (?tab=chart&view=stats) from the arrows and dots.
 */
export default function OutcomeClient({ validationId }) {
  const [selectedId, setSelectedId] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const searchParams = useSearchParams();
  const [tab, setTab] = useState(searchParams.get("tab") === "chart" ? "chart" : "validations");
  const [chartView, setChartView] = useState(searchParams.get("view") === "stats" ? "stats" : "chart");
  // Moving to another validation keeps the Chart tab (and its view) open
  const query = tab === "chart" ? { tab, view: chartView } : undefined;

  const index = ALL_VALIDATIONS.findIndex((item) => item.id === validationId);
  const item = ALL_VALIDATIONS[index];
  const previous =
    ALL_VALIDATIONS[
      (index - 1 + ALL_VALIDATIONS.length) % ALL_VALIDATIONS.length
    ];
  const next = ALL_VALIDATIONS[(index + 1) % ALL_VALIDATIONS.length];
  const total =
    item.outcomes.reduce((sum, outcome) => sum + outcome.validations, 0) +
    (confirmed ? 1 : 0);

  function handleSelect(id) {
    setSelectedId((current) => (current === id ? null : id));
    setShowHint(false);
  }

  function handleConfirm() {
    if (!selectedId) {
      setShowHint(true);
      return;
    }
    setConfirmed(true);
  }

  return (
    <SectionWrapper as="div" className="gap-4 sm:gap-5">
      <OutcomeHeader />

      <div className="flex items-center gap-4 xl:gap-6">
        <OutcomeArrow
          target={previous}
          direction="left"
          query={query}
          className="hidden size-11 lg:grid xl:size-12"
        />

        <div className="grid min-w-0 flex-1 gap-3 lg:grid-cols-2 lg:items-stretch lg:gap-5">
          <div className="flex flex-col gap-3">
            <OutcomeEventCard item={item}>
              <OutcomeArrow
                target={previous}
                direction="left"
          query={query}
                className="absolute top-1/2 left-[2.5cqw] size-[9cqw] -translate-y-1/2 lg:hidden"
              />
              <OutcomeArrow
                target={next}
                direction="right"
          query={query}
                className="absolute top-1/2 right-[2.5cqw] size-[9cqw] -translate-y-1/2 lg:hidden"
              />
            </OutcomeEventCard>
            <OutcomeDots currentId={item.id} query={query} className="lg:hidden" />
          </div>

          {/* From lg up both cards share one grid cell and the hidden one keeps its
              space, so the row keeps its height when switching Validations / Chart.
              Below lg only the shown card is laid out, at its own height */}
          <div className="grid">
            <OutcomeStatsPanel
              item={item}
              total={total}
              view={chartView}
              onViewChange={setChartView}
              hidden={tab !== "chart"}
              className="col-start-1 row-start-1"
            />
            <OutcomeVotePanel
              item={item}
              question={questionFor(item)}
              total={total}
              selectedId={selectedId}
              confirmed={confirmed}
              showHint={showHint}
              onSelect={handleSelect}
              onConfirm={handleConfirm}
              previous={previous}
              next={next}
              hidden={tab === "chart"}
              className="col-start-1 row-start-1"
            />
          </div>
        </div>

        <OutcomeArrow
          target={next}
          direction="right"
          query={query}
          className="hidden size-11 lg:grid xl:size-12"
        />
      </div>

      <OutcomeDots currentId={item.id} query={query} className="hidden lg:flex" />

      <OutcomeInfoBar
        item={item}
        total={total}
        tab={tab}
        onTabChange={setTab}
      />
    </SectionWrapper>
  );
}

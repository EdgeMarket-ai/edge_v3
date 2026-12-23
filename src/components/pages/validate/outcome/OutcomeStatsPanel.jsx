"use client";

import {
  BarChartIcon,
  CheckIcon,
  ClockIcon,
  CloseIcon,
  CoinsIcon,
  GaugeIcon,
  HistoryIcon,
  PeopleIcon,
  TargetIcon,
  TrophyIcon,
} from "@/components/icons";
import {
  OUTCOME_COPY,
  OUTCOME_STATS,
  OUTCOME_STATS_LOCALE,
  VALIDATION_LIMIT,
  VALIDATION_REWARD,
} from "@/constants/validations";
import OutcomeConsensusChart from "./OutcomeConsensusChart";

// Ring colour per outcome: Yes green, No red; a match's outcomes take their tone
const RING_TONES = {
  yes: "text-success drop-shadow-md drop-shadow-success/60",
  no: "text-danger drop-shadow-md drop-shadow-danger/60",
  home: "text-orange drop-shadow-md drop-shadow-orange/60",
  draw: "text-blue drop-shadow-md drop-shadow-blue/60",
  away: "text-purple drop-shadow-md drop-shadow-purple/60",
};

const TILE_CLASS = "flex min-w-0 items-center gap-2 rounded-xl border-2 border-blue/60 bg-page/50 px-2 py-2";

const TAB_CLASS = "flex h-9 cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-medium text-primary transition";

const formatNumber = (value) => value.toLocaleString(OUTCOME_STATS_LOCALE);
const signal = (value, sign = "") => `${sign}${value} ${OUTCOME_COPY.rewardSuffix}`;

function Tile({ icon, label, value, note, valueClass = "text-primary" }) {
  return (
    <li className={TILE_CLASS}>
      {icon}
      <span className="flex min-w-0 flex-col leading-tight">
        <span className="text-10 text-body/80">{label}</span>
        <strong className={`text-xs font-bold whitespace-nowrap 2xl:text-sm ${valueClass}`}>{value}</strong>
        {note ? <span className="text-8 text-body/70">{note}</span> : null}
      </span>
    </li>
  );
}

function ConsensusRing({ outcome }) {
  return (
    <div className="relative grid size-24 shrink-0 place-items-center xl:size-28">
      <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full -rotate-90">
        <circle cx="50" cy="50" r="42" fill="none" strokeWidth="9" className="stroke-divider/20" />
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray={`${outcome.consensus} 100`}
          className={`stroke-current ${RING_TONES[outcome.id]}`}
        />
      </svg>
      <p className="relative flex flex-col items-center text-center leading-tight text-primary">
        <strong className="text-xl font-bold xl:text-2xl">{outcome.consensus}%</strong>
        <span className="max-w-20 text-10 text-body/85">{outcome.label}</span>
        <span className="text-10 text-body/85">{OUTCOME_COPY.consensusSuffix}</span>
      </p>
    </div>
  );
}

/**
 * Shown in place of the vote panel while the bottom bar's Chart tab is on, with its
 * own tabs. Chart (first): the consensus chart, then validations, reward, total per
 * market and adversarial consensus. Validation Stats: each outcome's consensus ring,
 * the validation counts, and accuracy, rewards, market pool and validators. The
 * view lives in OutcomeClient so it carries over to the next validation.
 */
export default function OutcomeStatsPanel({ item, total, view, onViewChange, hidden = false, className = "" }) {
  // Keep Validation Stats to 2 consensus rings (excluding Draw on 3-way matches) so it stays beside the counts
  const chartRings =
    item.outcomes.length > 2 ? item.outcomes.filter((o) => o.id !== "draw").slice(0, 2) : item.outcomes;
  const ringsBeside = chartRings.length < 3;
  const tabs = [
    { id: "chart", label: OUTCOME_COPY.chartTab, Icon: BarChartIcon, iconSize: 18 },
    { id: "stats", label: OUTCOME_COPY.statsTab, Icon: HistoryIcon, iconSize: 16 },
  ];

  const counts = [
    { id: "total", label: OUTCOME_COPY.statsTotal, value: OUTCOME_STATS.total, icon: <PeopleIcon size={18} /> },
    { id: "yours", label: OUTCOME_COPY.statsYours, value: OUTCOME_STATS.yours, icon: <TargetIcon size={18} /> },
    {
      id: "correct",
      label: OUTCOME_COPY.statsCorrect,
      value: OUTCOME_STATS.correct,
      icon: (
        <span className="grid size-4.5 place-items-center rounded-full border-2 border-success text-success">
          <CheckIcon className="size-2.5" strokeWidth={3.5} />
        </span>
      ),
    },
    { id: "incorrect", label: OUTCOME_COPY.statsIncorrect, value: OUTCOME_STATS.incorrect, icon: <CloseIcon size={18} className="text-danger" strokeWidth={3} /> },
    { id: "pending", label: OUTCOME_COPY.statsPending, value: OUTCOME_STATS.pending, icon: <ClockIcon size={18} className="text-gold" /> },
  ];

  const tiles = [
    { id: "accuracy", label: OUTCOME_COPY.statsAccuracy, value: `${OUTCOME_STATS.accuracy}%`, Icon: TrophyIcon },
    { id: "rewards", label: OUTCOME_COPY.statsRewards, value: signal(OUTCOME_STATS.rewards, "+"), Icon: CoinsIcon, gold: true, valueClass: "text-success" },
    { id: "pool", label: OUTCOME_COPY.statsPool, value: signal(OUTCOME_STATS.pool), Icon: CoinsIcon, gold: true },
    { id: "validators", label: OUTCOME_COPY.statsValidators, value: formatNumber(OUTCOME_STATS.validators), Icon: PeopleIcon },
  ];

  return (
    // `hidden`: gone below lg (the shown card fits its content); from lg up it keeps
    // its space so both cards share one height (OutcomeClient stacks them)
    <section aria-hidden={hidden} className={`card-neon-blue flex flex-col gap-3 rounded-[22px] border-2 border-menu-line p-3 sm:p-4 ${hidden ? "hidden lg:invisible lg:flex" : ""} ${className}`}>
      <div className="grid grid-cols-2 gap-3 border-b border-divider/30 pb-3 sm:px-6 xl:px-10">
        {tabs.map(({ id, label, Icon, iconSize }) => {
          const active = id === view;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => onViewChange(id)}
              className={`${TAB_CLASS} ${active ? "pill-orange-neon" : "border-2 border-neutral-outline/60 bg-page/60 hover:border-neutral-outline"}`}
            >
              <Icon size={iconSize} className="shrink-0" />
              {label}
            </button>
          );
        })}
      </div>

      {/* From lg up both views share one grid cell and the hidden one keeps its
          space, so the card keeps its height when switching; below lg the hidden
          view is removed and the card fits what is shown */}
      <div className="grid">
        <div
          aria-hidden={view !== "stats"}
          className={`col-start-1 row-start-1 flex flex-col gap-3 ${view === "stats" ? "" : "hidden lg:invisible lg:flex"}`}
        >
          <div
            className={`grid gap-3 sm:items-center ${ringsBeside ? "sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2" : ""}`}
          >
            <div className="flex items-center justify-around divide-x divide-divider/30">
              {chartRings.map((outcome) => (
                <div key={outcome.id} className="flex flex-1 justify-center px-1">
                  <ConsensusRing outcome={outcome} />
                </div>
              ))}
            </div>

            <ul className="divide-y divide-divider/25 rounded-xl border-2 border-blue/60 bg-page/50 px-3">
              {counts.map(({ id, label, value, icon }) => (
                <li key={id} className="flex items-center gap-2.5 py-1.5 text-xs text-body/90 xl:text-sm">
                  <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center text-primary">
                    {icon}
                  </span>
                  <span className="flex-1">{label}</span>
                  <strong className="font-semibold text-primary">{formatNumber(value)}</strong>
                </li>
              ))}
            </ul>
          </div>

          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            {tiles.map(({ id, label, value, Icon, gold, valueClass }) => (
              <Tile
                key={id}
                icon={<Icon size={26} className={`shrink-0 ${gold ? "text-gold" : "text-primary"}`} />}
                label={label}
                value={value}
                valueClass={valueClass ?? (gold ? "text-yellow" : "text-primary")}
              />
            ))}
          </ul>
        </div>

        <div
          aria-hidden={view !== "chart"}
          className={`col-start-1 row-start-1 flex flex-col gap-3 ${view === "chart" ? "" : "hidden lg:invisible lg:flex"}`}
        >
          <OutcomeConsensusChart outcomes={item.outcomes} />
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            <Tile
              icon={<PeopleIcon size={24} className="shrink-0 text-primary" />}
              label={OUTCOME_COPY.chartValidations}
              value={`${total} / ${VALIDATION_LIMIT}`}
            />
            <Tile
              icon={<TrophyIcon size={24} className="shrink-0 text-primary" />}
              label={OUTCOME_COPY.chartReward}
              value={signal(VALIDATION_REWARD, "+")}
              note={OUTCOME_COPY.chartRewardNote}
              valueClass="text-yellow"
            />
            <Tile
              icon={<CoinsIcon size={26} className="shrink-0 text-gold" />}
              label={OUTCOME_COPY.chartPerMarket}
              value={signal(OUTCOME_STATS.perMarket)}
              valueClass="text-yellow"
            />
            <Tile
              icon={<GaugeIcon size={24} className="shrink-0 text-blue" />}
              label={OUTCOME_COPY.chartAdversarial}
              value={`${OUTCOME_STATS.adversarial}%`}
            />
          </ul>
        </div>
      </div>
    </section>
  );
}

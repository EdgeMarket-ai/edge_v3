"use client";

import { useId, useState } from "react";
import { BarChartIcon } from "@/components/icons";
import {
  MARKET_ANALYTICS,
  MARKET_ANALYTICS_COPY,
  MARKET_ANALYTICS_ORDER,
  MARKET_ANALYTICS_TONES,
  MARKET_ANALYTICS_X_LABEL_EVERY,
  MARKET_ANALYTICS_Y_TICKS,
} from "@/constants/marketDetail";

const Y_MAX = MARKET_ANALYTICS_Y_TICKS.at(-1);
const POINTS = MARKET_ANALYTICS.series.home.length;

const x = (index) => (index / (POINTS - 1)) * 100;
const y = (value) => 100 - (value / Y_MAX) * 100;
const formatShare = (value) => `${value.toFixed(1)}%`;

function timeLabel(index) {
  const hoursAgo = (POINTS - 1 - index) * MARKET_ANALYTICS.stepHours;
  return hoursAgo === 0 ? MARKET_ANALYTICS_COPY.nowLabel : `-${hoursAgo}${MARKET_ANALYTICS_COPY.hoursAgoSuffix}`;
}

// Smooth line through the points without overshooting them (monotone cubic,
// Fritsch–Carlson), in the plot's 0–100 coordinates
function linePath(values) {
  const pts = values.map((value, i) => [x(i), y(value)]);
  const slopes = pts.slice(1).map(([x1, y1], i) => (y1 - pts[i][1]) / (x1 - pts[i][0]));
  const tangents = pts.map((_, i) => {
    if (i === 0) return slopes[0];
    if (i === pts.length - 1) return slopes.at(-1);
    const [a, b] = [slopes[i - 1], slopes[i]];
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  });
  return pts.reduce((path, [px, py], i) => {
    if (i === 0) return `M${px},${py}`;
    const [qx, qy] = pts[i - 1];
    const dx = (px - qx) / 3;
    return `${path} C${qx + dx},${qy + tangents[i - 1] * dx} ${px - dx},${py - tangents[i] * dx} ${px},${py}`;
  }, "");
}

/**
 * Analytics tab: each outcome's share of predictions over the last 24 hours (line
 * chart with a hover crosshair), and its current share and SIGNAL. Outcomes are
 * named in the legend, tooltip and cards, so no line is told apart by colour alone.
 */
export default function MarketAnalytics({ market }) {
  const gradientId = useId();
  const [hoverIndex, setHoverIndex] = useState(null);
  const outcomes = MARKET_ANALYTICS_ORDER.map((tone) => ({
    tone,
    label: market.options.find((option) => option.tone === tone)?.label ?? tone,
    values: MARKET_ANALYTICS.series[tone],
    signal: MARKET_ANALYTICS.signal[tone],
    style: MARKET_ANALYTICS_TONES[tone],
  }));

  function pointAt(event) {
    const box = event.currentTarget.getBoundingClientRect();
    const fraction = Math.min(Math.max((event.clientX - box.left) / box.width, 0), 1);
    setHoverIndex(Math.round(fraction * (POINTS - 1)));
  }

  function onKeyDown(event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const step = event.key === "ArrowLeft" ? -1 : 1;
    setHoverIndex((i) => Math.min(Math.max((i ?? POINTS - 1) + step, 0), POINTS - 1));
  }

  return (
    <section className="card-neon-blue flex flex-col gap-4 rounded-[22px] border-2 border-menu-line p-3 md:p-5">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-divider/45 px-1 pb-3">
        <h2 className="flex items-center gap-2.5 text-xl font-semibold text-primary md:text-2xl">
          <BarChartIcon size={24} className="shrink-0" />
          {MARKET_ANALYTICS_COPY.title}
        </h2>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-primary md:text-sm">
          {outcomes.map(({ tone, label, values, style }) => (
            <li key={tone} className="flex items-center gap-1.5">
              <span aria-hidden="true" className={`size-2.5 rounded-full ${style.dot}`} />
              {label}
              <span className="text-body/80">{formatShare(values.at(-1))}</span>
            </li>
          ))}
        </ul>
      </div>

      <figure className="m-0">
        <div className="flex">
          {/* y-axis labels */}
          <div aria-hidden="true" className="relative mr-2 w-8 shrink-0 text-right text-10 text-body/70 md:text-xs">
            {MARKET_ANALYTICS_Y_TICKS.map((tick) => (
              <span key={tick} className="absolute right-0 -translate-y-1/2" style={{ top: `${y(tick)}%` }}>
                {tick}%
              </span>
            ))}
          </div>

          <div className="relative h-44 flex-1 md:h-52">
            {MARKET_ANALYTICS_Y_TICKS.map((tick) => (
              <span
                key={tick}
                aria-hidden="true"
                className="absolute inset-x-0 border-t border-divider/20"
                style={{ top: `${y(tick)}%` }}
              />
            ))}

            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full overflow-visible"
            >
              <defs>
                {outcomes.map(({ tone, style }) => (
                  <linearGradient key={tone} id={`${gradientId}-${tone}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={style.line} stopOpacity="0.28" />
                    <stop offset="100%" stopColor={style.line} stopOpacity="0" />
                  </linearGradient>
                ))}
              </defs>
              {outcomes.map(({ tone, values, style }) => {
                const d = linePath(values);
                return (
                  <g key={tone}>
                    <path d={`${d} L100,100 L0,100 Z`} fill={`url(#${gradientId}-${tone})`} />
                    {/* soft glow, then the 2px line */}
                    <path d={d} fill="none" stroke={style.line} strokeOpacity="0.3" strokeWidth="7" vectorEffect="non-scaling-stroke" />
                    <path d={d} fill="none" stroke={style.line} strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  </g>
                );
              })}
            </svg>

            {/* "Now" markers, ringed in the card colour so overlapping ends stay apart */}
            {outcomes.map(({ tone, values, style }) => (
              <span
                key={tone}
                aria-hidden="true"
                className={`absolute size-2.5 -translate-1/2 rounded-full ring-2 ring-card ${style.dot}`}
                style={{ left: "100%", top: `${y(values.at(-1))}%` }}
              />
            ))}

            {hoverIndex !== null ? (
              <>
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 w-px bg-divider/60"
                  style={{ left: `${x(hoverIndex)}%` }}
                />
                {outcomes.map(({ tone, values, style }) => (
                  <span
                    key={tone}
                    aria-hidden="true"
                    className={`absolute size-2.5 -translate-1/2 rounded-full ring-2 ring-card ${style.dot}`}
                    style={{ left: `${x(hoverIndex)}%`, top: `${y(values[hoverIndex])}%` }}
                  />
                ))}
                <div
                  role="status"
                  className={`pointer-events-none absolute top-2 z-10 min-w-36 rounded-xl border border-divider/40 bg-surface/95 p-2.5 text-xs text-primary shadow-lg ${
                    x(hoverIndex) > 55 ? "-translate-x-[calc(100%+12px)]" : "translate-x-3"
                  }`}
                  style={{ left: `${x(hoverIndex)}%` }}
                >
                  <p className="mb-1 font-semibold">{timeLabel(hoverIndex)}</p>
                  {outcomes.map(({ tone, label, values, style }) => (
                    <p key={tone} className="flex items-center gap-1.5">
                      <span aria-hidden="true" className={`size-2 rounded-full ${style.dot}`} />
                      <span className="flex-1">{label}</span>
                      <span className="font-semibold">{formatShare(values[hoverIndex])}</span>
                    </p>
                  ))}
                </div>
              </>
            ) : null}

            {/* Hover and keyboard target over the whole plot: the crosshair snaps to
                the nearest time, and the arrow keys step through the times */}
            <div
              tabIndex={0}
              aria-label={MARKET_ANALYTICS_COPY.chartLabel}
              onPointerMove={pointAt}
              onPointerDown={pointAt}
              onPointerLeave={() => setHoverIndex(null)}
              onBlur={() => setHoverIndex(null)}
              onKeyDown={onKeyDown}
              className="absolute inset-0 cursor-crosshair rounded-md outline-none focus-visible:ring-2 focus-visible:ring-blue"
            />
          </div>
        </div>

        {/* x-axis labels */}
        <div aria-hidden="true" className="relative mt-2 ml-10 h-4 text-10 text-body/70 md:text-xs">
          {Array.from({ length: POINTS }, (_, i) => i)
            .filter((i) => i % MARKET_ANALYTICS_X_LABEL_EVERY === 0)
            .map((i) => (
              <span
                key={i}
                className={`absolute top-0 ${i === 0 ? "" : i === POINTS - 1 ? "-translate-x-full" : "-translate-x-1/2"}`}
                style={{ left: `${x(i)}%` }}
              >
                {timeLabel(i)}
              </span>
            ))}
        </div>

        {/* The chart's values as a table, for screen readers */}
        <table className="sr-only">
          <caption>{MARKET_ANALYTICS_COPY.chartLabel}</caption>
          <thead>
            <tr>
              <th scope="col">{MARKET_ANALYTICS_COPY.timeHeader}</th>
              {outcomes.map(({ tone, label }) => (
                <th key={tone} scope="col">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: POINTS }, (_, i) => (
              <tr key={i}>
                <th scope="row">{timeLabel(i)}</th>
                {outcomes.map(({ tone, values }) => (
                  <td key={tone}>{formatShare(values[i])}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </figure>

      <ul className="grid grid-cols-3 gap-2 md:gap-3">
        {outcomes.map(({ tone, label, values, signal, style }) => (
          <li
            key={tone}
            className={`flex flex-col items-center gap-1.5 rounded-2xl px-2 py-2.5 text-center text-primary sm:flex-row sm:gap-3 sm:px-4 sm:text-left ${style.card}`}
          >
            {/* The design's shirt icon goes here (coloured with style.icon) once its SVG
                is provided */}
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate text-xs font-bold uppercase md:text-sm">{label}</span>
              <span className="text-base font-semibold md:text-lg">{formatShare(values.at(-1))}</span>
              <span className="text-xs text-body/90 md:text-sm">
                {signal} {MARKET_ANALYTICS_COPY.signalUnit}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

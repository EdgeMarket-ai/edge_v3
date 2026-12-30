"use client";

import { useState } from "react";
import { StarIcon } from "@/components/icons";
import { PREDICTION_CATEGORIES } from "@/constants/profile";
import ProfilePanel from "./ProfilePanel";

const TONES = {
  football: { ring: "text-cat-football", dot: "bg-cat-football" },
  meme: { ring: "text-cat-meme", dot: "bg-cat-meme" },
  sports: { ring: "text-cat-sports", dot: "bg-cat-sports" },
  politics: { ring: "text-cat-politics", dot: "bg-cat-politics" },
  crypto: { ring: "text-cat-crypto", dot: "bg-cat-crypto" },
  web3: { ring: "text-cat-web3", dot: "bg-cat-web3" },
  other: { ring: "text-cat-other", dot: "bg-cat-other" },
};

// Space between two segments, in % of the ring
const GAP = 0.6;

const sumCounts = (rows) => rows.reduce((sum, { count }) => sum + count, 0);

/**
 * Donut of the predictions per category, each segment sized by its count. Pointing
 * at a segment or its row in the list shows that category in the middle.
 */
export default function PredictionsByCategory({ categories = PREDICTION_CATEGORIES, className = "" }) {
  const [activeId, setActiveId] = useState(null);
  const { rows } = categories;
  const total = sumCounts(rows);
  const active = rows.find(({ id }) => id === activeId);

  const hoverProps = (id) => ({
    onPointerEnter: () => setActiveId(id),
    onPointerLeave: () => setActiveId(null),
  });
  const fade = (id) => (active && active.id !== id ? "opacity-40" : "");

  return (
    <ProfilePanel icon={<StarIcon className="size-8" />} title={categories.title} className={className}>
      <div className="flex min-h-full items-center justify-around gap-4 sm:gap-6">
        <div className="relative size-34 shrink-0 sm:size-38 md:size-30 lg:size-38">
          <svg aria-hidden="true" viewBox="0 0 100 100" className="size-full -rotate-90">
            {rows.map(({ id, count }, index) => (
              <circle
                key={id}
                cx="50"
                cy="50"
                r="43"
                fill="none"
                stroke="currentColor"
                strokeWidth="13"
                pathLength="100"
                strokeDasharray={`${(count / total) * 100 - GAP} 100`}
                strokeDashoffset={-(sumCounts(rows.slice(0, index)) / total) * 100}
                className={`transition-opacity ${TONES[id].ring} ${fade(id)}`}
                {...hoverProps(id)}
              />
            ))}
          </svg>
          <p className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center leading-tight text-primary">
            <span className="text-2xl font-bold 2xl:text-3xl">{active?.count ?? total}</span>
            <span className="text-xs font-medium sm:text-sm">{active?.label ?? categories.totalLabel}</span>
          </p>
        </div>

        <ul className="w-full max-w-56 min-w-0 text-sm text-primary 2xl:text-base">
          {rows.map(({ id, label, count }) => (
            <li
              key={id}
              className={`flex items-center gap-2.5 leading-snug transition-opacity lg:gap-4 ${fade(id)}`}
              {...hoverProps(id)}
            >
              <span aria-hidden="true" className={`size-3.5 shrink-0 rounded-full 2xl:size-4 ${TONES[id].dot}`} />
              <span className="min-w-0 flex-1 truncate">{label}</span>
              <span className="font-semibold tabular-nums">{count}</span>
            </li>
          ))}
        </ul>
      </div>
    </ProfilePanel>
  );
}

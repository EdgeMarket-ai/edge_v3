"use client";

import { useCallback, useMemo, useState } from "react";
import SectionWrapper from "@/components/layout/SectionWrapper";
import VoteDetailsModal from "@/components/modals/VoteDetailsModal";
import { PlusIcon } from "@/components/icons";
import {
  ACTIVE_VOTES,
  ALL_COUNTRIES,
  ALL_VOTE_CATEGORIES,
  DEFAULT_VOTE_SORT,
  VOTE_CATEGORIES,
  VOTE_COPY,
  VOTE_COUNTRIES,
  VOTE_NUMBER_LOCALE,
  VOTES,
} from "@/constants/votes";
import VoteCard from "./VoteCard";
import VoteFilterBar from "./VoteFilterBar";
import VoteHeader, { CREATE_VOTE_CLASS } from "./VoteHeader";

const SORTERS = {
  trending: (a, b) => b.trend - a.trend,
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  participants: (a, b) => b.participants - a.participants,
};

function matches(vote, query) {
  if (!query) return true;
  const category = VOTE_CATEGORIES.find((item) => item.id === vote.category)?.label ?? "";
  const country = VOTE_COUNTRIES.find((item) => item.id === vote.country)?.label ?? "";
  return `${vote.question} ${category} ${country}`.toLowerCase().includes(query);
}

// The visitor's vote counted in: one more participant, and the Yes share again
function withMyVote(vote, myVote) {
  if (!myVote) return { yesShare: vote.yesShare, participants: vote.participants };
  const yes = (vote.yesShare / 100) * vote.participants + (myVote === "yes" ? 1 : 0);
  const participants = vote.participants + 1;
  return { yesShare: Math.round((yes / participants) * 100), participants };
}

/**
 * Vote page: header, filters, the active-vote count and the vote cards (three
 * columns from lg up, two from sm, one on phones). Stand-in votes are filtered
 * and sorted in the browser until the vote API takes over. A card's Details
 * opens the Vote Details modal for it.
 */
export default function VoteClient() {
  const [category, setCategory] = useState(ALL_VOTE_CATEGORIES);
  const [country, setCountry] = useState(ALL_COUNTRIES);
  const [sort, setSort] = useState(DEFAULT_VOTE_SORT);
  const [query, setQuery] = useState("");
  const [myVotes, setMyVotes] = useState({});
  const [detailsId, setDetailsId] = useState(null);

  const handleVote = useCallback(
    (id, choice) => setMyVotes((current) => ({ ...current, [id]: choice })),
    [],
  );
  const closeDetails = useCallback(() => setDetailsId(null), []);
  const detailsVote = VOTES.find((item) => item.id === detailsId);

  const search = query.trim().toLowerCase();
  const votes = useMemo(
    () =>
      VOTES.filter(
        (vote) =>
          (category === ALL_VOTE_CATEGORIES || vote.category === category) &&
          (country === ALL_COUNTRIES || vote.country === country) &&
          matches(vote, search),
      ).sort(SORTERS[sort]),
    [category, country, search, sort],
  );

  return (
    <SectionWrapper as="div" className="gap-3 md:gap-4">
      <VoteHeader />

      <VoteFilterBar
        category={category}
        onCategoryChange={setCategory}
        country={country}
        onCountryChange={setCountry}
        sort={sort}
        onSortChange={setSort}
        query={query}
        onQueryChange={setQuery}
      />

      <button type="button" className={`${CREATE_VOTE_CLASS} btn-predict h-11 text-lg font-extrabold text-on-accent md:hidden`}>
        <PlusIcon size={20} className="shrink-0" />
        {VOTE_COPY.createLabel}
      </button>

      <p className="text-sm font-semibold text-primary md:text-base">
        <span className="text-success md:text-primary">{VOTE_COPY.activeLabel}</span>{" "}
        {ACTIVE_VOTES.toLocaleString(VOTE_NUMBER_LOCALE)}
      </p>

      {votes.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {votes.map((vote) => (
            <VoteCard
              key={vote.id}
              vote={vote}
              myVote={myVotes[vote.id]}
              {...withMyVote(vote, myVotes[vote.id])}
              onVote={handleVote}
              onDetails={setDetailsId}
            />
          ))}
        </div>
      ) : (
        <p className="py-10 text-center text-body/80">{VOTE_COPY.emptyMessage}</p>
      )}

      {detailsVote ? (
        <VoteDetailsModal
          vote={detailsVote}
          myVote={myVotes[detailsVote.id]}
          {...withMyVote(detailsVote, myVotes[detailsVote.id])}
          onVote={handleVote}
          onClose={closeDetails}
          onSelectVote={setDetailsId}
        />
      ) : null}
    </SectionWrapper>
  );
}

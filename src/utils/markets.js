import { CATEGORIES } from "@/constants/categories";

export const MARKET_SORTERS = {
  "ending-soon": (a, b) => a.endsAt.localeCompare(b.endsAt),
  "most-participants": (a, b) => b.participants - a.participants,
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
};

export function matchesMarketQuery(market, query) {
  if (!query) return true;
  const categoryLabel = CATEGORIES.find((c) => c.id === market.category)?.label ?? "";
  return [market.title, market.question, categoryLabel, ...market.options.map((o) => o.label)].some(
    (text) => text.toLowerCase().includes(query),
  );
}

export function shuffleIds(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

import { CoinIcon, CpuIcon, GraduationCapIcon, HeartIcon, LeafIcon, SproutIcon } from "@/components/icons";
import { VOTE_CATEGORIES, VOTE_COUNTRIES } from "@/constants/votes";

// Shared by the vote cards and the Vote Details modal

// Keys are the `icon`s of VOTE_CATEGORIES (constants/votes.js)
const CATEGORY_ICONS = { leaf: LeafIcon, sprout: SproutIcon, heart: HeartIcon, cap: GraduationCapIcon, coin: CoinIcon, cpu: CpuIcon };

/** A vote's category (with its `Icon`) and country. */
export function voteMeta(vote) {
  const category = VOTE_CATEGORIES.find((item) => item.id === vote.category);
  const country = VOTE_COUNTRIES.find((item) => item.id === vote.country);
  return { category, country, CategoryIcon: CATEGORY_ICONS[category.icon] };
}

// Green up to the Yes share, a short gold blend, then red for No
export function barBackground(yes) {
  if (yes >= 100) return "var(--color-vote-green)";
  if (yes <= 0) return "var(--color-vote-no-border)";
  return `linear-gradient(90deg, var(--color-vote-green) 0%, var(--color-vote-green) ${Math.max(yes - 6, 0)}%, var(--color-gold) ${yes}%, var(--color-vote-no-border) ${Math.min(yes + 6, 100)}%, var(--color-vote-no-border) 100%)`;
}

/** Share links that post the vote's question on X or Telegram. */
export function shareLinks(question) {
  const text = encodeURIComponent(question);
  return { x: `https://x.com/intent/post?text=${text}`, telegram: `https://t.me/share/url?text=${text}` };
}

// Every card in the Vote Details modal: one frame, the same padding on all sides
export const DETAIL_CARD = "card-neon-blue rounded-[20px] border-2 border-menu-line p-3 md:p-4";

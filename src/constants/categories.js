export const ALL_CATEGORIES = "all";

export const CATEGORIES = [
  { id: "crypto", label: "Crypto", image: "/images/categories/crypto.png", variant: "crypto" },
  { id: "sports", label: "Sports", image: "/images/categories/sports.png", variant: "sports" },
  { id: "politics", label: "Politics", image: "/images/categories/politics.png", variant: "politics" },
  { id: "ai-tech", label: "AI & Tech", image: "/images/categories/ai-tech.png", variant: "ai" },
  {
    id: "entertainment",
    label: "Entertainment",
    image: "/images/categories/entertainment.png",
    variant: "entertainment",
  },
];

export const CATEGORY_FILTER_OPTIONS = [
  { id: ALL_CATEGORIES, label: "All categories" },
  ...CATEGORIES,
];

// Duplicate items so Swiper loop mode has enough slides when 5 tiles are visible.
export const CATEGORY_CAROUSEL_ITEMS = [
  ...CATEGORIES.map((item) => ({ ...item, slideKey: `${item.id}-a` })),
  ...CATEGORIES.map((item) => ({ ...item, slideKey: `${item.id}-b` })),
];

// Neon outline = light stroke + coloured glow via layered box-shadows.
export const CATEGORY_VARIANT_STYLES = {
  crypto: {
    wrapper: "",
    neon: "border-[2.8px] border-crypto-border shadow-[0_0_8px_1px_var(--color-crypto-glow),0_0_22px_3px_var(--color-crypto-bloom),inset_0_0_10px_1px_var(--color-crypto-halo)]",
  },
  sports: {
    wrapper: "bg-category-tile",
    neon: "border-[2.5px] border-sports-border shadow-[0_0_6px_1px_var(--color-sports-glow),0_0_20px_2px_rgba(11,200,246,0.55),inset_0_0_8px_1px_rgba(11,200,246,0.5)]",
  },
  politics: {
    wrapper: "bg-category-tile",
    neon: "border-[2.5px] border-politics-border shadow-[0_0_6px_1px_var(--color-politics-glow),0_0_20px_2px_rgba(30,88,255,0.6),inset_0_0_8px_1px_rgba(30,88,255,0.5)]",
  },
  ai: {
    wrapper: "bg-category-tile",
    neon: "border-[2.5px] border-ai-border shadow-[0_0_6px_1px_var(--color-ai-glow),0_0_20px_2px_rgba(20,141,255,0.58),inset_0_0_8px_1px_rgba(20,141,255,0.5)]",
  },
  entertainment: {
    wrapper: "bg-category-tile",
    neon: "border-[2.5px] border-entertainment-border shadow-[0_0_6px_1px_var(--color-entertainment-glow),0_0_20px_2px_rgba(147,40,255,0.6),inset_0_0_8px_1px_rgba(147,40,255,0.5)]",
  },
};

export const CATEGORY_SWIPER_BREAKPOINTS = {
  480: { slidesPerView: 2, spaceBetween: 14 },
  768: { slidesPerView: 3, spaceBetween: 16 },
  1100: { slidesPerView: 4, spaceBetween: 18 },
  1400: { slidesPerView: 5, spaceBetween: 20 },
};

export const MARKETS_HERO_COPY = {
  title: "Markets",
  subtitle: "Explore prediction markets on real world events, crypto, sports and more.",
  // Below md (mobile design): badge above the title and a shorter subtitle
  badge: "Free to predict · Earn SIGNAL",
  mobileSubtitle: "Predict real-world events. Earn SIGNAL.",
};

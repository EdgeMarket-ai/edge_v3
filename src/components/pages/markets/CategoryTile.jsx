import Image from "next/image";
import { CATEGORY_VARIANT_STYLES } from "@/constants/categories";

/**
 * One category tile: photo, neon outline and label. `compact` is the small tile
 * used in the row of four below md; otherwise it's the desktop carousel tile.
 */
export default function CategoryTile({ category, selected, onClick, compact = false }) {
  const style = CATEGORY_VARIANT_STYLES[category.variant];

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`@container group relative block w-full cursor-pointer text-left transition-transform duration-200 hover:-translate-y-0.5 ${
        compact ? "aspect-[17/10] rounded-xl" : "aspect-[265/140] rounded-[18px] 2xl:rounded-[22px]"
      } ${style.wrapper} ${selected ? "ring-2 ring-yellow ring-offset-2 ring-offset-page" : ""}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[inherit]">
        <Image
          src={category.image}
          alt=""
          fill
          sizes={compact ? "(max-width: 640px) 25vw, 140px" : "(max-width: 1100px) 33vw, 270px"}
          className={`object-cover transition-transform duration-300 group-hover:scale-105 ${
            category.variant === "crypto" ? "" : "scale-[1.03]"
          }`}
        />
        {category.variant !== "crypto" ? (
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-transparent from-60% to-[#00030b7d]" />
        ) : null}
      </div>

      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-[inherit] border-solid ${style.neon}`}
      />

      <span
        className={`pointer-events-none absolute inset-x-1.5 text-center font-extrabold leading-none whitespace-nowrap text-white [text-shadow:0_2px_4.5px_#000,0_5px_4.4px_#000] ${
          compact ? "bottom-[10%] text-sm" : "bottom-[8%] text-lg sm:text-xl 2xl:text-26"
        }`}
        // Small tiles: long labels ("Entertainment") shrink to fit the tile
        // (cqw = 1% of the tile's width), short ones stay at text-sm.
        style={
          compact
            ? {
                fontSize: `min(var(--text-sm), ${(85 / (0.58 * category.label.length)).toFixed(2)}cqw)`,
              }
            : undefined
        }
      >
        {category.label}
      </span>
    </button>
  );
}

"use client";

import { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { ChevronIcon } from "@/components/svg";
import { ALL_CATEGORIES, CATEGORIES } from "@/constants/categories";

// Each category appears twice so Swiper's loop has enough slides when all 5 are visible.
const CAROUSEL_ITEMS = [
  ...CATEGORIES.map((item) => ({ ...item, slideKey: `${item.id}-a` })),
  ...CATEGORIES.map((item) => ({ ...item, slideKey: `${item.id}-b` })),
];

// Neon outline = light stroke + coloured glow. The glow is layered box-shadows
// rather than CSS blur() filters, which caused Chrome to dim behind the Swiper.
const VARIANT_STYLES = {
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

const arrowButton =
  "flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-[1.8px] border-arrow-border bg-category-nav shadow-[0_0_11px_0_#377cf0ba] transition hover:scale-105 active:scale-95 2xl:size-[47px]";

export default function MarketsHero({ selectedCategory, onSelectCategory }) {
  const swiperRef = useRef(null);

  return (
    <section className="flex flex-col gap-4 sm:gap-[22px]">
      <div className="flex flex-col gap-1 text-primary">
        <h1 className="text-4xl font-bold italic leading-tight tracking-[-0.03em] sm:text-5xl 2xl:text-58px">
          Markets
        </h1>
        <p className="text-base leading-normal [text-shadow:0_1px_4px_#000000db] light:[text-shadow:none] sm:text-lg 2xl:text-22px">
          Explore prediction markets on real world events, crypto, sports and more.
        </p>
      </div>

      <div className="flex items-center gap-1 sm:gap-2 2xl:gap-3">
        <button
          type="button"
          aria-label="Previous categories"
          onClick={() => swiperRef.current?.slidePrev()}
          className={arrowButton}
        >
          <ChevronIcon direction="left" size={18} className="text-chevron 2xl:size-6" />
        </button>

        <div className="min-w-0 flex-1">
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            loop
            grabCursor
            spaceBetween={12}
            slidesPerView={1.5}
            breakpoints={{
              480: { slidesPerView: 2, spaceBetween: 14 },
              768: { slidesPerView: 3, spaceBetween: 16 },
              1100: { slidesPerView: 4, spaceBetween: 18 },
              1400: { slidesPerView: 5, spaceBetween: 20 },
            }}
            className="!-my-7 !px-7 !py-7"
          >
            {CAROUSEL_ITEMS.map((category) => {
              const style = VARIANT_STYLES[category.variant];
              const isSelected = selectedCategory === category.id;

              return (
                <SwiperSlide key={category.slideKey}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelectCategory(isSelected ? ALL_CATEGORIES : category.id)}
                    className={`group relative block aspect-[270/122] w-full cursor-pointer rounded-[18px] text-left transition-transform duration-200 hover:-translate-y-0.5 2xl:rounded-[22px] ${style.wrapper
                      } ${isSelected ? "ring-2 ring-yellow ring-offset-2 ring-offset-page" : ""}`}
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-[inherit]">
                      <Image
                        src={category.image}
                        alt=""
                        fill
                        sizes="(max-width: 480px) 60vw, (max-width: 1100px) 33vw, 270px"
                        className={`object-cover transition-transform duration-300 group-hover:scale-105 ${category.variant === "crypto" ? "" : "scale-[1.03]"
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

                    <span className="pointer-events-none absolute inset-x-1.5 bottom-[8%] text-center text-lg font-extrabold leading-none text-white [text-shadow:0_2px_4.5px_#000,0_5px_4.4px_#000] sm:text-xl 2xl:text-26px">
                      {category.label}
                    </span>
                  </button>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>

        <button
          type="button"
          aria-label="Next categories"
          onClick={() => swiperRef.current?.slideNext()}
          className={arrowButton}
        >
          <ChevronIcon direction="right" size={18} className="text-chevron 2xl:size-6" />
        </button>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { ChevronIcon } from "@/components/icons";
import {
  ALL_CATEGORIES,
  CATEGORIES,
  CATEGORY_CAROUSEL_ITEMS,
  CATEGORY_SWIPER_BREAKPOINTS,
  MARKETS_HERO_COPY,
} from "@/constants/categories";
import { MEDIA_QUERIES } from "@/constants/config";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import CategoryTile from "./CategoryTile";

export default function MarketsHero({ selectedCategory, onSelectCategory }) {
  const swiperRef = useRef(null);
  const isMdUp = useMediaQuery(MEDIA_QUERIES.mdUp);

  const renderTile = (category, compact) => {
    const isSelected = selectedCategory === category.id;
    return (
      <CategoryTile
        category={category}
        compact={compact}
        selected={isSelected}
        onClick={() => onSelectCategory(isSelected ? ALL_CATEGORIES : category.id)}
      />
    );
  };

  return (
    <section className="flex flex-col gap-4 sm:gap-[22px]">
      <div className="flex flex-col gap-1 text-primary">
        <p className="pill-blue mb-1 flex h-6 items-center self-start rounded-full border border-blue px-3 text-xs font-medium tracking-wide text-blue uppercase md:hidden">
          {MARKETS_HERO_COPY.badge}
        </p>
        <h1 className="text-3xl font-bold italic leading-tight tracking-[-0.03em] sm:text-5xl 2xl:text-58">
          {MARKETS_HERO_COPY.title}
        </h1>
        <p className="text-sm font-medium italic leading-normal [text-shadow:0_1px_4px_#000000db] light:[text-shadow:none] md:hidden">
          {MARKETS_HERO_COPY.mobileSubtitle}
        </p>
        <p className="hidden text-base leading-normal [text-shadow:0_1px_4px_#000000db] light:[text-shadow:none] sm:text-lg md:block 2xl:text-22">
          {MARKETS_HERO_COPY.subtitle}
        </p>
      </div>

      {isMdUp ? (
        <div className="flex items-center gap-1 sm:gap-2 2xl:gap-3">
          <button
            type="button"
            aria-label="Previous categories"
            onClick={() => swiperRef.current?.slidePrev()}
            className="carousel-arrow-btn"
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
              breakpoints={CATEGORY_SWIPER_BREAKPOINTS}
              watchSlidesProgress
              className="carousel-hide-peek !-my-7 !px-7 !py-7"
            >
              {CATEGORY_CAROUSEL_ITEMS.map((category) => (
                <SwiperSlide key={category.slideKey}>{renderTile(category, false)}</SwiperSlide>
              ))}
            </Swiper>
          </div>

          <button
            type="button"
            aria-label="Next categories"
            onClick={() => swiperRef.current?.slideNext()}
            className="carousel-arrow-btn"
          >
            <ChevronIcon direction="right" size={18} className="text-chevron 2xl:size-6" />
          </button>
        </div>
      ) : (
        // Below md: keep SectionWrapper's horizontal page padding intact so tiles
        // stay framed inside the viewport instead of clipping at the screen edge.
        <div className="no-scrollbar -my-4 grid auto-cols-[calc((100%-2.25rem)/4)] grid-flow-col gap-2 overflow-x-auto scroll-px-1.5 px-1.5 py-4 snap-x snap-mandatory">
          {CATEGORIES.map((category) => (
            <div key={category.id} className="snap-start">
              {renderTile(category, true)}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

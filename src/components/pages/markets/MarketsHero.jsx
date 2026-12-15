"use client";

import { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { ChevronIcon } from "@/components/icons";
import {
  ALL_CATEGORIES,
  CATEGORY_CAROUSEL_ITEMS,
  CATEGORY_SWIPER_BREAKPOINTS,
  CATEGORY_VARIANT_STYLES,
  MARKETS_HERO_COPY,
} from "@/constants/categories";

export default function MarketsHero({ selectedCategory, onSelectCategory }) {
  const swiperRef = useRef(null);

  return (
    <section className="flex flex-col gap-4 sm:gap-[22px]">
      <div className="flex flex-col gap-1 text-primary">
        <h1 className="text-4xl font-bold italic leading-tight tracking-[-0.03em] sm:text-5xl 2xl:text-58">
          {MARKETS_HERO_COPY.title}
        </h1>
        <p className="text-base leading-normal [text-shadow:0_1px_4px_#000000db] light:[text-shadow:none] sm:text-lg 2xl:text-22">
          {MARKETS_HERO_COPY.subtitle}
        </p>
      </div>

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
            className="!-my-7 !px-7 !py-7"
          >
            {CATEGORY_CAROUSEL_ITEMS.map((category) => {
              const style = CATEGORY_VARIANT_STYLES[category.variant];
              const isSelected = selectedCategory === category.id;

              return (
                <SwiperSlide key={category.slideKey}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelectCategory(isSelected ? ALL_CATEGORIES : category.id)}
                    className={`group relative block aspect-[265/140] w-full cursor-pointer rounded-[18px] text-left transition-transform duration-200 hover:-translate-y-0.5 2xl:rounded-[22px] ${style.wrapper} ${
                      isSelected ? "ring-2 ring-yellow ring-offset-2 ring-offset-page" : ""
                    }`}
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-[inherit]">
                      <Image
                        src={category.image}
                        alt=""
                        fill
                        sizes="(max-width: 480px) 60vw, (max-width: 1100px) 33vw, 270px"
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

                    <span className="pointer-events-none absolute inset-x-1.5 bottom-[8%] text-center text-lg font-extrabold leading-none text-white [text-shadow:0_2px_4.5px_#000,0_5px_4.4px_#000] sm:text-xl 2xl:text-26">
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
          className="carousel-arrow-btn"
        >
          <ChevronIcon direction="right" size={18} className="text-chevron 2xl:size-6" />
        </button>
      </div>
    </section>
  );
}

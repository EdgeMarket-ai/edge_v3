"use client";

import { useId, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import { ChevronIcon } from "@/components/icons";
import { MEDIA_QUERIES } from "@/constants/config";
import { MARKET_CAROUSEL_BREAKPOINTS, MARKET_SWIPER_PAGINATION } from "@/constants/markets";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import MarketCard from "./MarketCard";

function Arrow({ direction, disabled, onClick, className = "" }) {
  return (
    <button
      type="button"
      aria-label={direction === "left" ? "Previous markets" : "Next markets"}
      disabled={disabled}
      onClick={onClick}
      className={`carousel-arrow-btn ${className}`}
    >
      <ChevronIcon direction={direction} size={18} className="text-chevron 2xl:size-6" />
    </button>
  );
}

export default function MarketCarousel({ markets }) {
  const swiperRef = useRef(null);
  // Swiper finds the dots container by selector; a unique class keeps carousels apart.
  const paginationClass = `market-pagination-${useId().replace(/[^\w-]/g, "")}`;
  const [edges, setEdges] = useState({ start: true, end: true });
  const updateEdges = (swiper) => setEdges({ start: swiper.isBeginning, end: swiper.isEnd });

  const isMdUp = useMediaQuery(MEDIA_QUERIES.mdUp);

  const prev = () => swiperRef.current?.slidePrev();
  const next = () => swiperRef.current?.slideNext();

  // Below md: no carousel, the cards stack down the page.
  if (!isMdUp) {
    return (
      <section aria-label="Markets" className="flex flex-col gap-5">
        {markets.map((market, index) => (
          <MarketCard key={market.id} market={market} eager={index === 0} compact />
        ))}
      </section>
    );
  }

  return (
    <section aria-label="Markets" className="flex flex-col gap-3">
      <div className="flex items-center gap-1 sm:gap-2 2xl:gap-3">
        <Arrow direction="left" disabled={edges.start} onClick={prev} />

        <div className="min-w-0 flex-1">
          <Swiper
            modules={[Pagination]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              updateEdges(swiper);
            }}
            onProgress={updateEdges}
            pagination={{
              el: `.${paginationClass}`,
              clickable: true,
              bulletClass: MARKET_SWIPER_PAGINATION.bulletClass,
              bulletActiveClass: MARKET_SWIPER_PAGINATION.bulletActiveClass,
            }}
            spaceBetween={14}
            slidesPerView={1}
            breakpoints={MARKET_CAROUSEL_BREAKPOINTS}
            watchSlidesProgress
            className="carousel-hide-peek !-my-5 !px-5 !py-6"
          >
            {markets.map((market, index) => (
              <SwiperSlide key={market.id} className="!h-auto">
                {/* The first three cards are above the fold on desktop */}
                <MarketCard market={market} eager={index < 3} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <Arrow direction="right" disabled={edges.end} onClick={next} />
      </div>

      <div className="flex items-center justify-center">
        <div className={`${paginationClass} flex items-center gap-3`} />
      </div>
    </section>
  );
}

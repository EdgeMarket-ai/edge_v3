"use client";

import { useId, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import { ChevronIcon } from "@/components/icons";
import { MARKET_CAROUSEL_BREAKPOINTS, MARKET_SWIPER_PAGINATION } from "@/constants/markets";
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

  const prev = () => swiperRef.current?.slidePrev();
  const next = () => swiperRef.current?.slideNext();

  return (
    <section aria-label="Markets" className="flex flex-col gap-3">
      <div className="flex items-center gap-1 sm:gap-2 2xl:gap-3">
        {/* Side arrows from md up; on phones they sit next to the dots instead */}
        <Arrow direction="left" disabled={edges.start} onClick={prev} className="hidden md:flex" />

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
            className="!-my-5 !px-5 !py-6"
          >
            {markets.map((market, index) => (
              <SwiperSlide key={market.id} className="!h-auto">
                {/* The first three cards are above the fold on desktop */}
                <MarketCard market={market} eager={index < 3} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <Arrow direction="right" disabled={edges.end} onClick={next} className="hidden md:flex" />
      </div>

      <div className="flex items-center justify-center gap-4">
        <Arrow direction="left" disabled={edges.start} onClick={prev} className="md:hidden" />
        <div className={`${paginationClass} flex items-center gap-3`} />
        <Arrow direction="right" disabled={edges.end} onClick={next} className="md:hidden" />
      </div>
    </section>
  );
}

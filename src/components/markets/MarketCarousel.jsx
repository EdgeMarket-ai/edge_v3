"use client";

import { useId, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import { ChevronIcon } from "@/components/svg";
import MarketCard from "./MarketCard";

const arrowButton =
  "flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-[1.8px] border-arrow-border bg-category-nav shadow-[0_0_11px_0_#377cf0ba] transition hover:scale-105 active:scale-95 disabled:cursor-default disabled:opacity-40 disabled:hover:scale-100 2xl:size-[47px]";

function Arrow({ direction, disabled, onClick, className = "" }) {
  return (
    <button
      type="button"
      aria-label={direction === "left" ? "Previous markets" : "Next markets"}
      disabled={disabled}
      onClick={onClick}
      className={`${arrowButton} ${className}`}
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
              bulletClass: "market-dot",
              bulletActiveClass: "market-dot-active",
            }}
            spaceBetween={14}
            slidesPerView={1}
            breakpoints={{
              560: { slidesPerView: 1.25, spaceBetween: 16 },
              768: { slidesPerView: 1.5, spaceBetween: 18 },
              1024: { slidesPerView: 2, spaceBetween: 20 },
              1360: { slidesPerView: 3, spaceBetween: 20 },
            }}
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

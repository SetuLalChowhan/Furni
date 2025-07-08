"use client";

import React, { useRef, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, FreeMode } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/free-mode";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { productFilters } from "@/utils/data";

const ProductFilters = () => {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  useEffect(() => {
    if (swiperInstance) {
      // Update button visibility on init
      setIsBeginning(swiperInstance.isBeginning);
      setIsEnd(swiperInstance.isEnd);

      // Update on resize or update
      swiperInstance.on("slideChange", () => {
        setIsBeginning(swiperInstance.isBeginning);
        setIsEnd(swiperInstance.isEnd);
      });

      swiperInstance.on("resize", () => {
        setIsBeginning(swiperInstance.isBeginning);
        setIsEnd(swiperInstance.isEnd);
      });
    }
  }, [swiperInstance]);

  return (
    <div className="relative max-w-[900px] mx-auto w-full">
      {/* Left Arrow */}
      <button
        ref={prevRef}
        aria-label="Previous"
        className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full shadow-md p-2 hover:bg-gray-100 transition-all duration-200 ${
          isBeginning ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <ChevronLeft className="w-5 h-5 text-black" />
      </button>

      {/* Right Arrow */}
      <button
        ref={nextRef}
        aria-label="Next"
        className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full shadow-md p-2 hover:bg-gray-100 transition-all duration-200 ${
          isEnd ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <ChevronRight className="w-5 h-5 text-black" />
      </button>

      <Swiper
        spaceBetween={12}
        slidesPerView="auto"
        freeMode={{
          enabled: true,
          sticky: false,
          momentumBounce: true,
        }}
        speed={600}
        onSwiper={(swiper) => {
          setSwiperInstance(swiper);
          if (prevRef.current && nextRef.current) {
            // @ts-ignore
            swiper.params.navigation.prevEl = prevRef.current;
            // @ts-ignore
            swiper.params.navigation.nextEl = nextRef.current;
            swiper.navigation.init();
            swiper.navigation.update();
          }
        }}
        modules={[Navigation, FreeMode]}
        grabCursor={true}
        resistance={true}
        resistanceRatio={0.85}
        touchReleaseOnEdges={true}
        watchSlidesProgress={true}
      >
        {productFilters?.map((item, index) => (
          <SwiperSlide key={index} className="!w-auto">
            <button className="px-6 py-3 rounded-full border border-[#1F1F1F] text-sm font-medium text-center whitespace-nowrap transition-all duration-300 hover:bg-[#1F1F1F] hover:text-white">
              {item.label}
            </button>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ProductFilters;

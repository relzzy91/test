"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import banners from "@/db/banners";

const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    if (isTransitioning) return;

    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev + 1) % banners.length);

    setTimeout(() => {
      setIsTransitioning(false);
    }, 700);
  };

  const prevSlide = () => {
    if (isTransitioning) return;

    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);

    setTimeout(() => {
      setIsTransitioning(false);
    }, 700);
  };

  return (
    <section className="mt-16 relative h-[300px] sm:h-[400px] lg:h-[500px] overflow-hidden bg-muted">
      <div className="relative h-full">
        {banners.map((banner, index) => {
          const isActive = index === currentSlide;
          const isPrev =
            index === (currentSlide - 1 + banners.length) % banners.length;
          const isNext = index === (currentSlide + 1) % banners.length;

          return (
            <div
              key={index}
              className={`absolute inset-0 transition-transform duration-700 ease-in-out ${
                isActive
                  ? "translate-x-0 opacity-100 z-10"
                  : isPrev
                  ? "-translate-x-full opacity-0 z-0"
                  : isNext
                  ? "translate-x-full opacity-0 z-0"
                  : "opacity-0 z-0"
              }`}
              style={{
                transition:
                  "transform 0.7s ease-in-out, opacity 0.7s ease-in-out",
                backgroundColor: "black",
              }}
            >
              <Image
                src={banner.image}
                alt={banner.title}
                fill
                className="object-cover"
                priority={index === 0}
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="text-center text-white px-4">
                  <h1 className="text-3xl sm:text-5xl font-bold mb-2 sm:mb-4 text-balance">
                    {banner.title}
                  </h1>
                  <p className="text-lg sm:text-xl text-gray-100">
                    {banner.subtitle}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <button
        onClick={prevSlide}
        className="hidden md:block absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-primary/30 hover:bg-primary/50 text-white p-2 rounded-full transition duration-300 cursor-pointer"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="hidden md:block absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-primary/30 hover:bg-primary/50 text-white p-2 rounded-full transition duration-300 cursor-pointer"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>
    </section>
  );
};

export default HeroBanner;

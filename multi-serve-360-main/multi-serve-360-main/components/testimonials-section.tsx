"use client";

import { useState, useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import testimonials from "@/db/testimonials";

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  const autoSlideRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setItemsPerView(1);
      else if (window.innerWidth < 1024) setItemsPerView(2);
      else setItemsPerView(3);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const startAutoSlide = () => {
      autoSlideRef.current = setInterval(() => {
        setCurrentIndex(
          (prev) => (prev + 1) % Math.ceil(testimonials.length / itemsPerView)
        );
      }, 5000);
    };

    startAutoSlide();

    return () => {
      if (autoSlideRef.current) {
        clearInterval(autoSlideRef.current);
      }
    };
  }, [itemsPerView]);

  const nextSlide = () => {
    if (autoSlideRef.current) clearInterval(autoSlideRef.current);
    setCurrentIndex(
      (prev) => (prev + 1) % Math.ceil(testimonials.length / itemsPerView)
    );
  };

  const prevSlide = () => {
    if (autoSlideRef.current) clearInterval(autoSlideRef.current);
    setCurrentIndex(
      (prev) =>
        (prev - 1 + Math.ceil(testimonials.length / itemsPerView)) %
        Math.ceil(testimonials.length / itemsPerView)
    );
  };

  const goToSlide = (index: number) => {
    if (autoSlideRef.current) clearInterval(autoSlideRef.current);
    setCurrentIndex(index);
  };

  const totalSlides = Math.ceil(testimonials.length / itemsPerView);

  return (
    <section
      id="testimonials"
      className="py-16 px-4 sm:px-6 lg:px-8 bg-background"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
            What Our Clients Say
          </h2>
        </div>

        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(calc(-${
                  currentIndex * (100 / itemsPerView)
                }%))`,
              }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`shrink-0 px-3 ${
                    itemsPerView === 1
                      ? "w-full"
                      : itemsPerView === 2
                      ? "w-1/2"
                      : "w-1/3"
                  }`}
                >
                  <Card className="h-full p-6 border border-border bg-card hover:bg-card/50 transition-colors duration-300">
                    {/* Star Rating */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className={
                            i < testimonial.rating
                              ? "fill-amber-400 text-amber-400"
                              : "text-border"
                          }
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    <p className="text-foreground/80 text-sm leading-relaxed mb-6 line-clamp-4">
                      {testimonial.content}
                    </p>

                    <div>
                      <p className="font-semibold text-foreground text-sm">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-foreground/50 mt-1">
                        {testimonial.role} • {testimonial.company}
                      </p>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
          {totalSlides > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 sm:-translate-x-8 lg:-translate-x-12 p-2 rounded-lg bg-primary/30 hover:bg-primary/50 border border-primary/30 cursor-pointer text-foreground transition-colors z-10 hidden sm:flex items-center justify-center"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 sm:translate-x-8 lg:translate-x-12 p-2 rounded-lg bg-primary/30 hover:bg-primary/50 border text-foreground border-primary/30 cursor-pointer transition-colors z-10 hidden sm:flex items-center justify-center"
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </>
          )}

          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex
                    ? "bg-primary w-2.5 h-2.5"
                    : "bg-border w-2 h-2 hover:bg-border/70"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
                aria-current={index === currentIndex}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

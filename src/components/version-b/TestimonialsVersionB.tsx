"use client";

import React, { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { siteContent } from "@/data/content";

export const TestimonialsVersionB: React.FC = () => {
  const reviews = siteContent.testimonials;
  const [perView, setPerView] = useState(3);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const updatePerView = () => {
      const width = window.innerWidth;
      const nextPerView = width >= 1024 ? 3 : width >= 640 ? 2 : 1;
      setPerView(nextPerView);
      const nextMaxSlide = Math.max(0, reviews.length - nextPerView);
      setActiveSlide((prev) => Math.min(prev, nextMaxSlide));
    };

    updatePerView();
    window.addEventListener("resize", updatePerView);
    return () => window.removeEventListener("resize", updatePerView);
  }, [reviews.length]);

  const totalSlides = Math.max(1, reviews.length - perView + 1);

  useEffect(() => {
    if (isPaused || totalSlides <= 1) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const delta = e.changedTouches[0].clientX - touchStartX.current;
      if (delta < -40) {
        setActiveSlide((prev) => (prev + 1) % totalSlides);
      } else if (delta > 40) {
        setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
      }
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  return (
    <section id="testimonials" className="py-14 lg:py-18 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Header */}
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
              Customer Reviews
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
                5.0-Star Word of Mouth
              </h2>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-full">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>5.0 from {reviews.length} recent hauls</span>
              </span>
            </div>
          </div>
        </Reveal>

        {/* Auto-Scrolling Carousel (No Scrollbar Below) */}
        <Reveal delay={100}>
          <div
            onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="-mx-2.5 overflow-hidden"
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${activeSlide * (100 / perView)}%)`,
            }}
          >
            {reviews.map((review) => (
              <div
                key={review.id}
                className="px-2.5 shrink-0"
                style={{ width: `${100 / perView}%` }}
              >
                <article className="h-full rounded-2xl bg-slate-50 border border-slate-200 p-5 flex flex-col justify-between gap-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300">
                  <div className="space-y-3">
                    {/* Stars + Client Name */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                          />
                        ))}
                      </div>
                      <span className="text-xs font-bold text-slate-900">
                        {review.client}
                      </span>
                    </div>

                    {/* Concise Cargo + Route */}
                    <div className="text-xs font-semibold text-slate-800 border-b border-slate-200/80 pb-2.5">
                      <div>{review.cargo}</div>
                      <div className="text-[11px] font-normal text-slate-500 mt-0.5">
                        {review.route}
                      </div>
                    </div>

                    {/* Quote */}
                    <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                </article>
              </div>
            ))}
          </div>
          </div>
        </Reveal>

        {/* Dot Indicators */}
        {totalSlides > 1 && (
          <div
            className="mt-6 flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Review slides"
          >
            {Array.from({ length: totalSlides }).map((_, idx) => {
              const isActive = idx === activeSlide;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show review slide ${idx + 1}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "w-7 bg-slate-900"
                      : "w-2.5 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

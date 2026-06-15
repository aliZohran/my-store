"use client";

import { ChevronRight, ChevronLeft } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { slides } from "@/data/slides";


export default function HeroSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const goToPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const goToNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const goToIndex = useCallback(
    (i: number) => emblaApi?.scrollTo(i),
    [emblaApi]
  );

  // Keep dot indicator in sync
  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  // Auto-advance every 5 s
  useEffect(() => {
    if (!emblaApi) return;
    const id = setInterval(() => emblaApi.scrollNext(), 5000);
    return () => clearInterval(id);
  }, [emblaApi]);

  return (
    <div className="relative group">
      {/* ── Embla viewport ── */}
      <div
        className="overflow-hidden rounded-xl ring-1 ring-border shadow-md"
        ref={emblaRef}
      >
        <div className="flex touch-pan-y">
          {slides.map((slide, i) => (
            <div key={i} className="relative min-w-full">
              <img
                src={slide.src}
                alt={slide.alt}
                className="w-full h-[280px] sm:h-[360px] md:h-[420px] object-cover"
                loading={i === 0 ? "eager" : "lazy"}
                draggable={false}
              />
              {/*
                Gradient overlay — uses CSS vars so it adapts to dark mode:
                in dark mode --background is warm charcoal, blending the edge naturally
              */}
              <div className="absolute inset-0 bg-gradient-to-r from-background/30 via-transparent to-transparent pointer-events-none" />
            </div>
          ))}
        </div>
      </div>

      {/* ── Prev button ──
          bg-card/90  = white/90 in light, warm-gray-900/90 in dark  (via CSS var)
          text uses foreground token — always readable in both modes
          ring-border keeps the outline on the theme
      */}
      <button
        onClick={goToPrev}
        aria-label="Previous slide"
        className="
          absolute left-3 top-1/2 -translate-y-1/2
          flex items-center justify-center
          w-9 h-9 rounded-full
          bg-card/90 backdrop-blur-sm
          text-foreground
          ring-1 ring-border
          shadow-md
          opacity-0 group-hover:opacity-100
          -translate-x-1 group-hover:translate-x-0
          transition-all duration-200
          hover:bg-primary hover:text-primary-foreground hover:ring-primary
          active:scale-95
        "
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* ── Next button ── */}
      <button
        onClick={goToNext}
        aria-label="Next slide"
        className="
          absolute right-3 top-1/2 -translate-y-1/2
          flex items-center justify-center
          w-9 h-9 rounded-full
          bg-card/90 backdrop-blur-sm
          text-foreground
          ring-1 ring-border
          shadow-md
          opacity-0 group-hover:opacity-100
          translate-x-1 group-hover:translate-x-0
          transition-all duration-200
          hover:bg-primary hover:text-primary-foreground hover:ring-primary
          active:scale-95
        "
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* ── Dot indicators ──
          Active dot: bg-primary (indigo in light, indigo-400 in dark)
          Inactive dot: bg-card/70 with ring-border
      */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goToIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`
              rounded-full transition-all duration-300
              ${
                i === selectedIndex
                  ? "w-6 h-2 bg-primary shadow-sm"
                  : "w-2 h-2 bg-card/80 ring-1 ring-border hover:bg-muted"
              }
            `}
          />
        ))}
      </div>
    </div>
  );
}
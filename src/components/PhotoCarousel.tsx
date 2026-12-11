"use client";

import { useState, useEffect } from "react";

const photos = [
  { src: "/photos/food-6.jpg", alt: "A table spread with hot stone bibimbap, bulgogi and side dishes" },
  { src: "/photos/food-4.jpg", alt: "Breaded pork katsu served with rice and small Korean side dishes" },
  { src: "/photos/food-5.jpg", alt: "Curry katsu with rice in a hot stone bowl, topped with a green pepper" },
  { src: "/photos/food-3.jpg", alt: "A plate of steamed pork dumplings" },
];

export default function PhotoCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);       // hover / keyboard focus (temporary)
  const [stopped, setStopped] = useState(false);       // the visitor pressed Pause (stays stopped)

  useEffect(() => {
    // Visitors who asked for reduced motion never get an auto-advancing slideshow.
    if (paused || stopped || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setCurrent((c) => (c + 1) % photos.length), 3800);
    return () => clearInterval(id);
  }, [paused, stopped]);

  return (
    <div
      className="relative rounded-2xl overflow-hidden bg-ink min-h-[280px] sm:min-h-[460px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setStopped(true)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Food photos"
    >
      {photos.map((photo, i) => (
        <div
          key={photo.src}
          aria-hidden={i !== current}
          role="group"
          aria-roledescription="slide"
          aria-label={`${i + 1} of ${photos.length}`}
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <img
            src={photo.src}
            alt={photo.alt}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent pointer-events-none" />

      {/* Pause / play: the photos change by themselves, so people must be able to stop them (WCAG 2.2.2). */}
      {(
        <button
          type="button"
          onClick={() => setStopped((s) => !s)}
          aria-label={stopped ? "Start photo slideshow" : "Pause photo slideshow"}
          className="absolute top-3 right-3 z-20 flex motion-reduce:hidden h-11 w-11 items-center justify-center rounded-full bg-ink/80 text-beige shadow-lg backdrop-blur-sm hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            {stopped ? <path d="M3 1.5v11l9-5.5z" /> : <path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" />}
          </svg>
        </button>
      )}

      {/* Dot indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10" role="tablist" aria-label="Photo navigation">
        {photos.map((_, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === current}
            aria-label={`Photo ${i + 1}`}
            onClick={() => setCurrent(i)}
            className="group flex h-6 min-w-6 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            <span
              className="block h-1.5 rounded-full transition-all duration-300 group-hover:bg-white/70"
              style={{ width: i === current ? "24px" : "6px", backgroundColor: i === current ? "white" : "rgba(255,255,255,0.4)" }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

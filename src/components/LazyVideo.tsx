"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Decorative background video that costs nothing on phones.
 * The file is only requested on screens >= 768px, when the visitor has not asked for
 * reduced motion or data saving, and after the page has finished loading. Until then
 * (and always on phones) the poster/parent image shows, so first paint stays fast.
 */
export default function LazyVideo({ src, className }: { src: string; className?: string }) {
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (!wide || calm || nav.connection?.saveData) return;
    const start = () => setEnabled(true);
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    const go = () => (idle ? idle(start) : setTimeout(start, 1200));
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => window.removeEventListener("load", go);
  }, []);

  function toggle() {
    const el = ref.current;
    if (!el) return;
    if (el.paused) { el.play().catch(() => {}); setPaused(false); }
    else { el.pause(); setPaused(true); }
  }

  if (!enabled) return null;
  return (
    <>
    <video
      ref={ref}
      src={src}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
      onCanPlay={() => setReady(true)}
      className={className}
      style={{ opacity: ready ? undefined : 0, transition: "opacity 0.6s ease" }}
    />
    {/* Moving content that runs longer than 5s needs a way to stop it (WCAG 2.2.2). */}
    <button
      type="button"
      onClick={toggle}
      aria-label={paused ? "Play background video" : "Pause background video"}
      className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-ink/80 text-beige shadow-lg backdrop-blur-sm transition-colors hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
        {paused ? <path d="M3 1.5v11l9-5.5z" /> : <path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" />}
      </svg>
    </button>
    </>
  );
}

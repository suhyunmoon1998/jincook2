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

  if (!enabled) return null;
  return (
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
  );
}

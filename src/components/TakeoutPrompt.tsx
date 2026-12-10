"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function TakeoutPrompt() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const pathname = usePathname();
  // Already on the order page — the prompt would only be in the way.
  const onOrderFlow = pathname.startsWith("/order");

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 15000);
    return () => clearTimeout(timer);
  }, []);

  // A promo that appears on its own must not grab focus or trap it: it is a plain region the
  // visitor can reach with Tab, and Escape closes it.
  useEffect(() => {
    if (!visible || dismissed) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setDismissed(true); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [visible, dismissed]);

  if (!visible || dismissed || onOrderFlow) return null;

  return (
    <div
      role="region"
      aria-label="Order options"
      className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[300] w-[calc(100vw-2rem)] max-w-sm"
    >
      <div className="relative rounded-2xl border border-beige/20 bg-gradient-to-b from-[#3a3225] to-ink p-5 shadow-[inset_0_1px_0_rgba(245,239,224,0.18),0_2px_0_rgba(0,0,0,0.5),0_12px_24px_-6px_rgba(0,0,0,0.55),0_32px_64px_-12px_rgba(0,0,0,0.5)] motion-safe:animate-[prompt-rise_320ms_cubic-bezier(0.2,0.8,0.2,1)]">
        <button
          onClick={() => setDismissed(true)}
          aria-label="Dismiss order prompt"
          className="absolute top-3 right-3 text-beige/70 hover:text-beige p-1"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M1 1l10 10M11 1L1 11"/>
          </svg>
        </button>
        <p className="font-grotesk text-[11px] font-bold uppercase tracking-widest text-orange mb-1">
          Ready to order?
        </p>
        <p className="font-grotesk text-beige text-sm mb-4">
          Pick up fresh Korean food near you.
        </p>
        <div className="flex flex-col gap-2">
          <Link
            href="/order"
            onClick={() => setDismissed(true)}
            className="btn btn-primary btn-block border-[#e8884a] bg-gradient-to-b from-[#e8854a] to-[#c9662b] shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_4px_0_#8f4416,0_8px_14px_rgba(0,0,0,0.4)] transition-[transform,box-shadow] hover:-translate-y-px active:translate-y-[3px] active:shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_1px_0_#8f4416,0_2px_4px_rgba(0,0,0,0.4)]"
          >
            Take Out — Order Now
          </Link>
          <a
            href="https://maps.google.com/maps?q=Jin+Cook+Korean+Restaurant+Los+Angeles"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setDismissed(true)}
            className="btn btn-soft btn-block bg-gradient-to-b from-[#4a4234] to-[#393225] shadow-[inset_0_1px_0_rgba(245,239,224,0.16),0_4px_0_#16120a,0_8px_14px_rgba(0,0,0,0.35)] transition-[transform,box-shadow] hover:-translate-y-px active:translate-y-[3px] active:shadow-[inset_0_1px_0_rgba(245,239,224,0.12),0_1px_0_#16120a,0_2px_4px_rgba(0,0,0,0.35)]"
          >
            <MapPinIcon />
            Find Near Jincook
          </a>
        </div>
      </div>
    </div>
  );
}

function MapPinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
    </svg>
  );
}

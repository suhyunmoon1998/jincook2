"use client";

import { useEffect, useState } from "react";

/** Shows a "Join the waitlist" button only while this location's Yelp waitlist is switched on. */
export default function WaitlistButton({ locationId, url, name }: { locationId: string; url: string; name: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/waitlist")
      .then((r) => (r.ok ? r.json() : { open: [] }))
      .then((d: { open?: string[] }) => {
        if (!cancelled) setOpen(Array.isArray(d.open) && d.open.includes(locationId));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [locationId]);

  if (!open) return null;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-outline w-full max-w-[340px]">
      Join the waitlist
      <span className="sr-only"> at {name} on Yelp (opens in new tab)</span>
    </a>
  );
}

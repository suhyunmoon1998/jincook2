import { locations, hoursLines } from "@/data/locations";

export interface Faq { q: string; a: string }

const DISHES =
  "soft tofu stew (순두부찌개), galbitang beef short rib soup (갈비탕), pork soup (돼지국밥), dolsot bibimbap (돌솥비빔밥), braised short ribs (갈비찜) and curry katsu";

/** Plain facts only — everything here comes from src/data/locations.ts or the public menu. */
export function faqs(): Faq[] {
  const places = locations.map((l) => `${l.name} (${l.address})`).join("; ");
  return [
    {
      q: "Where can I eat Korean soft tofu stew (sundubu jjigae) in Los Angeles?",
      a: `Soft tofu stew (순두부찌개) is one of Jin Cook's signature dishes. Jin Cook has Korean restaurants in ${places}. Check each location's online menu on Toast for what is available.`,
    },
    {
      q: "What Korean dishes does Jin Cook serve?",
      a: `Jin Cook serves ${DISHES}. Our menu changes from time to time, so see the online menu for each location.`,
    },
    ...locations.map((l) => ({
      q: `What are the hours of Jin Cook ${l.name}?`,
      a: `Jin Cook ${l.name}, ${l.address}, is open ${hoursLines(l).join("; ")}. Phone: ${l.phone}.`,
    })),
    {
      q: "How do I order from Jin Cook?",
      a: "For pickup, order online through Toast. For delivery, order through DoorDash. Both links are on our Order page, one for each location.",
    },
    {
      q: "How many Jin Cook locations are there?",
      a: `Jin Cook has ${locations.length} locations in the Los Angeles area: ${places}.`,
    },
  ];
}

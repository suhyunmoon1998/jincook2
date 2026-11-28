// Which locations currently have their Yelp waitlist switched on.
//
// Source of truth, in order:
//   1. Vercel Edge Config (EDGE_CONFIG) — key "waitlist", e.g. {"santa-monica": true}. Changes apply in seconds.
//   2. Env var WAITLIST_OPEN — comma-separated location ids, e.g. "santa-monica". Needs a redeploy to change.
// Anything that goes wrong means "off": we never show a waitlist button we are not sure about.

export async function getOpenWaitlists(): Promise<string[]> {
  const conn = process.env.EDGE_CONFIG;
  if (conn) {
    try {
      const url = new URL(conn);
      const token = url.searchParams.get("token");
      const res = await fetch(`https://edge-config.vercel.com${url.pathname}/item/waitlist?token=${token}`, {
        cache: "no-store",
      });
      if (res.ok) {
        const value = (await res.json()) as Record<string, unknown> | null;
        return Object.entries(value ?? {})
          .filter(([, on]) => on === true)
          .map(([id]) => id);
      }
    } catch {
      // fall through to the env var
    }
  }
  return (process.env.WAITLIST_OPEN ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

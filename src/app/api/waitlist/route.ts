import { getOpenWaitlists } from "@/lib/waitlist";

export const dynamic = "force-dynamic";

export async function GET() {
  const open = await getOpenWaitlists();
  return Response.json(
    { open },
    { headers: { "Cache-Control": "public, s-maxage=20, stale-while-revalidate=40" } },
  );
}

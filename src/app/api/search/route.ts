import { getSearchResults } from "@/lib/queries";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const q = searchParams.get("q");

  if (!q) {
    return Response.json([]);
  }

  const results = await getSearchResults(q);

  return Response.json(
    results.map((r) => ({
      ...r.servers,
      href: `/products/${r.categories.slug}/${r.subcategories.slug}/${r.servers.slug}`,
    })),
  );
}

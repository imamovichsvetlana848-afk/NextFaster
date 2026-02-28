import { NextRequest, NextResponse } from "next/server";

export async function GET(
  _: NextRequest,
  { params }: { params: Promise<{ rest: string[] }> },
) {
  const resolvedParams = await params;
  const rest = resolvedParams.rest;
  // This is a stub or you can implement the actual logic
  return new NextResponse(null, { status: 200 });
}

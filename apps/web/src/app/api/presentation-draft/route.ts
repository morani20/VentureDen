import { NextResponse } from "next/server";

/** Sanity Presentation draft mode is not used in demo mode. */
export function GET() {
  return NextResponse.json({ error: "Not available in demo mode" }, { status: 404 });
}

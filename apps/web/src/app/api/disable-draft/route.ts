import { NextResponse } from "next/server";

/** Draft mode is not used in demo mode. */
export function GET() {
  return NextResponse.redirect(new URL("/", process.env.URL ?? "http://localhost:3000"));
}

import type { ClientReturn } from "@sanity/client";

import { mockQuery } from "./mock-data";

// biome-ignore lint/suspicious/noExplicitAny: demo data is loosely typed
type Any = any;

/** Demo replacement for next-sanity's `defineLive`: reads local data. */
export async function sanityFetch<const Q extends string>({
  query,
  params,
}: {
  query: Q;
  params?: Record<string, Any>;
  [key: string]: Any;
}): Promise<{ data: ClientReturn<Q, Any>; sourceMap: null; tags: string[] }> {
  return { data: mockQuery(query, params ?? {}), sourceMap: null, tags: [] };
}

/** Nothing to subscribe to in demo mode. */
export function SanityLive() {
  return null;
}

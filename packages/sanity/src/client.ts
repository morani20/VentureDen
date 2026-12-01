import type { SanityImageSource } from "@sanity/asset-utils";
import type { ClientReturn } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";
import { env } from "@workspace/env/client";

import { mockQuery } from "./mock-data";

/**
 * Demo client — answers every query from local data (see ./mock-data.ts).
 * It needs no project, token or network. To use a real Sanity project again,
 * restore `createClient` from "next-sanity" here.
 */
// biome-ignore lint/suspicious/noExplicitAny: demo client is loosely typed
type Any = any;

export const client: Any = {
  async fetch<const Q extends string>(
    query: Q,
    params: Record<string, Any> = {}
  ): Promise<ClientReturn<Q, Any>> {
    return mockQuery(query, params);
  },
  withConfig() {
    return client;
  },
  config() {
    return {
      projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
      dataset: env.NEXT_PUBLIC_SANITY_DATASET,
    };
  },
};

const imageBuilder = createImageUrlBuilder({
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: env.NEXT_PUBLIC_SANITY_DATASET,
});

export const urlFor = (source: SanityImageSource) =>
  imageBuilder.image(source).auto("format").quality(80).format("webp");

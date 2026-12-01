import "server-only";

import { MOCK_STARTUP_UPVOTES } from "./mock-data";

// biome-ignore lint/suspicious/noExplicitAny: demo client is loosely typed
type Any = any;

const demoError = () =>
  new Error("Saving is turned off in this demo. Nothing was changed.");

/**
 * Demo write client. Counters pretend to work (so upvote buttons feel alive)
 * while everything that would create or change content is refused.
 */
export const writeClient: Any = {
  patch(id: string) {
    let inc: Record<string, number> = {};
    const builder: Any = {
      inc(values: Record<string, number>) {
        inc = values;
        return builder;
      },
      set() {
        throw demoError();
      },
      async commit() {
        const base = MOCK_STARTUP_UPVOTES[id] ?? 0;
        return { _id: id, upvotes: base + (inc.upvotes ?? 0) };
      },
    };
    return builder;
  },
  async create() {
    throw demoError();
  },
  async delete() {
    throw demoError();
  },
  async fetch() {
    return null;
  },
  assets: {
    async upload() {
      throw demoError();
    },
  },
};

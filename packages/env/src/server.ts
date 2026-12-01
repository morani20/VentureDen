import { createEnv } from "@t3-oss/env-nextjs";
import { vercel } from "@t3-oss/env-nextjs/presets-zod";
import { z } from "zod/v4";

const env = createEnv({
  shared: {
    NODE_ENV: z
      .enum(["development", "production", "test"])
      .default("development"),
  },

  server: {
    SANITY_API_READ_TOKEN: z.string().min(1).default("demo"),
    SANITY_API_WRITE_TOKEN: z.string().min(1).default("demo"),
    AUTH_SECRET: z.string().min(1).default("demo-secret-change-me-in-production"),
    AUTH_GITHUB_ID: z.string().min(1).default("demo"),
    AUTH_GITHUB_SECRET: z.string().min(1).default("demo"),
    GEMINI_API_KEY: z.string().min(1).default("demo"),
  },

  emptyStringAsUndefined: true,

  experimental__runtimeEnv: {
    NODE_ENV: process.env.NODE_ENV,
  },

  extends: [vercel()],
});

export { env };

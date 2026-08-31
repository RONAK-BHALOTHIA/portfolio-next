import { tool } from "ai";
import { z } from "zod";

export const auditWebsite = tool({
  description: "Audit a website and return fake scores.",

  inputSchema: z.object({
    url: z.string().describe("Website URL"),
  }),

  execute: async ({ url }) => {
    return {
      website: url,
      performance: 91,
      accessibility: 96,
      seo: 94,
      overall: "A",
    };
  },
});
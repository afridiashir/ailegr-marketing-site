import { buildLlmsTxt } from "@/lib/llms";

/** https://llmstxt.org: a plain-text guide to Ailegr for AI assistants and search tools. */
export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

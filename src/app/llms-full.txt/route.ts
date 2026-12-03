import { buildLlmsFullTxt } from "@/lib/llms";

/** llms.txt plus the FAQ and the full written guide for every tutorial. */
export function GET() {
  return new Response(buildLlmsFullTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

/**
 * POST /api/partner/click: a visit through a referral partner's link,
 * forwarded to the Ailegr API (POST /api/partner/clicks). Through here, the
 * browser talks to ailegr.com only and the API needs no CORS entry for it.
 * Answers the partner's name for "Recommended by", or 404 for an unknown code.
 */

const API_URL = (process.env.AILEGR_API_URL ?? "https://api.ailegr.com").replace(/\/$/, "");

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "BAD_REQUEST" }, { status: 400 });
  }
  const { code, visitorId, landing, referrer } = (body ?? {}) as Record<string, unknown>;
  if (typeof code !== "string" || typeof visitorId !== "string") return Response.json({ error: "BAD_REQUEST" }, { status: 400 });

  try {
    const answer = await fetch(`${API_URL}/api/partner/clicks`, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        code,
        visitorId,
        landing: typeof landing === "string" ? landing.slice(0, 300) : undefined,
        referrer: typeof referrer === "string" ? referrer.slice(0, 500) : undefined,
      }),
      signal: AbortSignal.timeout(5000),
      cache: "no-store",
    });
    if (answer.status === 404 || answer.status === 400) return Response.json({ error: "NOT_FOUND" }, { status: 404 });
    if (!answer.ok) return Response.json({ error: "UNAVAILABLE" }, { status: 502 });
    const data = (await answer.json()) as { recommender?: unknown };
    return Response.json({ recommender: data.recommender ?? null }, { status: 202 });
  } catch {
    return Response.json({ error: "UNAVAILABLE" }, { status: 502 });
  }
}

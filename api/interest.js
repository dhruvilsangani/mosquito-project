const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default {
  async fetch(request) {
    if (request.method !== "POST") {
      return new Response(null, { status: 405, headers: { Allow: "POST" } });
    }
    const contentType = request.headers.get("content-type")?.split(";")[0].trim();
    if (contentType !== "application/json") {
      return Response.json({ ok: false }, { status: 415 });
    }

    let submission;
    try {
      const body = await request.text();
      if (body.length > 4096) return Response.json({ ok: false }, { status: 413 });
      submission = JSON.parse(body);
    } catch {
      return Response.json({ ok: false }, { status: 400 });
    }

    const email = typeof submission?.email === "string" ? submission.email.trim() : "";
    if (email.length > 254 || !emailPattern.test(email)) {
      return Response.json({ ok: false }, { status: 400 });
    }
    if (submission.website) return Response.json({ ok: true });

    const url = process.env.INTEREST_WEB_APP_URL;
    const secret = process.env.INTEREST_SHARED_SECRET;
    if (!url || !secret) return Response.json({ ok: false }, { status: 503 });

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, secret }),
        signal: AbortSignal.timeout(15000),
      });
      if (response.ok && (await response.json())?.ok === true) {
        return Response.json({ ok: true });
      }
    } catch {
      // Keep provider errors and submitted data out of the public response.
    }
    return Response.json({ ok: false }, { status: 502 });
  },
};

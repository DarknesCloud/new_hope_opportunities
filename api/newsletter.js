import { createHash } from "node:crypto";

const NEWSLETTER_SEGMENT_ID = "e066ff07-396a-47b2-9144-bd89ef915976";
const NOTIFY_DESTINATION = "calebf@nhohonduras.org";
const FROM_EMAIL = "newhope@fenixsolutionshn.com";
const ALLOWED_HOSTS = new Set(["nhohonduras.org", "www.nhohonduras.org"]);
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 6;
const rateBuckets = globalThis.__nhoNewsletterRateBuckets || new Map();
globalThis.__nhoNewsletterRateBuckets = rateBuckets;

function requestHostAllowed(request) {
  return [request.headers.origin, request.headers.referer].filter(Boolean).some(value => {
    try {
      const hostname = new URL(value).hostname.toLowerCase();
      return ALLOWED_HOSTS.has(hostname) || hostname.endsWith(".vercel.app");
    } catch {
      return false;
    }
  });
}

function isRateLimited(request) {
  const ip = String(request.headers["x-forwarded-for"] || request.headers["x-real-ip"] || "unknown").split(",")[0].trim();
  const now = Date.now();
  const recent = (rateBuckets.get(ip) || []).filter(timestamp => now - timestamp < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) return true;
  recent.push(now);
  rateBuckets.set(ip, recent);
  if (rateBuckets.size > 1000) {
    for (const [key, timestamps] of rateBuckets) {
      if (!timestamps.some(timestamp => now - timestamp < RATE_WINDOW_MS)) rateBuckets.delete(key);
      if (rateBuckets.size <= 800) break;
    }
  }
  return false;
}

// A subscription is registered independently of the notification.
// A temporary delivery failure must not discard the registered contact.
async function notifyDirector(apiKey, email) {
  try {
    const digest = createHash("sha256").update(email).digest("hex");
    const notification = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `nho-newsletter/${digest}`,
      },
      body: JSON.stringify({
        from: `New Hope Opportunities <${FROM_EMAIL}>`,
        to: [NOTIFY_DESTINATION],
        subject: "New newsletter subscription — New Hope Opportunities",
        text: `A new subscriber has joined the New Hope Newsletter.\n\nEmail: ${email}\n\nThe address has been registered in the New Hope Newsletter segment in Resend.`,
      }),
    });
    if (!notification.ok) console.error("Newsletter notification rejected", notification.status);
    return notification.ok;
  } catch {
    console.error("Newsletter notification delivery failed");
    return false;
  }
}

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ ok: false, error: "Method not allowed" });
  }

  if (!requestHostAllowed(request)) {
    return response.status(403).json({ ok: false, error: "Request source not allowed" });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return response.status(503).json({ ok: false, error: "Newsletter service is not configured" });
  }

  const email = typeof request.body?.email === "string" ? request.body.email.trim().toLowerCase() : "";
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email) || email.length > 320) {
    return response.status(400).json({ ok: false, error: "Invalid email address" });
  }

  if (isRateLimited(request)) {
    response.setHeader("Retry-After", "600");
    return response.status(429).json({ ok: false, error: "Too many submissions" });
  }

  const headers = { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" };
  try {
    // Check existing membership before creating a contact, so repeat
    // subscriptions do not cause another notification to the director.
    const existing = await fetch(`https://api.resend.com/contacts/${encodeURIComponent(email)}`, { headers });
    if (existing.ok) {
      const contact = await existing.json();
      let after = "";
      do {
        const query = after ? `?limit=100&after=${encodeURIComponent(after)}` : "?limit=100";
        const memberships = await fetch(`https://api.resend.com/contacts/${encodeURIComponent(contact.id)}/segments${query}`, { headers });
        if (!memberships.ok) throw new Error("Unable to verify existing subscription");
        const list = await memberships.json();
        if (!Array.isArray(list.data)) throw new Error("Invalid segment response");
        if (list.data.some(segment => segment.id === NEWSLETTER_SEGMENT_ID)) {
          return response.status(200).json({ ok: true });
        }
        after = list.has_more && list.data.length ? list.data[list.data.length - 1].id : "";
      } while (after);
    } else if (existing.status !== 404) {
      console.error("Newsletter contact lookup rejected", existing.status);
      return response.status(502).json({ ok: false, error: "Unable to register subscription" });
    }

    let registered = false;
    if (existing.status === 404) {
      const created = await fetch("https://api.resend.com/contacts", {
        method: "POST",
        headers,
        body: JSON.stringify({
          email,
          unsubscribed: false,
          segments: [{ id: NEWSLETTER_SEGMENT_ID }],
        }),
      });
      if (created.ok) registered = true;
      else if (created.status !== 409) {
        console.error("Newsletter provider rejected subscription", created.status);
        return response.status(502).json({ ok: false, error: "Unable to register subscription" });
      }
    }

    if (!registered) {
      const added = await fetch(
        `https://api.resend.com/contacts/${encodeURIComponent(email)}/segments/${NEWSLETTER_SEGMENT_ID}`,
        { method: "POST", headers }
      );
      if (added.status === 409) return response.status(200).json({ ok: true });
      if (!added.ok) {
        console.error("Newsletter segment registration rejected", added.status);
        return response.status(502).json({ ok: false, error: "Unable to register subscription" });
      }
    }

    await notifyDirector(apiKey, email);
    return response.status(200).json({ ok: true });
  } catch {
    console.error("Newsletter subscription failed");
    return response.status(500).json({ ok: false, error: "Unable to register subscription" });
  }
}

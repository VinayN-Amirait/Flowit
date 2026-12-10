import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { contact, interests } from "../src/content.mjs";

const unavailable = "Online enquiries are currently unavailable. Please email contactus@flowit.om or message FLOWIT on WhatsApp.";
const thanks = "Thank you. FLOWIT has received your enquiry and will be in touch.";
const maxBodySize = 24_000;
const maxTokenAge = 2 * 60 * 60 * 1000;

function configured(env) {
  return Boolean(env.RESEND_API_KEY && env.FLOWIT_FROM_EMAIL);
}

function signature(data, env) {
  const secret = env.FLOWIT_FORM_SECRET || env.RESEND_API_KEY;
  return createHmac("sha256", secret).update("flowit-consultation-v1:" + data).digest("hex");
}

function makeToken(env, now) {
  const stamp = `${now}.${randomUUID()}`;
  return `${stamp}.${signature(stamp, env)}`;
}

function validToken(token, env, now) {
  if (typeof token !== "string" || !/^\d{13}\.[0-9a-f-]{36}\.[0-9a-f]{64}$/.test(token)) return false;
  const [stamp, nonce, hash] = token.split(".");
  const elapsed = now - Number(stamp);
  if (elapsed < 900 || elapsed > maxTokenAge) return false;
  return timingSafeEqual(Buffer.from(hash), Buffer.from(signature(stamp + "." + nonce, env)));
}

function parseFields(body) {
  let data = body;
  try {
    if (typeof body === "string" || Buffer.isBuffer(body)) data = JSON.parse(body.toString());
  } catch {
    return null;
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) return null;
  const fields = {};
  for (const [name, length] of Object.entries({
    name: 120, company: 150, jobTitle: 120, email: 254, phone: 50, interest: 45, message: 4000,
  })) {
    const value = data[name];
    if (value != null && (typeof value !== "string" || value.length > length)) return null;
    fields[name] = value?.trim() || "";
  }
  if (!fields.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(fields.email)
    || !interests.includes(fields.interest) || !fields.message) return null;
  return fields;
}

function sameOrigin(origin, host) {
  try {
    const url = new URL(origin);
    return (url.protocol === "https:" || url.protocol === "http:") && url.host === host;
  } catch {
    return false;
  }
}

export async function handleConsultation(req, {
  env = process.env, send = globalThis.fetch, now = Date.now(),
} = {}) {
  if (req.method === "GET") {
    return configured(env)
      ? [200, { ready: true, token: makeToken(env, now) }]
      : [200, { ready: false, message: unavailable }];
  }
  if (req.method !== "POST") return [405, { message: "Method not allowed." }];
  if (!sameOrigin(req.headers.origin, req.headers.host)) return [403, { message: "Please open the form on the FLOWIT website and try again." }];
  if (Number(req.headers["content-length"]) > maxBodySize) return [413, { message: "Please shorten your message." }];

  const fields = parseFields(req.body);
  if (!fields) return [422, { message: "Please enter your name, a valid email address, an area of interest and a message." }];
  if (!configured(env)) return [503, { message: unavailable }];
  const payload = typeof req.body === "string" || Buffer.isBuffer(req.body) ? JSON.parse(req.body.toString()) : req.body;
  if (payload.faxNumber) return [200, { success: true, message: thanks }];
  if (!validToken(payload.token, env, now)) {
    return [400, { refresh: true, message: "The form has refreshed. Please wait a moment and submit again." }];
  }

  const text = [
    "New enquiry from the FLOWIT website",
    "",
    `Name: ${fields.name}`, `Company: ${fields.company || "—"}`,
    `Job title: ${fields.jobTitle || "—"}`, `Email: ${fields.email}`,
    `Phone: ${fields.phone || "—"}`, `Area of interest: ${fields.interest}`,
    "", "Message", fields.message,
  ].join("\n");
  const deliveryKey = signature(payload.token + "\n" + text, env);
  try {
    const result = await send("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `flowit-consultation/${deliveryKey}`,
      },
      body: JSON.stringify({
        from: env.FLOWIT_FROM_EMAIL,
        to: [contact.email],
        reply_to: fields.email,
        subject: `FLOWIT consultation enquiry — ${fields.interest}`,
        text,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!result.ok) throw new Error(`Mail provider status ${result.status}`);
    return [200, { success: true, message: thanks }];
  } catch (error) {
    console.error("Consultation email delivery failed", error.name);
    return [502, { message: "Email delivery could not be confirmed. Please retry or contact FLOWIT by email or WhatsApp." }];
  }
}

export default async function consultation(req, res) {
  const [status, body] = await handleConsultation(req);
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (status === 405) res.setHeader("Allow", "GET, POST");
  res.status(status).json(body);
}


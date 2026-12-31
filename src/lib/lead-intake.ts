import { createHmac } from "node:crypto";
import { siteUrl } from "@/lib/seo";

export const leadBodyLimit = 4096;
const idPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export type LeadSettings = {
  endpoint: URL;
  token: string;
  privacyURL: URL;
  consentVersion: string;
};

export function getLeadSettings(): LeadSettings | null {
  if (process.env.CODERA_LEADS_ENABLED !== "true") return null;
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") return null;
  const token = process.env.CODERA_LEADS_WEBHOOK_TOKEN ?? "";
  const consentVersion = process.env.CODERA_LEADS_CONSENT_VERSION ?? "";
  const endpoint = httpsURL(process.env.CODERA_LEADS_WEBHOOK_URL);
  const privacyURL = httpsURL(process.env.CODERA_LEADS_PRIVACY_URL);
  if (!endpoint || !privacyURL || privacyURL.href !== new URL("/privacy/", siteUrl).href || !/^[!-~]{24,512}$/.test(token) || !/^[\w.-]{1,50}$/.test(consentVersion)) return null;
  return { endpoint, token, privacyURL, consentVersion };
}

function httpsURL(value: string | undefined) {
  try {
    const url = new URL(value ?? "");
    return url.protocol === "https:" && !url.username && !url.password ? url : null;
  } catch {
    return null;
  }
}

function clean(value: unknown, length: number, multiline = false): string | null {
  if (typeof value !== "string" || value.length > length) return null;
  const text = value.normalize("NFC").trim();
  const lines = multiline ? text.replaceAll("\r\n", "\n") : text;
  if ([...lines].some(character => character < " " && !(multiline && character === "\n"))) return null;
  return lines;
}

function belarusianPhone(value: string) {
  if (!/^\+?[0-9 ()-]+$/.test(value)) return null;
  const digits = value.replace(/\D/g, "");
  const national = digits.length === 9 ? digits : /^375\d{9}$/.test(digits) ? digits.slice(3) :
    /^80\d{9}$/.test(digits) ? digits.slice(2) : "";
  return /^[1-9]\d{8}$/.test(national) ? `+375${national}` : null;
}

type Lead = {
  id: string;
  city: string;
  appliance: string;
  brand: string;
  model: string;
  issue: string;
  phone: string;
  consentVersion: string;
};

export function validateLead(input: unknown, active: ReadonlySet<string>, consentVersion: string): Lead | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const data = input as Record<string, unknown>;
  if (typeof data.id !== "string" || !idPattern.test(data.id) || data.city !== "grodno" ||
      typeof data.appliance !== "string" || !active.has(data.appliance) || data.consent !== true ||
      data.consentVersion !== consentVersion || data.website !== "") return null;
  const brand = clean(data.brand, 70);
  const model = clean(data.model, 80);
  const issue = clean(data.issue, 500, true);
  const contact = clean(data.phone, 30);
  const phone = contact && belarusianPhone(contact);
  if (brand === null || model === null || !issue || !phone) return null;
  return { id: data.id.toLowerCase(), city: data.city, appliance: data.appliance, brand, model, issue, phone, consentVersion };
}

export async function readLeadBody(request: Pick<Request, "headers" | "body">) {
  const size = request.headers.get("content-length");
  if (size && Number(size) > leadBodyLimit) throw new RangeError("Lead body limit");
  if (!request.body) throw new SyntaxError("Missing lead body");
  const reader = request.body.getReader();
  const buffer = new Uint8Array(leadBodyLimit);
  let length = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      if (length + value.byteLength > leadBodyLimit) {
        void reader.cancel().catch(() => undefined);
        throw new RangeError("Lead body limit");
      }
      buffer.set(value, length);
      length += value.byteLength;
    }
  } finally {
    reader.releaseLock();
  }
  return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(buffer.subarray(0, length))) as unknown;
}

type Delivery = "accepted" | "limited" | "conflict" | "unavailable";
const deliveryWindow = 10 * 60 * 1000;
const deliveries = new Map<string, { fingerprint: string; expiry: number; result: Promise<boolean> }>();
const attempts = new Map<string, { count: number; expiry: number }>();

export async function deliverLead(lead: Lead, settings: LeadSettings): Promise<Delivery> {
  const now = Date.now();
  for (const [key, value] of deliveries) if (value.expiry <= now) deliveries.delete(key);
  for (const [key, value] of attempts) if (value.expiry <= now) attempts.delete(key);

  const fingerprint = createHmac("sha256", settings.token).update(JSON.stringify(lead)).digest("hex");
  const existing = deliveries.get(lead.id);
  if (existing) {
    if (existing.fingerprint !== fingerprint) return "conflict";
    return await existing.result ? "accepted" : "unavailable";
  }

  const phoneKey = createHmac("sha256", settings.token).update(lead.phone).digest("hex");
  const previous = attempts.get(phoneKey);
  if (attempts.size >= 300 || deliveries.size >= 300 || (previous?.count ?? 0) >= 3) return "limited";
  attempts.set(phoneKey, { count: (previous?.count ?? 0) + 1, expiry: previous?.expiry ?? now + deliveryWindow });

  const result = sendWebhook(lead, settings);
  deliveries.set(lead.id, { fingerprint, expiry: now + deliveryWindow, result });
  if (await result) return "accepted";
  deliveries.delete(lead.id);
  return "unavailable";
}

async function sendWebhook(lead: Lead, { endpoint, token }: LeadSettings) {
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        "Idempotency-Key": lead.id,
      },
      body: JSON.stringify({ ...lead, consentAt: new Date().toISOString(), source: "codera-web" }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return false;
    const receipt = await readLeadBody(response) as { accepted?: boolean; id?: string } | null;
    return receipt?.accepted === true && receipt.id === lead.id;
  } catch {
    return false;
  }
}

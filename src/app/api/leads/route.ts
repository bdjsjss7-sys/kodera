import { NextResponse, type NextRequest } from "next/server";
import { deliverLead, getLeadSettings, readLeadBody, validateLead } from "@/lib/lead-intake";
import { siteUrl } from "@/lib/seo";
import { publishedServiceSlugs } from "@/lib/service-registry";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const publicHeaders = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" };
const respond = (body: object, status = 200) => NextResponse.json(body, { status, headers: publicHeaders });
const active = new Set<string>([...publishedServiceSlugs, "uslugi-santehnika", "uslugi-elektrika"]);

function serviceOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin === new URL(siteUrl).origin) return true;
  return !process.env.VERCEL_ENV
    && ["localhost", "127.0.0.1", "[::1]"].includes(request.nextUrl.hostname)
    && origin === request.nextUrl.origin;
}

export function GET() {
  const settings = getLeadSettings();
  return respond(settings
    ? { available: true, privacyURL: settings.privacyURL.href, consentVersion: settings.consentVersion }
    : { available: false });
}

export async function POST(request: NextRequest) {
  const settings = getLeadSettings();
  if (!settings) return respond({ accepted: false, code: "unavailable" }, 503);
  if (!serviceOrigin(request)) return respond({ accepted: false, code: "origin" }, 403);
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return respond({ accepted: false, code: "media_type" }, 415);
  }

  let body: unknown;
  try {
    body = await readLeadBody(request);
  } catch (error) {
    return respond({ accepted: false, code: "invalid" }, error instanceof RangeError ? 413 : 400);
  }
  const lead = validateLead(body, active, settings.consentVersion);
  if (!lead) return respond({ accepted: false, code: "invalid" }, 400);

  const status = await deliverLead(lead, settings);
  if (status === "accepted") return respond({ accepted: true, id: lead.id }, 202);
  return respond({ accepted: false, code: status }, {
    conflict: 409, limited: 429, unavailable: 503,
  }[status]);
}

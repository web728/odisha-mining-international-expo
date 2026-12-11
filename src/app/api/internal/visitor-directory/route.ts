import { createHash, timingSafeEqual } from "node:crypto";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import getMongoClient from "@/lib/mongodb";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "private, no-store" };
const digest = (value: string) => createHash("sha256").update(value).digest();
const hex = /^[a-f0-9]{24}$/i;
const str = (value: unknown, max: number) => typeof value === "string" ? value.trim().slice(0, max) : "";
const normalize = (value: string) => value.normalize("NFKC").trim().replace(/\s+/g, " ").toLowerCase();
function reply(body: object, status = 200) { return NextResponse.json(body, { status, headers }); }

export async function POST(req: Request) {
  const secret = process.env.FUTUREX_VISITOR_SYNC_SECRET;
  if (!secret || secret.length < 32) return reply({ error: "Integration not configured." }, 503);
  if (!timingSafeEqual(digest(req.headers.get("authorization") ?? ""), digest(`Bearer ${secret}`))) return reply({ error: "Unauthorized." }, 401);
  try {
    const raw = await req.text();
    if (raw.length > 4096) return reply({ error: "Invalid request." }, 400);
    let body;
    try { body = JSON.parse(raw); } catch { return reply({ error: "Invalid request." }, 400); }
    if (!body || typeof body !== "object" || Array.isArray(body)) return reply({ error: "Invalid request." }, 400);
    const collection = (await getMongoClient()).db("futurex").collection("visitors");
    const projection = { fullName: 1, company: 1, designation: 1, email: 1, phone: 1, countryCode: 1, interest: 1, primaryCategory: 1, productsSolutions: 1, warpbayUserId: 1, warpbayStatus: 1, submittedAt: 1, consent: 1, shareContact: 1, shareContactConsentAt: 1 };
    if (body.action === "list") {
      const cursor = body.cursor;
      if (cursor !== undefined && (typeof cursor !== "string" || !hex.test(cursor))) return reply({ error: "Invalid cursor." }, 400);
      const filter = cursor ? { _id: { $lt: new ObjectId(cursor) } } : {};
      const rows = await collection.find(filter, { projection }).sort({ _id: -1 }).limit(101).toArray();
      return reply({ rows: rows.slice(0, 100).map(v => ({
        id: String(v._id), name: str(v.fullName, 120), company: str(v.company, 180),
        designation: str(v.designation, 120), email: str(v.email, 254), phone: `${str(v.countryCode, 8)} ${str(v.phone, 50)}`.trim(),
        providerStatus: str(v.warpbayStatus, 40), submittedAt: v.submittedAt instanceof Date ? v.submittedAt.toISOString() : "",
      })), nextCursor: rows.length > 100 ? String(rows[99]._id) : null });
    }
    if (body.action !== "lookup" || typeof body.id !== "string" || !hex.test(body.id)) return reply({ error: "Invalid badge identifier." }, 400);
    const name = str(body.name, 120), company = str(body.company, 180), designation = str(body.designation, 120);
    if (!name || !company) return reply({ error: "Invalid badge details." }, 400);
    // The existing Warp Bay API stores a confirmed userId. Never match by name alone.
    const matches = await collection.find({ warpbayUserId: { $in: [body.id.toLowerCase(), body.id.toUpperCase()] }, warpbaySynced: true, warpbayStatus: "synced", consent: true }, { projection }).limit(2).toArray();
    if (matches.length !== 1) return reply({ matched: false });
    const v = matches[0];
    if (normalize(str(v.fullName, 120)) !== normalize(name) || normalize(str(v.company, 180)) !== normalize(company) || normalize(str(v.designation, 120)) !== normalize(designation)) return reply({ matched: false });
    const interests = [str(v.primaryCategory, 220), ...(Array.isArray(v.interest) ? v.interest.filter((x): x is string => typeof x === "string").slice(0, 30) : []), str(v.productsSolutions, 500)].filter(Boolean).join(", ").slice(0, 500);
    // Organizer may enable an independently documented authorization cohort.
    // Never infer contact sharing from the registration consent alone.
    const from = Date.parse(process.env.FUTUREX_CONTACT_SHARING_AUTHORIZED_FROM ?? "");
    const until = Date.parse(process.env.FUTUREX_CONTACT_SHARING_AUTHORIZED_UNTIL ?? "");
    const submitted = v.submittedAt instanceof Date ? v.submittedAt.getTime() : NaN;
    const cohortAuthorized = process.env.FUTUREX_CONTACT_SHARING_AUTHORIZED === "true"
      && Number.isFinite(from) && Number.isFinite(until) && from < until
      && submitted >= from && submitted < until;
    const shareContact = v.shareContact === false ? false
      : (v.shareContact === true && v.shareContactConsentAt instanceof Date) || cohortAuthorized;
    return reply({ matched: true, registrationId: String(v._id), name: str(v.fullName, 120), company: str(v.company, 160), designation: str(v.designation, 100), email: str(v.email, 254).toLowerCase(), phone: `${str(v.countryCode, 8)}${str(v.phone, 50)}`, interests, shareContact });
  } catch {
    console.error("[visitor-directory] Source database request failed.");
    return reply({ error: "Registration database unavailable." }, 503);
  }
}

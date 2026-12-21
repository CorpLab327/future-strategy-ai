import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3.23.8";
import { sendTemplateEmail } from "../_shared/transactional-email-templates/send-email.ts";
import { isTourSlot, tourDateError } from "../_shared/tour-availability.ts";

const Body = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  company: z.string().trim().max(100).nullish(),
  phone: z.string().trim().max(40).nullish(),
  visitors: z.number().int().min(1).max(20),
  date: z.string().trim().max(10),
  time: z.string().trim().max(5),
  notes: z.string().trim().max(1000).nullish(),
  language: z.enum(["en", "zh"]).default("en"),
});

// Simple per-instance rate limit: 5 bookings per IP per 10 minutes.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) return json({ error: "Too many requests" }, 429);

  let raw: unknown;
  try { raw = await req.json(); } catch { return json({ error: "Invalid JSON" }, 400); }
  const parsed = Body.safeParse(raw);
  if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400);
  const b = parsed.data;

  const dateError = tourDateError(b.date);
  if (dateError) return json({ error: { date: [dateError] } }, 400);
  if (!isTourSlot(b.time)) return json({ error: { time: ["unavailable"] } }, 400);

  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data: row, error } = await admin.from("tour_bookings").insert({
    name: b.name, email: b.email, company: b.company || null, phone: b.phone || null,
    visitors: b.visitors, visit_date: b.date, visit_time: b.time, notes: b.notes || null, language: b.language,
  }).select("id").single();
  if (error || !row) {
    console.error("Tour booking insert failed:", error?.message);
    return json({ error: "Could not save booking" }, 500);
  }

  const details = { name: b.name, date: b.date, time: b.time, visitors: b.visitors };
  const results = await Promise.allSettled([
    sendTemplateEmail("tour-booking-notification", "info@corporatelab.io", {
      templateData: { ...details, email: b.email, company: b.company ?? "", phone: b.phone ?? "", notes: b.notes ?? "" },
      idempotencyKey: `tour-booking-notification-${row.id}`,
      replyTo: b.email,
    }),
    sendTemplateEmail("tour-booking-confirmation", b.email, {
      templateData: { ...details, language: b.language },
      idempotencyKey: `tour-booking-confirmation-${row.id}`,
    }),
  ]);
  const [owner, client] = results;
  if (owner.status === "rejected") console.error("Owner tour email error:", owner.reason);
  if (client.status === "rejected") console.error("Tour confirmation email error:", client.reason);

  return json({
    success: true,
    owner_notified: owner.status === "fulfilled" && owner.value.sent,
    confirmation_sent: client.status === "fulfilled" && client.value.sent,
  });
});

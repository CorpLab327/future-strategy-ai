import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3.23.8";
import { sendTemplateEmail } from "../_shared/transactional-email-templates/send-email.ts";

const Body = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(60).nullish(),
  pillar_interest: z.string().trim().max(200).nullish(),
  message: z.string().max(5000).nullish(),
  calculator_data: z.unknown().optional(),
  materials: z.array(z.object({ path: z.string().max(500), name: z.string().max(300).optional() })).max(10).optional(),
});

// Simple per-instance rate limit: 5 enquiries per IP per 10 minutes.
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
  const { name, email, phone, pillar_interest, message, materials } = parsed.data;

  const enquiryId = crypto.randomUUID();

  // Signed download links for any uploaded materials (owner email only).
  const materialLinks: { name: string; url: string }[] = [];
  if (materials?.length) {
    try {
      const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
      for (const m of materials) {
        const { data, error } = await admin.storage.from("pitch-decks").createSignedUrl(m.path, 60 * 60 * 24 * 30);
        if (!error && data) materialLinks.push({ name: m.name || m.path, url: data.signedUrl });
      }
    } catch (e) {
      console.error("Materials processing failed:", e);
    }
  }

  const results = await Promise.allSettled([
    sendTemplateEmail("enquiry-notification", "info@corporatelab.io", {
      templateData: { name, email, phone: phone ?? "", interest: pillar_interest ?? "", message: message ?? "", materials: materialLinks },
      idempotencyKey: `enquiry-notification-${enquiryId}`,
      replyTo: email,
    }),
    sendTemplateEmail("enquiry-confirmation", email, {
      templateData: { name, interest: pillar_interest ?? "" },
      idempotencyKey: `enquiry-confirmation-${enquiryId}`,
    }),
  ]);

  const [owner, client] = results;
  if (owner.status === "rejected") console.error("Owner email error:", owner.reason);
  if (client.status === "rejected") console.error("Confirmation email error:", client.reason);

  return json({
    success: true,
    owner_notified: owner.status === "fulfilled" && owner.value.sent,
    confirmation_sent: client.status === "fulfilled" && client.value.sent,
  });
});

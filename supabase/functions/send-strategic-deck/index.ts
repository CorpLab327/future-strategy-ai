import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

function escapeHtml(str: string): string {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Placeholder PDF link — swap this with the real signed deck URL when ready.
const DECK_URL = "https://www.corporatelab.io/decks/corporate-lab-strategic-intelligence-deck.pdf";

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { full_name, company, role, email, partnership_interest } = await req.json();

    if (!full_name || !email || !company) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    if (!RESEND_API_KEY) {
      return new Response(JSON.stringify({ error: "Service configuration error" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const safeName = escapeHtml(full_name);
    const safeCompany = escapeHtml(company);
    const safeRole = escapeHtml(role || "—");
    const safeInterest = escapeHtml(partnership_interest || "—");

    const clientHtml = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;max-width:600px;margin:0 auto;background:#ffffff;color:#0a0b0d;">
      <div style="background:#0a0b0d;padding:36px 28px;text-align:center;border-bottom:2px solid #2563eb;">
        <p style="font-family:monospace;font-size:10px;letter-spacing:4px;color:#10b981;margin:0 0 6px;text-transform:uppercase;">Corporate Lab · Strategic Intelligence</p>
        <h1 style="font-size:22px;font-weight:800;color:#ffffff;margin:0;letter-spacing:-0.5px;">Your Vision Deck Is Ready</h1>
      </div>
      <div style="padding:36px 28px;">
        <p style="font-size:15px;line-height:1.7;color:#1f2937;margin:0 0 18px;">Dear ${safeName},</p>
        <p style="font-size:15px;line-height:1.7;color:#374151;margin:0 0 24px;">
          Thank you for requesting access to the <strong>Corporate Lab Strategic Intelligence Deck</strong>.
          Inside you will find our investment thesis on the convergence of renewable energy,
          AI infrastructure, and the future economies they enable — the framework we call
          <em>板上 / 板下</em> (Above &amp; Below the Panel).
        </p>
        <div style="text-align:center;margin:32px 0;">
          <a href="${DECK_URL}" style="display:inline-block;background:#2563eb;color:#ffffff;text-decoration:none;padding:16px 36px;border-radius:6px;font-size:14px;font-weight:700;letter-spacing:0.5px;">Download the Deck →</a>
        </div>
        <p style="font-size:13px;color:#6b7280;line-height:1.6;margin:24px 0 0;">
          If you would like to explore a specific partnership or co-investment opportunity, simply
          reply to this email — a partner from the Lab will respond personally within 48 hours.
        </p>
      </div>
      <div style="border-top:1px solid #e5e7eb;padding:20px 28px;text-align:center;background:#fafafa;">
        <p style="font-family:monospace;font-size:10px;color:#9ca3af;margin:0;letter-spacing:1.5px;">CORPORATE LAB · ENERGY IS THE ROOT OF FUTURE CIVILIZATION</p>
      </div>
    </div>`;

    const adminHtml = `
    <div style="font-family:-apple-system,sans-serif;max-width:600px;margin:0 auto;color:#0a0b0d;">
      <div style="background:#facc15;padding:14px 20px;"><h2 style="margin:0;font-size:14px;">🧠 Strategic Deck Requested</h2></div>
      <div style="padding:24px;">
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          <tr><td style="padding:8px;background:#f8fafc;font-weight:600;width:160px;">Name</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">${safeName}</td></tr>
          <tr><td style="padding:8px;background:#f8fafc;font-weight:600;">Company</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">${safeCompany}</td></tr>
          <tr><td style="padding:8px;background:#f8fafc;font-weight:600;">Role</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">${safeRole}</td></tr>
          <tr><td style="padding:8px;background:#f8fafc;font-weight:600;">Email</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">${escapeHtml(email)}</td></tr>
          <tr><td style="padding:8px;background:#f8fafc;font-weight:600;">Partnership Interest</td><td style="padding:8px;">${safeInterest}</td></tr>
        </table>
      </div>
    </div>`;

    await Promise.all([
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${RESEND_API_KEY}` },
        body: JSON.stringify({
          from: "Corporate Lab <info@corporatelab.io>",
          to: [email],
          subject: "Corporate Lab Strategic Intelligence Deck",
          html: clientHtml,
        }),
      }),
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${RESEND_API_KEY}` },
        body: JSON.stringify({
          from: "Corporate Lab <info@corporatelab.io>",
          to: ["info@corporatelab.io"],
          subject: `🧠 Deck request: ${full_name} — ${company}`,
          html: adminHtml,
        }),
      }),
    ]);

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("send-strategic-deck error:", err);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
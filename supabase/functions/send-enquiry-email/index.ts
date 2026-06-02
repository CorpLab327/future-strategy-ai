import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

function escapeHtml(str: string): string {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function formatCurrency(val: number, prefix = "$"): string {
  if (val >= 1_000_000) return `${prefix}${(val / 1_000_000).toFixed(1)}M`;
  if (val >= 1_000) return `${prefix}${(val / 1_000).toFixed(0)}K`;
  return `${prefix}${val.toFixed(0)}`;
}

function buildResultsTable(data: any): string {
  if (!data) return "";
  const rows: string[] = [];

  if (data.inputs) {
    for (const [k, v] of Object.entries(data.inputs)) {
      const label = k.replace(/([A-Z])/g, " $1").replace(/^./, (s: string) => s.toUpperCase());
      rows.push(`<tr><td style="padding:10px 16px;border-bottom:1px solid #f1f5f9;color:#64748b;font-size:13px;">${escapeHtml(label)}</td><td style="padding:10px 16px;border-bottom:1px solid #f1f5f9;font-size:13px;color:#1e293b;font-weight:500;">${escapeHtml(String(v))}</td></tr>`);
    }
  }
  if (data.results) {
    for (const [k, v] of Object.entries(data.results)) {
      const label = k.replace(/([A-Z])/g, " $1").replace(/^./, (s: string) => s.toUpperCase());
      const val = typeof v === "number" ? formatCurrency(v as number) : String(v);
      rows.push(`<tr><td style="padding:10px 16px;border-bottom:1px solid #f1f5f9;color:#64748b;font-size:13px;">${escapeHtml(label)}</td><td style="padding:10px 16px;border-bottom:1px solid #f1f5f9;font-size:13px;font-weight:700;color:#FF5F1F;">${escapeHtml(val)}</td></tr>`);
    }
  }

  return `
    <table style="width:100%;border-collapse:collapse;background:#f8fafc;border-radius:8px;overflow:hidden;margin:20px 0;">
      <tr><td colspan="2" style="padding:14px 16px;font-weight:700;font-size:14px;color:#0f172a;border-bottom:2px solid #FF5F1F;background:#fff7ed;">📊 ${escapeHtml(data.tool || "Calculator Results")}</td></tr>
      ${rows.join("")}
    </table>`;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, phone, pillar_interest, message, calculator_data, materials } = await req.json();

    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    if (!RESEND_API_KEY) {
      console.error("Missing RESEND_API_KEY");
      return new Response(JSON.stringify({ error: "Service configuration error" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const safeName = escapeHtml(name || "");
    const safePillar = escapeHtml(pillar_interest || "our services");
    const siteUrl = "https://corporatelab.io";
    const resultsTable = buildResultsTable(calculator_data);

    // Build signed URLs for uploaded materials (admin-only)
    let materialsHtml = "";
    if (Array.isArray(materials) && materials.length > 0) {
      try {
        const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
        const SERVICE_ROLE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
        const admin = createClient(SUPABASE_URL, SERVICE_ROLE);
        const links: string[] = [];
        for (const m of materials) {
          if (!m?.path) continue;
          const { data, error } = await admin.storage
            .from("pitch-decks")
            .createSignedUrl(m.path, 60 * 60 * 24 * 30); // 30 days
          if (error) { console.error("Signed URL error:", error); continue; }
          links.push(
            `<tr><td style="padding:10px;border:1px solid #e2e8f0;font-size:13px;">${escapeHtml(m.name || m.path)}</td><td style="padding:10px;border:1px solid #e2e8f0;font-size:13px;"><a href="${data.signedUrl}" style="color:#0066FF;">Download</a></td></tr>`
          );
        }
        if (links.length) {
          materialsHtml = `
          <table style="width:100%;border-collapse:collapse;margin:20px 0;">
            <tr><td colspan="2" style="padding:12px;font-weight:700;font-size:14px;color:#0f172a;background:#eff6ff;border:1px solid #e2e8f0;">📎 Submitted Materials (links valid 30 days)</td></tr>
            ${links.join("")}
          </table>`;
        }
      } catch (e) {
        console.error("Materials processing failed:", e);
      }
    }

    // ─── Email 1: Client — Strategic Growth Report ───
    const clientHtml = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;max-width:600px;margin:0 auto;padding:0;color:#1e293b;background:#ffffff;">
      <!-- Header -->
      <div style="background:#0f172a;padding:32px 24px;text-align:center;">
        <h1 style="font-size:20px;font-weight:700;color:#ffffff;margin:0 0 4px;">Corporate Lab</h1>
        <p style="font-size:10px;letter-spacing:3px;text-transform:uppercase;color:#94a3b8;margin:0;">AI · Infrastructure · Capital</p>
      </div>

      <div style="padding:32px 24px;">
        <h2 style="font-size:22px;font-weight:700;color:#0f172a;margin:0 0 16px;line-height:1.3;">Your Strategic Growth Report</h2>

        <p style="font-size:14px;line-height:1.7;color:#475569;margin:0 0 8px;">Dear ${safeName},</p>
        <p style="font-size:14px;line-height:1.7;color:#475569;margin:0 0 20px;">
          Thank you for your interest in <strong style="color:#0f172a;">${safePillar}</strong>. Below are your personalised projections from our Performance Engines.
        </p>

        ${resultsTable}

        <div style="background:#fff7ed;border-left:3px solid #FF5F1F;padding:16px 20px;margin:24px 0;border-radius:0 6px 6px 0;">
          <p style="font-size:13px;color:#0f172a;margin:0 0 4px;font-weight:700;">What Happens Next</p>
          <p style="font-size:13px;color:#475569;margin:0;">A senior advisor will contact you within 24 hours to walk through these numbers and build a tailored strategy.</p>
        </div>

        <div style="text-align:center;margin:28px 0;">
          <a href="${siteUrl}/#performance-engines" style="display:inline-block;background:#FF5F1F;color:#ffffff;text-decoration:none;padding:14px 32px;border-radius:6px;font-size:13px;font-weight:700;letter-spacing:0.5px;">Revisit Your Results →</a>
        </div>

        <div style="text-align:center;margin:20px 0;">
          <a href="${siteUrl}/contact" style="display:inline-block;background:#0f172a;color:#ffffff;text-decoration:none;padding:12px 28px;border-radius:6px;font-size:12px;font-weight:600;">Book a Lab Session</a>
        </div>
      </div>

      <div style="border-top:1px solid #e2e8f0;padding:20px 24px;text-align:center;">
        <p style="font-size:10px;color:#94a3b8;margin:0;">Corporate Lab · AI, Infrastructure & Capital Markets</p>
        <p style="font-size:10px;color:#94a3b8;margin:4px 0 0;">Hong Kong · London · Dubai</p>
      </div>
    </div>`;

    // ─── Email 2: Admin — High-Value Lead Alert ───
    const adminHtml = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;max-width:600px;margin:0 auto;padding:0;color:#1e293b;">
      <div style="background:#FF5F1F;padding:16px 24px;">
        <h1 style="font-size:16px;font-weight:700;color:#ffffff;margin:0;">🔔 NEW HIGH-VALUE LEAD</h1>
      </div>

      <div style="padding:24px;">
        <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
          <tr><td style="padding:10px;border:1px solid #e2e8f0;font-weight:700;font-size:13px;width:140px;background:#f8fafc;">Name</td><td style="padding:10px;border:1px solid #e2e8f0;font-size:13px;">${safeName}</td></tr>
          <tr><td style="padding:10px;border:1px solid #e2e8f0;font-weight:700;font-size:13px;background:#f8fafc;">Email</td><td style="padding:10px;border:1px solid #e2e8f0;font-size:13px;">${escapeHtml(email || "N/A")}</td></tr>
          <tr><td style="padding:10px;border:1px solid #e2e8f0;font-weight:700;font-size:13px;background:#f8fafc;">Phone</td><td style="padding:10px;border:1px solid #e2e8f0;font-size:13px;">${escapeHtml(phone || "N/A")}</td></tr>
          <tr><td style="padding:10px;border:1px solid #e2e8f0;font-weight:700;font-size:13px;background:#f8fafc;">Pillar Interest</td><td style="padding:10px;border:1px solid #e2e8f0;font-size:13px;">${safePillar}</td></tr>
          <tr><td style="padding:10px;border:1px solid #e2e8f0;font-weight:700;font-size:13px;background:#f8fafc;">Message</td><td style="padding:10px;border:1px solid #e2e8f0;font-size:13px;">${escapeHtml(message || "N/A")}</td></tr>
        </table>

        ${resultsTable}

        ${materialsHtml}

        <hr style="border:none;border-top:1px solid #e2e8f0;margin:20px 0;" />
        <p style="font-size:10px;color:#94a3b8;">Automated lead notification from corporatelab.io · ${new Date().toISOString().slice(0, 10)}</p>
      </div>
    </div>`;

    // Send both emails in parallel
    const [clientRes, adminRes] = await Promise.all([
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${RESEND_API_KEY}` },
        body: JSON.stringify({
          from: "Corporate Lab <info@corporatelab.io>",
          to: [email],
          subject: "Building the Future with Corporate Lab",
          html: clientHtml,
        }),
      }),
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${RESEND_API_KEY}` },
        body: JSON.stringify({
          from: "Corporate Lab <info@corporatelab.io>",
          to: ["info@corporatelab.io"],
          subject: `NEW HIGH-VALUE LEAD: ${name || "Unknown"} — ${pillar_interest || "General"}`,
          html: adminHtml,
        }),
      }),
    ]);

    const clientResult = await clientRes.json();
    const adminResult = await adminRes.json();
    if (!clientRes.ok) console.error("Client email error:", clientResult);
    if (!adminRes.ok) console.error("Admin email error:", adminResult);

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error:", error);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});

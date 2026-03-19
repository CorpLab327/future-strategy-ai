import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatCurrency(val: number, prefix = "$"): string {
  if (val >= 1_000_000) return `${prefix}${(val / 1_000_000).toFixed(1)}M`;
  if (val >= 1_000) return `${prefix}${(val / 1_000).toFixed(0)}K`;
  return `${prefix}${val.toFixed(0)}`;
}

function buildCalcSummaryHtml(data: any): string {
  if (!data) return "";
  const rows = [
    `<tr><td colspan="2" style="padding:12px 8px 6px;font-weight:bold;font-size:14px;color:#1e293b;border-bottom:2px solid #FF5F1F;">📊 ${escapeHtml(data.tool)}</td></tr>`,
  ];

  if (data.inputs) {
    rows.push(`<tr><td colspan="2" style="padding:8px;font-weight:600;font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#94a3b8;">Inputs</td></tr>`);
    for (const [k, v] of Object.entries(data.inputs)) {
      const label = k.replace(/([A-Z])/g, " $1").replace(/^./, (s: string) => s.toUpperCase());
      rows.push(`<tr><td style="padding:4px 8px;color:#64748b;font-size:13px;">${escapeHtml(label)}</td><td style="padding:4px 8px;font-size:13px;color:#1e293b;">${escapeHtml(String(v))}</td></tr>`);
    }
  }
  if (data.results) {
    rows.push(`<tr><td colspan="2" style="padding:8px;font-weight:600;font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#94a3b8;">Results</td></tr>`);
    for (const [k, v] of Object.entries(data.results)) {
      const label = k.replace(/([A-Z])/g, " $1").replace(/^./, (s: string) => s.toUpperCase());
      const val = typeof v === "number" ? (k.toLowerCase().includes("yield") || k.toLowerCase().includes("multiplier") ? `${v}` : formatCurrency(v as number)) : String(v);
      rows.push(`<tr><td style="padding:4px 8px;color:#64748b;font-size:13px;">${escapeHtml(label)}</td><td style="padding:4px 8px;font-size:13px;font-weight:600;color:#FF5F1F;">${escapeHtml(val)}</td></tr>`);
    }
  }

  return `<table style="width:100%;border-collapse:collapse;margin-top:16px;background:#f8fafc;border-radius:8px;overflow:hidden;">${rows.join("")}</table>`;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, phone, pillar_interest, message, calculator_data } = await req.json();

    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    if (!RESEND_API_KEY) {
      console.error("Missing RESEND_API_KEY");
      return new Response(JSON.stringify({ error: "Service configuration error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const safeName = escapeHtml(name || "");
    const safePillar = escapeHtml(pillar_interest || "our services");
    const siteUrl = "https://corporatelab.io";

    // ─── Email 1: Client Confirmation ───
    const clientHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 24px; color: #1e293b;">
        <div style="text-align:center;margin-bottom:32px;">
          <h1 style="font-size:24px;font-weight:700;margin:0 0 4px;color:#0f172a;">Corporate Lab</h1>
          <p style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#94a3b8;margin:0;">AI · Infrastructure · Capital</p>
        </div>

        <h2 style="font-size:20px;font-weight:600;color:#0f172a;margin-bottom:8px;">Building the Future Together</h2>

        <p style="font-size:14px;line-height:1.7;color:#475569;">
          Dear ${safeName},
        </p>
        <p style="font-size:14px;line-height:1.7;color:#475569;">
          Thank you for your interest in <strong>${safePillar}</strong>. We've received your enquiry and our team is already reviewing it.
        </p>

        <div style="background:#fff7ed;border-left:3px solid #FF5F1F;padding:16px 20px;margin:24px 0;border-radius:0 8px 8px 0;">
          <p style="font-size:13px;color:#475569;margin:0 0 4px;font-weight:600;">What Happens Next</p>
          <p style="font-size:13px;color:#64748b;margin:0;">A senior advisor will contact you within 24 hours to discuss a tailored strategy for your goals.</p>
        </div>

        ${calculator_data ? `
        <p style="font-size:14px;line-height:1.7;color:#475569;">
          Your personalised model results are saved. You can revisit our interactive tools anytime:
        </p>
        <div style="text-align:center;margin:20px 0;">
          <a href="${siteUrl}/#performance-engines" style="display:inline-block;background:#FF5F1F;color:#ffffff;text-decoration:none;padding:12px 28px;border-radius:6px;font-size:13px;font-weight:600;">View Your ROI Results →</a>
        </div>
        ` : ""}

        <hr style="border:none;border-top:1px solid #e2e8f0;margin:32px 0;" />
        <p style="font-size:11px;color:#94a3b8;text-align:center;">
          Corporate Lab · AI, Infrastructure & Capital Markets<br/>
          Hong Kong · London · Dubai
        </p>
      </div>
    `;

    // ─── Email 2: Admin Lead Notification ───
    const calcSection = buildCalcSummaryHtml(calculator_data);
    const adminHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #1e293b;">
        <h2 style="font-size:18px;font-weight:700;color:#0f172a;margin-bottom:16px;">🔔 New Lead — ${safePillar}</h2>

        <table style="border-collapse:collapse;width:100%;">
          <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:600;font-size:13px;width:140px;">Name</td><td style="padding:8px;border:1px solid #e2e8f0;font-size:13px;">${safeName}</td></tr>
          <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:600;font-size:13px;">Email</td><td style="padding:8px;border:1px solid #e2e8f0;font-size:13px;">${escapeHtml(email || "N/A")}</td></tr>
          <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:600;font-size:13px;">Phone</td><td style="padding:8px;border:1px solid #e2e8f0;font-size:13px;">${escapeHtml(phone || "N/A")}</td></tr>
          <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:600;font-size:13px;">Pillar Interest</td><td style="padding:8px;border:1px solid #e2e8f0;font-size:13px;">${safePillar}</td></tr>
          <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:600;font-size:13px;">Message</td><td style="padding:8px;border:1px solid #e2e8f0;font-size:13px;">${escapeHtml(message || "N/A")}</td></tr>
        </table>

        ${calcSection}

        <hr style="border:none;border-top:1px solid #e2e8f0;margin:24px 0;" />
        <p style="font-size:11px;color:#94a3b8;">Automated lead notification from corporatelab.io</p>
      </div>
    `;

    // Send both emails in parallel
    const [clientRes, adminRes] = await Promise.all([
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: "Corporate Lab <info@corporatelab.io>",
          to: [email],
          subject: "Building the Future with Corporate Lab",
          html: clientHtml,
        }),
      }),
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: "Corporate Lab <info@corporatelab.io>",
          to: ["info@corporatelab.io"],
          subject: `New Lead: ${pillar_interest || "General"} — ${name || "Unknown"}`,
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
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

function esc(str: string): string {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function formatCurrency(val: number, prefix = "$"): string {
  if (val >= 1e9) return `${prefix}${(val / 1e9).toFixed(1)}B`;
  if (val >= 1e6) return `${prefix}${(val / 1e6).toFixed(0)}M`;
  if (val >= 1e3) return `${prefix}${(val / 1e3).toFixed(0)}K`;
  return `${prefix}${val.toFixed(0)}`;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, company, venture_data } = await req.json();
    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    if (!RESEND_API_KEY) {
      console.error("Missing RESEND_API_KEY");
      return new Response(JSON.stringify({ error: "Service configuration error" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const d = venture_data || {};
    const pillars = (d.pillars || []).join(" + ");
    const safeName = esc(name || "");
    const safeCompany = esc(company || "");
    const safePillars = esc(pillars);
    const siteUrl = "https://corporatelab.io";

    // ─── Client Email: Strategic Investment Brief ───
    const clientHtml = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;max-width:600px;margin:0 auto;color:#1e293b;background:#ffffff;">
      <div style="background:#0f172a;padding:32px 24px;text-align:center;">
        <h1 style="font-size:20px;font-weight:700;color:#ffffff;margin:0 0 4px;">Corporate Lab</h1>
        <p style="font-size:10px;letter-spacing:3px;text-transform:uppercase;color:#94a3b8;margin:0;">Strategic Operational Pathway</p>
      </div>

      <div style="padding:32px 24px;">
        <h2 style="font-size:20px;font-weight:700;color:#0f172a;margin:0 0 8px;">Strategic Operational Pathway</h2>
        <p style="font-size:12px;color:#94a3b8;margin:0 0 20px;">${safePillars}</p>

        <p style="font-size:14px;line-height:1.7;color:#475569;margin:0 0 20px;">
          Dear ${safeName}, thank you for using the Venture Architect. Below is your personalised strategic pathway.
        </p>

        <!-- Executive Summary -->
        <div style="background:#f8fafc;border-radius:8px;padding:20px;margin:0 0 24px;">
          <h3 style="font-size:13px;font-weight:700;color:#0f172a;margin:0 0 8px;">1. Executive Summary</h3>
          <p style="font-size:13px;color:#475569;line-height:1.6;margin:0;">
            This document outlines a strategic advisory pathway for a multi-pillar project involving <strong>${safePillars}</strong>
            with a capital allocation of <strong>${formatCurrency(d.capitalAllocation || 0)}</strong> over a <strong>${d.targetHorizon || 3}-year</strong> horizon.
          </p>
        </div>

        <!-- KPIs -->
        <table style="width:100%;border-collapse:collapse;margin:0 0 24px;">
          <tr>
            <td style="padding:16px;text-align:center;border:1px solid #f1f5f9;width:33%;">
              <p style="font-size:9px;text-transform:uppercase;letter-spacing:2px;color:#94a3b8;margin:0 0 4px;">Projected ROI</p>
              <p style="font-size:20px;font-weight:700;color:#FF5F1F;margin:0;">${esc(d.roiRange || "—")}</p>
            </td>
            <td style="padding:16px;text-align:center;border:1px solid #f1f5f9;width:33%;">
              <p style="font-size:9px;text-transform:uppercase;letter-spacing:2px;color:#94a3b8;margin:0 0 4px;">Synergy Uplift</p>
              <p style="font-size:20px;font-weight:700;color:#FF5F1F;margin:0;">+${d.synergyBonus || 0}%</p>
            </td>
            <td style="padding:16px;text-align:center;border:1px solid #f1f5f9;width:33%;">
              <p style="font-size:9px;text-transform:uppercase;letter-spacing:2px;color:#94a3b8;margin:0 0 4px;">Capital</p>
              <p style="font-size:20px;font-weight:700;color:#0f172a;margin:0;">${formatCurrency(d.capitalAllocation || 0)}</p>
            </td>
          </tr>
        </table>

        <!-- Operational Roadmap -->
        <h3 style="font-size:13px;font-weight:700;color:#0f172a;margin:0 0 16px;">2. The Operational Roadmap</h3>

        <div style="border-left:3px solid #FF5F1F;padding-left:20px;margin:0 0 16px;">
          <p style="font-size:10px;color:#FF5F1F;font-weight:700;text-transform:uppercase;letter-spacing:2px;margin:0 0 2px;">Phase I — Month 0–6</p>
          <p style="font-size:13px;font-weight:600;color:#0f172a;margin:0 0 4px;">Strategic Consultancy & Setup</p>
          <p style="font-size:12px;color:#475569;margin:0;">Suenos Group Ltd provides infrastructure consulting, regulatory alignment, and market analysis.</p>
        </div>
        <div style="border-left:3px solid #FF5F1F;padding-left:20px;margin:0 0 16px;">
          <p style="font-size:10px;color:#FF5F1F;font-weight:700;text-transform:uppercase;letter-spacing:2px;margin:0 0 2px;">Phase II — Month 6–18</p>
          <p style="font-size:13px;font-weight:600;color:#0f172a;margin:0 0 4px;">Operational Implementation</p>
          <p style="font-size:12px;color:#475569;margin:0;">Implementation of AI models, solar-integrated construction management, and revenue generation.</p>
        </div>
        <div style="border-left:3px solid #FF5F1F;padding-left:20px;margin:0 0 24px;">
          <p style="font-size:10px;color:#FF5F1F;font-weight:700;text-transform:uppercase;letter-spacing:2px;margin:0 0 2px;">Phase III — Month 18–36</p>
          <p style="font-size:13px;font-weight:600;color:#0f172a;margin:0 0 4px;">Capital Appreciation & Liquidity</p>
          <p style="font-size:12px;color:#475569;margin:0;">Strategic pathfinding for Nasdaq readiness and institutional investor positioning.</p>
        </div>

        <!-- ROI Multipliers -->
        <div style="background:#fff7ed;border-left:3px solid #FF5F1F;padding:16px 20px;margin:0 0 24px;border-radius:0 6px 6px 0;">
          <h3 style="font-size:13px;font-weight:700;color:#0f172a;margin:0 0 4px;">3. Projected ROI Multipliers</h3>
          <p style="font-size:12px;color:#475569;margin:0;">
            By integrating ${safePillars}, we project an efficiency uplift of <strong style="color:#FF5F1F;">+${d.synergyBonus || 0}%</strong>
            with a target return of <strong style="color:#FF5F1F;">${esc(d.roiRange || "—")} p.a.</strong>
          </p>
        </div>

        <!-- CTA -->
        <div style="text-align:center;margin:28px 0;">
          <a href="${siteUrl}/contact" style="display:inline-block;background:#FF5F1F;color:#ffffff;text-decoration:none;padding:14px 32px;border-radius:6px;font-size:13px;font-weight:700;">Request a Technical Deep-Dive →</a>
        </div>

        <!-- Disclaimer -->
        <div style="border-top:1px solid #e2e8f0;padding-top:16px;margin-top:24px;">
          <p style="font-size:10px;color:#94a3b8;line-height:1.5;margin:0;">
            <strong>Legal Disclaimer:</strong> This pathway is for strategic consultancy purposes only. Suenos Group Ltd acts as a consultant and referrer only. 
            We do not provide direct money exchange or regulated financial services. All projections are illustrative and based on industry benchmarks. 
            Past performance does not guarantee future results. Corporate Lab is a brand of Suenos Group Ltd.
          </p>
        </div>
      </div>

      <div style="background:#f8fafc;padding:16px 24px;text-align:center;">
        <p style="font-size:10px;color:#94a3b8;margin:0;">Corporate Lab · AI, Infrastructure & Capital Markets</p>
        <p style="font-size:10px;color:#94a3b8;margin:4px 0 0;">Hong Kong · London · Dubai</p>
      </div>
    </div>`;

    // ─── Admin Email ───
    const adminHtml = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;max-width:600px;margin:0 auto;color:#1e293b;">
      <div style="background:#FF5F1F;padding:16px 24px;">
        <h1 style="font-size:16px;font-weight:700;color:#ffffff;margin:0;">🏗️ VENTURE ARCHITECT — NEW LEAD</h1>
      </div>
      <div style="padding:24px;">
        <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
          <tr><td style="padding:10px;border:1px solid #e2e8f0;font-weight:700;font-size:13px;width:140px;background:#f8fafc;">Name</td><td style="padding:10px;border:1px solid #e2e8f0;font-size:13px;">${safeName}</td></tr>
          <tr><td style="padding:10px;border:1px solid #e2e8f0;font-weight:700;font-size:13px;background:#f8fafc;">Email</td><td style="padding:10px;border:1px solid #e2e8f0;font-size:13px;">${esc(email || "N/A")}</td></tr>
          <tr><td style="padding:10px;border:1px solid #e2e8f0;font-weight:700;font-size:13px;background:#f8fafc;">Company</td><td style="padding:10px;border:1px solid #e2e8f0;font-size:13px;">${safeCompany || "N/A"}</td></tr>
          <tr><td style="padding:10px;border:1px solid #e2e8f0;font-weight:700;font-size:13px;background:#f8fafc;">Pillars</td><td style="padding:10px;border:1px solid #e2e8f0;font-size:13px;font-weight:700;color:#FF5F1F;">${safePillars}</td></tr>
          <tr><td style="padding:10px;border:1px solid #e2e8f0;font-weight:700;font-size:13px;background:#f8fafc;">Capital</td><td style="padding:10px;border:1px solid #e2e8f0;font-size:13px;">${formatCurrency(d.capitalAllocation || 0)}</td></tr>
          <tr><td style="padding:10px;border:1px solid #e2e8f0;font-weight:700;font-size:13px;background:#f8fafc;">Horizon</td><td style="padding:10px;border:1px solid #e2e8f0;font-size:13px;">${d.targetHorizon || 3} Years</td></tr>
          <tr><td style="padding:10px;border:1px solid #e2e8f0;font-weight:700;font-size:13px;background:#f8fafc;">Projected ROI</td><td style="padding:10px;border:1px solid #e2e8f0;font-size:13px;font-weight:700;color:#FF5F1F;">${esc(d.roiRange || "—")}</td></tr>
          <tr><td style="padding:10px;border:1px solid #e2e8f0;font-weight:700;font-size:13px;background:#f8fafc;">Synergy Uplift</td><td style="padding:10px;border:1px solid #e2e8f0;font-size:13px;color:#FF5F1F;">+${d.synergyBonus || 0}%</td></tr>
        </table>
        <hr style="border:none;border-top:1px solid #e2e8f0;margin:20px 0;" />
        <p style="font-size:10px;color:#94a3b8;">Venture Architect lead from corporatelab.io · ${new Date().toISOString().slice(0, 10)}</p>
      </div>
    </div>`;

    const [clientRes, adminRes] = await Promise.all([
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${RESEND_API_KEY}` },
        body: JSON.stringify({
          from: "Corporate Lab <info@corporatelab.io>",
          to: [email],
          subject: `Strategic Operational Pathway: ${pillars}`,
          html: clientHtml,
        }),
      }),
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${RESEND_API_KEY}` },
        body: JSON.stringify({
          from: "Corporate Lab <info@corporatelab.io>",
          to: ["info@corporatelab.io"],
          subject: `VENTURE ARCHITECT LEAD: ${name || "Unknown"} — ${pillars}`,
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

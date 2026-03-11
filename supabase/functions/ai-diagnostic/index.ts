import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

function buildScoreTable(revScore: number, tmScore: number, mktScore: number, mdlScore: number, capScore: number, capitalReadinessScore: number) {
  return `
| Factor | Weight | Score |
|--------|--------|-------|
| **Revenue Maturity** | 20% | ${revScore}/100 |
| **Team Size & Readiness** | 15% | ${tmScore}/100 |
| **Market Growth Potential** | 20% | ${mktScore}/100 |
| **Business Model Scalability** | 25% | ${mdlScore}/100 |
| **Capital Structure** | 20% | ${capScore}/100 |

**Overall Score: ${capitalReadinessScore} / 100**`;
}

function buildEmailHtml(report: string, companyName: string, capitalReadinessScore: number) {
  // Convert markdown to basic HTML
  let html = report
    .replace(/^## (.+)$/gm, '<h2 style="color:#3B82F6;border-bottom:1px solid #1F2937;padding-bottom:8px;margin-top:28px;">$1</h2>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/^\- (.+)$/gm, '<li style="margin:4px 0;color:#D1D5DB;">$1</li>')
    .replace(/^\d+\. (.+)$/gm, '<li style="margin:4px 0;color:#D1D5DB;">$1</li>')
    .replace(/\|(.+)\|/g, (match) => {
      const cells = match.split('|').filter(c => c.trim());
      if (cells.every(c => c.trim().match(/^-+$/))) return '';
      const tag = cells.some(c => c.includes('**')) ? 'td' : 'td';
      return '<tr>' + cells.map(c => `<${tag} style="padding:6px 12px;border:1px solid #374151;color:#D1D5DB;">${c.trim()}</${tag}>`).join('') + '</tr>';
    })
    .replace(/\n{2,}/g, '</p><p style="color:#D1D5DB;line-height:1.7;">')
    .replace(/\n/g, '<br>');

  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#0B0F19;font-family:Arial,Helvetica,sans-serif;">
  <div style="max-width:680px;margin:0 auto;padding:40px 24px;">
    <!-- Header -->
    <div style="text-align:center;padding:32px 0;border-bottom:1px solid #1F2937;">
      <h1 style="margin:0;font-size:28px;color:#FFFFFF;letter-spacing:1px;">CorporateLab</h1>
      <p style="margin:8px 0 0;color:#6B7280;font-size:13px;letter-spacing:2px;text-transform:uppercase;">AI Business Diagnostic Report</p>
    </div>

    <!-- Score Banner -->
    <div style="margin:28px 0;padding:24px;background:linear-gradient(135deg,#1E3A5F,#2D1B69);border-radius:12px;text-align:center;">
      <p style="margin:0 0 4px;color:#9CA3AF;font-size:12px;text-transform:uppercase;letter-spacing:2px;">Capital Readiness Score</p>
      <p style="margin:0;font-size:48px;font-weight:bold;color:#3B82F6;">${capitalReadinessScore}<span style="font-size:20px;color:#6B7280;">/100</span></p>
      <p style="margin:8px 0 0;color:#9CA3AF;font-size:13px;">Prepared for ${companyName}</p>
    </div>

    <!-- Report Content -->
    <div style="padding:20px 0;color:#D1D5DB;line-height:1.7;font-size:14px;">
      <p style="color:#D1D5DB;line-height:1.7;">${html}</p>
    </div>

    <!-- CTA -->
    <div style="text-align:center;padding:32px 0;border-top:1px solid #1F2937;">
      <p style="color:#9CA3AF;font-size:14px;margin:0 0 16px;">Ready to accelerate your growth?</p>
      <a href="https://corporatelab.io/contact" style="display:inline-block;padding:14px 32px;background:linear-gradient(135deg,#3B82F6,#8B5CF6);color:#FFFFFF;text-decoration:none;border-radius:8px;font-weight:bold;font-size:14px;">Book Strategy Call</a>
    </div>

    <!-- Footer -->
    <div style="text-align:center;padding:24px 0;border-top:1px solid #1F2937;">
      <p style="margin:0;color:#6B7280;font-size:12px;">CorporateLab · AI Capital Intelligence Platform</p>
      <p style="margin:4px 0 0;color:#4B5563;font-size:11px;">A product of Suenos Group Ltd</p>
      <p style="margin:8px 0 0;color:#4B5563;font-size:11px;">info@corporatelab.io · +852 9873 8988</p>
    </div>
  </div>
</body>
</html>`;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const {
      industry, annualRevenue, growthStage, capitalNeeds, challenges, companyName,
      teamSize, businessModel, geographicMarket, startupCategory, technologies,
      capitalUsePlan, longTermAmbition, decisionRole, fullName, email,
    } = await req.json();

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    if (!RESEND_API_KEY) throw new Error("RESEND_API_KEY is not configured");

    // ── Deterministic Capital Readiness Score Algorithm ──
    const revenueScores: Record<string, number> = {
      "Pre-revenue": 15, "Under $500K": 40, "$500K – $5M": 70, "$5M – $50M": 85, "$50M+": 95,
    };
    const teamScores: Record<string, number> = {
      "Solo founder": 20, "2–5 people": 40, "6–15 people": 65, "16–50 people": 80, "50+": 90,
    };
    const stageMarketGrowthScores: Record<string, number> = {
      "Idea stage": 15, "MVP built": 35, "Early traction": 60, "Scaling": 80, "Mature business": 90,
    };
    const modelScalabilityScores: Record<string, number> = {
      "B2B SaaS": 85, "AI Platform": 90, "Marketplace": 75, "Subscription": 80,
      "B2C Product": 65, "Services / Agency": 35, "Other": 50,
    };
    const capitalStructureScores: Record<string, number> = {
      "Not seeking capital": 70, "Under $500K": 60, "$500K – $1M": 55,
      "$1M – $5M": 50, "$5M – $10M": 45, "$10M+": 40,
    };

    const revScore = revenueScores[annualRevenue] ?? 30;
    const tmScore = teamScores[teamSize] ?? 40;
    const mktScore = stageMarketGrowthScores[growthStage] ?? 35;
    const mdlScore = modelScalabilityScores[businessModel] ?? 50;
    const capScore = capitalStructureScores[capitalNeeds] ?? 50;

    const capitalReadinessScore = Math.round(
      revScore * 0.20 + tmScore * 0.15 + mktScore * 0.20 + mdlScore * 0.25 + capScore * 0.20
    );

    const challengesList = Array.isArray(challenges) ? challenges.join(", ") : challenges || "Not specified";
    const techList = Array.isArray(technologies) ? technologies.join(", ") : technologies || "Not specified";
    const capitalUseList = Array.isArray(capitalUsePlan) ? capitalUsePlan.join(", ") : capitalUsePlan || "Not specified";

    const systemPrompt = `You are a senior business strategist and capital advisory consultant. Analyze the business and produce a structured diagnostic report.

IMPORTANT: Structure the report with these EXACT section headers:

## Introduction
A brief personalized introduction addressing the founder/CEO by name if available, explaining the purpose of this diagnostic.

## Business Overview
Analyze the company's current positioning based on industry, stage, model, team, and market. 2-3 paragraphs.

## Capital Readiness Score
Present the score as **${capitalReadinessScore} / 100** and include this breakdown:
${buildScoreTable(revScore, tmScore, mktScore, mdlScore, capScore, capitalReadinessScore)}

Explain what these scores mean for this specific company.

## Key Challenges Identified
Based on their stated challenges (${challengesList}), identify 3 specific risks with mitigation strategies. Bold each risk name.

## Growth Opportunities
Identify 3 realistic opportunities based on their tech stack, market, and ambition. Bold each opportunity. Provide practical first steps.

## Strategic Recommendations
Provide 4-5 actionable recommendations covering capital strategy, technology, operations, and growth. Include recommended capital instrument and timing.

## Next Steps with CorporateLab
3 specific next steps for engaging with CorporateLab's services. Reference the strategy call, AI innovation services, and capital advisory.

RULES:
- Use the Capital Readiness Score of ${capitalReadinessScore}/100 exactly as given.
- Be specific — reference their industry, stage, team, revenue, market, challenges, technologies, and ambition.
- Professional tone like McKinsey or BCG.
- Use markdown formatting.
- Do NOT include generic filler.`;

    const userPrompt = `Business Profile:
- Company: ${companyName}
- Contact: ${fullName || "Not provided"} (${email})
- Industry: ${industry}
- Startup Category: ${startupCategory || "Not specified"}
- Annual Revenue: ${annualRevenue}
- Company Stage: ${growthStage}
- Team Size: ${teamSize || "Not specified"}
- Business Model: ${businessModel || "Not specified"}
- Decision Role: ${decisionRole || "Not specified"}
- Biggest Challenges: ${challengesList}
- Technologies Used: ${techList}
- Capital Needed (Next 12 Months): ${capitalNeeds}
- Capital Use Plan: ${capitalUseList}
- Long-Term Ambition: ${longTermAmbition || "Not specified"}
- Geographic Market: ${geographicMarket || "Not specified"}

Generate a strategic diagnostic report.`;

    // Generate report (non-streaming)
    console.log("Generating AI report for", companyName);
    const aiResponse = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      }),
    });

    if (!aiResponse.ok) {
      const errText = await aiResponse.text();
      console.error("AI gateway error:", aiResponse.status, errText);
      throw new Error(`AI generation failed (${aiResponse.status})`);
    }

    const aiData = await aiResponse.json();
    const reportContent = aiData.choices?.[0]?.message?.content || "";
    if (!reportContent) throw new Error("Empty report generated");

    console.log("Report generated, sending emails...");

    // Build email HTML
    const emailHtml = buildEmailHtml(reportContent, companyName, capitalReadinessScore);
    const subject = `Your CorporateLab AI Diagnostic Report — ${companyName}`;

    // Send email to user
    const userEmailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "CorporateLab <diagnostics@corporatelab.io>",
        to: [email],
        subject,
        html: emailHtml,
      }),
    });

    if (!userEmailRes.ok) {
      const errText = await userEmailRes.text();
      console.error("Resend error (user):", userEmailRes.status, errText);
      // Don't throw — still try to send admin copy
    } else {
      console.log("Email sent to user:", email);
    }

    // Send copy to admin
    const adminEmailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "CorporateLab <diagnostics@corporatelab.io>",
        to: ["info@corporatelab.io"],
        subject: `[New Diagnostic] ${companyName} — ${fullName || email}`,
        html: emailHtml,
      }),
    });

    if (!adminEmailRes.ok) {
      console.error("Resend error (admin):", adminEmailRes.status, await adminEmailRes.text());
    } else {
      console.log("Email sent to admin");
    }

    return new Response(
      JSON.stringify({
        success: true,
        capitalReadinessScore,
        message: "Report generated and emailed successfully",
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (e) {
    console.error("Diagnostic error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});

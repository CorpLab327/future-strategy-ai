import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { PDFDocument, rgb, StandardFonts } from "npm:pdf-lib@1.17.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// ── Color palette ──
const DARK_BG = rgb(11 / 255, 15 / 255, 25 / 255);       // #0B0F19
const CARD_BG = rgb(31 / 255, 41 / 255, 55 / 255);        // #1F2937
const ACCENT_BLUE = rgb(59 / 255, 130 / 255, 246 / 255);   // #3B82F6
const ACCENT_PURPLE = rgb(139 / 255, 92 / 255, 246 / 255); // #8B5CF6
const ACCENT_CYAN = rgb(34 / 255, 211 / 255, 238 / 255);   // #22D3EE
const WHITE = rgb(1, 1, 1);
const LIGHT_TEXT = rgb(229 / 255, 231 / 255, 235 / 255);   // #E5E7EB
const MID_TEXT = rgb(156 / 255, 163 / 255, 175 / 255);     // #9CA3AF
const DIM_TEXT = rgb(107 / 255, 114 / 255, 128 / 255);     // #6B7280

function wrapText(text: string, maxWidth: number, font: any, fontSize: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let currentLine = '';
  for (const word of words) {
    const test = currentLine ? `${currentLine} ${word}` : word;
    if (font.widthOfTextAtSize(test, fontSize) > maxWidth) {
      if (currentLine) lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = test;
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines;
}

function drawBar(page: any, x: number, y: number, width: number, height: number, value: number, maxVal: number, color: any) {
  // Background bar
  page.drawRectangle({ x, y, width, height, color: rgb(255 / 255, 255 / 255, 255 / 255), opacity: 0.08 });
  // Value bar
  const barWidth = (value / maxVal) * width;
  page.drawRectangle({ x, y, width: barWidth, height, color, opacity: 0.85 });
}

async function generatePDF(
  reportContent: string,
  companyName: string,
  fullName: string,
  capitalReadinessScore: number,
  revScore: number,
  tmScore: number,
  mktScore: number,
  mdlScore: number,
  capScore: number,
  formData: any
) {
  const pdf = PDFDocument.create();
  const doc = await pdf;
  const helvetica = await doc.embedFont(StandardFonts.Helvetica);
  const helveticaBold = await doc.embedFont(StandardFonts.HelveticaBold);
  const pageWidth = 595;
  const pageHeight = 842;
  const margin = 50;
  const contentWidth = pageWidth - margin * 2;

  // ── COVER PAGE ──
  const cover = doc.addPage([pageWidth, pageHeight]);
  cover.drawRectangle({ x: 0, y: 0, width: pageWidth, height: pageHeight, color: DARK_BG });

  // Decorative accent line
  cover.drawRectangle({ x: margin, y: pageHeight - 120, width: 60, height: 4, color: ACCENT_BLUE });
  cover.drawRectangle({ x: margin + 65, y: pageHeight - 120, width: 30, height: 4, color: ACCENT_PURPLE });

  cover.drawText("CorporateLab", { x: margin, y: pageHeight - 170, size: 32, font: helveticaBold, color: WHITE });
  cover.drawText("AI Business Diagnostic Report", { x: margin, y: pageHeight - 200, size: 16, font: helvetica, color: ACCENT_BLUE });

  // Divider
  cover.drawRectangle({ x: margin, y: pageHeight - 230, width: contentWidth, height: 1, color: rgb(1, 1, 1), opacity: 0.1 });

  cover.drawText("Prepared for:", { x: margin, y: pageHeight - 270, size: 11, font: helvetica, color: DIM_TEXT });
  cover.drawText(companyName, { x: margin, y: pageHeight - 295, size: 22, font: helveticaBold, color: WHITE });
  if (fullName) {
    cover.drawText(fullName, { x: margin, y: pageHeight - 320, size: 13, font: helvetica, color: MID_TEXT });
  }

  cover.drawText("Date:", { x: margin, y: pageHeight - 370, size: 11, font: helvetica, color: DIM_TEXT });
  cover.drawText(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }), {
    x: margin, y: pageHeight - 390, size: 13, font: helvetica, color: LIGHT_TEXT,
  });

  // Capital Readiness Score on cover
  const scoreBoxY = pageHeight - 520;
  cover.drawRectangle({ x: margin, y: scoreBoxY, width: contentWidth, height: 100, color: CARD_BG, opacity: 0.6 });
  cover.drawText("CAPITAL READINESS SCORE", { x: margin + 20, y: scoreBoxY + 70, size: 10, font: helveticaBold, color: DIM_TEXT });
  cover.drawText(`${capitalReadinessScore}`, { x: margin + 20, y: scoreBoxY + 25, size: 40, font: helveticaBold, color: ACCENT_BLUE });
  cover.drawText("/ 100", { x: margin + 20 + helveticaBold.widthOfTextAtSize(`${capitalReadinessScore}`, 40) + 5, y: scoreBoxY + 35, size: 16, font: helvetica, color: DIM_TEXT });

  // Score bar on cover
  drawBar(cover, margin + 200, scoreBoxY + 30, contentWidth - 220, 16, capitalReadinessScore, 100, ACCENT_BLUE);

  // Footer on cover
  cover.drawRectangle({ x: margin, y: 60, width: contentWidth, height: 1, color: rgb(1, 1, 1), opacity: 0.1 });
  cover.drawText("CorporateLab · AI Capital Intelligence Platform", { x: margin, y: 40, size: 9, font: helvetica, color: DIM_TEXT });
  cover.drawText("A product of Suenos Group Ltd", { x: margin, y: 26, size: 8, font: helvetica, color: DIM_TEXT });

  // ── SCORE BREAKDOWN PAGE ──
  const scorePage = doc.addPage([pageWidth, pageHeight]);
  scorePage.drawRectangle({ x: 0, y: 0, width: pageWidth, height: pageHeight, color: DARK_BG });

  let sy = pageHeight - 70;
  scorePage.drawText("Capital Readiness Score Breakdown", { x: margin, y: sy, size: 18, font: helveticaBold, color: WHITE });
  sy -= 10;
  scorePage.drawRectangle({ x: margin, y: sy, width: 80, height: 3, color: ACCENT_BLUE });
  sy -= 35;

  const factors = [
    { label: "Revenue Maturity", score: revScore, weight: "20%" },
    { label: "Team Size & Readiness", score: tmScore, weight: "15%" },
    { label: "Market Growth Potential", score: mktScore, weight: "20%" },
    { label: "Business Model Scalability", score: mdlScore, weight: "25%" },
    { label: "Capital Structure", score: capScore, weight: "20%" },
  ];

  for (const f of factors) {
    scorePage.drawText(f.label, { x: margin, y: sy, size: 11, font: helveticaBold, color: LIGHT_TEXT });
    scorePage.drawText(`${f.score}/100 (${f.weight})`, { x: margin + 280, y: sy, size: 10, font: helvetica, color: MID_TEXT });
    sy -= 8;
    drawBar(scorePage, margin, sy - 12, contentWidth, 12, f.score, 100,
      f.score >= 70 ? ACCENT_CYAN : f.score >= 40 ? ACCENT_BLUE : ACCENT_PURPLE);
    sy -= 30;
  }

  // ── FOUNDER BENCHMARK COMPARISON ──
  sy -= 20;
  scorePage.drawText("Founder Benchmark Comparison", { x: margin, y: sy, size: 16, font: helveticaBold, color: WHITE });
  sy -= 10;
  scorePage.drawRectangle({ x: margin, y: sy, width: 60, height: 3, color: ACCENT_PURPLE });
  sy -= 35;

  const benchmarks = [
    { label: "Your Score", value: capitalReadinessScore, color: ACCENT_BLUE },
    { label: "Average Founder Score", value: 52, color: MID_TEXT },
    { label: "Top 20% Founder Score", value: 78, color: ACCENT_CYAN },
  ];

  for (const b of benchmarks) {
    scorePage.drawText(b.label, { x: margin, y: sy, size: 11, font: helveticaBold, color: LIGHT_TEXT });
    scorePage.drawText(`${b.value}/100`, { x: margin + 320, y: sy, size: 11, font: helveticaBold, color: b.color });
    sy -= 8;
    drawBar(scorePage, margin, sy - 14, contentWidth, 14, b.value, 100, b.color);
    sy -= 35;
  }

  // Page footer
  scorePage.drawRectangle({ x: margin, y: 60, width: contentWidth, height: 1, color: rgb(1, 1, 1), opacity: 0.1 });
  scorePage.drawText("CorporateLab · Confidential", { x: margin, y: 40, size: 8, font: helvetica, color: DIM_TEXT });
  scorePage.drawText("Page 2", { x: pageWidth - margin - 30, y: 40, size: 8, font: helvetica, color: DIM_TEXT });

  // ── REPORT CONTENT PAGES ──
  // Parse the markdown report into sections
  const sections = reportContent.split(/^## /m).filter(Boolean);
  let pageNum = 3;

  let currentPage = doc.addPage([pageWidth, pageHeight]);
  currentPage.drawRectangle({ x: 0, y: 0, width: pageWidth, height: pageHeight, color: DARK_BG });
  let cy = pageHeight - 70;

  for (const section of sections) {
    const lines = section.split('\n');
    const title = lines[0].replace(/[#*]/g, '').trim();
    const body = lines.slice(1).join('\n').trim();

    // Check if we need a new page
    if (cy < 200) {
      // Footer on current page
      currentPage.drawRectangle({ x: margin, y: 60, width: contentWidth, height: 1, color: rgb(1, 1, 1), opacity: 0.1 });
      currentPage.drawText(`Page ${pageNum}`, { x: pageWidth - margin - 30, y: 40, size: 8, font: helvetica, color: DIM_TEXT });
      pageNum++;

      currentPage = doc.addPage([pageWidth, pageHeight]);
      currentPage.drawRectangle({ x: 0, y: 0, width: pageWidth, height: pageHeight, color: DARK_BG });
      cy = pageHeight - 70;
    }

    // Section title
    currentPage.drawText(title, { x: margin, y: cy, size: 15, font: helveticaBold, color: ACCENT_BLUE });
    cy -= 6;
    currentPage.drawRectangle({ x: margin, y: cy, width: 50, height: 2, color: ACCENT_BLUE, opacity: 0.5 });
    cy -= 18;

    // Body text
    const cleanBody = body
      .replace(/\*\*(.+?)\*\*/g, '$1')
      .replace(/\|[^\n]+\|/g, '')
      .replace(/^[-*] /gm, '• ')
      .replace(/^\d+\. /gm, '→ ')
      .replace(/---/g, '')
      .trim();

    const paragraphs = cleanBody.split('\n').filter(l => l.trim());

    for (const para of paragraphs) {
      const wrapped = wrapText(para.trim(), contentWidth, helvetica, 10);
      for (const line of wrapped) {
        if (cy < 80) {
          currentPage.drawRectangle({ x: margin, y: 60, width: contentWidth, height: 1, color: rgb(1, 1, 1), opacity: 0.1 });
          currentPage.drawText(`Page ${pageNum}`, { x: pageWidth - margin - 30, y: 40, size: 8, font: helvetica, color: DIM_TEXT });
          pageNum++;

          currentPage = doc.addPage([pageWidth, pageHeight]);
          currentPage.drawRectangle({ x: 0, y: 0, width: pageWidth, height: pageHeight, color: DARK_BG });
          cy = pageHeight - 70;
        }

        const isBullet = line.startsWith('•') || line.startsWith('→');
        currentPage.drawText(line, {
          x: isBullet ? margin + 10 : margin,
          y: cy,
          size: 10,
          font: isBullet ? helvetica : helvetica,
          color: LIGHT_TEXT,
        });
        cy -= 15;
      }
      cy -= 5;
    }
    cy -= 15;
  }

  // Final page footer
  currentPage.drawRectangle({ x: margin, y: 60, width: contentWidth, height: 1, color: rgb(1, 1, 1), opacity: 0.1 });
  currentPage.drawText("CorporateLab · info@corporatelab.io · +852 9873 8988", { x: margin, y: 40, size: 8, font: helvetica, color: DIM_TEXT });
  currentPage.drawText(`Page ${pageNum}`, { x: pageWidth - margin - 30, y: 40, size: 8, font: helvetica, color: DIM_TEXT });

  return await doc.save();
}

// ── HTML escape helper ──
function escHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ── Input sanitization helper ──
function sanitizeField(val: unknown, maxLen = 200): string {
  if (typeof val !== 'string') return '';
  return val.slice(0, maxLen).replace(/[<>]/g, '');
}

function sanitizeArray(val: unknown, maxLen = 10, itemMaxLen = 100): string[] {
  if (!Array.isArray(val)) return [];
  return val.slice(0, maxLen).map(v => sanitizeField(v, itemMaxLen)).filter(Boolean);
}

// ── IP-based rate limiting (in-memory, per isolate) ──
const ipRateLimit = new Map<string, { count: number; resetAt: number }>();
const IP_MAX_REQUESTS = 5;
const IP_WINDOW_MS = 60 * 60 * 1000; // 1 hour

function checkIpRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = ipRateLimit.get(ip);
  if (!entry || now > entry.resetAt) {
    ipRateLimit.set(ip, { count: 1, resetAt: now + IP_WINDOW_MS });
    return true;
  }
  entry.count++;
  return entry.count <= IP_MAX_REQUESTS;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // ── IP rate limit check (before any processing) ──
    const clientIp = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || 
                     req.headers.get("x-real-ip") || 
                     "unknown";
    if (!checkIpRateLimit(clientIp)) {
      return new Response(JSON.stringify({ error: "Too many requests. Please try again later." }), {
        status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const body = await req.json();

    // ── Sanitize all inputs ──
    const email = sanitizeField(body.email, 255).toLowerCase().trim();
    const companyName = sanitizeField(body.companyName, 200);
    const fullName = sanitizeField(body.fullName, 100);
    const industry = sanitizeField(body.industry, 100);
    const annualRevenue = sanitizeField(body.annualRevenue, 50);
    const growthStage = sanitizeField(body.growthStage, 50);
    const capitalNeeds = sanitizeField(body.capitalNeeds, 50);
    const teamSize = sanitizeField(body.teamSize, 50);
    const businessModel = sanitizeField(body.businessModel, 50);
    const geographicMarket = sanitizeField(body.geographicMarket, 100);
    const startupCategory = sanitizeField(body.startupCategory, 100);
    const decisionRole = sanitizeField(body.decisionRole, 100);
    const longTermAmbition = sanitizeField(body.longTermAmbition, 500);
    const capitalUsePlan = sanitizeArray(body.capitalUsePlan);
    const challenges = sanitizeArray(body.challenges);
    const technologies = sanitizeArray(body.technologies);

    // ── Validate required fields ──
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return new Response(JSON.stringify({ error: "A valid email is required" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!companyName) {
      return new Response(JSON.stringify({ error: "Company name is required" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // ── Rate limiting: verify this email was recently submitted to diagnostic_leads ──
    const { createClient } = await import("https://esm.sh/@supabase/supabase-js@2");
    const supabaseAdmin = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    // Check: email must exist in diagnostic_leads (inserted by frontend before calling this function)
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { data: recentLeads, error: leadErr } = await supabaseAdmin
      .from("diagnostic_leads")
      .select("id, created_at")
      .eq("email", email)
      .gte("created_at", oneHourAgo)
      .order("created_at", { ascending: false });

    if (leadErr || !recentLeads || recentLeads.length === 0) {
      return new Response(JSON.stringify({ error: "Please submit the diagnostic form first." }), {
        status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Rate limit: max 3 reports per email per hour
    if (recentLeads.length > 3) {
      return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again later." }), {
        status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      console.error("Missing secret: LOVABLE_API_KEY");
      throw new Error("Service configuration error");
    }

    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    if (!RESEND_API_KEY) {
      console.error("Missing secret: RESEND_API_KEY");
      throw new Error("Service configuration error");
    }

    // ── Deterministic Capital Readiness Score ──
    const revenueScores: Record<string, number> = {
      "Pre-revenue": 15, "Under $500K": 40, "$500K – $5M": 70, "$5M – $50M": 85, "$50M+": 95,
    };
    const teamScores: Record<string, number> = {
      "Solo founder": 20, "2–5 people": 40, "6–15 people": 65, "16–50 people": 80, "50+": 90,
    };
    const stageScores: Record<string, number> = {
      "Idea stage": 15, "MVP built": 35, "Early traction": 60, "Scaling": 80, "Mature business": 90,
    };
    const modelScores: Record<string, number> = {
      "B2B SaaS": 85, "AI Platform": 90, "Marketplace": 75, "Subscription": 80,
      "B2C Product": 65, "Services / Agency": 35, "Other": 50,
    };
    const capitalScores: Record<string, number> = {
      "Not seeking capital": 70, "Under $500K": 60, "$500K – $1M": 55,
      "$1M – $5M": 50, "$5M – $10M": 45, "$10M+": 40,
    };

    const revScore = revenueScores[annualRevenue] ?? 30;
    const tmScore = teamScores[teamSize] ?? 40;
    const mktScore = stageScores[growthStage] ?? 35;
    const mdlScore = modelScores[businessModel] ?? 50;
    const capScore = capitalScores[capitalNeeds] ?? 50;

    const capitalReadinessScore = Math.round(
      revScore * 0.20 + tmScore * 0.15 + mktScore * 0.20 + mdlScore * 0.25 + capScore * 0.20
    );

    const challengesList = Array.isArray(challenges) ? challenges.join(", ") : challenges || "Not specified";
    const techList = Array.isArray(technologies) ? technologies.join(", ") : technologies || "Not specified";
    const capitalUseList = Array.isArray(capitalUsePlan) ? capitalUsePlan.join(", ") : capitalUsePlan || "Not specified";

    const systemPrompt = `You are a senior business strategist and capital advisory consultant. Analyze the business and produce a structured diagnostic report.

Structure the report with these EXACT section headers:

## Introduction
Brief personalized introduction addressing ${fullName || "the founder"}, explaining the purpose of this diagnostic.

## Business Overview
Analyze the company's positioning based on industry, stage, model, team, and market. 2-3 paragraphs.

## Capital Readiness Score
Present the score as **${capitalReadinessScore} / 100**. Explain what the score means.

Factor breakdown:
- Revenue Maturity: ${revScore}/100 (20%)
- Team Readiness: ${tmScore}/100 (15%)
- Market Growth: ${mktScore}/100 (20%)
- Model Scalability: ${mdlScore}/100 (25%)
- Capital Structure: ${capScore}/100 (20%)

Explain which factors are strong and which need work.

## Key Challenges
Based on their challenges (${challengesList}), identify 3 specific risks with bold names and mitigation strategies.

## Growth Opportunities
3 realistic opportunities based on tech stack, market, and ambition. Bold each. Provide first steps.

## CorporateLab Strategic Insight
Provide 4-5 tailored recommendations covering capital strategy, technology, operations, and growth. Include recommended capital instrument and timing.

## Next Steps
3 specific next steps for engaging with CorporateLab's services. Reference the strategy call, AI innovation, and capital advisory.

RULES:
- Use Capital Readiness Score of ${capitalReadinessScore}/100 exactly.
- Reference their industry, stage, team, revenue, market, challenges, tech, and ambition specifically.
- Professional tone like McKinsey/BCG.
- Markdown formatting with bold text.
- No generic filler.`;

    const userPrompt = `Business Profile:
- Company: ${companyName}
- Contact: ${fullName || "Not provided"} (${email})
- Industry: ${industry}
- Startup Category: ${startupCategory || "Not specified"}
- Annual Revenue: ${annualRevenue}
- Stage: ${growthStage}
- Team Size: ${teamSize || "Not specified"}
- Business Model: ${businessModel || "Not specified"}
- Role: ${decisionRole || "Not specified"}
- Challenges: ${challengesList}
- Technologies: ${techList}
- Capital Needed: ${capitalNeeds}
- Capital Use: ${capitalUseList}
- Ambition: ${longTermAmbition || "Not specified"}
- Market: ${geographicMarket || "Not specified"}

Generate a strategic diagnostic report.`;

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
      throw new Error("AI service unavailable");
    }

    const aiData = await aiResponse.json();
    const reportContent = aiData.choices?.[0]?.message?.content || "";
    if (!reportContent) throw new Error("Empty report generated");

    console.log("Report generated, creating PDF...");

    // Generate PDF
    const pdfBytes = await generatePDF(
      reportContent, companyName, fullName || "",
      capitalReadinessScore, revScore, tmScore, mktScore, mdlScore, capScore,
      { industry, growthStage, businessModel, teamSize, capitalNeeds }
    );

    const pdfBase64 = btoa(String.fromCharCode(...pdfBytes));

    console.log("PDF created, sending emails...");

    const subject = `Your CorporateLab AI Diagnostic Report — ${companyName}`;

    // Build a simple email body (not full report, just summary + PDF attached)
    const safeFullName = escHtml(fullName || "there");
    const safeCompanyName = escHtml(companyName);

    const emailHtml = `<!DOCTYPE html>
<html><head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#0B0F19;font-family:Arial,sans-serif;">
<div style="max-width:600px;margin:0 auto;padding:40px 24px;">
  <div style="text-align:center;padding:24px 0;border-bottom:1px solid #1F2937;">
    <h1 style="margin:0;font-size:24px;color:#FFFFFF;">CorporateLab</h1>
    <p style="margin:6px 0 0;color:#6B7280;font-size:12px;letter-spacing:2px;text-transform:uppercase;">AI Business Diagnostic Report</p>
  </div>
  <div style="padding:32px 0;text-align:center;">
    <div style="display:inline-block;padding:16px 32px;background:linear-gradient(135deg,#1E3A5F,#2D1B69);border-radius:12px;margin-bottom:24px;">
      <p style="margin:0;color:#9CA3AF;font-size:11px;text-transform:uppercase;letter-spacing:2px;">Capital Readiness Score</p>
      <p style="margin:4px 0 0;font-size:42px;font-weight:bold;color:#3B82F6;">${capitalReadinessScore}<span style="font-size:18px;color:#6B7280;">/100</span></p>
    </div>
    <p style="color:#D1D5DB;font-size:14px;line-height:1.7;margin:0 0 8px;">
      Hi ${safeFullName},
    </p>
    <p style="color:#9CA3AF;font-size:14px;line-height:1.7;margin:0 0 24px;">
      Your personalized AI Business Diagnostic report for <strong style="color:#FFFFFF;">${safeCompanyName}</strong> is attached as a PDF. The report includes your capital readiness analysis, key challenges, growth opportunities, and strategic recommendations.
    </p>
    <a href="https://corporatelab.io/contact" style="display:inline-block;padding:14px 32px;background:linear-gradient(135deg,#3B82F6,#8B5CF6);color:#FFFFFF;text-decoration:none;border-radius:8px;font-weight:bold;font-size:14px;">Book a Strategy Call</a>
  </div>
  <div style="text-align:center;padding:20px 0;border-top:1px solid #1F2937;">
    <p style="margin:0;color:#6B7280;font-size:11px;">CorporateLab · AI Capital Intelligence Platform</p>
    <p style="margin:4px 0;color:#4B5563;font-size:10px;">A product of Suenos Group Ltd · info@corporatelab.io · +852 9873 8988</p>
  </div>
</div>
</body></html>`;

    // Send to user with PDF attachment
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
        attachments: [{
          filename: `CorporateLab_Diagnostic_${companyName.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`,
          content: pdfBase64,
        }],
      }),
    });

    if (!userEmailRes.ok) {
      console.error("Resend error (user):", userEmailRes.status, await userEmailRes.text());
    } else {
      console.log("Email with PDF sent to:", email);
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
        attachments: [{
          filename: `CorporateLab_Diagnostic_${companyName.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`,
          content: pdfBase64,
        }],
      }),
    });

    if (!adminEmailRes.ok) {
      console.error("Resend error (admin):", adminEmailRes.status, await adminEmailRes.text());
    } else {
      console.log("Email with PDF sent to admin");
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
    // Only expose safe, known error messages to clients
    const safeMessages = [
      "Service configuration error",
      "AI service unavailable",
      "Empty report generated",
    ];
    const message = e instanceof Error && safeMessages.includes(e.message)
      ? e.message
      : "Internal server error";
    return new Response(
      JSON.stringify({ error: message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { industry, annualRevenue, growthStage, capitalNeeds, challenge, companyName, teamSize, businessModel, geographicMarket } = await req.json();

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const systemPrompt = `You are a senior business strategist and capital advisory consultant with experience advising SMEs, startups, and high-growth companies across Asia and global markets.

Your role is to analyze the user's business information and provide a structured strategic diagnostic similar to what a top consulting firm would produce.

Focus on:
- Business growth potential
- Capital readiness
- Cashflow and financial structure
- Operational risks
- Strategic opportunities

Your tone should be professional, insightful, and concise.
Do NOT provide generic advice. Tailor the analysis based on the user's inputs.
Structure the response in clear sections and make the report actionable for founders and business owners.

IMPORTANT: The VERY FIRST LINE of your response must be exactly this format (nothing before it):
CAPITAL_READINESS_SCORE: [number between 0-100]

This score reflects overall capital readiness based on revenue maturity, growth stage, business model scalability, cashflow structure, and challenge severity. Be realistic — most early-stage companies score 30–55, growth-stage 50–75, scaling/mature 65–90.

Then continue with the report using this EXACT structure:

---

## Quick Summary

| Metric | Rating |
|--------|--------|
| **Growth Potential** | [Low / Medium / Medium–High / High] |
| **Capital Readiness** | [Score]/100 — [Low / Moderate / Strong / Very Strong] |
| **Cashflow Health** | [At Risk / Needs Attention / Stable / Strong] |
| **Key Risk** | [One-line risk summary] |
| **Overall Score** | [X/10] |

---

## Business Growth Assessment

Evaluate the company's growth trajectory. Write 2-3 concise paragraphs covering:
- Current positioning in their industry and market opportunity
- Growth potential based on revenue, stage, and business model
- Scalability factors and competitive advantages

Reference their actual industry, revenue band, and stage. Be specific — cite market dynamics, competitive positioning, and growth levers relevant to their sector.

---

## Capital & Financial Strategy

Analyze their capital readiness and cashflow structure:
- **Recommended capital instrument:** [equity / debt / RBF / hybrid / bootstrapping] — explain why
- **Cashflow assessment:** Based on their revenue, model, and stage, assess likely cashflow health and recommend optimization strategies
- **Timing:** When to raise and what milestones to hit first
- **Valuation context:** Realistic expectations for their stage

Include 3 bullet-point actionable recommendations.

---

## Operational Risk Areas

Identify 3-4 specific operational risks as bullet points. Each should:
- **Name the risk clearly in bold**
- Explain why it applies to THIS specific company profile (reference their industry, team size, stage)
- Suggest a concrete mitigation approach

Consider: cashflow burn rate, team gaps, regulatory exposure, market timing, competitive threats, and technology dependencies.

---

## Strategic Opportunities

Identify 2-3 strategic opportunities this company should pursue based on their profile:
- Market expansion angles
- Technology/AI leverage points
- Partnership or acquisition opportunities
- Revenue diversification strategies

Be specific to their industry and stage.

---

## Suggested Next Steps

Provide exactly 4 prioritized actions for the next 90 days:

1. **[Action title]** — One sentence describing the action, expected outcome, and timeline.
2. **[Action title]** — ...
3. **[Action title]** — ...
4. **[Action title]** — ...

---

## Advisory Recommendation

End with a single paragraph of direct, personalized advice. This is the key takeaway — what the founder should focus on RIGHT NOW. Write as if you are speaking directly to the CEO in a strategy session. Make it feel like high-value consulting, not a template.

---

RULES:
- Be specific and insightful. Reference their industry, stage, team size, revenue, and challenges directly throughout.
- Keep the tone professional, authoritative, and concise — like a McKinsey or BCG partner briefing.
- Use markdown formatting with bold text for emphasis.
- Do NOT use generic filler. Every sentence must be tailored to their specific business profile.
- Prioritize actionable insight over broad observations.`;

    const userPrompt = `Business Profile:
- Company: ${companyName}
- Industry: ${industry}
- Annual Revenue: ${annualRevenue}
- Company Stage: ${growthStage}
- Team Size: ${teamSize || "Not specified"}
- Business Model: ${businessModel || "Not specified"}
- Biggest Challenge: ${challenge}
- Capital Needed (Next 12 Months): ${capitalNeeds}
- Geographic Market: ${geographicMarket || "Not specified"}

Generate a strategic diagnostic report for this business.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Our AI service is temporarily busy. Please try again in a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI service temporarily unavailable. Please try again later." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(JSON.stringify({ error: "Failed to generate diagnostic report." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("Diagnostic error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});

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
    const {
      industry, annualRevenue, growthStage, capitalNeeds, challenges, companyName,
      teamSize, businessModel, geographicMarket, startupCategory, technologies,
      capitalUsePlan, longTermAmbition, decisionRole,
    } = await req.json();

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    // ── Deterministic Capital Readiness Score Algorithm ──
    const revenueScores: Record<string, number> = {
      "Pre-revenue": 15, "Under $500K": 40, "$500K – $5M": 70, "$5M – $50M": 85, "$50M+": 95,
    };

    const teamScores: Record<string, number> = {
      "Solo founder": 20, "2–5 people": 40, "6–15 people": 65,
      "16–50 people": 80, "50+": 90,
    };

    const stageMarketGrowthScores: Record<string, number> = {
      "Idea stage": 15, "MVP built": 35, "Early traction": 60,
      "Scaling": 80, "Mature business": 90,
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

    // Format multi-select arrays
    const challengesList = Array.isArray(challenges) ? challenges.join(", ") : challenges || "Not specified";
    const techList = Array.isArray(technologies) ? technologies.join(", ") : technologies || "Not specified";
    const capitalUseList = Array.isArray(capitalUsePlan) ? capitalUsePlan.join(", ") : capitalUsePlan || "Not specified";

    const systemPrompt = `You are a senior business strategist and capital advisory consultant with experience advising SMEs, startups, and high-growth companies across Asia and global markets.

Your role is to analyze the user's business information and provide a structured strategic diagnostic similar to what a top consulting firm would produce.

Focus on:
- Business growth potential
- Capital readiness
- Cashflow and financial structure
- Operational risks
- Strategic opportunities
- Technology adoption and competitive positioning

Your tone should be professional, insightful, and concise.
Do NOT provide generic advice. Tailor the analysis based on the user's inputs including their challenges, technologies, capital use plans, and long-term ambition.
Structure the response in clear sections and make the report actionable for founders and business owners.

IMPORTANT: The VERY FIRST LINE of your response must be exactly:
CAPITAL_READINESS_SCORE: ${capitalReadinessScore}

Do NOT calculate or change this number. Use exactly ${capitalReadinessScore} as the Capital Readiness Score throughout the report.

Then continue with the report using this EXACT structure:

---

## 1. Business Growth Assessment

Evaluate the growth potential based on industry, stage, business model, startup category, and technologies used. Write 2-3 concise paragraphs covering:
- Current positioning in their industry and market opportunity
- Growth potential based on revenue, stage, and business model
- Technology advantage or gap based on their tech stack
- Scalability factors and competitive advantages

Reference their actual industry, startup category, revenue band, stage, team size, technologies, and geographic market. Be specific.

---

## 2. Capital Readiness Score

Present the score as: **Score: ${capitalReadinessScore} / 100**

The score was calculated using these weighted factors:

| Factor | Weight | Score |
|--------|--------|-------|
| **Revenue Maturity** | 20% | ${revScore}/100 |
| **Team Size & Readiness** | 15% | ${tmScore}/100 |
| **Market Growth Potential** | 20% | ${mktScore}/100 |
| **Business Model Scalability** | 25% | ${mdlScore}/100 |
| **Capital Structure** | 20% | ${capScore}/100 |

Explain what these scores mean for this specific company. Highlight which factors are strong and which need improvement.

---

## 3. Key Strategic Risks

Identify exactly 3 major risks based on their specific challenges and profile. Each should:
- **Name the risk clearly in bold**
- Explain why it applies to THIS specific company (reference their challenges, technologies, stage)
- Suggest a concrete mitigation approach

---

## 4. Growth Opportunities

Identify exactly 3 realistic opportunities based on their technology stack, market, and ambition:
- **Name each opportunity in bold**
- Connect it to their stated challenges and technologies
- Provide a practical first step

---

## 5. Capital Strategy Recommendation

Suggest practical steps based on their capital needs, planned use of funding, and long-term ambition:
- **Recommended capital instrument:** [equity / debt / revenue-based financing / hybrid / bootstrapping] — explain why
- **Funding allocation insight:** Comment on their planned capital use priorities
- **Timing and milestones**
- **Investor readiness based on their ambition**

Include 3-4 bullet-point actionable recommendations.

---

## 6. Immediate Action Plan

Provide exactly 3 specific actions for the next 90 days:

1. **[Action title]** — One sentence describing the action, expected outcome, and timeline.
2. **[Action title]** — ...
3. **[Action title]** — ...

---

## Advisory Note

End with personalized advice based on their long-term ambition. If they want to raise VC or scale globally, tailor accordingly. Write as if speaking directly to the CEO.

---

RULES:
- Use the Capital Readiness Score of ${capitalReadinessScore}/100 exactly as given. Do not recalculate it.
- Be specific. Reference their industry, stage, team, revenue, market, challenges, technologies, and ambition directly.
- Keep the tone professional and concise — like a McKinsey or BCG partner briefing.
- Use markdown formatting with bold text for emphasis.
- Do NOT use generic filler. Every sentence must be tailored to their specific business profile.`;

    const userPrompt = `Business Profile:
- Company: ${companyName}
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
- Pre-calculated Capital Readiness Score: ${capitalReadinessScore}/100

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

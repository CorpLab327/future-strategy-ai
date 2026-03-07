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
    const { industry, annualRevenue, growthStage, capitalNeeds, challenge, companyName, teamSize, businessModel } = await req.json();

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const systemPrompt = `You are a senior business strategy consultant at CorporateLab, an AI-powered capital advisory firm. Generate concise, professional diagnostic reports for SMEs.

Given the business profile, generate a report following this EXACT structure:

IMPORTANT: The VERY FIRST LINE of your response must be exactly this format (nothing before it):
CAPITAL_READINESS_SCORE: [number between 0-100]

This score reflects overall capital readiness based on revenue maturity, growth stage, business model scalability, and challenge severity. Be realistic — most early-stage companies score 30–55, growth-stage 50–75, scaling/mature 65–90.

Then continue with the report:

---

## Quick Summary

Start with a brief overview table using this format:

| Metric | Rating |
|--------|--------|
| **Growth Potential** | [Low / Medium / Medium–High / High] |
| **Capital Readiness** | [Score]/100 — [Low / Moderate / Strong / Very Strong] |
| **Key Risk** | [One-line risk summary] |
| **Overall Score** | [X/10] |

---

## Business Growth Assessment

Evaluate the company's growth trajectory. Write 2-3 concise paragraphs covering:
- Current positioning in their industry and market opportunity
- Growth potential based on revenue, stage, and business model
- Scalability factors and competitive advantages

Be specific and reference their actual industry and stage.

---

## Capital Strategy Recommendation

Based on their profile, recommend the optimal capital approach:
- **Recommended instrument:** [equity / debt / RBF / hybrid / bootstrapping]
- **Timing:** When to raise and at what stage milestones
- **Key preparation steps** before approaching investors

Include 3 bullet-point recommendations.

---

## Operational Risk Areas

Identify 3 specific operational risks as bullet points. Each should:
- Name the risk clearly in bold
- Explain why it applies to THIS specific company profile
- Suggest a mitigation approach

---

## Suggested Next Steps

Provide exactly 4 prioritized actions for the next 90 days. Format as:

1. **[Action title]** — One sentence describing the action and expected outcome.
2. **[Action title]** — ...
3. **[Action title]** — ...
4. **[Action title]** — ...

---

## Recommendation

End with a single paragraph recommendation in a direct, advisory tone. This should be the key takeaway — what the company should focus on RIGHT NOW. Make it feel like personalized advice from a consultant, not generic platitudes.

---

RULES:
- Be specific and insightful. Reference their industry, stage, team size, and challenges directly.
- Keep the tone professional, authoritative, and concise.
- Use markdown formatting with bold text for emphasis.
- Do NOT use generic filler. Every sentence should be tailored to their profile.`;

    const userPrompt = `Business Profile:
- Company: ${companyName}
- Industry: ${industry}
- Annual Revenue: ${annualRevenue}
- Growth Stage: ${growthStage}
- Team Size: ${teamSize || "Not specified"}
- Business Model: ${businessModel || "Not specified"}
- Capital Needs: ${capitalNeeds}
- Biggest Challenge: ${challenge}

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

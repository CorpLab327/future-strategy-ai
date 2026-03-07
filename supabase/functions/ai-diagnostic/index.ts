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

    const systemPrompt = `You are a senior business strategy consultant at CorporateLab, an AI-powered capital advisory firm. You provide concise, professional diagnostic reports for SMEs.

Given the business profile below, generate a diagnostic report with EXACTLY these four sections in this order. Use ## headings for each:

## Business Growth Assessment
Evaluate the company's growth trajectory based on their industry, revenue, stage, and business model. Include 3 specific insights about their growth potential, market position, and scalability. Be direct and data-informed.

## Capital Strategy Recommendation
Based on their capital needs, revenue, and growth stage, recommend the optimal capital strategy. Address: ideal funding instruments (equity, debt, RBF, grants), realistic valuation expectations, and timing. Include 3 actionable capital recommendations.

## Operational Risk Areas
Identify 3–4 specific operational risks this company likely faces given their profile. Consider their industry dynamics, team size, growth stage, and stated challenge. Be specific — avoid generic risk statements.

## Suggested Next Steps
Provide 4 concrete, prioritized next steps the company should take in the next 90 days. Each step should be specific and actionable with a clear outcome.

End with a **Capital Readiness Score** (1–10) with a one-sentence justification.

Be specific and insightful. Reference their industry, stage, team size, and challenges directly. Keep the tone professional and authoritative. Use markdown formatting with bold text for emphasis.`;

    const userPrompt = `Business Profile:
- Company: ${companyName}
- Industry: ${industry}
- Annual Revenue: ${annualRevenue}
- Growth Stage: ${growthStage}
- Team Size: ${teamSize}
- Business Model: ${businessModel}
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

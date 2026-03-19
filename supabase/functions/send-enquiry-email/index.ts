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
    const { name, email, phone, pillar_interest, message } = await req.json();

    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    if (!RESEND_API_KEY) {
      console.error("Missing RESEND_API_KEY");
      return new Response(JSON.stringify({ error: "Service configuration error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const emailHtml = `
      <h2>New Enquiry from Suenos Group Website</h2>
      <table style="border-collapse: collapse; width: 100%; font-family: sans-serif;">
        <tr><td style="padding: 8px; border: 1px solid #eee; font-weight: bold;">Name</td><td style="padding: 8px; border: 1px solid #eee;">${name || "N/A"}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #eee; font-weight: bold;">Email</td><td style="padding: 8px; border: 1px solid #eee;">${email || "N/A"}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #eee; font-weight: bold;">Phone</td><td style="padding: 8px; border: 1px solid #eee;">${phone || "N/A"}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #eee; font-weight: bold;">Pillar Interest</td><td style="padding: 8px; border: 1px solid #eee;">${pillar_interest || "N/A"}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #eee; font-weight: bold;">Message</td><td style="padding: 8px; border: 1px solid #eee;">${message || "N/A"}</td></tr>
      </table>
    `;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Suenos Group <onboarding@resend.dev>",
        to: ["info@corporatelab.io"],
        subject: `New Enquiry: ${pillar_interest || "General"} — ${name || "Unknown"}`,
        html: emailHtml,
      }),
    });

    const result = await res.json();

    if (!res.ok) {
      console.error("Resend error:", result);
      return new Response(JSON.stringify({ error: "Failed to send email" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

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

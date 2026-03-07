import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { ArrowRight, ArrowLeft, Brain, CheckCircle, Sparkles, Loader2, TrendingUp, Landmark, AlertTriangle, ListChecks, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface FormData {
  email: string;
  companyName: string;
  phone: string;
  industry: string;
  annualRevenue: string;
  growthStage: string;
  capitalNeeds: string;
  challenge: string;
  teamSize: string;
  businessModel: string;
  geographicMarket: string;
}

const industries = [
  "AI / Technology", "Travel Technology", "E-Commerce", "FinTech",
  "Healthcare", "Renewable Energy", "Manufacturing",
  "Education", "Real Estate", "Other",
];

const revenues = [
  "Pre-revenue", "Under $500K", "$500K – $5M", "$5M+",
];

const stages = [
  "Idea / Pre-launch", "Early-stage startup", "Growth stage",
  "Scaling", "Mature / Profitable",
];

const teamSizes = [
  "Solo founder", "2–5 people", "6–15 people",
  "16–50 people", "50+",
];

const businessModels = [
  "B2B SaaS", "B2C Product", "AI Platform", "Marketplace",
  "Services / Agency", "Subscription", "Other",
];

const capitalOptions = [
  "Not seeking capital", "Under $500K", "$500K – $1M",
  "$1M – $5M", "$5M – $10M", "$10M+",
];

const challenges = [
  "Fundraising", "Cashflow management", "Scaling operations",
  "Market expansion", "Building the right team",
  "Adopting AI / technology", "Regulatory compliance",
];

const markets = [
  "Asia", "Asia / Global", "North America", "Europe",
  "Middle East / Africa", "Latin America", "Global",
];

const stepLabels = ["Business", "Operations", "Capital", "Your Info"];

const reportSections = [
  { icon: TrendingUp, label: "Business Growth Assessment" },
  { icon: Landmark, label: "Capital Strategy Recommendation" },
  { icon: AlertTriangle, label: "Operational Risk Areas" },
  { icon: ListChecks, label: "Suggested Next Steps" },
];

const Diagnostic = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [report, setReport] = useState("");
  const [capitalScore, setCapitalScore] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState<FormData>({
    email: "", companyName: "", phone: "", industry: "", annualRevenue: "",
    growthStage: "", capitalNeeds: "", challenge: "",
    teamSize: "", businessModel: "", geographicMarket: "",
  });
  const reportRef = useRef<HTMLDivElement>(null);

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: return formData.industry && formData.annualRevenue;
      case 1: return formData.growthStage && formData.teamSize && formData.businessModel;
      case 2: return formData.capitalNeeds && formData.challenge && formData.geographicMarket;
      case 3: return formData.email && formData.companyName && formData.phone;
      default: return true;
    }
  };

  const generateReport = async () => {
    setIsGenerating(true);
    setError("");
    setReport("");
    setCapitalScore(null);
    setCurrentStep(4);

    // Save diagnostic lead to database
    try {
      await supabase.from("diagnostic_leads").insert({
        email: formData.email,
        company_name: formData.companyName,
        phone: formData.phone,
        industry: formData.industry,
        annual_revenue: formData.annualRevenue,
        growth_stage: formData.growthStage,
        team_size: formData.teamSize,
        business_model: formData.businessModel,
        capital_needs: formData.capitalNeeds,
        challenge: formData.challenge,
        geographic_market: formData.geographicMarket,
      });
    } catch (e) {
      console.error("Failed to save diagnostic lead:", e);
    }

    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const resp = await fetch(`${supabaseUrl}/functions/v1/ai-diagnostic`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!resp.ok || !resp.body) {
        const errData = await resp.json().catch(() => ({}));
        throw new Error(errData.error || "Failed to generate report");
      }

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let fullText = "";
      let scoreParsed = false;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = buffer.indexOf("\n")) !== -1) {
          let line = buffer.slice(0, newlineIndex);
          buffer = buffer.slice(newlineIndex + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (!line.startsWith("data: ")) continue;
          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") break;
          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              fullText += content;

              // Parse capital readiness score from first line
              if (!scoreParsed) {
                const scoreMatch = fullText.match(/CAPITAL_READINESS_SCORE:\s*(\d+)/);
                if (scoreMatch) {
                  setCapitalScore(Math.min(100, Math.max(0, parseInt(scoreMatch[1]))));
                  scoreParsed = true;
                }
              }

              // Strip the score line from displayed report
              const displayText = fullText.replace(/CAPITAL_READINESS_SCORE:\s*\d+\s*\n?/, "").trimStart();
              setReport(displayText);
            }
          } catch {
            buffer = line + "\n" + buffer;
            break;
          }
        }
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep((s) => s + 1);
    } else {
      generateReport();
    }
  };

  const SelectButton = ({ selected, label, onClick }: { selected: boolean; label: string; onClick: () => void }) => (
    <button
      type="button"
      onClick={onClick}
      className={`text-left px-4 py-2.5 rounded-md border text-sm transition-all ${
        selected
          ? "border-ice bg-ice/8 text-foreground font-medium"
          : "border-border text-muted-foreground hover:border-ice/30"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="bg-hero pt-36 pb-20 relative overflow-hidden min-h-screen flex items-start">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "radial-gradient(hsl(210 100% 55%) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-glow opacity-30" />

        <div className="container relative z-10">
          <div className="max-w-2xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
              <div className="w-12 h-12 rounded-xl bg-ice/8 flex items-center justify-center mx-auto mb-4">
                <Brain size={22} className="text-ice" />
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-3 leading-tight">
                AI Business <span className="text-gradient-accent">Diagnostic</span>
              </h1>
              <p className="text-primary-foreground/40 text-sm font-light max-w-md mx-auto">
                Answer 7 questions about your business and our AI will generate a strategic diagnostic report with growth, capital, and risk insights.
              </p>
            </motion.div>

            {/* Progress */}
            {currentStep < 4 && (
              <div className="flex items-center justify-center gap-2 mb-8">
                {stepLabels.map((label, i) => (
                  <div key={label} className="flex items-center gap-2">
                    <div className="flex flex-col items-center gap-1">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold font-display transition-all ${
                        i <= currentStep ? "bg-gradient-accent text-accent-foreground" : "bg-primary-foreground/8 text-primary-foreground/30"
                      }`}>
                        {i < currentStep ? <CheckCircle size={12} /> : i + 1}
                      </div>
                      <span className="text-[10px] text-primary-foreground/30 font-medium">{label}</span>
                    </div>
                    {i < stepLabels.length - 1 && <div className={`w-8 h-px mb-4 transition-colors ${i < currentStep ? "bg-ice" : "bg-primary-foreground/8"}`} />}
                  </div>
                ))}
              </div>
            )}

            {/* Form / Report card */}
            <div className="bg-card rounded-xl shadow-elevated p-8 sm:p-10" ref={reportRef}>
              <AnimatePresence mode="wait">
                {/* Step 0: Industry & Revenue */}
                {currentStep === 0 && (
                  <motion.div key="s0" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
                    <h2 className="font-display text-base font-semibold text-card-foreground">Tell us about your business</h2>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">1. What industry are you in? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {industries.map((ind) => (
                          <SelectButton key={ind} selected={formData.industry === ind} label={ind} onClick={() => updateField("industry", ind)} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">2. What is your annual revenue? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {revenues.map((r) => (
                          <SelectButton key={r} selected={formData.annualRevenue === r} label={r} onClick={() => updateField("annualRevenue", r)} />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 1: Operations */}
                {currentStep === 1 && (
                  <motion.div key="s1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
                    <h2 className="font-display text-base font-semibold text-card-foreground">Operations & Model</h2>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">3. What growth stage are you at? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {stages.map((s) => (
                          <SelectButton key={s} selected={formData.growthStage === s} label={s} onClick={() => updateField("growthStage", s)} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">4. What is your team size? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {teamSizes.map((t) => (
                          <SelectButton key={t} selected={formData.teamSize === t} label={t} onClick={() => updateField("teamSize", t)} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">5. What is your business model? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {businessModels.map((b) => (
                          <SelectButton key={b} selected={formData.businessModel === b} label={b} onClick={() => updateField("businessModel", b)} />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Capital, Market & Challenges */}
                {currentStep === 2 && (
                  <motion.div key="s2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
                    <h2 className="font-display text-base font-semibold text-card-foreground">Capital & Market</h2>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">6. Capital needed in the next 12 months? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {capitalOptions.map((c) => (
                          <SelectButton key={c} selected={formData.capitalNeeds === c} label={c} onClick={() => updateField("capitalNeeds", c)} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">7. Geographic market? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {markets.map((m) => (
                          <SelectButton key={m} selected={formData.geographicMarket === m} label={m} onClick={() => updateField("geographicMarket", m)} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">8. Biggest current challenge? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {challenges.map((ch) => (
                          <SelectButton key={ch} selected={formData.challenge === ch} label={ch} onClick={() => updateField("challenge", ch)} />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Email gate */}
                {currentStep === 3 && (
                  <motion.div key="s3" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-full bg-ice/8 flex items-center justify-center mx-auto mb-3">
                        <Sparkles size={20} className="text-ice" />
                      </div>
                      <h2 className="font-display text-lg font-bold text-card-foreground">Your AI Business Diagnostic is ready.</h2>
                      <p className="text-muted-foreground text-sm font-light mt-1">Enter your details below to unlock your full personalized report.</p>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">Work Email *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="you@company.com"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">Company Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.companyName}
                        onChange={(e) => updateField("companyName", e.target.value)}
                        className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="Acme Inc"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="+65 9000 0000"
                      />
                    </div>
                    <div className="bg-background rounded-lg p-4 border border-border/50">
                      <p className="text-xs text-muted-foreground font-light mb-3">
                        <span className="font-medium text-foreground">Your diagnostic report will include:</span>
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {reportSections.map((s) => (
                          <div key={s.label} className="flex items-center gap-2">
                            <s.icon size={12} className="text-ice shrink-0" />
                            <span className="text-xs text-muted-foreground">{s.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 4: AI Report */}
                {currentStep === 4 && (
                  <motion.div key="report" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
                    <div className="text-center">
                      <div className="w-14 h-14 rounded-full bg-ice/8 flex items-center justify-center mx-auto mb-4">
                        {isGenerating ? (
                          <Loader2 size={24} className="text-ice animate-spin" />
                        ) : (
                          <Sparkles size={24} className="text-ice" />
                        )}
                      </div>
                      <h2 className="font-display text-xl font-bold text-card-foreground mb-1">
                        {isGenerating ? "Generating Your Diagnostic..." : "Your AI Diagnostic Report"}
                      </h2>
                      <p className="text-muted-foreground text-sm font-light">
                        {isGenerating
                          ? `Analyzing ${formData.companyName}'s business profile...`
                          : `Personalized strategic insights for ${formData.companyName}`}
                      </p>
                    </div>

                    {/* Section indicators while loading */}
                    {isGenerating && !report && (
                      <div className="grid grid-cols-2 gap-3">
                        {reportSections.map((s, i) => (
                          <motion.div
                            key={s.label}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.15 }}
                            className="flex items-center gap-2 bg-background rounded-lg p-3 border border-border/50"
                          >
                            <s.icon size={14} className="text-ice shrink-0" />
                            <span className="text-xs text-muted-foreground font-medium">{s.label}</span>
                          </motion.div>
                        ))}
                      </div>
                    )}

                    {error && (
                      <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 text-center">
                        <p className="text-destructive text-sm">{error}</p>
                        <button
                          onClick={generateReport}
                          className="mt-3 text-sm font-medium text-ice hover:underline"
                        >
                          Try again
                        </button>
                      </div>
                    )}

                    {/* Capital Readiness Score Gauge */}
                    {capitalScore !== null && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-background rounded-xl border border-border/50 p-6"
                      >
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-8 h-8 rounded-lg bg-ice/8 flex items-center justify-center">
                            <Shield size={16} className="text-ice" />
                          </div>
                          <div>
                            <h3 className="font-display text-sm font-semibold text-card-foreground">Capital Readiness Score</h3>
                            <p className="text-[11px] text-muted-foreground font-light">Based on your business profile analysis</p>
                          </div>
                        </div>

                        <div className="flex items-end gap-4">
                          <div className="flex items-baseline gap-1">
                            <motion.span
                              className="font-display text-5xl font-bold text-ice"
                              initial={{ opacity: 0, scale: 0.5 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                            >
                              {capitalScore}
                            </motion.span>
                            <span className="text-muted-foreground/40 text-lg font-display font-medium">/ 100</span>
                          </div>

                          <div className="flex-1">
                            <div className="h-3 bg-border/30 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full rounded-full"
                                style={{
                                  background: capitalScore >= 70
                                    ? "linear-gradient(90deg, hsl(210 100% 55%), hsl(170 80% 45%))"
                                    : capitalScore >= 45
                                    ? "linear-gradient(90deg, hsl(210 100% 55%), hsl(45 90% 55%))"
                                    : "linear-gradient(90deg, hsl(0 70% 55%), hsl(30 90% 55%))",
                                }}
                                initial={{ width: 0 }}
                                animate={{ width: `${capitalScore}%` }}
                                transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
                              />
                            </div>
                            <div className="flex justify-between mt-1.5">
                              <span className="text-[9px] text-muted-foreground/40 uppercase tracking-wider">Low</span>
                              <span className="text-[9px] text-muted-foreground/40 uppercase tracking-wider">Moderate</span>
                              <span className="text-[9px] text-muted-foreground/40 uppercase tracking-wider">Strong</span>
                            </div>
                          </div>
                        </div>

                        <p className="text-xs text-muted-foreground font-light mt-4 border-t border-border/30 pt-3">
                          {capitalScore >= 70
                            ? "Your business shows strong capital readiness. You're well-positioned to approach investors with confidence."
                            : capitalScore >= 45
                            ? "Moderate readiness — with targeted preparation on financial documentation and unit economics, you can significantly improve your position."
                            : "Early-stage readiness — focus on validating your business model and building key metrics before seeking external capital."}
                        </p>
                      </motion.div>
                    )}

                    {report && (
                      <div className="prose prose-sm max-w-none text-card-foreground prose-headings:font-display prose-headings:text-card-foreground prose-strong:text-card-foreground prose-p:text-muted-foreground prose-p:font-light prose-li:text-muted-foreground prose-li:font-light prose-h2:text-lg prose-h2:mt-8 prose-h2:mb-3 prose-h2:pb-2 prose-h2:border-b prose-h2:border-border/50">
                        <ReactMarkdown>{report}</ReactMarkdown>
                      </div>
                    )}

                    {!isGenerating && report && (
                      <div className="pt-6 border-t border-border/50 text-center space-y-3">
                        <p className="text-sm text-muted-foreground font-light">
                          Want a deeper analysis? Schedule a free 30-minute strategy call with our advisory team.
                        </p>
                        <Link
                          to="/contact"
                          className="group inline-flex items-center gap-2 bg-gradient-accent text-accent-foreground px-8 py-3 rounded-md font-semibold text-sm hover:shadow-accent transition-all"
                        >
                          Book Strategy Call
                          <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation */}
              {currentStep < 4 && (
                <div className="flex justify-between items-center mt-8 pt-6 border-t border-border/50">
                  <button
                    onClick={() => setCurrentStep((s) => s - 1)}
                    disabled={currentStep === 0}
                    className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground disabled:opacity-25 disabled:cursor-not-allowed transition-colors"
                  >
                    <ArrowLeft size={15} /> Back
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className="flex items-center gap-2 bg-gradient-accent text-accent-foreground px-6 py-2.5 rounded-md text-sm font-semibold hover:shadow-accent disabled:opacity-35 disabled:cursor-not-allowed transition-all"
                  >
                    {currentStep === 3 ? (
                      <>
                        <Sparkles size={14} />
                        Generate My Report
                      </>
                    ) : (
                      "Continue"
                    )}
                    <ArrowRight size={15} />
                  </button>
                </div>
              )}
            </div>

            <p className="text-primary-foreground/15 text-xs text-center mt-6 tracking-wide">
              Your data is confidential and will only be used to generate your diagnostic report.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Diagnostic;

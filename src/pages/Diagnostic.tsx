import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Brain, CheckCircle, Sparkles, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface FormData {
  email: string;
  companyName: string;
  industry: string;
  annualRevenue: string;
  growthStage: string;
  capitalNeeds: string;
  challenge: string;
}

const industries = [
  "Technology / SaaS", "E-Commerce", "FinTech", "Healthcare", "Manufacturing",
  "Travel & Hospitality", "Energy / CleanTech", "Education", "Real Estate", "Other",
];

const revenues = [
  "Pre-revenue", "Under $100K", "$100K – $500K", "$500K – $1M",
  "$1M – $5M", "$5M – $20M", "$20M+",
];

const stages = [
  "Idea / Pre-launch", "Early traction", "Growth stage",
  "Scaling", "Mature / Profitable",
];

const capitalOptions = [
  "Not seeking capital", "Under $500K", "$500K – $2M",
  "$2M – $10M", "$10M+",
];

const challenges = [
  "Raising capital / funding", "Expanding to new markets", "Improving unit economics",
  "Building the right team", "Scaling operations", "Navigating regulations",
  "Defining go-to-market strategy", "Adopting AI / technology",
];

const Diagnostic = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [report, setReport] = useState("");
  const [error, setError] = useState("");
  const [formData, setFormData] = useState<FormData>({
    email: "", companyName: "", industry: "", annualRevenue: "",
    growthStage: "", capitalNeeds: "", challenge: "",
  });
  const reportRef = useRef<HTMLDivElement>(null);

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: return formData.industry && formData.annualRevenue;
      case 1: return formData.growthStage && formData.capitalNeeds && formData.challenge;
      case 2: return formData.email && formData.companyName;
      default: return true;
    }
  };

  const generateReport = async () => {
    setIsGenerating(true);
    setError("");
    setReport("");
    setCurrentStep(3);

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
              setReport(fullText);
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
    if (currentStep < 2) {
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
              <p className="text-primary-foreground/40 text-sm font-light">
                Answer a few questions and our AI will generate a personalized diagnostic report for your business.
              </p>
            </motion.div>

            {/* Progress */}
            {currentStep < 3 && (
              <div className="flex items-center justify-center gap-2 mb-8">
                {["Business", "Challenges", "Your Info"].map((label, i) => (
                  <div key={label} className="flex items-center gap-2">
                    <div className="flex flex-col items-center gap-1">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold font-display transition-all ${
                        i <= currentStep ? "bg-gradient-accent text-accent-foreground" : "bg-primary-foreground/8 text-primary-foreground/30"
                      }`}>
                        {i < currentStep ? <CheckCircle size={12} /> : i + 1}
                      </div>
                      <span className="text-[10px] text-primary-foreground/30 font-medium">{label}</span>
                    </div>
                    {i < 2 && <div className={`w-10 h-px mb-4 transition-colors ${i < currentStep ? "bg-ice" : "bg-primary-foreground/8"}`} />}
                  </div>
                ))}
              </div>
            )}

            {/* Form / Report card */}
            <div className="bg-card rounded-xl shadow-elevated p-8 sm:p-10" ref={reportRef}>
              <AnimatePresence mode="wait">
                {/* Step 0: Business info */}
                {currentStep === 0 && (
                  <motion.div key="s0" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
                    <h2 className="font-display text-base font-semibold text-card-foreground">Tell us about your business</h2>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">Industry *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {industries.map((ind) => (
                          <SelectButton key={ind} selected={formData.industry === ind} label={ind} onClick={() => updateField("industry", ind)} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">Annual Revenue *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {revenues.map((r) => (
                          <SelectButton key={r} selected={formData.annualRevenue === r} label={r} onClick={() => updateField("annualRevenue", r)} />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 1: Challenges */}
                {currentStep === 1 && (
                  <motion.div key="s1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
                    <h2 className="font-display text-base font-semibold text-card-foreground">Growth & Capital</h2>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">Growth Stage *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {stages.map((s) => (
                          <SelectButton key={s} selected={formData.growthStage === s} label={s} onClick={() => updateField("growthStage", s)} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">Capital Needs *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {capitalOptions.map((c) => (
                          <SelectButton key={c} selected={formData.capitalNeeds === c} label={c} onClick={() => updateField("capitalNeeds", c)} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">Biggest Challenge *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {challenges.map((ch) => (
                          <SelectButton key={ch} selected={formData.challenge === ch} label={ch} onClick={() => updateField("challenge", ch)} />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Contact info (gate) */}
                {currentStep === 2 && (
                  <motion.div key="s2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
                    <div>
                      <h2 className="font-display text-base font-semibold text-card-foreground">Almost there!</h2>
                      <p className="text-muted-foreground text-sm font-light mt-1">Enter your details to receive your AI-generated diagnostic report.</p>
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
                    <div className="bg-background rounded-lg p-4 border border-border/50">
                      <p className="text-xs text-muted-foreground font-light">
                        <span className="font-medium text-foreground">Your diagnostic will include:</span> Executive summary, key strengths, critical challenges, strategic recommendations, and a capital readiness score — all generated by AI based on your responses.
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: AI Report */}
                {currentStep === 3 && (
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
                          : `Personalized insights for ${formData.companyName}`}
                      </p>
                    </div>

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

                    {report && (
                      <div className="prose prose-sm max-w-none text-card-foreground prose-headings:font-display prose-headings:text-card-foreground prose-strong:text-card-foreground prose-p:text-muted-foreground prose-p:font-light prose-li:text-muted-foreground prose-li:font-light prose-h2:text-lg prose-h2:mt-6 prose-h2:mb-2">
                        <ReactMarkdown>{report}</ReactMarkdown>
                      </div>
                    )}

                    {!isGenerating && report && (
                      <div className="pt-6 border-t border-border/50 text-center space-y-3">
                        <p className="text-sm text-muted-foreground font-light">
                          Want a deeper analysis? Schedule a strategy call with our advisory team.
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
              {currentStep < 3 && (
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
                    {currentStep === 2 ? (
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

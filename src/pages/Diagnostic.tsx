import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { ArrowRight, ArrowLeft, Brain, CheckCircle, Sparkles, Loader2, TrendingUp, Landmark, AlertTriangle, ListChecks, Shield, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedCounter from "@/components/AnimatedCounter";

interface FormData {
  // Step 1: Business Basics
  industry: string;
  startupCategory: string;
  annualRevenue: string;
  growthStage: string;
  decisionRole: string;
  // Step 2: Growth Challenges (multi-select)
  challenges: string[];
  // Step 3: Technology & Market
  technologies: string[];
  businessModel: string;
  geographicMarket: string;
  // Step 4: Capital Plans
  capitalNeeds: string;
  capitalUsePlan: string[];
  longTermAmbition: string;
  teamSize: string;
  // Step 5: Contact
  fullName: string;
  email: string;
  companyName: string;
  website: string;
  phone: string;
}

const industries = [
  "AI / Technology", "Travel Technology", "E-Commerce", "FinTech",
  "Healthcare", "Renewable Energy", "Manufacturing",
  "Education", "Real Estate", "Other",
];

const startupCategories = [
  "AI / Machine Learning", "Web3 / Blockchain", "SaaS Platform",
  "Marketplace", "Fintech", "Renewable Energy",
  "Travel Technology", "Other",
];

const revenues = [
  "Pre-revenue", "Under $500K", "$500K – $5M", "$5M – $50M", "$50M+",
];

const stages = [
  "Idea stage", "MVP built", "Early traction",
  "Scaling", "Mature business",
];

const decisionRoles = [
  "Founder / CEO", "Co-founder", "Executive", "Manager", "Researching only",
];

const challengeOptions = [
  "Fundraising difficulty", "Cashflow management", "Market expansion",
  "Technology / AI integration", "Hiring talent",
  "Product-market fit", "Regulatory challenges",
];

const technologyOptions = [
  "Artificial Intelligence", "Web3 / Blockchain", "SaaS",
  "Marketplace", "Fintech", "Data Analytics",
  "Not using advanced tech yet",
];

const businessModels = [
  "B2B SaaS", "B2C Product", "AI Platform", "Marketplace",
  "Services / Agency", "Subscription", "Other",
];

const markets = [
  "Asia", "Asia / Global", "North America", "Europe",
  "Middle East / Africa", "Latin America", "Global",
];

const capitalOptions = [
  "Not seeking capital", "Under $500K", "$500K – $1M",
  "$1M – $5M", "$5M – $10M", "$10M+",
];

const capitalUsePlanOptions = [
  "Product development", "Hiring team", "Marketing / growth",
  "Market expansion", "Technology infrastructure", "Strategic partnerships",
];

const ambitionOptions = [
  "Build a sustainable business", "Raise venture capital",
  "Scale globally", "Prepare for acquisition", "Build a Web3 ecosystem",
];

const teamSizes = [
  "Solo founder", "2–5 people", "6–15 people",
  "16–50 people", "50+",
];

const stepLabels = ["Business", "Challenges", "Tech & Market", "Capital", "Your Info"];

const reportSections = [
  { icon: TrendingUp, label: "Business Growth Assessment" },
  { icon: Landmark, label: "Capital Strategy Recommendation" },
  { icon: AlertTriangle, label: "Operational Risk Areas" },
  { icon: ListChecks, label: "Suggested Next Steps" },
];

const loadingMessages = [
  "Analyzing your business profile…",
  "Evaluating capital structure…",
  "Assessing growth potential…",
  "Generating strategic insights…",
];

const Diagnostic = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [report, setReport] = useState("");
  const [capitalScore, setCapitalScore] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [loadingMsgIndex, setLoadingMsgIndex] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    industry: "", startupCategory: "", annualRevenue: "", growthStage: "", decisionRole: "",
    challenges: [], technologies: [], businessModel: "", geographicMarket: "",
    capitalNeeds: "", capitalUsePlan: [], longTermAmbition: "", teamSize: "",
    fullName: "", email: "", companyName: "", website: "", phone: "",
  });
  const reportRef = useRef<HTMLDivElement>(null);

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleMultiSelect = (field: "challenges" | "technologies" | "capitalUsePlan", value: string, max = 3) => {
    setFormData((prev) => {
      const arr = prev[field];
      if (arr.includes(value)) {
        return { ...prev, [field]: arr.filter((v) => v !== value) };
      }
      if (arr.length >= max) return prev;
      return { ...prev, [field]: [...arr, value] };
    });
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: return formData.industry && formData.startupCategory && formData.annualRevenue && formData.growthStage && formData.decisionRole;
      case 1: return formData.challenges.length > 0;
      case 2: return formData.technologies.length > 0 && formData.businessModel && formData.geographicMarket;
      case 3: return formData.capitalNeeds && formData.capitalUsePlan.length > 0 && formData.longTermAmbition && formData.teamSize;
      case 4: return formData.email && formData.companyName && formData.phone && formData.fullName;
      default: return true;
    }
  };

  const generateReport = async () => {
    setIsGenerating(true);
    setError("");
    setReport("");
    setCapitalScore(null);
    setCurrentStep(5);
    setLoadingMsgIndex(0);

    // Cycle through loading messages
    const msgInterval = setInterval(() => {
      setLoadingMsgIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 2500);

    // Save diagnostic lead
    try {
      await supabase.from("diagnostic_leads").insert({
        email: formData.email,
        company_name: formData.companyName,
        full_name: formData.fullName,
        phone: formData.phone,
        website: formData.website || null,
        industry: formData.industry,
        annual_revenue: formData.annualRevenue,
        growth_stage: formData.growthStage,
        team_size: formData.teamSize,
        business_model: formData.businessModel,
        capital_needs: formData.capitalNeeds,
        challenge: formData.challenges.join(", "),
        challenges: formData.challenges,
        geographic_market: formData.geographicMarket,
        decision_role: formData.decisionRole,
        startup_category: formData.startupCategory,
        technologies: formData.technologies,
        capital_use_plan: formData.capitalUsePlan,
        long_term_ambition: formData.longTermAmbition,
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
              if (!scoreParsed) {
                const scoreMatch = fullText.match(/CAPITAL_READINESS_SCORE:\s*(\d+)/);
                if (scoreMatch) {
                  setCapitalScore(Math.min(100, Math.max(0, parseInt(scoreMatch[1]))));
                  scoreParsed = true;
                }
              }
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
      clearInterval(msgInterval);
    }
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep((s) => s + 1);
    } else {
      generateReport();
    }
  };

  const SelectButton = ({ selected, label, onClick }: { selected: boolean; label: string; onClick: () => void }) => (
    <button
      type="button"
      onClick={onClick}
      className={`text-left px-4 py-2.5 rounded-md border text-sm transition-all duration-200 ${
        selected
          ? "border-ice bg-ice/8 text-foreground font-medium glow-accent"
          : "border-border text-muted-foreground hover:border-ice/30 hover:-translate-y-0.5"
      }`}
    >
      {label}
    </button>
  );

  const MultiSelectButton = ({ selected, label, onClick, disabled }: { selected: boolean; label: string; onClick: () => void; disabled?: boolean }) => (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled && !selected}
      className={`text-left px-4 py-2.5 rounded-md border text-sm transition-all ${
        selected
          ? "border-ice bg-ice/8 text-foreground font-medium"
          : disabled
          ? "border-border/50 text-muted-foreground/40 cursor-not-allowed"
          : "border-border text-muted-foreground hover:border-ice/30"
      }`}
    >
      <span className="flex items-center gap-2">
        <span className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-all ${
          selected ? "bg-ice border-ice" : "border-border"
        }`}>
          {selected && <CheckCircle size={10} className="text-accent-foreground" />}
        </span>
        {label}
      </span>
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
                5 quick steps. 2–3 minutes. Get an AI-powered strategic report with your Capital Readiness Score.
              </p>
            </motion.div>

            {/* Progress */}
            {currentStep < 5 && (
              <div className="flex items-center justify-center gap-1.5 mb-8">
                {stepLabels.map((label, i) => (
                  <div key={label} className="flex items-center gap-1.5">
                    <div className="flex flex-col items-center gap-1">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold font-display transition-all ${
                        i <= currentStep ? "bg-gradient-accent text-accent-foreground" : "bg-primary-foreground/8 text-primary-foreground/30"
                      }`}>
                        {i < currentStep ? <CheckCircle size={12} /> : i + 1}
                      </div>
                      <span className="text-[9px] text-primary-foreground/30 font-medium hidden sm:block">{label}</span>
                    </div>
                    {i < stepLabels.length - 1 && <div className={`w-6 h-px mb-4 transition-colors ${i < currentStep ? "bg-ice" : "bg-primary-foreground/8"}`} />}
                  </div>
                ))}
              </div>
            )}

            {/* Form / Report card */}
            <div className="bg-card rounded-xl shadow-elevated p-8 sm:p-10 glass-light" ref={reportRef}>
              <AnimatePresence mode="wait">
                {/* Step 0: Business Basics */}
                {currentStep === 0 && (
                  <motion.div key="s0" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
                    <h2 className="font-display text-base font-semibold text-card-foreground">Business Basics</h2>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">What industry are you in? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {industries.map((ind) => (
                          <SelectButton key={ind} selected={formData.industry === ind} label={ind} onClick={() => updateField("industry", ind)} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">Which category best describes your business? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {startupCategories.map((c) => (
                          <SelectButton key={c} selected={formData.startupCategory === c} label={c} onClick={() => updateField("startupCategory", c)} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">Annual revenue? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {revenues.map((r) => (
                          <SelectButton key={r} selected={formData.annualRevenue === r} label={r} onClick={() => updateField("annualRevenue", r)} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">Company stage? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {stages.map((s) => (
                          <SelectButton key={s} selected={formData.growthStage === s} label={s} onClick={() => updateField("growthStage", s)} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">Your role? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {decisionRoles.map((r) => (
                          <SelectButton key={r} selected={formData.decisionRole === r} label={r} onClick={() => updateField("decisionRole", r)} />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 1: Growth Challenges (Multi-select up to 3) */}
                {currentStep === 1 && (
                  <motion.div key="s1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
                    <h2 className="font-display text-base font-semibold text-card-foreground">Growth Challenges</h2>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-1 block uppercase tracking-wider">What are your biggest challenges? *</label>
                      <p className="text-[10px] text-muted-foreground mb-3">Select up to 3</p>
                      <div className="grid grid-cols-1 gap-2">
                        {challengeOptions.map((ch) => (
                          <MultiSelectButton
                            key={ch}
                            selected={formData.challenges.includes(ch)}
                            label={ch}
                            onClick={() => toggleMultiSelect("challenges", ch, 3)}
                            disabled={formData.challenges.length >= 3}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Technology & Market */}
                {currentStep === 2 && (
                  <motion.div key="s2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
                    <h2 className="font-display text-base font-semibold text-card-foreground">Technology & Market</h2>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-1 block uppercase tracking-wider">Technologies you use? *</label>
                      <p className="text-[10px] text-muted-foreground mb-3">Select all that apply</p>
                      <div className="grid grid-cols-1 gap-2">
                        {technologyOptions.map((t) => (
                          <MultiSelectButton
                            key={t}
                            selected={formData.technologies.includes(t)}
                            label={t}
                            onClick={() => toggleMultiSelect("technologies", t, 7)}
                            disabled={formData.technologies.length >= 7}
                          />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">Business model? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {businessModels.map((b) => (
                          <SelectButton key={b} selected={formData.businessModel === b} label={b} onClick={() => updateField("businessModel", b)} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">Geographic market? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {markets.map((m) => (
                          <SelectButton key={m} selected={formData.geographicMarket === m} label={m} onClick={() => updateField("geographicMarket", m)} />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Capital Plans */}
                {currentStep === 3 && (
                  <motion.div key="s3" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
                    <h2 className="font-display text-base font-semibold text-card-foreground">Capital Plans</h2>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">Capital needed in the next 12 months? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {capitalOptions.map((c) => (
                          <SelectButton key={c} selected={formData.capitalNeeds === c} label={c} onClick={() => updateField("capitalNeeds", c)} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-1 block uppercase tracking-wider">How would you use new funding? *</label>
                      <p className="text-[10px] text-muted-foreground mb-3">Select all that apply</p>
                      <div className="grid grid-cols-1 gap-2">
                        {capitalUsePlanOptions.map((p) => (
                          <MultiSelectButton
                            key={p}
                            selected={formData.capitalUsePlan.includes(p)}
                            label={p}
                            onClick={() => toggleMultiSelect("capitalUsePlan", p, 6)}
                            disabled={formData.capitalUsePlan.length >= 6}
                          />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">Team size? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {teamSizes.map((t) => (
                          <SelectButton key={t} selected={formData.teamSize === t} label={t} onClick={() => updateField("teamSize", t)} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">Your biggest long-term ambition? *</label>
                      <div className="grid grid-cols-1 gap-2">
                        {ambitionOptions.map((a) => (
                          <SelectButton key={a} selected={formData.longTermAmbition === a} label={a} onClick={() => updateField("longTermAmbition", a)} />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Contact Details */}
                {currentStep === 4 && (
                  <motion.div key="s4" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-full bg-ice/8 flex items-center justify-center mx-auto mb-3">
                        <Sparkles size={20} className="text-ice" />
                      </div>
                      <h2 className="font-display text-lg font-bold text-card-foreground">Your AI Business Diagnostic is ready.</h2>
                      <p className="text-muted-foreground text-sm font-light mt-1">Enter your details below to unlock your full personalized report.</p>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">Full Name *</label>
                        <input
                          type="text" required value={formData.fullName}
                          onChange={(e) => updateField("fullName", e.target.value)}
                          className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
                          placeholder="John Smith"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">Work Email *</label>
                        <input
                          type="email" required value={formData.email}
                          onChange={(e) => updateField("email", e.target.value)}
                          className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
                          placeholder="you@company.com"
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">Company Name *</label>
                        <input
                          type="text" required value={formData.companyName}
                          onChange={(e) => updateField("companyName", e.target.value)}
                          className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
                          placeholder="Acme Inc"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">Website <span className="text-muted-foreground/50">(optional)</span></label>
                        <input
                          type="url" value={formData.website}
                          onChange={(e) => updateField("website", e.target.value)}
                          className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
                          placeholder="https://acme.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">Phone Number *</label>
                      <input
                        type="tel" required value={formData.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="+852 9873 8988"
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

                {/* Step 5: AI Report */}
                {currentStep === 5 && (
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
                          ? loadingMessages[loadingMsgIndex]
                          : `Personalized strategic insights for ${formData.companyName}`}
                      </p>
                    </div>

                    {isGenerating && !report && (
                      <div className="space-y-4">
                        {/* Scanning bar */}
                        <div className="relative h-1 bg-border/30 rounded-full overflow-hidden">
                          <motion.div
                            className="absolute inset-y-0 left-0 w-1/3 bg-gradient-accent rounded-full glow-accent"
                            animate={{ x: ["0%", "200%", "0%"] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          {reportSections.map((s, i) => (
                            <motion.div
                              key={s.label}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: [0.4, 1, 0.4] }}
                              transition={{ delay: i * 0.15, duration: 2, repeat: Infinity }}
                              className="flex items-center gap-2 bg-background rounded-lg p-3 border border-ice/10"
                            >
                              <s.icon size={14} className="text-ice shrink-0" />
                              <span className="text-xs text-muted-foreground font-medium">{s.label}</span>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    )}

                    {error && (
                      <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 text-center">
                        <p className="text-destructive text-sm">{error}</p>
                        <button onClick={generateReport} className="mt-3 text-sm font-medium text-ice hover:underline">Try again</button>
                      </div>
                    )}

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
                      <div className="pt-6 border-t border-border/50 space-y-4">
                        <div className="text-center space-y-3">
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
                        <div className="bg-background rounded-lg border border-border/50 p-4 text-center">
                          <div className="flex items-center justify-center gap-2 mb-1">
                            <Globe size={13} className="text-ice" />
                            <span className="font-display text-xs font-semibold text-foreground">CorporateLab</span>
                          </div>
                          <p className="text-[11px] text-muted-foreground">
                            info@corporatelab.io · +852 9873 8988 · Global coverage
                          </p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation */}
              {currentStep < 5 && (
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
                    {currentStep === 4 ? (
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

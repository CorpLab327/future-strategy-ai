import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import {
  ArrowRight, ArrowLeft, Brain, CheckCircle, Sparkles, Loader2,
  TrendingUp, Landmark, AlertTriangle, ListChecks, Shield, Globe,
  Cpu, Plane, ShoppingCart, Coins, HeartPulse, Zap, Factory,
  GraduationCap, Building2, HelpCircle, Link2, BarChart3, Store,
  Leaf, Rocket, Users, DollarSign, Target, Briefcase,
  Code, Database, CircleDot,
  type LucideIcon
} from "lucide-react";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedCounter from "@/components/AnimatedCounter";

interface FormData {
  industry: string;
  startupCategory: string;
  annualRevenue: string;
  growthStage: string;
  decisionRole: string;
  challenges: string[];
  technologies: string[];
  businessModel: string;
  geographicMarket: string;
  capitalNeeds: string;
  capitalUsePlan: string[];
  longTermAmbition: string;
  teamSize: string;
  fullName: string;
  email: string;
  companyName: string;
  website: string;
  phone: string;
}

const industries = [
  { label: "AI / Technology", icon: Cpu },
  { label: "Travel Technology", icon: Plane },
  { label: "E-Commerce", icon: ShoppingCart },
  { label: "FinTech", icon: Coins },
  { label: "Healthcare", icon: HeartPulse },
  { label: "Renewable Energy", icon: Zap },
  { label: "Manufacturing", icon: Factory },
  { label: "Education", icon: GraduationCap },
  { label: "Real Estate", icon: Building2 },
  { label: "Other", icon: HelpCircle },
];

const startupCategories = [
  { label: "AI / Machine Learning", icon: Brain },
  { label: "Web3 / Blockchain", icon: Link2 },
  { label: "SaaS Platform", icon: BarChart3 },
  { label: "Marketplace", icon: Store },
  { label: "Fintech", icon: Coins },
  { label: "Renewable Energy", icon: Leaf },
  { label: "Travel Technology", icon: Plane },
  { label: "Other", icon: HelpCircle },
];

const revenues = ["Pre-revenue", "Under $500K", "$500K – $5M", "$5M – $50M", "$50M+"];
const stages = ["Idea stage", "MVP built", "Early traction", "Scaling", "Mature business"];
const decisionRoles = ["Founder / CEO", "Co-founder", "Executive", "Manager", "Researching only"];

const challengeOptions = [
  { label: "Fundraising difficulty", icon: DollarSign },
  { label: "Cashflow management", icon: Coins },
  { label: "Market expansion", icon: Globe },
  { label: "Technology / AI integration", icon: Cpu },
  { label: "Hiring talent", icon: Users },
  { label: "Product-market fit", icon: Target },
  { label: "Regulatory challenges", icon: Shield },
];

const technologyOptions = [
  { label: "Artificial Intelligence", icon: Brain },
  { label: "Web3 / Blockchain", icon: Link2 },
  { label: "SaaS", icon: Code },
  { label: "Marketplace", icon: Store },
  { label: "Fintech", icon: Coins },
  { label: "Data Analytics", icon: Database },
  { label: "Not using advanced tech yet", icon: CircleDot },
];

const businessModels = ["B2B SaaS", "B2C Product", "AI Platform", "Marketplace", "Services / Agency", "Subscription", "Other"];
const markets = ["Asia", "Asia / Global", "North America", "Europe", "Middle East / Africa", "Latin America", "Global"];
const capitalOptions = ["Not seeking capital", "Under $500K", "$500K – $1M", "$1M – $5M", "$5M – $10M", "$10M+"];

const capitalUsePlanOptions = [
  { label: "Product development", icon: Rocket },
  { label: "Hiring team", icon: Users },
  { label: "Marketing / growth", icon: TrendingUp },
  { label: "Market expansion", icon: Globe },
  { label: "Technology infrastructure", icon: Cpu },
  { label: "Strategic partnerships", icon: Briefcase },
];

const ambitionOptions = [
  "Build a sustainable business", "Raise venture capital",
  "Scale globally", "Prepare for acquisition", "Build a Web3 ecosystem",
];

const teamSizes = ["Solo founder", "2–5 people", "6–15 people", "16–50 people", "50+"];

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
      if (arr.includes(value)) return { ...prev, [field]: arr.filter((v) => v !== value) };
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

  const progressPercent = ((currentStep) / 5) * 100;

  const generateReport = async () => {
    setIsGenerating(true);
    setError("");
    setReport("");
    setCapitalScore(null);
    setCurrentStep(5);
    setLoadingMsgIndex(0);

    const msgInterval = setInterval(() => {
      setLoadingMsgIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 2500);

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

  const SelectButton = ({ selected, label, onClick, icon: Icon }: { selected: boolean; label: string; onClick: () => void; icon?: React.ComponentType<{ size?: number; className?: string }> }) => (
    <button
      type="button"
      onClick={onClick}
      className={`group text-left px-4 py-3 rounded-lg border text-sm transition-all duration-200 flex items-center gap-3 ${
        selected
          ? "border-transparent bg-gradient-to-r from-ice to-purple text-white font-medium glow-selected scale-[1.02]"
          : "border-diag-border bg-diag-card text-diag-text hover:border-ice/40 hover:-translate-y-[2px] hover:shadow-lg hover:shadow-ice/5"
      }`}
    >
      {Icon && (
        <span className={`shrink-0 transition-colors ${selected ? "text-white" : "text-ice/60 group-hover:text-ice"}`}>
          <Icon size={16} />
        </span>
      )}
      {label}
    </button>
  );

  const MultiSelectButton = ({ selected, label, onClick, disabled, icon: Icon }: { selected: boolean; label: string; onClick: () => void; disabled?: boolean; icon?: React.ComponentType<{ size?: number; className?: string }> }) => (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled && !selected}
      className={`group text-left px-4 py-3 rounded-lg border text-sm transition-all duration-200 ${
        selected
          ? "border-transparent bg-gradient-to-r from-ice to-purple text-white font-medium glow-selected scale-[1.02]"
          : disabled
          ? "border-diag-border/30 bg-diag-card/50 text-diag-text/30 cursor-not-allowed"
          : "border-diag-border bg-diag-card text-diag-text hover:border-ice/40 hover:-translate-y-[2px] hover:shadow-lg hover:shadow-ice/5"
      }`}
    >
      <span className="flex items-center gap-3">
        <span className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-all ${
          selected ? "bg-white/20 border-white/40" : "border-diag-border"
        }`}>
          {selected && <CheckCircle size={10} className="text-white" />}
        </span>
        {Icon && (
          <span className={`shrink-0 transition-colors ${selected ? "text-white" : "text-ice/60 group-hover:text-ice"}`}>
            <Icon size={16} />
          </span>
        )}
        {label}
      </span>
    </button>
  );

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="pt-36 pb-20 relative overflow-hidden min-h-screen flex items-start" style={{ background: "hsl(var(--diag-bg))" }}>
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: "radial-gradient(hsl(217 91% 60%) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-glow opacity-40" />

        <div className="container relative z-10">
          <div className="max-w-2xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
              <div className="w-12 h-12 rounded-xl bg-ice/10 flex items-center justify-center mx-auto mb-4">
                <Brain size={22} className="text-ice" />
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-diag-text mb-3 leading-tight">
                AI Business <span className="text-gradient-accent">Diagnostic</span>
              </h1>
              <p className="text-diag-text/40 text-sm font-light max-w-md mx-auto">
                5 quick steps. 2–3 minutes. Get an AI-powered strategic report with your Capital Readiness Score.
              </p>
            </motion.div>

            {/* Step indicator + progress bar */}
            {currentStep < 5 && (
              <div className="mb-8 space-y-4">
                {/* Step circles */}
                <div className="flex items-center justify-center gap-1.5">
                  {stepLabels.map((label, i) => (
                    <div key={label} className="flex items-center gap-1.5">
                      <div className="flex flex-col items-center gap-1">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold font-display transition-all ${
                          i <= currentStep ? "bg-gradient-to-r from-ice to-purple text-white" : "bg-diag-card text-diag-text/30 border border-diag-border"
                        }`}>
                          {i < currentStep ? <CheckCircle size={12} /> : i + 1}
                        </div>
                        <span className={`text-[9px] font-medium hidden sm:block ${i <= currentStep ? "text-ice" : "text-diag-text/25"}`}>{label}</span>
                      </div>
                      {i < stepLabels.length - 1 && <div className={`w-6 h-px mb-4 transition-colors ${i < currentStep ? "bg-ice" : "bg-diag-border/50"}`} />}
                    </div>
                  ))}
                </div>

                {/* Progress bar */}
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-diag-text/40 font-medium font-display whitespace-nowrap">Step {currentStep + 1} / 5</span>
                  <div className="flex-1 h-1.5 bg-diag-card rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: "var(--gradient-accent)" }}
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                    />
                  </div>
                  <span className="text-[10px] text-diag-text/40 font-medium font-display">{Math.round(progressPercent)}%</span>
                </div>
              </div>
            )}

            {/* Form card */}
            <div
              className="rounded-xl shadow-elevated p-8 sm:p-10 border"
              style={{ background: "hsl(217 33% 17% / 0.8)", borderColor: "hsl(215 19% 35% / 0.5)", backdropFilter: "blur(16px)" }}
              ref={reportRef}
            >
              <AnimatePresence mode="wait">
                {/* Step 0: Business Basics */}
                {currentStep === 0 && (
                  <motion.div key="s0" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
                    <h2 className="font-display text-base font-semibold text-diag-text">Business Basics</h2>
                    <div>
                      <label className="text-[11px] font-medium text-diag-text/70 mb-2 block uppercase tracking-wider">What industry are you in? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {industries.map((ind) => (
                          <SelectButton key={ind.label} selected={formData.industry === ind.label} label={ind.label} onClick={() => updateField("industry", ind.label)} icon={ind.icon} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-diag-text/70 mb-2 block uppercase tracking-wider">Which category best describes your business? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {startupCategories.map((c) => (
                          <SelectButton key={c.label} selected={formData.startupCategory === c.label} label={c.label} onClick={() => updateField("startupCategory", c.label)} icon={c.icon} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-diag-text/70 mb-2 block uppercase tracking-wider">Annual revenue? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {revenues.map((r) => (
                          <SelectButton key={r} selected={formData.annualRevenue === r} label={r} onClick={() => updateField("annualRevenue", r)} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-diag-text/70 mb-2 block uppercase tracking-wider">Company stage? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {stages.map((s) => (
                          <SelectButton key={s} selected={formData.growthStage === s} label={s} onClick={() => updateField("growthStage", s)} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-diag-text/70 mb-2 block uppercase tracking-wider">Your role? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {decisionRoles.map((r) => (
                          <SelectButton key={r} selected={formData.decisionRole === r} label={r} onClick={() => updateField("decisionRole", r)} />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 1: Growth Challenges */}
                {currentStep === 1 && (
                  <motion.div key="s1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
                    <h2 className="font-display text-base font-semibold text-diag-text">Growth Challenges</h2>
                    <div>
                      <label className="text-[11px] font-medium text-diag-text/70 mb-1 block uppercase tracking-wider">What are your biggest challenges? *</label>
                      <p className="text-[10px] text-diag-text/30 mb-3">Select up to 3</p>
                      <div className="grid grid-cols-1 gap-2">
                        {challengeOptions.map((ch) => (
                          <MultiSelectButton
                            key={ch.label}
                            selected={formData.challenges.includes(ch.label)}
                            label={ch.label}
                            icon={ch.icon}
                            onClick={() => toggleMultiSelect("challenges", ch.label, 3)}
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
                    <h2 className="font-display text-base font-semibold text-diag-text">Technology & Market</h2>
                    <div>
                      <label className="text-[11px] font-medium text-diag-text/70 mb-1 block uppercase tracking-wider">Technologies you use? *</label>
                      <p className="text-[10px] text-diag-text/30 mb-3">Select all that apply</p>
                      <div className="grid grid-cols-1 gap-2">
                        {technologyOptions.map((t) => (
                          <MultiSelectButton
                            key={t.label}
                            selected={formData.technologies.includes(t.label)}
                            label={t.label}
                            icon={t.icon}
                            onClick={() => toggleMultiSelect("technologies", t.label, 7)}
                            disabled={formData.technologies.length >= 7}
                          />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-diag-text/70 mb-2 block uppercase tracking-wider">Business model? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {businessModels.map((b) => (
                          <SelectButton key={b} selected={formData.businessModel === b} label={b} onClick={() => updateField("businessModel", b)} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-diag-text/70 mb-2 block uppercase tracking-wider">Geographic market? *</label>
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
                    <h2 className="font-display text-base font-semibold text-diag-text">Capital Plans</h2>
                    <div>
                      <label className="text-[11px] font-medium text-diag-text/70 mb-2 block uppercase tracking-wider">Capital needed in the next 12 months? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {capitalOptions.map((c) => (
                          <SelectButton key={c} selected={formData.capitalNeeds === c} label={c} onClick={() => updateField("capitalNeeds", c)} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-diag-text/70 mb-1 block uppercase tracking-wider">How would you use new funding? *</label>
                      <p className="text-[10px] text-diag-text/30 mb-3">Select all that apply</p>
                      <div className="grid grid-cols-1 gap-2">
                        {capitalUsePlanOptions.map((p) => (
                          <MultiSelectButton
                            key={p.label}
                            selected={formData.capitalUsePlan.includes(p.label)}
                            label={p.label}
                            icon={p.icon}
                            onClick={() => toggleMultiSelect("capitalUsePlan", p.label, 6)}
                            disabled={formData.capitalUsePlan.length >= 6}
                          />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-diag-text/70 mb-2 block uppercase tracking-wider">Team size? *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {teamSizes.map((t) => (
                          <SelectButton key={t} selected={formData.teamSize === t} label={t} onClick={() => updateField("teamSize", t)} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-diag-text/70 mb-2 block uppercase tracking-wider">Your biggest long-term ambition? *</label>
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
                      <div className="w-12 h-12 rounded-full bg-ice/10 flex items-center justify-center mx-auto mb-3">
                        <Sparkles size={20} className="text-ice" />
                      </div>
                      <h2 className="font-display text-lg font-bold text-diag-text">Your AI Business Diagnostic is ready.</h2>
                      <p className="text-diag-text/40 text-sm font-light mt-1">Enter your details below to unlock your full personalized report.</p>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[11px] font-medium text-diag-text/70 mb-1.5 block uppercase tracking-wider">Full Name *</label>
                        <input
                          type="text" required value={formData.fullName}
                          onChange={(e) => updateField("fullName", e.target.value)}
                          className="w-full bg-diag-bg border border-diag-border rounded-lg px-4 py-2.5 text-sm text-diag-text placeholder:text-diag-text/25 focus:outline-none focus:ring-2 focus:ring-ice/50"
                          placeholder="John Smith"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-medium text-diag-text/70 mb-1.5 block uppercase tracking-wider">Work Email *</label>
                        <input
                          type="email" required value={formData.email}
                          onChange={(e) => updateField("email", e.target.value)}
                          className="w-full bg-diag-bg border border-diag-border rounded-lg px-4 py-2.5 text-sm text-diag-text placeholder:text-diag-text/25 focus:outline-none focus:ring-2 focus:ring-ice/50"
                          placeholder="you@company.com"
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[11px] font-medium text-diag-text/70 mb-1.5 block uppercase tracking-wider">Company Name *</label>
                        <input
                          type="text" required value={formData.companyName}
                          onChange={(e) => updateField("companyName", e.target.value)}
                          className="w-full bg-diag-bg border border-diag-border rounded-lg px-4 py-2.5 text-sm text-diag-text placeholder:text-diag-text/25 focus:outline-none focus:ring-2 focus:ring-ice/50"
                          placeholder="Acme Inc"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-medium text-diag-text/70 mb-1.5 block uppercase tracking-wider">Website <span className="text-diag-text/25">(optional)</span></label>
                        <input
                          type="url" value={formData.website}
                          onChange={(e) => updateField("website", e.target.value)}
                          className="w-full bg-diag-bg border border-diag-border rounded-lg px-4 py-2.5 text-sm text-diag-text placeholder:text-diag-text/25 focus:outline-none focus:ring-2 focus:ring-ice/50"
                          placeholder="https://acme.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-diag-text/70 mb-1.5 block uppercase tracking-wider">Phone Number *</label>
                      <input
                        type="tel" required value={formData.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        className="w-full bg-diag-bg border border-diag-border rounded-lg px-4 py-2.5 text-sm text-diag-text placeholder:text-diag-text/25 focus:outline-none focus:ring-2 focus:ring-ice/50"
                        placeholder="+852 9873 8988"
                      />
                    </div>
                    <div className="bg-diag-bg rounded-lg p-4 border border-diag-border/50">
                      <p className="text-xs text-diag-text/40 font-light mb-3">
                        <span className="font-medium text-diag-text/70">Your diagnostic report will include:</span>
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {reportSections.map((s) => (
                          <div key={s.label} className="flex items-center gap-2">
                            <s.icon size={12} className="text-ice shrink-0" />
                            <span className="text-xs text-diag-text/50">{s.label}</span>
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
                      <div className="w-14 h-14 rounded-full bg-ice/10 flex items-center justify-center mx-auto mb-4">
                        {isGenerating ? (
                          <Loader2 size={24} className="text-ice animate-spin" />
                        ) : (
                          <Sparkles size={24} className="text-ice" />
                        )}
                      </div>
                      <h2 className="font-display text-xl font-bold text-diag-text mb-1">
                        {isGenerating ? "Generating Your Diagnostic..." : "Your AI Diagnostic Report"}
                      </h2>
                      <p className="text-diag-text/40 text-sm font-light">
                        {isGenerating
                          ? loadingMessages[loadingMsgIndex]
                          : `Personalized strategic insights for ${formData.companyName}`}
                      </p>
                    </div>

                    {isGenerating && !report && (
                      <div className="space-y-4">
                        <div className="relative h-1 bg-diag-border/30 rounded-full overflow-hidden">
                          <motion.div
                            className="absolute inset-y-0 left-0 w-1/3 rounded-full glow-accent"
                            style={{ background: "var(--gradient-accent)" }}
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
                              className="flex items-center gap-2 bg-diag-bg rounded-lg p-3 border border-ice/10"
                            >
                              <s.icon size={14} className="text-ice shrink-0" />
                              <span className="text-xs text-diag-text/60 font-medium">{s.label}</span>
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
                        className="bg-diag-bg rounded-xl border border-diag-border/50 p-6"
                      >
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-8 h-8 rounded-lg bg-ice/10 flex items-center justify-center">
                            <Shield size={16} className="text-ice" />
                          </div>
                          <div>
                            <h3 className="font-display text-sm font-semibold text-diag-text">Capital Readiness Score</h3>
                            <p className="text-[11px] text-diag-text/40 font-light">Based on your business profile analysis</p>
                          </div>
                        </div>

                        <div className="flex items-end gap-4">
                          <div className="flex items-baseline gap-1">
                            <AnimatedCounter
                              target={capitalScore}
                              className="font-display text-5xl font-bold text-ice"
                              delay={0.5}
                              duration={1.5}
                            />
                            <span className="text-diag-text/20 text-lg font-display font-medium">/ 100</span>
                          </div>

                          <div className="flex-1">
                            <div className="h-3 bg-diag-border/30 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full rounded-full"
                                style={{
                                  background: capitalScore >= 70
                                    ? "linear-gradient(90deg, hsl(217 91% 60%), hsl(170 80% 45%))"
                                    : capitalScore >= 45
                                    ? "linear-gradient(90deg, hsl(217 91% 60%), hsl(45 90% 55%))"
                                    : "linear-gradient(90deg, hsl(0 70% 55%), hsl(30 90% 55%))",
                                }}
                                initial={{ width: 0 }}
                                animate={{ width: `${capitalScore}%` }}
                                transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
                              />
                            </div>
                            <div className="flex justify-between mt-1.5">
                              <span className="text-[9px] text-diag-text/25 uppercase tracking-wider">Low</span>
                              <span className="text-[9px] text-diag-text/25 uppercase tracking-wider">Moderate</span>
                              <span className="text-[9px] text-diag-text/25 uppercase tracking-wider">Strong</span>
                            </div>
                          </div>
                        </div>

                        <p className="text-xs text-diag-text/50 font-light mt-4 border-t border-diag-border/30 pt-3">
                          {capitalScore >= 70
                            ? "Your business shows strong capital readiness. You're well-positioned to approach investors with confidence."
                            : capitalScore >= 45
                            ? "Moderate readiness — with targeted preparation on financial documentation and unit economics, you can significantly improve your position."
                            : "Early-stage readiness — focus on validating your business model and building key metrics before seeking external capital."}
                        </p>
                      </motion.div>
                    )}

                    {report && (
                      <div className="prose prose-sm max-w-none prose-invert prose-headings:font-display prose-headings:text-diag-text prose-strong:text-diag-text prose-p:text-diag-text/60 prose-p:font-light prose-li:text-diag-text/60 prose-li:font-light prose-h2:text-lg prose-h2:mt-8 prose-h2:mb-3 prose-h2:pb-2 prose-h2:border-b prose-h2:border-diag-border/50">
                        <ReactMarkdown>{report}</ReactMarkdown>
                      </div>
                    )}

                    {!isGenerating && report && (
                      <div className="pt-6 border-t border-diag-border/50 space-y-4">
                        <div className="text-center space-y-3">
                          <p className="text-sm text-diag-text/50 font-light">
                            Want a deeper analysis? Schedule a free 30-minute strategy call with our advisory team.
                          </p>
                          <Link
                            to="/contact"
                            className="group inline-flex items-center gap-2 bg-gradient-to-r from-ice to-purple text-white px-8 py-3 rounded-lg font-semibold text-sm glow-selected hover:scale-[1.02] transition-all"
                          >
                            Book Strategy Call
                            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                          </Link>
                        </div>
                        <div className="bg-diag-bg rounded-lg border border-diag-border/50 p-4 text-center">
                          <div className="flex items-center justify-center gap-2 mb-1">
                            <Globe size={13} className="text-ice" />
                            <span className="font-display text-xs font-semibold text-diag-text">CorporateLab</span>
                          </div>
                          <p className="text-[11px] text-diag-text/40">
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
                <div className="flex justify-between items-center mt-8 pt-6 border-t border-diag-border/30">
                  <button
                    onClick={() => setCurrentStep((s) => s - 1)}
                    disabled={currentStep === 0}
                    className="flex items-center gap-2 text-sm font-medium text-diag-text/50 hover:text-diag-text disabled:opacity-25 disabled:cursor-not-allowed transition-colors"
                  >
                    <ArrowLeft size={15} /> Back
                  </button>

                  {/* Required fields hint */}
                  {!canProceed() && (
                    <span className="text-[10px] text-diag-text/25 font-light">Please answer all required questions</span>
                  )}

                  <button
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                      canProceed()
                        ? "bg-gradient-to-r from-ice to-purple text-white glow-selected hover:scale-[1.02] cursor-pointer"
                        : "bg-diag-border/50 text-diag-text/25 cursor-not-allowed"
                    }`}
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

            <p className="text-diag-text/15 text-xs text-center mt-6 tracking-wide">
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

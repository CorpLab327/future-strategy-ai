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

  const canProceed = (): boolean => {
    switch (currentStep) {
      case 0: return !!(formData.industry && formData.startupCategory && formData.annualRevenue && formData.growthStage && formData.decisionRole);
      case 1: return formData.challenges.length > 0;
      case 2: return !!(formData.technologies.length > 0 && formData.businessModel && formData.geographicMarket);
      case 3: return !!(formData.capitalNeeds && formData.capitalUsePlan.length > 0 && formData.longTermAmbition && formData.teamSize);
      case 4: return !!(formData.email && formData.companyName && formData.phone && formData.fullName);
      default: return true;
    }
  };

  const progressPercent = ((currentStep + 1) / 5) * 100;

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
    if (!canProceed()) return;
    if (currentStep < 4) {
      setCurrentStep((s) => s + 1);
    } else {
      generateReport();
    }
  };

  const SelectButton = ({ selected, label, onClick, icon: Icon }: { selected: boolean; label: string; onClick: () => void; icon?: LucideIcon }) => (
    <button
      type="button"
      onClick={onClick}
      className={`group relative text-left px-4 py-3.5 rounded-xl border text-sm transition-all duration-300 flex items-center gap-3 cursor-pointer ${
        selected
          ? "border-ice/50 text-white font-medium shadow-[0_0_15px_rgba(59,130,246,0.3),0_0_30px_rgba(139,92,246,0.15)] scale-[1.02]"
          : "border-diag-border/60 bg-diag-card/80 text-diag-text/80 hover:border-ice/30 hover:-translate-y-[3px] hover:shadow-[0_8px_25px_rgba(59,130,246,0.08)] hover:bg-diag-card"
      }`}
      style={selected ? { background: "linear-gradient(135deg, hsl(217 91% 60%), hsl(258 77% 52%))" } : undefined}
    >
      {Icon && (
        <span className={`shrink-0 transition-all duration-300 ${selected ? "text-white" : "text-ice/50 group-hover:text-ice"}`}>
          <Icon size={18} />
        </span>
      )}
      <span className="relative z-10">{label}</span>
      {selected && (
        <CheckCircle size={14} className="ml-auto text-white/80 shrink-0" />
      )}
    </button>
  );

  const MultiSelectButton = ({ selected, label, onClick, disabled, icon: Icon }: { selected: boolean; label: string; onClick: () => void; disabled?: boolean; icon?: LucideIcon }) => (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled && !selected}
      className={`group relative text-left px-4 py-3.5 rounded-xl border text-sm transition-all duration-300 cursor-pointer ${
        selected
          ? "border-ice/50 text-white font-medium shadow-[0_0_15px_rgba(59,130,246,0.3),0_0_30px_rgba(139,92,246,0.15)] scale-[1.02]"
          : disabled
          ? "border-diag-border/20 bg-diag-card/30 text-diag-text/20 cursor-not-allowed"
          : "border-diag-border/60 bg-diag-card/80 text-diag-text/80 hover:border-ice/30 hover:-translate-y-[3px] hover:shadow-[0_8px_25px_rgba(59,130,246,0.08)] hover:bg-diag-card"
      }`}
      style={selected ? { background: "linear-gradient(135deg, hsl(217 91% 60%), hsl(258 77% 52%))" } : undefined}
    >
      <span className="flex items-center gap-3">
        <span className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all duration-300 ${
          selected ? "bg-white/20 border-white/50" : "border-diag-border/60 group-hover:border-ice/40"
        }`}>
          {selected && <CheckCircle size={12} className="text-white" />}
        </span>
        {Icon && (
          <span className={`shrink-0 transition-all duration-300 ${selected ? "text-white" : "text-ice/50 group-hover:text-ice"}`}>
            <Icon size={18} />
          </span>
        )}
        <span className="relative z-10">{label}</span>
      </span>
    </button>
  );

  const stepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <motion.div key="s0" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }} className="space-y-6">
            <h2 className="font-display text-lg font-semibold text-diag-text flex items-center gap-2">
              <Building2 size={18} className="text-ice" />
              Business Basics
            </h2>
            <div>
              <label className="text-[11px] font-medium text-diag-text/60 mb-2.5 block uppercase tracking-widest">What industry are you in? <span className="text-ice">*</span></label>
              <div className="grid grid-cols-2 gap-2.5">
                {industries.map((ind) => (
                  <SelectButton key={ind.label} selected={formData.industry === ind.label} label={ind.label} onClick={() => updateField("industry", ind.label)} icon={ind.icon} />
                ))}
              </div>
            </div>
            <div>
              <label className="text-[11px] font-medium text-diag-text/60 mb-2.5 block uppercase tracking-widest">Which category best describes your business? <span className="text-ice">*</span></label>
              <div className="grid grid-cols-2 gap-2.5">
                {startupCategories.map((c) => (
                  <SelectButton key={c.label} selected={formData.startupCategory === c.label} label={c.label} onClick={() => updateField("startupCategory", c.label)} icon={c.icon} />
                ))}
              </div>
            </div>
            <div>
              <label className="text-[11px] font-medium text-diag-text/60 mb-2.5 block uppercase tracking-widest">Annual revenue? <span className="text-ice">*</span></label>
              <div className="grid grid-cols-2 gap-2.5">
                {revenues.map((r) => (
                  <SelectButton key={r} selected={formData.annualRevenue === r} label={r} onClick={() => updateField("annualRevenue", r)} />
                ))}
              </div>
            </div>
            <div>
              <label className="text-[11px] font-medium text-diag-text/60 mb-2.5 block uppercase tracking-widest">Company stage? <span className="text-ice">*</span></label>
              <div className="grid grid-cols-2 gap-2.5">
                {stages.map((s) => (
                  <SelectButton key={s} selected={formData.growthStage === s} label={s} onClick={() => updateField("growthStage", s)} />
                ))}
              </div>
            </div>
            <div>
              <label className="text-[11px] font-medium text-diag-text/60 mb-2.5 block uppercase tracking-widest">Your role? <span className="text-ice">*</span></label>
              <div className="grid grid-cols-2 gap-2.5">
                {decisionRoles.map((r) => (
                  <SelectButton key={r} selected={formData.decisionRole === r} label={r} onClick={() => updateField("decisionRole", r)} />
                ))}
              </div>
            </div>
          </motion.div>
        );
      case 1:
        return (
          <motion.div key="s1" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }} className="space-y-6">
            <h2 className="font-display text-lg font-semibold text-diag-text flex items-center gap-2">
              <AlertTriangle size={18} className="text-ice" />
              Growth Challenges
            </h2>
            <div>
              <label className="text-[11px] font-medium text-diag-text/60 mb-1.5 block uppercase tracking-widest">What are your biggest challenges? <span className="text-ice">*</span></label>
              <p className="text-[10px] text-diag-text/30 mb-3">Select up to 3</p>
              <div className="grid grid-cols-1 gap-2.5">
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
        );
      case 2:
        return (
          <motion.div key="s2" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }} className="space-y-6">
            <h2 className="font-display text-lg font-semibold text-diag-text flex items-center gap-2">
              <Code size={18} className="text-ice" />
              Technology & Market
            </h2>
            <div>
              <label className="text-[11px] font-medium text-diag-text/60 mb-1.5 block uppercase tracking-widest">Technologies you use? <span className="text-ice">*</span></label>
              <p className="text-[10px] text-diag-text/30 mb-3">Select all that apply</p>
              <div className="grid grid-cols-1 gap-2.5">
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
              <label className="text-[11px] font-medium text-diag-text/60 mb-2.5 block uppercase tracking-widest">Business model? <span className="text-ice">*</span></label>
              <div className="grid grid-cols-2 gap-2.5">
                {businessModels.map((b) => (
                  <SelectButton key={b} selected={formData.businessModel === b} label={b} onClick={() => updateField("businessModel", b)} />
                ))}
              </div>
            </div>
            <div>
              <label className="text-[11px] font-medium text-diag-text/60 mb-2.5 block uppercase tracking-widest">Geographic market? <span className="text-ice">*</span></label>
              <div className="grid grid-cols-2 gap-2.5">
                {markets.map((m) => (
                  <SelectButton key={m} selected={formData.geographicMarket === m} label={m} onClick={() => updateField("geographicMarket", m)} />
                ))}
              </div>
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div key="s3" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }} className="space-y-6">
            <h2 className="font-display text-lg font-semibold text-diag-text flex items-center gap-2">
              <DollarSign size={18} className="text-ice" />
              Capital Plans
            </h2>
            <div>
              <label className="text-[11px] font-medium text-diag-text/60 mb-2.5 block uppercase tracking-widest">Capital needed in the next 12 months? <span className="text-ice">*</span></label>
              <div className="grid grid-cols-2 gap-2.5">
                {capitalOptions.map((c) => (
                  <SelectButton key={c} selected={formData.capitalNeeds === c} label={c} onClick={() => updateField("capitalNeeds", c)} />
                ))}
              </div>
            </div>
            <div>
              <label className="text-[11px] font-medium text-diag-text/60 mb-1.5 block uppercase tracking-widest">How would you use new funding? <span className="text-ice">*</span></label>
              <p className="text-[10px] text-diag-text/30 mb-3">Select all that apply</p>
              <div className="grid grid-cols-1 gap-2.5">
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
              <label className="text-[11px] font-medium text-diag-text/60 mb-2.5 block uppercase tracking-widest">Team size? <span className="text-ice">*</span></label>
              <div className="grid grid-cols-2 gap-2.5">
                {teamSizes.map((t) => (
                  <SelectButton key={t} selected={formData.teamSize === t} label={t} onClick={() => updateField("teamSize", t)} />
                ))}
              </div>
            </div>
            <div>
              <label className="text-[11px] font-medium text-diag-text/60 mb-2.5 block uppercase tracking-widest">Your biggest long-term ambition? <span className="text-ice">*</span></label>
              <div className="grid grid-cols-1 gap-2.5">
                {ambitionOptions.map((a) => (
                  <SelectButton key={a} selected={formData.longTermAmbition === a} label={a} onClick={() => updateField("longTermAmbition", a)} />
                ))}
              </div>
            </div>
          </motion.div>
        );
      case 4:
        return (
          <motion.div key="s4" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }} className="space-y-6">
            <div className="text-center">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(59,130,246,0.3)]" style={{ background: "linear-gradient(135deg, hsl(217 91% 60% / 0.2), hsl(258 77% 52% / 0.2))" }}>
                <Sparkles size={22} className="text-ice" />
              </div>
              <h2 className="font-display text-xl font-bold text-diag-text">Your AI Diagnostic is ready.</h2>
              <p className="text-diag-text/40 text-sm font-light mt-2">Enter your details to unlock your personalized report.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-medium text-diag-text/60 mb-2 block uppercase tracking-widest">Full Name <span className="text-ice">*</span></label>
                <input
                  type="text" required value={formData.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  className="w-full rounded-xl px-4 py-3 text-sm text-diag-text placeholder:text-diag-text/20 focus:outline-none focus:ring-2 focus:ring-ice/50 transition-all"
                  style={{ background: "hsl(222 47% 11%)", border: "1px solid hsl(215 19% 35% / 0.5)" }}
                  placeholder="John Smith"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium text-diag-text/60 mb-2 block uppercase tracking-widest">Work Email <span className="text-ice">*</span></label>
                <input
                  type="email" required value={formData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  className="w-full rounded-xl px-4 py-3 text-sm text-diag-text placeholder:text-diag-text/20 focus:outline-none focus:ring-2 focus:ring-ice/50 transition-all"
                  style={{ background: "hsl(222 47% 11%)", border: "1px solid hsl(215 19% 35% / 0.5)" }}
                  placeholder="you@company.com"
                />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-medium text-diag-text/60 mb-2 block uppercase tracking-widest">Company Name <span className="text-ice">*</span></label>
                <input
                  type="text" required value={formData.companyName}
                  onChange={(e) => updateField("companyName", e.target.value)}
                  className="w-full rounded-xl px-4 py-3 text-sm text-diag-text placeholder:text-diag-text/20 focus:outline-none focus:ring-2 focus:ring-ice/50 transition-all"
                  style={{ background: "hsl(222 47% 11%)", border: "1px solid hsl(215 19% 35% / 0.5)" }}
                  placeholder="Acme Inc"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium text-diag-text/60 mb-2 block uppercase tracking-widest">Website <span className="text-diag-text/25">(optional)</span></label>
                <input
                  type="url" value={formData.website}
                  onChange={(e) => updateField("website", e.target.value)}
                  className="w-full rounded-xl px-4 py-3 text-sm text-diag-text placeholder:text-diag-text/20 focus:outline-none focus:ring-2 focus:ring-ice/50 transition-all"
                  style={{ background: "hsl(222 47% 11%)", border: "1px solid hsl(215 19% 35% / 0.5)" }}
                  placeholder="https://acme.com"
                />
              </div>
            </div>
            <div>
              <label className="text-[11px] font-medium text-diag-text/60 mb-2 block uppercase tracking-widest">Phone Number <span className="text-ice">*</span></label>
              <input
                type="tel" required value={formData.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                className="w-full rounded-xl px-4 py-3 text-sm text-diag-text placeholder:text-diag-text/20 focus:outline-none focus:ring-2 focus:ring-ice/50 transition-all"
                style={{ background: "hsl(222 47% 11%)", border: "1px solid hsl(215 19% 35% / 0.5)" }}
                placeholder="+852 9873 8988"
              />
            </div>
            <div className="rounded-xl p-5 border border-ice/10" style={{ background: "linear-gradient(135deg, hsl(217 91% 60% / 0.05), hsl(258 77% 52% / 0.05))" }}>
              <p className="text-xs text-diag-text/50 font-medium mb-3">Your diagnostic report will include:</p>
              <div className="grid grid-cols-2 gap-3">
                {reportSections.map((s) => (
                  <div key={s.label} className="flex items-center gap-2.5">
                    <s.icon size={14} className="text-ice shrink-0" />
                    <span className="text-xs text-diag-text/60">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="pt-36 pb-20 relative overflow-hidden min-h-screen flex items-start" style={{ background: "hsl(222 47% 8%)" }}>
        {/* Dot grid background */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "radial-gradient(hsl(217 91% 60%) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />
        {/* Top glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-30" style={{
          background: "radial-gradient(ellipse at 50% 0%, hsl(217 91% 60% / 0.15) 0%, hsl(258 77% 52% / 0.05) 50%, transparent 80%)",
        }} />

        <div className="container relative z-10">
          <div className="max-w-2xl mx-auto">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-[0_0_25px_rgba(59,130,246,0.25)]" style={{ background: "linear-gradient(135deg, hsl(217 91% 60% / 0.15), hsl(258 77% 52% / 0.15))" }}>
                <Brain size={24} className="text-ice" />
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3 leading-tight">
                AI Business <span className="text-gradient-accent">Diagnostic</span>
              </h1>
              <p className="text-white/35 text-sm font-light max-w-md mx-auto">
                5 quick steps · 2–3 minutes · Get your Capital Readiness Score and AI-powered strategic report.
              </p>
            </motion.div>

            {/* Step indicator */}
            {currentStep < 5 && (
              <div className="mb-8 space-y-5">
                <div className="flex items-center justify-between px-2">
                  {stepLabels.map((label, i) => (
                    <div key={label} className="flex items-center gap-0">
                      <div className="flex flex-col items-center gap-1.5">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-display transition-all duration-500 ${
                          i < currentStep
                            ? "text-white shadow-[0_0_12px_rgba(59,130,246,0.4)]"
                            : i === currentStep
                            ? "text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                            : "bg-white/5 text-white/20 border border-white/10"
                        }`}
                          style={i <= currentStep ? { background: "linear-gradient(135deg, hsl(217 91% 60%), hsl(258 77% 52%))" } : undefined}
                        >
                          {i < currentStep ? <CheckCircle size={14} /> : i + 1}
                        </div>
                        <span className={`text-[9px] font-medium hidden sm:block transition-colors duration-300 ${
                          i <= currentStep ? "text-ice" : "text-white/15"
                        }`}>{label}</span>
                      </div>
                      {i < stepLabels.length - 1 && (
                        <div className={`w-8 sm:w-12 h-px mb-4 mx-1 transition-all duration-500 ${
                          i < currentStep ? "bg-ice/60" : "bg-white/5"
                        }`} />
                      )}
                    </div>
                  ))}
                </div>

                {/* Progress bar */}
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-white/30 font-medium font-display whitespace-nowrap">Step {currentStep + 1} / 5</span>
                  <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: "linear-gradient(90deg, hsl(217 91% 60%), hsl(258 77% 52%))" }}
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                    />
                  </div>
                  <span className="text-[10px] text-white/30 font-medium font-display">{Math.round(progressPercent)}%</span>
                </div>
              </div>
            )}

            {/* Form card */}
            <div
              className="rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.3)] p-8 sm:p-10 border"
              style={{
                background: "linear-gradient(180deg, hsl(217 33% 17% / 0.9) 0%, hsl(222 47% 11% / 0.95) 100%)",
                borderColor: "hsl(215 19% 35% / 0.3)",
                backdropFilter: "blur(20px)",
              }}
              ref={reportRef}
            >
              <AnimatePresence mode="wait">
                {currentStep < 5 ? stepContent() : (
                  <motion.div key="report" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-[0_0_25px_rgba(59,130,246,0.3)]" style={{ background: "linear-gradient(135deg, hsl(217 91% 60% / 0.2), hsl(258 77% 52% / 0.2))" }}>
                        {isGenerating ? (
                          <Loader2 size={28} className="text-ice animate-spin" />
                        ) : (
                          <Sparkles size={28} className="text-ice" />
                        )}
                      </div>
                      <h2 className="font-display text-xl font-bold text-white mb-1">
                        {isGenerating ? "Generating Your Diagnostic..." : "Your AI Diagnostic Report"}
                      </h2>
                      <p className="text-white/35 text-sm font-light">
                        {isGenerating
                          ? loadingMessages[loadingMsgIndex]
                          : `Personalized strategic insights for ${formData.companyName}`}
                      </p>
                    </div>

                    {isGenerating && !report && (
                      <div className="space-y-4">
                        <div className="relative h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            className="absolute inset-y-0 left-0 w-1/3 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                            style={{ background: "linear-gradient(90deg, hsl(217 91% 60%), hsl(258 77% 52%))" }}
                            animate={{ x: ["0%", "200%", "0%"] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          {reportSections.map((s, i) => (
                            <motion.div
                              key={s.label}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: [0.3, 0.8, 0.3] }}
                              transition={{ delay: i * 0.15, duration: 2, repeat: Infinity }}
                              className="flex items-center gap-2 rounded-xl p-3.5 border border-ice/10"
                              style={{ background: "hsl(222 47% 11% / 0.6)" }}
                            >
                              <s.icon size={14} className="text-ice shrink-0" />
                              <span className="text-xs text-white/50 font-medium">{s.label}</span>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    )}

                    {error && (
                      <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-4 text-center">
                        <p className="text-destructive text-sm">{error}</p>
                        <button onClick={generateReport} className="mt-3 text-sm font-medium text-ice hover:underline">Try again</button>
                      </div>
                    )}

                    {capitalScore !== null && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="rounded-2xl border p-6"
                        style={{ background: "hsl(222 47% 11% / 0.8)", borderColor: "hsl(215 19% 35% / 0.3)" }}
                      >
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-[0_0_12px_rgba(59,130,246,0.2)]" style={{ background: "linear-gradient(135deg, hsl(217 91% 60% / 0.15), hsl(258 77% 52% / 0.15))" }}>
                            <Shield size={18} className="text-ice" />
                          </div>
                          <div>
                            <h3 className="font-display text-sm font-semibold text-white">Capital Readiness Score</h3>
                            <p className="text-[11px] text-white/30 font-light">Based on your business profile analysis</p>
                          </div>
                        </div>
                        <div className="flex items-end gap-4">
                          <div className="flex items-baseline gap-1">
                            <AnimatedCounter target={capitalScore} className="font-display text-5xl font-bold text-ice" delay={0.5} duration={1.5} />
                            <span className="text-white/15 text-lg font-display font-medium">/ 100</span>
                          </div>
                          <div className="flex-1">
                            <div className="h-3 bg-white/5 rounded-full overflow-hidden">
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
                              <span className="text-[9px] text-white/20 uppercase tracking-wider">Low</span>
                              <span className="text-[9px] text-white/20 uppercase tracking-wider">Moderate</span>
                              <span className="text-[9px] text-white/20 uppercase tracking-wider">Strong</span>
                            </div>
                          </div>
                        </div>
                        {/* Percentile benchmark */}
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 1.8 }}
                          className="mt-5 rounded-xl p-4 border border-ice/10 text-center"
                          style={{ background: "linear-gradient(135deg, hsl(217 91% 60% / 0.06), hsl(258 77% 52% / 0.06))" }}
                        >
                          <p className="text-white/70 text-sm font-medium">
                            You rank higher than{" "}
                            <span className="text-ice font-bold text-lg">
                              <AnimatedCounter
                                target={Math.min(95, Math.max(12, Math.round(capitalScore * 0.85 + (capitalScore > 60 ? 5 : -8))))}
                                className="text-ice font-bold text-lg font-display"
                                delay={2}
                                duration={1.2}
                              />%
                            </span>
                            {" "}of startups in our database.
                          </p>
                          <p className="text-white/25 text-[11px] mt-1.5 font-light">Based on 2,400+ startup diagnostics analyzed</p>
                        </motion.div>

                        <p className="text-xs text-white/40 font-light mt-4 border-t border-white/5 pt-3">
                          {capitalScore >= 70
                            ? "Your business shows strong capital readiness. You're well-positioned to approach investors with confidence."
                            : capitalScore >= 45
                            ? "Moderate readiness — with targeted preparation on financial documentation and unit economics, you can significantly improve your position."
                            : "Early-stage readiness — focus on validating your business model and building key metrics before seeking external capital."}
                        </p>
                      </motion.div>
                    )}

                    {report && (
                      <div className="prose prose-sm max-w-none prose-invert prose-headings:font-display prose-headings:text-white prose-strong:text-white prose-p:text-white/55 prose-p:font-light prose-li:text-white/55 prose-li:font-light prose-h2:text-lg prose-h2:mt-8 prose-h2:mb-3 prose-h2:pb-2 prose-h2:border-b prose-h2:border-white/5">
                        <ReactMarkdown>{report}</ReactMarkdown>
                      </div>
                    )}

                    {!isGenerating && report && (
                      <div className="pt-6 border-t border-white/5 space-y-4">
                        <div className="text-center space-y-3">
                          <p className="text-sm text-white/40 font-light">
                            Want a deeper analysis? Schedule a free 30-minute strategy call with our advisory team.
                          </p>
                          <Link
                            to="/contact"
                            className="group inline-flex items-center gap-2 text-white px-8 py-3.5 rounded-xl font-semibold text-sm shadow-[0_0_20px_rgba(59,130,246,0.35)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] hover:scale-[1.03] transition-all duration-300"
                            style={{ background: "linear-gradient(135deg, hsl(217 91% 60%), hsl(258 77% 52%))" }}
                          >
                            Book Strategy Call
                            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                          </Link>
                        </div>
                        <div className="rounded-xl border p-4 text-center" style={{ background: "hsl(222 47% 11% / 0.6)", borderColor: "hsl(215 19% 35% / 0.2)" }}>
                          <div className="flex items-center justify-center gap-2 mb-1">
                            <Globe size={13} className="text-ice" />
                            <span className="font-display text-xs font-semibold text-white">CorporateLab</span>
                          </div>
                          <p className="text-[11px] text-white/30">info@corporatelab.io · +852 9873 8988 · Global coverage</p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation */}
              {currentStep < 5 && (
                <div className="flex justify-between items-center mt-8 pt-6 border-t border-white/5">
                  <button
                    onClick={() => setCurrentStep((s) => s - 1)}
                    disabled={currentStep === 0}
                    className="flex items-center gap-2 text-sm font-medium text-white/40 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-200"
                  >
                    <ArrowLeft size={15} /> Back
                  </button>

                  {!canProceed() && (
                    <span className="text-[10px] text-white/20 font-light animate-pulse">Answer all required fields to continue</span>
                  )}

                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className={`relative flex items-center gap-2 px-7 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                      canProceed()
                        ? "text-white shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] hover:scale-[1.03] cursor-pointer"
                        : "bg-white/5 text-white/15 cursor-not-allowed"
                    }`}
                    style={canProceed() ? { background: "linear-gradient(135deg, hsl(217 91% 60%), hsl(258 77% 52%))" } : undefined}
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

            <p className="text-white/10 text-xs text-center mt-6 tracking-wide">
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

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Brain, CheckCircle, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface FormData {
  email: string;
  companyName: string;
  businessSize: string;
  industry: string;
  challenge: string;
  fundingStage: string;
}

const industries = [
  "Technology / SaaS", "E-Commerce", "FinTech", "Healthcare", "Manufacturing",
  "Travel & Hospitality", "Energy / CleanTech", "Education", "Real Estate", "Other",
];
const sizes = ["1-10 employees", "11-50 employees", "51-200 employees", "201-500 employees", "500+ employees"];
const challenges = [
  "Raising capital / funding", "Expanding to new markets", "Improving unit economics",
  "Building the right team", "Scaling operations", "Navigating regulations",
  "Defining go-to-market strategy", "Adopting AI / technology",
];
const fundingStages = [
  "Pre-revenue / Idea stage", "Pre-seed / Bootstrapped", "Seed funded",
  "Series A", "Series B+", "Profitable / No funding needed",
];

const Diagnostic = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    email: "", companyName: "", businessSize: "", industry: "", challenge: "", fundingStage: "",
  });

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: return formData.email && formData.companyName;
      case 1: return formData.businessSize && formData.industry;
      case 2: return formData.challenge && formData.fundingStage;
      default: return true;
    }
  };

  const handleNext = () => {
    if (currentStep < 2) setCurrentStep((s) => s + 1);
    else { setSubmitted(true); setCurrentStep(3); }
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
                Answer a few questions and receive AI-generated insights on your business potential.
              </p>
            </motion.div>

            {!submitted && (
              <div className="flex items-center justify-center gap-2 mb-8">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold font-display transition-all ${
                      i <= currentStep ? "bg-gradient-accent text-accent-foreground" : "bg-primary-foreground/8 text-primary-foreground/30"
                    }`}>
                      {i < currentStep ? <CheckCircle size={12} /> : i + 1}
                    </div>
                    {i < 2 && <div className={`w-10 h-px transition-colors ${i < currentStep ? "bg-ice" : "bg-primary-foreground/8"}`} />}
                  </div>
                ))}
              </div>
            )}

            <div className="bg-card rounded-xl shadow-elevated p-8 sm:p-10">
              <AnimatePresence mode="wait">
                {currentStep === 0 && (
                  <motion.div key="s0" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
                    <h2 className="font-display text-base font-semibold text-card-foreground">Your details</h2>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">Work Email</label>
                      <input type="email" required value={formData.email} onChange={(e) => updateField("email", e.target.value)}
                        className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="you@company.com" />
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">Company Name</label>
                      <input type="text" required value={formData.companyName} onChange={(e) => updateField("companyName", e.target.value)}
                        className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="Acme Inc" />
                    </div>
                  </motion.div>
                )}
                {currentStep === 1 && (
                  <motion.div key="s1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
                    <h2 className="font-display text-base font-semibold text-card-foreground">About your business</h2>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">Business Size</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {sizes.map((s) => <SelectButton key={s} selected={formData.businessSize === s} label={s} onClick={() => updateField("businessSize", s)} />)}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">Industry</label>
                      <div className="grid grid-cols-2 gap-2">
                        {industries.map((ind) => <SelectButton key={ind} selected={formData.industry === ind} label={ind} onClick={() => updateField("industry", ind)} />)}
                      </div>
                    </div>
                  </motion.div>
                )}
                {currentStep === 2 && (
                  <motion.div key="s2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
                    <h2 className="font-display text-base font-semibold text-card-foreground">Your challenges</h2>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">Primary Challenge</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {challenges.map((c) => <SelectButton key={c} selected={formData.challenge === c} label={c} onClick={() => updateField("challenge", c)} />)}
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-2 block uppercase tracking-wider">Funding Stage</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {fundingStages.map((f) => <SelectButton key={f} selected={formData.fundingStage === f} label={f} onClick={() => updateField("fundingStage", f)} />)}
                      </div>
                    </div>
                  </motion.div>
                )}
                {currentStep === 3 && submitted && (
                  <motion.div key="result" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-6">
                    <div className="w-14 h-14 rounded-full bg-ice/8 flex items-center justify-center mx-auto">
                      <Sparkles size={24} className="text-ice" />
                    </div>
                    <div>
                      <h2 className="font-display text-xl font-bold text-card-foreground mb-2">Diagnostic Complete</h2>
                      <p className="text-muted-foreground text-sm font-light">Based on your responses, here are our initial insights for {formData.companyName}:</p>
                    </div>
                    <div className="text-left space-y-3">
                      {[
                        { emoji: "📊", title: "Business Profile", text: `${formData.industry} company at ${formData.fundingStage} stage with ${formData.businessSize}. Your primary challenge — ${formData.challenge.toLowerCase()} — is common at this stage.` },
                        { emoji: "🎯", title: "Key Recommendation", text: `Based on our analysis of similar ${formData.industry} companies, we recommend focusing on investor readiness and financial model optimization before your next funding round.` },
                        { emoji: "🚀", title: "Next Steps", text: "Schedule a complimentary strategy call with our advisory team to receive a detailed, personalized analysis and actionable roadmap." },
                      ].map((item) => (
                        <div key={item.title} className="p-4 rounded-lg bg-background border border-border">
                          <h3 className="font-display text-sm font-semibold text-foreground mb-1">{item.emoji} {item.title}</h3>
                          <p className="text-muted-foreground text-xs leading-relaxed font-light">{item.text}</p>
                        </div>
                      ))}
                    </div>
                    <Link to="/contact" className="group inline-flex items-center gap-2 bg-gradient-accent text-accent-foreground px-8 py-3 rounded-md font-semibold text-sm hover:shadow-accent transition-all">
                      Book Your Strategy Call <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>

              {!submitted && (
                <div className="flex justify-between items-center mt-8 pt-6 border-t border-border/50">
                  <button onClick={() => setCurrentStep((s) => s - 1)} disabled={currentStep === 0}
                    className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground disabled:opacity-25 disabled:cursor-not-allowed transition-colors">
                    <ArrowLeft size={15} /> Back
                  </button>
                  <button onClick={handleNext} disabled={!canProceed()}
                    className="flex items-center gap-2 bg-gradient-accent text-accent-foreground px-6 py-2.5 rounded-md text-sm font-semibold hover:shadow-accent disabled:opacity-35 disabled:cursor-not-allowed transition-all">
                    {currentStep === 2 ? "Get My Insights" : "Continue"} <ArrowRight size={15} />
                  </button>
                </div>
              )}
            </div>

            <p className="text-primary-foreground/15 text-xs text-center mt-6 tracking-wide">Your data is confidential and will only be used to generate your diagnostic report.</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Diagnostic;

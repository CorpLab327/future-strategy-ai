import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Brain, CheckCircle, Sparkles } from "lucide-react";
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

const steps = [
  { id: "info", title: "Your Details" },
  { id: "business", title: "Your Business" },
  { id: "challenges", title: "Challenges" },
  { id: "result", title: "Your Insights" },
];

const industries = [
  "Technology / SaaS", "E-Commerce", "FinTech", "Healthcare", "Manufacturing",
  "Travel & Hospitality", "Energy / CleanTech", "Education", "Real Estate", "Other",
];

const sizes = ["1-10 employees", "11-50 employees", "51-200 employees", "201-500 employees", "500+ employees"];

const challenges = [
  "Raising capital / funding",
  "Expanding to new markets",
  "Improving unit economics",
  "Building the right team",
  "Scaling operations",
  "Navigating regulations",
  "Defining go-to-market strategy",
  "Adopting AI / technology",
];

const fundingStages = [
  "Pre-revenue / Idea stage",
  "Pre-seed / Bootstrapped",
  "Seed funded",
  "Series A",
  "Series B+",
  "Profitable / No funding needed",
];

const Diagnostic = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    email: "",
    companyName: "",
    businessSize: "",
    industry: "",
    challenge: "",
    fundingStage: "",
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
    if (currentStep < 2) {
      setCurrentStep((s) => s + 1);
    } else {
      setSubmitted(true);
      setCurrentStep(3);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="bg-hero pt-32 pb-20 relative overflow-hidden min-h-screen flex items-start">
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: "radial-gradient(hsl(40 90% 50%) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }} />

        <div className="container relative z-10">
          <div className="max-w-2xl mx-auto">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-10"
            >
              <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center mx-auto mb-4">
                <Brain size={24} className="text-gold" />
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-3">
                AI Business <span className="text-gradient-gold">Diagnostic</span>
              </h1>
              <p className="text-primary-foreground/50 text-sm">
                Answer a few questions and receive AI-generated insights on your business potential.
              </p>
            </motion.div>

            {/* Progress */}
            {!submitted && (
              <div className="flex items-center justify-center gap-2 mb-8">
                {steps.slice(0, 3).map((s, i) => (
                  <div key={s.id} className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-display transition-all ${
                      i <= currentStep ? "bg-gradient-gold text-accent-foreground" : "bg-primary-foreground/10 text-primary-foreground/40"
                    }`}>
                      {i < currentStep ? <CheckCircle size={14} /> : i + 1}
                    </div>
                    {i < 2 && <div className={`w-12 h-0.5 transition-colors ${i < currentStep ? "bg-gold" : "bg-primary-foreground/10"}`} />}
                  </div>
                ))}
              </div>
            )}

            {/* Form card */}
            <div className="bg-card rounded-2xl shadow-elevated p-8 sm:p-10">
              <AnimatePresence mode="wait">
                {currentStep === 0 && (
                  <motion.div key="step0" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
                    <h2 className="font-display text-lg font-semibold text-card-foreground">Tell us about you</h2>
                    <div>
                      <label className="text-xs font-medium text-card-foreground mb-1.5 block">Work Email *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="you@company.com"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-card-foreground mb-1.5 block">Company Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.companyName}
                        onChange={(e) => updateField("companyName", e.target.value)}
                        className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="Acme Inc"
                      />
                    </div>
                  </motion.div>
                )}

                {currentStep === 1 && (
                  <motion.div key="step1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
                    <h2 className="font-display text-lg font-semibold text-card-foreground">About your business</h2>
                    <div>
                      <label className="text-xs font-medium text-card-foreground mb-2 block">Business Size *</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {sizes.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => updateField("businessSize", s)}
                            className={`text-left px-4 py-2.5 rounded-lg border text-sm transition-all ${
                              formData.businessSize === s
                                ? "border-gold bg-gold/10 text-foreground font-medium"
                                : "border-border text-muted-foreground hover:border-gold/40"
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-card-foreground mb-2 block">Industry *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {industries.map((ind) => (
                          <button
                            key={ind}
                            type="button"
                            onClick={() => updateField("industry", ind)}
                            className={`text-left px-4 py-2.5 rounded-lg border text-sm transition-all ${
                              formData.industry === ind
                                ? "border-gold bg-gold/10 text-foreground font-medium"
                                : "border-border text-muted-foreground hover:border-gold/40"
                            }`}
                          >
                            {ind}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentStep === 2 && (
                  <motion.div key="step2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
                    <h2 className="font-display text-lg font-semibold text-card-foreground">Your biggest challenge</h2>
                    <div>
                      <label className="text-xs font-medium text-card-foreground mb-2 block">Primary Challenge *</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {challenges.map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => updateField("challenge", c)}
                            className={`text-left px-4 py-2.5 rounded-lg border text-sm transition-all ${
                              formData.challenge === c
                                ? "border-gold bg-gold/10 text-foreground font-medium"
                                : "border-border text-muted-foreground hover:border-gold/40"
                            }`}
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-card-foreground mb-2 block">Current Funding Stage *</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {fundingStages.map((f) => (
                          <button
                            key={f}
                            type="button"
                            onClick={() => updateField("fundingStage", f)}
                            className={`text-left px-4 py-2.5 rounded-lg border text-sm transition-all ${
                              formData.fundingStage === f
                                ? "border-gold bg-gold/10 text-foreground font-medium"
                                : "border-border text-muted-foreground hover:border-gold/40"
                            }`}
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentStep === 3 && submitted && (
                  <motion.div key="result" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-6">
                    <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto">
                      <Sparkles size={28} className="text-gold" />
                    </div>
                    <div>
                      <h2 className="font-display text-xl font-bold text-card-foreground mb-2">Your Diagnostic is Ready!</h2>
                      <p className="text-muted-foreground text-sm mb-6">
                        Thank you, {formData.companyName}. Based on your responses, here are our initial AI-generated insights:
                      </p>
                    </div>

                    <div className="text-left space-y-4">
                      <div className="p-4 rounded-lg bg-background border border-border">
                        <h3 className="font-display text-sm font-semibold text-foreground mb-1">📊 Business Profile</h3>
                        <p className="text-muted-foreground text-xs leading-relaxed">
                          {formData.industry} company at {formData.fundingStage} stage with {formData.businessSize}. Your primary challenge — {formData.challenge.toLowerCase()} — is common at this stage.
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-background border border-border">
                        <h3 className="font-display text-sm font-semibold text-foreground mb-1">🎯 Key Recommendation</h3>
                        <p className="text-muted-foreground text-xs leading-relaxed">
                          Based on our analysis of similar {formData.industry} companies, we recommend focusing on investor readiness and financial model optimization before your next funding round.
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-background border border-border">
                        <h3 className="font-display text-sm font-semibold text-foreground mb-1">🚀 Next Steps</h3>
                        <p className="text-muted-foreground text-xs leading-relaxed">
                          Schedule a complimentary strategy call with our advisory team to receive a detailed, personalized analysis and actionable roadmap.
                        </p>
                      </div>
                    </div>

                    <a
                      href="/contact"
                      className="group inline-flex items-center gap-2 bg-gradient-gold text-accent-foreground px-8 py-3.5 rounded-lg font-semibold text-sm hover:shadow-gold transition-all"
                    >
                      Book Your Strategy Call
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation */}
              {!submitted && (
                <div className="flex justify-between items-center mt-8 pt-6 border-t border-border/50">
                  <button
                    onClick={() => setCurrentStep((s) => s - 1)}
                    disabled={currentStep === 0}
                    className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    <ArrowLeft size={16} /> Back
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className="flex items-center gap-2 bg-gradient-gold text-accent-foreground px-6 py-2.5 rounded-lg text-sm font-semibold hover:shadow-gold disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                  >
                    {currentStep === 2 ? "Get My Insights" : "Continue"}
                    <ArrowRight size={16} />
                  </button>
                </div>
              )}
            </div>

            <p className="text-primary-foreground/20 text-xs text-center mt-6">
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

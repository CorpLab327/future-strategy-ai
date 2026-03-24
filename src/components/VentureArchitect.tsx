import { useState, createContext, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Building2, TrendingUp, ArrowRight, Loader2, CheckCircle, Mail, Sparkles } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

// ── Shared context for venture data ──
export type VentureData = {
  pillars: string[];
  capitalAllocation: number;
  targetHorizon: number;
  synergyBonus: number;
  projectedROI: string;
  roiRange: string;
} | null;

type VentureContextType = {
  ventureData: VentureData;
  setVentureData: (d: VentureData) => void;
};

const VentureDataContext = createContext<VentureContextType>({
  ventureData: null,
  setVentureData: () => {},
});

export const VentureDataProvider = ({ children }: { children: React.ReactNode }) => {
  const [ventureData, setVentureData] = useState<VentureData>(null);
  return (
    <VentureDataContext.Provider value={{ ventureData, setVentureData }}>
      {children}
    </VentureDataContext.Provider>
  );
};

export const useVentureData = () => useContext(VentureDataContext);

// ── Pillar definitions ──
const PILLARS = [
  { id: "ai", label: "AI Infrastructure", icon: Cpu, desc: "Data centres, AI models & solar-integrated operations" },
  { id: "construction", label: "Solar Construction", icon: Building2, desc: "Smart buildings, agrivoltaics & HK real estate" },
  { id: "capital", label: "Capital Markets", icon: TrendingUp, desc: "Nasdaq pathfinding, IPO advisory & capital structuring" },
] as const;

type PillarId = typeof PILLARS[number]["id"];

// ── Synergy math ──
function getSynergyData(pillars: PillarId[]) {
  const count = pillars.length;
  if (count === 0) return { roiRange: "—", roiLabel: "Select pillars to begin", synergyBonus: 0, description: "" };
  if (count === 1) {
    if (pillars.includes("construction")) return { roiRange: "4–6%", roiLabel: "Traditional Yield", synergyBonus: 0, description: "Property yield plus solar savings through Feed-in Tariff." };
    if (pillars.includes("ai")) return { roiRange: "5–8%", roiLabel: "OpEx Reduction", synergyBonus: 0, description: "Solar-integrated data centre with cooling cost savings." };
    return { roiRange: "5–7%", roiLabel: "Capital Growth", synergyBonus: 0, description: "Strategic consultancy for capital markets access." };
  }
  if (count === 2) {
    return { roiRange: "8–12%", roiLabel: "Smart Synergy", synergyBonus: 35, description: "Dual-pillar integration: lower OpEx, higher tech-tenant premium, and accelerated capital appreciation." };
  }
  return { roiRange: "25%+", roiLabel: "Full Flywheel", synergyBonus: 70, description: "Build AI-Solar infrastructure → Generate high EBITDA → Strategic Nasdaq pathfinding. The complete enterprise flywheel." };
}

// ── Timeline milestones ──
const MILESTONES = [
  { phase: "Phase I", period: "Month 0–6", title: "Strategic Consultancy & Setup", items: ["Infrastructure consulting & regulatory alignment", "Market analysis & capital structuring", "Technology architecture planning"] },
  { phase: "Phase II", period: "Month 6–18", title: "Operational Implementation", items: ["AI model deployment & training infrastructure", "Solar-integrated construction management", "Revenue generation & EBITDA growth"] },
  { phase: "Phase III", period: "Month 18–36", title: "Capital Appreciation & Liquidity", items: ["Strategic pathfinding for Nasdaq readiness", "Valuation uplift through multi-pillar synergy", "Institutional investor positioning"] },
];

const formatCurrency = (val: number) => {
  if (val >= 1e9) return `$${(val / 1e9).toFixed(1)}B`;
  if (val >= 1e6) return `$${(val / 1e6).toFixed(0)}M`;
  if (val >= 1e3) return `$${(val / 1e3).toFixed(0)}K`;
  return `$${val}`;
};

const VentureArchitect = () => {
  const [selectedPillars, setSelectedPillars] = useState<PillarId[]>([]);
  const [capitalAllocation, setCapitalAllocation] = useState(5_000_000);
  const [targetHorizon, setTargetHorizon] = useState(3);
  const [showPathway, setShowPathway] = useState(false);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "" });

  const synergy = getSynergyData(selectedPillars);

  const togglePillar = (id: PillarId) => {
    setSelectedPillars(prev =>
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
    setShowPathway(false);
    setShowEmailForm(false);
  };

  const handleGenerate = () => {
    if (selectedPillars.length === 0) {
      toast.error("Please select at least one pillar.");
      return;
    }
    setShowPathway(true);
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    const pillarLabels = selectedPillars.map(id => PILLARS.find(p => p.id === id)!.label);
    const venturePayload = {
      pillars: pillarLabels,
      capitalAllocation,
      targetHorizon,
      synergyBonus: synergy.synergyBonus,
      projectedROI: synergy.roiLabel,
      roiRange: synergy.roiRange,
    };

    try {
      // Log to enquiries
      await supabase.from("enquiries").insert({
        name: form.name,
        email: form.email,
        pillar_interest: pillarLabels.join(" + "),
        message: `Venture Architect pathway: ${synergy.roiRange} projected ROI, ${formatCurrency(capitalAllocation)} capital, ${targetHorizon}yr horizon`,
        calculator_data: venturePayload as any,
      });

      // Send dual emails via edge function
      await supabase.functions.invoke("send-venture-pathway", {
        body: {
          name: form.name,
          email: form.email,
          company: form.company,
          venture_data: venturePayload,
        },
      });

      setEmailSent(true);
    } catch (err) {
      console.error("Venture pathway error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="venture-architect" className="py-28 bg-background relative overflow-hidden">
      {/* Subtle dot grid */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: "radial-gradient(hsl(var(--accent)) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }} />

      <div className="container relative z-10 max-w-5xl">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="text-accent text-[11px] font-semibold tracking-widest uppercase">Interactive Strategy</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-3">
            The Venture <span className="text-accent">Architect</span>
          </h2>
          <p className="text-muted-foreground font-light max-w-xl mx-auto">
            Select your pillars, set your parameters, and generate a bespoke operational pathway with projected returns.
          </p>
        </motion.div>

        {/* Step 1: Pillar Selection */}
        <div className="mb-12">
          <p className="text-[11px] font-semibold text-foreground uppercase tracking-widest mb-5">Step 1 — Select Your Pillars</p>
          <div className="grid sm:grid-cols-3 gap-4">
            {PILLARS.map((pillar, idx) => {
              const isActive = selectedPillars.includes(pillar.id);
              const Icon = pillar.icon;
              return (
                <motion.button
                  key={pillar.id}
                  onClick={() => togglePillar(pillar.id)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`relative text-left p-6 rounded-xl border-2 transition-all duration-300 ${
                    isActive
                      ? "border-accent bg-accent/5 shadow-[0_0_24px_-4px_hsl(var(--accent)/0.25)]"
                      : "border-border bg-card hover:border-accent/30"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 transition-colors ${
                    isActive ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"
                  }`}>
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display text-sm font-semibold text-foreground mb-1">{pillar.label}</h3>
                  <p className="text-xs text-muted-foreground font-light leading-relaxed">{pillar.desc}</p>
                  {isActive && (
                    <motion.div
                      layoutId="pillar-check"
                      className="absolute top-3 right-3 w-5 h-5 rounded-full bg-accent flex items-center justify-center"
                    >
                      <CheckCircle size={12} className="text-accent-foreground" />
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Synergy indicator */}
          <AnimatePresence>
            {selectedPillars.length > 1 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-6 overflow-hidden"
              >
                <div className="flex items-center gap-3 bg-accent/5 border border-accent/20 rounded-lg px-5 py-3">
                  <Sparkles size={16} className="text-accent shrink-0" />
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-accent">
                      Synergy Bonus: +{synergy.synergyBonus}% Efficiency Uplift
                    </p>
                    <p className="text-[11px] text-muted-foreground font-light">{synergy.description}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-display text-lg font-bold text-accent">{synergy.roiRange}</p>
                    <p className="text-[9px] text-muted-foreground uppercase tracking-widest">{synergy.roiLabel}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Step 2: Sliders */}
        <div className="mb-12">
          <p className="text-[11px] font-semibold text-foreground uppercase tracking-widest mb-5">Step 2 — Set Your Parameters</p>
          <div className="grid sm:grid-cols-2 gap-8">
            <div>
              <div className="flex justify-between items-baseline mb-3">
                <label className="text-xs font-medium text-foreground">Capital Allocation</label>
                <span className="font-display text-sm font-bold text-accent">{formatCurrency(capitalAllocation)}</span>
              </div>
              <Slider
                value={[capitalAllocation]}
                onValueChange={([v]) => setCapitalAllocation(v)}
                min={500_000}
                max={100_000_000}
                step={500_000}
                className="[&_[role=slider]]:border-accent [&_[role=slider]]:bg-accent [&_[data-orientation=horizontal]>[data-orientation=horizontal]]:bg-accent"
              />
              <div className="flex justify-between mt-1.5">
                <span className="text-[10px] text-muted-foreground/50">$500K</span>
                <span className="text-[10px] text-muted-foreground/50">$100M</span>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-baseline mb-3">
                <label className="text-xs font-medium text-foreground">Target Horizon</label>
                <span className="font-display text-sm font-bold text-accent">{targetHorizon} {targetHorizon === 1 ? "Year" : "Years"}</span>
              </div>
              <Slider
                value={[targetHorizon]}
                onValueChange={([v]) => setTargetHorizon(v)}
                min={1}
                max={10}
                step={1}
                className="[&_[role=slider]]:border-accent [&_[role=slider]]:bg-accent [&_[data-orientation=horizontal]>[data-orientation=horizontal]]:bg-accent"
              />
              <div className="flex justify-between mt-1.5">
                <span className="text-[10px] text-muted-foreground/50">1 Year</span>
                <span className="text-[10px] text-muted-foreground/50">10 Years</span>
              </div>
            </div>
          </div>
        </div>

        {/* ROI Summary + Generate Button */}
        {selectedPillars.length > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-12">
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-4 bg-card rounded-lg border border-border">
                <p className="text-[9px] text-muted-foreground uppercase tracking-widest mb-1">Pillars Active</p>
                <p className="font-display text-xl font-bold text-foreground">{selectedPillars.length}/3</p>
              </div>
              <div className="text-center p-4 bg-card rounded-lg border border-border">
                <p className="text-[9px] text-muted-foreground uppercase tracking-widest mb-1">Projected ROI</p>
                <p className="font-display text-xl font-bold text-accent">{synergy.roiRange}</p>
              </div>
              <div className="text-center p-4 bg-card rounded-lg border border-border">
                <p className="text-[9px] text-muted-foreground uppercase tracking-widest mb-1">Synergy Uplift</p>
                <p className="font-display text-xl font-bold text-accent">+{synergy.synergyBonus}%</p>
              </div>
            </div>

            {!showPathway && (
              <button
                onClick={handleGenerate}
                className="w-full btn-glow bg-gradient-accent text-accent-foreground py-4 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 group"
              >
                Generate Operational Pathway
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            )}
          </motion.div>
        )}

        {/* Step 3: The Pathway Timeline */}
        <AnimatePresence>
          {showPathway && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-12"
            >
              <p className="text-[11px] font-semibold text-foreground uppercase tracking-widest mb-6">Your Bespoke Pathway</p>

              <div className="relative pl-8">
                {/* Vertical line */}
                <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-border" />
                <motion.div
                  className="absolute left-3 top-0 w-0.5 bg-accent"
                  initial={{ height: 0 }}
                  animate={{ height: "100%" }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />

                {MILESTONES.map((milestone, idx) => (
                  <motion.div
                    key={milestone.phase}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.3 }}
                    className="relative mb-10 last:mb-0"
                  >
                    {/* Dot */}
                    <div className="absolute -left-8 top-1 w-6 h-6 rounded-full border-2 border-accent bg-background flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-accent" />
                    </div>

                    <div className="bg-card border border-border rounded-xl p-6">
                      <div className="flex items-baseline gap-3 mb-2">
                        <span className="text-accent text-[10px] font-bold uppercase tracking-widest">{milestone.phase}</span>
                        <span className="text-muted-foreground text-[10px]">{milestone.period}</span>
                      </div>
                      <h4 className="font-display text-sm font-semibold text-foreground mb-3">{milestone.title}</h4>
                      <ul className="space-y-1.5">
                        {milestone.items.map(item => (
                          <li key={item} className="flex items-start gap-2 text-xs text-muted-foreground font-light">
                            <div className="w-1 h-1 rounded-full bg-accent mt-1.5 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Email CTA */}
              {!showEmailForm && !emailSent && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                  className="mt-10 space-y-4"
                >
                  <button
                    onClick={() => setShowEmailForm(true)}
                    className="w-full btn-glow bg-gradient-accent text-accent-foreground py-4 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 group"
                  >
                    <Mail size={16} />
                    Email My Bespoke Pathway & ROI Analysis
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <p className="text-center">
                    <button
                      onClick={() => setShowEmailForm(true)}
                      className="text-accent text-xs font-medium hover:underline transition-all"
                    >
                      Request a Technical Deep-Dive on this Pathway →
                    </button>
                  </p>
                </motion.div>
              )}

              {/* Email Form */}
              <AnimatePresence>
                {showEmailForm && !emailSent && (
                  <motion.form
                    onSubmit={handleEmailSubmit}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-8 bg-card border border-border rounded-xl p-6 space-y-4"
                  >
                    <h4 className="font-display text-sm font-semibold text-foreground">Receive Your Strategic Investment Brief</h4>
                    <div className="grid sm:grid-cols-3 gap-4">
                      <div>
                        <label className="text-[11px] font-medium text-foreground mb-1.5 block uppercase tracking-wider">Full Name</label>
                        <input required type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                          className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
                          placeholder="Your name" />
                      </div>
                      <div>
                        <label className="text-[11px] font-medium text-foreground mb-1.5 block uppercase tracking-wider">Work Email</label>
                        <input required type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                          className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
                          placeholder="you@company.com" />
                      </div>
                      <div>
                        <label className="text-[11px] font-medium text-foreground mb-1.5 block uppercase tracking-wider">Company</label>
                        <input type="text" value={form.company} onChange={e => setForm(f => ({ ...f, company: e.target.value }))}
                          className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
                          placeholder="Company name" />
                      </div>
                    </div>
                    <button type="submit" disabled={isSending}
                      className="w-full btn-glow bg-gradient-accent text-accent-foreground py-3 rounded-md font-semibold text-sm transition-all flex items-center justify-center gap-2 group disabled:opacity-50">
                      {isSending ? (
                        <><Loader2 size={15} className="animate-spin" /> Sending...</>
                      ) : (
                        <><Mail size={15} /> Send My Strategic Brief <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" /></>
                      )}
                    </button>
                    <p className="text-xs text-muted-foreground/60 text-center">Your data is handled in accordance with HK PDPO standards.</p>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Success */}
              {emailSent && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-8 bg-card border border-accent/20 rounded-xl p-8 text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={24} className="text-accent" />
                  </div>
                  <h4 className="font-display text-lg font-bold text-foreground mb-2">Strategic Brief Sent</h4>
                  <p className="text-sm text-muted-foreground font-light mb-4">
                    Your personalised operational pathway has been delivered to your inbox. A senior advisor will follow up within 24 hours.
                  </p>
                  <a href="/contact" className="inline-flex items-center gap-2 text-accent text-xs font-semibold hover:underline">
                    Request a Technical Deep-Dive <ArrowRight size={12} />
                  </a>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default VentureArchitect;

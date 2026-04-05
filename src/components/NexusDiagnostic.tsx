import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Shield, AlertTriangle } from "lucide-react";

interface Question {
  title: string;
  subtitle: string;
  systemLabel: string;
  options: { label: string; score: number }[];
}

const questions: Question[] = [
  {
    title: "Deployment Sector",
    subtitle: "Select your primary operational domain.",
    systemLabel: "SECTOR_SCAN",
    options: [
      { label: "AI & Intelligence — Autonomous systems, LLMs, decision-engines", score: 3 },
      { label: "Physical Infrastructure — Data centers, compute, connectivity", score: 3 },
      { label: "Renewable Energy — Solar, grid optimization, sustainable compute", score: 3 },
      { label: "Multi-Sector Convergence — O2O integration across domains", score: 4 },
    ],
  },
  {
    title: "Target Market",
    subtitle: "Define your expansion trajectory.",
    systemLabel: "MARKET_VECTOR",
    options: [
      { label: "APAC Expansion — Regional dominance across Asia-Pacific", score: 3 },
      { label: "Global Dominance — Full-spectrum international deployment", score: 4 },
      { label: "Local-First — Deep vertical in a single market", score: 2 },
    ],
  },
  {
    title: "O2O Integration",
    subtitle: "How does your digital technology manifest in the physical world?",
    systemLabel: "O2O_BRIDGE",
    options: [
      { label: "Full O2O — Digital product directly controls physical infrastructure", score: 4 },
      { label: "Partial Bridge — Digital augments existing physical operations", score: 3 },
      { label: "Digital-Only — Pure software with no physical component", score: 1 },
    ],
  },
  {
    title: "Growth Stage",
    subtitle: "Current position on the sovereign capital continuum.",
    systemLabel: "STAGE_LOCK",
    options: [
      { label: "Seed — First institutional round, product-market signal confirmed", score: 3 },
      { label: "Series A — Scaling infrastructure and repeatable revenue engine", score: 4 },
      { label: "Pre-Seed — Concept validation and architectural prototype", score: 1 },
    ],
  },
];

const maxScore = 16;

const NexusDiagnostic = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [complete, setComplete] = useState(false);

  const totalScore = answers.reduce((a, b) => a + b, 0);
  const compatibility = Math.min(Math.round((totalScore / maxScore) * 100), 100);
  const isHighFit = compatibility >= 70;

  const handleNext = () => {
    if (selected === null) return;
    const newAnswers = [...answers, questions[step].options[selected].score];
    setAnswers(newAnswers);
    setSelected(null);
    if (step + 1 >= questions.length) {
      setComplete(true);
    } else {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
      setAnswers(answers.slice(0, -1));
      setSelected(null);
    }
  };

  const handleReset = () => {
    setStep(0);
    setAnswers([]);
    setSelected(null);
    setComplete(false);
  };

  const progressPercent = complete ? 100 : (step / questions.length) * 100;

  return (
    <section id="diagnostic" className="py-32 relative bg-gradient-subtle">
      <div className="absolute inset-0 bg-gradient-glow-orange opacity-30" />
      <div className="container max-w-3xl px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-[10px] tracking-[0.4em] uppercase text-accent/70 mb-4">
            [ Nexus Diagnostic ]
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            System Compatibility Scan
          </h2>
          <p className="text-muted-foreground text-sm max-w-lg mx-auto mt-4 font-light leading-relaxed">
            Run a four-stage diagnostic to evaluate alignment with the Corporate Lab Strategic Fund O2O Ecosystem.
          </p>
        </motion.div>

        <div className="bento-card">
          {/* Animated progress bar - blue to orange */}
          <div className="relative h-1.5 rounded-full bg-secondary mb-10 overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, hsl(211 100% 50%), hsl(24 100% 50%))`,
              }}
              initial={{ width: "0%" }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>

          <AnimatePresence mode="wait">
            {!complete ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-primary bg-primary/8 border border-primary/15 px-3 py-1.5 rounded-md">
                    {questions[step].systemLabel}
                  </span>
                  <span className="font-mono text-[9px] tracking-wider text-muted-foreground">
                    {step + 1}/{questions.length}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground mb-2">
                  {questions[step].title}
                </h3>
                <p className="text-muted-foreground text-sm font-light mb-8">
                  {questions[step].subtitle}
                </p>

                <div className="space-y-3">
                  {questions[step].options.map((option, i) => (
                    <button
                      key={i}
                      onClick={() => setSelected(i)}
                      className={`w-full text-left p-4 rounded-lg border transition-all duration-300 ${
                        selected === i
                          ? "border-primary/40 bg-primary/5 shadow-blue"
                          : "border-border bg-secondary/20 hover:border-primary/20 hover:bg-secondary/40"
                      }`}
                    >
                      <span
                        className={`font-mono text-xs tracking-wide ${
                          selected === i ? "text-foreground" : "text-muted-foreground"
                        }`}
                      >
                        {option.label}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="flex items-center justify-between mt-10">
                  <button
                    onClick={handleBack}
                    disabled={step === 0}
                    className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-muted-foreground disabled:opacity-30 hover:text-foreground transition-colors uppercase"
                  >
                    <ArrowLeft size={14} />
                    Back
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={selected === null}
                    className="btn-primary disabled:opacity-30"
                  >
                    {step === questions.length - 1 ? "Run Analysis" : "Next Scan"}
                    <ArrowRight size={14} className="inline ml-2" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center py-8"
              >
                {/* Compatibility Gauge */}
                <div className="relative w-40 h-40 mx-auto mb-8">
                  <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                    <circle cx="60" cy="60" r="52" fill="none" stroke="hsl(220 13% 91%)" strokeWidth="4" />
                    <defs>
                      <linearGradient id="gauge-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="hsl(211 100% 50%)" />
                        <stop offset="100%" stopColor="hsl(24 100% 50%)" />
                      </linearGradient>
                    </defs>
                    <motion.circle
                      cx="60" cy="60" r="52" fill="none"
                      stroke="url(#gauge-gradient)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 52}`}
                      initial={{ strokeDashoffset: 2 * Math.PI * 52 }}
                      animate={{ strokeDashoffset: 2 * Math.PI * 52 * (1 - compatibility / 100) }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="font-display text-3xl font-bold text-foreground"
                    >
                      {compatibility}%
                    </motion.span>
                    <span className="font-mono text-[8px] tracking-widest uppercase text-muted-foreground">Match</span>
                  </div>
                </div>

                <div className="mb-6">
                  {isHighFit ? (
                    <Shield size={28} className="text-primary mx-auto mb-3" />
                  ) : (
                    <AlertTriangle size={28} className="text-accent mx-auto mb-3" />
                  )}
                </div>

                <h3 className="font-display text-2xl font-bold text-foreground mb-3">
                  {isHighFit ? "High Ecosystem Compatibility" : "Pre-Nexus Stage Detected"}
                </h3>
                <p className="text-muted-foreground text-sm max-w-md mx-auto mb-3 font-light leading-relaxed">
                  {isHighFit
                    ? "Your project demonstrates strong alignment with the Corporate Lab Strategic Fund O2O Ecosystem across sector, scale, and integration metrics."
                    : "Your current stage suggests continued development before formal engagement. The Foundry remains open as you progress toward Nexus-readiness."}
                </p>
                <p className="font-mono text-[10px] tracking-wider text-muted-foreground/60 mb-8">
                  SCORE: {totalScore}/{maxScore} // COMPATIBILITY: {compatibility}%
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-3">
                  {isHighFit && (
                    <a href="#contact" className="btn-primary">
                      Request Technical Deep-Dive
                      <ArrowRight size={14} className="inline ml-2" />
                    </a>
                  )}
                  <button onClick={handleReset} className="btn-secondary">
                    Re-Run Diagnostic
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default NexusDiagnostic;

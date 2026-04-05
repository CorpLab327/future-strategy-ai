import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, CheckCircle, RotateCcw } from "lucide-react";

interface Question {
  title: string;
  subtitle: string;
  options: { label: string; score: number }[];
}

const questions: Question[] = [
  {
    title: "Does your project bridge the Online/Offline divide?",
    subtitle: "The O2O2O thesis targets ventures at the digital-physical intersection.",
    options: [
      { label: "Yes — our technology directly impacts physical infrastructure", score: 4 },
      { label: "Partially — we augment offline operations with digital tools", score: 3 },
      { label: "Not yet — but we have a clear roadmap for O2O integration", score: 2 },
      { label: "No — we are purely digital", score: 1 },
    ],
  },
  {
    title: "Current Growth Stage?",
    subtitle: "We invest from Seed through Series A, preparing for Series B.",
    options: [
      { label: "Seed — Product-market fit achieved, first institutional round", score: 3 },
      { label: "Series A — Scaling revenue and infrastructure", score: 4 },
      { label: "Pre-Seed — Still in validation phase", score: 1 },
    ],
  },
  {
    title: "What support do you need most?",
    subtitle: "We invest capital, technical time, and resources.",
    options: [
      { label: "Capital — Primary funding for growth", score: 3 },
      { label: "Engineering Time — Technical co-building and AI resources", score: 4 },
      { label: "Market Access — APAC expansion and operational scaling", score: 3 },
      { label: "Series B Preparation — Metrics, strategy, and network building", score: 4 },
    ],
  },
  {
    title: "Regional Focus?",
    subtitle: "Our infrastructure launchpad spans the APAC-Global axis.",
    options: [
      { label: "APAC — Southeast Asia, Greater China, ANZ", score: 3 },
      { label: "Global — Multi-continental deployment", score: 4 },
      { label: "Both — APAC base with global ambitions", score: 4 },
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
      <div className="absolute inset-0 bg-gradient-glow-orange opacity-20" />
      <div className="container max-w-3xl px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-medium text-accent tracking-widest uppercase mb-4">
            Strategic Fit Assessment
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            Partnership Compatibility
          </h2>
          <p className="text-muted-foreground text-base max-w-lg mx-auto mt-5 font-light leading-relaxed">
            A quick diagnostic to evaluate alignment with the Corporate Lab Strategic Fund thesis.
          </p>
        </motion.div>

        <div className="bento-card">
          {/* Progress bar */}
          <div className="relative h-1 rounded-full bg-secondary mb-10 overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 h-full rounded-full"
              style={{
                background: "linear-gradient(90deg, hsl(216 100% 50%), hsl(32 100% 50%))",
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
                  <span className="text-xs font-medium text-primary bg-primary/5 border border-primary/10 px-3 py-1.5 rounded-lg">
                    Step {step + 1} of {questions.length}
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
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
                        selected === i
                          ? "border-primary/30 bg-primary/3 shadow-blue"
                          : "border-border bg-secondary/20 hover:border-primary/15 hover:bg-secondary/30"
                      }`}
                    >
                      <span
                        className={`text-sm ${
                          selected === i ? "text-foreground font-medium" : "text-muted-foreground"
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
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground disabled:opacity-30 hover:text-foreground transition-colors"
                  >
                    <ArrowLeft size={14} />
                    Back
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={selected === null}
                    className="btn-primary disabled:opacity-30 inline-flex items-center gap-2"
                  >
                    {step === questions.length - 1 ? "View Results" : "Continue"}
                    <ArrowRight size={14} />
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
                    <circle cx="60" cy="60" r="52" fill="none" stroke="hsl(220 13% 91%)" strokeWidth="3" />
                    <defs>
                      <linearGradient id="gauge-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="hsl(216 100% 50%)" />
                        <stop offset="100%" stopColor="hsl(32 100% 50%)" />
                      </linearGradient>
                    </defs>
                    <motion.circle
                      cx="60" cy="60" r="52" fill="none"
                      stroke="url(#gauge-grad)"
                      strokeWidth="3"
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
                    <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Match</span>
                  </div>
                </div>

                <div className="mb-4">
                  <CheckCircle size={28} className={isHighFit ? "text-primary mx-auto" : "text-accent mx-auto"} />
                </div>

                <h3 className="font-display text-2xl font-bold text-foreground mb-3">
                  {isHighFit ? "Strong Strategic Fit" : "Developing Alignment"}
                </h3>
                <p className="text-muted-foreground text-sm max-w-md mx-auto mb-8 font-light leading-relaxed">
                  {isHighFit
                    ? "Your venture demonstrates strong alignment with the Corporate Lab Strategic Fund thesis across the O2O2O spectrum."
                    : "Your current profile suggests potential for future alignment. We encourage continued development toward O2O2O integration."}
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-3">
                  {isHighFit && (
                    <a href="#contact" className="btn-primary inline-flex items-center gap-2">
                      Start the Conversation
                      <ArrowRight size={14} />
                    </a>
                  )}
                  <button onClick={handleReset} className="btn-secondary inline-flex items-center gap-2">
                    <RotateCcw size={14} />
                    Retake Assessment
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

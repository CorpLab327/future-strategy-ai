import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, CheckCircle, XCircle } from "lucide-react";

interface Answer {
  label: string;
  score: number;
}

interface Question {
  title: string;
  subtitle: string;
  options: Answer[];
}

const questions: Question[] = [
  {
    title: "Technology",
    subtitle: "Is your product AI-native or an integration layer?",
    options: [
      { label: "AI-native — AI is the core product", score: 3 },
      { label: "AI-enhanced — AI augments existing workflows", score: 2 },
      { label: "Integration layer — connecting existing AI services", score: 1 },
    ],
  },
  {
    title: "Infrastructure",
    subtitle: "Is your backend scalable for enterprise demand?",
    options: [
      { label: "Cloud-native, auto-scaling architecture", score: 3 },
      { label: "Modular but requires manual scaling", score: 2 },
      { label: "Monolithic — early stage infrastructure", score: 1 },
    ],
  },
  {
    title: "Traction",
    subtitle: "Where are you on the funding continuum?",
    options: [
      { label: "Revenue-generating with enterprise clients", score: 3 },
      { label: "Pilot programs or LOIs in place", score: 2 },
      { label: "Pre-revenue with strong technical validation", score: 1 },
    ],
  },
  {
    title: "Defensive Moat",
    subtitle: "What is your proprietary advantage?",
    options: [
      { label: "Proprietary data or trained models", score: 3 },
      { label: "Network effects or switching costs", score: 2 },
      { label: "Speed-to-market and team expertise", score: 1 },
    ],
  },
];

const ReadinessEngine = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [complete, setComplete] = useState(false);

  const totalScore = answers.reduce((a, b) => a + b, 0);
  const maxScore = questions.length * 3;
  const isFit = totalScore >= 9;

  const handleNext = () => {
    if (selectedOption === null) return;
    const newAnswers = [...answers, questions[step].options[selectedOption].score];
    setAnswers(newAnswers);
    setSelectedOption(null);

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
      setSelectedOption(null);
    }
  };

  const handleReset = () => {
    setStep(0);
    setAnswers([]);
    setSelectedOption(null);
    setComplete(false);
  };

  return (
    <section id="readiness" className="py-32 relative">
      <div className="container max-w-3xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-accent text-[11px] tracking-[0.3em] uppercase mb-4 font-medium">
            Readiness Check
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            Capital Readiness Assessment
          </h2>
          <p className="text-muted-foreground text-sm max-w-lg mx-auto mt-4 font-light leading-relaxed">
            Four questions to evaluate alignment with our current deployment mandate.
          </p>
        </motion.div>

        <div className="bg-card border border-border rounded-xl p-8 sm:p-12">
          {/* Progress bar */}
          <div className="flex gap-2 mb-10">
            {questions.map((_, i) => (
              <div
                key={i}
                className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                  i < (complete ? questions.length : step)
                    ? "bg-accent"
                    : i === step && !complete
                    ? "bg-accent/40"
                    : "bg-border"
                }`}
              />
            ))}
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
                <p className="text-accent text-[10px] tracking-[0.2em] uppercase font-medium mb-2">
                  Stage {step + 1} of {questions.length}
                </p>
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
                      onClick={() => setSelectedOption(i)}
                      className={`w-full text-left p-4 rounded-lg border transition-all duration-200 ${
                        selectedOption === i
                          ? "border-accent/50 bg-accent/5"
                          : "border-border bg-secondary/30 hover:border-accent/20"
                      }`}
                    >
                      <span
                        className={`text-sm font-medium ${
                          selectedOption === i ? "text-foreground" : "text-muted-foreground"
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
                    className="inline-flex items-center gap-2 text-muted-foreground text-sm font-medium disabled:opacity-30 hover:text-foreground transition-colors"
                  >
                    <ArrowLeft size={14} />
                    Back
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={selectedOption === null}
                    className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-2.5 rounded-md font-semibold text-sm disabled:opacity-30 transition-all hover:opacity-90"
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
                transition={{ duration: 0.4 }}
                className="text-center py-8"
              >
                <div className="mb-6">
                  {isFit ? (
                    <CheckCircle size={48} className="text-accent mx-auto" />
                  ) : (
                    <XCircle size={48} className="text-muted-foreground mx-auto" />
                  )}
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground mb-3">
                  {isFit ? "Potential Fit for Corporate Lab Strategic Fund" : "Early for Current Mandate"}
                </h3>
                <p className="text-muted-foreground text-sm max-w-md mx-auto mb-3 font-light leading-relaxed">
                  {isFit
                    ? "Your project aligns with our deployment criteria across technology readiness, infrastructure maturity, and market traction."
                    : "Based on your current stage, we recommend continued development before formal engagement. We're happy to revisit as you progress."}
                </p>
                <p className="text-muted-foreground/60 text-xs mb-8">
                  Alignment Score: {totalScore}/{maxScore}
                </p>

                <div className="flex justify-center gap-4">
                  {isFit && (
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-7 py-3 rounded-md font-semibold text-sm transition-all hover:opacity-90"
                    >
                      Begin Conversation
                      <ArrowRight size={14} />
                    </a>
                  )}
                  <button
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 border border-border text-muted-foreground px-6 py-3 rounded-md font-medium text-sm hover:text-foreground transition-all"
                  >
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

export default ReadinessEngine;

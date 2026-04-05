import { motion } from "framer-motion";
import { MessageSquare, Brain, FileText, Sparkles } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    number: "01",
    title: "Answer Questions",
    description: "Tell us about your industry, revenue, team, growth stage, and capital needs.",
  },
  {
    icon: Brain,
    number: "02",
    title: "AI Analyzes Your Business",
    description: "Our AI engine evaluates your data against capital readiness models and market benchmarks.",
  },
  {
    icon: FileText,
    number: "03",
    title: "Receive Strategic Report",
    description: "Get a comprehensive diagnostic with scores, risks, opportunities, and a 90-day action plan.",
  },
];

const analysisSteps = [
  "Evaluating capital structure…",
  "Assessing growth potential…",
  "Analyzing market positioning…",
  "Generating strategic insights…",
];

const AIToolSection = () => {
  return (
    <section className="py-28 bg-background">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Process */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-ice text-[11px] font-semibold tracking-widest uppercase">How It Works</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-10 leading-tight">
              AI-Powered Business Intelligence in{" "}
              <span className="text-gradient-accent">3 Steps</span>
            </h2>

            <div className="space-y-6">
              {steps.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-5 group hover-lift rounded-xl p-4 -ml-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-ice/8 flex items-center justify-center shrink-0 group-hover:glow-accent transition-all">
                    <step.icon size={20} className="text-ice" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] text-ice font-semibold uppercase tracking-widest">Step {step.number}</span>
                    </div>
                    <h3 className="font-display text-base font-semibold text-foreground mb-1">{step.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed font-light">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Simulated UI with glassmorphism */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-card rounded-xl shadow-elevated border border-border/50 overflow-hidden hover-lift">
              {/* Header bar */}
              <div className="px-6 py-4 border-b border-border/50 flex items-center gap-2">
                <Sparkles size={14} className="text-ice" />
                <span className="font-display text-sm font-semibold text-card-foreground">Corporate Lab Strategic Fund AI Engine</span>
                <span className="ml-auto text-[10px] text-ice bg-ice/8 px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-ice animate-pulse" />
                  Live
                </span>
              </div>

              {/* Analysis animation */}
              <div className="p-6 space-y-3">
                {analysisSteps.map((text, i) => (
                  <motion.div
                    key={text}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.2 }}
                    className="flex items-center gap-3 p-3 rounded-lg bg-background border border-border/30"
                  >
                    <div className="w-2 h-2 rounded-full bg-ice animate-pulse" />
                    <span className="text-sm text-muted-foreground font-light">{text}</span>
                  </motion.div>
                ))}
              </div>

              {/* Result preview */}
              <div className="px-6 pb-6">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.2 }}
                  className="bg-ice/5 border border-ice/15 rounded-lg p-4"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-display text-sm font-semibold text-foreground">Capital Readiness Score</span>
                    <motion.span
                      className="font-display text-2xl font-bold text-ice"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 1.6 }}
                    >
                      72
                    </motion.span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "72%" }}
                      viewport={{ once: true }}
                      transition={{ delay: 1.4, duration: 0.8 }}
                      className="h-full bg-gradient-accent rounded-full glow-accent"
                    />
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-[10px] text-muted-foreground/60">Not Ready</span>
                    <span className="text-[10px] text-muted-foreground/60">Investor Ready</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AIToolSection;

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, CheckCircle, RotateCcw, Upload, X, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Question {
  title: string;
  subtitle: string;
  options: { label: string; score: number }[];
}

const questions: Question[] = [
  {
    title: "Domain Check",
    subtitle: "Which pillar best describes your venture's primary domain?",
    options: [
      { label: "AI & Intelligence — autonomous decisioning, enterprise AI", score: 4 },
      { label: "Physical Infrastructure — data centers, connectivity, hardware", score: 4 },
      { label: "Renewable Energy — generation, storage, grid technology", score: 4 },
      { label: "Adjacent — none of the above directly", score: 1 },
    ],
  },
  {
    title: "Stage",
    subtitle: "Where is your venture in its capital lifecycle?",
    options: [
      { label: "Seed — first institutional round, early product-market fit", score: 3 },
      { label: "Series A — scaling revenue and infrastructure", score: 4 },
      { label: "Pre-Seed — still in validation phase", score: 1 },
      { label: "Series B+ — beyond our typical entry point", score: 2 },
    ],
  },
  {
    title: "Scaling Ambition",
    subtitle: "What is your geographic ambition over the next 36 months?",
    options: [
      { label: "APAC — Southeast Asia, Greater China, ANZ", score: 3 },
      { label: "Global — multi-continental deployment", score: 4 },
      { label: "APAC base with global ambitions", score: 4 },
      { label: "Single market focus", score: 2 },
    ],
  },
  {
    title: "Resource Requirement",
    subtitle: "What does your venture need most from a strategic partner?",
    options: [
      { label: "Capital — primary growth funding", score: 3 },
      { label: "Technical — engineering time and AI blueprints", score: 4 },
      { label: "Growth — APAC access and Series B preparation", score: 4 },
      { label: "All of the above", score: 4 },
    ],
  },
];

const maxScore = 16;

const NexusDiagnostic = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [complete, setComplete] = useState(false);
  const [showSubmit, setShowSubmit] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [files, setFiles] = useState<File[]>([]);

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
    setShowSubmit(false);
    setSubmitted(false);
    setFiles([]);
    setForm({ name: "", email: "", company: "", message: "" });
  };

  const handleFiles = (selected: FileList | null) => {
    if (!selected) return;
    const allowed = ["pdf", "ppt", "pptx"];
    const next: File[] = [];
    for (const f of Array.from(selected)) {
      const ext = f.name.split(".").pop()?.toLowerCase() ?? "";
      if (!allowed.includes(ext)) {
        toast.error(`${f.name}: only PDF, PPT, PPTX accepted`);
        continue;
      }
      if (f.size > 25 * 1024 * 1024) {
        toast.error(`${f.name}: max 25MB`);
        continue;
      }
      next.push(f);
    }
    setFiles((prev) => [...prev, ...next].slice(0, 5));
  };

  const handleSubmitMaterials = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      toast.error("Please provide your name and email.");
      return;
    }
    setSubmitting(true);
    try {
      const uploaded: { path: string; name: string }[] = [];
      for (const f of files) {
        const ext = f.name.split(".").pop()?.toLowerCase();
        const safe = `${crypto.randomUUID()}.${ext}`;
        const { error: upErr } = await supabase.storage
          .from("pitch-decks")
          .upload(safe, f, { contentType: f.type, upsert: false });
        if (upErr) throw upErr;
        uploaded.push({ path: safe, name: f.name });
      }

      const calculator_data = {
        tool: "Strategic Alignment Diagnostic",
        inputs: { Compatibility: `${compatibility}%`, Company: form.company || "—" },
        results: questions.reduce<Record<string, string>>((acc, q, i) => {
          acc[q.title] = q.options[
            q.options.findIndex((o) => o.score === answers[i])
          ]?.label ?? "—";
          return acc;
        }, {}),
      };

      const { error: insertErr } = await supabase.from("enquiries").insert({
        name: form.name,
        email: form.email,
        pillar_interest: "Diagnostic Submission",
        message: form.message || null,
        calculator_data,
      });
      if (insertErr) throw insertErr;

      await supabase.functions.invoke("send-enquiry-email", {
        body: {
          name: form.name,
          email: form.email,
          phone: null,
          pillar_interest: `Diagnostic — ${compatibility}% Alignment`,
          message: form.message,
          calculator_data,
          materials: uploaded,
        },
      });

      setSubmitted(true);
    } catch (err) {
      console.error(err);
      toast.error("Submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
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
            Partnership Diagnostic
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            Strategic Alignment
          </h2>
          <p className="text-muted-foreground text-base max-w-lg mx-auto mt-5 font-light leading-relaxed">
            A four-step session to refine how Corporate Lab can accelerate your trajectory.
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
                  {isHighFit ? "Strong Strategic Alignment" : "Developing Alignment"}
                </h3>
                <p className="text-muted-foreground text-sm max-w-md mx-auto mb-8 font-light leading-relaxed">
                  {isHighFit
                    ? "Your venture aligns with our investment mandate. Corporate Lab can accelerate your trajectory through capital, technical resources, and Series B pathways."
                    : "Your current profile suggests potential for future alignment. We welcome continued dialogue as your venture matures toward our core pillars."}
                </p>

                {!showSubmit && !submitted && (
                  <div className="flex flex-col sm:flex-row justify-center gap-3">
                    <button onClick={() => setShowSubmit(true)} className="btn-primary inline-flex items-center gap-2">
                      Start the Conversation
                      <ArrowRight size={14} />
                    </button>
                    <button onClick={handleReset} className="btn-secondary inline-flex items-center gap-2">
                      <RotateCcw size={14} />
                      Retake Assessment
                    </button>
                  </div>
                )}

                {showSubmit && !submitted && (
                  <form onSubmit={handleSubmitMaterials} className="text-left mt-4 border-t border-border pt-8 space-y-4">
                    <div>
                      <h4 className="font-display text-lg font-bold text-foreground mb-1">Share your venture with the Lab</h4>
                      <p className="text-xs text-muted-foreground font-light">
                        Submit your pitch deck, financials, or other materials. A partner will review and respond within 24 hours.
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <input required type="text" placeholder="Full name" value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-background border border-border rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                      <input required type="email" placeholder="Email" value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full bg-background border border-border rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                    </div>
                    <input type="text" placeholder="Company (optional)" value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full bg-background border border-border rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                    <textarea rows={3} placeholder="A short note about your venture (optional)" value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-background border border-border rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none" />

                    <div>
                      <label className="flex flex-col items-center justify-center gap-2 border border-dashed border-border rounded-md px-4 py-6 cursor-pointer hover:border-primary/40 transition-colors">
                        <Upload size={18} className="text-muted-foreground" />
                        <span className="text-sm text-foreground">Upload investment materials</span>
                        <span className="text-[11px] text-muted-foreground">PDF, PPT, PPTX · up to 25MB · max 5 files</span>
                        <input type="file" multiple accept=".pdf,.ppt,.pptx" className="hidden"
                          onChange={(e) => handleFiles(e.target.files)} />
                      </label>
                      {files.length > 0 && (
                        <ul className="mt-3 space-y-1.5">
                          {files.map((f, i) => (
                            <li key={i} className="flex items-center justify-between text-xs bg-secondary/30 rounded px-3 py-2">
                              <span className="truncate text-foreground">{f.name}</span>
                              <button type="button" onClick={() => setFiles(files.filter((_, j) => j !== i))}
                                className="text-muted-foreground hover:text-foreground">
                                <X size={14} />
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <button type="submit" disabled={submitting}
                        className="btn-primary inline-flex items-center justify-center gap-2 disabled:opacity-50 flex-1">
                        {submitting ? (<><Loader2 size={14} className="animate-spin" /> Submitting…</>) : (<>Send to Corporate Lab <ArrowRight size={14} /></>)}
                      </button>
                      <button type="button" onClick={() => setShowSubmit(false)} className="btn-secondary inline-flex items-center justify-center gap-2">
                        Cancel
                      </button>
                    </div>
                    <p className="text-[10px] text-muted-foreground/70 text-center">
                      Materials are routed directly to info@corporatelab.io. Data handled per HK PDPO standards.
                    </p>
                  </form>
                )}

                {submitted && (
                  <div className="border-t border-border pt-8 text-center">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                      <CheckCircle size={22} className="text-primary" />
                    </div>
                    <h4 className="font-display text-lg font-bold text-foreground mb-1">Materials received.</h4>
                    <p className="text-sm text-muted-foreground font-light max-w-sm mx-auto mb-5">
                      A partner will review your submission and reach out within 24 hours via info@corporatelab.io.
                    </p>
                    <button onClick={handleReset} className="btn-secondary inline-flex items-center gap-2">
                      <RotateCcw size={14} /> Start Over
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default NexusDiagnostic;

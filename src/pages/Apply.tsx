import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle, Upload, Rocket, Loader2, Globe } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

const industries = [
  "AI / Machine Learning", "Web3 / Blockchain", "SaaS Platform",
  "Marketplace", "Fintech", "Renewable Energy",
  "Travel Technology", "Other",
];

const fundingStages = [
  "Pre-seed", "Seed", "Series A", "Series B+", "Bootstrapped",
];

const Apply = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [pitchDeckUrl, setPitchDeckUrl] = useState("");
  const [pitchDeckName, setPitchDeckName] = useState("");
  const [form, setForm] = useState({
    startupName: "", founderName: "", email: "", industry: "",
    description: "", fundingStage: "", website: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 20 * 1024 * 1024) {
      toast.error("File must be under 20MB");
      return;
    }

    setUploading(true);
    const fileName = `${Date.now()}-${file.name}`;

    try {
      const { error } = await supabase.storage
        .from("pitch-decks")
        .upload(fileName, file);

      if (error) throw error;

      setPitchDeckUrl(fileName);
      setPitchDeckName(file.name);
      toast.success("Pitch deck uploaded");
    } catch (err) {
      console.error("Upload error:", err);
      toast.error("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase.from("startup_applications").insert({
        startup_name: form.startupName,
        founder_name: form.founderName,
        email: form.email,
        industry: form.industry,
        description: form.description || null,
        funding_stage: form.fundingStage || null,
        website: form.website || null,
        pitch_deck_url: pitchDeckUrl || null,
      });

      if (error) throw error;
      setSubmitted(true);
    } catch (err) {
      console.error("Application error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const InputField = ({ label, name, type = "text", required = true, placeholder, ...props }: any) => (
    <div>
      <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">
        {label} {!required && <span className="text-muted-foreground/50">(optional)</span>}
      </label>
      <input
        type={type} name={name} required={required} value={(form as any)[name]} onChange={handleChange}
        className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
        placeholder={placeholder} {...props}
      />
    </div>
  );

  return (
    <div className="min-h-screen">
      <SEOHead
        title="Apply to Corporate Lab Strategic Fund Incubator | AI & Web3 Startups"
        description="Apply to the Corporate Lab Strategic Fund Incubation Program. We're building an ecosystem for AI, Web3, and high-growth startups with strategic consulting and capital support."
        path="/apply"
      />
      <Navbar />

      <section className="bg-hero pt-36 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "radial-gradient(hsl(210 100% 55%) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-glow opacity-30" />

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left: Info */}
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
              <div className="inline-flex items-center gap-2 bg-ice/8 border border-ice/15 rounded-full px-4 py-1.5 mb-6">
                <Rocket size={13} className="text-ice" />
                <span className="text-ice text-[11px] font-semibold tracking-widest uppercase">Coming Soon</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl font-bold text-primary-foreground leading-[1.08] mb-6">
                Apply to Corporate Lab Strategic Fund{" "}
                <span className="text-gradient-accent">Incubator</span>
              </h1>

              <p className="text-primary-foreground/50 text-lg leading-relaxed mb-8 font-light">
                We're building an incubation program for AI, Web3, and high-growth startups. Get strategic advisory, capital intelligence, and access to our global investor network.
              </p>

              <div className="space-y-3 mb-10">
                {[
                  "Strategic advisory from experienced capital strategists",
                  "AI-powered business diagnostics and growth insights",
                  "Access to investor network and capital structuring support",
                  "Global coverage — Asia, Americas, Europe, and beyond",
                  "Focus on AI, Web3, SaaS, and Fintech startups",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle size={14} className="text-ice shrink-0" />
                    <span className="text-primary-foreground/50 text-sm font-light">{item}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-8 border-t border-primary-foreground/8">
                <h3 className="font-display text-sm font-semibold text-primary-foreground">Corporate Lab Strategic Fund</h3>
                <p className="text-primary-foreground/35 text-sm font-light">
                  Building AI-powered capital intelligence for the next generation of founders.
                </p>
                <div className="flex items-center gap-3">
                  <Globe size={14} className="text-ice" />
                  <span className="text-primary-foreground/40 text-sm font-light">info@corporatelab.io · +852 9873 8988</span>
                </div>
              </div>
            </motion.div>

            {/* Right: Form */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}>
              {submitted ? (
                <div className="bg-card rounded-xl p-10 text-center shadow-elevated">
                  <div className="w-14 h-14 rounded-full bg-ice/8 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={24} className="text-ice" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-card-foreground mb-2">Application Received</h3>
                  <p className="text-muted-foreground text-sm font-light mb-4">
                    Thank you for your interest. We'll review your application and reach out if there's a fit for our upcoming cohort.
                  </p>
                  <p className="text-[11px] text-muted-foreground/60">
                    In the meantime, try our{" "}
                    <a href="/diagnostic" className="text-ice hover:underline">free AI diagnostic</a>{" "}
                    to get instant strategic insights.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-card rounded-xl p-8 shadow-elevated space-y-5">
                  <div>
                    <h2 className="font-display text-base font-semibold text-card-foreground">Incubator Application</h2>
                    <p className="text-muted-foreground text-xs font-light mt-1">Tell us about your startup</p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <InputField label="Startup Name" name="startupName" placeholder="Acme AI" />
                    <InputField label="Founder Name" name="founderName" placeholder="Jane Smith" />
                  </div>

                  <InputField label="Email" name="email" type="email" placeholder="jane@acme.ai" />

                  <div>
                    <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">Industry *</label>
                    <select
                      required name="industry" value={form.industry} onChange={handleChange}
                      className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="">Select industry</option>
                      {industries.map((i) => <option key={i} value={i}>{i}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">Startup Description</label>
                    <textarea
                      rows={4} name="description" value={form.description} onChange={handleChange}
                      className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                      placeholder="What does your startup do? What problem are you solving?"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">Funding Stage</label>
                      <select
                        name="fundingStage" value={form.fundingStage} onChange={handleChange}
                        className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        <option value="">Select stage</option>
                        {fundingStages.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <InputField label="Website" name="website" type="url" required={false} placeholder="https://acme.ai" />
                  </div>

                  {/* Pitch Deck Upload */}
                  <div>
                    <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">
                      Pitch Deck <span className="text-muted-foreground/50">(optional, max 20MB)</span>
                    </label>
                    {pitchDeckName ? (
                      <div className="flex items-center gap-3 bg-ice/5 border border-ice/15 rounded-md px-4 py-2.5">
                        <CheckCircle size={14} className="text-ice" />
                        <span className="text-sm text-foreground truncate">{pitchDeckName}</span>
                        <button
                          type="button"
                          onClick={() => { setPitchDeckUrl(""); setPitchDeckName(""); }}
                          className="text-muted-foreground text-xs hover:text-destructive ml-auto"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <label className="flex items-center justify-center gap-2 border border-dashed border-border rounded-md px-4 py-4 cursor-pointer hover:border-ice/30 transition-colors">
                        {uploading ? (
                          <><Loader2 size={15} className="text-ice animate-spin" /> <span className="text-sm text-muted-foreground">Uploading...</span></>
                        ) : (
                          <><Upload size={15} className="text-muted-foreground" /> <span className="text-sm text-muted-foreground">Upload PDF, PPT, or PPTX</span></>
                        )}
                        <input
                          type="file"
                          accept=".pdf,.ppt,.pptx"
                          onChange={handleFileUpload}
                          className="hidden"
                          disabled={uploading}
                        />
                      </label>
                    )}
                  </div>

                  <button
                    type="submit" disabled={isSubmitting}
                    className="w-full bg-gradient-accent text-accent-foreground py-3 rounded-md font-semibold text-sm hover:shadow-accent transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <><Loader2 size={15} className="animate-spin" /> Submitting...</>
                    ) : (
                      <>Submit Application <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" /></>
                    )}
                  </button>
                  <p className="text-xs text-muted-foreground/60 text-center">
                    Your information is confidential. We'll only contact you about the incubation program.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Apply;

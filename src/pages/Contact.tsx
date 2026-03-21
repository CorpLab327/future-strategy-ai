import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Phone, Mail, Globe, Loader2, Rocket } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

const mapDots = [
  { top: "30%", left: "15%" },
  { top: "35%", left: "48%" },
  { top: "22%", left: "52%" },
  { top: "45%", left: "72%" },
  { top: "28%", left: "80%" },
  { top: "55%", left: "28%" },
  { top: "60%", left: "58%" },
  { top: "40%", left: "10%" },
  { top: "25%", left: "68%" },
  { top: "50%", left: "42%" },
];

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    fullName: "", email: "", company: "", challenge: "", details: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase.from("leads").insert({
        full_name: form.fullName,
        email: form.email,
        company: form.company,
        challenge: form.challenge || null,
        details: form.details || null,
        source: "contact_form",
      });

      if (error) throw error;
      setSubmitted(true);
    } catch (err) {
      console.error("Lead submission error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      <SEOHead
        title="Contact Corporate Lab | Book a Strategy Consultation"
        description="Schedule a complimentary strategy consultation with Corporate Lab. Capital readiness, AI strategy, and infrastructure consulting for founders globally."
        path="/contact"
      />
      <Navbar />

      <section className="bg-hero pt-36 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "radial-gradient(hsl(217 91% 60%) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-glow opacity-30" />

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
              <span className="text-cyan text-[11px] font-semibold tracking-widest uppercase">Contact</span>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-primary-foreground mt-3 mb-6 leading-[1.08]">
                Book a{" "}
                <span className="text-gradient-accent">Strategy Call</span>
              </h1>
              <p className="text-primary-foreground/50 text-lg leading-relaxed mb-10 font-light">
                Schedule a complimentary 30-minute capital strategy consultation. We'll assess your business potential and outline a clear path to your next milestone.
              </p>

              <div className="space-y-3 mb-10">
                {[
                  "Free 30-minute strategy consultation",
                  "Custom AI-powered business diagnostic",
                  "Capital readiness assessment",
                  "No obligation — fully confidential",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle size={14} className="text-ice shrink-0" />
                    <span className="text-primary-foreground/50 text-sm font-light">{item}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-8 border-t border-primary-foreground/8">
                <h3 className="font-display text-sm font-semibold text-primary-foreground">CorporateLab</h3>
                <div className="flex items-center gap-3">
                  <Mail size={14} className="text-ice" />
                  <a href="mailto:info@corporatelab.io" className="text-primary-foreground/40 text-sm font-light hover:text-ice transition-colors">info@corporatelab.io</a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={14} className="text-ice" />
                  <a href="tel:+85298738988" className="text-primary-foreground/40 text-sm font-light hover:text-ice transition-colors">+852 9873 8988</a>
                </div>
                <div className="flex items-center gap-3">
                  <Globe size={14} className="text-ice" />
                  <span className="text-primary-foreground/40 text-sm font-light">Service coverage: Global</span>
                </div>
              </div>

              {/* Incubation CTA */}
              <div className="mt-10 bg-ice/5 border border-ice/15 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Rocket size={16} className="text-ice" />
                  <span className="font-display text-sm font-semibold text-primary-foreground">CorporateLab Incubation Program</span>
                  <span className="text-[9px] bg-ice/15 text-ice px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider">Coming Soon</span>
                </div>
                <p className="text-primary-foreground/35 text-sm font-light mb-4">
                  We're building an incubation program for AI, Web3, and high-growth startups. Apply to get early access and strategic support.
                </p>
                <Link
                  to="/diagnostic"
                  className="inline-flex items-center gap-2 text-ice text-sm font-medium hover:underline"
                >
                  Apply via AI Diagnostic <ArrowRight size={13} />
                </Link>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}>
              {submitted ? (
                <div className="bg-card rounded-xl p-10 text-center shadow-elevated">
                  <div className="w-14 h-14 rounded-full bg-ice/8 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={24} className="text-ice" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-card-foreground mb-2">Thank You</h3>
                  <p className="text-muted-foreground text-sm font-light">Our team will reach out within 24 hours to schedule your strategy call.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-card rounded-xl p-8 shadow-elevated space-y-5">
                  <h2 className="font-display text-base font-semibold text-card-foreground mb-1">Request a Strategy Call</h2>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">Full Name</label>
                      <input required type="text" name="fullName" value={form.fullName} onChange={handleChange}
                        className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="John Smith" />
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">Work Email</label>
                      <input required type="email" name="email" value={form.email} onChange={handleChange}
                        className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="john@company.com" />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">Company</label>
                    <input required type="text" name="company" value={form.company} onChange={handleChange}
                      className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Acme Inc" />
                  </div>

                  <div>
                    <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">Your Challenge</label>
                    <select required name="challenge" value={form.challenge} onChange={handleChange}
                      className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
                      <option value="">Select your primary challenge</option>
                      <option>Raising capital / funding</option>
                      <option>Expanding to new markets</option>
                      <option>Improving unit economics</option>
                      <option>Building the right team</option>
                      <option>Scaling operations</option>
                      <option>Adopting AI / technology</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">Message</label>
                    <textarea rows={4} name="details" value={form.details} onChange={handleChange}
                      className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                      placeholder="Tell us about your business..." />
                  </div>

                  <button type="submit" disabled={isSubmitting}
                    className="w-full btn-glow bg-gradient-accent text-accent-foreground py-3 rounded-md font-semibold text-sm transition-all flex items-center justify-center gap-2 group disabled:opacity-50">
                    {isSubmitting ? (
                      <><Loader2 size={15} className="animate-spin" /> Submitting...</>
                    ) : (
                      <>Request Strategy Call <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" /></>
                    )}
                  </button>
                  <p className="text-xs text-muted-foreground/60 text-center">Your data is handled in accordance with HK PDPO standards. <a href="#" className="underline hover:text-accent transition-colors">Privacy Policy</a></p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* World Map Section */}
      <section className="py-20 bg-background">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="font-display text-2xl font-bold text-foreground mb-2">Global Service Coverage</h2>
            <p className="text-muted-foreground text-sm font-light">Corporate Lab works with founders and companies worldwide.</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="relative h-52 md:h-64 rounded-2xl bg-card border border-border/50 overflow-hidden"
          >
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: "linear-gradient(hsl(217 91% 60% / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(217 91% 60% / 0.3) 1px, transparent 1px)",
              backgroundSize: "50px 50px",
            }} />
            {mapDots.map((dot, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.06, type: "spring" }}
                className="absolute"
                style={{ top: dot.top, left: dot.left }}
              >
                <div className="w-2.5 h-2.5 rounded-full bg-ice shadow-[0_0_10px_hsl(217_91%_60%_/_0.5)]" />
                <motion.div
                  animate={{ scale: [1, 2.5], opacity: [0.3, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                  className="absolute inset-0 rounded-full bg-ice/30"
                />
              </motion.div>
            ))}
            <div className="absolute inset-0 flex items-center justify-center">
              <Globe size={40} className="text-ice/8" />
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;

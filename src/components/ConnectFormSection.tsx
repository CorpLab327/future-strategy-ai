import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useCalculatorData } from "@/components/PerformanceEnginesSection";

const pillarOptions = [
  "AI & Infrastructure",
  "Building & Construction",
  "Capital Markets",
  "Multiple / Not Sure",
];

const ConnectFormSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    pillar_interest: "",
    message: "",
  });
  const { calculatorData } = useCalculatorData();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Save to enquiries table with calculator data
      const { error } = await supabase.from("enquiries").insert({
        name: form.name,
        email: form.email,
        phone: form.phone || null,
        pillar_interest: form.pillar_interest || null,
        message: form.message || null,
        calculator_data: calculatorData as any,
      });

      if (error) throw error;

      // Send dual emails (client confirmation + admin notification)
      try {
        await supabase.functions.invoke("send-enquiry-email", {
          body: {
            name: form.name,
            email: form.email,
            phone: form.phone,
            pillar_interest: form.pillar_interest,
            message: form.message,
            calculator_data: calculatorData,
          },
        });
      } catch (emailErr) {
        console.error("Email notification failed:", emailErr);
      }

      setSubmitted(true);
    } catch (err) {
      console.error("Enquiry submission error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-28 bg-hero relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: "radial-gradient(hsl(16 100% 56%) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-glow opacity-30" />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-accent text-[11px] font-semibold tracking-widest uppercase">Connect</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4 leading-tight">
              Connect with the Lab
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8 font-light">
              Whether you're exploring AI infrastructure, Hong Kong real estate, or a Nasdaq listing — start the conversation here.
            </p>

            <div className="space-y-3">
              {[
                "Free strategic consultation",
                "Tailored to your pillar of interest",
                "Response within 24 hours",
                "Fully confidential",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle size={14} className="text-accent shrink-0" />
                  <span className="text-muted-foreground text-sm font-light">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {submitted ? (
              <div className="bg-card rounded-xl p-10 text-center shadow-elevated">
                <div className="w-14 h-14 rounded-full bg-accent/8 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={24} className="text-accent" />
                </div>
                <h3 className="font-display text-xl font-bold text-card-foreground mb-2">Thank You</h3>
                <p className="text-muted-foreground text-sm font-light">
                  A confirmation email has been sent to your inbox. Our team will reach out within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-card rounded-xl p-8 shadow-elevated space-y-5">
                <h3 className="font-display text-base font-semibold text-card-foreground mb-1">Get in Touch</h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">Full Name</label>
                    <input required type="text" name="name" value={form.name} onChange={handleChange}
                      className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Your name" />
                  </div>
                  <div>
                    <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">Email</label>
                    <input required type="email" name="email" value={form.email} onChange={handleChange}
                      className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="you@company.com" />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">Phone</label>
                    <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                      className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="+852 XXXX XXXX" />
                  </div>
                  <div>
                    <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">Pillar Interest</label>
                    <select name="pillar_interest" value={form.pillar_interest} onChange={handleChange}
                      className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
                      <option value="">Select a pillar</option>
                      {pillarOptions.map((p) => (
                        <option key={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {calculatorData && (
                  <div className="bg-accent/5 border border-accent/15 rounded-md px-4 py-3">
                    <p className="text-[10px] text-accent font-semibold uppercase tracking-widest mb-1">Calculator Data Attached</p>
                    <p className="text-xs text-muted-foreground font-light">{calculatorData.tool} results will be included with your enquiry.</p>
                  </div>
                )}

                <div>
                  <label className="text-[11px] font-medium text-card-foreground mb-1.5 block uppercase tracking-wider">Message</label>
                  <textarea rows={4} name="message" value={form.message} onChange={handleChange}
                    className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                    placeholder="Tell us about your project or enquiry..." />
                </div>

                <button type="submit" disabled={isSubmitting}
                  className="w-full btn-glow bg-gradient-accent text-accent-foreground py-3 rounded-md font-semibold text-sm transition-all flex items-center justify-center gap-2 group disabled:opacity-50">
                  {isSubmitting ? (
                    <><Loader2 size={15} className="animate-spin" /> Submitting...</>
                  ) : (
                    <>Send Enquiry <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" /></>
                  )}
                </button>
                <p className="text-xs text-muted-foreground/60 text-center">Your data is handled in accordance with HK PDPO standards. <a href="#" className="underline hover:text-accent transition-colors">Privacy Policy</a></p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ConnectFormSection;

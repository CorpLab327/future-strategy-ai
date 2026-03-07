import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, CheckCircle } from "lucide-react";

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-hero relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: "radial-gradient(hsl(40 90% 50%) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }} />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold text-xs font-semibold tracking-widest uppercase">Get Started</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mt-3 mb-4">
              Ready to Accelerate Your Growth?
            </h2>
            <p className="text-primary-foreground/50 leading-relaxed mb-8">
              Schedule a complimentary strategy session with our advisory team. We'll assess your business potential and outline a clear path to your next milestone.
            </p>
            <div className="space-y-3">
              {[
                "Free 30-minute strategy consultation",
                "Custom AI-powered business diagnostic",
                "Capital readiness assessment",
                "No obligation — fully confidential",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle size={16} className="text-gold shrink-0" />
                  <span className="text-primary-foreground/60 text-sm">{item}</span>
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
              <div className="bg-card rounded-2xl p-10 text-center shadow-elevated">
                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={28} className="text-gold" />
                </div>
                <h3 className="font-display text-xl font-bold text-card-foreground mb-2">Thank You!</h3>
                <p className="text-muted-foreground text-sm">Our team will reach out within 24 hours to schedule your consultation.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-8 shadow-elevated space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-card-foreground mb-1.5 block">Full Name</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-card-foreground mb-1.5 block">Company</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Acme Inc"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-card-foreground mb-1.5 block">Work Email</label>
                  <input
                    required
                    type="email"
                    className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="john@acme.com"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-card-foreground mb-1.5 block">What are you looking for?</label>
                  <select
                    required
                    className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Select an option</option>
                    <option>Raising Capital</option>
                    <option>Asia Expansion</option>
                    <option>Growth Strategy</option>
                    <option>AI Business Intelligence</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-card-foreground mb-1.5 block">Message (Optional)</label>
                  <textarea
                    rows={3}
                    className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                    placeholder="Tell us about your business..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-gold text-accent-foreground py-3 rounded-lg font-semibold text-sm hover:shadow-gold transition-all flex items-center justify-center gap-2 group"
                >
                  Book Your Consultation
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <p className="text-xs text-muted-foreground text-center">We respect your privacy. No spam, ever.</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

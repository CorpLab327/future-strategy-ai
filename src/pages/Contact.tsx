import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Phone, Mail, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="bg-hero pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: "radial-gradient(hsl(40 90% 50%) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }} />

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <span className="text-gold text-xs font-semibold tracking-widest uppercase">Contact</span>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-primary-foreground mt-3 mb-6 leading-[1.1]">
                Book a <span className="text-gradient-gold">Strategy Call</span>
              </h1>
              <p className="text-primary-foreground/60 text-lg leading-relaxed mb-10">
                Schedule a complimentary 30-minute strategy session. We'll assess your business potential and outline a clear path to your next milestone.
              </p>

              <div className="space-y-4 mb-10">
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

              <div className="space-y-4 pt-8 border-t border-primary-foreground/10">
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-gold" />
                  <span className="text-primary-foreground/50 text-sm">hello@corporatelab.ai</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-gold" />
                  <span className="text-primary-foreground/50 text-sm">+65 8000 0000</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={16} className="text-gold" />
                  <span className="text-primary-foreground/50 text-sm">Singapore • Hong Kong • Jakarta</span>
                </div>
              </div>
            </motion.div>

            {/* Right - Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              {submitted ? (
                <div className="bg-card rounded-2xl p-10 text-center shadow-elevated">
                  <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={28} className="text-gold" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-card-foreground mb-2">Thank You!</h3>
                  <p className="text-muted-foreground text-sm">Our team will reach out within 24 hours to schedule your strategy call.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-8 shadow-elevated space-y-5">
                  <h2 className="font-display text-lg font-semibold text-card-foreground mb-2">Request a Strategy Call</h2>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-card-foreground mb-1.5 block">Full Name *</label>
                      <input
                        required
                        type="text"
                        className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="John Smith"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-card-foreground mb-1.5 block">Work Email *</label>
                      <input
                        required
                        type="email"
                        className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-card-foreground mb-1.5 block">Company *</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Acme Inc"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-card-foreground mb-1.5 block">Your Challenge *</label>
                    <select
                      required
                      className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    >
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
                    <label className="text-xs font-medium text-card-foreground mb-1.5 block">Additional Details (Optional)</label>
                    <textarea
                      rows={4}
                      className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                      placeholder="Tell us about your business and what you'd like to discuss..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-gold text-accent-foreground py-3 rounded-lg font-semibold text-sm hover:shadow-gold transition-all flex items-center justify-center gap-2 group"
                  >
                    Request Strategy Call
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <p className="text-xs text-muted-foreground text-center">We respect your privacy. No spam, ever.</p>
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

export default Contact;

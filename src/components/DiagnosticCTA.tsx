import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Brain, Sparkles } from "lucide-react";

const DiagnosticCTA = () => {
  return (
    <section className="py-24 bg-hero relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: "radial-gradient(hsl(40 90% 50%) 1px, transparent 1px)",
        backgroundSize: "30px 30px",
      }} />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center mx-auto mb-6">
            <Brain size={28} className="text-gold" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
            Get Your Free AI Business <span className="text-gradient-gold">Diagnostic</span>
          </h2>
          <p className="text-primary-foreground/50 leading-relaxed mb-8 max-w-lg mx-auto">
            Answer a few questions about your business and receive AI-generated insights on funding readiness, growth opportunities, and strategic priorities.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/diagnostic"
              className="group inline-flex items-center gap-2 bg-gradient-gold text-accent-foreground px-8 py-4 rounded-lg font-semibold text-sm hover:shadow-gold transition-all"
            >
              <Sparkles size={16} />
              Start Free Diagnostic
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <p className="text-primary-foreground/30 text-xs mt-6">Takes 2 minutes • No credit card required • Instant AI insights</p>
        </motion.div>
      </div>
    </section>
  );
};

export default DiagnosticCTA;

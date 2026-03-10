import { motion } from "framer-motion";
import { ArrowRight, Brain, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import NeuralNetworkBg from "./NeuralNetworkBg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[100vh] flex items-center pt-20 overflow-hidden">
      {/* Dark base */}
      <div className="absolute inset-0 bg-hero" />

      {/* Neural network animation */}
      <NeuralNetworkBg />

      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-glow opacity-50" />

      <div className="container relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-ice/8 border border-ice/15 rounded-full px-4 py-1.5 mb-8 backdrop-blur-sm"
          >
            <Brain size={13} className="text-ice" />
            <span className="text-ice text-[11px] font-semibold tracking-widest uppercase">CorporateLab Platform</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4.25rem] font-bold text-primary-foreground leading-[1.08] mb-6"
          >
            AI-Powered Capital Intelligence for{" "}
            <span className="text-gradient-accent">Modern Businesses</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-primary-foreground/50 max-w-xl mb-10 leading-relaxed font-light"
          >
            Helping startups and SMEs optimize strategy, capital structure, and growth using AI-driven diagnostics and expert insights.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              to="/diagnostic"
              className="group inline-flex items-center gap-2 bg-gradient-accent text-accent-foreground px-7 py-3 rounded-md font-semibold text-sm shadow-accent hover:shadow-[0_4px_30px_-4px_hsl(210_100%_55%_/_0.45)] transition-all"
            >
              <Sparkles size={15} />
              Run Free AI Business Diagnostic
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-primary-foreground/15 text-primary-foreground/70 px-7 py-3 rounded-md font-medium text-sm hover:border-ice/30 hover:text-ice backdrop-blur-sm transition-all"
            >
              Book Strategy Call
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-wrap gap-6 mt-20 pt-8 border-t border-primary-foreground/8"
          >
            <p className="text-primary-foreground/30 text-sm font-light">
              Trusted by founders and growth-stage companies worldwide
            </p>
            <div className="flex flex-wrap gap-4">
              {["Artificial Intelligence", "Web3 / Blockchain", "SaaS", "Fintech", "Travel Tech"].map((industry) => (
                <span key={industry} className="text-[10px] text-primary-foreground/40 uppercase tracking-widest font-medium bg-primary-foreground/5 backdrop-blur-sm px-3 py-1 rounded-full border border-primary-foreground/5">
                  {industry}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Suenos Group subtle branding */}
      <div className="absolute bottom-6 right-8 z-10 hidden lg:block">
        <p className="text-primary-foreground/10 text-[10px] tracking-wider">A Suenos Group Company</p>
      </div>
    </section>
  );
};

export default HeroSection;

import { motion } from "framer-motion";
import { ArrowRight, Brain, TrendingUp, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[100vh] flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-hero" />
      </div>

      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "linear-gradient(hsl(210 100% 55%) 1px, transparent 1px), linear-gradient(90deg, hsl(210 100% 55%) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
      }} />

      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-glow opacity-40" />

      <div className="container relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-ice/8 border border-ice/15 rounded-full px-4 py-1.5 mb-8"
          >
            <Brain size={13} className="text-ice" />
            <span className="text-ice text-[11px] font-semibold tracking-widest uppercase">AI-Powered Capital Advisory</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4.25rem] font-bold text-primary-foreground leading-[1.08] mb-6"
          >
            Smarter Strategy.{" "}
            <span className="text-gradient-accent">Faster Capital.</span>
            <br />
            Scalable Growth.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-primary-foreground/50 max-w-xl mb-10 leading-relaxed font-light"
          >
            CorporateLab combines AI intelligence with capital advisory expertise to help SMEs optimize funding, strategy, and expansion across Asia.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              to="/diagnostic"
              className="group inline-flex items-center gap-2 bg-gradient-accent text-accent-foreground px-7 py-3 rounded-md font-semibold text-sm hover:shadow-accent transition-all"
            >
              Free AI Diagnostic
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-primary-foreground/15 text-primary-foreground/70 px-7 py-3 rounded-md font-medium text-sm hover:border-ice/30 hover:text-ice transition-all"
            >
              Book Strategy Call
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-wrap gap-10 mt-20 pt-8 border-t border-primary-foreground/8"
          >
            {[
              { icon: TrendingUp, value: "$120M+", label: "Capital Raised" },
              { icon: Globe, value: "8+", label: "Asian Markets" },
              { icon: Brain, value: "500+", label: "SMEs Advised" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-md bg-ice/8 flex items-center justify-center">
                  <stat.icon size={16} className="text-ice" />
                </div>
                <div>
                  <div className="font-display text-lg font-bold text-primary-foreground tracking-tight">{stat.value}</div>
                  <div className="text-[11px] text-primary-foreground/35 uppercase tracking-wider font-medium">{stat.label}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

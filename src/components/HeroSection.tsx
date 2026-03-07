import { motion } from "framer-motion";
import { ArrowRight, Brain, TrendingUp, Globe } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-hero opacity-85" />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "linear-gradient(hsl(40 90% 50%) 1px, transparent 1px), linear-gradient(90deg, hsl(40 90% 50%) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />

      <div className="container relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 rounded-full px-4 py-1.5 mb-8"
          >
            <Brain size={14} className="text-gold" />
            <span className="text-gold text-xs font-semibold tracking-wide uppercase">AI-Powered Capital Advisory</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary-foreground leading-[1.1] mb-6"
          >
            Smarter Strategy.{" "}
            <span className="text-gradient-gold">Faster Capital.</span>{" "}
            Scalable Growth.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-primary-foreground/60 max-w-xl mb-10 font-body leading-relaxed"
          >
            CorporateLab combines AI intelligence with capital advisory expertise to help SMEs optimize funding, strategy, and expansion across Asia.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 bg-gradient-gold text-accent-foreground px-7 py-3.5 rounded-lg font-semibold text-sm hover:shadow-gold transition-all"
            >
              Book a Consultation
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#platform"
              className="inline-flex items-center gap-2 border border-primary-foreground/20 text-primary-foreground/80 px-7 py-3.5 rounded-lg font-semibold text-sm hover:border-gold/40 hover:text-gold transition-all"
            >
              Explore Platform
            </a>
          </motion.div>

          {/* Mini stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-8 mt-16 pt-8 border-t border-primary-foreground/10"
          >
            {[
              { icon: TrendingUp, value: "$120M+", label: "Capital Raised" },
              { icon: Globe, value: "8+", label: "Asian Markets" },
              { icon: Brain, value: "500+", label: "SMEs Advised" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                  <stat.icon size={18} className="text-gold" />
                </div>
                <div>
                  <div className="font-display text-xl font-bold text-primary-foreground">{stat.value}</div>
                  <div className="text-xs text-primary-foreground/40">{stat.label}</div>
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

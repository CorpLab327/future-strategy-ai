import { motion } from "framer-motion";
import { ArrowRight, Sun, Zap, Battery } from "lucide-react";
import heroCity from "@/assets/cl-hero-city.jpg";

const VCHero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero">
      {/* Cinematic city + renewable infrastructure backdrop */}
      <div className="absolute inset-0">
        <img
          src={heroCity}
          alt="Asian metropolis skyline integrated with solar arrays and wind turbines at blue hour"
          width={1920}
          height={1080}
          className="w-full h-full object-cover"
        />
        {/* White wash for elegance + legibility */}
        <div className="absolute inset-0 bg-background/72" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/55 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-background/70" />
      </div>

      {/* Engineering grid — infrastructure precision */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(216 100% 50%) 1px, transparent 1px), linear-gradient(90deg, hsl(216 100% 50%) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      {/* Solar horizon glow */}
      <div className="absolute inset-x-0 bottom-0 h-[55vh] bg-[radial-gradient(ellipse_at_50%_100%,hsl(48_96%_56%/0.18),transparent_60%)]" />
      <div className="absolute inset-x-0 top-0 h-[40vh] bg-[radial-gradient(ellipse_at_50%_0%,hsl(217_91%_55%/0.15),transparent_60%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

      <div className="container relative z-10 text-center max-w-5xl px-6 py-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-primary/5 border border-primary/15 rounded-full px-5 py-2 mb-10"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--highlight))] animate-pulse" />
          <span className="text-xs font-medium text-muted-foreground tracking-wide">
            Corporate Lab — Family Office · Renewable Energy & Future Infrastructure
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.04] tracking-tight mb-8"
        >
          Powering the Infrastructure
          <br />
          of <span className="text-gradient-yellow">Tomorrow.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-muted-foreground text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10 font-light"
        >
          Corporate Lab is a family office focused on renewable energy,
          infrastructure, and the long-term future economies powered by
          sustainable systems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-4 mb-20"
        >
          <a href="#trinity" className="btn-primary group inline-flex items-center gap-2">
            Explore Our Vision
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#alpha" className="btn-secondary border-primary/30 hover:border-primary text-primary">
            View Investment Strategy
          </a>
        </motion.div>

        {/* Energy-first pillar strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-border/60 border border-border/60 rounded-xl overflow-hidden max-w-3xl mx-auto"
        >
          {[
            { icon: Sun, label: "Renewable Energy", sub: "Solar · Storage · Grids", color: "text-[hsl(var(--highlight))]" },
            { icon: Battery, label: "Future Infrastructure", sub: "Power · Cities · Data", color: "text-primary" },
            { icon: Zap, label: "Energy-Powered Economies", sub: "AI · Mobility · Industry", color: "text-[hsl(var(--accent))]" },
          ].map((p) => (
            <div key={p.label} className="bg-background/80 backdrop-blur px-5 py-5 text-left">
              <p.icon size={18} className={`${p.color} mb-2`} strokeWidth={1.6} />
              <div className="text-[13px] font-semibold text-foreground">{p.label}</div>
              <div className="text-[11px] text-muted-foreground tracking-wide mt-0.5">{p.sub}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:block"
      >
        <div className="w-5 h-8 border border-primary/20 rounded-full flex items-start justify-center p-1.5">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-1.5 bg-primary/40 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default VCHero;

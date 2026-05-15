import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const CLHero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-hero pt-24">
      <div className="absolute inset-0 grid-backdrop pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      {/* Animated energy lines */}
      <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none" preserveAspectRatio="none">
        <defs>
          <linearGradient id="hero-line-1" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.6" />
            <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hero-line-2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity="0" />
            <stop offset="50%" stopColor="hsl(var(--highlight))" stopOpacity="0.5" />
            <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="0" y1="30%" x2="100%" y2="30%" stroke="url(#hero-line-1)" strokeWidth="1" strokeDasharray="4 8" className="animate-energy-flow" />
        <line x1="0" y1="68%" x2="100%" y2="68%" stroke="url(#hero-line-2)" strokeWidth="1" strokeDasharray="4 8" className="animate-energy-flow" style={{ animationDelay: "1.5s" }} />
      </svg>

      <div className="container max-w-7xl relative z-10 px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-3 border border-border bg-card/40 backdrop-blur rounded-full pl-1.5 pr-5 py-1.5 mb-10"
        >
          <span className="bg-accent/15 border border-accent/30 rounded-full px-2.5 py-0.5 text-[10px] font-mono tracking-wider text-accent uppercase">
            Now
          </span>
          <span className="text-[12px] text-muted-foreground tracking-wide">
            The operating system of future economies is being built.
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-display text-[2.75rem] sm:text-6xl lg:text-7xl xl:text-[5.5rem] font-black text-foreground leading-[0.95] tracking-[-0.04em] max-w-5xl mb-8"
        >
          Powering the<br />
          infrastructure of<br />
          <span className="text-gradient-trinity">tomorrow.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed mb-12 font-light"
        >
          Corporate Lab is a future-focused family office building the bridge between
          <span className="text-foreground"> renewable energy</span>,
          <span className="text-foreground"> AI infrastructure</span>, and the
          <span className="text-foreground"> economies of the next century</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap gap-4 mb-20"
        >
          <Link to="/#deck" className="btn-yellow group">
            <Zap size={15} />
            Access Strategic Deck
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link to="/matrix" className="btn-secondary group">
            Explore the Investment Matrix
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border border border-border max-w-4xl"
        >
          {[
            { k: "板上", v: "Renewable energy infrastructure" },
            { k: "板下", v: "Future economies it powers" },
            { k: "AI", v: "Cognitive layer of the grid" },
            { k: "ESG", v: "Carbon & capital intelligence" },
          ].map((item) => (
            <div key={item.k} className="bg-background p-5">
              <p className="font-display text-2xl font-bold text-foreground mb-1">{item.k}</p>
              <p className="text-[11px] text-muted-foreground leading-snug">{item.v}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CLHero;
import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import NeuralNetworkBg from "./NeuralNetworkBg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[100vh] flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-hero" />
      <NeuralNetworkBg />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-glow opacity-50" />

      <div className="container relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-accent/8 border border-accent/15 rounded-full px-4 py-1.5 mb-8 backdrop-blur-sm"
          >
            <Zap size={13} className="text-accent" />
            <span className="text-accent text-[11px] font-semibold tracking-widest uppercase">Suenos Group</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4.25rem] font-bold text-foreground leading-[1.08] mb-6"
          >
            AI, Infrastructure &{" "}
            <span className="text-gradient-accent">Capital Markets.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed font-light"
          >
            Three pillars powering the next generation of real-world enterprise — from AI consulting and solar energy advisory to Hong Kong real estate strategy and capital markets guidance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              to="/contact"
              className="group btn-glow inline-flex items-center gap-2 bg-gradient-accent text-accent-foreground px-7 py-3 rounded-md font-semibold text-sm shadow-accent transition-all"
            >
              <Zap size={15} />
              Connect With Us
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#pillars"
              className="inline-flex items-center gap-2 border border-border text-muted-foreground px-7 py-3 rounded-md font-medium text-sm hover:border-accent/30 hover:text-accent backdrop-blur-sm transition-all"
            >
              Explore Our Pillars
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-wrap gap-6 mt-20 pt-8 border-t border-border"
          >
            <p className="text-muted-foreground text-sm font-light">
              Operating across key global markets
            </p>
            <div className="flex flex-wrap gap-4">
              {["Hong Kong", "London", "Dubai", "Southeast Asia"].map((region) => (
                <span key={region} className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium bg-muted backdrop-blur-sm px-3 py-1 rounded-full border border-border">
                  {region}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-6 right-8 z-10 hidden lg:block">
        <p className="text-muted-foreground/50 text-[10px] tracking-wider">Suenos Group Ltd</p>
      </div>
    </section>
  );
};

export default HeroSection;

import { motion } from "framer-motion";
import { Brain, BarChart3, Building2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const modules = [
  {
    icon: Brain,
    tag: "AI Innovation",
    title: "AI Innovation",
    description: "AI architecture, machine learning systems, AI chatbot deployment, and vibe coding applications. We build and integrate intelligent systems for modern businesses.",
    link: "/ai-intelligence",
    cta: "Explore AI",
    animation: "rotate" as const,
  },
  {
    icon: BarChart3,
    tag: "Capital Intelligence",
    title: "Capital Intelligence",
    description: "Fundraising strategy, payment optimization, capital structuring, and IPO opportunities. Navigate capital markets with data-driven insights.",
    link: "/capital-advisory",
    cta: "Capital Strategy",
    animation: "pulse" as const,
  },
  {
    icon: Building2,
    tag: "Infrastructure",
    title: "Infrastructure Development",
    description: "Property transactions, renovation projects, solar energy infrastructure, and large-scale renewable energy developments across global markets.",
    link: "/infrastructure",
    cta: "View Projects",
    animation: "glow" as const,
  },
];

const iconAnimations = {
  rotate: { rotate: [0, 360], transition: { duration: 8, repeat: Infinity, ease: "linear" as const } },
  pulse: { scale: [1, 1.15, 1], transition: { duration: 2, repeat: Infinity, ease: "easeInOut" as const } },
  glow: { opacity: [0.7, 1, 0.7], transition: { duration: 2.5, repeat: Infinity, ease: "easeInOut" as const } },
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-28 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-xl mb-16"
        >
          <span className="text-cyan text-[11px] font-semibold tracking-widest uppercase">The Platform</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4 leading-tight">
            Three Pillars. One Ecosystem.
          </h2>
          <p className="text-muted-foreground leading-relaxed font-light">
            CorporateLab connects AI innovation, capital intelligence, and infrastructure development into a unified platform for founders and enterprises.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {modules.map((mod, i) => (
            <motion.div
              key={mod.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-card rounded-xl border border-border/50 p-8 hover:shadow-elevated hover:border-ice/20 hover-lift flex flex-col"
            >
              <span className="text-[10px] text-muted-foreground/60 uppercase tracking-widest font-medium mb-4">{mod.tag}</span>
              <div className="w-12 h-12 rounded-lg bg-ice/10 flex items-center justify-center mb-6 group-hover:bg-gradient-accent group-hover:shadow-accent transition-all duration-300">
                <motion.div animate={iconAnimations[mod.animation]}>
                  <mod.icon size={22} className="text-ice group-hover:text-accent-foreground transition-colors duration-300" />
                </motion.div>
              </div>
              <h3 className="font-display text-lg font-semibold text-card-foreground mb-3">{mod.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed font-light mb-6 flex-1">{mod.description}</p>
              <Link
                to={mod.link}
                className="inline-flex items-center gap-1.5 text-ice text-sm font-medium hover:underline"
              >
                {mod.cta} <ArrowRight size={13} />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

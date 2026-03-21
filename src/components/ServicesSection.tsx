import { motion } from "framer-motion";
import { Brain, Building2, BarChart3, ArrowRight, Sun, Cpu, Home } from "lucide-react";
import { Link } from "react-router-dom";

const pillars = [
  {
    icon: Brain,
    secondaryIcon: Sun,
    tag: "Pillar 1",
    title: "AI & Infrastructure",
    description: "Strategic consulting on custom model training, AI centre development, and AI chip integration — with advisory on solar energy solutions for sustainable, scalable compute.",
    link: "/ai-intelligence",
    cta: "Explore AI & Infrastructure",
    highlights: ["AI Strategy Consulting", "Solar Energy Advisory", "Infrastructure Planning"],
  },
  {
    icon: Building2,
    secondaryIcon: Home,
    tag: "Pillar 2",
    title: "Building & Construction",
    description: "Strategic consultancy for Hong Kong real estate investment, luxury renovations, and agrivoltaic (solar) building development. We connect property vision with next-generation energy.",
    link: "/infrastructure",
    cta: "View Projects",
    highlights: ["HK Property Strategy", "Renovation Consulting", "Agrivoltaic Advisory"],
  },
  {
    icon: BarChart3,
    secondaryIcon: Cpu,
    tag: "Pillar 3",
    title: "Capital Markets",
    description: "Strategic consulting and referral for investor introductions and Nasdaq listing preparation. We guide your capital markets journey — from seed round to public offering readiness.",
    link: "/capital-advisory",
    cta: "Capital Strategy",
    highlights: ["Listing Consulting", "Investor Introductions", "IPO Readiness"],
  },
];

const ServicesSection = () => {
  return (
    <section id="pillars" className="py-28 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-xl mb-16"
        >
          <span className="text-accent text-[11px] font-semibold tracking-widest uppercase">The Suenos Pillars</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4 leading-tight">
            Three Pillars. One Vision.
          </h2>
          <p className="text-muted-foreground leading-relaxed font-light">
            Suenos Group operates across AI & infrastructure, building & construction, and capital markets — creating an integrated ecosystem for real-world impact.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-card rounded-xl border border-border/50 p-8 hover:shadow-elevated hover:border-accent/20 hover-lift flex flex-col"
            >
              <span className="text-[10px] text-muted-foreground/60 uppercase tracking-widest font-medium mb-4">{pillar.tag}</span>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-gradient-accent group-hover:shadow-accent transition-all duration-300">
                  <pillar.icon size={22} className="text-accent group-hover:text-accent-foreground transition-colors duration-300" />
                </div>
                <pillar.secondaryIcon size={16} className="text-accent/40" />
              </div>
              <h3 className="font-display text-lg font-semibold text-card-foreground mb-3">{pillar.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed font-light mb-5 flex-1">{pillar.description}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {pillar.highlights.map((h) => (
                  <span key={h} className="text-[9px] uppercase tracking-widest font-medium text-accent/70 bg-accent/5 border border-accent/10 px-2.5 py-1 rounded-full">
                    {h}
                  </span>
                ))}
              </div>

              <Link
                to={pillar.link}
                className="inline-flex items-center gap-1.5 text-accent text-sm font-medium hover:underline"
              >
                {pillar.cta} <ArrowRight size={13} />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

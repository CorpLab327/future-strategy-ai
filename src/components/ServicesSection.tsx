import { motion } from "framer-motion";
import { Brain, BarChart3, Users, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const modules = [
  {
    icon: Brain,
    tag: "Module 01",
    title: "AI Business Diagnostic",
    description: "Interactive AI strategy engine for founders. Answer key questions and receive an instant, data-driven report on your capital readiness, growth potential, and strategic risks.",
    link: "/diagnostic",
    cta: "Run Diagnostic",
  },
  {
    icon: BarChart3,
    tag: "Module 02",
    title: "Capital Intelligence",
    description: "Deep insights into funding readiness, financial structure, and investor alignment. Understand your capital position with scoring models and benchmarking data.",
    link: "/capital-advisory",
    cta: "Explore Intelligence",
  },
  {
    icon: Users,
    tag: "Module 03",
    title: "Strategic Advisory",
    description: "Human expertise for complex decisions. Our advisory layer connects founders with experienced strategists for capital raises, market entry, and operational scaling.",
    link: "/contact",
    cta: "Talk to an Advisor",
  },
];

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
          <span className="text-ice text-[11px] font-semibold tracking-widest uppercase">The Platform</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4 leading-tight">
            Three Modules. One Platform.
          </h2>
          <p className="text-muted-foreground leading-relaxed font-light">
            CorporateLab combines AI diagnostics, capital intelligence, and strategic advisory into a single platform built for founders.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {modules.map((mod, i) => (
            <motion.div
              key={mod.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group bg-card rounded-xl border border-border/50 p-8 hover:shadow-elevated hover:border-ice/15 transition-all duration-300 flex flex-col"
            >
              <span className="text-[10px] text-muted-foreground/60 uppercase tracking-widest font-medium mb-4">{mod.tag}</span>
              <div className="w-11 h-11 rounded-lg bg-ice/8 flex items-center justify-center mb-6 group-hover:bg-gradient-accent group-hover:shadow-accent transition-all duration-300">
                <mod.icon size={20} className="text-ice group-hover:text-accent-foreground transition-colors duration-300" />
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

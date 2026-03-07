import { motion } from "framer-motion";
import { Brain, BarChart3, Landmark, Globe, Target, Shield } from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "AI Business Intelligence",
    description: "Proprietary AI models analyze market positioning, competitive landscape, and growth opportunities in real-time.",
  },
  {
    icon: Landmark,
    title: "Capital Advisory",
    description: "End-to-end fundraising support from pitch deck optimization to investor matching and deal structuring.",
  },
  {
    icon: BarChart3,
    title: "Financial Modeling",
    description: "AI-enhanced financial projections, valuation models, and scenario planning to strengthen your capital raise.",
  },
  {
    icon: Globe,
    title: "Asia Expansion",
    description: "Navigate regulatory landscapes, market entry strategies, and partnership networks across 8+ Asian markets.",
  },
  {
    icon: Target,
    title: "Growth Strategy",
    description: "Data-driven go-to-market strategies, unit economics optimization, and scaling frameworks.",
  },
  {
    icon: Shield,
    title: "Due Diligence",
    description: "Comprehensive investor due diligence preparation with automated compliance checks and documentation.",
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
          <span className="text-ice text-[11px] font-semibold tracking-widest uppercase">Services</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4 leading-tight">
            Intelligence-Driven Advisory
          </h2>
          <p className="text-muted-foreground leading-relaxed font-light">
            A full-spectrum platform combining AI analytics with human expertise to accelerate your business trajectory.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-xl overflow-hidden">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group bg-card p-8 hover:bg-background transition-colors duration-300"
            >
              <div className="w-10 h-10 rounded-md bg-ice/8 flex items-center justify-center mb-5 group-hover:bg-gradient-accent group-hover:shadow-accent transition-all duration-300">
                <service.icon size={18} className="text-ice group-hover:text-accent-foreground transition-colors duration-300" />
              </div>
              <h3 className="font-display text-base font-semibold text-card-foreground mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed font-light">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

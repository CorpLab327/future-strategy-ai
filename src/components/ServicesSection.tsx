import { motion } from "framer-motion";
import { Brain, BarChart3, Landmark, Globe, Target, Shield } from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "AI Business Intelligence",
    description: "Leverage proprietary AI models to analyze market positioning, competitive landscape, and growth opportunities in real-time.",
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
    title: "Asia Expansion Strategy",
    description: "Navigate regulatory landscapes, market entry strategies, and partnership networks across 8+ Asian markets.",
  },
  {
    icon: Target,
    title: "Growth Strategy",
    description: "Data-driven go-to-market strategies, unit economics optimization, and scaling frameworks for high-growth SMEs.",
  },
  {
    icon: Shield,
    title: "Due Diligence Support",
    description: "Comprehensive preparation for investor due diligence with automated compliance checks and documentation.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-gold text-xs font-semibold tracking-widest uppercase">Our Services</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-4">
            Intelligence-Driven Advisory
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            A full-spectrum platform combining AI analytics with human expertise to accelerate your business trajectory.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-card rounded-xl p-7 shadow-card hover:shadow-elevated border border-border/50 hover:border-gold/20 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center mb-5 group-hover:bg-gradient-gold group-hover:shadow-gold transition-all duration-300">
                <service.icon size={22} className="text-gold group-hover:text-accent-foreground transition-colors duration-300" />
              </div>
              <h3 className="font-display text-lg font-semibold text-card-foreground mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

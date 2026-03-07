import { motion } from "framer-motion";
import { Landmark, Wallet, Brain, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Landmark,
    title: "Capital Advisory",
    description: "End-to-end fundraising preparation, capital structuring, and investor matching — helping SMEs secure the right funding at the right terms to fuel their next stage of growth.",
    link: "/capital-advisory",
  },
  {
    icon: Wallet,
    title: "Payment & Cashflow Optimization",
    description: "Streamline payment operations, optimize working capital cycles, and unlock cashflow efficiency through data-driven analysis and modern financial infrastructure.",
    link: "/contact",
  },
  {
    icon: Brain,
    title: "AI Business Intelligence",
    description: "Leverage proprietary AI models to analyze market positioning, uncover growth opportunities, and make smarter strategic decisions backed by real-time data.",
    link: "/ai-intelligence",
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
          <span className="text-ice text-[11px] font-semibold tracking-widest uppercase">What We Do</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4 leading-tight">
            Three Pillars of Growth
          </h2>
          <p className="text-muted-foreground leading-relaxed font-light">
            A full-spectrum platform combining capital expertise, financial optimization, and AI intelligence.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group bg-card rounded-xl border border-border/50 p-8 hover:shadow-elevated hover:border-ice/15 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-lg bg-ice/8 flex items-center justify-center mb-6 group-hover:bg-gradient-accent group-hover:shadow-accent transition-all duration-300">
                <service.icon size={20} className="text-ice group-hover:text-accent-foreground transition-colors duration-300" />
              </div>
              <h3 className="font-display text-lg font-semibold text-card-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed font-light mb-6">{service.description}</p>
              <Link
                to={service.link}
                className="inline-flex items-center gap-1.5 text-ice text-sm font-medium hover:underline"
              >
                Learn more <ArrowRight size={13} />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

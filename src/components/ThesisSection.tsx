import { motion } from "framer-motion";
import { Brain, Rocket, Users, TrendingUp } from "lucide-react";

const thesisItems = [
  {
    icon: Brain,
    title: "Operational Alpha",
    description: "We deploy AI systems that generate measurable operational efficiency — reducing costs, accelerating timelines, and unlocking hidden value across portfolio companies.",
  },
  {
    icon: Rocket,
    title: "Venture Building",
    description: "From concept to scale, we co-build ventures with founders, providing strategic capital, infrastructure, and hands-on operational support from Day Zero.",
  },
  {
    icon: Users,
    title: "Human Augmentation",
    description: "We invest in technologies that amplify human capability — making teams faster, smarter, and more resilient through intelligent automation and decision support.",
  },
  {
    icon: TrendingUp,
    title: "Strategic Transformation",
    description: "We guide enterprises through digital transformation with a clear path to capital markets — from operational restructuring to public listing readiness.",
  },
];

const ThesisSection = () => {
  return (
    <section id="thesis" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-subtle" />
      <div className="container relative z-10 max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <p className="text-accent text-xs tracking-[0.3em] uppercase mb-4 font-medium">Investment Thesis</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            Where Intelligence Meets Capital
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {thesisItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group text-center"
            >
              <div className="w-14 h-14 rounded-xl bg-secondary border border-border flex items-center justify-center mx-auto mb-6 group-hover:border-accent/30 transition-colors">
                <item.icon size={22} className="text-accent" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-3">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed font-light">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThesisSection;

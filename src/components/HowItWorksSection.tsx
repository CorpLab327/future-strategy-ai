import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discovery & Diagnosis",
    description: "We analyze your business fundamentals, market positioning, and growth potential using our AI-powered diagnostic engine.",
  },
  {
    number: "02",
    title: "Strategy Design",
    description: "Our advisory team crafts a tailored roadmap — whether it's capital raising, market expansion, or operational optimization.",
  },
  {
    number: "03",
    title: "Execution & Capital",
    description: "We activate our investor network, manage the fundraising process, and provide hands-on support through closing.",
  },
  {
    number: "04",
    title: "Scale & Grow",
    description: "Post-funding support with ongoing AI insights, board advisory, and growth acceleration across your target markets.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 bg-hero relative overflow-hidden">
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: "radial-gradient(hsl(40 90% 50%) 1px, transparent 1px)",
        backgroundSize: "30px 30px",
      }} />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-gold text-xs font-semibold tracking-widest uppercase">Process</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mt-3 mb-4">
            From Insight to Impact
          </h2>
          <p className="text-primary-foreground/50 leading-relaxed">
            A structured, transparent process designed to maximize outcomes at every stage.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative"
            >
              <div className="text-5xl font-display font-bold text-gold/15 mb-4">{step.number}</div>
              <h3 className="font-display text-lg font-semibold text-primary-foreground mb-2">{step.title}</h3>
              <p className="text-primary-foreground/40 text-sm leading-relaxed">{step.description}</p>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 right-0 translate-x-1/2 w-8 border-t border-dashed border-gold/20" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;

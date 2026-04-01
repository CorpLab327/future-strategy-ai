import { motion } from "framer-motion";
import { Circle, CheckCircle } from "lucide-react";

const stages = [
  {
    label: "Pre-Seed",
    description: "Concept validation and initial architecture review.",
    active: false,
  },
  {
    label: "Seed",
    description: "First institutional capital. Product-market signal confirmed.",
    active: true,
  },
  {
    label: "Series A",
    description: "Scaling infrastructure and repeatable revenue engine.",
    active: true,
  },
  {
    label: "Growth",
    description: "Strategic advisory and expansion partnerships.",
    active: false,
  },
];

const DeploymentStages = () => {
  return (
    <section id="stages" className="py-32 relative">
      <div className="container max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <p className="text-accent text-[11px] tracking-[0.3em] uppercase mb-4 font-medium">
            Deployment Stages
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            Seed to Series A
          </h2>
          <p className="text-muted-foreground text-sm max-w-lg mx-auto mt-4 font-light leading-relaxed">
            Our mandate focuses on Seed and Series A — the critical inflection point where 
            technology meets commercial traction.
          </p>
        </motion.div>

        <div className="relative max-w-2xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-0">
            {stages.map((stage, i) => (
              <motion.div
                key={stage.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative flex items-start gap-8 py-8"
              >
                <div className="relative z-10 flex-shrink-0">
                  {stage.active ? (
                    <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center">
                      <CheckCircle size={18} className="text-accent" />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-secondary border border-border flex items-center justify-center">
                      <Circle size={14} className="text-muted-foreground" />
                    </div>
                  )}
                </div>
                <div className="pt-2">
                  <h3
                    className={`font-display text-lg font-semibold mb-1 ${
                      stage.active ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {stage.label}
                    {stage.active && (
                      <span className="ml-3 text-[9px] tracking-[0.2em] uppercase text-accent font-medium bg-accent/10 px-2 py-0.5 rounded-full">
                        Active
                      </span>
                    )}
                  </h3>
                  <p className="text-muted-foreground text-sm font-light leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeploymentStages;

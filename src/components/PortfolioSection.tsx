import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const portfolioCompanies = [
  {
    name: "Timary",
    category: "AI Infrastructure",
    description: "Intelligent time-tracking and workforce analytics platform powered by machine learning for enterprise teams.",
    status: "Series A",
    span: "col-span-1 sm:col-span-2 lg:col-span-2 row-span-1",
  },
  {
    name: "Soleflow",
    category: "Clean Energy",
    description: "Solar-integrated construction management system optimising yield and deployment across APAC markets.",
    status: "Seed",
    span: "col-span-1 row-span-1",
  },
  {
    name: "ShiftSmart",
    category: "Human Augmentation",
    description: "AI-powered workforce scheduling that reduces operational costs by 40% through predictive demand modelling.",
    status: "Series B",
    span: "col-span-1 row-span-1",
  },
  {
    name: "PokePlace",
    category: "Consumer Tech",
    description: "Location-based social commerce platform connecting local businesses with hyper-targeted consumer audiences.",
    status: "Pre-Seed",
    span: "col-span-1 sm:col-span-2 lg:col-span-2 row-span-1",
  },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="py-32 relative">
      <div className="container max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <p className="text-accent text-xs tracking-[0.3em] uppercase mb-4 font-medium">Portfolio</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            Companies We Back
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {portfolioCompanies.map((company, index) => (
            <motion.div
              key={company.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`${company.span} group relative bg-card border border-border rounded-xl p-8 cursor-pointer overflow-hidden transition-all duration-500 hover:border-accent/20`}
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <span className="text-[10px] text-accent tracking-[0.2em] uppercase font-medium">{company.category}</span>
                    <h3 className="font-display text-2xl font-bold text-foreground mt-1">{company.name}</h3>
                  </div>
                  <div className="w-9 h-9 rounded-full border border-border flex items-center justify-center group-hover:border-accent/40 group-hover:bg-accent/10 transition-all duration-300">
                    <ArrowUpRight size={14} className="text-muted-foreground group-hover:text-accent transition-colors" />
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed font-light mb-6">{company.description}</p>
                <span className="inline-block text-[10px] tracking-[0.15em] uppercase font-semibold text-muted-foreground bg-secondary px-3 py-1 rounded-full">
                  {company.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;

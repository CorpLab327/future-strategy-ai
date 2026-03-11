import { motion } from "framer-motion";
import { User } from "lucide-react";

const FounderSection = () => {
  return (
    <section className="py-28 bg-gradient-subtle">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-cyan text-[11px] font-semibold tracking-widest uppercase">Leadership</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-10 leading-tight">
              Founder
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-card border border-border/50 rounded-2xl p-10 md:p-14"
          >
            <div className="w-20 h-20 rounded-full bg-ice/10 border border-ice/20 flex items-center justify-center mx-auto mb-6">
              <User size={32} className="text-ice" />
            </div>
            <h3 className="font-display text-xl font-semibold text-card-foreground mb-2">Founder & CEO</h3>
            <p className="text-ice text-sm mb-6">CorporateLab / Suenos Group</p>
            <p className="text-muted-foreground leading-relaxed font-light max-w-xl mx-auto">
              Driven by a vision to democratize access to capital intelligence and AI-powered strategy for founders globally. 
              With experience spanning technology, finance, and infrastructure, CorporateLab was built to bridge the gap between 
              innovation and the capital required to scale it.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;

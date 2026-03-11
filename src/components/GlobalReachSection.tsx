import { motion } from "framer-motion";
import { Globe, Mail, Phone } from "lucide-react";

const dots = [
  { top: "28%", left: "18%" },
  { top: "35%", left: "48%" },
  { top: "22%", left: "52%" },
  { top: "45%", left: "75%" },
  { top: "30%", left: "82%" },
  { top: "55%", left: "30%" },
  { top: "60%", left: "55%" },
  { top: "40%", left: "12%" },
  { top: "25%", left: "70%" },
];

const GlobalReachSection = () => {
  return (
    <section className="py-28 bg-background overflow-hidden">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-cyan text-[11px] font-semibold tracking-widest uppercase">Global Coverage</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4 leading-tight">
            Serving Founders Worldwide
          </h2>
          <p className="text-muted-foreground leading-relaxed font-light">
            CorporateLab works with founders and companies globally, providing AI-powered intelligence across borders.
          </p>
        </motion.div>

        {/* Abstract world map with glowing dots */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative h-64 md:h-80 mb-16 rounded-2xl bg-card border border-border/50 overflow-hidden"
        >
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: "linear-gradient(hsl(217 91% 60% / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(217 91% 60% / 0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }} />

          {/* Glowing dots */}
          {dots.map((dot, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.08, type: "spring" }}
              className="absolute"
              style={{ top: dot.top, left: dot.left }}
            >
              <div className="w-3 h-3 rounded-full bg-ice shadow-[0_0_12px_hsl(217_91%_60%_/_0.6)]" />
              <motion.div
                animate={{ scale: [1, 2.5], opacity: [0.4, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                className="absolute inset-0 rounded-full bg-ice/30"
              />
            </motion.div>
          ))}

          <div className="absolute inset-0 flex items-center justify-center">
            <Globe size={48} className="text-ice/10" />
          </div>
        </motion.div>

        {/* Contact */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
          <a href="mailto:info@corporatelab.io" className="flex items-center gap-2 text-muted-foreground hover:text-ice transition-colors text-sm">
            <Mail size={16} /> info@corporatelab.io
          </a>
          <a href="tel:+85298738988" className="flex items-center gap-2 text-muted-foreground hover:text-ice transition-colors text-sm">
            <Phone size={16} /> +852 9873 8988
          </a>
        </div>
      </div>
    </section>
  );
};

export default GlobalReachSection;

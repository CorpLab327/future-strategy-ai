import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle } from "lucide-react";

const ContactCTASection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card rounded-2xl border border-border/50 shadow-elevated p-10 md:p-16 text-center max-w-3xl mx-auto"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-card-foreground mb-4">
            Ready to Scale Your Business?
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8 max-w-lg mx-auto">
            Book a complimentary strategy session with our advisory team. We'll assess your business potential and outline a clear path forward.
          </p>
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            {["Free 30-min consultation", "Custom AI diagnostic", "No obligation"].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle size={14} className="text-gold" />
                <span className="text-sm text-muted-foreground">{item}</span>
              </div>
            ))}
          </div>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 bg-gradient-gold text-accent-foreground px-8 py-4 rounded-lg font-semibold text-sm hover:shadow-gold transition-all"
          >
            Book Strategy Call
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactCTASection;

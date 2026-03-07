import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle } from "lucide-react";

const ContactCTASection = () => {
  return (
    <section className="py-28 bg-gradient-subtle">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card rounded-2xl border border-border/50 shadow-elevated p-12 md:p-20 text-center max-w-3xl mx-auto"
        >
          <span className="inline-block text-ice text-[11px] font-semibold tracking-widest uppercase mb-4">Free 30-Minute Session</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-card-foreground mb-4 leading-tight">
            Book Your Capital Strategy Consultation
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8 max-w-lg mx-auto font-light">
            Get a complimentary 30-minute session with our advisory team. We'll assess your capital readiness, identify growth opportunities, and outline a clear path to your next milestone.
          </p>
          <div className="flex flex-wrap justify-center gap-6 mb-10">
            {["Free consultation", "Custom diagnostic", "No obligation"].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle size={13} className="text-ice" />
                <span className="text-sm text-muted-foreground">{item}</span>
              </div>
            ))}
          </div>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 bg-gradient-accent text-accent-foreground px-8 py-3.5 rounded-md font-semibold text-sm hover:shadow-accent transition-all"
          >
            Book Strategy Call
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactCTASection;

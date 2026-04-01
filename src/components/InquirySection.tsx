import { motion } from "framer-motion";
import { useState } from "react";
import { Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const InquirySection = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    type: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;

    setLoading(true);
    try {
      const { error } = await supabase.from("enquiries").insert({
        name: form.name,
        email: form.email,
        pillar_interest: form.type || "General Inquiry",
        message: form.message || null,
      });

      if (error) throw error;

      toast({
        title: "Inquiry Received",
        description: "Our team will review your submission and respond within 48 hours.",
      });
      setForm({ name: "", email: "", type: "", message: "" });
    } catch {
      toast({
        title: "Submission failed",
        description: "Please try again or reach out directly.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="inquiry" className="py-32 relative">
      <div className="container max-w-2xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-accent text-xs tracking-[0.3em] uppercase mb-4 font-medium">Connect</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground tracking-tight mb-4">
            Submit an Inquiry
          </h2>
          <p className="text-muted-foreground text-sm font-light">
            For deal flow submissions, partnership proposals, or strategic inquiries.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <input
              type="text"
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className="w-full bg-card border border-border rounded-lg px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent/40 transition-colors"
            />
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              className="w-full bg-card border border-border rounded-lg px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent/40 transition-colors"
            />
          </div>
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className="w-full bg-card border border-border rounded-lg px-4 py-3.5 text-sm text-foreground focus:outline-none focus:border-accent/40 transition-colors appearance-none"
          >
            <option value="" className="text-muted-foreground">Inquiry Type</option>
            <option value="Deal Flow">Deal Flow Submission</option>
            <option value="Partnership">Strategic Partnership</option>
            <option value="LP Inquiry">LP Inquiry</option>
            <option value="General">General</option>
          </select>
          <textarea
            placeholder="Tell us about your opportunity..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            rows={4}
            className="w-full bg-card border border-border rounded-lg px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent/40 transition-colors resize-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full btn-glow bg-gradient-accent text-accent-foreground py-3.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
          >
            <Send size={15} />
            {loading ? "Submitting..." : "Submit Inquiry"}
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default InquirySection;

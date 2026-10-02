import { useState } from "react";
import { motion } from "framer-motion";
import { Bot, Smartphone, Users, Cpu, Layers, Factory, Award, ArrowRight, Linkedin, Instagram, Youtube, Check } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import SEOHead from "@/components/SEOHead";

const fade = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const Placeholder = ({ icon: Icon, label, className = "" }: { icon: typeof Bot; label: string; className?: string }) => (
  <div className={`relative overflow-hidden rounded-xl flex flex-col items-center justify-center gap-3 text-primary-foreground ${className}`} style={{ background: "var(--gradient-navy-sky)" }}>
    <div className="absolute inset-0 grid-backdrop-fine opacity-20" />
    <Icon className="relative" size={36} strokeWidth={1.2} />
    <span className="relative text-[11px] uppercase tracking-[0.2em] opacity-80">{label}</span>
  </div>
);

const Navbar = () => (
  <nav className="fixed top-0 inset-x-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
    <div className="container max-w-6xl flex items-center justify-between h-16 px-6">
      <span className="font-bold text-primary tracking-tight">CORPORATE<span className="text-accent"> LAB</span></span>
      <div className="hidden md:flex gap-8 text-sm text-muted-foreground">
        {[["Arena", "arena"], ["OEM/ODM", "oem"], ["Contact", "contact"]].map(([l, id]) => (
          <button key={id} onClick={() => scrollTo(id)} className="hover:text-accent transition-colors">{l}</button>
        ))}
      </div>
      <button onClick={() => scrollTo("contact")} className="text-sm font-medium bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90">Get in touch</button>
    </div>
  </nav>
);

const Hero = () => (
  <section className="pt-32 pb-20 px-6">
    <div className="container max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
      <motion.div {...fade}>
        <p className="text-xs uppercase tracking-[0.25em] text-accent font-semibold mb-6">AI Robotics · Engineering</p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary leading-[1.05] mb-6">Pioneering Interactive AI Robotics &amp; Bespoke Engineering</h1>
        <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-xl">From immersive, high-traffic robotic combat arenas to end-to-end OEM/ODM manufacturing, we bring intelligent hardware to life.</p>
        <div className="flex flex-wrap gap-4">
          <button onClick={() => scrollTo("arena")} className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3 rounded-md font-medium hover:bg-primary/90 transition-colors">Discover the Arena <ArrowRight size={16} /></button>
          <button onClick={() => scrollTo("oem")} className="inline-flex items-center gap-2 border border-accent text-accent px-7 py-3 rounded-md font-medium hover:bg-accent hover:text-accent-foreground transition-colors">Explore OEM Services</button>
        </div>
      </motion.div>
      <motion.div {...fade} transition={{ duration: 0.8, delay: 0.2 }}>
        <Placeholder icon={Bot} label="Cinematic video / hero image" className="aspect-[4/3] shadow-elevated" />
      </motion.div>
    </div>
  </section>
);

const Synergy = () => (
  <section className="py-20 px-6 bg-secondary">
    <motion.div {...fade} className="container max-w-3xl text-center">
      <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-5">Our Mastery, Your Solution.</h2>
      <p className="text-muted-foreground text-lg leading-relaxed">We engineer complex, multi-robot interactive ecosystems. We leverage this exact full-stack expertise—from software architecture to hardware production—to manufacture your AI robotics vision.</p>
    </motion.div>
  </section>
);

const arenaPoints = [
  ["Tailored Environments", "Fully customizable arena designs and software UI to match your brand."],
  ["Versatile Deployment", "The perfect high-ROI gimmick for amusement parks, shopping malls, children's centers, and pop-up events."],
  ["Limitless Potential", "An open-ended platform adaptable for racing, combat, or educational scenarios."],
];

const Arena = () => (
  <section id="arena" className="py-28 px-6">
    <div className="container max-w-6xl grid lg:grid-cols-2 gap-14 items-center">
      <motion.div {...fade}>
        <p className="text-xs uppercase tracking-[0.25em] text-accent font-semibold mb-4">機械人戰鬥沙盤 · Robot Combat Arena</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-primary leading-tight mb-6">The Ultimate Interactive Experience: Robot Combat Sandbox</h2>
        <p className="text-muted-foreground leading-relaxed mb-8">A state-of-the-art, app-controlled robotic arena designed to drive massive foot traffic and engagement. Featuring a standard cyberpunk city venue, participants control agile AI robots through mobile interfaces for an unforgettable physical gaming experience.</p>
        <ul className="space-y-5">
          {arenaPoints.map(([t, b]) => (
            <li key={t} className="flex gap-4">
              <span className="mt-1 h-6 w-6 shrink-0 rounded-full bg-accent/10 text-accent flex items-center justify-center"><Check size={14} /></span>
              <div><p className="font-semibold text-primary">{t}</p><p className="text-sm text-muted-foreground">{b}</p></div>
            </li>
          ))}
        </ul>
      </motion.div>
      <motion.div {...fade} className="grid grid-cols-2 gap-4">
        <Placeholder icon={Layers} label="The Arena" className="aspect-square" />
        <Placeholder icon={Smartphone} label="Mobile App UI" className="aspect-square" />
        <Placeholder icon={Users} label="People Playing" className="aspect-square" />
        <Placeholder icon={Bot} label="The Robots" className="aspect-square" />
      </motion.div>
    </div>
  </section>
);

const oemCols = [
  { icon: Cpu, t: "Rapid Prototyping & MVP", b: "Accelerate your go-to-market with our full-stack hardware and software prototyping." },
  { icon: Factory, t: "Agile Manufacturing", b: "Flexible small-batch production lines designed for quality scaling without massive minimum order quantities." },
  { icon: Award, t: "Proven Success", b: "Case Study: GJS Robot. See how we helped bring advanced consumer robotics to life through precision engineering." },
];

const OEM = () => (
  <section id="oem" className="py-28 px-6 bg-secondary">
    <div className="container max-w-6xl">
      <motion.div {...fade} className="max-w-2xl mb-14">
        <p className="text-xs uppercase tracking-[0.25em] text-accent font-semibold mb-4">AI Robotics OEM/ODM &amp; MVP Production</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-5">Bespoke OEM/ODM Manufacturing</h2>
        <p className="text-muted-foreground text-lg leading-relaxed">Transforming robotics concepts into market-ready realities. We specialize in rapid MVP development and small-batch production for innovative AI companies.</p>
      </motion.div>
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {oemCols.map(({ icon: Icon, t, b }, i) => (
          <motion.div key={t} {...fade} transition={{ duration: 0.6, delay: i * 0.1 }} className="bg-card rounded-xl p-8 border border-border hover:border-accent/50 transition-colors">
            <Icon className="text-accent mb-5" size={28} strokeWidth={1.4} />
            <h3 className="text-lg font-semibold text-primary mb-2">{t}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{b}</p>
          </motion.div>
        ))}
      </div>
      <motion.div {...fade} className="grid md:grid-cols-5 bg-card rounded-xl border border-border overflow-hidden">
        <Placeholder icon={Bot} label="GJS Robot" className="md:col-span-2 min-h-56 rounded-none" />
        <div className="md:col-span-3 p-8 sm:p-10 flex flex-col justify-center">
          <p className="text-xs uppercase tracking-[0.25em] text-accent font-semibold mb-3">Featured Case Study</p>
          <h3 className="text-2xl font-bold text-primary mb-3">GJS Robot</h3>
          <p className="text-muted-foreground leading-relaxed">How we helped bring advanced consumer robotics to life through precision engineering — from first prototype to production-ready hardware.</p>
        </div>
      </motion.div>
    </div>
  </section>
);

const Contact = () => {
  const [form, setForm] = useState({ name: "", company: "", email: "", interest: "Robot Combat Arena" });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const message = `Company: ${form.company}`;
      const { error } = await supabase.from("enquiries").insert({ name: form.name, email: form.email, pillar_interest: form.interest, message });
      if (error) throw error;
      supabase.functions.invoke("send-enquiry-email", { body: { name: form.name, email: form.email, pillar_interest: form.interest, message } }).catch(() => {});
      setDone(true);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };
  const input = "w-full rounded-md border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent";
  return (
    <section id="contact" className="py-28 px-6">
      <motion.div {...fade} className="container max-w-2xl">
        <h2 className="text-3xl sm:text-4xl font-bold text-primary text-center mb-10">Ready to upgrade your venue or build your next robot?</h2>
        {done ? (
          <p className="text-center text-lg text-accent font-medium">Thank you — our team will be in touch shortly.</p>
        ) : (
          <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4">
            <input required maxLength={100} placeholder="Name" className={input} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input required maxLength={100} placeholder="Company" className={input} value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
            <input required type="email" maxLength={255} placeholder="Email" className={`${input} sm:col-span-2`} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <select className={`${input} sm:col-span-2`} value={form.interest} onChange={(e) => setForm({ ...form, interest: e.target.value })}>
              <option>Robot Combat Arena</option>
              <option>OEM/ODM Services</option>
            </select>
            <button disabled={busy} className="sm:col-span-2 bg-primary text-primary-foreground py-3 rounded-md font-medium hover:bg-primary/90 disabled:opacity-60">{busy ? "Sending…" : "Send Enquiry"}</button>
          </form>
        )}
      </motion.div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-primary text-primary-foreground px-6 py-14">
    <div className="container max-w-6xl flex flex-col md:flex-row justify-between gap-8">
      <div>
        <p className="font-bold text-lg mb-2">CORPORATE LAB</p>
        <p className="text-sm opacity-70">Interactive AI Robotics &amp; Bespoke Engineering</p>
      </div>
      <div className="flex gap-8 text-sm opacity-80">
        <button onClick={() => scrollTo("arena")}>Arena</button>
        <button onClick={() => scrollTo("oem")}>OEM/ODM</button>
        <a href="mailto:info@corporatelab.io">info@corporatelab.io</a>
      </div>
      <div className="flex gap-4">
        {[Linkedin, Instagram, Youtube].map((I, i) => <a key={i} href="#" aria-label="Social link" className="opacity-80 hover:opacity-100"><I size={18} /></a>)}
      </div>
    </div>
    <p className="container max-w-6xl text-xs opacity-50 mt-10">© {new Date().getFullYear()} Corporate Lab. All rights reserved.</p>
  </footer>
);

const Index = () => (
  <div className="min-h-screen bg-background">
    <SEOHead title="Corporate Lab | Interactive AI Robotics & OEM/ODM Engineering" description="Robot combat arenas for venues and end-to-end AI robotics OEM/ODM manufacturing — from MVP to small-batch production." path="/" />
    <Navbar />
    <Hero />
    <Synergy />
    <Arena />
    <OEM />
    <Contact />
    <Footer />
  </div>
);

export default Index;

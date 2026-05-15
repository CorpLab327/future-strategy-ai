import { motion } from "framer-motion";
interface Item { title: string; body: string; }
interface Props { eyebrow: string; heading: React.ReactNode; intro?: string; items: Item[]; variant?: "grid" | "list"; accent?: "primary" | "accent" | "highlight"; }
const accentClass = { primary: "text-primary", accent: "text-accent", highlight: "text-highlight" };

const ContentSection = ({ eyebrow, heading, intro, items, variant = "grid", accent = "primary" }: Props) => (
  <section className="py-24 lg:py-32 bg-background">
    <div className="container max-w-6xl px-6">
      <p className="eyebrow mb-5">{eyebrow}</p>
      <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl leading-tight">{heading}</h2>
      {intro && <p className="mt-5 text-base text-muted-foreground max-w-2xl leading-relaxed">{intro}</p>}
      <div className={variant === "grid" ? "mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border" : "mt-14 flex flex-col divide-y divide-border border-y border-border"}>
        {items.map((it, i) => (
          <motion.div key={it.title} initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.5,delay:i*0.05}}
            className={variant === "grid" ? "bg-background p-7 hover:bg-card transition-colors" : "py-8 flex flex-col md:flex-row md:gap-12"}>
            {variant === "list" ? (<>
              <p className={`font-mono text-[11px] uppercase tracking-[0.25em] mb-2 md:w-40 shrink-0 ${accentClass[accent]}`}>{String(i + 1).padStart(2, "0")}</p>
              <div><h3 className="font-display text-xl font-bold mb-2">{it.title}</h3><p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">{it.body}</p></div>
            </>) : (<>
              <h3 className={`font-display text-lg font-bold mb-2 ${accentClass[accent]}`}>{it.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{it.body}</p>
            </>)}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
export default ContentSection;

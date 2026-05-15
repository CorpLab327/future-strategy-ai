import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface Props { eyebrow: string; title: React.ReactNode; subtitle?: string; ctaLabel?: string; ctaTo?: string; }
const PageHero = ({ eyebrow, title, subtitle, ctaLabel, ctaTo }: Props) => (
  <section className="relative pt-40 pb-20 lg:pt-48 lg:pb-28 bg-hero overflow-hidden">
    <div className="absolute inset-0 grid-backdrop pointer-events-none" />
    <div className="container max-w-6xl px-6 relative">
      <motion.p initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="eyebrow mb-5">{eyebrow}</motion.p>
      <motion.h1 initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:0.8,delay:0.05}} className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.02] max-w-4xl">{title}</motion.h1>
      {subtitle && <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.7,delay:0.25}} className="mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">{subtitle}</motion.p>}
      {ctaLabel && ctaTo && <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.6,delay:0.4}} className="mt-10"><Link to={ctaTo} className="btn-yellow">{ctaLabel}</Link></motion.div>}
    </div>
  </section>
);
export default PageHero;

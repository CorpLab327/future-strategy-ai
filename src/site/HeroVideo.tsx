import { ReactNode, useEffect, useState } from "react";
import { BlueprintHeroAnimation } from "./BlueprintHeroAnimation";
import { HardwareSketchOverlay } from "./HardwareSketchOverlay";

const prefersStill = () => {
  if (typeof window === "undefined") return true;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return reduce || !!conn?.saveData || /2g/.test(conn?.effectiveType ?? "");
};

/** Full-bleed blueprint hero with a completed still frame fallback. */
export const HeroVideo = ({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) => {
  const [still, setStill] = useState(true);
  useEffect(() => {
    setStill(prefersStill());
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setStill(prefersStill());
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  return (
    <section className="hero-cine relative isolate flex h-[100svh] min-h-[560px] items-end overflow-hidden">
      <div className="absolute inset-0 -z-20"><BlueprintHeroAnimation still={still} /></div>
      <div className="absolute inset-0 -z-20"><HardwareSketchOverlay still={still} /></div>
      <div className="hero-cine-shade absolute inset-0 -z-10" />
      <div className="mx-auto w-full max-w-7xl px-5 pb-24 lg:px-8 lg:pb-32">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-hero-accent">{eyebrow}</p>
        <h1 className="mt-5 max-w-3xl font-display text-5xl font-bold uppercase leading-[0.95] text-hero-foreground sm:text-6xl lg:max-w-[52%] lg:text-7xl">{title}</h1>
        {children}
      </div>
      <a href="#after-hero" className="hero-cine-scroll absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-hero-foreground/70" aria-label="Scroll">
        Scroll<span className="mx-auto mt-2 block h-8 w-px bg-hero-foreground/50" />
      </a>
    </section>
  );
};

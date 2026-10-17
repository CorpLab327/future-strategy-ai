import { ReactNode, useEffect, useRef, useState } from "react";
import mp4 from "@/assets/hero/assembly-loop.mp4.asset.json";
import webm from "@/assets/hero/assembly-loop.webm.asset.json";
import poster from "@/assets/hero/assembly-poster.jpg.asset.json";
import { useT } from "./i18n";
import { heroStageAt } from "./heroStages";

const prefersStill = () => {
  if (typeof window === "undefined") return true;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return reduce || !!conn?.saveData || /2g/.test(conn?.effectiveType ?? "");
};

/** Full-bleed cinematic hero: looping muted video with poster fallback. */
export const HeroVideo = ({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) => {
  const [still, setStill] = useState(true);
  const [stage, setStage] = useState(4);
  const t = useT();
  const labels = t(
    ["CONCEPT SKETCH", "SKELETAL STRUCTURE", "INTEGRATED JOINTS", "ROBOT CONTROL · COMMUNICATION", "COMPLETE"],
    ["概念草圖", "骨架結構", "一體化關節", "機械人控制 · 通訊", "完成"]
  );
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    setStill(prefersStill());
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setStill(prefersStill());
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  useEffect(() => { if (!still) ref.current?.play().catch(() => {}); }, [still]);

  return (
    <section className="hero-cine relative isolate flex h-[100svh] min-h-[560px] items-end overflow-hidden">
      <img src={poster.url} alt="" aria-hidden className="absolute inset-0 -z-20 h-full w-full object-cover" />
      {!still && (
        <video ref={ref} onTimeUpdate={(event) => setStage(heroStageAt(event.currentTarget.currentTime))} className="hero-assembly-media absolute inset-0 -z-20 h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" poster={poster.url} aria-hidden>
          <source src={webm.url} type="video/webm" />
          <source src={mp4.url} type="video/mp4" />
        </video>
      )}
      <div className="hero-cine-shade absolute inset-0 -z-10" />
      <div className="hero-assembly-notes" aria-label={t("Assembly stage", "組裝階段")}>
        <p className="hero-assembly-drawing">DWG-0042 · REV A</p>
        <p className="hero-assembly-stage">{t("STAGE", "階段")} {String((still ? 4 : stage) + 1).padStart(2, "0")} / 05 · {labels[still ? 4 : stage]}</p>
        <svg className="hero-assembly-leader" viewBox="0 0 360 90" fill="none" aria-hidden="true">
          <path d="M0 8H210L255 60H325M320 55L325 60L320 65M260 74H330M260 69V79M330 69V79" stroke="currentColor" strokeWidth="1" />
          <circle cx="325" cy="60" r="3" stroke="currentColor" />
        </svg>
        <p className="hero-assembly-drawing">X 240 · Y 120 &nbsp; / &nbsp; SCALE 1:4</p>
      </div>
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

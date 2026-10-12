import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Battery, Cog, Cpu, Eye, Hand, Radio, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useT } from "./i18n";
import humanoid from "@/assets/oem-humanoid.png";

export default function OemTechnologyMap() {
  const t = useT();
  const { pathname } = useLocation();
  const [selected, setSelected] = useState(0);
  const modules = [
    { icon: Hand, name: t("Exoskeleton control", "外骨骼操控"), detail: t("Joint-angle sensing translates human posture into robot movement.", "關節角度感應，把人體姿態轉化為機械人動作。") },
    { icon: Battery, name: t("Battery systems", "電池系統"), detail: t("In-house battery modules for your robot platform.", "為你的機械人平台提供自家研發電池模組。") },
    { icon: Cog, name: t("Servos & joints", "伺服及關節"), detail: t("Bionic joints and responsive servo drives for precise movement.", "仿生關節及快速響應伺服驅動，實現精準動作。") },
    { icon: Cpu, name: t("Joint-drive chips", "關節驅動晶片"), detail: t("Dedicated joint-drive electronics for integrated motion control.", "專用關節驅動電子系統，整合動作控制。") },
    { icon: Radio, name: t("Millisecond link", "毫秒級連接"), detail: t("Low-latency data transmission between operator and robot.", "操控者與機械人之間的低延遲數據傳輸。") },
    { icon: Eye, name: t("Vision & voice AI", "視覺及語音 AI"), detail: t("Embedded vision and natural-language interaction for your application.", "為你的應用整合嵌入式視覺及自然語言互動。") },
  ];
  const active = modules[selected];
  return (
    <div>
      <div className="oem-tech-map">
        <svg className="oem-tech-lines text-primary" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
            <path d="M465 275 V205 L250 120 M535 275 V205 L750 120 M445 490 H280 M555 490 H720 M465 720 V785 L250 880 M535 720 V785 L750 880" />
          </g>
          <g fill="currentColor">{[[465,275],[535,275],[445,490],[555,490],[465,720],[535,720]].map(([cx,cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" />)}</g>
        </svg>
        <figure className="oem-tech-robot">
          <img src={humanoid} alt={t("Humanoid robot technology illustration", "人形機械人技術示意圖")} loading="lazy" width={768} height={1024} className="h-full w-full object-contain" />
          <figcaption className="mt-2 text-center font-mono text-[10px] text-muted-foreground">{t("Concept illustration", "概念示意圖")}</figcaption>
        </figure>
        {modules.map(({ icon: Icon, name }, i) => (
          <Button key={name} variant="ghost" aria-pressed={selected === i} onClick={() => setSelected(i)} className={`oem-tech-node oem-tech-node-${i} h-auto min-h-20 justify-start gap-3 whitespace-normal rounded-lg border px-4 py-5 text-left ${selected === i ? "border-primary bg-primary/5 text-primary" : "border-border bg-background text-foreground"}`}>
            <Icon size={24} className="shrink-0 text-primary" />
            <span><span className="mb-1 block font-mono text-[10px] text-muted-foreground">0{i + 1}</span><span className="oem-tech-node-label font-display uppercase">{name}</span></span>
          </Button>
        ))}
      </div>
      <div className="mt-8 flex flex-col justify-between gap-5 border-t border-border pt-6 sm:flex-row sm:items-center">
        <div aria-live="polite"><h3 className="font-display text-xl uppercase">{active?.name}</h3><p className="mt-2 max-w-xl text-sm text-muted-foreground">{active?.detail}</p></div>
        <Button asChild variant="outline" className="shrink-0"><a href={pathname === "/technology" ? "/#discovery" : "#discovery"}>{t("Discuss this module", "洽談此模組")}<ArrowRight size={16} /></a></Button>
      </div>
      <p className="mt-6 text-sm font-medium text-primary">{t("One module. A few systems. Or the whole robot.", "一個模組、幾套系統，或整部機械人。")}</p>
    </div>
  );
}
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useT } from "./i18n";
import gankerEx from "@/assets/oem-ganker-ex.jpg.asset.json";
import gankerDx from "@/assets/oem-ganker-dx.jpg.asset.json";
import geio from "@/assets/oem-geio.jpg.asset.json";

/** Clean, friendly vector humanoid — replaces the previous photo illustration. */
function HumanoidVector({ activePart }: { activePart: number | null }) {
  const partClass = (part: number) =>
    `oem-bot-part ${activePart === null ? "" : activePart === part ? "oem-bot-part-active" : "oem-bot-part-dim"}`;
  return (
    <svg viewBox="0 0 320 420" className="h-full w-full" role="img" aria-label="Humanoid robot technology illustration">
      <defs>
        <linearGradient id="oemBotBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="hsl(var(--primary) / 0.16)" />
          <stop offset="100%" stopColor="hsl(var(--primary) / 0.05)" />
        </linearGradient>
      </defs>
      {/* head — vision & voice AI (module 0) */}
      <g className={partClass(0)}>
        <rect x="120" y="26" width="80" height="64" rx="26" fill="url(#oemBotBody)" stroke="hsl(var(--primary))" strokeWidth="2" />
        <circle cx="146" cy="58" r="7" fill="hsl(var(--primary))" />
        <circle cx="174" cy="58" r="7" fill="hsl(var(--primary))" />
        <path d="M146 76 Q160 84 174 76" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" />
        <line x1="160" y1="26" x2="160" y2="12" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" />
        <circle cx="160" cy="10" r="4" fill="hsl(var(--primary))" />
      </g>
      {/* torso — battery systems (module 3) */}
      <g className={partClass(3)}>
        <rect x="112" y="100" width="96" height="110" rx="20" fill="url(#oemBotBody)" stroke="hsl(var(--primary))" strokeWidth="2" />
        <rect x="140" y="126" width="40" height="58" rx="8" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" />
        <path d="M160 134 L150 158 H160 L152 178 L172 150 H161 L168 134 Z" fill="hsl(var(--primary))" />
      </g>
      {/* arms — exoskeleton control (module 1) */}
      <g className={partClass(1)}>
        <rect x="66" y="108" width="34" height="96" rx="16" fill="url(#oemBotBody)" stroke="hsl(var(--primary))" strokeWidth="2" />
        <rect x="220" y="108" width="34" height="96" rx="16" fill="url(#oemBotBody)" stroke="hsl(var(--primary))" strokeWidth="2" />
        <circle cx="83" cy="216" r="14" fill="url(#oemBotBody)" stroke="hsl(var(--primary))" strokeWidth="2" />
        <circle cx="237" cy="216" r="14" fill="url(#oemBotBody)" stroke="hsl(var(--primary))" strokeWidth="2" />
      </g>
      {/* joints & servos (module 2) */}
      <g className={partClass(2)}>
        <circle cx="100" cy="118" r="10" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" />
        <circle cx="220" cy="118" r="10" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" />
        <circle cx="132" cy="222" r="10" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" />
        <circle cx="188" cy="222" r="10" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" />
      </g>
      {/* legs — joint-drive chips (module 5) */}
      <g className={partClass(5)}>
        <rect x="122" y="234" width="30" height="120" rx="14" fill="url(#oemBotBody)" stroke="hsl(var(--primary))" strokeWidth="2" />
        <rect x="168" y="234" width="30" height="120" rx="14" fill="url(#oemBotBody)" stroke="hsl(var(--primary))" strokeWidth="2" />
        <rect x="128" y="276" width="18" height="18" rx="4" fill="hsl(var(--primary))" />
        <rect x="174" y="276" width="18" height="18" rx="4" fill="hsl(var(--primary))" />
        <rect x="112" y="356" width="50" height="20" rx="9" fill="url(#oemBotBody)" stroke="hsl(var(--primary))" strokeWidth="2" />
        <rect x="158" y="356" width="50" height="20" rx="9" fill="url(#oemBotBody)" stroke="hsl(var(--primary))" strokeWidth="2" />
      </g>
      {/* link waves — millisecond link (module 4) */}
      <g className={partClass(4)}>
        <path d="M236 44 Q252 58 236 72" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" />
        <path d="M248 34 Q272 58 248 82" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" />
        <path d="M84 44 Q68 58 84 72" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" />
        <path d="M72 34 Q48 58 72 82" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export default function OemTechnologyMap() {
  const t = useT();
  const [selected, setSelected] = useState<number | null>(null);
  const [failedMedia, setFailedMedia] = useState<string[]>([]);
  const modules = [
    { name: t("Vision & voice AI", "視覺及語音 AI"), media: geio.url, example: "GEIO" },
    { name: t("Exoskeleton control", "外骨骼操控"), media: gankerEx.url, example: "GANKER EX" },
    { name: t("Servos & joints", "伺服及關節"), media: gankerDx.url, example: "GANKER DX" },
    { name: t("Battery systems", "電池系統"), media: gankerEx.url, example: "GANKER EX" },
    { name: t("Millisecond link", "毫秒級連接"), media: gankerEx.url, example: "GANKER EX" },
    { name: t("Joint-drive chips", "關節驅動晶片"), media: gankerDx.url, example: "GANKER DX" },
  ];
  const active = selected === null ? undefined : modules[selected];
  const showMedia = active && !failedMedia.includes(active.media);
  const toggle = (i: number) => setSelected((current) => (current === i ? null : i));
  return (
    <div>
      <div className="oem-tech-map" onMouseLeave={() => setSelected(null)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setSelected(null); }}>
        <svg className="oem-tech-lines text-primary" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
            <path d="M280 180 H345 L480 220 M280 500 H345 L455 550 M280 820 H345 L480 720 M720 180 H655 L520 340 M720 500 H655 L545 550 M720 820 H655 L520 720" />
          </g>
          <g fill="currentColor">{[[480,220],[455,550],[480,720],[520,340],[545,550],[520,720]].map(([cx,cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" />)}</g>
        </svg>
        <figure className={`oem-tech-robot ${showMedia ? "oem-tech-robot-split" : ""}`}>
          <HumanoidVector activePart={selected} />
        </figure>
        {showMedia && <figure className="oem-tech-showcase bg-background" aria-live="polite">
          <img key={active.media} src={active.media} alt={active.example} onError={() => setFailedMedia((failed) => [...failed, active.media])} className="h-full w-full object-contain" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-background/95 py-2 text-center font-mono text-[10px] text-muted-foreground">{active.example}</figcaption>
        </figure>}
        {modules.map(({ name }, i) => (
          <Button key={name} variant="ghost" aria-pressed={selected === i} aria-expanded={selected === i} onMouseEnter={() => setSelected(i)} onFocus={() => setSelected(i)} onClick={() => toggle(i)} className={`oem-tech-node oem-tech-node-${i} h-auto justify-start gap-3 whitespace-normal rounded-none border px-4 py-5 text-left hover:bg-primary/5 hover:text-primary ${selected === i ? "border-primary bg-primary/5 text-primary" : "border-border bg-background text-foreground"}`}>
            <span className="shrink-0 font-mono text-xs text-primary">0{i + 1}</span>
            <span className="oem-tech-node-label font-display">{name}</span>
          </Button>
        ))}
      </div>
      <p className="mt-6 text-center text-sm font-medium text-primary">{t("The whole robot. Or just one module.", "整部機械人，或只需一個模組。")}</p>
    </div>
  );
}

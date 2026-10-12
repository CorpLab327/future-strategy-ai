import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useT } from "./i18n";
import gankerEx from "@/assets/oem-ganker-ex.jpg.asset.json";
import gankerDx from "@/assets/oem-ganker-dx.jpg.asset.json";
import geio from "@/assets/oem-geio.jpg.asset.json";

/** Sleek, precision-engineered vector humanoid — angular, mature, technical line style. */
function HumanoidVector({ activePart }: { activePart: number | null }) {
  const partClass = (part: number) =>
    `oem-bot-part ${activePart === null ? "" : activePart === part ? "oem-bot-part-active" : "oem-bot-part-dim"}`;
  const stroke = "hsl(var(--primary))";
  return (
    <svg viewBox="0 0 320 420" className="h-full w-full" role="img" aria-label="Humanoid robot technology illustration">
      <defs>
        <linearGradient id="oemBotBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="hsl(var(--primary) / 0.14)" />
          <stop offset="100%" stopColor="hsl(var(--primary) / 0.03)" />
        </linearGradient>
      </defs>
      {/* head — vision & voice AI (module 0): angular helmet with visor slit */}
      <g className={partClass(0)}>
        <path d="M124 44 L138 24 H182 L196 44 V72 L184 88 H136 L124 72 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M134 52 H186" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
        <path d="M140 66 H180" stroke={stroke} strokeWidth="1" opacity="0.5" />
        <line x1="160" y1="24" x2="160" y2="12" stroke={stroke} strokeWidth="1.5" />
        <circle cx="160" cy="10" r="2.5" fill={stroke} />
      </g>
      {/* torso — battery systems (module 3): faceted chest plate with circuit traces */}
      <g className={partClass(3)}>
        <path d="M118 104 L136 96 H184 L202 104 V176 L188 208 H132 L118 176 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M136 96 L148 118 H172 L184 96" fill="none" stroke={stroke} strokeWidth="1" opacity="0.6" />
        <rect x="146" y="128" width="28" height="44" fill="none" stroke={stroke} strokeWidth="1.5" />
        <path d="M160 134 L153 152 H160 L154 168 L168 148 H160 L165 134 Z" fill={stroke} />
        <path d="M126 150 H142 M178 150 H194" stroke={stroke} strokeWidth="1" opacity="0.5" />
      </g>
      {/* arms — exoskeleton control (module 1): segmented forearm plating */}
      <g className={partClass(1)}>
        <path d="M74 112 L96 104 L102 118 L98 190 L84 200 L70 190 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M246 112 L224 104 L218 118 L222 190 L236 200 L250 190 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M72 140 H100 M220 140 H248 M74 166 H98 M222 166 H246" stroke={stroke} strokeWidth="1" opacity="0.5" />
        <path d="M78 204 L92 204 L90 226 L80 226 Z M228 204 L242 204 L240 226 L230 226 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
      </g>
      {/* joints & servos (module 2): hexagonal joint housings */}
      <g className={partClass(2)}>
        <path d="M104 100 L114 106 V118 L104 124 L94 118 V106 Z" fill="none" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M216 100 L226 106 V118 L216 124 L206 118 V106 Z" fill="none" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M136 214 L146 220 V232 L136 238 L126 232 V220 Z" fill="none" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M184 214 L194 220 V232 L184 238 L174 232 V220 Z" fill="none" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <circle cx="104" cy="112" r="2.5" fill={stroke} />
        <circle cx="216" cy="112" r="2.5" fill={stroke} />
        <circle cx="136" cy="226" r="2.5" fill={stroke} />
        <circle cx="184" cy="226" r="2.5" fill={stroke} />
      </g>
      {/* legs — joint-drive chips (module 5): angular shins with chip insets */}
      <g className={partClass(5)}>
        <path d="M124 242 L150 242 L148 300 L144 348 L128 348 L124 300 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M170 242 L196 242 L196 300 L192 348 L176 348 L172 300 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <rect x="131" y="272" width="12" height="16" fill="none" stroke={stroke} strokeWidth="1.25" />
        <rect x="177" y="272" width="12" height="16" fill="none" stroke={stroke} strokeWidth="1.25" />
        <path d="M131 276 H127 M131 284 H127 M143 276 H147 M143 284 H147 M177 276 H173 M177 284 H173 M189 276 H193 M189 284 H193" stroke={stroke} strokeWidth="1" />
        <path d="M120 352 L148 352 L152 372 L116 372 Z M172 352 L200 352 L204 372 L168 372 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
      </g>
      {/* link waves — millisecond link (module 4): signal arcs */}
      <g className={partClass(4)}>
        <path d="M210 40 Q224 56 210 72" fill="none" stroke={stroke} strokeWidth="1.75" strokeLinecap="round" />
        <path d="M222 30 Q244 56 222 82" fill="none" stroke={stroke} strokeWidth="1.75" strokeLinecap="round" opacity="0.7" />
        <path d="M110 40 Q96 56 110 72" fill="none" stroke={stroke} strokeWidth="1.75" strokeLinecap="round" />
        <path d="M98 30 Q76 56 98 82" fill="none" stroke={stroke} strokeWidth="1.75" strokeLinecap="round" opacity="0.7" />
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

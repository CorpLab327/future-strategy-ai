import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useT } from "./i18n";
import gankerEx from "@/assets/oem-ganker-ex.jpg.asset.json";
import gankerDx from "@/assets/oem-ganker-dx.jpg.asset.json";
import geio from "@/assets/oem-geio.jpg.asset.json";

/** Mechanical line art traced in proportion to the supplied robot reference. */
function HumanoidVector({ activePart }: { activePart: number | null }) {
  const partClass = (part: number) =>
    `oem-bot-part ${activePart === null ? "" : activePart === part ? "oem-bot-part-active" : "oem-bot-part-dim"}`;
  const stroke = "hsl(var(--primary))";
  return (
    <svg viewBox="0 0 320 480" className="h-full w-full" role="img" aria-label="Humanoid robot technology illustration">
      <defs>
        <linearGradient id="oemBotBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="hsl(var(--primary) / 0.12)" />
          <stop offset="100%" stopColor="hsl(var(--primary) / 0.03)" />
        </linearGradient>
      </defs>
      {/* backdrop rings */}
      <g fill="none" stroke={stroke} opacity="0.14">
        <ellipse cx="160" cy="240" rx="156" ry="233" strokeWidth=".7" />
        <ellipse cx="160" cy="240" rx="128" ry="189" strokeWidth=".7" strokeDasharray="3 8" />
        <path d="M160 0 V480" strokeWidth=".7" strokeDasharray="8 6" />
      </g>
      {/* head — vision & voice AI (module 0): dome head, visor slit, ear pods, antenna */}
      <g className={partClass(0)}>
        <path d="M130 65 V45 C130 25 143 18 160 18 C178 18 190 28 190 47 V67 L178 78 L164 82 L143 78 Z" fill="none" stroke={stroke} strokeWidth="1.25" strokeLinejoin="round" />
        <path d="M130 46 L157 51 L183 47" fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M126 44 H134 V63 H126 Z M190 44 H195 V62 H190" fill="none" stroke={stroke} strokeWidth="1.25" />
        <circle cx="130" cy="49" r="11" fill="none" stroke={stroke} strokeWidth=".8" opacity=".6" />
        <circle cx="130" cy="49" r="3.5" fill={stroke} />
      </g>
      {/* torso — battery systems (module 3): neck, chest plate with reactor core, abdomen slats, pelvis */}
      <g className={partClass(3)}>
        <path d="M151 82 V96 M169 82 V96 M149 87 H171 M149 92 H171" fill="none" stroke={stroke} strokeWidth="1" />
        <path d="M105 105 L136 96 H179 L213 106 L206 155 L193 194 L180 211 H140 L126 199 L111 157 Z" fill="none" stroke={stroke} strokeWidth="1.25" strokeLinejoin="round" />
        <path d="M120 119 L137 108 H179 L200 119 L195 141 L177 151 H144 L125 140 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.25" />
        <path d="M153 122 L161 118 L169 122 V131 L161 136 L153 131 Z" fill="none" stroke={stroke} strokeWidth="1.25" />
        <circle cx="161" cy="127" r="4" fill="none" stroke={stroke} strokeWidth="1" />
        <circle cx="174" cy="128" r="5" fill={stroke} opacity=".25" />
        <path d="M143 160 H178 L182 169 H138 Z M141 179 H179 L183 188 H137 Z M144 197 H176 L178 204 H142 Z" fill="none" stroke={stroke} strokeWidth="1.25" />
        <path d="M140 215 H180 L190 229 L185 239 L160 244 L137 238 L130 228 Z" fill="none" stroke={stroke} strokeWidth="1.25" />
      </g>
      {/* arms — exoskeleton control (module 1): tapered upper arms, forearms, articulated hands */}
      <g className={partClass(1)}>
        <path d="M94 108 L108 101 L119 106 L117 124 L99 129 L91 124 Z M201 105 L213 101 L227 108 L230 123 L215 128 L203 123 Z" fill="none" stroke={stroke} strokeWidth="1.25" />
        <path d="M96 135 L110 131 L108 178 L100 180 Z" fill="none" stroke={stroke} strokeWidth="1.25" strokeLinejoin="round" />
        <path d="M211 131 L225 135 L221 179 L213 180 Z" fill="none" stroke={stroke} strokeWidth="1.25" strokeLinejoin="round" />
        <path d="M108 184 L94 180 L88 232 L104 236 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M212 184 L226 180 L232 232 L216 236 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M98 140 H106 M222 140 H214 M96 206 H106 M224 206 H214" stroke={stroke} strokeWidth="1" opacity="0.5" />
        <path d="M92 246 H103 L106 256 L103 263 H91 L88 256 Z M217 246 H228 L232 256 L229 263 H217 L214 256 Z" fill="none" stroke={stroke} strokeWidth="1.25" />
        <path d="M91 258 L87 276 M96 260 V280 M101 259 L104 277 M104 249 L112 263 M229 258 L233 276 M224 260 V280 M219 259 L216 277 M217 249 L209 263" fill="none" stroke={stroke} strokeWidth="1" strokeLinecap="round" />
        <circle cx="94" cy="260" r="15" fill="none" stroke={stroke} strokeWidth=".7" opacity=".55" />
        <circle cx="226" cy="260" r="15" fill="none" stroke={stroke} strokeWidth=".7" opacity=".55" />
      </g>
      {/* joints & servos (module 2): ringed shoulder, elbow, hip and knee joints */}
      <g className={partClass(2)}>
        <circle cx="108" cy="122" r="6" fill="none" stroke={stroke} strokeWidth="1.75" />
        <circle cx="212" cy="122" r="6" fill="none" stroke={stroke} strokeWidth="1.75" />
        <circle cx="100" cy="178" r="5.5" fill="none" stroke={stroke} strokeWidth="1.75" />
        <circle cx="220" cy="178" r="5.5" fill="none" stroke={stroke} strokeWidth="1.75" />
        <circle cx="142" cy="246" r="5" fill="none" stroke={stroke} strokeWidth="1.75" />
        <circle cx="178" cy="246" r="5" fill="none" stroke={stroke} strokeWidth="1.75" />
        <circle cx="140" cy="320" r="6" fill="none" stroke={stroke} strokeWidth="1.75" />
        <circle cx="180" cy="320" r="6" fill="none" stroke={stroke} strokeWidth="1.75" />
        <circle cx="108" cy="122" r="1.5" fill={stroke} />
        <circle cx="212" cy="122" r="1.5" fill={stroke} />
        <circle cx="100" cy="178" r="1.5" fill={stroke} />
        <circle cx="220" cy="178" r="1.5" fill={stroke} />
        <circle cx="140" cy="320" r="1.5" fill={stroke} />
        <circle cx="180" cy="320" r="1.5" fill={stroke} />
      </g>
      {/* legs — joint-drive chips (module 5): plated thighs, segmented shins, feet */}
      <g className={partClass(5)}>
        <path d="M136 250 L152 250 L150 314 L138 314 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M168 250 L184 250 L182 314 L170 314 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M139 268 H149 M171 268 H181 M139 294 H149 M171 294 H181" stroke={stroke} strokeWidth="1" opacity="0.5" />
        <path d="M131 336 H151 L149 420 L144 433 H139 L134 422 Z M170 336 H190 L187 422 L182 433 H177 L172 420 Z" fill="none" stroke={stroke} strokeWidth="1.25" />
        <path d="M141 347 V411 M180 347 V411 M134 359 H139 M134 367 H139 M134 375 H139 M183 359 H188 M183 367 H188 M183 375 H188" fill="none" stroke={stroke} strokeWidth="1" />
        <circle cx="141" cy="439" r="4" fill="none" stroke={stroke} strokeWidth="1" />
        <circle cx="180" cy="439" r="4" fill="none" stroke={stroke} strokeWidth="1" />
        <path d="M127 446 H151 L155 460 L123 462 Z M168 446 H191 L196 462 L164 460 Z" fill="none" stroke={stroke} strokeWidth="1.25" />
      </g>
      {/* link waves — millisecond link (module 4): signal arcs */}
      <g className={partClass(4)}>
        <circle cx="141" cy="327" r="15" fill="none" stroke={stroke} strokeWidth=".7" opacity=".6" />
        <circle cx="180" cy="327" r="15" fill="none" stroke={stroke} strokeWidth=".7" opacity=".6" />
        <circle cx="141" cy="327" r="3" fill={stroke} />
        <circle cx="180" cy="327" r="3" fill={stroke} />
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

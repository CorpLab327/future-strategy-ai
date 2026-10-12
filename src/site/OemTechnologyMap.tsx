import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useT } from "./i18n";
import gankerEx from "@/assets/oem-ganker-ex.jpg.asset.json";
import gankerDx from "@/assets/oem-ganker-dx.jpg.asset.json";
import geio from "@/assets/oem-geio.jpg.asset.json";

/** Realistic mechanical humanoid line art — modeled on the reference slide robot. */
function HumanoidVector({ activePart }: { activePart: number | null }) {
  const partClass = (part: number) =>
    `oem-bot-part ${activePart === null ? "" : activePart === part ? "oem-bot-part-active" : "oem-bot-part-dim"}`;
  const stroke = "hsl(var(--primary))";
  return (
    <svg viewBox="0 0 320 440" className="h-full w-full" role="img" aria-label="Humanoid robot technology illustration">
      <defs>
        <linearGradient id="oemBotBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="hsl(var(--primary) / 0.12)" />
          <stop offset="100%" stopColor="hsl(var(--primary) / 0.03)" />
        </linearGradient>
      </defs>
      {/* backdrop rings */}
      <g fill="none" stroke={stroke} opacity="0.14">
        <circle cx="160" cy="236" r="150" strokeWidth="1" strokeDasharray="3 7" />
        <circle cx="160" cy="236" r="112" strokeWidth="1" strokeDasharray="1 6" />
      </g>
      {/* head — vision & voice AI (module 0): dome head, visor slit, ear pods, antenna */}
      <g className={partClass(0)}>
        <path d="M134 80 V62 Q134 38 160 38 Q186 38 186 62 V80 Q186 90 176 90 H144 Q134 90 134 80 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <rect x="122" y="58" width="10" height="18" rx="3" fill="none" stroke={stroke} strokeWidth="1.5" />
        <rect x="188" y="58" width="10" height="18" rx="3" fill="none" stroke={stroke} strokeWidth="1.5" />
        <path d="M144 66 H176" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
        <path d="M148 76 H172" stroke={stroke} strokeWidth="1" opacity="0.45" />
        <line x1="160" y1="38" x2="160" y2="26" stroke={stroke} strokeWidth="1.5" />
        <circle cx="160" cy="24" r="2.5" fill={stroke} />
      </g>
      {/* torso — battery systems (module 3): neck, chest plate with reactor core, abdomen slats, pelvis */}
      <g className={partClass(3)}>
        <rect x="150" y="90" width="20" height="14" rx="2" fill="none" stroke={stroke} strokeWidth="1.5" />
        <path d="M118 112 H202 V164 L190 198 H130 L118 164 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M112 116 Q160 102 208 116" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M140 112 L150 130 H170 L180 112" fill="none" stroke={stroke} strokeWidth="1" opacity="0.6" />
        <path d="M160 124 L179 135 V157 L160 168 L141 157 V135 Z" fill="none" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M160 133 L171 140 V153 L160 160 L149 153 V140 Z" fill={stroke} opacity="0.25" />
        <circle cx="160" cy="146" r="4" fill={stroke} />
        <rect x="132" y="176" width="56" height="10" rx="5" fill="none" stroke={stroke} strokeWidth="1.5" />
        <rect x="136" y="190" width="48" height="10" rx="5" fill="none" stroke={stroke} strokeWidth="1.5" />
        <rect x="140" y="204" width="40" height="10" rx="5" fill="none" stroke={stroke} strokeWidth="1.5" />
        <path d="M128 222 H192 L182 244 H138 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M150 222 H170 L166 238 H154 Z" fill="none" stroke={stroke} strokeWidth="1" opacity="0.6" />
      </g>
      {/* arms — exoskeleton control (module 1): tapered upper arms, forearms, articulated hands */}
      <g className={partClass(1)}>
        <path d="M112 114 L104 122 L96 174 L110 178 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M208 114 L216 122 L224 174 L210 178 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M108 184 L94 180 L88 232 L104 236 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M212 184 L226 180 L232 232 L216 236 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M98 140 H106 M222 140 H214 M96 206 H106 M224 206 H214" stroke={stroke} strokeWidth="1" opacity="0.5" />
        <path d="M86 242 H106 L104 264 H88 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M234 242 H214 L216 264 H232 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M92 264 V274 M97 264 V276 M102 264 V274 M228 264 V274 M223 264 V276 M218 264 V274" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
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
        <path d="M136 322 L152 322 L149 392 L139 392 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M168 322 L184 322 L181 392 L171 392 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M136 346 H152 M168 346 H184 M136 368 H152 M168 368 H184" stroke={stroke} strokeWidth="1" opacity="0.5" />
        <path d="M133 396 H153 L157 424 H127 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M167 396 H187 L193 424 H163 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M131 414 H157 M163 414 H189" stroke={stroke} strokeWidth="1" opacity="0.5" />
      </g>
      {/* link waves — millisecond link (module 4): signal arcs */}
      <g className={partClass(4)}>
        <path d="M116 52 Q102 68 116 84" fill="none" stroke={stroke} strokeWidth="1.75" strokeLinecap="round" />
        <path d="M104 42 Q84 68 104 94" fill="none" stroke={stroke} strokeWidth="1.75" strokeLinecap="round" opacity="0.7" />
        <path d="M204 52 Q218 68 204 84" fill="none" stroke={stroke} strokeWidth="1.75" strokeLinecap="round" />
        <path d="M216 42 Q236 68 216 94" fill="none" stroke={stroke} strokeWidth="1.75" strokeLinecap="round" opacity="0.7" />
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

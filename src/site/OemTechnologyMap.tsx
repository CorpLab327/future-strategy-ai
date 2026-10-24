import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useT } from "./i18n";
import robotControlVideo from "@/assets/oem/oem-robot-control.mp4.asset.json";
import communicationVideo from "@/assets/oem/oem-communication.mp4.asset.json";
import jointsImage from "@/assets/oem/oem-integrated-joints.jpg.asset.json";
import skeletonImage from "@/assets/oem/oem-skeletal-structure.jpg.asset.json";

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
      {/* Robot control */}
      <g className={partClass(0)}>
        <path d="M130 65 V45 C130 25 143 18 160 18 C178 18 190 28 190 47 V67 L178 78 L164 82 L143 78 Z" fill="none" stroke={stroke} strokeWidth="1.25" strokeLinejoin="round" />
        <path d="M130 46 L157 51 L183 47" fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M126 44 H134 V63 H126 Z M190 44 H195 V62 H190" fill="none" stroke={stroke} strokeWidth="1.25" />
        <circle cx="130" cy="49" r="11" fill="none" stroke={stroke} strokeWidth=".8" opacity=".6" />
        <circle cx="130" cy="49" r="3.5" fill={stroke} />
      </g>
      {/* Skeletal structure */}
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
      {/* Robot control: articulated arms */}
      <g className={partClass(0)}>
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
      {/* Integrated joints */}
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
      {/* Skeletal structure: legs */}
      <g className={partClass(3)}>
        <path d="M136 250 L152 250 L150 314 L138 314 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M168 250 L184 250 L182 314 L170 314 Z" fill="url(#oemBotBody)" stroke={stroke} strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M139 268 H149 M171 268 H181 M139 294 H149 M171 294 H181" stroke={stroke} strokeWidth="1" opacity="0.5" />
        <path d="M131 336 H151 L149 420 L144 433 H139 L134 422 Z M170 336 H190 L187 422 L182 433 H177 L172 420 Z" fill="none" stroke={stroke} strokeWidth="1.25" />
        <path d="M141 347 V411 M180 347 V411 M134 359 H139 M134 367 H139 M134 375 H139 M183 359 H188 M183 367 H188 M183 375 H188" fill="none" stroke={stroke} strokeWidth="1" />
        <circle cx="141" cy="439" r="4" fill="none" stroke={stroke} strokeWidth="1" />
        <circle cx="180" cy="439" r="4" fill="none" stroke={stroke} strokeWidth="1" />
        <path d="M127 446 H151 L155 460 L123 462 Z M168 446 H191 L196 462 L164 460 Z" fill="none" stroke={stroke} strokeWidth="1.25" />
      </g>
      {/* Communication */}
      <g className={partClass(1)}>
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
  const [selected, setSelected] = useState<number>(0);
  const [hovered, setHovered] = useState(false);
  const modules: { name: string; media: { type: "video" | "image"; src: string; focus?: string } }[] = [
    { name: t("Robot control", "機器人控制"), media: { type: "video", src: robotControlVideo.url, focus: "center 78%" } },
    { name: t("Communication", "通訊"), media: { type: "video", src: communicationVideo.url } },
    { name: t("Integrated joints", "一體化關節"), media: { type: "image", src: jointsImage.url } },
    { name: t("Skeletal structure", "骨架結構"), media: { type: "image", src: skeletonImage.url } },
  ];
  const active = modules[selected];
  return (
    <div>
      <div className="oem-tech-map" onMouseLeave={() => { setSelected(0); setHovered(false); }} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) { setSelected(0); setHovered(false); } }}>
        <svg className="oem-tech-lines text-primary" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
            <path d="M280 300 H345 L480 220 M280 700 H345 L480 720 M720 300 H655 L545 550 M720 700 H655 L520 340" />
          </g>
          <g fill="currentColor">{[[480,220],[480,720],[545,550],[520,340]].map(([cx,cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" />)}</g>
        </svg>
        <figure className={`oem-tech-robot ${hovered ? "oem-tech-robot-split" : ""}`}>
          <HumanoidVector activePart={hovered ? selected : null} />
        </figure>
        <figure key={active.media.src} className={`oem-tech-showcase overflow-hidden rounded-xl border border-primary/30 bg-background shadow-lg ${hovered ? "oem-tech-showcase-hover" : ""}`}>
          {active.media.type === "video" ? (
            <video src={active.media.src} className="h-full w-full object-cover" style={{ objectPosition: active.media.focus ?? "center" }} autoPlay muted loop playsInline preload="auto" aria-label={active.name} />
          ) : (
            <img src={active.media.src} alt={active.name} className="h-full w-full object-contain" />
          )}
        </figure>
        {modules.map(({ name }, i) => (
          <Button key={name} variant="ghost" aria-pressed={selected === i} onMouseEnter={() => { setSelected(i); setHovered(true); }} onFocus={() => { setSelected(i); setHovered(true); }} onClick={() => { setSelected(i); setHovered(true); }} className={`oem-tech-node oem-tech-node-${i} h-auto justify-start gap-3 whitespace-normal rounded-none border px-4 py-5 text-left hover:bg-primary/5 hover:text-primary ${selected === i ? "border-primary bg-primary/5 text-primary" : "border-border bg-background text-foreground"}`}>
            <span className="shrink-0 font-mono text-xs text-primary">0{i + 1}</span>
            <span className="oem-tech-node-label font-display">{name}</span>
          </Button>
        ))}
      </div>
      <p className="mt-6 text-center text-sm font-medium text-primary">{t("The whole robot. Or just one module.", "整部機械人，或只需一個模組。")}</p>
    </div>
  );
}

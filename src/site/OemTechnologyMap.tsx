import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useT } from "./i18n";
import humanoid from "@/assets/oem-humanoid.png";
import gankerEx from "@/assets/oem-ganker-ex.jpg.asset.json";
import gankerDx from "@/assets/oem-ganker-dx.jpg.asset.json";
import geio from "@/assets/oem-geio.jpg.asset.json";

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
  return (
    <div>
      <div className="oem-tech-map" onMouseLeave={() => setSelected(null)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setSelected(null); }}>
        <svg className="oem-tech-lines text-primary" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
            <path d="M280 180 H345 L480 220 M280 500 H345 L455 550 M280 820 H345 L480 720 M720 180 H655 L520 340 M720 500 H655 L545 550 M720 820 H655 L520 720" />
          </g>
          <g fill="currentColor">{[[480,220],[455,550],[480,720],[520,340],[545,550],[520,720]].map(([cx,cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" />)}</g>
        </svg>
        <figure className="oem-tech-robot">
          <img src={humanoid} alt={t("Humanoid robot technology illustration", "人形機械人技術示意圖")} loading="lazy" width={768} height={1024} className={`h-full w-full object-contain transition-opacity duration-200 ${showMedia ? "opacity-0" : "opacity-100"}`} />
        </figure>
        {showMedia && <figure className="oem-tech-showcase bg-background" aria-live="polite">
          <img key={active.media} src={active.media} alt={active.example} onError={() => setFailedMedia((failed) => [...failed, active.media])} className="h-full w-full object-contain" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-background/95 py-2 text-center font-mono text-[10px] text-muted-foreground">{active.example}</figcaption>
        </figure>}
        {modules.map(({ name }, i) => (
          <Button key={name} variant="ghost" aria-pressed={selected === i} onMouseEnter={() => setSelected(i)} onFocus={() => setSelected(i)} onClick={() => setSelected(i)} className={`oem-tech-node oem-tech-node-${i} h-auto justify-start gap-3 whitespace-normal rounded-none border px-4 py-5 text-left hover:bg-primary/5 hover:text-primary ${selected === i ? "border-primary bg-primary/5 text-primary" : "border-border bg-background text-foreground"}`}>
            <span className="shrink-0 font-mono text-xs text-primary">0{i + 1}</span>
            <span className="oem-tech-node-label font-display">{name}</span>
          </Button>
        ))}
      </div>
      <p className="mt-6 text-center text-sm font-medium text-primary">{t("The whole robot. Or just one module.", "整部機械人，或只需一個模組。")}</p>
    </div>
  );
}
import { useEffect, useRef, useState } from "react";
import { useT } from "./i18n";
import sketch from "@/assets/oem/oem-skeletal-structure.jpg.asset.json";
import control from "@/assets/oem/prototype-motion-demo.mp4.asset.json";
import joints from "@/assets/oem/oem-integrated-joints.jpg.asset.json";
import factory1 from "@/assets/oem/factory-p1661.jpg.asset.json";
import factory2 from "@/assets/oem/factory-p1553.jpg.asset.json";
import factory3 from "@/assets/oem/factory-assembly-rows.jpg.asset.json";
import factory4 from "@/assets/oem/factory-testing-line.jpg.asset.json";
import market from "@/assets/robot-bay.jpg.asset.json";
import marketVideo from "@/assets/oem/market-launch.mp4.asset.json";
import marketPoster from "@/assets/oem/market-launch-poster.jpg.asset.json";

export const storyShareImage = factory1.url;

export function StoryRobotArt({ hero = false }: { hero?: boolean }) {
  const t = useT();
  return <svg viewBox="0 0 600 600" role="img" aria-label={t("A robot taking shape from a spark", "由靈光逐漸成形的機械人")} className={`story-robot-art ${hero ? "story-robot-art-hero" : ""}`}>
    <g className="story-construction" fill="none" stroke="currentColor" strokeWidth="1">
      <circle cx="300" cy="300" r="220" /><circle cx="300" cy="300" r="180" strokeDasharray="4 12" />
      <path d="M300 55V545 M75 300H525 M92 125H132 M112 105V145 M468 455H508 M488 435V475" />
    </g>
    <g className="story-robot-outline" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path pathLength="1" d="M272 155L280 124H320L329 155L318 178H282Z M281 150L300 156L320 150 M288 179V196H312V179 M230 199L269 190H331L370 199L353 250L321 271H279L246 250Z M267 212H333L324 241H276Z M282 279H318L330 314H270Z M265 324H335L347 353H253Z M257 364H285L280 441H244Z M315 364H343L357 441H320Z M240 462H282L280 504H221L230 484Z M318 462H360L370 484L379 504H320Z M183 187L226 174L241 213L220 241L178 221Z M374 174L417 187L422 221L380 241L359 213Z M184 243H219L222 291L200 305L174 289Z M381 243H416L426 289L400 305L378 291Z M170 317H204L212 359L183 375L159 354Z M396 317H430L441 354L417 375L388 359Z" />
      <g className="story-joint-rings">{[[204,226],[396,226],[197,305],[403,305],[262,453],[338,453]].map(([cx,cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="12" />)}</g>
    </g>
    {!hero && <g className="story-spark" stroke="currentColor" fill="none" strokeWidth="2.5" strokeLinecap="round">
      <path d="M277 235C249 207 263 169 300 169C337 169 351 207 323 235L319 258H281Z M284 267H316 M290 277H310 M300 145V132 M252 158L243 149 M348 158L357 149 M239 194H224 M361 194H376" />
    </g>}
    <g className="story-pencil-strokes" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M180 524Q274 514 413 525 M225 541L364 538 M176 489L218 440" /></g>
  </svg>;
}

function Prototype({ still, active }: { still: boolean; active: boolean }) {
  const t = useT();
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (active && !still) video.play().catch(() => setFailed(true));
    else video.pause();
  }, [active, still]);
  return <div className="story-prototype">
    <img src={joints.url} alt={t("Exploded drawing of an integrated robot joint", "機械人一體化關節分解圖")} loading="lazy" />
    {!still && !failed && <video ref={ref} src={control.url} poster={joints.url} muted loop playsInline preload="metadata" onError={() => setFailed(true)} aria-label={t("A working prototype responding to its controller", "可運作原型回應控制器的動作")} />}
  </div>;
}

function Market({ still, active }: { still: boolean; active: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (active && !still) video.play().catch(() => setFailed(true));
    else video.pause();
  }, [active, still]);
  return <div className="story-market">
    <img src={market.url} alt={t("Completed robots at an installed retail venue", "完成的機械人於零售場地運作")} loading="lazy" />
    {!still && !failed && <video ref={ref} src={marketVideo.url} poster={marketPoster.url} muted loop playsInline preload="metadata" onError={() => setFailed(true)} aria-label={t("A completed robot emerging at a city showcase", "完成的機械人於城市場景亮相")} />}
  </div>;
}

export function RobotsStoryVisual({ stage, still, active = true }: { stage: number; still: boolean; active?: boolean }) {
  const t = useT();
  const callouts = [t("Integrated joint", "一體化關節"), t("Skeletal frame", "骨架結構"), t("Control core", "控制核心"), t("Wireless link", "無線通訊")];
  return <figure className={`story-visual story-visual-${stage} ${still ? "story-still" : ""}`}>
    {stage === 0 && <StoryRobotArt />}
    {stage === 1 && <div className="story-sketch">
      <img src={sketch.url} alt={t("Robot design studies showing its frame, proportions and articulated joints", "機械人設計草圖，展示骨架、比例及活動關節")} loading="lazy" />
      <div className="story-callouts">{callouts.map((label, i) => <span key={label} className={`story-callout story-callout-${i}`}>{label}<i aria-hidden="true" /></span>)}</div>
    </div>}
    {stage === 2 && <Prototype still={still} active={active} />}
    {stage === 3 && <div className="story-factory-mosaic">{[factory1, factory2, factory3, factory4].map((asset, i) => <img key={asset.asset_id} src={asset.url} alt={t(["Robot production and assembly facility", "Production team at the assembly line", "Shelves of robot units awaiting assembly and testing", "Worker testing robot assemblies at the production bench"][i], ["機械人生產及組裝設施", "組裝線上的生產團隊", "擱架上待組裝及測試的機械人機身", "員工於生產工作台測試機械人組裝"][i])} loading="lazy" />)}</div>}
    {stage === 4 && <img className="story-market-photo" src={market.url} alt={t("Completed robots at an installed retail venue", "完成的機械人於零售場地運作")} loading="lazy" />}
    <figcaption><span>0{stage + 1}</span>{t(["The idea", "The sketch", "The prototype", "Mass production", "In the market"][stage], ["構想", "草圖", "原型", "量產", "推出市場"][stage])}</figcaption>
  </figure>;
}
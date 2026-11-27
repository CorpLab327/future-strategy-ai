import { useT } from "./i18n";
import robotControlVideo from "@/assets/oem/oem-robot-control.mp4.asset.json";
import communicationVideo from "@/assets/oem/oem-communication.mp4.asset.json";
import robotControlStill from "@/assets/oem/oem-robot-control-still.jpg.asset.json";
import communicationStill from "@/assets/oem/oem-communication-still.jpg.asset.json";
import jointsImageUrl from "@/assets/oem/oem-integrated-joints-43.jpg";
import skeletonImageUrl from "@/assets/oem/oem-skeletal-structure-exploded.jpg";

/** Four core technology modules, each with its media shown directly below its name. */
export default function OemTechnologyMap() {
  const t = useT();
  const modules: { name: string; media: { type: "video" | "image"; src: string; poster?: string; focus?: string; fit?: "cover" | "contain" } }[] = [
    { name: t("Robot control", "機器人控制"), media: { type: "video", src: robotControlVideo.url, poster: robotControlStill.url, focus: "center 78%" } },
    { name: t("Communication", "通訊"), media: { type: "video", src: communicationVideo.url, poster: communicationStill.url } },
    { name: t("Integrated joints", "一體化關節"), media: { type: "image", src: jointsImageUrl } },
    { name: t("Skeletal structure", "骨架結構"), media: { type: "image", src: skeletonImageUrl } },
  ];
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {modules.map(({ name, media }, i) => (
          <figure key={name} tabIndex={0} className="group overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lg focus-within:border-primary">
            <figcaption className="flex items-center gap-3 px-5 py-4">
              <span className="shrink-0 font-mono text-xs text-primary">0{i + 1}</span>
              <span className="font-display text-lg font-bold uppercase leading-tight">{name}</span>
            </figcaption>
            <div className="aspect-[4/3] overflow-hidden border-t border-border bg-background">
              {media.type === "video" ? (
                <video src={media.src} poster={media.poster} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" style={{ objectPosition: media.focus ?? "center" }} autoPlay muted loop playsInline preload="auto" aria-label={name} />
              ) : (
                <img src={media.src} alt={name} loading="lazy" className={`h-full w-full transition-transform duration-500 ${media.fit === "contain" ? "object-contain p-2" : "object-cover"} group-hover:scale-110`} />
              )}
            </div>
          </figure>
        ))}
      </div>
      <p className="mt-6 text-center text-sm font-medium text-primary">{t("The whole robot. Or just one module.", "整部機械人，或只需一個模組。")}</p>
    </div>
  );
}

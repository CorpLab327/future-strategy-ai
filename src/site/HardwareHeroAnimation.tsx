import { motion } from "framer-motion";
import { HardwareDetails } from "./HardwareBlueprintArt";
import { HARDWARE_OUTLINES } from "./hardwareArt";
import { useT } from "./i18n";

export function HardwareHeroAnimation({ still }: { still: boolean }) {
  const t = useT();
  const paths = [HARDWARE_OUTLINES.device, HARDWARE_OUTLINES.device, HARDWARE_OUTLINES.joint, HARDWARE_OUTLINES.joint, HARDWARE_OUTLINES.wearable, HARDWARE_OUTLINES.wearable, HARDWARE_OUTLINES.device];
  return <svg viewBox="0 0 600 510" role="img" aria-label={t("Blueprint of a product taking shape, from concept sketch to finished hardware", "產品逐步成形的藍圖：由概念草圖到完成的硬件")} className={`hardware-hero-art ${still ? "hardware-hero-still" : ""}`}>
    <g className="hardware-construction" fill="none" stroke="currentColor" strokeWidth="1"><path d="M140 85H440 M140 355H440 M160 70V370 M420 70V370 M135 220H445 M290 45V395" strokeDasharray="5 9" /><path d="M160 70H180 M160 70V90 M420 370H400 M420 370V350" /></g>
    <motion.path fill="none" stroke="currentColor" strokeWidth="2.5" initial={false} animate={still ? { d: HARDWARE_OUTLINES.wearable, pathLength: 1 } : { d: paths, pathLength: [0.1,1,1,1,1,1,0.1] }} transition={still ? { duration: 0 } : { duration: 15, repeat: Infinity, times: [0,.2,.32,.5,.62,.85,1], ease: "easeInOut" }} />
    {(["device", "joint", "wearable"] as const).map((kind, i) => <g key={kind} className={`hardware-detail hardware-detail-${i}`} opacity={still ? (kind === "wearable" ? 1 : 0) : undefined}><HardwareDetails kind={kind} /></g>)}
    <g fill="none" stroke="currentColor" strokeWidth="1" opacity=".65"><path d="M270 220L115 210H30 M310 275L440 290H565 M290 155L440 120H565 M210 320L125 380H30 M370 220L440 365H565" /></g>
    <g fill="currentColor" className="hardware-labels"><text x="30" y="195">C01 CONTROL BOARD</text><text x="440" y="310">F01 FIRMWARE</text><text x="425" y="105">S01 SENSOR ARRAY</text><text x="30" y="400">M01 ENCLOSURE</text><text x="440" y="385">J01 JOINT</text></g>
    <text x="290" y="460" textAnchor="middle" fill="currentColor" className="hardware-labels">{t("CONCEPT → ENGINEERING → HARDWARE", "概念 → 工程 → 硬件")}</text>
  </svg>;
}
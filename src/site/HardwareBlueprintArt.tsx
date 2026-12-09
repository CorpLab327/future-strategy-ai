import { HARDWARE_OUTLINES } from "./hardwareArt";

export function HardwareDetails({ kind }: { kind: "device" | "joint" | "wearable" | "board" }) {
  return <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {kind === "device" && <><path d="M200 115H380V325H200Z M220 205H355V295H220Z M247 227H295V270H247Z M247 240H227V220H212 M295 250H338V300 M270 270V310H310 M310 210V185H350" /><circle cx="290" cy="155" r="24" /><circle cx="290" cy="155" r="12" /><path d="M245 175H225 M330 155H360 M250 285H270 M315 280H335" /><circle cx="220" cy="130" r="4" /><circle cx="360" cy="310" r="4" /></>}
    {kind === "joint" && <><ellipse cx="290" cy="220" rx="88" ry="92" /><ellipse cx="290" cy="220" rx="68" ry="72" /><circle cx="290" cy="220" r="43" /><circle cx="290" cy="220" r="21" /><path d="M279 198V182H301V198 M175 173H155V267H175 M405 173H425V267H405 M255 100V80H325V100 M255 340V360H325V340 M204 140L220 158 M360 282L376 300 M360 158L376 140 M204 300L220 282" />{[0,60,120,180,240,300].map(a => <circle key={a} cx={290 + 78*Math.cos(a*Math.PI/180)} cy={220 + 80*Math.sin(a*Math.PI/180)} r="4" />)}</>}
    {kind === "wearable" && <><path d="M235 140L245 60H335L345 140 M235 300L245 380H335L345 300 M215 165H365V275H215Z M385 205H398V235H385 M260 60V110 M320 60V110 M260 330V365 M320 330V365 M238 225H254L264 203L277 245L290 212H341" /><circle cx="290" cy="355" r="4" /><circle cx="290" cy="370" r="4" /><path d="M250 185H277 M303 185H332 M265 260H315" /></>}
    {kind === "board" && <><path d="M170 110H410V330H170Z M235 175H315V255H235Z M248 188H302V242H248Z M235 190H200V145H180 M235 220H190V275H175 M275 175V135H360V115 M315 195H360V155H390 M315 225H380V310 M265 255V290H350V330 M185 310H235V275 M325 275H350 M365 200H395" />{[185,395].flatMap(x => [125,315].map(y => <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />))}<path d="M200 155H218V170H200Z M335 140H352V160H335Z M340 245H360V260H340Z M210 290H227V308H210Z" /></>}
  </g>;
}

export function HardwareBlueprintArt({ kind }: { kind: "device" | "joint" | "wearable" | "board" }) {
  return <svg viewBox="120 40 340 360" aria-hidden="true" className="h-full w-full"><g fill="none" stroke="currentColor" strokeWidth="2">{kind !== "board" && <path d={HARDWARE_OUTLINES[kind]} />}<HardwareDetails kind={kind} /></g></svg>;
}
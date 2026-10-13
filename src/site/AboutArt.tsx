import { ReactNode } from "react";

const LineArt = ({ children, className = "", viewBox = "0 0 120 120" }: { children: ReactNode; className?: string; viewBox?: string }) => (
  <svg viewBox={viewBox} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">{children}</svg>
);

export const BlueprintRobot = () => (
  <LineArt viewBox="0 0 560 600" className="about-robot-art">
    <defs><pattern id="about-grid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" /></pattern></defs>
    <rect width="560" height="600" fill="url(#about-grid)" stroke="none" opacity=".08" />
    <g opacity=".25"><path d="M280 18V580" strokeDasharray="4 8" /><path d="M80 75V540M75 75H90M75 540H90M90 75H230M90 540H250" /><path d="M120 568H440M120 562V574M440 562V574" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M80 ${100 + i * 36}h${i % 3 === 0 ? 12 : 6}`} />)}<ellipse cx="280" cy="312" rx="200" ry="235" strokeDasharray="2 12" /></g>
    <g className="about-robot-turn">
      <path d="M251 58L237 75V111L249 132H311L323 111V75L309 58Z" /><path d="M243 88L255 82H305L317 88V102H243ZM261 111H299M267 134V149M293 134V149" />
      <path d="M232 146L210 167L226 250L253 272H307L334 250L350 167L328 146Z" /><path d="M245 156H315L328 180L313 224H247L232 180ZM263 178L280 168L297 178V199L280 209L263 199Z" /><path d="M251 234H309M243 248H317M256 271V315H304V271M258 284H302M258 299H302" />
      <path d="M256 313L235 335L247 361H313L325 335L304 313ZM265 322H295L303 341H257Z" />
      <circle cx="210" cy="168" r="20" /><circle cx="350" cy="168" r="20" /><circle cx="210" cy="168" r="12" /><circle cx="350" cy="168" r="12" />
      <path d="M192 182L175 244L192 256L214 247L225 189M368 182L385 244L368 256L346 247L335 189M197 195L188 234M363 195L372 234" />
      <circle cx="192" cy="264" r="15" /><circle cx="368" cy="264" r="15" /><path d="M180 279L168 333L191 342L208 285M380 279L392 333L369 342L352 285M180 294L176 323M380 294L384 323M167 333L165 365L181 379L191 370V342M393 333L395 365L379 379L369 370V342M171 345V362M178 347V369M185 347V367M389 345V362M382 347V369M375 347V367" />
      <path d="M246 361L238 414H268L277 368M314 361L322 414H292L283 368M249 375L247 400M311 375L313 400" /><circle cx="253" cy="429" r="17" /><circle cx="307" cy="429" r="17" /><circle cx="253" cy="429" r="9" /><circle cx="307" cy="429" r="9" />
      <path d="M238 445L231 506H270L268 445M322 445L329 506H290L292 445M242 457H261V488H240ZM318 457H299V488H320ZM231 506L217 529V543H274V524L270 506M329 506L343 529V543H286V524L290 506M224 530H268M336 530H292" />
      <path opacity=".4" d="M226 185H246M314 185H334M246 339H230M314 339H330M253 429H210M307 429H350" strokeDasharray="3 5" />
    </g>
  </LineArt>
);

export const ValueArt = ({ kind }: { kind: "build" | "proof" | "ip" | "whole" }) => (
  <LineArt className="about-value-icon">
    {kind === "build" && <><path d="M30 25L35 42L48 46L60 33L56 20L67 26L73 43L65 56L49 60L29 91L20 82L43 53L32 48L25 34Z" /><path d="M79 60L85 63L92 60L98 70L93 75V84L98 89L92 99L84 96L78 99L71 96L63 99L57 89L62 83V75L57 70L63 60L71 63Z" /><circle cx="78" cy="79" r="9" /></>}
    {kind === "proof" && <><path d="M60 15L104 60L60 105L16 60Z" /><path d="M39 61L54 77L83 44" /></>}
    {kind === "ip" && <><path d="M46 94V87C46 79 29 69 29 48A31 31 0 0 1 91 48C91 69 74 79 74 87V94ZM46 101H74M52 108H68" /><rect x="46" y="48" width="28" height="24" rx="3" /><path d="M51 48V41A9 9 0 0 1 69 41V48M60 58V64" /></>}
    {kind === "whole" && <path d="M19 64L14 84L34 79L61 52L46 37L19 64L34 79M46 37L52 31L67 46L61 52L77 68V89L98 100L113 89V68L92 58L77 68L98 79L113 68M98 79V100" />}
  </LineArt>
);

export const TimelineArt = ({ index }: { index: number }) => (
  <LineArt className="about-timeline-icon">
    {index === 0 ? <><path d="M42 28H78V53H42ZM50 35H70M33 63H87V88H33ZM42 88V103M78 88V103M23 67V85M97 67V85M54 53V63" /><circle cx="60" cy="76" r="7" /></> : index === 1 ? <><path d="M22 96V48L46 34V48L70 34V48H98V96ZM80 48V20H94V48M32 65H42V77H32ZM55 65H65V77H55ZM78 65H88V77H78ZM50 96V85H70V96" /></> : <><path d="M60 24V52M60 52L28 73M60 52L92 73" /><path d="M44 12H76V32H44ZM12 74H44V100H12ZM76 74H108V100H76ZM20 83H36M84 83H100" /><circle cx="60" cy="52" r="7" /></>}
  </LineArt>
);

export const MissionArt = () => (
  <LineArt viewBox="0 0 360 160" className="about-card-art">
    <g opacity=".22"><path d="M30 140H330M60 20V140" strokeDasharray="3 7" /><circle cx="180" cy="80" r="62" strokeDasharray="2 8" /></g>
    <path className="about-sketch-morph" d="M166 34L160 42V56L166 63H194L200 56V42L194 34Z M163 46L169 43H191L197 46V52H163Z M168 63V70 M192 63V70 M158 72L150 80L156 108L166 116H194L204 108L210 80L202 72Z M164 78H196L201 88L195 104H165L159 88Z M172 84L180 80L188 84V94L180 98L172 94Z M166 116V138 M194 116V138 M150 84V104 M210 84V104" />
    <path className="about-pencil" d="M86 118L82 132L95 127L124 98L115 89Z M86 118L95 127M115 89L120 84L129 93L124 98" />
  </LineArt>
);

export const VisionArt = () => (
  <LineArt viewBox="0 0 360 160" className="about-card-art">
    <path d="M16 142H344M34 142V74H96V142M44 74V60H86V74M118 142V64L152 44L186 64V142M208 142V88H262V142M203 88L212 72H258L267 88M288 142V38H332V142M296 52H324M296 63H324M296 74H324" />
    {[65, 152, 235, 310].map((x, i) => <g key={x} className={`about-city-robot about-city-robot-${i}`}><circle cx={x} cy={105} r="4.5" /><path d={`M${x - 6} 113h12v11h-12z m2 11v6 m8 -6v6 m-13 -15v8 m14 -8v8`} /></g>)}
  </LineArt>
);

export const DeltaMap = ({ hub, site, hubCaption, siteCaption }: { hub: string; site: string; hubCaption: string; siteCaption: string }) => (
  <LineArt viewBox="0 0 600 320" className="about-delta-map">
    <path opacity=".3" d="M15 50L70 36L116 59L153 35L191 46L213 76L260 58L307 84L345 58L392 71L430 57L485 87L520 76L578 109M18 86L70 95L100 135L140 121L177 148L193 195L166 244L207 267L238 250L267 282L298 257L333 268L370 235L410 252L440 220L489 226L518 195L560 207L585 169M193 195L239 149L278 163L286 208L267 282M333 268L354 192L390 171L432 181L440 220M230 108L239 149M313 111L278 163M390 171L410 118M226 286L240 298L252 292M319 286L335 296L349 285" />
    <path className="about-map-link" d="M347 147Q425 156 405 238" strokeDasharray="5 7" />
    <g className="about-map-dot"><circle cx="347" cy="147" r="5" fill="currentColor" /><circle cx="347" cy="147" r="13" opacity=".25" /><circle cx="405" cy="238" r="5" fill="currentColor" /><circle cx="405" cy="238" r="13" opacity=".25" /></g>
    <g stroke="none" fill="currentColor" className="about-map-label"><text x="325" y="108" textAnchor="end">{site}</text><text x="325" y="134" textAnchor="end" className="about-map-caption">{siteCaption}</text><text x="429" y="257">{hub}</text><text x="429" y="283" className="about-map-caption">{hubCaption}</text></g>
  </LineArt>
);

export const CircuitArt = () => (
  <LineArt viewBox="0 0 1200 300" className="about-circuit-art">
    <path d="M0 70H210L270 130H430M0 100H180L250 170H370M0 245H280L350 175H440M1200 55H1030L980 105H840M1200 100H1060L980 180H850M1200 260H980L920 200H790M90 0V30L145 85M1120 300V230L1050 160" />
    {[ [430,130], [370,170], [440,175], [840,105], [850,180], [790,200] ].map(([cx,cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" />)}
  </LineArt>
);
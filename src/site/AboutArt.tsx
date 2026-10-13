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
    <path opacity=".25" d="M30 138H330M45 25V138" strokeDasharray="3 7" />
    <path className="about-sketch-morph" d="M135 35H215V65H135Z M148 47H202 M148 65V80H202V65 M132 80H218V122H132Z M151 122V148 M199 122V148 M119 88V118 M231 88V118" />
    <path className="about-pencil" d="M63 100L57 118L75 112L115 72L103 60Z M63 100L75 112M103 60L110 53L122 65L115 72" />
    <circle cx="175" cy="102" r="10" />
  </LineArt>
);

export const VisionArt = () => (
  <LineArt viewBox="0 0 360 160" className="about-card-art">
    <path d="M12 145H348M22 145V65H91V145M31 65V51H82V65M107 145V58L148 35L189 58V145M206 145V83H267V145M201 83L211 65H262L272 83M286 145V29H337V145M297 42H326M297 54H326M297 66H326" />
    {[51, 139, 232, 304].map((x, i) => <g key={x} className={`about-city-robot about-city-robot-${i}`}><path d={`M${x} 102h14v12h-14z m-3 16h20v16h-20z m4 16v7 m12 -7v7`} /><path d={`M${x + 3} 107h8`} /></g>)}
  </LineArt>
);

export const DeltaMap = ({ hk, sz, hkCaption, szCaption }: { hk: string; sz: string; hkCaption: string; szCaption: string }) => (
  <LineArt viewBox="0 0 600 320" className="about-delta-map">
    <path opacity=".3" d="M15 50L70 36L116 59L153 35L191 46L213 76L260 58L307 84L345 58L392 71L430 57L485 87L520 76L578 109M18 86L70 95L100 135L140 121L177 148L193 195L166 244L207 267L238 250L267 282L298 257L333 268L370 235L410 252L440 220L489 226L518 195L560 207L585 169M193 195L239 149L278 163L286 208L267 282M333 268L354 192L390 171L432 181L440 220M230 108L239 149M313 111L278 163M390 171L410 118M226 286L240 298L252 292M319 286L335 296L349 285" />
    <path className="about-map-link" d="M347 147Q425 156 405 238" strokeDasharray="5 7" />
    <g className="about-map-dot"><circle cx="347" cy="147" r="5" fill="currentColor" /><circle cx="347" cy="147" r="13" opacity=".25" /><circle cx="405" cy="238" r="5" fill="currentColor" /><circle cx="405" cy="238" r="13" opacity=".25" /></g>
    <g stroke="none" fill="currentColor" className="about-map-label"><text x="325" y="108" textAnchor="end">{sz}</text><text x="325" y="134" textAnchor="end" className="about-map-caption">{szCaption}</text><text x="429" y="257">{hk}</text><text x="429" y="283" className="about-map-caption">{hkCaption}</text></g>
  </LineArt>
);

export const CircuitArt = () => (
  <LineArt viewBox="0 0 1200 300" className="about-circuit-art">
    <path d="M0 70H210L270 130H430M0 100H180L250 170H370M0 245H280L350 175H440M1200 55H1030L980 105H840M1200 100H1060L980 180H850M1200 260H980L920 200H790M90 0V30L145 85M1120 300V230L1050 160" />
    {[ [430,130], [370,170], [440,175], [840,105], [850,180], [790,200] ].map(([cx,cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" />)}
  </LineArt>
);
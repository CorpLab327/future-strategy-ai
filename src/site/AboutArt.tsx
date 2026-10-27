import { ReactNode } from "react";

const LineArt = ({ children, className = "", viewBox = "0 0 120 120" }: { children: ReactNode; className?: string; viewBox?: string }) => (
  <svg viewBox={viewBox} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">{children}</svg>
);

// Shared mechanical vocabulary keeps large illustrations and small details consistent.
const Bearing = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className="about-art-spin">
    <circle r={r} className="about-art-surface" /><circle r={r * .72} /><circle r={r * .32} />
    {[0, 60, 120, 180, 240, 300].map(angle => <path key={angle} transform={`rotate(${angle})`} d={`M0 ${-r * .84}v${r * .1}`} />)}
    </g>
  </g>
);

const MechanicalRobot = () => (
  <g>
    <path className="about-art-surface" d="M253 62L240 76V113L255 129H305L320 113V76L307 62ZM231 149L211 170L229 247L253 267H307L331 247L349 170L329 149ZM252 270L246 312L237 331L248 355H312L323 331L314 312L308 270Z" />
    <path className="about-art-wash" d="M250 84L258 79H302L310 84V101L299 107H261L250 101ZM247 162H313L326 180L312 222H248L234 180ZM256 281H304V311H256Z" />
    <path d="M258 68H302M247 113L259 119H301L313 113M268 131V146M292 131V146M273 135H287M273 141H287M237 171L245 184L253 213M323 171L315 184L307 213M255 233H305M251 240H309M258 250H302M264 288H296M264 297H296M264 306H296M254 323H306L312 339H248ZM264 346H296" />
    <path className="about-art-visor" d="M273 172H287L294 183V199L280 208L266 199V183ZM276 180H284V197H276" />
    {[253, 307].map(x => <g key={x}><circle cx={x} cy="154" r="2" className="about-art-dot" /><circle cx={x} cy="255" r="2" className="about-art-dot" /><circle cx={x} cy="332" r="2" className="about-art-dot" /></g>)}
    {[false, true].map(mirrored => <g key={String(mirrored)} transform={mirrored ? "translate(560 0) scale(-1 1)" : undefined}>
      <Bearing x={213} y={174} r={22} />
      <path className="about-art-surface" d="M192 194L180 240L190 252L209 247L224 199ZM179 280L169 331L184 344L204 286ZM169 337L166 362L176 377L191 370L192 344Z" />
      <path d="M197 202L190 233L196 239L207 236L216 204M195 209L203 212M192 220L201 223M184 293L177 324L187 331L197 293M173 344L172 362L177 370M180 348L179 364L183 371M186 348L185 363M192 343L201 354L198 363" />
      <Bearing x={193} y={266} r={16} />
      <path className="about-art-surface" d="M249 357L239 411L267 416L277 361ZM237 445L230 504L268 506L270 446ZM230 505L217 529V541H275V525L268 506Z" />
      <path className="about-art-wash" d="M251 370L247 400L260 403L267 373ZM242 456H261L259 490H239Z" />
      <Bearing x={253} y={431} r={17} />
      <path d="M244 465H257M243 474H256M243 483H256M231 515L263 517M224 529H267M224 535H267M273 368L270 398" />
      <path opacity=".45" d="M215 193Q233 226 210 250M270 451L276 484L269 503" />
    </g>)}
  </g>
);

export const BlueprintRobot = () => (
  <LineArt viewBox="0 0 560 600" className="about-robot-art">
    <g className="about-art-guide"><path d="M280 30V569" strokeDasharray="3 9" /><path d="M116 64V541M109 64H123M109 541H123M125 64H223M125 541H200M216 568H344M216 562V574M344 562V574" />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M116 ${82 + i * 28}h${i % 4 === 0 ? 10 : 5}`} />)}
      <path d="M162 28H192M162 28V58M398 28H428V58M162 564V584H192M398 584H428V564" />
    </g>
    <g className="about-robot-turn"><MechanicalRobot /></g>
    <g className="about-art-secondary" strokeWidth="1.1">
      <path className="about-art-leader" d="M318 95H398L421 72M334 222H400L426 243M324 432H409L425 448" />
      <circle cx="318" cy="95" r="3" /><circle cx="334" cy="222" r="3" /><circle cx="324" cy="432" r="3" />
      <g transform="translate(458 70)"><path className="about-art-surface" d="M-24 -16L0 -26L24 -16V12L0 24L-24 12Z" /><path d="M-24 -16L0 -4L24 -16M0 -4V24M-17 -10V8L-7 13M7 0V13L17 8" /><path d="M-18 36H18M-10 42H10" /></g>
      <g transform="translate(458 273)"><Bearing x={0} y={0} r={28} /><path d="M-28 0H-39M28 0H39M0 -28V-39M0 28V39M-22 48H22M-12 54H12" /></g>
      <g transform="translate(458 478)"><ellipse rx="29" ry="12" /><path d="M-29 0V22M29 0V22M-29 22A29 12 0 0 0 29 22M-22 8V25M-14 12V30M14 12V30M22 8V25" /><ellipse rx="13" ry="5" /><path d="M-18 44H18M-10 50H10" /></g>
    </g>
  </LineArt>
);

const IsometricModule = () => (
  <g>
    <path className="about-art-wash" d="M29 65L60 48L91 65L60 83Z" /><path d="M29 65V77L60 95L91 77V65M60 83V95M38 70V78M46 75V83M74 75V83M82 70V78" />
    <path className="about-art-surface" d="M36 48L60 35L84 48V59L60 73L36 59Z" /><path d="M36 48L60 62L84 48M60 62V73" />
    <ellipse cx="60" cy="46" rx="12" ry="6" /><ellipse cx="60" cy="46" rx="5" ry="2.5" />
    <path d="M44 30L60 21L76 30L60 39ZM44 30V35M76 30V35" />
    <path className="about-art-guide" d="M60 9V20M60 97V110M15 58L25 64M95 64L105 58" strokeDasharray="2 4" />
  </g>
);

export const ValueArt = ({ kind }: { kind: "build" | "proof" | "ip" | "whole" }) => (
  <LineArt className="about-value-icon">
    {kind === "build" && <IsometricModule />}
    {kind === "proof" && <>
      <path className="about-art-wash" d="M18 91L60 69L103 91L60 113Z" /><path d="M18 91V96L60 118L103 96V91M60 113V118" />
      <path className="about-art-surface" d="M29 21L81 12L94 21V75L42 84L29 75Z" /><path d="M29 21L42 30L94 21M42 30V84M51 39L83 33M51 45L72 41" />
      <path d="M56 62L65 68L82 49M37 37V61M34 42H40M34 55H40M58 85V94M73 82V87" />
      <circle cx="22" cy="47" r="5" /><path className="about-art-guide" d="M22 52V72L36 80M101 31H110V68H101" />
    </>}
    {kind === "ip" && <>
      <path className="about-art-wash" d="M60 14L94 28V62Q94 86 60 106Q26 86 26 62V28Z" /><path d="M60 23L85 34V62Q85 80 60 95Q35 80 35 62V34Z" />
      <path className="about-art-surface" d="M45 51L62 44L79 52V72L62 80L45 72ZM45 51L62 59L79 52M62 59V80" />
      <path d="M51 49V40Q51 26 63 30Q73 33 73 45V48M57 46V40Q57 34 63 36Q67 37 67 43V46M69 61V68" />
      <path className="about-art-guide" d="M15 35V74M105 35V74M10 35H20M100 74H110" />
    </>}
    {kind === "whole" && <>
      <path className="about-art-guide" d="M60 17L101 40V82L60 105L19 82V40Z" />
      <g transform="translate(0 -13) scale(1 .85)"><IsometricModule /></g>
      <path d="M30 30L15 40V77L31 86M89 30L105 40V77L89 86M42 98L60 108L78 98" />
      {[ [15,40], [105,40], [60,108] ].map(([x,y]) => <g key={x}><circle cx={x} cy={y} r="5" className="about-art-surface" /><circle cx={x} cy={y} r="1.5" /></g>)}
    </>}
  </LineArt>
);

export const TimelineArt = ({ index }: { index: number }) => (
  <LineArt className="about-timeline-icon">
    {index === 0 ? <><g transform="translate(0 -3)"><path className="about-art-wash" d="M15 92L59 68L105 92L61 115Z" /><path d="M15 92V97L61 120L105 97V92M61 115V120" /></g><g transform="translate(4 -5) scale(.2)"><MechanicalRobot /></g><path className="about-art-guide" d="M18 18V73M13 18H23M13 73H23M96 20H107V75H96" /></> : index === 1 ? <>
      <path className="about-art-wash" d="M12 61L69 31L109 52L52 84Z" /><path className="about-art-surface" d="M12 61V87L52 108L109 78V52M52 84V108" />
      <path d="M20 63L70 38L100 53M23 54V38L40 29L57 38V46M23 38L40 47L57 38M40 47V53M68 38V16L84 8L96 14V45M68 16L80 23L96 14M80 23V43" />
      {[0,1,2,3].map(i => <path key={i} d={`M${60+i*12} ${85-i*6}v10l7 -4v-10z`} />)}
      <path d="M20 75L42 86V95L20 84ZM26 78V87M34 82V91M83 31V37M89 28V34" />
    </> : <>
      <path className="about-art-guide" d="M26 81L60 61L96 82M60 61V34" />
      {[ [60,22], [25,82], [95,82] ].map(([x,y]) => <g key={x} transform={`translate(${x} ${y})`}><path className="about-art-wash" d="M-18 -6L0 -16L18 -6L0 4Z" /><path d="M-18 -6V12L0 22L18 12V-6M0 4V22M-12 2V9L-5 13M6 4V11L12 8" /><ellipse cy="-6" rx="6" ry="3" /></g>)}
      <Bearing x={60} y={61} r={8} /><path d="M16 112H37M84 112H105" />
    </>}
  </LineArt>
);

export const MissionArt = () => (
  <LineArt viewBox="0 0 400 200" className="about-card-art">
    <g className="about-art-guide"><path d="M18 165L108 117L184 157L94 205M23 22V150M18 22H28M18 150H28" /><path d="M179 93H218M211 87L218 93L211 99" /></g>
    <g transform="translate(42 -3) scale(1.12)"><IsometricModule /></g>
    <path d="M53 136L96 113L138 136L96 159ZM53 136V145L96 169L138 145V136M96 159V169" />
    <g className="about-art-secondary"><path d="M139 46H158V76H139M137 112H164M151 107V117M53 33L40 26M37 24L25 18" /><circle cx="158" cy="76" r="3" /></g>
    <g transform="translate(192 -5) scale(.33)"><MechanicalRobot /></g>
    <path d="M247 177L283 158L319 177L283 195ZM247 177V182L283 200L319 182V177" />
    <g className="about-art-secondary"><path d="M310 28H352L369 45M320 97H351L366 82M315 151H355" /><circle cx="352" cy="28" r="3" /><circle cx="355" cy="151" r="3" /><path d="M355 52H376M355 58H369M354 106H377M354 112H368" /></g>
  </LineArt>
);

const ServiceRobot = () => (
  <g><path className="about-art-surface" d="M-10 -24Q0 -33 10 -24V-10L6 -5H-6L-10 -10ZM-12 -1L12 -1L15 24L10 32H-10L-15 24Z" /><path className="about-art-wash" d="M-7 -20H7V-13H-7ZM-8 4H8V17H-8Z" /><path d="M-16 4L-20 22M16 4L20 22M-8 25H8" /><ellipse cy="35" rx="17" ry="6" /><circle cx="-8" cy="33" r="2" /><circle cx="8" cy="33" r="2" /></g>
);

export const VisionArt = () => (
  <LineArt viewBox="0 0 400 200" className="about-card-art">
    <path className="about-art-guide" d="M10 162L136 94L391 155M32 185L173 111M189 192L283 139" />
    <g className="about-art-secondary"><path className="about-art-wash" d="M22 84L68 60L117 85L71 111Z" /><path d="M22 84V142L71 168L117 142V85M71 111V168M32 96L59 110V131L32 117ZM81 113L107 99V120L81 134ZM40 144V132L57 141V153" />
      <path d="M138 61L180 39L225 62V133L180 157L138 134ZM138 61L180 83L225 62M180 83V157M151 68V129M166 76V137M191 87L214 75M191 103L214 91M191 119L214 107M191 135L214 123" />
      <path className="about-art-wash" d="M260 58L305 35L361 63L317 86Z" /><path d="M260 58V135L317 164L361 141V63M317 86V164M270 76L308 95V120L270 102ZM328 99L350 87V129L328 141ZM281 43V31L305 19L330 32V47M281 31L305 44L330 32M305 44V57" />
    </g>
    <g transform="translate(99 153) scale(.67)"><ServiceRobot /></g>
    <g transform="translate(242 135) scale(.8)"><ServiceRobot /></g>
    <g transform="translate(333 153) scale(.58)"><ServiceRobot /></g>
    <path className="about-map-link about-art-guide" d="M112 183L156 160L219 177L272 149" strokeDasharray="3 6" />
  </LineArt>
);

export const DeltaMap = ({ hub, site, hubCaption, siteCaption }: { hub: string; site: string; hubCaption: string; siteCaption: string }) => (
  <LineArt viewBox="0 0 600 360" className="about-delta-map">
    <g className="about-art-guide"><path d="M28 242L157 175L282 241L153 311ZM337 241L461 175L582 240L458 307Z" /><path d="M153 311V321M458 307V317" /></g>
    <g transform="translate(53 52)">
      <path className="about-art-wash" d="M0 107L105 51L195 99L90 156Z" /><path className="about-art-surface" d="M0 107V170L90 218L195 161V99M90 156V218" />
      <path d="M12 109L105 61L180 100M14 119L75 152V187L14 155ZM99 167L181 122V147L99 192M31 129V164M49 139V174M67 148V183" />
      {[0,1,2,3,4].map(i => <path key={i} d={`M${107+i*15} ${166-i*8}v12l8 -4v-12z`} />)}
      <path d="M31 90V65L52 54L73 65V78M31 65L52 76L73 65M52 76V90M103 52V24L126 12L148 24V76M103 24L126 36L148 24M126 36V65M155 111L176 100V104L155 115Z" />
      <g transform="translate(129 111)"><ellipse rx="10" ry="5" /><path d="M-10 0V10M10 0V10M-10 10A10 5 0 0 0 10 10" /><ellipse rx="4" ry="2" /></g>
    </g>
    <path className="about-map-link" d="M255 245L300 220L347 245" strokeDasharray="5 7" /><path className="about-art-guide" d="M258 257L300 235L343 258" />
    <g transform="translate(363 68)">
      <path className="about-art-wash" d="M0 163L93 113L191 164L98 215Z" /><path d="M0 163V169L98 221L191 170V164M98 215V221" />
      <path className="about-art-surface" d="M36 61L74 40L109 58V152L72 173L36 154ZM89 84L125 65L158 82V170L122 190L89 172Z" /><path d="M36 61L72 80L109 58M72 80V173M89 84L122 102L158 82M122 102V190M48 72V148M59 78V155M83 82L99 73M83 101L99 92M83 120L99 111M83 139L99 130M133 109L149 100M133 128L149 119M133 147L149 138M133 166L149 157" />
      <path className="about-art-surface" d="M6 123L33 108L58 121V170L31 185L6 172Z" /><path d="M6 123L31 137L58 121M31 137V185M15 135L24 140M15 148L24 153M41 143L50 138M41 157L50 152" />
    </g>
    <g stroke="none" fill="currentColor" className="about-map-label"><text x="153" y="330" textAnchor="middle">{site}</text><text x="153" y="353" textAnchor="middle" className="about-map-caption">{siteCaption}</text><text x="458" y="330" textAnchor="middle">{hub}</text><text x="458" y="353" textAnchor="middle" className="about-map-caption">{hubCaption}</text></g>
  </LineArt>
);

export const CircuitArt = () => (
  <LineArt viewBox="0 0 1200 300" className="about-circuit-art">
    {[0,1,2,3].map(i => <g key={i}><path d={`M0 ${46+i*21}H${110+i*16}L${158+i*16} ${94+i*21}H${235+i*12}M1200 ${211-i*21}H${1090-i*16}L${1042-i*16} ${163-i*21}H${965-i*12}`} /><circle cx={235+i*12} cy={94+i*21} r="3" /><circle cx={965-i*12} cy={163-i*21} r="3" /></g>)}
    <g transform="translate(74 196)"><Bearing x={0} y={0} r={25} /><path d="M-25 0H-74M25 0H86L117 31H186M0 -25V-47M0 25V68" /></g>
    <g transform="translate(1122 61)"><path d="M-28 -18H28V18H-28ZM-17 -10H17V10H-17" />{[-18,-6,6,18].map(x => <path key={x} d={`M${x} -18V-30M${x} 18V30`} />)}<path d="M-28 0H-75L-100 -25H-181M28 0H78" /></g>
  </LineArt>
);
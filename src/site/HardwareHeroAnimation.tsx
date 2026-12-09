import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  HERO_FINAL_START_SECONDS,
  HERO_INTRO_SECONDS,
  HERO_REPLAY_DURATION_MS,
  HERO_REPLAY_INTERVAL_MS,
  HERO_REPLAY_SHEET_DURATION_SECONDS,
  HERO_REPLAY_SHEETS,
  HERO_REPLAY_STEP_SECONDS,
  HERO_SKETCH_SHEETS,
  type HeroSketchKind,
} from "./heroSketchbook";
import { useT } from "./i18n";

type HeroStyle = CSSProperties & Record<`--${string}`, string>;

const HATCHING: Record<HeroSketchKind, string[]> = {
  pendant: ["M235 179L252 162 M230 198L264 164 M229 217L274 172", "M337 303L354 286 M329 322L357 294"],
  glasses: ["M174 222L191 204 M171 239L209 201 M176 251L222 205", "M352 244L387 207 M369 257L405 216"],
  ring: ["M218 205L239 184 M207 226L251 182 M207 246L267 186", "M351 293L378 266 M367 303L392 278"],
  joint: ["M211 278L229 254 M204 294L238 251 M194 310L226 274", "M338 176L352 158 M348 183L365 163"],
  hub: ["M209 224L224 209 M207 244L235 216 M208 264L240 232", "M363 296L391 269 M372 310L396 287"],
  humanoid: ["M266 183L281 168 M260 201L292 169 M260 220L305 175", "M271 302L286 287 M263 324L290 297", "M329 337L346 320 M327 355L345 337"],
  drone: ["M260 195L278 177 M252 213L293 174 M252 232L308 180", "M314 258L341 231 M326 262L348 242"],
  handheld: ["M226 155L245 136 M224 177L259 140 M224 199L274 145", "M326 300L359 270 M340 311L362 291"],
  edge: ["M188 175L211 152 M180 196L224 152 M180 217L238 159", "M363 307L389 281 M376 320L402 294"],
  quadruped: ["M228 199L249 178 M220 220L270 174 M222 239L288 179", "M349 238L376 213 M361 250L388 225"],
  sensor: ["M180 178L199 159 M171 197L211 157 M171 217L224 164", "M374 316L395 295 M387 326L408 305"],
  kiosk: ["M211 128L229 110 M207 151L242 116 M207 174L249 132", "M266 343L286 323 M287 352L310 329"],
  board: ["M148 151L169 130 M143 174L187 132 M142 197L196 143", "M381 333L410 304 M399 344L426 317"],
};

function ProductHatching({ kind }: { kind: HeroSketchKind }) {
  return <g className="hero-hatching" opacity=".42">{HATCHING[kind].map((d) => <path key={d} d={d} strokeWidth="1" />)}</g>;
}

function SketchProduct({ kind }: { kind: HeroSketchKind }) {
  return (
    <g className={`hero-product hero-product-${kind}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {kind === "pendant" && <>
        <path d="M258 116V86Q258 62 282 62H318Q342 62 342 86V116 M273 114V89Q273 78 284 78H316Q327 78 327 89V114" />
        <path d="M242 112H358L378 142V314L355 344H245L222 314V142Z" />
        <path d="M242 112L259 132H341L358 112 M222 142L242 158H358L378 142 M245 344L259 324H341L355 344" opacity=".55" />
        <g className="hero-light-ring"><circle cx="300" cy="205" r="58" /><circle cx="300" cy="205" r="43" strokeWidth="1.2" /></g>
        <g className="hero-camera-aperture"><circle cx="300" cy="205" r="25" /><circle cx="300" cy="205" r="10" /></g>
        <path d="M267 276H333 M278 291H322" strokeDasharray="1 12" strokeWidth="6" />
        <path d="M257 309H343" opacity=".45" />
        <g className="hero-pendant-led"><circle cx="300" cy="309" r="6" /><circle cx="300" cy="309" r="2" /></g>
        <path d="M222 183L199 171V209 M378 266L402 279V316 M265 345L253 365H285" opacity=".45" />
      </>}
      {kind === "glasses" && <>
        <path d="M137 185L174 169H263L291 188L319 188L347 169H436L472 185" />
        <path d="M151 190L162 263Q166 282 187 285H245Q266 282 272 260L285 202Q280 184 259 183H180Q158 183 151 190Z" />
        <path d="M449 190L438 263Q434 282 413 285H355Q334 282 328 260L315 202Q320 184 341 183H420Q442 183 449 190Z" />
        <path d="M285 203Q300 192 315 203 M173 169L148 133L112 123 M436 169L461 133L497 123" />
        <path d="M167 208Q209 193 262 205 M333 205Q386 193 433 208" opacity=".45" />
        <circle cx="432" cy="156" r="12" /><circle cx="432" cy="156" r="5" />
        <path d="M122 124L108 116V135 M487 124L501 116V135 M205 300L192 319H159 M395 300L408 319H441" opacity=".65" />
        <g className="hero-glasses-glint"><path d="M182 226L166 253 M347 222L335 246" strokeWidth="5" /></g>
      </>}
      {kind === "ring" && <>
        <ellipse cx="300" cy="229" rx="139" ry="105" transform="rotate(-18 300 229)" />
        <ellipse cx="300" cy="229" rx="91" ry="65" transform="rotate(-18 300 229)" />
        <path d="M181 160Q229 99 320 125L397 157Q439 180 438 230 M162 248Q166 306 234 331 M367 326Q421 305 438 262" opacity=".55" />
        <path d="M220 143L239 116L283 104L324 124 M381 145L405 126L431 142" />
        <rect x="252" y="102" width="97" height="46" rx="19" transform="rotate(8 300 125)" />
        <g className="hero-ring-sensors"><circle cx="276" cy="124" r="8" /><circle cx="301" cy="126" r="8" /><circle cx="326" cy="129" r="8" /></g>
        <path d="M194 207Q212 181 240 172 M360 302Q397 285 411 253 M239 316Q264 325 287 325" strokeDasharray="3 9" opacity=".65" />
        <path d="M148 184L124 170 M447 278L474 291 M246 345L235 368H205" opacity=".45" />
      </>}
      {kind === "hub" && <>
        <ellipse cx="300" cy="137" rx="116" ry="42" />
        <path d="M184 137V321C184 344 236 363 300 363C364 363 416 344 416 321V137" />
        <ellipse cx="300" cy="137" rx="91" ry="29" strokeWidth="1.2" />
        <g className="hero-light-ring"><ellipse cx="300" cy="137" rx="69" ry="18" strokeWidth="4" /></g>
        <path d="M196 305C224 326 375 326 404 305 M204 329C248 350 352 350 396 329" opacity=".45" />
        {[244, 272, 300, 328, 356].map((x) => <g key={x}><circle cx={x} cy="133" r="5" /><circle cx={x} cy="133" r="1.5" /></g>)}
        <path d="M217 201V263 M228 194V270 M239 201V263 M361 201V263 M372 194V270 M383 201V263" strokeDasharray="1 10" strokeWidth="4" opacity=".55" />
        <path d="M231 125Q205 105 197 82 M369 125Q395 105 403 82 M211 145Q174 132 158 108 M389 145Q426 132 442 108" opacity=".45" />
        <path d="M178 168L151 158V207 M423 279L451 291V326" opacity=".5" />
      </>}
      {kind === "drone" && <>
        <path d="M264 183L211 137 M336 183L389 137 M264 257L211 303 M336 257L389 303" strokeWidth="8" opacity=".8" />
        <path d="M253 169Q300 148 347 169L366 220L347 271Q300 292 253 271L234 220Z" />
        <path d="M272 180H328L344 220L328 260H272L256 220Z" strokeWidth="1.2" />
        {[[184, 116], [416, 116], [184, 324], [416, 324]].map(([x, y]) => <g key={`${x}-${y}`}>
          <ellipse cx={x} cy={y} rx="82" ry="25" /><circle cx={x} cy={y} r="14" />
          <g className="hero-drone-rotor" style={{ transformOrigin: `${x}px ${y}px` }}><path d={`M${x - 62} ${y}H${x + 62} M${x} ${y - 17}V${y + 17}`} strokeWidth="3" /></g>
        </g>)}
        <path d="M279 271L284 298H316L321 271 M286 298L278 322H322L314 298" />
        <path d="M273 322H327L338 366H262Z M273 322L284 337H316L327 322 M284 337V357H316V337" />
        <path d="M278 206H322 M300 188V244" opacity=".45" />
        <path d="M108 94L90 79 M492 94L510 79 M108 346L90 361 M492 346L510 361" opacity=".4" />
      </>}
      {kind === "joint" && <>
        <path d="M194 306L242 222L261 225" strokeWidth="28" opacity=".22" />
        <path d="M177 330L226 246" strokeWidth="18" opacity=".45" />
        <circle cx="261" cy="225" r="91" /><circle cx="261" cy="225" r="70" /><circle cx="261" cy="225" r="43" /><circle cx="261" cy="225" r="19" />
        <g className="hero-joint-moving">
          <path d="M261 225L302 186L351 111" strokeWidth="28" opacity=".22" /><path d="M328 210L377 135" strokeWidth="18" opacity=".45" />
          <circle cx="380" cy="112" r="55" /><circle cx="380" cy="112" r="35" /><circle cx="380" cy="112" r="13" />
          <path d="M420 149L450 179H488 M438 63H472V96" />
        </g>
        <path d="M205 149L186 130H157V183 M196 300L159 342H126 M314 286L343 316V354" />
        <path d="M242 180V161H280V180 M223 225H204 M299 225H318 M261 263V282" opacity=".65" />
        {[0, 60, 120, 180, 240, 300].map((angle) => <circle key={angle} cx={261 + 57 * Math.cos(angle * Math.PI / 180)} cy={225 + 57 * Math.sin(angle * Math.PI / 180)} r="4" />)}
        <path d="M125 354H177" opacity=".5" />
      </>}
      {kind === "handheld" && <>
        <rect x="207" y="69" width="186" height="303" rx="31" />
        <rect x="225" y="135" width="150" height="183" rx="9" strokeWidth="1.2" />
        <g className="hero-camera-aperture"><circle cx="260" cy="104" r="18" /><circle cx="260" cy="104" r="8" /><circle cx="309" cy="104" r="10" /></g>
        <path d="M393 139H404V190H393 M393 214H401V250H393" />
        <g className="hero-handheld-scan"><path d="M245 231H263L274 207L291 258L306 218L318 239H354" /><path d="M245 164H335 M245 181H309 M247 288H351" opacity=".55" /></g>
        <circle cx="300" cy="344" r="12" /><circle cx="300" cy="344" r="4" />
        <path d="M207 104L185 94V125 M393 297L421 311V344" opacity=".45" />
        <path d="M236 325Q225 346 235 364 M364 325Q375 346 365 364" opacity=".35" />
      </>}
      {kind === "edge" && <>
        <path d="M169 151L223 111H432L382 151Z M169 151V321L223 363V203Z" opacity=".65" />
        <rect x="223" y="151" width="159" height="212" rx="7" />
        <path d="M169 321L223 363H432L382 321 M382 151L432 111V321L382 363Z" />
        <path d="M190 158L235 126H395 M190 178L235 146H371 M190 299L207 313V340" opacity=".45" />
        <g className="hero-edge-vent">
          {[184, 205, 226, 247, 268, 289, 310].map((y) => <path key={y} d={`M398 ${y}L416 ${y - 22}`} strokeWidth="5" />)}
        </g>
        <circle cx="302" cy="229" r="61" /><circle cx="302" cy="229" r="48" strokeWidth="1.2" />
        <g className="hero-edge-fan">
          <path d="M302 181Q322 200 302 229Q275 213 302 181Z M350 229Q331 249 302 229Q319 202 350 229Z M302 277Q282 258 302 229Q329 245 302 277Z M254 229Q273 209 302 229Q285 256 254 229Z" />
          <circle cx="302" cy="229" r="11" />
        </g>
        <rect x="243" y="323" width="31" height="20" rx="2" /><rect x="285" y="323" width="31" height="20" rx="2" />
        <path d="M330 325H354V341H330Z M244 178H272 M244 192H289" opacity=".65" />
        <circle cx="352" cy="180" r="5" /><path d="M223 151L203 137 M432 321L455 337V358" opacity=".45" />
      </>}
      {kind === "sensor" && <>
        <path d="M161 137H411L439 165V331L411 359H161L133 331V165Z" />
        <path d="M161 137V165H133 M411 137V165H439 M439 331H411V359 M161 359V331H133" opacity=".55" />
        <rect x="180" y="184" width="105" height="105" rx="8" /><circle cx="232" cy="236" r="34" /><circle cx="232" cy="236" r="15" />
        <rect x="330" y="189" width="55" height="55" rx="4" /><path d="M342 217H373 M357 202V232" opacity=".6" />
        <g className="hero-sensor-radar"><path d="M332 300Q357 275 382 300 M318 314Q357 269 396 314 M304 328Q357 263 410 328" /><circle cx="357" cy="315" r="6" /></g>
        <g className="hero-board-traces"><path d="M180 204H158V178 M180 258H151V302H139 M285 211H307V166H338 M285 262H309V280H330 M385 216H413V183 M385 236H423V273" /></g>
        <g className="hero-board-signal"><path className="hero-live-trace" d="M139 302H151V258H180 M158 178V204H180 M338 166H307V211H285 M330 280H309V262H285 M413 183V216H385 M423 273V236H385" strokeWidth="3" /></g>
        <path d="M198 319H262 M197 334H239 M342 150V133 M202 151V133" opacity=".55" />
        {[161, 411].flatMap((x) => [165, 331].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="6" />))}
      </>}
      {kind === "humanoid" && <>
        <g className="hero-humanoid-head">
          <path d="M263 61Q300 43 337 61L347 91Q345 121 326 132H274Q255 121 253 91Z" />
          <path d="M265 78Q300 63 335 78L332 103Q300 115 268 103Z" strokeWidth="1.2" />
          <g className="hero-robot-eyes"><circle cx="282" cy="89" r="5" /><circle cx="318" cy="89" r="5" /></g>
          <path d="M300 51V33 M291 32H309 M278 132V148H322V132" />
        </g>
        <path d="M253 148L278 139H322L347 148L360 225L337 263H263L240 225Z" />
        <path d="M273 160H327L337 211L322 239H278L263 211Z" strokeWidth="1.2" />
        <path d="M282 177H318 M278 194H322 M300 160V238" opacity=".55" />
        <g className="hero-humanoid-arm hero-humanoid-arm-left">
          <circle cx="241" cy="166" r="22" /><circle cx="241" cy="166" r="9" />
          <path d="M224 181L194 237L205 280 M213 184L184 235L194 283" />
          <circle cx="199" cy="240" r="14" /><path d="M194 282L181 306 M204 282L213 307 M187 301L176 315 M209 302L217 315" />
        </g>
        <g className="hero-humanoid-arm hero-humanoid-arm-right">
          <circle cx="359" cy="166" r="22" /><circle cx="359" cy="166" r="9" />
          <path d="M376 181L406 237L395 280 M387 184L416 235L406 283" />
          <circle cx="401" cy="240" r="14" /><path d="M395 282L382 306 M406 282L419 305 M387 301L378 315 M414 300L426 313" />
        </g>
        <path d="M263 263L270 287H330L337 263 M270 287L257 310H343L330 287" />
        <path d="M270 305L253 353L250 382 M291 309L280 354L278 382 M330 305L347 353L350 382 M309 309L320 354L322 382" />
        <circle cx="266" cy="352" r="15" /><circle cx="334" cy="352" r="15" />
        <path d="M247 382H282L286 396H239Z M318 382H353L361 396H314Z" />
      </>}
      {kind === "quadruped" && <>
        <path d="M184 157L220 130H361L405 158L390 242L352 263H218L177 229Z" />
        <path d="M218 149H348L372 170L360 224H222L199 205Z" strokeWidth="1.2" />
        <path d="M390 165L433 135L475 151L487 196L453 223L391 213" />
        <path d="M438 153L449 126L465 151 M455 177H480" /><g className="hero-robot-eyes"><circle cx="462" cy="177" r="5" /></g>
        <path d="M184 176L145 155L122 170 M126 170L112 162" />
        <g className="hero-quadruped-leg"><path d="M219 246L189 302L176 365 M238 253L215 307L207 365" /><circle cx="202" cy="304" r="14" /><path d="M172 365H211L217 379H166Z" /></g>
        <path d="M275 258L264 314L269 369 M295 258L291 315L298 369 M264 369H302L308 382H260Z" /><circle cx="278" cy="314" r="13" />
        <path d="M344 249L373 300L383 361 M365 239L400 294L414 361 M378 361H419L426 375H376Z" /><circle cx="387" cy="298" r="14" />
        <path d="M327 253L327 306L312 356 M309 249L302 300L286 352 M282 352H316L320 365H276Z" opacity=".6" />
        <path d="M245 174H326 M260 194H343 M287 132V149" opacity=".55" />
      </>}
      {kind === "kiosk" && <>
        <path d="M221 67H383L409 95V333L383 361H221L195 333V95Z" />
        <path d="M221 67V334L246 352 M383 67V334L358 352 M195 95L221 112H383L409 95" opacity=".6" />
        <rect x="239" y="112" width="126" height="139" rx="5" />
        <circle cx="302" cy="88" r="9" /><circle cx="302" cy="88" r="3" />
        <g className="hero-kiosk-screen"><path d="M258 139H346 M258 159H323 M258 198H278L289 178L305 218L318 190H346" opacity=".65" /><rect x="253" y="275" width="98" height="35" rx="4" /><path d="M270 292H334" /></g>
        <path d="M232 361L213 389H391L372 361 M254 330H350" />
        <path d="M195 145L164 134V189 M409 254L442 266V312" opacity=".45" />
        <path d="M202 115L215 124 M391 113L403 103 M202 315L215 305" opacity=".35" />
      </>}
      {kind === "board" && <>
        <path d="M151 100H431L455 124V341L431 365H151L127 341V124Z" />
        <path d="M151 100V124H127 M431 100V124H455 M455 341H431V365 M151 365V341H127" opacity=".55" />
        <rect x="230" y="171" width="122" height="122" rx="4" /><rect x="248" y="189" width="86" height="86" rx="2" strokeWidth="1.2" />
        <text x="291" y="246" textAnchor="middle" fill="currentColor" stroke="none" fontSize="25" fontFamily="var(--font-mono)">AI</text>
        <g className="hero-board-traces"><path d="M230 190H188V144H158 M230 219H174V260H142 M230 262H194V326H158 M352 190H392V143H426 M352 219H413V253H441 M352 262H380V326H426" />
        <path d="M254 171V133H211V113 M291 171V128H328V106 M328 171V148H376 M254 293V326H219V352 M291 293V339H341V359 M328 293V314H370" opacity=".75" /></g>
        <g className="hero-board-signal"><path className="hero-live-trace" d="M158 144H188V190H230 M142 260H174V219H230 M158 326H194V262H230 M426 143H392V190H352 M441 253H413V219H352 M426 326H380V262H352" strokeWidth="3" /></g>
        {[160, 421].flatMap((x) => [133, 332].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="8" />))}
        <path d="M170 168H207V191H170Z M370 274H404V298H370Z M167 283H196V307H167Z M363 159H387V180H363Z" />
        <path d="M211 224H222 M211 239H222 M360 224H371 M360 239H371" strokeWidth="5" />
        <circle cx="291" cy="232" r="19" /><path d="M278 232H304 M291 219V245" opacity=".5" />
      </>}
      <ProductHatching kind={kind} />
    </g>
  );
}

function SheetFrame({ children, index, total = HERO_SKETCH_SHEETS.length, title, note }: { children?: ReactNode; index?: string; total?: number; title: string; note: string }) {
  return <>
    <g className="hero-sheet-construction" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M45 58H555V414H45Z M68 44V428 M532 44V428 M32 82H568 M32 391H568" strokeDasharray="5 11" />
      <path d="M91 106H509 M91 348H509 M116 83V376 M484 83V376" strokeDasharray="2 12" />
      <path d="M101 390H175 M101 383V397 M175 383V397 M480 104V152 M473 104H487 M473 152H487" />
      <path d="M103 388L111 385V391Z M173 388L165 385V391Z M480 106L477 114H483Z M480 150L477 142H483Z" fill="currentColor" stroke="none" />
      <circle cx="300" cy="230" r="176" strokeDasharray="3 14" /><path d="M300 46V420 M38 230H562" strokeDasharray="7 13" />
    </g>
    <path className="hero-sheet-edge" d="M31 28H548L570 50V438H31Z M548 28V50H570" fill="none" stroke="currentColor" strokeWidth="1" />
    <path className="hero-sheet-binding" d="M43 54V412 M50 54V412" fill="none" stroke="currentColor" strokeWidth="1" />
    {index && <text x="54" y="49" className="hero-sheet-number" fill="currentColor">{index} / {String(total).padStart(2, "0")}</text>}
    <text x="552" y="48" textAnchor="end" className="hero-sheet-note" fill="currentColor">{note}</text>
    {children}
    <text x="54" y="455" className="hero-hand-label" fill="currentColor">{title}</text>
    <path className="hero-title-underline" d="M54 466Q142 461 231 466" fill="none" stroke="currentColor" strokeWidth="1" />
  </>;
}

function FlipAccents({ variant }: { variant: number }) {
  return <g className="hero-speed-accents" fill="currentColor" stroke="currentColor" strokeLinecap="round">
    <path d={variant % 2 ? "M82 119L27 91 M92 143L18 128 M501 333L572 359 M492 354L556 390" : "M91 327L25 357 M105 350L50 391 M493 128L566 96 M505 153L579 139"} fill="none" strokeWidth="2" />
    <circle cx={variant % 2 ? 42 : 544} cy={variant % 2 ? 332 : 158} r="3" /><circle cx={variant % 2 ? 65 : 520} cy={variant % 2 ? 354 : 130} r="1.8" /><circle cx={variant % 2 ? 530 : 73} cy="92" r="2" />
  </g>;
}

function FlipSheet({ kind, index, replaySlot }: { kind: HeroSketchKind; index: number; replaySlot?: number }) {
  const t = useT();
  const sheet = HERO_SKETCH_SHEETS[index];
  const replay = replaySlot !== undefined;
  const style: HeroStyle = {
    "--sheet-delay": `${replay ? replaySlot * HERO_REPLAY_STEP_SECONDS : sheet.delay}s`,
    "--sheet-duration": `${replay ? HERO_REPLAY_SHEET_DURATION_SECONDS : sheet.duration}s`,
  };
  return (
    <svg className={`hero-flip-sheet ${replay ? "hero-replay-sheet" : ""}`} style={style} viewBox="0 0 600 510" aria-hidden="true" focusable="false" data-sheet={sheet.id}>
      <SheetFrame index={String(index + 1).padStart(2, "0")} title={t(sheet.en, sheet.zh)} note={t(sheet.noteEn, sheet.noteZh)}>
        <g className="hero-pencil-echo"><SketchProduct kind={kind} /></g>
        <g className="hero-product-lines"><SketchProduct kind={kind} /></g>
        {(index >= 6 || replay) && <FlipAccents variant={index} />}
      </SheetFrame>
    </svg>
  );
}

function FinalComposite() {
  const t = useT();
  return (
    <svg className="hero-final-sheet" viewBox="0 0 600 510" aria-hidden="true" focusable="false">
      <SheetFrame title={t("CONCEPT → ENGINEERING → HARDWARE", "概念 → 工程 → 硬件")} note={t("PHYSICAL AI PRODUCT STUDY", "物理 AI 產品構思")}>
        <g className="hero-final-lines">
          <g className="hero-final-humanoid" transform="translate(75 15) scale(.75)"><SketchProduct kind="humanoid" /></g>
          <g transform="translate(-5 45) scale(.22)"><SketchProduct kind="pendant" /></g>
          <g transform="translate(395 35) scale(.22)"><SketchProduct kind="glasses" /></g>
          <g transform="translate(5 280) scale(.28)"><SketchProduct kind="edge" /></g>
          <g transform="translate(380 300) scale(.25)"><SketchProduct kind="sensor" /></g>
        </g>
        <g className="hero-final-leaders" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M300 82L238 62H28 M344 140L470 81H558 M258 188L93 236H28 M438 375L524 325H558 M473 390L526 416H558" />
          <circle cx="300" cy="82" r="2" fill="currentColor" /><circle cx="344" cy="140" r="2" fill="currentColor" /><circle cx="258" cy="188" r="2" fill="currentColor" /><circle cx="438" cy="375" r="2" fill="currentColor" /><circle cx="473" cy="390" r="2" fill="currentColor" />
        </g>
        <g className="hero-final-labels" fill="currentColor">
          <text x="28" y="54">S01 {t("SENSOR ARRAY", "感測器陣列")}</text>
          <text x="558" y="73" textAnchor="end">J01 {t("JOINT", "關節")}</text>
          <text x="28" y="228">M01 {t("ENCLOSURE", "外殼")}</text>
          <text x="558" y="317" textAnchor="end">C01 {t("CONTROL BOARD", "控制電路板")}</text>
          <text x="558" y="408" textAnchor="end">F01 {t("FIRMWARE", "韌體")}</text>
        </g>
      </SheetFrame>
    </svg>
  );
}

export function HardwareHeroAnimation({ still }: { still: boolean }) {
  const t = useT();
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const [replay, setReplay] = useState(false);
  const [hasReplayed, setHasReplayed] = useState(false);
  const style: HeroStyle = {
    "--hero-final-start": `${HERO_FINAL_START_SECONDS}s`,
    "--hero-intro": `${HERO_INTRO_SECONDS}s`,
    "--hero-parallax-x": "0px",
    "--hero-parallax-y": "0px",
  };

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    let onscreen = true;
    const update = () => setActive(onscreen && !document.hidden);
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => {
      onscreen = entry.isIntersecting;
      update();
    }, { threshold: 0.03 });
    observer?.observe(node);
    document.addEventListener("visibilitychange", update);
    update();
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    if (still || !active) {
      setReplay(false);
      return;
    }
    let startTimer = 0;
    let endTimer = 0;
    const schedule = () => {
      startTimer = window.setTimeout(() => {
        setHasReplayed(true);
        setReplay(true);
        endTimer = window.setTimeout(() => {
          setReplay(false);
          schedule();
        }, HERO_REPLAY_DURATION_MS);
      }, HERO_REPLAY_INTERVAL_MS);
    };
    schedule();
    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(endTimer);
    };
  }, [active, still]);

  useEffect(() => {
    const node = rootRef.current;
    const finePointer = window.matchMedia("(pointer: fine) and (min-width: 1024px)");
    if (!node || still || !active || !finePointer.matches) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    const paint = () => {
      node.style.setProperty("--hero-parallax-x", `${x}px`);
      node.style.setProperty("--hero-parallax-y", `${y}px`);
      frame = 0;
    };
    const onPointer = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      x = Math.max(-4, Math.min(4, ((event.clientX - rect.left) / rect.width - 0.5) * 7));
      y = Math.max(-3, Math.min(3, ((event.clientY - rect.top) / rect.height - 0.5) * 5));
      if (!frame) frame = window.requestAnimationFrame(paint);
    };
    const reset = () => {
      x = 0;
      y = 0;
      if (!frame) frame = window.requestAnimationFrame(paint);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("mouseleave", reset);
    return () => {
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("mouseleave", reset);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [active, still]);

  return (
    <div
      ref={rootRef}
      className={`hardware-hero-art hero-sketchbook ${still ? "hardware-hero-still" : ""} ${!active ? "hero-sketchbook-paused" : ""} ${hasReplayed ? "hero-sketchbook-has-replayed" : ""} ${replay ? "hero-sketchbook-is-replaying" : ""}`}
      style={style}
      role="img"
      aria-label={t(
        "Animated sketches of robots and physical AI hardware, from wearables and smart glasses to edge AI devices and circuit boards, taking shape from concept to hardware",
        "機械人及物理 AI 硬件的動態草圖，從穿戴式裝置、智能眼鏡到邊緣 AI 裝置及電路板，呈現由概念到硬件的成形過程",
      )}
      data-animation-state={still ? "still" : active ? replay ? "replay" : "playing" : "paused"}
    >
      <div className="hero-sketch-parallax">
        <div className="hero-sketch-camera">
          {!still && HERO_SKETCH_SHEETS.map((sheet, index) => <FlipSheet key={sheet.id} kind={sheet.id} index={index} />)}
          {replay && HERO_REPLAY_SHEETS.map((kind, replaySlot) => <FlipSheet key={`replay-${kind}`} kind={kind} index={HERO_SKETCH_SHEETS.findIndex((sheet) => sheet.id === kind)} replaySlot={replaySlot} />)}
          <FinalComposite />
        </div>
      </div>
    </div>
  );
}

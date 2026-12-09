import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  HERO_FINAL_START_SECONDS,
  HERO_INTRO_SECONDS,
  HERO_REPLAY_DURATION_MS,
  HERO_REPLAY_INTERVAL_MS,
  HERO_REPLAY_SHEETS,
  HERO_SKETCH_SHEETS,
  type HeroSketchKind,
} from "./heroSketchbook";
import { useT } from "./i18n";

type HeroStyle = CSSProperties & Record<`--${string}`, string>;

const HATCHING: Record<HeroSketchKind, string[]> = {
  wearable: ["M248 91L266 75 M246 105L275 80 M244 120L279 89", "M318 318L332 306 M315 332L333 318 M312 347L333 330"],
  companion: ["M247 270L260 257 M244 286L275 256 M244 301L286 260", "M337 323L356 304 M324 338L357 315"],
  glasses: ["M174 222L191 204 M171 239L209 201 M176 251L222 205", "M352 244L387 207 M369 257L405 216"],
  joint: ["M211 278L229 254 M204 294L238 251 M194 310L226 274", "M338 176L352 158 M348 183L365 163"],
  speaker: ["M209 224L224 209 M207 244L235 216 M208 264L240 232", "M363 296L391 269 M372 310L396 287"],
  humanoid: ["M266 183L281 168 M260 201L292 169 M260 220L305 175", "M271 302L286 287 M263 324L290 297", "M329 337L346 320 M327 355L345 337"],
  drone: ["M260 195L278 177 M252 213L293 174 M252 232L308 180", "M314 258L341 231 M326 262L348 242"],
  handheld: ["M226 155L245 136 M224 177L259 140 M224 199L274 145", "M326 300L359 270 M340 311L362 291"],
  quadruped: ["M228 199L249 178 M220 220L270 174 M222 239L288 179", "M349 238L376 213 M361 250L388 225"],
  kiosk: ["M211 128L229 110 M207 151L242 116 M207 174L249 132", "M266 343L286 323 M287 352L310 329"],
  board: ["M148 151L169 130 M143 174L187 132 M142 197L196 143", "M381 333L410 304 M399 344L426 317"],
};

function ProductHatching({ kind }: { kind: HeroSketchKind }) {
  return <g className="hero-hatching" opacity=".42">{HATCHING[kind].map((d) => <path key={d} d={d} strokeWidth="1" />)}</g>;
}

function SketchProduct({ kind }: { kind: HeroSketchKind }) {
  return (
    <g className={`hero-product hero-product-${kind}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {kind === "wearable" && <>
        <path d="M244 148L255 68Q290 52 325 68L337 148 M244 292L255 372Q290 388 325 372L337 292" />
        <path d="M258 76L267 139 M322 76L314 139 M267 301L258 364 M314 301L322 364" opacity=".55" />
        <rect x="213" y="137" width="154" height="166" rx="37" />
        <g className="hero-wearable-screen"><rect x="228" y="151" width="124" height="137" rx="26" strokeWidth="1.2" /></g>
        <path d="M367 190H382V226H367 M367 243H375V260H367" />
        <g className="hero-wearable-tick"><path d="M243 224H262L273 199L288 249L301 213H338" /><path d="M253 174H282 M300 174H327 M269 270H314" opacity=".6" /></g>
        <circle cx="290" cy="350" r="4" /><circle cx="290" cy="365" r="3" />
        <path d="M202 157L185 142 M202 280L182 294 M385 164L405 151" opacity=".45" />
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
      {kind === "speaker" && <>
        <ellipse cx="300" cy="137" rx="116" ry="42" />
        <path d="M184 137V321C184 344 236 363 300 363C364 363 416 344 416 321V137" />
        <ellipse cx="300" cy="137" rx="91" ry="29" strokeWidth="1.2" />
        <g className="hero-speaker-ring"><ellipse cx="300" cy="137" rx="69" ry="18" strokeWidth="4" /></g>
        <path d="M196 305C224 326 375 326 404 305 M204 329C248 350 352 350 396 329" opacity=".45" />
        <circle cx="300" cy="134" r="5" /><path d="M267 132H251 M349 132H333" />
        <path d="M217 201V263 M228 194V270 M239 201V263 M361 201V263 M372 194V270 M383 201V263" strokeDasharray="1 10" strokeWidth="4" opacity=".55" />
        <path d="M178 168L151 158V207 M423 279L451 291V326" opacity=".5" />
      </>}
      {kind === "companion" && <>
        <path d="M300 89V67 M289 66H311" /><circle cx="300" cy="57" r="7" />
        <rect x="208" y="87" width="184" height="126" rx="48" />
        <path d="M225 130Q300 102 375 130V166Q300 190 225 166Z" strokeWidth="1.2" />
        <g className="hero-companion-eyes"><circle cx="265" cy="145" r="9" /><circle cx="335" cy="145" r="9" /></g>
        <path d="M281 174Q300 184 319 174 M248 213L233 239H367L352 213" />
        <path d="M235 239H365V324Q365 348 341 348H259Q235 348 235 324Z" />
        <path d="M235 258L192 278L174 316 M365 258L408 278L426 316" />
        <circle cx="173" cy="322" r="13" /><circle cx="427" cy="322" r="13" />
        <path d="M272 262H328V306H272Z M283 278H317 M300 239V261" opacity=".65" />
        <path d="M256 348L245 372H278 M344 348L355 372H322" />
        <path d="M209 114L189 103 M391 114L411 103" opacity=".45" />
      </>}
      {kind === "drone" && <>
        <path d="M264 183L211 137 M336 183L389 137 M264 257L211 303 M336 257L389 303" strokeWidth="8" opacity=".8" />
        <path d="M253 169Q300 148 347 169L366 220L347 271Q300 292 253 271L234 220Z" />
        <path d="M272 180H328L344 220L328 260H272L256 220Z" strokeWidth="1.2" />
        {[[184, 116], [416, 116], [184, 324], [416, 324]].map(([x, y]) => <g key={`${x}-${y}`}>
          <ellipse cx={x} cy={y} rx="82" ry="25" /><circle cx={x} cy={y} r="14" />
          <g className="hero-drone-rotor" style={{ transformOrigin: `${x}px ${y}px` }}><path d={`M${x - 62} ${y}H${x + 62} M${x} ${y - 17}V${y + 17}`} strokeWidth="3" /></g>
        </g>)}
        <path d="M279 271L284 298H316L321 271" /><g className="hero-camera-aperture"><circle cx="300" cy="305" r="17" /><circle cx="300" cy="305" r="7" /></g>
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

function SheetFrame({ children, index, total = 11, title, note }: { children?: ReactNode; index?: string; total?: number; title: string; note: string }) {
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
    "--sheet-delay": `${replay ? replaySlot * 0.2 : sheet.delay}s`,
    "--sheet-duration": `${replay ? 0.24 : sheet.duration}s`,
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
      <SheetFrame title={t("CONCEPT → ENGINEERING → HARDWARE", "概念 → 工程 → 硬件")} note={t("ROBOT-LED PRODUCT STUDY", "機械人主導產品構思")}>
        <g className="hero-final-lines">
          <g className="hero-final-humanoid" transform="translate(114 40) scale(.62)"><SketchProduct kind="humanoid" /></g>
          <g transform="translate(8 55) scale(.25)"><SketchProduct kind="wearable" /></g>
          <g transform="translate(25 305) scale(.25)"><SketchProduct kind="speaker" /></g>
          <g transform="translate(400 310) scale(.26)"><SketchProduct kind="board" /></g>
        </g>
        <g className="hero-final-leaders" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M300 95L238 62H28 M337 143L470 81H558 M258 188L93 236H28 M476 370L524 325H558 M488 392L526 416H558" />
          <circle cx="300" cy="95" r="2" fill="currentColor" /><circle cx="337" cy="143" r="2" fill="currentColor" /><circle cx="258" cy="188" r="2" fill="currentColor" /><circle cx="476" cy="370" r="2" fill="currentColor" /><circle cx="488" cy="392" r="2" fill="currentColor" />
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
        "Animated sketches of robots and other products, from wearables and smart home devices to circuit boards, taking shape from concept to hardware",
        "機械人及其他產品的動態草圖，從穿戴式裝置、智能家居裝置到電路板，呈現由概念到硬件的成形過程",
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

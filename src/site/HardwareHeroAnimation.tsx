import type { CSSProperties, ReactNode } from "react";
import { HERO_FINAL_START_SECONDS, HERO_INTRO_SECONDS, HERO_SKETCH_SHEETS, type HeroSketchKind } from "./heroSketchbook";
import { useT } from "./i18n";

type HeroStyle = CSSProperties & Record<`--${string}`, string>;

function SketchProduct({ kind }: { kind: HeroSketchKind }) {
  return (
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {kind === "wearable" && <>
        <path d="M244 148L255 68Q290 52 325 68L337 148 M244 292L255 372Q290 388 325 372L337 292" />
        <path d="M258 76L267 139 M322 76L314 139 M267 301L258 364 M314 301L322 364" opacity=".55" />
        <rect x="213" y="137" width="154" height="166" rx="37" />
        <rect x="228" y="151" width="124" height="137" rx="26" strokeWidth="1.2" />
        <path d="M367 190H382V226H367 M367 243H375V260H367" />
        <path d="M243 224H262L273 199L288 249L301 213H338" />
        <path d="M253 174H282 M300 174H327 M269 270H314" opacity=".6" />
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
        <path d="M182 226L166 253 M347 222L335 246" strokeWidth="5" opacity=".2" />
      </>}
      {kind === "speaker" && <>
        <ellipse cx="300" cy="137" rx="116" ry="42" />
        <path d="M184 137V321C184 344 236 363 300 363C364 363 416 344 416 321V137" />
        <ellipse cx="300" cy="137" rx="91" ry="29" strokeWidth="1.2" />
        <ellipse cx="300" cy="137" rx="69" ry="18" strokeWidth="4" opacity=".75" />
        <path d="M196 305C224 326 375 326 404 305 M204 329C248 350 352 350 396 329" opacity=".45" />
        <circle cx="300" cy="134" r="5" /><path d="M267 132H251 M349 132H333" />
        <path d="M217 201V263 M228 194V270 M239 201V263 M361 201V263 M372 194V270 M383 201V263" strokeDasharray="1 10" strokeWidth="4" opacity=".55" />
        <path d="M178 168L151 158V207 M423 279L451 291V326" opacity=".5" />
      </>}
      {kind === "companion" && <>
        <path d="M300 89V67 M289 66H311" /><circle cx="300" cy="57" r="7" />
        <rect x="208" y="87" width="184" height="126" rx="48" />
        <path d="M225 130Q300 102 375 130V166Q300 190 225 166Z" strokeWidth="1.2" />
        <circle cx="265" cy="145" r="9" /><circle cx="335" cy="145" r="9" />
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
        <ellipse cx="184" cy="116" rx="82" ry="25" /><ellipse cx="416" cy="116" rx="82" ry="25" />
        <ellipse cx="184" cy="324" rx="82" ry="25" /><ellipse cx="416" cy="324" rx="82" ry="25" />
        <circle cx="184" cy="116" r="14" /><circle cx="416" cy="116" r="14" /><circle cx="184" cy="324" r="14" /><circle cx="416" cy="324" r="14" />
        <path d="M279 271L284 298H316L321 271" /><circle cx="300" cy="305" r="17" /><circle cx="300" cy="305" r="7" />
        <path d="M278 206H322 M300 188V244" opacity=".45" />
        <path d="M108 94L90 79 M492 94L510 79 M108 346L90 361 M492 346L510 361" opacity=".4" />
      </>}
      {kind === "joint" && <>
        <path d="M194 306L242 222L302 186L351 111" strokeWidth="28" opacity=".22" />
        <path d="M177 330L226 246 M328 210L377 135" strokeWidth="18" opacity=".45" />
        <circle cx="261" cy="225" r="91" /><circle cx="261" cy="225" r="70" /><circle cx="261" cy="225" r="43" /><circle cx="261" cy="225" r="19" />
        <circle cx="380" cy="112" r="55" /><circle cx="380" cy="112" r="35" /><circle cx="380" cy="112" r="13" />
        <path d="M205 149L186 130H157V183 M196 300L159 342H126 M314 286L343 316V354 M420 149L450 179H488" />
        <path d="M242 180V161H280V180 M223 225H204 M299 225H318 M261 263V282" opacity=".65" />
        {[0, 60, 120, 180, 240, 300].map((angle) => <circle key={angle} cx={261 + 57 * Math.cos(angle * Math.PI / 180)} cy={225 + 57 * Math.sin(angle * Math.PI / 180)} r="4" />)}
        <path d="M125 354H177 M438 63H472V96" opacity=".5" />
      </>}
      {kind === "handheld" && <>
        <rect x="207" y="69" width="186" height="303" rx="31" />
        <rect x="225" y="135" width="150" height="183" rx="9" strokeWidth="1.2" />
        <circle cx="260" cy="104" r="18" /><circle cx="260" cy="104" r="8" /><circle cx="309" cy="104" r="10" />
        <path d="M393 139H404V190H393 M393 214H401V250H393" />
        <path d="M245 231H263L274 207L291 258L306 218L318 239H354" />
        <path d="M245 164H335 M245 181H309 M247 288H351" opacity=".55" />
        <circle cx="300" cy="344" r="12" /><circle cx="300" cy="344" r="4" />
        <path d="M207 104L185 94V125 M393 297L421 311V344" opacity=".45" />
        <path d="M236 325Q225 346 235 364 M364 325Q375 346 365 364" opacity=".35" />
      </>}
      {kind === "kiosk" && <>
        <path d="M221 67H383L409 95V333L383 361H221L195 333V95Z" />
        <path d="M221 67V334L246 352 M383 67V334L358 352 M195 95L221 112H383L409 95" opacity=".6" />
        <rect x="239" y="112" width="126" height="139" rx="5" />
        <circle cx="302" cy="88" r="9" /><circle cx="302" cy="88" r="3" />
        <path d="M258 139H346 M258 159H323 M258 198H278L289 178L305 218L318 190H346" opacity=".65" />
        <rect x="253" y="275" width="98" height="35" rx="4" /><path d="M270 292H334" />
        <path d="M232 361L213 389H391L372 361 M254 330H350" />
        <path d="M195 145L164 134V189 M409 254L442 266V312" opacity=".45" />
        <path d="M202 115L215 124 M391 113L403 103 M202 315L215 305" opacity=".35" />
      </>}
      {kind === "board" && <>
        <path d="M151 100H431L455 124V341L431 365H151L127 341V124Z" />
        <path d="M151 100V124H127 M431 100V124H455 M455 341H431V365 M151 365V341H127" opacity=".55" />
        <rect x="230" y="171" width="122" height="122" rx="4" /><rect x="248" y="189" width="86" height="86" rx="2" strokeWidth="1.2" />
        <path d="M230 190H188V144H158 M230 219H174V260H142 M230 262H194V326H158 M352 190H392V143H426 M352 219H413V253H441 M352 262H380V326H426" />
        <path d="M254 171V133H211V113 M291 171V128H328V106 M328 171V148H376 M254 293V326H219V352 M291 293V339H341V359 M328 293V314H370" opacity=".75" />
        {[160, 421].flatMap((x) => [133, 332].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="8" />))}
        <path d="M170 168H207V191H170Z M370 274H404V298H370Z M167 283H196V307H167Z M363 159H387V180H363Z" />
        <path d="M211 224H222 M211 239H222 M360 224H371 M360 239H371" strokeWidth="5" />
        <circle cx="291" cy="232" r="19" /><path d="M278 232H304 M291 219V245" opacity=".5" />
      </>}
    </g>
  );
}

function SheetFrame({ children, index, title, note }: { children?: ReactNode; index?: string; title: string; note: string }) {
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
    {index && <text x="54" y="49" className="hero-sheet-number" fill="currentColor">{index} / 09</text>}
    <text x="552" y="48" textAnchor="end" className="hero-sheet-note" fill="currentColor">{note}</text>
    {children}
    <text x="54" y="455" className="hero-hand-label" fill="currentColor">{title}</text>
    <path className="hero-title-underline" d="M54 466Q142 461 231 466" fill="none" stroke="currentColor" strokeWidth="1" />
  </>;
}

function FlipSheet({ kind, index }: { kind: HeroSketchKind; index: number }) {
  const t = useT();
  const sheet = HERO_SKETCH_SHEETS[index];
  const style: HeroStyle = { "--sheet-delay": `${sheet.delay}s`, "--sheet-duration": `${sheet.duration}s` };
  return (
    <svg className="hero-flip-sheet" style={style} viewBox="0 0 600 510" aria-hidden="true" focusable="false" data-sheet={sheet.id}>
      <SheetFrame index={String(index + 1).padStart(2, "0")} title={t(sheet.en, sheet.zh)} note={t(sheet.noteEn, sheet.noteZh)}>
        <g className="hero-pencil-echo"><SketchProduct kind={kind} /></g>
        <g className="hero-product-lines"><SketchProduct kind={kind} /></g>
      </SheetFrame>
    </svg>
  );
}

function FinalComposite() {
  const t = useT();
  return (
    <svg className="hero-final-sheet" viewBox="0 0 600 510" aria-hidden="true" focusable="false">
      <SheetFrame title={t("CONCEPT → ENGINEERING → HARDWARE", "概念 → 工程 → 硬件")} note="">
        <g className="hero-final-lines">
          <g transform="translate(8 24) scale(.43)"><SketchProduct kind="wearable" /></g>
          <g transform="translate(314 18) scale(.43)"><SketchProduct kind="joint" /></g>
          <g transform="translate(5 224) scale(.43)"><SketchProduct kind="speaker" /></g>
          <g transform="translate(307 224) scale(.43)"><SketchProduct kind="board" /></g>
        </g>
        <g className="hero-final-leaders" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M118 89L84 68H28 M424 83L482 78H558 M110 310L67 291H28 M440 312L478 337H558 M403 364L456 402H558" />
          <circle cx="118" cy="89" r="2" fill="currentColor" /><circle cx="424" cy="83" r="2" fill="currentColor" /><circle cx="110" cy="310" r="2" fill="currentColor" /><circle cx="440" cy="312" r="2" fill="currentColor" /><circle cx="403" cy="364" r="2" fill="currentColor" />
        </g>
        <g className="hero-final-labels" fill="currentColor">
          <text x="28" y="60">S01 {t("SENSOR ARRAY", "感測器陣列")}</text>
          <text x="558" y="70" textAnchor="end">J01 {t("JOINT", "關節")}</text>
          <text x="28" y="283">M01 {t("ENCLOSURE", "外殼")}</text>
          <text x="558" y="329" textAnchor="end">C01 {t("CONTROL BOARD", "控制電路板")}</text>
          <text x="558" y="394" textAnchor="end">F01 {t("FIRMWARE", "韌體")}</text>
        </g>
      </SheetFrame>
    </svg>
  );
}

export function HardwareHeroAnimation({ still }: { still: boolean }) {
  const t = useT();
  const style: HeroStyle = {
    "--hero-final-start": `${HERO_FINAL_START_SECONDS}s`,
    "--hero-intro": `${HERO_INTRO_SECONDS}s`,
  };
  return (
    <div
      className={`hardware-hero-art hero-sketchbook ${still ? "hardware-hero-still" : ""}`}
      style={style}
      role="img"
      aria-label={t(
        "Sketches of different products, from wearables and smart home devices to robots and circuit boards, taking shape from concept to hardware",
        "不同產品的草圖，從穿戴式裝置、智能家居裝置到機械人及電路板，呈現由概念到硬件的成形過程",
      )}
    >
      <div className="hero-sketch-camera">
        {!still && HERO_SKETCH_SHEETS.map((sheet, index) => <FlipSheet key={sheet.id} kind={sheet.id} index={index} />)}
        <FinalComposite />
      </div>
    </div>
  );
}

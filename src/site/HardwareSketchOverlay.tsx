import { useEffect, useRef } from "react";

const LOOP = 12;
const FIRST_SKETCH = 3.55;
const SKETCH_STAGGER = 0.6;

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const easeOut = (value: number) => 1 - Math.pow(1 - clamp(value), 3);

function render(root: SVGSVGElement, time: number, staticFrame = false) {
  const fadeOut = 1 - clamp((time - 11) / 0.8);
  const sketches = Array.from(root.querySelectorAll<SVGGElement>("[data-sketch]"));

  sketches.forEach((sketch, index) => {
    const start = FIRST_SKETCH + index * SKETCH_STAGGER;
    const reveal = easeOut((time - start) / 0.3);
    const float = staticFrame || time < start ? 0 : Math.sin((time - start) * 0.8 + index * 1.4) * 2.5;
    sketch.style.opacity = String(reveal * fadeOut);
    sketch.style.transform = `translateY(${float.toFixed(2)}px)`;

    const lines = Array.from(sketch.querySelectorAll<SVGElement>("[data-draw]"));
    lines.forEach((line, lineIndex) => {
      const progress = easeOut((time - start - lineIndex * 0.018) / 0.9);
      line.style.strokeDasharray = "1";
      line.style.strokeDashoffset = String(1 - progress);
    });

    sketch.querySelectorAll<SVGTextElement>("[data-label]").forEach((label) => {
      label.style.opacity = String(easeOut((time - start - 0.55) / 0.4));
    });
  });
}

/** Original hardware studies orbiting the client-approved robot blueprint. */
export const HardwareSketchOverlay = ({ still = false }: { still?: boolean }) => {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (still) {
      render(root, 10.4, true);
      return;
    }

    let raf = 0;
    let start = performance.now();
    let visible = true;
    let pausedAt = 0;
    const tick = (now: number) => {
      render(root, ((now - start) / 1000) % LOOP);
      raf = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !visible) {
        start += performance.now() - pausedAt;
        raf = requestAnimationFrame(tick);
      }
      if (!entry.isIntersecting && visible) {
        pausedAt = performance.now();
        cancelAnimationFrame(raf);
      }
      visible = entry.isIntersecting;
    });

    observer.observe(root);
    render(root, 0);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [still]);

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox="0 0 1920 1080"
      preserveAspectRatio="xMaxYMid slice"
      className={`hardware-sketch-overlay h-full w-full${still ? " is-still" : ""}`}
    >
      {/* Smart glasses: camera and waveguide lens. */}
      <g data-sketch={0}>
        <path className="hardware-sketch-leader" d="M1590 252H1530V224" />
        <g transform="translate(1640 205)">
          <g className="hardware-sketch-construction">
            <path d="M-110-58H110V88H-110ZM-118 0H118M0-70V94" />
            <circle cx="0" cy="0" r="62" />
          </g>
          <g className="hardware-sketch-line">
            <path data-draw pathLength={1} d="M-86-12Q-86-24-74-24H-22Q-10-24-10-12V12Q-10 24-22 24H-62Q-82 24-86 6Z" />
            <path data-draw pathLength={1} d="M86-12Q86-24 74-24H22Q10-24 10-12V12Q10 24 22 24H62Q82 24 86 6Z" />
            <path data-draw pathLength={1} d="M-10-10Q0-18 10-10M-86-12L-108-30M86-12L108-30" />
            <path data-draw pathLength={1} d="M-75-14H-25M25-14H56L72 4H28Z" />
            <circle data-draw pathLength={1} cx="70" cy="-15" r="8" />
            <circle data-draw pathLength={1} cx="70" cy="-15" r="3" />
          </g>
          <g className="hardware-sketch-dimension">
            <path d="M-86 42V54M86 42V54M-86 48H86M-92 48L-86 45V51ZM92 48L86 45V51Z" />
          </g>
          <text data-label className="hardware-sketch-code" x="-86" y="69">CAMERA · WAVEGUIDE</text>
          <text data-label className="hardware-sketch-label" x="-86" y="91">WEARABLE AI</text>
        </g>
      </g>

      {/* Clip-on pendant: camera, microphone array and rear clip. */}
      <g data-sketch={1}>
        <path className="hardware-sketch-leader" d="M1138 218L1168 178H1150" />
        <g transform="translate(1070 102)">
          <g className="hardware-sketch-construction">
            <path d="M-82-72H82V102H-82ZM-92 0H92M0-82V110" />
            <circle cx="0" cy="0" r="58" />
          </g>
          <g className="hardware-sketch-line">
            <path data-draw pathLength={1} d="M-38-48Q-38-60-26-60H26Q38-60 38-48V42Q38 54 26 54H-26Q-38 54-38 42Z" />
            <path data-draw pathLength={1} d="M-24-48H24M-24 42H24M-44-30H-38V28H-44" />
            <circle data-draw pathLength={1} cx="0" cy="-28" r="15" />
            <circle data-draw pathLength={1} cx="0" cy="-28" r="8" />
            <circle data-draw pathLength={1} cx="0" cy="-28" r="3" />
            <path data-draw pathLength={1} d="M-16 4H16M-16 12H16" />
            <circle data-draw pathLength={1} cx="-14" cy="28" r="3" />
            <circle data-draw pathLength={1} cx="0" cy="28" r="3" />
            <circle data-draw pathLength={1} cx="14" cy="28" r="3" />
          </g>
          <g className="hardware-sketch-dimension">
            <path d="M54-60H66M54 54H66M60-60V54M57-66L60-60L63-66M57 60L60 54L63 60" />
          </g>
          <text data-label className="hardware-sketch-code" x="-58" y="78">CAM · MIC ARRAY</text>
          <text data-label className="hardware-sketch-label" x="-70" y="100">PHYSICAL AI DEVICE</text>
        </g>
      </g>

      {/* Smart home hub with a light ring. */}
      <g data-sketch={2}>
        <path className="hardware-sketch-leader" d="M1628 487H1542" />
        <g transform="translate(1635 490)">
          <g className="hardware-sketch-construction">
            <path d="M-98-84H98V104H-98ZM-108 0H108M0-94V112" />
            <ellipse cx="0" cy="-12" rx="76" ry="28" />
          </g>
          <g className="hardware-sketch-line">
            <path data-draw pathLength={1} d="M-70-18V38Q-70 62 0 62Q70 62 70 38V-18" />
            <ellipse data-draw pathLength={1} cx="0" cy="-18" rx="70" ry="25" />
            <ellipse data-draw pathLength={1} className="hardware-sketch-highlight" cx="0" cy="-18" rx="52" ry="16" />
            <path data-draw pathLength={1} d="M-70 38Q-70 62 0 62Q70 62 70 38M-44 48V56M44 48V56" />
            <circle data-draw pathLength={1} cx="-20" cy="-20" r="2.5" />
            <circle data-draw pathLength={1} cx="0" cy="-24" r="2.5" />
            <circle data-draw pathLength={1} cx="20" cy="-20" r="2.5" />
          </g>
          <g className="hardware-sketch-dimension">
            <path d="M-88-18H-100M-88 62H-100M-94-18V62M-97-24L-94-18L-91-24M-97 68L-94 62L-91 68" />
          </g>
          <text data-label className="hardware-sketch-code" x="-60" y="84">LIGHT RING · HOME HUB</text>
          <text data-label className="hardware-sketch-label" x="-60" y="106">SMART HARDWARE</text>
        </g>
      </g>

      {/* Edge AI computer with heat-sink fins and ports. */}
      <g data-sketch={3}>
        <path className="hardware-sketch-leader" d="M1558 724L1502 770H1510" />
        <g transform="translate(1610 770)">
          <g className="hardware-sketch-construction">
            <path d="M-112-72H112V102H-112ZM-122 0H122M0-82V110" />
            <path d="M-100 58L78-58M-78 72L100-44" />
          </g>
          <g className="hardware-sketch-line">
            <path data-draw pathLength={1} d="M-92-38L54-38L92-18V48L-54 48L-92 28Z" />
            <path data-draw pathLength={1} d="M-92-38L-54-18H92M-54-18V48" />
            <path data-draw pathLength={1} d="M-72-52H48L72-38H-48Z" />
            <path data-draw pathLength={1} d="M-58-52V-38M-40-52V-38M-22-52V-38M-4-52V-38M14-52V-38M32-52V-38M50-50V-38" />
            <path data-draw pathLength={1} d="M-36 0H-12V18H-36ZM0 0H26V18H0ZM40 0H64V18H40Z" />
            <circle data-draw pathLength={1} cx="76" cy="8" r="5" />
            <path data-draw pathLength={1} d="M-78-22V26M-68-16V32" />
          </g>
          <g className="hardware-sketch-dimension">
            <path d="M-92 64V76M92 64V76M-92 70H92M-98 70L-92 67V73ZM98 70L92 67V73Z" />
          </g>
          <text data-label className="hardware-sketch-code" x="-82" y="91">THERMAL · I/O</text>
          <text data-label className="hardware-sketch-label" x="-82" y="113">EDGE AI</text>
        </g>
      </g>

      {/* Radar, camera and IMU sensor module. */}
      <g data-sketch={4}>
        <path className="hardware-sketch-leader" d="M1112 724L1168 770H1160" />
        <g transform="translate(1060 770)">
          <g className="hardware-sketch-construction">
            <path d="M-104-82H104V108H-104ZM-114 0H114M0-92V116" />
            <circle cx="-38" cy="-12" r="38" />
            <circle cx="40" cy="-12" r="30" />
          </g>
          <g className="hardware-sketch-line">
            <path data-draw pathLength={1} d="M-86-52H86V50H-86Z" />
            <path data-draw pathLength={1} d="M-76-42H76V40H-76Z" />
            <circle data-draw pathLength={1} cx="-40" cy="-10" r="25" />
            <circle data-draw pathLength={1} cx="-40" cy="-10" r="16" />
            <path data-draw pathLength={1} d="M-40-35V-25M-40 5V15M-65-10H-55M-25-10H-15" />
            <circle data-draw pathLength={1} cx="34" cy="-16" r="17" />
            <circle data-draw pathLength={1} cx="34" cy="-16" r="9" />
            <path data-draw pathLength={1} d="M12 20H58V34H12ZM-66 22H-24M-66 30H-34" />
            <circle data-draw pathLength={1} cx="-74" cy="-40" r="3" />
            <circle data-draw pathLength={1} cx="74" cy="-40" r="3" />
            <circle data-draw pathLength={1} cx="-74" cy="38" r="3" />
            <circle data-draw pathLength={1} cx="74" cy="38" r="3" />
          </g>
          <g className="hardware-sketch-dimension">
            <path d="M-86 64V76M86 64V76M-86 70H86M-92 70L-86 67V73ZM92 70L86 67V73Z" />
          </g>
          <text data-label className="hardware-sketch-code" x="-76" y="91">RADAR · CAMERA · IMU</text>
          <text data-label className="hardware-sketch-label" x="-76" y="113">SENSOR MODULE</text>
        </g>
      </g>
    </svg>
  );
};

export default HardwareSketchOverlay;

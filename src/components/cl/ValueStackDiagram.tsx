import { motion } from "framer-motion";

const BLUE = "#0066FF";
const INK = "#0A0A0A";
const MUTE = "#6B7280";
const FAINT = "#D8DEE6";
const PAPER = "#FAFAF7";

type Tier = {
  code: string;
  label: string;
  caption: string;
  sectors: string[];
};

const tiers: Tier[] = [
  {
    code: "T03",
    label: "APPLICATION",
    caption: "End-user economies — software, services, distribution.",
    sectors: ["Consumer SaaS", "Medical Services", "Fintech Platforms", "Vertical AI Apps"],
  },
  {
    code: "T02",
    label: "INTELLIGENCE",
    caption: "Compute, models and data orchestration.",
    sectors: ["AI Compute Clusters", "Proprietary Models", "Data Orchestration", "Automation Logic"],
  },
  {
    code: "T01",
    label: "FOUNDATION",
    caption: "Physical assets — long-duration, contracted, real.",
    sectors: ["Solar Farms", "Renewable Storage", "Data Centers", "Grid Infrastructure"],
  },
];

// Architect-sketch geometry
const W = 960;
const H = 620;
const MARGIN_X = 90;
const TIER_H = 110;
const GAP = 34;
const TOP = 110;
const BASE_W = W - MARGIN_X * 2; // foundation widest
const STEP = 70; // each tier narrower than the one below

// hand-drawn jitter
const jitter = (seed: number, amp = 1.2) => {
  const s = Math.sin(seed * 999.13) * 10000;
  return ((s - Math.floor(s)) - 0.5) * 2 * amp;
};

// rough rectangle path (slightly wobbly) — feels hand-drawn
const roughRect = (x: number, y: number, w: number, h: number, seed: number) => {
  const j = (k: number) => jitter(seed + k, 1.4);
  return [
    `M ${x + j(1)} ${y + j(2)}`,
    `L ${x + w + j(3)} ${y + j(4)}`,
    `L ${x + w + j(5)} ${y + h + j(6)}`,
    `L ${x + j(7)} ${y + h + j(8)}`,
    `Z`,
  ].join(" ");
};

// hatch lines inside a rect
const Hatch = ({ x, y, w, h, gap = 8, seed = 0 }: { x: number; y: number; w: number; h: number; gap?: number; seed?: number }) => {
  const lines = [];
  for (let i = -h; i < w; i += gap) {
    const x1 = x + i + jitter(seed + i, 0.6);
    const y1 = y + h + jitter(seed + i + 1, 0.6);
    const x2 = x + i + h + jitter(seed + i + 2, 0.6);
    const y2 = y + jitter(seed + i + 3, 0.6);
    lines.push(<line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={BLUE} strokeWidth="0.6" opacity="0.35" />);
  }
  return <g clipPath={`url(#clip-${seed})`}>{lines}</g>;
};

const ValueStackDiagram = () => {
  return (
    <div className="w-full bg-white py-10 sm:py-14">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        role="img"
        aria-label="Corporate Lab Value Stack — architect sketch"
        style={{ fontFamily: "Inter, system-ui, sans-serif" }}
      >
        <defs>
          {tiers.map((_, i) => {
            const tierW = BASE_W - i * STEP;
            const x = (W - tierW) / 2;
            const y = TOP + i * (TIER_H + GAP);
            return (
              <clipPath key={i} id={`clip-${i + 10}`}>
                <rect x={x} y={y} width={tierW} height={TIER_H} />
              </clipPath>
            );
          })}
        </defs>

        {/* Drafting sheet header */}
        <g>
          <line x1={MARGIN_X} y1={46} x2={W - MARGIN_X} y2={46} stroke={FAINT} strokeWidth="0.75" />
          <line x1={MARGIN_X} y1={50} x2={W - MARGIN_X} y2={50} stroke={FAINT} strokeWidth="0.5" />
          <text x={MARGIN_X} y={36} fill={MUTE} fontSize="10" letterSpacing="3">
            FIG. 01 — THE VALUE STACK
          </text>
          <text x={W - MARGIN_X} y={36} fill={MUTE} fontSize="10" letterSpacing="3" textAnchor="end">
            CORPORATE LAB · SCALE 1:1
          </text>
        </g>

        {/* Left margin: capital flow */}
        <g>
          <line x1={MARGIN_X - 30} y1={TOP} x2={MARGIN_X - 30} y2={TOP + 3 * TIER_H + 2 * GAP} stroke={MUTE} strokeWidth="0.6" strokeDasharray="2 4" />
          <polyline
            points={`${MARGIN_X - 34},${TOP + 8} ${MARGIN_X - 30},${TOP} ${MARGIN_X - 26},${TOP + 8}`}
            fill="none" stroke={MUTE} strokeWidth="0.8"
          />
          <text
            x={MARGIN_X - 40}
            y={TOP + (3 * TIER_H + 2 * GAP) / 2}
            fill={MUTE}
            fontSize="9"
            letterSpacing="3"
            transform={`rotate(-90, ${MARGIN_X - 40}, ${TOP + (3 * TIER_H + 2 * GAP) / 2})`}
            textAnchor="middle"
          >
            CAPITAL · ENERGY · DATA
          </text>
        </g>

        {/* Right margin: yield axis */}
        <g>
          <text x={W - MARGIN_X + 36} y={TOP + 6} fill={MUTE} fontSize="9" letterSpacing="2">GROWTH</text>
          <text x={W - MARGIN_X + 36} y={TOP + 3 * TIER_H + 2 * GAP} fill={MUTE} fontSize="9" letterSpacing="2">YIELD</text>
          <line x1={W - MARGIN_X + 24} y1={TOP} x2={W - MARGIN_X + 24} y2={TOP + 3 * TIER_H + 2 * GAP} stroke={MUTE} strokeWidth="0.5" />
          {[0, 1, 2, 3].map((i) => (
            <line
              key={i}
              x1={W - MARGIN_X + 20}
              x2={W - MARGIN_X + 28}
              y1={TOP + (i * (3 * TIER_H + 2 * GAP)) / 3}
              y2={TOP + (i * (3 * TIER_H + 2 * GAP)) / 3}
              stroke={MUTE}
              strokeWidth="0.5"
            />
          ))}
        </g>

        {/* Tiers — sketched pyramid */}
        {tiers.map((tier, i) => {
          const tierW = BASE_W - i * STEP;
          const x = (W - tierW) / 2;
          const y = TOP + i * (TIER_H + GAP);
          return (
            <motion.g
              key={tier.code}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (tiers.length - 1 - i) * 0.15 }}
            >
              {/* paper fill */}
              <path d={roughRect(x, y, tierW, TIER_H, i * 7)} fill={PAPER} stroke="none" />
              {/* hatch (only on foundation = densest) */}
              {i === 2 && <Hatch x={x} y={y} w={tierW} h={TIER_H} gap={9} seed={i + 10} />}
              {i === 1 && <Hatch x={x} y={y} w={tierW} h={TIER_H} gap={14} seed={i + 10} />}
              {/* outline — drawn twice for hand-drawn weight */}
              <path d={roughRect(x, y, tierW, TIER_H, i * 7 + 0.3)} fill="none" stroke={INK} strokeWidth="0.9" strokeLinejoin="round" />
              <path d={roughRect(x, y, tierW, TIER_H, i * 7 + 1.1)} fill="none" stroke={INK} strokeWidth="0.5" strokeLinejoin="round" opacity="0.45" />

              {/* dimension tick (left) */}
              <line x1={x - 14} y1={y} x2={x - 6} y2={y} stroke={MUTE} strokeWidth="0.6" />
              <line x1={x - 14} y1={y + TIER_H} x2={x - 6} y2={y + TIER_H} stroke={MUTE} strokeWidth="0.6" />
              <line x1={x - 10} y1={y} x2={x - 10} y2={y + TIER_H} stroke={MUTE} strokeWidth="0.5" />

              {/* tier code */}
              <text x={x + 18} y={y + 26} fill={BLUE} fontSize="10" letterSpacing="3">
                {tier.code}
              </text>
              {/* tier label */}
              <text x={x + 18} y={y + 58} fill={INK} fontSize="22" fontWeight={700} letterSpacing="2">
                {tier.label}
              </text>
              {/* caption */}
              <text x={x + 18} y={y + 80} fill={MUTE} fontSize="11">
                {tier.caption}
              </text>

              {/* sector chips on right */}
              {tier.sectors.map((s, j) => {
                const col = j % 2;
                const row = Math.floor(j / 2);
                const cw = 150;
                const sx = x + tierW - 18 - (2 - col) * cw;
                const sy = y + 36 + row * 28;
                return (
                  <g key={s}>
                    <line x1={sx} y1={sy + 6} x2={sx + 10} y2={sy + 6} stroke={BLUE} strokeWidth="1" />
                    <text x={sx + 16} y={sy + 10} fill={INK} fontSize="11">
                      {s}
                    </text>
                  </g>
                );
              })}

              {/* leader line + label on right margin */}
              <line
                x1={x + tierW + 4}
                y1={y + TIER_H / 2}
                x2={W - MARGIN_X + 14}
                y2={y + TIER_H / 2}
                stroke={MUTE}
                strokeWidth="0.5"
                strokeDasharray="2 3"
              />
            </motion.g>
          );
        })}

        {/* connectors between tiers — small construction marks */}
        {tiers.slice(0, -1).map((_, i) => {
          const cy = TOP + (i + 1) * TIER_H + i * GAP + GAP / 2;
          return (
            <g key={i}>
              <line x1={W / 2 - 14} y1={cy} x2={W / 2 + 14} y2={cy} stroke={BLUE} strokeWidth="0.6" />
              <circle cx={W / 2} cy={cy} r="2" fill={BLUE} />
              <text x={W / 2 + 22} y={cy + 3} fill={MUTE} fontSize="9" letterSpacing="2">
                {i === 0 ? "MONETISE" : "ACTIVATE"}
              </text>
            </g>
          );
        })}

        {/* Footer cartouche */}
        <g transform={`translate(${MARGIN_X}, ${H - 40})`}>
          <line x1="0" y1="0" x2={W - MARGIN_X * 2} y2="0" stroke={FAINT} strokeWidth="0.6" />
          <text x="0" y="18" fill={MUTE} fontSize="9" letterSpacing="3">
            DRAWN BY · CORPORATE LAB
          </text>
          <text x={(W - MARGIN_X * 2) / 2} y="18" fill={MUTE} fontSize="9" letterSpacing="3" textAnchor="middle">
            VERTICAL INTEGRATION · ONE ECOSYSTEM
          </text>
          <text x={W - MARGIN_X * 2} y="18" fill={MUTE} fontSize="9" letterSpacing="3" textAnchor="end">
            REV. 2026
          </text>
        </g>
      </svg>
    </div>
  );
};

export default ValueStackDiagram;
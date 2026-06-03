import { motion } from "framer-motion";

const BLUE = "#0066FF";
const INK = "#0A0A0A";
const MUTE = "#6B7280";
const FAINT = "#E5E7EB";

type Tier = {
  code: string;
  label: string;
  role: string;
  yield: string;
  sectors: string[];
  glyph: "app" | "node" | "panel";
};

const tiers: Tier[] = [
  {
    code: "T03",
    label: "APPLICATION",
    role: "End-user economies built on the stack below.",
    yield: "Consumer reach · Recurring revenue",
    sectors: ["Consumer SaaS", "Medical Services", "Fintech Platforms", "Vertical AI Apps"],
    glyph: "app",
  },
  {
    code: "T02",
    label: "INTELLIGENCE",
    role: "Compute, models and data orchestration layer.",
    yield: "Operational leverage · Margin expansion",
    sectors: ["AI Compute Clusters", "Proprietary Models", "Data Orchestration", "Automation Logic"],
    glyph: "node",
  },
  {
    code: "T01",
    label: "FOUNDATION",
    role: "Physical assets powering everything above.",
    yield: "Contracted cash flow · Long-duration",
    sectors: ["Solar Farms", "Renewable Storage", "Data Centers", "Grid Infrastructure"],
    glyph: "panel",
  },
];

const TIER_H = 150;
const GAP = 24;
const PAD_TOP = 70;
const W = 900;
const BLOCK_W = 740;
const BLOCK_X = (W - BLOCK_W) / 2;
const H = PAD_TOP + tiers.length * TIER_H + (tiers.length - 1) * GAP + 90;

const Glyph = ({ kind }: { kind: Tier["glyph"] }) => {
  if (kind === "app") {
    return (
      <g>
        <rect width="56" height="56" fill="none" stroke={BLUE} strokeWidth="1.25" />
        <line x1="0" y1="14" x2="56" y2="14" stroke={BLUE} strokeWidth="1.25" />
        <circle cx="7" cy="7" r="1.6" fill={BLUE} />
        <circle cx="14" cy="7" r="1.6" fill={BLUE} />
        <circle cx="21" cy="7" r="1.6" fill={BLUE} />
        <rect x="8" y="22" width="18" height="12" fill="none" stroke={BLUE} strokeWidth="1" />
        <rect x="30" y="22" width="18" height="12" fill="none" stroke={BLUE} strokeWidth="1" />
        <rect x="8" y="38" width="40" height="10" fill="none" stroke={BLUE} strokeWidth="1" />
      </g>
    );
  }
  if (kind === "node") {
    const nodes: [number, number][] = [
      [8, 10], [48, 10], [28, 28], [8, 46], [48, 46],
    ];
    const edges: [number, number][] = [
      [0, 2], [1, 2], [2, 3], [2, 4], [0, 1], [3, 4],
    ];
    return (
      <g>
        {edges.map(([a, b], i) => (
          <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={BLUE} strokeWidth="0.9" opacity={0.7} />
        ))}
        {nodes.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i === 2 ? 3.4 : 2.6} fill={BLUE} />
        ))}
      </g>
    );
  }
  return (
    <g>
      {/* solar array */}
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={c * 20}
            y={r * 20}
            width="16"
            height="16"
            fill="none"
            stroke={BLUE}
            strokeWidth="1"
          />
        ))
      )}
      <line x1="0" y1="60" x2="56" y2="60" stroke={BLUE} strokeWidth="1.25" />
    </g>
  );
};

const ValueStackDiagram = () => {
  return (
    <div className="w-full bg-white py-12 sm:py-16">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        role="img"
        aria-label="Corporate Lab Value Stack: Foundation, Intelligence, Application"
      >
        {/* top rail */}
        <line x1={BLOCK_X} y1={36} x2={BLOCK_X + BLOCK_W} y2={36} stroke={FAINT} strokeWidth="1" />
        <text x={BLOCK_X} y={26} fill={MUTE} fontFamily="Inter, system-ui, sans-serif" fontSize="10" letterSpacing="3">
          THE VALUE STACK
        </text>
        <text
          x={BLOCK_X + BLOCK_W}
          y={26}
          fill={BLUE}
          fontFamily="Inter, system-ui, sans-serif"
          fontSize="10"
          letterSpacing="3"
          textAnchor="end"
        >
          CORPORATE LAB · VERTICAL INTEGRATION
        </text>

        {/* capital flow rail (left) */}
        <text x={28} y={PAD_TOP - 8} fill={MUTE} fontFamily="Inter, system-ui, sans-serif" fontSize="9" letterSpacing="2">
          DOWNSTREAM ↑
        </text>
        <text
          x={28}
          y={PAD_TOP + tiers.length * TIER_H + (tiers.length - 1) * GAP + 18}
          fill={MUTE}
          fontFamily="Inter, system-ui, sans-serif"
          fontSize="9"
          letterSpacing="2"
        >
          ↑ CAPITAL · ENERGY · DATA
        </text>
        <motion.line
          x1={50}
          x2={50}
          y1={PAD_TOP}
          y2={PAD_TOP + tiers.length * TIER_H + (tiers.length - 1) * GAP}
          stroke={BLUE}
          strokeWidth="1"
          strokeDasharray="2 5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4 }}
        />

        {/* right rail: yield direction */}
        <text
          x={W - 28}
          y={PAD_TOP - 8}
          fill={MUTE}
          fontFamily="Inter, system-ui, sans-serif"
          fontSize="9"
          letterSpacing="2"
          textAnchor="end"
        >
          GROWTH MULTIPLE
        </text>
        <text
          x={W - 28}
          y={PAD_TOP + tiers.length * TIER_H + (tiers.length - 1) * GAP + 18}
          fill={MUTE}
          fontFamily="Inter, system-ui, sans-serif"
          fontSize="9"
          letterSpacing="2"
          textAnchor="end"
        >
          DURABLE YIELD
        </text>

        {tiers.map((tier, i) => {
          const y = PAD_TOP + i * (TIER_H + GAP);
          return (
            <motion.g
              key={tier.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: (tiers.length - 1 - i) * 0.15 }}
            >
              {/* tier outer block */}
              <rect x={BLOCK_X} y={y} width={BLOCK_W} height={TIER_H} fill="none" stroke={FAINT} strokeWidth="1" />
              {/* accent bar */}
              <rect x={BLOCK_X} y={y} width="4" height={TIER_H} fill={BLUE} />

              {/* header row */}
              <text x={BLOCK_X + 26} y={y + 28} fill={BLUE} fontFamily="Inter, system-ui, sans-serif" fontSize="10" letterSpacing="3">
                {tier.code}
              </text>
              <text
                x={BLOCK_X + 26}
                y={y + 60}
                fill={INK}
                fontFamily="Inter, system-ui, sans-serif"
                fontSize="26"
                fontWeight={700}
                letterSpacing="2"
              >
                {tier.label}
              </text>
              <text x={BLOCK_X + 26} y={y + 84} fill={MUTE} fontFamily="Inter, system-ui, sans-serif" fontSize="12">
                {tier.role}
              </text>
              <text
                x={BLOCK_X + 26}
                y={y + 104}
                fill={BLUE}
                fontFamily="Inter, system-ui, sans-serif"
                fontSize="10"
                letterSpacing="2"
              >
                {tier.yield.toUpperCase()}
              </text>

              {/* mid divider */}
              <line x1={BLOCK_X + 380} y1={y + 24} x2={BLOCK_X + 380} y2={y + TIER_H - 24} stroke={FAINT} strokeWidth="1" />

              {/* sectors grid */}
              {tier.sectors.map((s, j) => {
                const col = j % 2;
                const row = Math.floor(j / 2);
                const sx = BLOCK_X + 400 + col * 140;
                const sy = y + 44 + row * 36;
                return (
                  <g key={s}>
                    <rect x={sx} y={sy - 12} width="6" height="6" fill={BLUE} />
                    <text x={sx + 14} y={sy - 6} fill={INK} fontFamily="Inter, system-ui, sans-serif" fontSize="12">
                      {s}
                    </text>
                  </g>
                );
              })}

              {/* glyph far right */}
              <g transform={`translate(${BLOCK_X + BLOCK_W - 80}, ${y + 44})`}>
                <Glyph kind={tier.glyph} />
              </g>
            </motion.g>
          );
        })}

        {/* connectors between tiers */}
        {tiers.slice(0, -1).map((_, i) => {
          const cy = PAD_TOP + (i + 1) * TIER_H + i * GAP + GAP / 2;
          return (
            <motion.g
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.15 }}
            >
              <line x1={W / 2} y1={cy - 8} x2={W / 2} y2={cy + 8} stroke={BLUE} strokeWidth="1.25" />
              <line x1={W / 2 - 6} y1={cy + 2} x2={W / 2} y2={cy + 8} stroke={BLUE} strokeWidth="1.25" />
              <line x1={W / 2 + 6} y1={cy + 2} x2={W / 2} y2={cy + 8} stroke={BLUE} strokeWidth="1.25" />
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
};

export default ValueStackDiagram;
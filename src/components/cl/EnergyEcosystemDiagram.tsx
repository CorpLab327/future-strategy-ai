import { motion, type Variants } from "framer-motion";

/**
 * Line-illustrated diagram of Corporate Lab's energy ecosystem.
 * Bottom layer: diverse sustainable energy sources (solar, wind, hydro, storage).
 * Top layer: infrastructure powered by them (data center, AI compute, smart grid).
 * All hand-drawn as SVG strokes — no photography — for crisp legibility.
 */
const stroke = "hsl(var(--foreground))";
const muted = "hsl(var(--muted-foreground))";
const primary = "hsl(var(--primary))";
const highlight = "hsl(var(--highlight))";
const accent = "hsl(var(--accent))";

const draw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (i: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: { pathLength: { duration: 1.2, delay: i * 0.08, ease: "easeInOut" as const }, opacity: { duration: 0.2, delay: i * 0.08 } },
  }),
};

const Label = ({ x, y, title, sub, color = primary, anchor = "middle" as "middle" | "start" | "end" }) => (
  <g>
    <text x={x} y={y} textAnchor={anchor} className="font-display" fontSize="12" fontWeight="700" fill={color}>{title}</text>
    <text x={x} y={y + 14} textAnchor={anchor} className="font-mono" fontSize="8" letterSpacing="2" fill={muted}>{sub.toUpperCase()}</text>
  </g>
);

const EnergyEcosystemDiagram = () => {
  return (
    <div className="relative w-full aspect-[16/10] bg-gradient-to-b from-background to-card/40">
      {/* faint grid */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.07]" preserveAspectRatio="none">
        <defs>
          <pattern id="grid-eco" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke={stroke} strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-eco)" />
      </svg>

      <motion.svg
        viewBox="0 0 1600 1000"
        className="relative w-full h-full"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Horizon line */}
        <motion.line x1="60" y1="640" x2="1540" y2="640" stroke={stroke} strokeWidth="1" strokeDasharray="2 6" variants={draw} custom={0} />

        {/* ====== INFRASTRUCTURE LAYER (top) ====== */}

        {/* Data Center */}
        <g>
          <motion.rect x="220" y="340" width="260" height="180" rx="6" fill="none" stroke={primary} strokeWidth="1.8" variants={draw} custom={1} />
          {[0,1,2,3].map((i) => (
            <motion.line key={i} x1="240" y1={370 + i * 35} x2="460" y2={370 + i * 35} stroke={primary} strokeWidth="1" variants={draw} custom={1.2 + i * 0.1} />
          ))}
          {[0,1,2,3,4,5,6].map((i) => (
            <motion.circle key={i} cx={250 + i * 30} cy="500" r="2" fill={primary} variants={draw} custom={1.8 + i * 0.05} />
          ))}
          <Label x={350} y={310} title="Data Centers" sub="Energy-paired compute" />
        </g>

        {/* AI Compute Cluster */}
        <g>
          <motion.path
            d="M 720 340 L 720 520 M 720 340 L 880 340 L 880 520 L 720 520 M 760 380 L 840 380 M 760 420 L 840 420 M 760 460 L 840 460"
            fill="none" stroke={accent} strokeWidth="1.8" variants={draw} custom={2}
          />
          {/* node graph */}
          <motion.g variants={draw} custom={2.6}>
            <circle cx="800" cy="430" r="6" fill={accent} />
            <circle cx="760" cy="395" r="3" fill="none" stroke={accent} strokeWidth="1.2" />
            <circle cx="840" cy="395" r="3" fill="none" stroke={accent} strokeWidth="1.2" />
            <circle cx="760" cy="465" r="3" fill="none" stroke={accent} strokeWidth="1.2" />
            <circle cx="840" cy="465" r="3" fill="none" stroke={accent} strokeWidth="1.2" />
            <line x1="800" y1="430" x2="760" y2="395" stroke={accent} strokeWidth="0.8" />
            <line x1="800" y1="430" x2="840" y2="395" stroke={accent} strokeWidth="0.8" />
            <line x1="800" y1="430" x2="760" y2="465" stroke={accent} strokeWidth="0.8" />
            <line x1="800" y1="430" x2="840" y2="465" stroke={accent} strokeWidth="0.8" />
          </motion.g>
          <Label x={800} y={310} title="AI Compute" sub="Neural workloads" color={accent} />
        </g>

        {/* Smart Grid / City */}
        <g>
          <motion.path
            d="M 1080 520 L 1080 440 L 1120 440 L 1120 400 L 1180 400 L 1180 460 L 1240 460 L 1240 380 L 1300 380 L 1300 470 L 1360 470 L 1360 520"
            fill="none" stroke={highlight} strokeWidth="1.8" variants={draw} custom={3}
          />
          {/* windows */}
          {[
            [1090,460],[1090,480],[1090,500],
            [1130,420],[1190,420],[1190,440],
            [1250,400],[1250,420],[1310,400],[1310,440],[1330,490],
          ].map(([x,y],i)=>(<motion.rect key={i} x={x} y={y} width="8" height="8" fill="none" stroke={highlight} strokeWidth="0.8" variants={draw} custom={3.3 + i*0.04} />))}
          <Label x={1220} y={350} title="Smart Grid & Real Estate" sub="Distribution layer" color={highlight} />
        </g>

        {/* ====== CONNECTING FLOW (energy rising) ====== */}
        {[
          "M 350 640 C 350 580 350 560 350 520",
          "M 800 640 C 800 580 800 560 800 520",
          "M 1220 640 C 1220 580 1220 560 1220 520",
        ].map((d, i) => (
          <motion.path key={i} d={d} fill="none" stroke={muted} strokeWidth="1" strokeDasharray="4 4" variants={draw} custom={4 + i * 0.2} />
        ))}

        {/* energy pulses */}
        {[350, 800, 1220].map((x, i) => (
          <motion.circle
            key={x}
            cx={x}
            cy={640}
            r="3"
            fill={highlight}
            initial={{ opacity: 0 }}
            animate={{ cy: [640, 520], opacity: [0, 1, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.6, ease: "easeOut" }}
          />
        ))}

        {/* ====== ENERGY LAYER (bottom) ====== */}

        {/* Solar panels */}
        <g>
          {[0,1,2,3].map((row) =>
            [0,1,2,3,4].map((col) => (
              <motion.rect
                key={`s-${row}-${col}`}
                x={120 + col * 56}
                y={720 + row * 36}
                width="48"
                height="28"
                fill="none"
                stroke={highlight}
                strokeWidth="1.2"
                variants={draw}
                custom={5 + (row + col) * 0.04}
                transform={`skewX(-18)`}
                style={{ transformOrigin: `${144 + col * 56}px ${734 + row * 36}px` }}
              />
            ))
          )}
          <Label x={230} y={700} title="Solar" sub="Photovoltaic fields" color={highlight} />
        </g>

        {/* Wind turbines */}
        <g>
          {[0,1,2].map((i) => {
            const cx = 560 + i * 90;
            return (
              <g key={i}>
                <motion.line x1={cx} y1="900" x2={cx} y2="760" stroke={stroke} strokeWidth="1.4" variants={draw} custom={6 + i * 0.1} />
                <motion.g
                  style={{ transformOrigin: `${cx}px 760px` }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 14 - i * 2, repeat: Infinity, ease: "linear" }}
                >
                  <line x1={cx} y1="760" x2={cx} y2="700" stroke={stroke} strokeWidth="1.4" />
                  <line x1={cx} y1="760" x2={cx + 52} y2="790" stroke={stroke} strokeWidth="1.4" />
                  <line x1={cx} y1="760" x2={cx - 52} y2="790" stroke={stroke} strokeWidth="1.4" />
                  <circle cx={cx} cy="760" r="4" fill={stroke} />
                </motion.g>
              </g>
            );
          })}
          <Label x={650} y={700} title="Wind" sub="On & offshore" />
        </g>

        {/* Hydro */}
        <g>
          <motion.path d="M 900 900 L 900 780 L 1020 780 L 1020 900 Z" fill="none" stroke={primary} strokeWidth="1.4" variants={draw} custom={7} />
          <motion.path d="M 900 820 C 940 830 980 810 1020 820" fill="none" stroke={primary} strokeWidth="1" variants={draw} custom={7.2} />
          <motion.path d="M 900 850 C 940 860 980 840 1020 850" fill="none" stroke={primary} strokeWidth="1" variants={draw} custom={7.3} />
          <motion.path d="M 900 880 C 940 890 980 870 1020 880" fill="none" stroke={primary} strokeWidth="1" variants={draw} custom={7.4} />
          <Label x={960} y={760} title="Hydro" sub="Run-of-river & storage" />
        </g>

        {/* Battery storage */}
        <g>
          <motion.rect x="1120" y="800" width="120" height="80" rx="4" fill="none" stroke={accent} strokeWidth="1.4" variants={draw} custom={8} />
          <motion.rect x="1240" y="820" width="10" height="40" rx="2" fill="none" stroke={accent} strokeWidth="1.4" variants={draw} custom={8.1} />
          {[0,1,2].map((i) => (
            <motion.line key={i} x1="1140" y1={820 + i * 20} x2="1220" y2={820 + i * 20} stroke={accent} strokeWidth="1" variants={draw} custom={8.2 + i * 0.05} />
          ))}
          <Label x={1180} y={780} title="Storage" sub="Battery & long-duration" color={accent} />
        </g>

        {/* Geothermal/Other (small earth circle) */}
        <g>
          <motion.circle cx="1380" cy="840" r="44" fill="none" stroke={muted} strokeWidth="1.2" variants={draw} custom={9} />
          <motion.path d="M 1340 840 Q 1380 800 1420 840 Q 1380 880 1340 840 Z" fill="none" stroke={muted} strokeWidth="1" variants={draw} custom={9.1} />
          <motion.line x1="1380" y1="796" x2="1380" y2="884" stroke={muted} strokeWidth="0.8" variants={draw} custom={9.2} />
          <Label x={1380} y={780} title="Geothermal +" sub="Emerging sources" />
        </g>
      </motion.svg>
    </div>
  );
};

export default EnergyEcosystemDiagram;
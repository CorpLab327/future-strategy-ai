import { motion } from "framer-motion";

const tiers = [
  {
    label: "APPLICATION",
    sub: "Consumer SaaS · Medical Services",
    y: 60,
  },
  {
    label: "INTELLIGENCE",
    sub: "AI Logic · Data Orchestration",
    y: 200,
  },
  {
    label: "FOUNDATION",
    sub: "Solar Infrastructure · Data Centers",
    y: 340,
  },
];

const BLUE = "#0066FF";

const ValueStackDiagram = () => {
  return (
    <div className="w-full bg-white py-16 sm:py-24">
      <svg
        viewBox="0 0 800 500"
        className="w-full h-auto max-w-3xl mx-auto"
        role="img"
        aria-label="Corporate Lab Value Stack: Foundation, Intelligence, Application"
      >
        {/* vertical spine */}
        <motion.line
          x1="400" x2="400" y1="40" y2="460"
          stroke={BLUE} strokeWidth="1" strokeDasharray="2 6"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        />

        {tiers.map((tier, i) => {
          const width = 520 - i * 80; // top narrowest? we want pyramid feel but architectural: keep equal? institutional: equal blocks
          // Architectural equal blocks instead
          const w = 540;
          const x = (800 - w) / 2;
          return (
            <motion.g
              key={tier.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (tiers.length - 1 - i) * 0.18 }}
            >
              {/* tier block */}
              <rect
                x={x}
                y={tier.y}
                width={w}
                height={100}
                fill="none"
                stroke={BLUE}
                strokeWidth="1.5"
              />
              {/* tier accent bar */}
              <rect
                x={x}
                y={tier.y}
                width={8}
                height={100}
                fill={BLUE}
              />
              {/* tier index marker */}
              <text
                x={x + 28}
                y={tier.y + 30}
                fill={BLUE}
                fontFamily="Inter, system-ui, sans-serif"
                fontSize="11"
                letterSpacing="3"
              >
                {`0${tiers.length - i}`}
              </text>
              {/* tier label */}
              <text
                x={x + 28}
                y={tier.y + 62}
                fill="#0A0A0A"
                fontFamily="Inter, system-ui, sans-serif"
                fontSize="22"
                fontWeight={700}
                letterSpacing="2"
              >
                {tier.label}
              </text>
              {/* tier sub */}
              <text
                x={x + 28}
                y={tier.y + 84}
                fill="#6B7280"
                fontFamily="Inter, system-ui, sans-serif"
                fontSize="12"
                letterSpacing="1"
              >
                {tier.sub}
              </text>

              {/* right-side geometric glyph */}
              <g transform={`translate(${x + w - 80}, ${tier.y + 30})`}>
                {i === 0 && (
                  // Application: app window glyph
                  <>
                    <rect width="40" height="40" fill="none" stroke={BLUE} strokeWidth="1.5" />
                    <line x1="0" y1="10" x2="40" y2="10" stroke={BLUE} strokeWidth="1.5" />
                    <circle cx="6" cy="5" r="1.5" fill={BLUE} />
                    <circle cx="12" cy="5" r="1.5" fill={BLUE} />
                  </>
                )}
                {i === 1 && (
                  // Intelligence: node graph
                  <>
                    <circle cx="8" cy="8" r="3" fill={BLUE} />
                    <circle cx="32" cy="8" r="3" fill={BLUE} />
                    <circle cx="20" cy="32" r="3" fill={BLUE} />
                    <line x1="8" y1="8" x2="32" y2="8" stroke={BLUE} strokeWidth="1" />
                    <line x1="8" y1="8" x2="20" y2="32" stroke={BLUE} strokeWidth="1" />
                    <line x1="32" y1="8" x2="20" y2="32" stroke={BLUE} strokeWidth="1" />
                  </>
                )}
                {i === 2 && (
                  // Foundation: solar panels
                  <>
                    <rect x="0" y="0" width="18" height="18" fill="none" stroke={BLUE} strokeWidth="1.5" />
                    <rect x="22" y="0" width="18" height="18" fill="none" stroke={BLUE} strokeWidth="1.5" />
                    <rect x="0" y="22" width="18" height="18" fill="none" stroke={BLUE} strokeWidth="1.5" />
                    <rect x="22" y="22" width="18" height="18" fill="none" stroke={BLUE} strokeWidth="1.5" />
                  </>
                )}
              </g>
            </motion.g>
          );
        })}

        {/* connectors between tiers */}
        {[160, 300].map((y, idx) => (
          <motion.g
            key={y}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 + idx * 0.15 }}
          >
            <line x1="396" y1={y} x2="404" y2={y} stroke={BLUE} strokeWidth="1.5" />
            <line x1="400" y1={y - 4} x2="400" y2={y + 4} stroke={BLUE} strokeWidth="1.5" />
          </motion.g>
        ))}

        {/* side rail labels */}
        <text x="40" y="50" fill="#9CA3AF" fontFamily="Inter, system-ui, sans-serif" fontSize="10" letterSpacing="3">
          THE VALUE STACK
        </text>
        <text x="40" y="468" fill="#9CA3AF" fontFamily="Inter, system-ui, sans-serif" fontSize="10" letterSpacing="3">
          CORPORATE LAB · VERTICAL INTEGRATION
        </text>
      </svg>
    </div>
  );
};

export default ValueStackDiagram;
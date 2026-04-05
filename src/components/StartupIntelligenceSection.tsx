import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from "recharts";

const chartData = [
  { name: "AI", value: 34 },
  { name: "Fintech", value: 22 },
  { name: "SaaS", value: 19 },
  { name: "Web3", value: 15 },
  { name: "Clean", value: 10 },
];

const stats = [
  { label: "Startups Analyzed", value: 127, suffix: "+" },
  { label: "Avg Capital Readiness", value: 61, suffix: "/100" },
  { label: "Top Industry", text: "Artificial Intelligence" },
  { label: "Top Challenge", text: "Fundraising Strategy" },
];

const StartupIntelligenceSection = () => {
  return (
    <section className="py-28 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-xl mb-16"
        >
          <span className="text-cyan text-[11px] font-semibold tracking-widest uppercase">Startup Intelligence</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4 leading-tight">
            Corporate Lab Strategic Fund Intelligence
          </h2>
          <p className="text-muted-foreground leading-relaxed font-light">
            Aggregated insights from our diagnostic platform. Real data powering smarter decisions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-card border border-border/50 rounded-xl p-6 hover-lift"
            >
              <p className="text-muted-foreground text-xs uppercase tracking-widest mb-2">{stat.label}</p>
              {stat.value !== undefined ? (
                <p className="font-display text-3xl font-bold text-foreground">
                  <AnimatedCounter target={stat.value} />
                  <span className="text-ice text-lg ml-1">{stat.suffix}</span>
                </p>
              ) : (
                <p className="font-display text-lg font-semibold text-ice">{stat.text}</p>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card border border-border/50 rounded-xl p-8"
        >
          <p className="text-muted-foreground text-xs uppercase tracking-widest mb-6">Industry Distribution</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData} barCategoryGap="20%">
              <XAxis dataKey="name" tick={{ fill: "hsl(215 14% 55%)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {chartData.map((_, index) => (
                  <Cell key={index} fill={index === 0 ? "hsl(217 91% 60%)" : "hsl(217 91% 60% / 0.3)"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </section>
  );
};

export default StartupIntelligenceSection;

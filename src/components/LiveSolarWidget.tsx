import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Sun, Zap, TrendingUp, Activity } from "lucide-react";

const BASE_RATE_KWH = 1500; // 1.5MW peak in kW
const HKD_PER_KWH = 1.05; // HK feed-in tariff approx
const HOURS_PER_DAY = 5.2; // avg peak sun hours HK

const LiveSolarWidget = () => {
  const [currentOutput, setCurrentOutput] = useState(0);
  const [todayYield, setTodayYield] = useState(0);
  const [monthYield, setMonthYield] = useState(0);
  const [efficiency, setEfficiency] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    const now = new Date();
    const hour = now.getHours();
    // Simulate solar curve: peaks at noon, zero at night
    const getSolarFactor = (h: number) => {
      if (h < 6 || h > 19) return 0;
      return Math.sin(((h - 6) / 13) * Math.PI) * (0.85 + Math.random() * 0.15);
    };

    const update = () => {
      const currentHour = new Date().getHours();
      const factor = getSolarFactor(currentHour);
      const jitter = 0.95 + Math.random() * 0.1;

      const outputKW = BASE_RATE_KWH * factor * jitter;
      setCurrentOutput(Math.round(outputKW));

      const dailyKWh = BASE_RATE_KWH * HOURS_PER_DAY * (0.9 + Math.random() * 0.1);
      setTodayYield(Math.round(dailyKWh * HKD_PER_KWH));

      const dayOfMonth = new Date().getDate();
      setMonthYield(Math.round(dailyKWh * HKD_PER_KWH * dayOfMonth * (0.92 + Math.random() * 0.08)));

      setEfficiency(Math.round(factor * 100 * jitter));
    };

    update();
    intervalRef.current = setInterval(update, 3000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const stats = [
    { label: "Live Output", value: `${currentOutput.toLocaleString()} kW`, icon: Zap, pulse: true },
    { label: "Today's Yield", value: `HK$${todayYield.toLocaleString()}`, icon: Sun, pulse: false },
    { label: "Month to Date", value: `HK$${monthYield.toLocaleString()}`, icon: TrendingUp, pulse: false },
    { label: "Efficiency", value: `${efficiency}%`, icon: Activity, pulse: false },
  ];

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: "radial-gradient(hsl(var(--accent)) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }} />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="text-accent text-[11px] font-semibold tracking-widest uppercase">Live Data</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-3 leading-tight">
            Solar Yield Monitor
          </h2>
          <p className="text-muted-foreground leading-relaxed font-light">
            Real-time performance of a 1.5MW agrivoltaic solar installation in Hong Kong — powering AI infrastructure and generating returns.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-xl shadow-elevated border border-border/50 overflow-hidden">
            {/* Header bar */}
            <div className="px-6 py-4 border-b border-border/50 flex items-center gap-2">
              <Sun size={14} className="text-accent" />
              <span className="font-display text-sm font-semibold text-card-foreground">1.5MW Agrivoltaic Farm — Hong Kong</span>
              <span className="ml-auto text-[10px] text-accent bg-accent/8 px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                Live
              </span>
            </div>

            {/* Stats grid */}
            <div className="p-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-accent/5 border border-accent/10 rounded-lg p-4 text-center"
                >
                  <stat.icon size={16} className={`text-accent mx-auto mb-2 ${stat.pulse ? "animate-pulse" : ""}`} />
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">{stat.label}</p>
                  <motion.p
                    key={stat.value}
                    initial={{ opacity: 0.5, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="font-display text-lg font-bold text-foreground"
                  >
                    {stat.value}
                  </motion.p>
                </motion.div>
              ))}
            </div>

            {/* Visual bar */}
            <div className="px-6 pb-6">
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <motion.div
                  animate={{ width: `${Math.min(efficiency, 100)}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-gradient-accent rounded-full"
                />
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-[10px] text-muted-foreground/50">0%</span>
                <span className="text-[10px] text-muted-foreground/50">Peak Capacity</span>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-muted-foreground/40 text-center mt-4 font-light">
            Simulated data based on Hong Kong solar irradiance models. Updated every 3 seconds.
          </p>
        </div>
      </div>
    </section>
  );
};

export default LiveSolarWidget;

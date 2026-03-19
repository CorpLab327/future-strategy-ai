import { useState, useEffect, createContext, useContext } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FlaskConical, TrendingUp, Building2, BarChart3, Cpu, Sun, Calendar, Zap, ToggleLeft, ToggleRight } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from "recharts";

// ── Shared calculator data context ──
export type CalculatorData = {
  tool: string;
  inputs: Record<string, string | number>;
  results: Record<string, string | number>;
} | null;

type CalcContextType = {
  calculatorData: CalculatorData;
  setCalculatorData: (d: CalculatorData) => void;
};

const CalculatorDataContext = createContext<CalcContextType>({
  calculatorData: null,
  setCalculatorData: () => {},
});

export const CalculatorDataProvider = ({ children }: { children: React.ReactNode }) => {
  const [calculatorData, setCalculatorData] = useState<CalculatorData>(null);
  return (
    <CalculatorDataContext.Provider value={{ calculatorData, setCalculatorData }}>
      {children}
    </CalculatorDataContext.Provider>
  );
};

export const useCalculatorData = () => useContext(CalculatorDataContext);

// ── Book a Lab Session CTA ──
const BookCTA = () => (
  <div className="mt-6 pt-5 border-t border-border/30 flex items-center justify-between">
    <p className="text-xs text-muted-foreground font-light">Ready to discuss your numbers?</p>
    <Link
      to="/contact"
      className="inline-flex items-center gap-2 bg-gradient-accent text-accent-foreground px-5 py-2.5 rounded-md font-semibold text-xs btn-glow transition-all group"
    >
      <Calendar size={13} />
      Book a Lab Session
    </Link>
  </div>
);

// ══════════════════════════════════════════════
//  PILLAR 2 — Real Estate & Solar ROI
// ══════════════════════════════════════════════
const RENTAL_YIELD = 0.025; // 2.5% gross
const KWH_PER_KW_YEAR = 1100; // HK solar output
const FIT_RATE = 4; // HKD per kWh
const MAINTENANCE_RATE = 0.005; // 0.5% of property value

const RealEstateROI = () => {
  const [propertyValue, setPropertyValue] = useState("");
  const [solarCapacity, setSolarCapacity] = useState("50");
  const { setCalculatorData } = useCalculatorData();

  const propVal = parseFloat(propertyValue) || 0;
  const solarKW = parseFloat(solarCapacity) || 0;

  const grossRental = propVal * RENTAL_YIELD;
  const solarYield = solarKW * KWH_PER_KW_YEAR * FIT_RATE;
  const maintenance = propVal * MAINTENANCE_RATE;
  const totalAnnualReturn = grossRental + solarYield - maintenance;
  const totalInvestment = propVal;
  const roiPercent = totalInvestment > 0 ? (totalAnnualReturn / totalInvestment) * 100 : 0;
  const showResult = propVal > 0;

  // 10-year projection data
  const projectionData = Array.from({ length: 10 }, (_, i) => {
    const year = i + 1;
    const rentalGrowth = 1 + 0.02 * i; // 2% annual rental growth
    const yearRental = grossRental * rentalGrowth - maintenance;
    const yearSolar = solarYield;
    return {
      year: `Y${year}`,
      Rental: Math.round(yearRental),
      Solar: Math.round(yearSolar),
      total: Math.round(yearRental + yearSolar),
    };
  });

  useEffect(() => {
    if (showResult) {
      setCalculatorData({
        tool: "Real Estate & Solar ROI",
        inputs: { propertyValueHKD: propVal, solarCapacityKW: solarKW },
        results: {
          grossRentalIncome: Math.round(grossRental),
          solarYieldHKD: Math.round(solarYield),
          maintenanceCost: Math.round(maintenance),
          totalAnnualReturn: Math.round(totalAnnualReturn),
          roiPercent: parseFloat(roiPercent.toFixed(2)),
        },
      });
    }
  }, [propertyValue, solarCapacity]);

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-[11px] font-medium text-foreground mb-1.5 block uppercase tracking-wider">Property Value (HKD)</label>
          <input type="number" value={propertyValue} onChange={(e) => setPropertyValue(e.target.value)}
            placeholder="e.g. 15000000"
            className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <div>
          <label className="text-[11px] font-medium text-foreground mb-1.5 block uppercase tracking-wider">Solar Capacity (kW)</label>
          <input type="number" value={solarCapacity} onChange={(e) => setSolarCapacity(e.target.value)}
            placeholder="e.g. 50"
            className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
      </div>

      {showResult && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="bg-accent/5 border border-accent/15 rounded-xl p-6 space-y-6">
          {/* KPI row */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              { label: "Gross Rental", value: `HK$${(grossRental / 1000).toFixed(0)}K` },
              { label: "Solar Yield", value: `HK$${(solarYield / 1000).toFixed(0)}K`, accent: true },
              { label: "Maintenance", value: `-HK$${(maintenance / 1000).toFixed(0)}K` },
              { label: "Net Annual", value: `HK$${(totalAnnualReturn / 1000).toFixed(0)}K`, accent: true },
              { label: "ROI", value: `${roiPercent.toFixed(2)}%`, accent: true },
            ].map((kpi) => (
              <div key={kpi.label} className="text-center">
                <p className="text-[9px] text-muted-foreground uppercase tracking-widest mb-1">{kpi.label}</p>
                <p className={`font-display text-base font-bold ${kpi.accent ? "text-accent" : "text-foreground"}`}>{kpi.value}</p>
              </div>
            ))}
          </div>

          {/* 10-year projection chart */}
          <div>
            <p className="text-[11px] font-semibold text-foreground uppercase tracking-wider mb-3">10-Year Projection</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={projectionData} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="year" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
                <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
                <Tooltip
                  contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 }}
                  formatter={(val: number) => [`HK$${val.toLocaleString()}`, ""]}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="Rental" stackId="a" fill="hsl(var(--muted-foreground))" radius={[0, 0, 0, 0]} />
                <Bar dataKey="Solar" stackId="a" radius={[4, 4, 0, 0]}>
                  {projectionData.map((_, i) => (
                    <Cell key={i} fill="#FF5F1F" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <p className="text-[10px] text-muted-foreground/60 text-center mt-1">
              Solar Yield (orange) via HK Feed-in Tariff at HK$4/kWh · 2% annual rental growth assumed
            </p>
          </div>

          <BookCTA />
        </motion.div>
      )}
    </div>
  );
};

// ══════════════════════════════════════════════
//  PILLAR 3 — Nasdaq Valuation Uplift
// ══════════════════════════════════════════════
const NasdaqPathway = () => {
  const [revenue, setRevenue] = useState("");
  const [aiEnabled, setAiEnabled] = useState(false);
  const { setCalculatorData } = useCalculatorData();

  const revNum = parseFloat(revenue) || 0;
  const privateMultiple = 5;
  const postMultiple = aiEnabled ? 15 : 12;
  const privateVal = revNum * privateMultiple;
  const postVal = revNum * postMultiple;
  const capitalGap = postVal - privateVal;
  const showResult = revNum > 0;

  const chartData = [
    { name: "Pre-IPO", value: privateVal, type: "pre" },
    { name: "Post-IPO", value: postVal, type: "post" },
  ];

  useEffect(() => {
    if (showResult) {
      setCalculatorData({
        tool: "Nasdaq Valuation Pathway",
        inputs: { annualRevenueUSD: revNum, aiSectorEnabled: aiEnabled ? "Yes" : "No" },
        results: {
          privateValuation: privateVal,
          postListingValuation: postVal,
          capitalGap,
          privateMultiple,
          postListingMultiple: postMultiple,
        },
      });
    }
  }, [revenue, aiEnabled]);

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-[11px] font-medium text-foreground mb-1.5 block uppercase tracking-wider">Annual Revenue (USD)</label>
          <input type="number" value={revenue} onChange={(e) => setRevenue(e.target.value)}
            placeholder="e.g. 10000000"
            className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <div>
          <label className="text-[11px] font-medium text-foreground mb-1.5 block uppercase tracking-wider">AI / Tech Sector</label>
          <button
            onClick={() => setAiEnabled(!aiEnabled)}
            className={`w-full flex items-center justify-between border rounded-md px-4 py-2.5 text-sm transition-all ${
              aiEnabled ? "border-accent bg-accent/5 text-accent" : "border-border bg-background text-muted-foreground"
            }`}
          >
            <span>{aiEnabled ? "AI Sector: ON — 15x Multiple" : "Standard: OFF — 12x Multiple"}</span>
            {aiEnabled ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
          </button>
        </div>
      </div>

      {showResult && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="bg-accent/5 border border-accent/15 rounded-xl p-6 space-y-6">

          {/* KPI row */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Private Valuation (5x)", value: `$${privateVal >= 1e6 ? `${(privateVal / 1e6).toFixed(0)}M` : `${(privateVal / 1e3).toFixed(0)}K`}` },
              { label: `Post-IPO (${postMultiple}x)`, value: `$${postVal >= 1e6 ? `${(postVal / 1e6).toFixed(0)}M` : `${(postVal / 1e3).toFixed(0)}K`}`, accent: true },
              { label: "Capital Gap", value: `+$${capitalGap >= 1e6 ? `${(capitalGap / 1e6).toFixed(0)}M` : `${(capitalGap / 1e3).toFixed(0)}K`}`, accent: true },
            ].map((kpi) => (
              <div key={kpi.label} className="text-center">
                <p className="text-[9px] text-muted-foreground uppercase tracking-widest mb-1">{kpi.label}</p>
                <p className={`font-display text-lg font-bold ${kpi.accent ? "text-accent" : "text-foreground"}`}>{kpi.value}</p>
              </div>
            ))}
          </div>

          {/* Bar chart */}
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData} barSize={80}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
              <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickFormatter={(v) => `$${(v / 1e6).toFixed(0)}M`} />
              <Tooltip
                contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 }}
                formatter={(val: number) => [`$${val.toLocaleString()}`, ""]}
              />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {chartData.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={entry.type === "post" ? "#FF5F1F" : "hsl(var(--muted-foreground))"}
                    className={entry.type === "post" ? "animate-pulse" : ""}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>

          <p className="text-xs text-muted-foreground font-light">
            {aiEnabled
              ? "AI/Tech sector companies typically command a 15x revenue multiple post-Nasdaq listing due to growth premium."
              : "Standard companies see ~12x revenue multiples post-listing. Toggle AI Sector for enhanced projections."}
          </p>

          <BookCTA />
        </motion.div>
      )}
    </div>
  );
};

// ══════════════════════════════════════════════
//  PILLAR 1 — AI Infrastructure Estimator
// ══════════════════════════════════════════════
const AIInfraEstimator = () => {
  const [monthlyOpex, setMonthlyOpex] = useState("");
  const [chipSupport, setChipSupport] = useState(false);
  const { setCalculatorData } = useCalculatorData();

  const opexNum = parseFloat(monthlyOpex) || 0;
  const annualOpex = opexNum * 12;
  const coolingSavings = annualOpex * 0.20; // 20% savings on cooling
  const netOpex = annualOpex - coolingSavings;
  const baseInnovationScore = 60;
  const innovationScore = chipSupport ? Math.min(baseInnovationScore * 1.4, 100) : baseInnovationScore;
  const showResult = opexNum > 0;

  useEffect(() => {
    if (showResult) {
      setCalculatorData({
        tool: "AI Infrastructure Estimator",
        inputs: { monthlyOpexUSD: opexNum, aiChipSupport: chipSupport ? "Yes" : "No" },
        results: {
          annualOpex,
          coolingSavingsUSD: Math.round(coolingSavings),
          netOpexUSD: Math.round(netOpex),
          innovationScore: Math.round(innovationScore),
        },
      });
    }
  }, [monthlyOpex, chipSupport]);

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-[11px] font-medium text-foreground mb-1.5 block uppercase tracking-wider">Monthly Data Centre OpEx (USD)</label>
          <input type="number" value={monthlyOpex} onChange={(e) => setMonthlyOpex(e.target.value)}
            placeholder="e.g. 500000"
            className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <div>
          <label className="text-[11px] font-medium text-foreground mb-1.5 block uppercase tracking-wider">AI Chip Support</label>
          <button
            onClick={() => setChipSupport(!chipSupport)}
            className={`w-full flex items-center justify-between border rounded-md px-4 py-2.5 text-sm transition-all ${
              chipSupport ? "border-accent bg-accent/5 text-accent" : "border-border bg-background text-muted-foreground"
            }`}
          >
            <span>{chipSupport ? "Chip Support: ON — +40% Innovation" : "Chip Support: OFF"}</span>
            {chipSupport ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
          </button>
        </div>
      </div>

      {showResult && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="bg-accent/5 border border-accent/15 rounded-xl p-6 space-y-6">

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Annual OpEx", value: `$${(annualOpex / 1e6).toFixed(1)}M` },
              { label: "Solar Cooling Savings", value: `-$${(coolingSavings / 1e3).toFixed(0)}K`, accent: true },
              { label: "Net OpEx", value: `$${(netOpex / 1e6).toFixed(1)}M` },
              { label: "Innovation Score", value: `${Math.round(innovationScore)}%`, accent: true },
            ].map((kpi) => (
              <div key={kpi.label} className="text-center">
                <p className="text-[9px] text-muted-foreground uppercase tracking-widest mb-1">{kpi.label}</p>
                <p className={`font-display text-base font-bold ${kpi.accent ? "text-accent" : "text-foreground"}`}>{kpi.value}</p>
              </div>
            ))}
          </div>

          {/* Innovation Score visual */}
          <div>
            <p className="text-[11px] font-semibold text-foreground uppercase tracking-wider mb-2">Innovation Score</p>
            <div className="w-full h-4 bg-muted rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${innovationScore}%` }}
                transition={{ duration: 0.8 }}
                className="h-full bg-gradient-accent rounded-full glow-accent"
              />
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-[10px] text-muted-foreground/50">0</span>
              <span className="text-[10px] text-muted-foreground/50">100</span>
            </div>
            <p className="text-xs text-muted-foreground font-light mt-2">
              {chipSupport
                ? "AI Chip Support integration increases your Innovation Score by 40%, signalling stronger IP differentiation to investors."
                : "Enable AI Chip Support to boost your Innovation Score by 40%."}
            </p>
          </div>

          <BookCTA />
        </motion.div>
      )}
    </div>
  );
};

// ══════════════════════════════════════════════
//  Main Section
// ══════════════════════════════════════════════
const tools = [
  { id: "ai-infra" as const, label: "AI Infrastructure", icon: Cpu },
  { id: "real-estate" as const, label: "Real Estate & Solar", icon: Building2 },
  { id: "nasdaq" as const, label: "Nasdaq Pathway", icon: BarChart3 },
];

const PerformanceEnginesSection = () => {
  const [activeTool, setActiveTool] = useState<"ai-infra" | "real-estate" | "nasdaq">("ai-infra");
  const active = tools.find((t) => t.id === activeTool)!;

  return (
    <section id="performance-engines" className="py-28 bg-gradient-subtle">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-accent text-[11px] font-semibold tracking-widest uppercase">The Lab</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4 leading-tight">
            Performance Engines
          </h2>
          <p className="text-muted-foreground leading-relaxed font-light">
            Interactive tools to model your next move — from AI infrastructure savings to real estate ROI and Nasdaq valuation uplift.
          </p>
        </motion.div>

        {/* Tool Switcher */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex items-center gap-0 rounded-full border border-border/50 bg-card/60 backdrop-blur-sm p-1 flex-wrap justify-center">
            {tools.map((tool) => (
              <button
                key={tool.id}
                onClick={() => setActiveTool(tool.id)}
                className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all flex items-center gap-2 ${
                  activeTool === tool.id
                    ? "bg-gradient-accent text-accent-foreground shadow-accent"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <tool.icon size={13} />
                {tool.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          key={activeTool}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-card rounded-xl shadow-elevated border border-border/50 overflow-hidden">
            <div className="px-6 py-4 border-b border-border/50 flex items-center gap-2">
              <active.icon size={14} className="text-accent" />
              <span className="font-display text-sm font-semibold text-card-foreground">{active.label}</span>
              <span className="ml-auto text-[10px] text-accent bg-accent/8 px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                Interactive
              </span>
            </div>

            <div className="p-6">
              {activeTool === "ai-infra" && <AIInfraEstimator />}
              {activeTool === "real-estate" && <RealEstateROI />}
              {activeTool === "nasdaq" && <NasdaqPathway />}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PerformanceEnginesSection;

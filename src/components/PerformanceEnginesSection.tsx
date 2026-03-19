import { useState, useEffect, createContext, useContext } from "react";
import { motion } from "framer-motion";
import { FlaskConical, TrendingUp, Building2, BarChart3 } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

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

// ── Valuation Estimator ──
const sectors: Record<string, number> = {
  "Technology / AI": 12,
  "SaaS": 10,
  "Fintech": 8,
  "Real Estate": 6,
  "Construction": 5,
  "Energy / Solar": 7,
  "Other": 5,
};

const growthMultipliers: Record<string, number> = {
  "0-10%": 0.7,
  "10-25%": 1.0,
  "25-50%": 1.4,
  "50-100%": 1.8,
  "100%+": 2.5,
};

const ValuationEstimator = () => {
  const [revenue, setRevenue] = useState("");
  const [sector, setSector] = useState("");
  const [growth, setGrowth] = useState("");
  const { setCalculatorData } = useCalculatorData();

  const revenueNum = parseFloat(revenue) || 0;
  const baseMultiple = sectors[sector] || 0;
  const growthMult = growthMultipliers[growth] || 0;
  const valuation = revenueNum * baseMultiple * growthMult;
  const showResult = revenueNum > 0 && sector && growth;

  const gaugePercent = Math.min((valuation / (revenueNum * 30)) * 100, 100);

  useEffect(() => {
    if (showResult) {
      setCalculatorData({
        tool: "Company Valuation Estimator",
        inputs: { revenue: revenueNum, sector, growth },
        results: {
          estimatedValuation: valuation,
          baseMultiple,
          growthMultiplier: growthMult,
        },
      });
    }
  }, [revenue, sector, growth]);

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className="text-[11px] font-medium text-foreground mb-1.5 block uppercase tracking-wider">Annual Revenue (USD)</label>
          <input
            type="number"
            value={revenue}
            onChange={(e) => setRevenue(e.target.value)}
            placeholder="e.g. 2000000"
            className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div>
          <label className="text-[11px] font-medium text-foreground mb-1.5 block uppercase tracking-wider">Sector</label>
          <select
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="">Select sector</option>
            {Object.keys(sectors).map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-[11px] font-medium text-foreground mb-1.5 block uppercase tracking-wider">YoY Growth</label>
          <select
            value={growth}
            onChange={(e) => setGrowth(e.target.value)}
            className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="">Select growth rate</option>
            {Object.keys(growthMultipliers).map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </div>
      </div>

      {showResult && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-accent/5 border border-accent/15 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="font-display text-sm font-semibold text-foreground">Estimated Valuation</span>
            <span className="font-display text-2xl font-bold text-accent">
              ${valuation >= 1_000_000 ? `${(valuation / 1_000_000).toFixed(1)}M` : `${(valuation / 1_000).toFixed(0)}K`}
            </span>
          </div>
          <div className="w-full h-3 bg-muted rounded-full overflow-hidden mb-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${gaugePercent}%` }}
              transition={{ duration: 0.8 }}
              className="h-full bg-gradient-accent rounded-full glow-accent"
            />
          </div>
          <div className="flex justify-between">
            <span className="text-[10px] text-muted-foreground/60">Conservative</span>
            <span className="text-[10px] text-muted-foreground/60">Aggressive</span>
          </div>
          <p className="text-xs text-muted-foreground mt-3 font-light">
            Based on {baseMultiple}x revenue multiple for {sector} adjusted by {growth} growth. This is an indicative estimate only.
          </p>
        </motion.div>
      )}
    </div>
  );
};

// ── ROI Real Estate Calculator ──
const SOLAR_EFFICIENCY_BONUS = 15;

const RealEstateROI = () => {
  const [price, setPrice] = useState("");
  const [rentalYield, setRentalYield] = useState("3.5");
  const { setCalculatorData } = useCalculatorData();

  const priceNum = parseFloat(price) || 0;
  const yieldNum = parseFloat(rentalYield) || 0;

  const annualRental = priceNum * (yieldNum / 100);
  const solarBonus = annualRental * (SOLAR_EFFICIENCY_BONUS / 100);
  const totalAnnual = annualRental + solarBonus;
  const baseYield = yieldNum;
  const effectiveYield = priceNum > 0 ? ((totalAnnual / priceNum) * 100) : 0;
  const showResult = priceNum > 0 && yieldNum > 0;

  useEffect(() => {
    if (showResult) {
      setCalculatorData({
        tool: "ROI Prediction — Real Estate",
        inputs: { propertyPriceHKD: priceNum, rentalYield: yieldNum },
        results: {
          annualRental,
          solarBonus,
          effectiveYield: parseFloat(effectiveYield.toFixed(2)),
        },
      });
    }
  }, [price, rentalYield]);

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-[11px] font-medium text-foreground mb-1.5 block uppercase tracking-wider">Property Price (HKD)</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="e.g. 15000000"
            className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div>
          <label className="text-[11px] font-medium text-foreground mb-1.5 block uppercase tracking-wider">Rental Yield (3–4% typical HK)</label>
          <input
            type="number"
            step="0.1"
            min="0"
            max="10"
            value={rentalYield}
            onChange={(e) => setRentalYield(e.target.value)}
            className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </div>

      {showResult && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-accent/5 border border-accent/15 rounded-xl p-6"
        >
          <div className="grid grid-cols-4 gap-4 mb-4">
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Base Yield</p>
              <p className="font-display text-lg font-bold text-foreground">{baseYield.toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Annual Rental</p>
              <p className="font-display text-lg font-bold text-foreground">HK${(annualRental / 1000).toFixed(0)}K</p>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Solar Bonus (+15%)</p>
              <p className="font-display text-lg font-bold text-accent">+HK${(solarBonus / 1000).toFixed(0)}K</p>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Effective Yield</p>
              <p className="font-display text-lg font-bold text-accent">{effectiveYield.toFixed(2)}%</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground font-light">
            Standard HK rental yield of {baseYield}% enhanced by a fixed 15% Solar Efficiency bonus on net returns, bringing effective yield to {effectiveYield.toFixed(2)}%.
          </p>
        </motion.div>
      )}
    </div>
  );
};

// ── Capital Markets ROI Calculator ──
const CapitalMarketsROI = () => {
  const [currentCap, setCurrentCap] = useState("");
  const [preIpoMultiple, setPreIpoMultiple] = useState("3");
  const { setCalculatorData } = useCalculatorData();

  const capNum = parseFloat(currentCap) || 0;
  const multNum = parseFloat(preIpoMultiple) || 0;
  const postListingVal = capNum * multNum;
  const uplift = postListingVal - capNum;
  const showResult = capNum > 0 && multNum > 0;

  useEffect(() => {
    if (showResult) {
      setCalculatorData({
        tool: "ROI Prediction — Capital Markets",
        inputs: { currentValuationUSD: capNum, listingMultiple: multNum },
        results: {
          postListingValuation: postListingVal,
          valueUplift: uplift,
        },
      });
    }
  }, [currentCap, preIpoMultiple]);

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-[11px] font-medium text-foreground mb-1.5 block uppercase tracking-wider">Current Valuation (USD)</label>
          <input
            type="number"
            value={currentCap}
            onChange={(e) => setCurrentCap(e.target.value)}
            placeholder="e.g. 50000000"
            className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div>
          <label className="text-[11px] font-medium text-foreground mb-1.5 block uppercase tracking-wider">Expected Listing Multiple</label>
          <select
            value={preIpoMultiple}
            onChange={(e) => setPreIpoMultiple(e.target.value)}
            className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="2">2x (Conservative)</option>
            <option value="3">3x (Moderate)</option>
            <option value="5">5x (Aggressive)</option>
            <option value="8">8x (High Growth)</option>
          </select>
        </div>
      </div>

      {showResult && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-accent/5 border border-accent/15 rounded-xl p-6"
        >
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Pre-Listing</p>
              <p className="font-display text-lg font-bold text-foreground">
                ${capNum >= 1_000_000 ? `${(capNum / 1_000_000).toFixed(0)}M` : `${(capNum / 1_000).toFixed(0)}K`}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Post-Listing</p>
              <p className="font-display text-lg font-bold text-accent">
                ${postListingVal >= 1_000_000 ? `${(postListingVal / 1_000_000).toFixed(0)}M` : `${(postListingVal / 1_000).toFixed(0)}K`}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Value Uplift</p>
              <p className="font-display text-lg font-bold text-accent">
                +${uplift >= 1_000_000 ? `${(uplift / 1_000_000).toFixed(0)}M` : `${(uplift / 1_000).toFixed(0)}K`}
              </p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground font-light">
            Based on a {multNum}x listing multiple on Nasdaq. Actual results depend on market conditions, financials, and sector dynamics.
          </p>
        </motion.div>
      )}
    </div>
  );
};

// ── Main Section ──
const PerformanceEnginesSection = () => {
  const [activeTool, setActiveTool] = useState<"valuation" | "roi">("valuation");

  return (
    <section className="py-28 bg-gradient-subtle">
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
            Interactive tools to model your next move — from company valuations to real estate ROI and capital markets uplift.
          </p>
        </motion.div>

        <div className="flex justify-center mb-10">
          <div className="inline-flex items-center gap-0 rounded-full border border-border/50 bg-card/60 backdrop-blur-sm p-1">
            <button
              onClick={() => setActiveTool("valuation")}
              className={`px-6 py-2 rounded-full text-xs font-semibold tracking-wide transition-all flex items-center gap-2 ${
                activeTool === "valuation"
                  ? "bg-gradient-accent text-accent-foreground shadow-accent"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <TrendingUp size={14} />
              Company Valuation
            </button>
            <button
              onClick={() => setActiveTool("roi")}
              className={`px-6 py-2 rounded-full text-xs font-semibold tracking-wide transition-all flex items-center gap-2 ${
                activeTool === "roi"
                  ? "bg-gradient-accent text-accent-foreground shadow-accent"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <FlaskConical size={14} />
              ROI Prediction
            </button>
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
              {activeTool === "valuation" ? (
                <>
                  <TrendingUp size={14} className="text-accent" />
                  <span className="font-display text-sm font-semibold text-card-foreground">Company Valuation Estimator</span>
                </>
              ) : (
                <>
                  <FlaskConical size={14} className="text-accent" />
                  <span className="font-display text-sm font-semibold text-card-foreground">ROI Prediction Model</span>
                </>
              )}
              <span className="ml-auto text-[10px] text-accent bg-accent/8 px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                Interactive
              </span>
            </div>

            <div className="p-6">
              {activeTool === "valuation" ? (
                <ValuationEstimator />
              ) : (
                <Tabs defaultValue="real-estate" className="w-full">
                  <TabsList className="mb-6">
                    <TabsTrigger value="real-estate" className="flex items-center gap-1.5">
                      <Building2 size={13} />
                      Real Estate
                    </TabsTrigger>
                    <TabsTrigger value="capital-markets" className="flex items-center gap-1.5">
                      <BarChart3 size={13} />
                      Capital Markets
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="real-estate">
                    <RealEstateROI />
                  </TabsContent>
                  <TabsContent value="capital-markets">
                    <CapitalMarketsROI />
                  </TabsContent>
                </Tabs>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PerformanceEnginesSection;

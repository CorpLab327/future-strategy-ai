import { motion } from "framer-motion";

const nodes = [
  { id: "solar", label: "Solar", x: 10, y: 50, c: "highlight" },
  { id: "battery", label: "Battery", x: 22, y: 22, c: "highlight" },
  { id: "grid", label: "Smart Grid", x: 22, y: 78, c: "highlight" },
  { id: "carbon", label: "Carbon Markets", x: 42, y: 50, c: "primary" },
  { id: "ai", label: "AI Compute", x: 60, y: 22, c: "primary" },
  { id: "data", label: "Data Centers", x: 60, y: 78, c: "primary" },
  { id: "city", label: "Smart Cities", x: 80, y: 50, c: "accent" },
  { id: "mobility", label: "Mobility", x: 92, y: 22, c: "accent" },
  { id: "web3", label: "Web3 & Robotics", x: 92, y: 78, c: "accent" },
];
const edges: [string,string][] = [["solar","battery"],["solar","grid"],["solar","carbon"],["battery","carbon"],["grid","carbon"],["carbon","ai"],["carbon","data"],["carbon","city"],["ai","city"],["data","city"],["city","mobility"],["city","web3"]];
const cv = (c: string) => c === "highlight" ? "hsl(var(--highlight))" : c === "primary" ? "hsl(var(--primary))" : "hsl(var(--accent))";

const EcosystemDiagram = () => (
  <section className="relative py-28 lg:py-36 bg-background overflow-hidden">
    <div className="container max-w-7xl px-6 relative">
      <div className="text-center mb-14">
        <p className="eyebrow mb-4">03 — Ecosystem Map</p>
        <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl mx-auto">One graph. <span className="text-gradient-trinity">Three layers.</span></h2>
        <p className="mt-5 text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">Energy flows left to right — from generation, through carbon and intelligence, into the economies it makes possible.</p>
      </div>
      <div className="relative bg-panel border border-border rounded-xl p-6 sm:p-10 overflow-hidden">
        <div className="absolute inset-0 grid-backdrop-fine opacity-20 pointer-events-none" />
        <div className="relative aspect-[16/9] w-full">
          <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
            {edges.map(([a,b], i) => {
              const na = nodes.find(n=>n.id===a)!, nb = nodes.find(n=>n.id===b)!;
              return <motion.line key={i} x1={na.x} y1={na.y} x2={nb.x} y2={nb.y} stroke="hsl(var(--border))" strokeWidth="0.15"
                initial={{pathLength:0,opacity:0}} whileInView={{pathLength:1,opacity:1}} viewport={{once:true}} transition={{duration:1.2,delay:i*0.05}} />;
            })}
            {edges.map(([a,b], i) => {
              const na = nodes.find(n=>n.id===a)!, nb = nodes.find(n=>n.id===b)!;
              return <motion.circle key={`p-${i}`} r="0.4" fill={cv(na.c)} initial={{cx:na.x,cy:na.y,opacity:0}}
                animate={{cx:[na.x,nb.x], cy:[na.y,nb.y], opacity:[0,1,0]}} transition={{duration:3,repeat:Infinity,delay:i*0.4,ease:"linear"}} />;
            })}
          </svg>
          <div className="absolute inset-0">
            {nodes.map((n, i) => (
              <motion.div key={n.id} initial={{opacity:0,scale:0.8}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} transition={{duration:0.5,delay:i*0.07}}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center" style={{left:`${n.x}%`, top:`${n.y}%`}}>
                <div className="w-3 h-3 rounded-full ring-4 ring-background" style={{background:cv(n.c), boxShadow:`0 0 16px ${cv(n.c)}`}} />
                <span className="mt-2 text-[10px] sm:text-[11px] font-medium text-foreground whitespace-nowrap bg-background/80 px-2 py-0.5 rounded">{n.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-border flex flex-wrap items-center gap-x-8 gap-y-3 justify-center text-[11px] font-mono uppercase tracking-wider">
          <span className="flex items-center gap-2 text-muted-foreground"><span className="w-2 h-2 rounded-full" style={{background:"hsl(var(--highlight))"}} />Energy</span>
          <span className="flex items-center gap-2 text-muted-foreground"><span className="w-2 h-2 rounded-full" style={{background:"hsl(var(--primary))"}} />Intelligence</span>
          <span className="flex items-center gap-2 text-muted-foreground"><span className="w-2 h-2 rounded-full" style={{background:"hsl(var(--accent))"}} />Future Economies</span>
        </div>
      </div>
    </div>
  </section>
);
export default EcosystemDiagram;

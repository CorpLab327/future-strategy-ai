import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

const nodes = [
  { label: "Hong Kong", x: 0.72, y: 0.42, primary: true },
  { label: "Singapore", x: 0.68, y: 0.56, primary: false },
  { label: "Tokyo", x: 0.78, y: 0.32, primary: false },
  { label: "Dubai", x: 0.52, y: 0.40, primary: false },
  { label: "London", x: 0.42, y: 0.26, primary: false },
  { label: "San Francisco", x: 0.18, y: 0.34, primary: false },
  { label: "São Paulo", x: 0.28, y: 0.62, primary: false },
  { label: "Sydney", x: 0.82, y: 0.68, primary: false },
];

const connections = [
  [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [3, 4], [4, 5], [1, 7], [5, 6],
];

const APACBridge = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      const rect = canvas.parentElement!.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resize();
    window.addEventListener("resize", resize);

    const animate = () => {
      time += 0.005;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      connections.forEach(([a, b]) => {
        const ax = nodes[a].x * canvas.width;
        const ay = nodes[a].y * canvas.height;
        const bx = nodes[b].x * canvas.width;
        const by = nodes[b].y * canvas.height;

        const gradient = ctx.createLinearGradient(ax, ay, bx, by);
        const pulse = (Math.sin(time * 2 + a + b) + 1) / 2;
        gradient.addColorStop(0, `rgba(0, 123, 255, ${0.08 + pulse * 0.12})`);
        gradient.addColorStop(0.5, `rgba(255, 102, 0, ${0.06 + pulse * 0.1})`);
        gradient.addColorStop(1, `rgba(0, 123, 255, ${0.08 + pulse * 0.12})`);

        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        const t = (time * 0.3 + a * 0.2) % 1;
        const px = ax + (bx - ax) * t;
        const py = ay + (by - ay) * t;
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 123, 255, ${0.5 + pulse * 0.3})`;
        ctx.fill();
      });

      nodes.forEach((node) => {
        const x = node.x * canvas.width;
        const y = node.y * canvas.height;
        const pulse = (Math.sin(time * 3) + 1) / 2;

        if (node.primary) {
          ctx.beginPath();
          ctx.arc(x, y, 10 + pulse * 4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0, 123, 255, ${0.06 + pulse * 0.04})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(x, y, node.primary ? 5 : 3, 0, Math.PI * 2);
        ctx.fillStyle = node.primary ? "rgba(0, 123, 255, 0.9)" : "rgba(255, 102, 0, 0.7)";
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section id="bridge" className="py-32 relative">
      <div className="container max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-[10px] tracking-[0.4em] uppercase text-accent/70 mb-4">
            [ The APAC-Global Bridge ]
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            The Infrastructure Launchpad
          </h2>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto mt-4 font-light leading-relaxed">
            The O2O shift is happening fastest in the APAC region. We provide the localized technical alpha 
            and global sovereign capital pathways for projects transitioning from a regional Seed round 
            to a global Series A powerhouse.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative w-full aspect-[2/1] bento-card p-0 overflow-hidden bg-gradient-to-br from-background via-secondary/30 to-background"
        >
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
          {nodes.map((node) => (
            <div
              key={node.label}
              className="absolute font-mono text-[9px] tracking-wider uppercase pointer-events-none"
              style={{
                left: `${node.x * 100}%`,
                top: `${node.y * 100}%`,
                transform: "translate(-50%, -180%)",
                color: node.primary ? "hsl(211 100% 50%)" : "hsl(220 10% 46%)",
                fontWeight: node.primary ? 600 : 400,
              }}
            >
              {node.label}
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
          {[
            { label: "Markets", value: "8+" },
            { label: "Infrastructure Nodes", value: "12" },
            { label: "O2O Bridges", value: "Active" },
            { label: "Sovereign Range", value: "APAC→Global" },
          ].map((stat) => (
            <div key={stat.label} className="bento-card text-center py-5 px-3">
              <p className="font-display text-lg font-bold text-foreground">{stat.value}</p>
              <p className="font-mono text-[9px] tracking-wider uppercase text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default APACBridge;

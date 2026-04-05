import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { Brain, Building2, Zap, ArrowRight } from "lucide-react";

const stages = [
  {
    icon: Brain,
    label: "Online",
    subtitle: "AI Models & Data Intelligence",
    color: "primary" as const,
  },
  {
    icon: Building2,
    label: "Offline",
    subtitle: "Real-World Infrastructure & Energy",
    color: "accent" as const,
  },
  {
    icon: Zap,
    label: "Back Online",
    subtitle: "The Proprietary Feedback Loop",
    color: "primary" as const,
  },
];

const O2O2OVisualizer = () => {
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
      time += 0.008;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const radius = Math.min(cx, cy) * 0.65;

      // Draw circular path
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = "hsla(220, 13%, 91%, 0.4)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Animated particles along the circle
      for (let i = 0; i < 12; i++) {
        const angle = (time + (i / 12) * Math.PI * 2) % (Math.PI * 2);
        const px = cx + Math.cos(angle) * radius;
        const py = cy + Math.sin(angle) * radius;
        const isBlue = i % 2 === 0;
        const pulse = (Math.sin(time * 3 + i) + 1) / 2;

        ctx.beginPath();
        ctx.arc(px, py, 2 + pulse * 1.5, 0, Math.PI * 2);
        ctx.fillStyle = isBlue
          ? `hsla(216, 100%, 50%, ${0.3 + pulse * 0.4})`
          : `hsla(32, 100%, 50%, ${0.3 + pulse * 0.4})`;
        ctx.fill();
      }

      // Glow at three anchor points (120° apart)
      for (let i = 0; i < 3; i++) {
        const angle = (i / 3) * Math.PI * 2 - Math.PI / 2;
        const px = cx + Math.cos(angle) * radius;
        const py = cy + Math.sin(angle) * radius;
        const pulse = (Math.sin(time * 2 + i * 2) + 1) / 2;
        const isBlue = i !== 1;

        const grad = ctx.createRadialGradient(px, py, 0, px, py, 20 + pulse * 10);
        grad.addColorStop(0, isBlue
          ? `hsla(216, 100%, 50%, ${0.15 + pulse * 0.1})`
          : `hsla(32, 100%, 50%, ${0.15 + pulse * 0.1})`);
        grad.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.arc(px, py, 20 + pulse * 10, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section className="py-32 relative">
      <div className="container max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-medium text-primary tracking-widest uppercase mb-4">
            The Proprietary Moat
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            Online → Offline → <span className="text-gradient-accent">Back Online.</span>
          </h2>
          <p className="text-muted-foreground text-base max-w-2xl mx-auto mt-5 font-light leading-relaxed">
            Most companies stop at putting AI into the real world. We don't. Real-world infrastructure 
            generates proprietary data that flows back to make the AI smarter — creating a compounding 
            feedback loop that becomes the venture's defensible moat and the foundation for a 
            transformative Series B valuation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative max-w-3xl mx-auto"
        >
          {/* Canvas for animated circle */}
          <div className="relative aspect-square max-w-md mx-auto">
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

            {/* Stage labels positioned around the circle */}
            {stages.map((stage, i) => {
              const angle = (i / 3) * 360 - 90;
              const rad = (angle * Math.PI) / 180;
              const positions = [
                { top: "2%", left: "50%", transform: "translateX(-50%)" },
                { bottom: "10%", right: "2%", transform: "none" },
                { bottom: "10%", left: "2%", transform: "none" },
              ];

              return (
                <motion.div
                  key={stage.label + i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.15 }}
                  className="absolute text-center"
                  style={positions[i] as React.CSSProperties}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2 ${stage.color === "primary" ? "bg-primary/5" : "bg-accent/5"}`}>
                    <stage.icon size={22} strokeWidth={1.5} className={stage.color === "primary" ? "text-primary" : "text-accent"} />
                  </div>
                  <p className="font-display text-sm font-bold text-foreground">{stage.label}</p>
                  <p className="text-[11px] text-muted-foreground font-light">{stage.subtitle}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Linear flow for mobile / smaller context */}
        <div className="flex items-center justify-center gap-3 mt-12">
          {stages.map((stage, i) => (
            <div key={stage.label + i} className="flex items-center gap-3">
              <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${stage.color === "primary" ? "border-primary/15 bg-primary/3" : "border-accent/15 bg-accent/3"}`}>
                <stage.icon size={14} strokeWidth={1.5} className={stage.color === "primary" ? "text-primary" : "text-accent"} />
                <span className="text-xs font-medium text-foreground">{stage.label}</span>
              </div>
              {i < stages.length - 1 && (
                <ArrowRight size={14} className="text-muted-foreground/40" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default O2O2OVisualizer;

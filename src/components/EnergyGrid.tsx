import { useEffect, useRef } from "react";

const EnergyGrid = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const cols = 40;
    const rows = 60;
    const chars = "01アイウエオカキクケコサシスセソタチツテトナニヌネノ=+<>{}[]|/\\".split("");

    interface Drop {
      x: number;
      y: number;
      speed: number;
      opacity: number;
      char: string;
      isGreen: boolean;
      trail: number;
    }

    const drops: Drop[] = [];
    for (let i = 0; i < 120; i++) {
      drops.push({
        x: Math.random(),
        y: Math.random(),
        speed: 0.2 + Math.random() * 0.6,
        opacity: 0.03 + Math.random() * 0.08,
        char: chars[Math.floor(Math.random() * chars.length)],
        isGreen: Math.random() > 0.3,
        trail: 3 + Math.floor(Math.random() * 8),
      });
    }

    const handleScroll = () => {
      scrollRef.current = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = document.documentElement.scrollHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const animate = () => {
      time += 0.008;
      const scroll = scrollRef.current;
      const viewTop = window.scrollY;
      const viewBottom = viewTop + window.innerHeight;

      ctx.clearRect(0, viewTop - 100, canvas.width, window.innerHeight + 200);

      const cellW = canvas.width / cols;
      const cellH = canvas.height / rows;

      // Draw grid lines that pulse with scroll
      const gridIntensity = 0.02 + scroll * 0.03;
      ctx.lineWidth = 0.5;

      for (let i = 0; i <= cols; i++) {
        const x = i * cellW;
        const pulse = Math.sin(time + i * 0.3) * 0.5 + 0.5;
        const isHighlight = i % 5 === 0;
        ctx.beginPath();
        ctx.moveTo(x, viewTop);
        ctx.lineTo(x, viewBottom);
        if (isHighlight) {
          ctx.strokeStyle = `rgba(57, 255, 20, ${gridIntensity * (0.5 + pulse * 0.5)})`;
        } else {
          ctx.strokeStyle = `rgba(57, 255, 20, ${gridIntensity * 0.3})`;
        }
        ctx.stroke();
      }

      for (let j = 0; j <= rows; j++) {
        const y = j * cellH;
        if (y < viewTop - 50 || y > viewBottom + 50) continue;
        const pulse = Math.sin(time + j * 0.2) * 0.5 + 0.5;
        const isHighlight = j % 5 === 0;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        if (isHighlight) {
          ctx.strokeStyle = `rgba(0, 240, 255, ${gridIntensity * (0.4 + pulse * 0.4)})`;
        } else {
          ctx.strokeStyle = `rgba(0, 240, 255, ${gridIntensity * 0.2})`;
        }
        ctx.stroke();
      }

      // Energy pulses along grid lines (horizontal scan lines)
      const scanCount = 3;
      for (let s = 0; s < scanCount; s++) {
        const scanY = ((time * 80 + s * (canvas.height / scanCount)) % (viewBottom - viewTop)) + viewTop;
        const scanGradient = ctx.createLinearGradient(0, scanY - 2, 0, scanY + 2);
        scanGradient.addColorStop(0, "rgba(57, 255, 20, 0)");
        scanGradient.addColorStop(0.5, `rgba(57, 255, 20, ${0.04 + scroll * 0.06})`);
        scanGradient.addColorStop(1, "rgba(57, 255, 20, 0)");
        ctx.fillStyle = scanGradient;
        ctx.fillRect(0, scanY - 15, canvas.width, 30);
      }

      // Code rain drops
      const fontSize = 10;
      ctx.font = `${fontSize}px 'IBM Plex Mono', monospace`;

      drops.forEach((drop) => {
        const x = drop.x * canvas.width;
        let baseY = (drop.y * canvas.height + time * drop.speed * 200) % canvas.height;

        for (let t = 0; t < drop.trail; t++) {
          const y = baseY - t * fontSize * 1.2;
          if (y < viewTop - 50 || y > viewBottom + 50) continue;

          const trailFade = 1 - t / drop.trail;
          const scrollBoost = 1 + scroll * 2;
          const alpha = drop.opacity * trailFade * scrollBoost;

          const c = t === 0 ? drop.char : chars[Math.floor(Math.random() * chars.length)];
          ctx.fillStyle = drop.isGreen
            ? `rgba(57, 255, 20, ${alpha})`
            : `rgba(0, 240, 255, ${alpha})`;
          ctx.fillText(c, x, y);
        }

        // Randomly change head character
        if (Math.random() < 0.05) {
          drop.char = chars[Math.floor(Math.random() * chars.length)];
        }
      });

      // Intersection node glows at grid intersections
      const glowCount = 6;
      for (let g = 0; g < glowCount; g++) {
        const gx = ((Math.sin(time * 0.5 + g * 1.7) + 1) / 2) * canvas.width;
        const gy = ((Math.cos(time * 0.3 + g * 2.3) + 1) / 2) * (viewBottom - viewTop) + viewTop;
        const pulse = (Math.sin(time * 2 + g) + 1) / 2;
        const radius = 20 + pulse * 15;

        const grd = ctx.createRadialGradient(gx, gy, 0, gx, gy, radius);
        const isGreen = g % 2 === 0;
        grd.addColorStop(0, isGreen ? `rgba(57, 255, 20, ${0.06 + scroll * 0.04})` : `rgba(0, 240, 255, ${0.05 + scroll * 0.03})`);
        grd.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grd;
        ctx.fillRect(gx - radius, gy - radius, radius * 2, radius * 2);
      }

      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: 0.7 }}
    />
  );
};

export default EnergyGrid;

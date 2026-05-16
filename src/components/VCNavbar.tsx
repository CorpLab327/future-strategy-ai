import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Investment Strategy", href: "#trinity" },
  { label: "Energy Infrastructure", href: "#alpha" },
  { label: "Future Economies", href: "#visualizer" },
  { label: "Approach", href: "#advantage" },
  { label: "Contact", href: "#diagnostic" },
];

const VCNavbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleClick = (href: string) => {
    setMobileOpen(false);
    const id = href.slice(1);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-light">
      <div className="container flex items-center justify-between h-16 md:h-[72px] max-w-6xl px-6">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-3"
        >
          <span className="font-display text-lg font-bold text-foreground tracking-tight">
            Corporate<span className="text-gradient-yellow">Lab</span>
          </span>
          <span className="hidden sm:inline text-[10px] font-medium text-muted-foreground tracking-wider uppercase border-l border-border pl-3">
            Family Office · Renewable Energy & Future Infrastructure
          </span>
        </button>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleClick(link.href)}
              className="text-[13px] font-medium text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              {link.label}
            </button>
          ))}
        </div>

        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-t border-border overflow-hidden"
          >
            <div className="container py-6 flex flex-col gap-1 max-w-6xl px-6">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleClick(link.href)}
                  className="py-3 text-sm font-medium text-muted-foreground hover:text-primary transition-colors text-left"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default VCNavbar;

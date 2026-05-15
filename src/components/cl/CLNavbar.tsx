import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Vision", to: "/vision" },
  { label: "Matrix", to: "/matrix" },
  { label: "板上 Above", to: "/above-panel" },
  { label: "板下 Below", to: "/below-panel" },
  { label: "AI × Energy", to: "/ai-energy" },
  { label: "Partnerships", to: "/partnerships" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Insights", to: "/insights" },
  { label: "Contact", to: "/contact" },
];

const CLNavbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-dark py-2" : "bg-transparent py-3"
      }`}
    >
      <div className="container max-w-7xl flex items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative w-7 h-7 rounded-sm bg-gradient-to-br from-primary via-accent to-highlight overflow-hidden">
            <div className="absolute inset-0.5 bg-background rounded-sm flex items-center justify-center">
              <span className="text-[10px] font-display font-black text-foreground">CL</span>
            </div>
          </div>
          <div className="leading-none">
            <div className="font-display text-[15px] font-bold tracking-tight text-foreground">
              Corporate Lab
            </div>
            <div className="font-mono text-[9px] tracking-[0.25em] text-muted-foreground uppercase mt-0.5">
              Family Office · Future Infrastructure
            </div>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`text-[12.5px] font-medium transition-colors duration-300 relative ${
                pathname === l.to
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {l.label}
              {pathname === l.to && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-1 left-0 right-0 h-px bg-accent"
                />
              )}
            </Link>
          ))}
        </div>

        <Link to="/#deck" className="hidden lg:inline-flex btn-yellow text-[12px] py-2.5 px-5">
          Access Deck
        </Link>

        <button
          className="lg:hidden text-foreground p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background/95 border-t border-border overflow-hidden"
          >
            <div className="container max-w-7xl px-6 py-6 flex flex-col gap-1">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="py-3 text-sm font-medium text-foreground border-b border-border/50"
                >
                  {l.label}
                </Link>
              ))}
              <Link to="/#deck" className="btn-yellow mt-4 text-sm">
                Access Strategic Deck
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default CLNavbar;
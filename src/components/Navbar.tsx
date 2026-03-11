import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { label: "AI Innovation", href: "/ai-intelligence" },
  { label: "Capital Strategy", href: "/capital-advisory" },
  { label: "Infrastructure", href: "/infrastructure" },
  { label: "Insights", href: "/insights" },
  { label: "AI Diagnostic", href: "/diagnostic" },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-md border-b border-navy-mid/30">
      <div className="container flex items-center justify-between h-16 md:h-[72px]">
        <Link to="/" className="font-display text-xl md:text-2xl font-bold text-primary-foreground tracking-tight">
          Corporate<span className="text-gradient-accent">Lab</span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className={`text-[13px] font-medium tracking-wide transition-colors ${
                location.pathname === link.href
                  ? "text-ice"
                  : "text-primary-foreground/60 hover:text-primary-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/diagnostic"
            className="bg-gradient-accent text-accent-foreground px-5 py-2 rounded-md text-[13px] font-semibold hover:shadow-accent transition-all"
          >
            Free Diagnostic
          </Link>
        </div>

        <button
          className="lg:hidden text-primary-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-primary border-t border-navy-mid/30 overflow-hidden"
          >
            <div className="container py-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-2.5 text-sm font-medium transition-colors ${
                    location.pathname === link.href
                      ? "text-ice"
                      : "text-primary-foreground/60 hover:text-primary-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/diagnostic"
                onClick={() => setMobileOpen(false)}
                className="bg-gradient-accent text-accent-foreground px-5 py-2.5 rounded-md text-sm font-semibold text-center mt-2"
              >
                Free Diagnostic
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

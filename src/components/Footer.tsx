import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-primary py-14 border-t border-navy-mid/30">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div>
            <Link to="/" className="font-display text-xl font-bold text-primary-foreground tracking-tight">
              Corporate<span className="text-gradient-accent">Lab</span>
            </Link>
            <p className="text-primary-foreground/35 text-sm mt-3 leading-relaxed font-light">
              AI-powered capital intelligence platform for founders and SMEs across Asia.
            </p>
          </div>
          <div>
            <h4 className="font-display text-[13px] font-semibold text-primary-foreground mb-4 tracking-wide">Platform</h4>
            <ul className="space-y-2.5">
              {[
                { label: "AI Diagnostic", href: "/diagnostic" },
                { label: "Capital Intelligence", href: "/capital-advisory" },
                { label: "Strategic Advisory", href: "/contact" },
                { label: "Incubator", href: "/apply" },
              ].map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className="text-primary-foreground/35 text-sm hover:text-ice transition-colors font-light">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-[13px] font-semibold text-primary-foreground mb-4 tracking-wide">Resources</h4>
            <ul className="space-y-2.5">
              {[
                { label: "Insights", href: "/insights" },
                { label: "AI Intelligence", href: "/ai-intelligence" },
                { label: "Contact", href: "/contact" },
              ].map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className="text-primary-foreground/35 text-sm hover:text-ice transition-colors font-light">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-[13px] font-semibold text-primary-foreground mb-4 tracking-wide">Company</h4>
            <ul className="space-y-2.5">
              {["About", "Careers", "Privacy", "Terms"].map((l) => (
                <li key={l}>
                  <a href="#" className="text-primary-foreground/35 text-sm hover:text-ice transition-colors font-light">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-primary-foreground/8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/25 text-xs tracking-wide">© 2026 CorporateLab. All rights reserved.</p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((l) => (
              <a key={l} href="#" className="text-primary-foreground/25 text-xs hover:text-ice transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

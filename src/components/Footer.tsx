import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-background py-14 border-t border-border">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div>
            <Link to="/" className="font-display text-xl font-bold text-foreground tracking-tight">
              Suenos<span className="text-gradient-accent">Group</span>
            </Link>
            <p className="text-muted-foreground text-sm mt-3 leading-relaxed font-light">
              AI, infrastructure & capital markets platform — building the next generation of real-world enterprise.
            </p>
            <p className="text-muted-foreground/60 text-[11px] mt-4 leading-relaxed">
              <span className="text-muted-foreground font-medium">Suenos Group Ltd</span>
            </p>
          </div>
          <div>
            <h4 className="font-display text-[13px] font-semibold text-foreground mb-4 tracking-wide">Pillars</h4>
            <ul className="space-y-2.5">
              {[
                { label: "AI & Infrastructure", href: "/ai-intelligence" },
                { label: "Building & Construction", href: "/infrastructure" },
                { label: "Capital Markets", href: "/capital-advisory" },
              ].map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className="text-muted-foreground text-sm hover:text-accent transition-colors font-light">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-[13px] font-semibold text-foreground mb-4 tracking-wide">Resources</h4>
            <ul className="space-y-2.5">
              {[
                { label: "Insights", href: "/insights" },
                { label: "AI Diagnostic", href: "/diagnostic" },
                { label: "Contact", href: "/contact" },
              ].map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className="text-muted-foreground text-sm hover:text-accent transition-colors font-light">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-[13px] font-semibold text-foreground mb-4 tracking-wide">Contact</h4>
            <ul className="space-y-2.5">
              <li><a href="mailto:info@corporatelab.io" className="text-muted-foreground text-sm hover:text-accent transition-colors font-light">info@corporatelab.io</a></li>
              <li><a href="tel:+85298738988" className="text-muted-foreground text-sm hover:text-accent transition-colors font-light">+852 9873 8988</a></li>
              <li><span className="text-muted-foreground text-sm font-light">Hong Kong · London · Dubai</span></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-center sm:text-left">
            <p className="text-muted-foreground/70 text-xs tracking-wide">© 2026 Suenos Group Ltd. All rights reserved.</p>
            <p className="text-muted-foreground/50 text-[10px] mt-1 tracking-wide">CorporateLab is a product of Suenos Group</p>
          </div>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((l) => (
              <a key={l} href="#" className="text-muted-foreground/70 text-xs hover:text-accent transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

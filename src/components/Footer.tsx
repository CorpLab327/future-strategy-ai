import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-background py-14 border-t border-border">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div>
            <Link to="/" className="font-display text-xl font-bold text-foreground tracking-tight">
              Corporate<span className="text-gradient-accent">Lab</span>
            </Link>
            <span className="block text-[9px] font-normal text-muted-foreground/60 tracking-widest uppercase -mt-0.5">
              by Suenos Group Co.
            </span>
            <p className="text-muted-foreground text-sm mt-3 leading-relaxed font-light">
              AI, infrastructure & capital markets consultancy — guiding the next generation of real-world enterprise.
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

        {/* Legal compliance disclaimer */}
        <div className="pt-6 pb-6 border-t border-border mb-4">
          <p className="text-muted-foreground/50 text-[10px] leading-relaxed max-w-4xl">
            Corporate Lab Strategic Fund is a brand of Suenos Group Ltd. Suenos Group Ltd operates strictly as a strategic consultancy and referrer. We do not provide direct money exchange or regulated financial services. All financial, capital markets, and investment-related services described on this website are consultancy and referral services only. Suenos Group Ltd is not licensed as a money service operator, securities dealer, or investment adviser under Hong Kong law. Clients requiring regulated financial services will be referred to appropriately licensed third-party providers.
          </p>
        </div>

        <div className="pt-4 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-center sm:text-left">
            <p className="text-muted-foreground/70 text-xs tracking-wide">© 2026 Suenos Group Ltd. All rights reserved.</p>
            <p className="text-muted-foreground/50 text-[10px] mt-1 tracking-wide">Corporate Lab Strategic Fund is a product of Suenos Group Ltd</p>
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
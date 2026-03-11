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
              AI-powered capital intelligence platform for founders and SMEs worldwide.
            </p>
            <p className="text-primary-foreground/20 text-[11px] mt-4 leading-relaxed">
              A product of <span className="text-primary-foreground/30 font-medium">Suenos Group Ltd</span>
            </p>
          </div>
          <div>
            <h4 className="font-display text-[13px] font-semibold text-primary-foreground mb-4 tracking-wide">Platform</h4>
            <ul className="space-y-2.5">
              {[
                { label: "AI Innovation", href: "/ai-intelligence" },
                { label: "Capital Intelligence", href: "/capital-advisory" },
                { label: "Infrastructure", href: "/infrastructure" },
                { label: "AI Diagnostic", href: "/diagnostic" },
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
            <h4 className="font-display text-[13px] font-semibold text-primary-foreground mb-4 tracking-wide">Contact</h4>
            <ul className="space-y-2.5">
              <li><a href="mailto:info@corporatelab.io" className="text-primary-foreground/35 text-sm hover:text-ice transition-colors font-light">info@corporatelab.io</a></li>
              <li><a href="tel:+85298738988" className="text-primary-foreground/35 text-sm hover:text-ice transition-colors font-light">+852 9873 8988</a></li>
              <li><span className="text-primary-foreground/35 text-sm font-light">Global coverage</span></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-primary-foreground/8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-center sm:text-left">
            <p className="text-primary-foreground/25 text-xs tracking-wide">© 2026 Suenos Group Ltd. All rights reserved.</p>
            <p className="text-primary-foreground/15 text-[10px] mt-1 tracking-wide">CorporateLab is an AI Capital Intelligence Platform by Suenos Group</p>
          </div>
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

const Footer = () => {
  return (
    <footer className="bg-primary py-12 border-t border-navy-light/30">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-8 mb-10">
          <div className="md:col-span-2">
            <span className="font-display text-xl font-bold text-primary-foreground tracking-tight">
              Corporate<span className="text-gradient-gold">Lab</span>
            </span>
            <p className="text-primary-foreground/40 text-sm mt-3 max-w-sm leading-relaxed">
              AI-powered capital advisory platform helping SMEs optimize business strategy, funding, and growth across Asia.
            </p>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold text-primary-foreground mb-4">Platform</h4>
            <ul className="space-y-2">
              {["AI Intelligence", "Capital Advisory", "Deal Room", "Analytics"].map((l) => (
                <li key={l}>
                  <a href="#" className="text-primary-foreground/40 text-sm hover:text-gold transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold text-primary-foreground mb-4">Company</h4>
            <ul className="space-y-2">
              {["About", "Careers", "Blog", "Contact"].map((l) => (
                <li key={l}>
                  <a href="#" className="text-primary-foreground/40 text-sm hover:text-gold transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-primary-foreground/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/30 text-xs">© 2026 CorporateLab. All rights reserved.</p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((l) => (
              <a key={l} href="#" className="text-primary-foreground/30 text-xs hover:text-gold transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

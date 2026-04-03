const VCFooter = () => {
  return (
    <footer id="contact" className="py-20 border-t border-border relative">
      <div className="container max-w-6xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <p className="font-display text-2xl font-bold text-foreground tracking-tight mb-2">
              Corporate<span className="text-gradient-green">Lab</span>
            </p>
            <p className="font-mono text-[9px] tracking-[0.3em] uppercase text-muted-foreground mb-6">
              The Foundry — by Suenos Group Co.
            </p>
            <p className="text-muted-foreground text-sm font-light leading-relaxed max-w-sm">
              Architecting the convergence of AI Intelligence, Physical Infrastructure, and Renewable Energy 
              across the APAC-Global axis.
            </p>
          </div>
          <div className="flex flex-col justify-end">
            <p className="font-mono text-[9px] tracking-[0.3em] uppercase text-primary/50 mb-3">
              [ Encrypted Channel ]
            </p>
            <a href="mailto:info@corporatelab.io" className="font-mono text-sm text-foreground hover:text-primary transition-colors tracking-wider">
              info@corporatelab.io
            </a>
            <p className="font-mono text-[10px] text-muted-foreground mt-2 tracking-wider">
              Hong Kong SAR
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <p className="font-mono text-[9px] text-muted-foreground/40 leading-relaxed max-w-4xl tracking-wider">
            Corporate Lab is a brand of Suenos Group Ltd. Suenos Group Ltd operates strictly as a strategic consultancy and referrer. 
            We do not provide direct money exchange or regulated financial services. All content is for informational purposes only 
            and does not constitute financial advice. Data is handled according to HK PDPO standards.
          </p>
          <p className="font-mono text-[9px] text-muted-foreground/30 mt-3 tracking-wider">
            © {new Date().getFullYear()} Suenos Group Ltd. All rights reserved. // SYS.STATUS: ONLINE
          </p>
        </div>
      </div>
    </footer>
  );
};

export default VCFooter;

import { ArrowRight } from "lucide-react";

const VCFooter = () => {
  return (
    <footer id="contact" className="py-24 border-t border-border relative bg-background">
      <div className="container max-w-6xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">
          <div>
            <p className="font-display text-2xl font-bold text-foreground tracking-tight mb-1">
              Corporate<span className="text-gradient-blue">Lab</span>
            </p>
            <p className="text-xs font-medium text-muted-foreground tracking-wider uppercase mb-6">
              Strategic Fund — by Suenos Group Co.
            </p>
            <p className="text-muted-foreground text-sm font-light leading-relaxed max-w-sm mb-8">
              A Strategic Infrastructure Foundry investing capital, technical time, and resources 
              into AI & Infrastructure ventures across the APAC-Global axis.
            </p>
            <a href="#diagnostic" className="btn-primary inline-flex items-center gap-2 group">
              Start the Conversation
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
          <div className="flex flex-col justify-end">
            <p className="text-xs font-medium text-primary uppercase tracking-wider mb-4">
              Contact
            </p>
            <a href="mailto:info@corporatelab.io" className="text-sm text-foreground hover:text-primary transition-colors tracking-wide mb-1">
              info@corporatelab.io
            </a>
            <p className="text-sm text-muted-foreground tracking-wide">
              Hong Kong SAR
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <p className="text-[11px] text-muted-foreground/50 leading-relaxed max-w-4xl">
            Corporate Lab Strategic Fund is a brand of Suenos Group Ltd. Suenos Group Ltd operates strictly as a strategic consultancy and referrer. 
            We do not provide direct money exchange or regulated financial services. All content is for informational purposes only 
            and does not constitute financial advice. Data is handled according to HK PDPO standards.
          </p>
          <p className="text-[11px] text-muted-foreground/35 mt-3">
            © {new Date().getFullYear()} Suenos Group Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default VCFooter;

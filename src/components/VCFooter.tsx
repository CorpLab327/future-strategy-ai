const VCFooter = () => {
  return (
    <footer className="py-16 border-t border-border">
      <div className="container max-w-6xl px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg font-bold text-foreground tracking-tight">
              Corporate<span className="text-gradient-accent">Lab</span>
            </p>
            <p className="text-muted-foreground text-xs mt-1">by Suenos Group Co.</p>
          </div>
          <div className="flex items-center gap-8">
            {["Portfolio", "Thesis", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-muted-foreground text-xs tracking-wide hover:text-foreground transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-border">
          <p className="text-muted-foreground/50 text-[10px] leading-relaxed max-w-4xl">
            Corporate Lab is a brand of Suenos Group Ltd. Suenos Group Ltd operates strictly as a strategic consultancy and referrer. We do not provide direct money exchange or regulated financial services. All investment-related content is for informational purposes only and does not constitute financial advice.
          </p>
          <p className="text-muted-foreground/40 text-[10px] mt-3">
            © {new Date().getFullYear()} Suenos Group Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default VCFooter;

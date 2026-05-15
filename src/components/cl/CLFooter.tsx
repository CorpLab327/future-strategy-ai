import { Link } from "react-router-dom";

const cols = [
  {
    title: "Ecosystem",
    links: [
      { label: "Vision & Philosophy", to: "/vision" },
      { label: "Investment Matrix", to: "/matrix" },
      { label: "板上 Above the Panel", to: "/above-panel" },
      { label: "板下 Below the Panel", to: "/below-panel" },
    ],
  },
  {
    title: "Convergence",
    links: [
      { label: "ESG & Infrastructure", to: "/esg" },
      { label: "AI × Energy", to: "/ai-energy" },
      { label: "Strategic Partnerships", to: "/partnerships" },
      { label: "Portfolio", to: "/portfolio" },
    ],
  },
  {
    title: "Intelligence",
    links: [
      { label: "Insights", to: "/insights" },
      { label: "Strategic Deck", to: "/#deck" },
      { label: "Contact", to: "/contact" },
    ],
  },
];

const CLFooter = () => {
  return (
    <footer className="relative border-t border-border bg-background">
      <div className="container max-w-7xl px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-16">
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-5">
              <div className="relative w-8 h-8 rounded-sm bg-gradient-to-br from-primary via-accent to-highlight">
                <div className="absolute inset-0.5 bg-background rounded-sm flex items-center justify-center">
                  <span className="text-[11px] font-display font-black">CL</span>
                </div>
              </div>
              <span className="font-display text-lg font-bold">Corporate Lab</span>
            </div>
            <p className="font-display text-2xl font-bold leading-tight mb-4">
              Energy is the root of <span className="text-gradient-trinity">future civilization.</span>
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              A future-focused family office building the bridge between renewable energy,
              AI infrastructure, and the economies of the next century.
            </p>
          </div>

          {cols.map((c) => (
            <div key={c.title} className="md:col-span-2">
              <p className="eyebrow mb-5">{c.title}</p>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="text-[13px] text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-2">
            <p className="eyebrow mb-5">Presence</p>
            <ul className="space-y-3 text-[13px] text-muted-foreground">
              <li>Hong Kong</li>
              <li>Singapore</li>
              <li>London</li>
              <li>Dubai</li>
            </ul>
          </div>
        </div>

        <div className="hairline mb-8" />

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 text-[11px] text-muted-foreground">
          <p className="font-mono tracking-wider uppercase">
            © {new Date().getFullYear()} Corporate Lab · Suenos Group
          </p>
          <p className="max-w-2xl leading-relaxed">
            Corporate Lab is a private family office. All material on this site is for informational
            purposes only and does not constitute investment, legal, or tax advice. Information is
            handled in accordance with the Hong Kong Personal Data (Privacy) Ordinance.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default CLFooter;
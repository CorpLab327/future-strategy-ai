import { motion } from "framer-motion";
import { Factory, Scale } from "lucide-react";
import Page from "@/site/Layout";
import { useT } from "@/site/i18n";
import { AsSeenOn, PageHero, Section, Tile, TrackRecord, reveal } from "@/site/blocks";

const About = () => {
  const t = useT();
  const founders: [string, string, string[]][] = [
    ["Kent Zhao (招俊健)", t("Co-founder", "聯合創辦人"), [t("Built GANKER and GEIO", "打造 GANKER 及 GEIO"), "36Kr 36 Under 36", t("Shenzhen High-Level Talent", "深圳市高層次人才")]],
    ["Winson Kwok (郭澤庭)", t("Co-founder", "聯合創辦人"), [t("Scaled companies across China and international markets", "於中國及國際市場拓展企業"), t("Cross-border investor in AI and tech ventures", "跨境 AI 及科技投資者")]],
  ];
  return (
    <Page title={t("About Corporate Lab – Founders & Track Record", "關於 Corporate Lab－創辦人及往績")} description={t("The founders behind GANKER and GEIO. Hong Kong trust, Shenzhen speed.", "GANKER 及 GEIO 背後的創辦人。香港信譽，深圳速度。")} path="/about">
      <PageHero eyebrow={t("About", "關於我們")} title={t("The maker, not a reseller", "我們是製造者，不是代理商")} />
      <section className="px-5 pb-16 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2">
          {founders.map(([n, r, pts]) => (
            <motion.div {...reveal} key={n} className="rounded-3xl border border-border bg-card p-8">
              <div className="mb-6 grid h-16 w-16 place-items-center rounded-full bg-primary/15 font-display text-2xl font-bold text-primary">{n[0]}</div>
              <h3 className="font-display text-2xl font-bold uppercase">{n}</h3>
              <p className="font-mono text-xs uppercase text-muted-foreground">{r}</p>
              <ul className="mt-5 space-y-2 text-sm">{pts.map((p) => <li key={p} className="flex gap-2"><span className="text-primary">▸</span>{p}</li>)}</ul>
            </motion.div>
          ))}
        </div>
      </section>
      <Section eyebrow={t("How we work", "營運模式")} title={t("Hong Kong trust, Shenzhen speed", "香港信譽，深圳速度")} alt>
        <div className="grid gap-4 md:grid-cols-2">
          <Tile icon={Scale} title={t("Hong Kong law", "香港法律")} sub={t("Contracts and IP terms under Hong Kong law.", "合約及知識產權條款受香港法律管轄。")} />
          <Tile icon={Factory} title={t("Shenzhen engineering", "深圳工程")} sub={t("Engineering and production in Shenzhen.", "工程及生產於深圳進行。")} accent />
        </div>
      </Section>
      <Section eyebrow={t("Track record", "往績")} title={t("Proven at scale", "規模化驗證")}>
        <TrackRecord /><AsSeenOn />
      </Section>
    </Page>
  );
};
export default About;

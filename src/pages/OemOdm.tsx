import { Fragment } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Bot, Box, Brain, Factory, Lightbulb, Rocket, Sparkles, Truck, Wrench } from "lucide-react";
import Page from "@/site/Layout";
import { useT } from "@/site/i18n";
import { NdaBadge, PageHero, Section, Tile, reveal } from "@/site/blocks";
import QuoteForm from "@/site/QuoteForm";
import { Button } from "@/components/ui/button";

const OemOdm = ({ home = false }: { home?: boolean }) => {
  const t = useT();
  const path: [React.ElementType, string][] = [
    [Lightbulb, t("Idea", "構想")], [Wrench, t("Engineering", "工程")], [Brain, t("AI software", "AI 軟件")],
    [Truck, t("Supply chain", "供應鏈")], [Factory, t("Mass production", "量產")], [Box, t("Product", "產品")],
  ];
  const stages = [t("Concept", "概念"), t("Design", "設計"), t("Engineering", "工程"), t("Software", "軟件"), t("Tooling", "模具"), t("Production", "生產")];
  const process = [t("Discover", "探索"), t("Design", "設計"), t("Prototype", "原型"), t("Validate", "驗證"), t("Pilot run", "試產"), t("Produce", "量產")];
  const stairs: [string, string][] = [
    [t("Prototype Sprint", "原型衝刺"), "HK$[__]"], [t("ODM Full Build", "ODM 全案開發"), "HK$[__]"], [t("OEM Production", "OEM 生產"), t("HK$[__]/unit · MOQ [__]", "HK$[__]／件 · 最低訂量 [__]")],
  ];
  const rows: [string, string, string, string][] = [
    [t("Own core tech", "自有核心技術"), t("Rarely", "甚少"), t("No", "沒有"), t("Yes — patented modules", "有——專利模組")],
    [t("AI software in-house", "自家 AI 軟件"), t("No", "沒有"), t("Sometimes", "有時"), t("Yes", "有")],
    [t("Shenzhen mass production", "深圳量產"), t("Yes", "有"), t("No", "沒有"), t("Yes", "有")],
    [t("Own robots already in market", "自家機械人已上市"), t("No", "沒有"), t("No", "沒有"), t("Yes — GANKER, GEIO, Jenna AI", "有——GANKER、GEIO、Jenna AI")],
    [t("Hong Kong contracts & IP terms", "香港合約及知識產權條款"), t("Rarely", "甚少"), t("Sometimes", "有時"), t("Yes", "有")],
  ];
  const cols = [t("Typical factory", "一般工廠"), t("Design studio", "設計工作室"), "Corporate Lab"];
  const cta = (
    <div className="mt-8 flex flex-wrap items-center gap-4">
      <Button asChild size="lg" className="rounded-full"><a href="#discovery">{t("Book a discovery call (NDA available)", "預約初步洽談（可簽保密協議）")}<ArrowRight /></a></Button>
      <NdaBadge />
    </div>
  );
  return (
<Page className="theme-oem" title={t("AI Robot OEM & ODM | Corporate Lab", "AI 機械人 OEM 及 ODM｜Corporate Lab")} description={t("Your robot idea, built — engineering, AI software, supply chain and mass production by the team behind GANKER and GEIO.", "由 GANKER 及 GEIO 團隊把你的機械人構想變成產品：工程、AI 軟件、供應鏈及量產。")} path={home ? "/" : "/oem-odm"}>
      <PageHero eyebrow={t("AI Robot OEM & ODM", "AI 機械人 OEM 及 ODM")} title={t("Your robot idea, built — by the team behind GANKER and GEIO", "你的機械人構想，由 GANKER 及 GEIO 團隊實現")}>{cta}</PageHero>

      <Section eyebrow={t("The path", "產品之路")} title={t("Four walls between an idea and a product", "由構想到產品的四道牆")} alt>
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {path.map(([Icon, l], i) => (
            <motion.div {...reveal} key={l} className={`rounded-2xl border p-5 text-center ${i === 0 || i === 5 ? "border-primary bg-primary/10" : "border-border bg-card"}`}>
              <Icon className="mx-auto text-primary" size={26} /><p className="mt-3 font-display text-base font-bold uppercase">{l}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section eyebrow="ODM vs OEM" title={t("Where you start decides what we do", "你的起點決定我們的分工")}>
        <div className="overflow-x-auto"><div className="min-w-[640px]">
          <div className="grid grid-cols-6 gap-2">{stages.map((s) => <span key={s} className="rounded-full border border-border py-2 text-center font-mono text-[11px] uppercase">{s}</span>)}</div>
          <div className="mt-4 grid grid-cols-6 gap-2">
            <div className="col-span-6 rounded-2xl bg-primary px-5 py-4 text-primary-foreground"><b className="font-display uppercase">ODM</b> — {t("You bring an idea — we deliver everything", "你帶來構想，我們交付一切")}</div>
            <div className="col-span-2 col-start-5 rounded-2xl border border-primary px-5 py-4"><b className="font-display uppercase text-primary">OEM</b> — {t("You bring a design", "你提供設計")}</div>
          </div>
        </div></div>
      </Section>

      <Section eyebrow={t("Process", "流程")} title={t("Gated at every step", "每一步設把關")} alt>
        <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
          {process.map((p, i) => (
            <Fragment key={p}>
              <motion.div {...reveal} className="flex-1 rounded-2xl border border-border bg-card p-4 text-center">
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span><p className="mt-1 font-display text-lg font-bold uppercase">{p}</p>
              </motion.div>
              {i < 5 && <span title="Go / no-go" className="mx-auto h-4 w-4 shrink-0 rotate-45 border-2 border-primary bg-background" />}
            </Fragment>
          ))}
        </div>
        <p className="mt-4 flex items-center gap-2 font-mono text-xs uppercase text-muted-foreground"><span className="h-3 w-3 rotate-45 border-2 border-primary" />{t("Go / no-go gate", "通過／停止關卡")}</p>
      </Section>

      <Section eyebrow={t("Who we serve", "服務對象")} title={t("Built for builders", "為創造者而設")}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Tile icon={Rocket} title={t("Startups", "初創企業")} /><Tile icon={Sparkles} title={t("IP brands", "IP 品牌")} />
          <Tile icon={BookOpen} title={t("Education", "教育")} /><Tile icon={Bot} title={t("Service robots", "服務型機械人")} />
        </div>
      </Section>

      <Section eyebrow={t("Packages", "方案")} title={t("Step up as you scale", "按規模逐步升級")} alt>
        <div className="grid items-end gap-4 md:grid-cols-3">
          {stairs.map(([n, p], i) => (
            <motion.div {...reveal} key={n} className="rounded-3xl border border-border bg-card p-6" style={{ minHeight: `${12 + i * 4}rem` }}>
              <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
              <p className="mt-2 font-display text-2xl font-bold uppercase">{n}</p>
              <p className="mt-2 text-lg text-primary">{p}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section eyebrow={t("Platform applications", "平台應用")} title={t("From combat robots to everyday applications", "從競技機械人到日常應用")}>
        <div className="grid gap-4 md:grid-cols-3">
          <Tile icon={Wrench} title={t("Service robot joints", "服務型機械人關節")} sub={t("Core-joint development focused on precision, responsive motion, safety and modular maintenance.", "核心關節研發聚焦精準控制、快速響應、安全及模組化維護。") } />
          <Tile icon={Bot} title={t("Housekeeping robotics", "家居服務機械人")} badge={t("In development", "研發中")} sub={t("A development programme exploring autonomous navigation, object recognition and natural-language control for the home.", "研發項目探索家居自主導航、物件識別及自然語言操控。") } />
          <Tile icon={Sparkles} title="Jenna AI" badge={t("In production", "已量產")} sub={t("A conversational ride-on companion combining movement and LLM voice interaction; in mass production since 2025.", "結合動作與大語言模型語音互動的乘騎伙伴；2025 年起量產。") } />
        </div>
      </Section>

      <Section eyebrow={t("Comparison", "比較")} title={t("The only partner with all five", "唯一五項兼備的伙伴")}>
        <div className="hidden overflow-hidden rounded-2xl border border-border md:block">
          <table className="w-full text-left text-sm">
            <thead className="bg-card"><tr><th className="p-4" />{cols.map((c, i) => <th key={c} className={`p-4 font-display uppercase ${i === 2 ? "text-primary" : ""}`}>{c}</th>)}</tr></thead>
            <tbody>{rows.map(([r, ...v]) => <tr key={r} className="border-t border-border"><td className="p-4 font-medium">{r}</td>{v.map((x, i) => <td key={i} className={`p-4 ${i === 2 ? "font-semibold text-primary" : "text-muted-foreground"}`}>{x}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <div className="grid gap-3 md:hidden">
          {rows.map(([r, ...v]) => (
            <div key={r} className="rounded-2xl border border-border bg-card p-4">
              <p className="font-display font-bold uppercase">{r}</p>
              {v.map((x, i) => <p key={i} className={`mt-1 flex justify-between gap-4 text-sm ${i === 2 ? "text-primary" : "text-muted-foreground"}`}><span>{cols[i]}</span><span className="text-right">{x}</span></p>)}
            </div>
          ))}
        </div>
      </Section>

      <section id="discovery" className="scroll-mt-20 px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div><h2 className="font-display text-4xl font-bold uppercase sm:text-5xl">{t("Book a discovery call", "預約初步洽談")}</h2><div className="mt-5"><NdaBadge /></div></div>
          <QuoteForm full defaultType="odm" />
        </div>
      </section>
    </Page>
  );
};
export default OemOdm;

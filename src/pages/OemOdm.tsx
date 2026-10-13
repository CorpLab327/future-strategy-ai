import { Fragment } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Bot, Rocket, Sparkles, Wrench } from "lucide-react";
import Page from "@/site/Layout";
import { useT } from "@/site/i18n";
import { HeroVideo } from "@/site/HeroVideo";
import { NdaBadge, PageHero, Section, Tile, reveal } from "@/site/blocks";
import QuoteForm from "@/site/QuoteForm";
import { Button } from "@/components/ui/button";
import OemTechnologyMap from "@/site/OemTechnologyMap";
import f1661 from "@/assets/oem/factory-p1661.jpg.asset.json";
import f1553 from "@/assets/oem/factory-p1553.jpg.asset.json";
import f1554 from "@/assets/oem/factory-p1554.jpg.asset.json";
import f1660 from "@/assets/oem/factory-p1660.jpg.asset.json";
import f1552 from "@/assets/oem/factory-p1552.jpg.asset.json";

const factoryPhotos = [f1661, f1553, f1554, f1660, f1552].map((a) => a.url);

const OemOdm = ({ home = false }: { home?: boolean }) => {
  const t = useT();
  const stages = [t("Concept", "概念"), t("Design", "設計"), t("Engineering", "工程"), t("Software", "軟件"), t("Tooling", "模具"), t("Production", "生產")];
  const process = [
    [t("Discover", "探索"), t("2 weeks", "2 週")], [t("Design", "設計"), t("3 weeks", "3 週")],
    [t("Prototype", "原型"), t("8 weeks", "8 週")], [t("Validate", "驗證"), t("4 weeks", "4 週")],
    [t("Pilot run", "試產"), t("8 weeks", "8 週")], [t("Mass production", "量產"), t("Quoted separately", "另行報價")],
  ];
  const stairs: [string, string, string][] = [
    [t("Design → Prototype", "設計 → 原型"), "USD 300,000–500,000", t("OEM design and prototype development", "OEM 設計及原型開發")],
    [t("Validate → Pilot run", "驗證 → 試產"), "USD 500,000–700,000", t("Validation, pilot run and mass-production readiness", "驗證、試產及量產準備")],
    [t("OEM Production", "OEM 生產"), t("Quoted separately", "另行報價"), t("First run: MOQ 50 units · Subsequent runs: MOQ 200 units", "首批最低訂量：50 件 · 後續批次最低訂量：200 件")],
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
<Page className="theme-oem" title={t("AI Robot OEM & ODM | Corporate Lab", "AI 機械人 OEM 及 ODM｜Corporate Lab")} description={t("Your robot idea, built — engineering, AI software, supply chain and mass production from one team.", "由單一團隊把你的機械人構想變成產品：工程、AI 軟件、供應鏈及量產。")} path={home ? "/" : "/oem-odm"}>
      <HeroVideo eyebrow={t("AI Robot OEM & ODM", "AI 機械人 OEM 及 ODM")} title={t("Your robot idea, built", "你的機械人構想，由我們實現")}>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button asChild size="lg" className="rounded-full"><a href="#discovery">{t("Book a discovery call (NDA available)", "預約初步洽談（可簽保密協議）")}<ArrowRight /></a></Button>
          <Button asChild size="lg" variant="outline" className="rounded-full border-hero-foreground/40 bg-transparent text-hero-foreground hover:bg-hero-foreground/10 hover:text-hero-foreground"><Link to="/technology">{t("Our technology", "核心技術")}</Link></Button>
        </div>
      </HeroVideo>
      <div id="after-hero" />

      <Section eyebrow={t("Modular expertise", "模組化技術")} title={t("Four technologies. Your starting point.", "四大技術，由你選擇起點。")}> 
        <OemTechnologyMap />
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

      <Section eyebrow={t("OEM timeline", "OEM 時間表")} title={t("From discovery to production", "由探索到量產")} alt>
        <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
          {process.map(([p, duration], i) => (
            <Fragment key={p}>
              <motion.div {...reveal} className="flex-1 rounded-2xl border border-border bg-card p-4 text-center">
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span><p className="mt-1 font-display text-lg font-bold uppercase">{p}</p>
                 <p className="mt-3 text-sm font-medium text-primary">{duration}</p>
              </motion.div>
              {i < 5 && <span title="Go / no-go" className="mx-auto h-4 w-4 shrink-0 rotate-45 border-2 border-primary bg-background" />}
            </Fragment>
          ))}
        </div>
        <p className="mt-4 flex items-center gap-2 font-mono text-xs uppercase text-muted-foreground"><span className="h-3 w-3 rotate-45 border-2 border-primary" />{t("Go / no-go gate", "通過／停止關卡")}</p>
        <p className="mt-6 max-w-3xl text-sm text-muted-foreground">{t("Prototype target: approximately 12 weeks. The stages above total 13 weeks if sequential; the project schedule is agreed during discovery.", "原型目標：約 12 週。以上階段若順序進行共需 13 週；項目時間表於探索階段確認。")}</p>
      </Section>

      <Section eyebrow={t("Production", "生產")} title={t("From prototype to production line", "由原型到生產線")} alt>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {factoryPhotos.map((src, i) => (
            <motion.figure {...reveal} key={src} className={`overflow-hidden rounded-xl border border-border ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
              <img src={src} alt={t("Robot assembly line", "機械人組裝生產線")} loading="lazy" className="h-full min-h-40 w-full object-cover" />
            </motion.figure>
          ))}
        </div>
      </Section>

      <Section eyebrow={t("Who we serve", "服務對象")} title={t("Built for builders", "為創造者而設")}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Tile icon={Rocket} title={t("Startups", "初創企業")} /><Tile icon={Sparkles} title={t("IP brands", "IP 品牌")} />
          <Tile icon={BookOpen} title={t("Education", "教育")} /><Tile icon={Bot} title={t("Service robots", "服務型機械人")} />
        </div>
      </Section>

      <Section eyebrow={t("OEM investment · USD", "OEM 投資 · 美元")} title={t("A clear budget for each phase", "每個階段，預算清晰")} alt>
        <div className="grid gap-4 md:grid-cols-3">
          {stairs.map(([n, p, detail], i) => (
            <motion.div {...reveal} key={n} className="rounded-2xl border border-border bg-card p-6">
              <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
              <p className="mt-2 font-display text-2xl font-bold uppercase">{n}</p>
              <p className="mt-4 text-lg font-medium text-primary">{p}</p>
              <p className="mt-3 text-sm text-muted-foreground">{detail}</p>
            </motion.div>
          ))}
        </div>
        <p className="mt-5 text-sm text-muted-foreground">{t("All prices in USD. Production unit pricing, individual modules and ODM projects are quoted separately.", "所有價格以美元計算。生產單價、個別模組及 ODM 項目另行報價。")}</p>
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

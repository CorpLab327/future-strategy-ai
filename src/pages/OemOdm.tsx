import { Fragment } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Page from "@/site/Layout";
import { SEO_ROUTES } from "@/site/seoRoutes";
import { useT } from "@/site/i18n";
import { HeroVideo } from "@/site/HeroVideo";
import { NdaBadge, Section, reveal } from "@/site/blocks";
import QuoteForm from "@/site/QuoteForm";
import { Button } from "@/components/ui/button";
import WhatWeBuild from "@/site/WhatWeBuild";
import RobotBuyerLinks from "@/site/RobotBuyerLinks";
import { SERVICES_LD } from "@/site/servicesData";
import { HARDWARE_PROTOTYPE_WEEKS } from "@/site/hardwareTerms";
import f1661 from "@/assets/oem/factory-p1661.jpg.asset.json";
import f1553 from "@/assets/oem/factory-p1553.jpg.asset.json";
import f1554 from "@/assets/oem/factory-p1554.jpg.asset.json";
import f1660 from "@/assets/oem/factory-line-a.jpg.asset.json";
import f1552 from "@/assets/oem/factory-line-b.jpg.asset.json";

const factoryPhotos = [
  { asset: f1661, en: "Production line with workstations for assembly and quality control", zh: "設有組裝及品質控制工作站的生產線" },
  { asset: f1553, en: "Technicians assembling units beside trays of mechanical sub-assemblies", zh: "技術員在盛放機械分組件的托盤旁組裝產品" },
  { asset: f1554, en: "Assembly team working beside shelves of completed dark-coloured units", zh: "組裝團隊在成品深色機身的擱架旁工作" },
  { asset: f1660, en: "Technicians inspecting assembled units along a production workbench", zh: "技術員沿生產工作台檢查已組裝的產品" },
  { asset: f1552, en: "Technicians assembling joint sub-assemblies at a workbench", zh: "技術員於工作台組裝關節分組件" },
];

const OemOdm = ({ home = false }: { home?: boolean }) => {
  const t = useT();
  const process = [
    [t("Discover", "探索"), t("2 weeks", "2 週")], [t("Design", "設計"), t("3 weeks", "3 週")],
    [t("Prototype", "原型"), t("8 weeks", "8 週")], [t("Validate", "驗證"), t("4 weeks", "4 週")],
    [t("Pilot run", "試產"), t("8 weeks", "8 週")], [t("Mass production", "量產"), t("Quoted separately", "另行報價")],
  ];
  const stairs: [string, string, string][] = [
    [t("0 → Design complete → First prototype shipped", "由零 → 完成設計 → 寄出第一台原型機"), t("From USD 78,000", "USD 78,000 起"), t("Integrated hardware and software development to a working prototype", "軟硬一體化開發，直至完成可運作的原型機")],
    [t("Validate → Pilot run", "驗證 → 試產"), t("Quoted separately", "另行報價"), t("Validation, pilot run and mass-production readiness", "驗證、試產及量產準備")],
    [t("OEM Production", "OEM 生產"), t("Quoted separately", "另行報價"), t("First run: MOQ 50 units · Subsequent runs: MOQ 200 units", "首批最低訂量：50 件 · 後續批次最低訂量：200 件")],
  ];
  const rows: [string, string, string, string][] = [
    [t("Own core tech", "自有核心技術"), t("No", "沒有"), t("No", "沒有"), t("Yes ", "有")],
    [t("AI software in-house", "自家 AI 軟件"), t("No", "沒有"), t("No", "沒有"), t("Yes", "有")],
    [t("Own mass-production line", "自家量產線"), t("Yes", "有"), t("No", "沒有"), t("Yes", "有")],
    [t("Own robots already in market", "自家機械人已上市"), t("No", "沒有"), t("No", "沒有"), t("Yes ", "有")],
    [t("Hong Kong contracts & IP terms", "香港合約及知識產權條款"), t("No", "沒有"), t("Yes", "有"), t("Yes", "有")],
  ];
  rows.push([t("Electronics, firmware and on-device AI in-house", "電子、韌體及裝置端 AI 自家開發"), "—", "—", t("Yes", "有")]);
  const cols = [t("Typical factory", "一般工廠"), t("Design studio", "設計工作室"), "Corporate Lab"];
  return (
<Page className="theme-oem" title={t(SEO_ROUTES["/"].title, "實體 AI 與智能硬件開發｜Corporate Lab")} description={t(SEO_ROUTES["/"].description, "Corporate Lab 設計、製作原型並製造機械人、實體 AI 裝置及內嵌 AI 的智能產品。首台原型 USD 78,000 起。")} path={home ? "/" : "/oem-odm"} jsonLd={SERVICES_LD}>
      <HeroVideo eyebrow={t("Robots · Physical AI devices · Smart hardware", "機械人 · 實體 AI 裝置 · 智能硬件")} title={t("FROM IDEA TO PRODUCTION.", "從構想到量產。")}>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-hero-foreground/80">{t("We design, engineer and build robots, physical AI devices and smart products with AI on board, covering electronics, firmware, mechanics and industrial design, under one team. First working prototype from USD 78,000.", "我們由同一團隊設計、工程開發並製造機械人、實體 AI 裝置及內嵌 AI 的智能產品，涵蓋電子、韌體、機械及工業設計。首台可運作原型 USD 78,000 起。")}</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button asChild size="lg" className="rounded-full"><a href="#discovery">{t("Book a discovery call (NDA available)", "預約初步洽談（可簽保密協議）")}<ArrowRight /></a></Button>
          <Button asChild size="lg" variant="outline" className="rounded-full border-hero-foreground/40 bg-transparent text-hero-foreground hover:bg-hero-foreground/10 hover:text-hero-foreground"><a href="#what-we-build">{t("See what we build", "看看我們打造甚麼")}</a></Button>
        </div>
        <p className="mt-5 text-xs leading-6 text-hero-foreground/80">{t("NDA first · Hong Kong contracts and IP terms · Production from 50 units", "先簽保密協議 · 香港合約及知識產權條款 · 50 件起生產")}</p>
      </HeroVideo>
      <div id="after-hero" />

      <WhatWeBuild />

      <Section eyebrow={t("The whole product. Or just one module.", "完整產品，或只是一個模組。")} title={t("From zero to your first prototype — from USD 78,000.", "由零到第一台原型機——USD 78,000 起。")} alt>
        <div className="grid gap-4 md:grid-cols-2">
          {stairs.map(([n, p, detail], i) => (
            <motion.div {...reveal} key={n} className={i === 0
              ? "rounded-2xl border-2 border-primary bg-primary/5 p-8 md:col-span-2"
              : "rounded-2xl border border-border bg-card p-6"}>
              <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
              <p className={`mt-2 font-display font-bold uppercase ${i === 0 ? "text-3xl" : "text-xl"}`}>{n}</p>
              <p className={`mt-4 font-medium text-primary ${i === 0 ? "font-display text-4xl font-bold" : "text-base"}`}>{p}</p>
              <p className="mt-3 text-sm text-muted-foreground">{detail}</p>
              {i === 0 && (
                <Button asChild size="lg" className="mt-6 rounded-full">
                  <a href="#discovery">{t("Talk to our advisor", "聯絡我們的專家")}<ArrowRight /></a>
                </Button>
              )}
            </motion.div>
          ))}
        </div>
        <p className="mt-5 text-sm text-muted-foreground">{t("All prices in USD. Production unit pricing, individual modules and ODM projects are quoted separately.", "所有價格以美元計算。生產單價、個別模組及 ODM 項目另行報價。")}</p>
      </Section>

      <Section title={t("A clear path takes you from discovery to production.", "清晰的時間表，帶你由探索邁向量產。") }>
        <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-stretch">
          {process.map(([p, duration], i) => (
            <Fragment key={p}>
              <motion.div {...reveal} className="flex flex-1 flex-col rounded-2xl border border-border bg-card p-4 text-center">
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span><p className="mt-1 font-display text-lg font-bold uppercase">{p}</p>
                 <p className="mt-3 text-sm font-medium text-primary">{duration}</p>
              </motion.div>
              {i < 5 && <span title="Go / no-go" className="mx-auto h-4 w-4 shrink-0 rotate-45 self-center border-2 border-primary bg-background" />}
            </Fragment>
          ))}
        </div>
        <p className="mt-4 flex items-center gap-2 font-mono text-xs uppercase text-muted-foreground"><span className="h-3 w-3 rotate-45 border-2 border-primary" />{t("Go / no-go gate", "通過／停止關卡")}</p>
        <p className="mt-6 max-w-3xl text-sm text-muted-foreground">{t(`About ${HARDWARE_PROTOTYPE_WEEKS} weeks from kickoff to your first working prototype. We agree the final schedule during discovery.`, `由項目啟動到首台可運作原型約需 ${HARDWARE_PROTOTYPE_WEEKS} 週。最終時間表於探索階段共同確認。`)}</p>
      </Section>

      <Section title={t("Your product goes from prototype to our production line.", "你的產品，由原型走向我們的生產線。") } alt>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {factoryPhotos.map(({ asset, en, zh }, i) => (
            <motion.figure {...reveal} key={asset.url} className={`overflow-hidden rounded-xl border border-border ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
              <img src={asset.url} alt={t(en, zh)} loading="lazy" className="h-full min-h-40 w-full object-cover" />
            </motion.figure>
          ))}
        </div>
      </Section>



      <Section title={t("One partner brings all these capabilities together.", "一個伙伴，集齊各項能力。") }>
        <div className="hidden overflow-hidden rounded-2xl border border-border md:block">
          <table className="w-full table-fixed text-base">
            <colgroup><col className="w-[34%]" /><col /><col /><col /></colgroup>
            <thead className="bg-card"><tr><th className="p-5 text-left align-middle font-display text-sm uppercase tracking-wider text-muted-foreground">{t("Capability", "能力")}</th>{cols.map((c, i) => <th key={c} className={`p-5 text-center align-middle font-display text-sm uppercase ${i === 2 ? "text-primary" : "text-foreground"}`}>{c}</th>)}</tr></thead>
            <tbody>{rows.map(([r, ...v]) => <tr key={r} className="border-t border-border"><td className="p-5 text-left align-middle font-medium">{r}</td>{v.map((x, i) => <td key={i} className={`p-5 text-center align-middle ${i === 2 ? "bg-primary/5 font-semibold text-primary" : "text-muted-foreground"}`}>{x}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <div className="grid gap-3 md:hidden">
          {rows.map(([r, ...v]) => (
            <div key={r} className="rounded-2xl border border-border bg-card p-5">
              <p className="font-display text-lg font-bold uppercase">{r}</p>
              {v.map((x, i) => <p key={i} className={`mt-2 flex items-center justify-between gap-4 text-base ${i === 2 ? "font-semibold text-primary" : "text-muted-foreground"}`}><span>{cols[i]}</span><span className="text-right">{x}</span></p>)}
            </div>
          ))}
        </div>
      </Section>


      <RobotBuyerLinks />
      <section id="discovery" className="scroll-mt-20 px-5 py-10 lg:px-8 lg:py-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div><h2 className="font-display text-4xl font-bold uppercase sm:text-5xl">{t("Start your hardware project with a discovery call.", "從初步洽談，展開你的硬件項目。")}</h2><div className="mt-5"><NdaBadge /></div></div>
          <QuoteForm full defaultType="odm" />
        </div>
      </section>
    </Page>
  );
};
export default OemOdm;

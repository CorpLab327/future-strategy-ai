import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Bot, Box, Check, Languages, Radio, ScanLine, Smartphone, Wrench } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import SEOHead from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import arenaImageAsset from "@/assets/arena-event.jpg.asset.json";
const arenaImage = arenaImageAsset.url;
import oemImageAsset from "@/assets/robot-bay.jpg.asset.json";
const oemImage = oemImageAsset.url;
import gankerAsset from "@/assets/oem-ganker-ex.jpg.asset.json";
import geioAsset from "@/assets/oem-geio.jpg.asset.json";
import rideOnAsset from "@/assets/oem-jin-ride-on.png.asset.json";
const oemProducts = [gankerAsset.url, geioAsset.url, rideOnAsset.url];
import sandtable1Asset from "@/assets/battle-sandtable-1.jpg.asset.json";
import sandtableSketchAsset from "@/assets/battle-sandtable-sketch.jpg.asset.json";
import arenaClip1Asset from "@/assets/battle-arena-01.mp4.asset.json";
import arenaClip2Asset from "@/assets/battle-arena-02.mp4.asset.json";
import arenaClip3Asset from "@/assets/battle-arena-03.mp4.asset.json";
import arenaPoster1Asset from "@/assets/battle-arena-01.jpg.asset.json";
import arenaPoster2Asset from "@/assets/battle-arena-02.jpg.asset.json";
import arenaPoster3Asset from "@/assets/battle-arena-03.jpg.asset.json";
const sandtable1 = sandtable1Asset.url;
const sandtable2 = sandtableSketchAsset.url;
const arenaClips = [arenaClip1Asset.url, arenaClip2Asset.url, arenaClip3Asset.url];
const arenaPosters = [arenaPoster1Asset.url, arenaPoster2Asset.url, arenaPoster3Asset.url];

const copy = {
  en: {
    nav: ["Arena", "OEM / ODM", "Contact"], cta: "Start a project", status: "SYSTEM STATUS · READY", eyebrow: "AI ROBOTICS · PHYSICAL INTELLIGENCE",
    title: "AI ROBOTICS, ENGINEERED FOR THE REAL WORLD.", intro: "From high-energy robot combat arenas to end-to-end OEM/ODM production, we turn intelligent hardware into experiences people remember.",
    heroPrimary: "Enter the arena", heroSecondary: "Build with us", live: "ARENA UNIT · 01", liveState: "LIVE SYSTEM", metrics: ["Modular platform", "Mobile control", "Rapid deployment"],
    masteryTag: "CORE CAPABILITY", masteryTitle: "One robotics stack. Infinite physical experiences.", masteryBody: "We combine mechanical engineering, embedded systems, AI logic and production under one roof—so ambitious robotics concepts move faster from sketch to reality.",
    arenaTag: "01 · ROBOT COMBAT ARENA", arenaTitle: "A live attraction built for participation.", arenaBody: "A mobile-controlled robot arena engineered to create foot traffic, repeat play and unforgettable venue moments.",
    arenaCards: [["TAILORED WORLDS", "Branded arenas, missions and interfaces for every venue."], ["PHONE-FIRST CONTROL", "Low-friction controls let players enter the action instantly."], ["MODULAR GAMEPLAY", "Combat, racing, education and custom scenarios on one platform."], ["VENUE READY", "Designed for malls, attractions, events and children's centres."]],
    sandtableTag: "LIVE DEPLOYMENT · BATTLE SAND TABLE", sandtableCaption: "Visitors command robot units across the illuminated city diorama—every session draws a crowd.",
    oemTag: "02 · OEM / ODM ENGINEERING", oemTitle: "From proof of concept to production hardware.", oemBody: "An integrated engineering partner for AI companies that need speed, precision and flexible production volumes.",
    oemCards: [["01", "Rapid MVP", "Hardware, software and interaction prototypes built as one system."], ["02", "Agile Production", "Quality-led small-batch manufacturing without massive minimums."], ["03", "Full-stack Delivery", "Mechanical, electronic and software integration through launch."]],
    caseTag: "ENGINEERING CASE FILE · GJS ROBOT", caseTitle: "Consumer robotics, production-ready.", caseBody: "Precision engineering transformed an advanced concept into reliable, manufacturable hardware.",
    productsTag: "DELIVERED PRODUCTS · OEM / ODM PORTFOLIO",
    products: [["GANKER EX", "App-controlled combat mech platform with modular payloads."], ["GEIO", "AI vision battle robot with autonomous targeting—delivered to market."], ["AI RIDE-ON", "Children's AI ride-on vehicle with app control and interactive screen."]],
    contactTag: "INITIATE PROJECT", contactTitle: "What should we build together?", contactBody: "Tell us about your venue, product or robotics concept. Our team will reply directly.",
    name: "Name", company: "Company", email: "Work email", arenaOption: "Robot Combat Arena", oemOption: "OEM / ODM Services", send: "Send enquiry", sending: "Transmitting…", success: "Signal received. Our engineering team will be in touch shortly.", footer: "Physical AI experiences and bespoke robotics engineering.", clipTag: "LIVE FOOTAGE · REAL DEPLOYMENT", clips: [["LIVE PLAY · CITY DIORAMA", "Children command robot units across the illuminated city diorama."], ["UNIT DEMO · FULL-SCALE MECH", "A full-scale arena mech demonstrates real movement on the battle sand table."], ["REAL PLAY · BATTLE TABLE", "Players battle in real time on the LED battle table."]], rights: "All rights reserved.", language: "繁中",
  },
  "zh-HK": {
    nav: ["機械人競技場", "OEM / ODM", "聯絡我們"], cta: "開展項目", status: "系統狀態 · 準備就緒", eyebrow: "人工智能機械人 · 實體智能",
    title: "為真實世界而設計的人工智能機械人。", intro: "由高投入度機械人戰鬥競技場，以至一站式 OEM／ODM 生產，我們把智能硬件轉化成令人難忘的體驗。",
    heroPrimary: "進入競技場", heroSecondary: "與我們共同開發", live: "競技單元 · 01", liveState: "系統運作中", metrics: ["模組化平台", "手機操控", "快速部署"],
    masteryTag: "核心能力", masteryTitle: "一套機械人技術棧，創造無限實體體驗。", masteryBody: "我們整合機械工程、嵌入式系統、AI 邏輯及生產能力，讓具突破性的機械人概念更快由構想到落地。",
    arenaTag: "01 · 機械人戰鬥競技場", arenaTitle: "為現場參與而設的互動體驗。", arenaBody: "以手機操控的機械人競技場，專為帶動人流、重複參與及創造難忘場地體驗而設。",
    arenaCards: [["量身打造場景", "按場地品牌設計競技場、任務及操作介面。"], ["手機優先操控", "簡易直觀的控制方式，讓玩家即時投入戰鬥。"], ["模組化玩法", "同一平台支援戰鬥、賽車、教育及自訂情境。"], ["適合不同場地", "專為商場、主題景點、活動及兒童中心而設。"]],
    sandtableTag: "實戰部署 · 戰鬥沙盤", sandtableCaption: "玩家親手操控機械人單位，在燈光城市沙盤上實時對戰——每一場都吸引人群圍觀。",
    oemTag: "02 · OEM／ODM 工程", oemTitle: "由概念驗證走向量產硬件。", oemBody: "為追求速度、精準度及靈活產量的 AI 公司，提供一體化工程合作方案。",
    oemCards: [["01", "快速 MVP", "硬件、軟件及互動原型同步開發。"], ["02", "靈活生產", "以品質為先的小批量製造，毋須龐大最低訂購量。"], ["03", "全棧交付", "由機械、電子至軟件整合，全程支援產品推出。"]],
    caseTag: "工程案例 · GJS ROBOT", caseTitle: "讓消費級機械人達至量產標準。", caseBody: "透過精密工程，把先進概念轉化為可靠、可製造的硬件產品。",
    productsTag: "已交付產品 · OEM／ODM 作品",
    products: [["GANKER EX", "支援手機操控及模組化配置的格鬥機械人平台。"], ["GEIO", "具備 AI 視覺辨識與自動瞄準的格鬥機械人——成功落地上市。"], ["AI 電動車", "結合 App 操控與互動屏幕的兒童 AI 電動車。"]],
    contactTag: "啟動項目", contactTitle: "我們可以一起創造甚麼？", contactBody: "告訴我們你的場地、產品或機械人構想，我們的團隊將直接回覆。",
    name: "姓名", company: "公司", email: "工作電郵", arenaOption: "機械人戰鬥競技場", oemOption: "OEM／ODM 服務", send: "提交查詢", sending: "傳送中…", success: "訊息已接收，我們的工程團隊將很快與你聯絡。", footer: "實體 AI 體驗與客製化機械人工程。", clipTag: "現場實錄 · 真實部署", clips: [["實時對戰 · 城市沙盤", "孩子們親手操控機械人，於燈光城市沙盤上作戰。"], ["單元演示 · 全尺寸機械人", "全尺寸競技機械人在戰鬥沙盤上實地演示。"], ["真實對戰 · LED 戰鬥桌", "玩家在 LED 戰鬥桌上實時操控對戰。"]], rights: "版權所有。", language: "EN",
  },
} as const;

type Copy = typeof copy.en | typeof copy["zh-HK"];
const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" }, transition: { duration: 0.6 } };
const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
const TechLabel = ({ children }: { children: React.ReactNode }) => <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent">{children}</p>;

const Navbar = ({ t }: { t: Copy }) => {
  const { toggleLanguage } = useLanguage();
  return <nav className="fixed inset-x-0 top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-xl"><div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
    <button type="button" onClick={() => scrollTo("top")} className="font-display text-sm font-bold uppercase text-primary">CORPORATE <span className="text-accent">LAB</span><span className="ml-2 hidden font-mono text-[9px] font-normal text-muted-foreground sm:inline">/ ROBOTICS</span></button>
    <div className="hidden items-center gap-8 md:flex">{t.nav.map((label, i) => <button type="button" key={label} onClick={() => scrollTo(["arena", "oem", "contact"][i])} className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-accent">{label}</button>)}</div>
    <div className="flex items-center gap-2"><Button variant="ghost" size="sm" onClick={toggleLanguage} aria-label="Switch language" className="h-9 px-3 font-mono text-xs text-primary hover:bg-secondary hover:text-accent"><Languages />{t.language}</Button><Button size="sm" onClick={() => scrollTo("contact")} className="hidden sm:inline-flex">{t.cta}<ArrowRight /></Button></div>
  </div></nav>;
};

const Hero = ({ t }: { t: Copy }) => <section id="top" className="relative overflow-hidden px-5 pb-16 pt-28 lg:px-8 lg:pb-24 lg:pt-36"><div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.88fr_1.12fr] lg:items-center">
  <motion.div {...reveal}><div className="mb-8 flex items-center gap-3"><span className="h-2 w-2 animate-pulse bg-accent"/><TechLabel>{t.status}</TechLabel></div><TechLabel>{t.eyebrow}</TechLabel><h1 className="mt-5 max-w-3xl font-display text-5xl font-bold uppercase leading-[.94] text-primary sm:text-6xl lg:text-7xl">{t.title}</h1><p className="mt-7 max-w-xl border-l-2 border-accent pl-5 text-base leading-7 text-muted-foreground sm:text-lg">{t.intro}</p><div className="mt-9 flex flex-wrap gap-3"><Button size="lg" onClick={() => scrollTo("arena")}>{t.heroPrimary}<ArrowRight /></Button><Button size="lg" variant="outline" onClick={() => scrollTo("oem")}>{t.heroSecondary}</Button></div></motion.div>
  <motion.div {...reveal} transition={{ duration: .7, delay: .12 }} className="relative overflow-hidden border border-border bg-card p-2 shadow-elevated"><div className="relative aspect-[4/3] overflow-hidden bg-secondary"><img src={arenaImage} alt="Corporate Lab robot combat arena event" width={1536} height={1152} className="h-full w-full object-cover"/><div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/75 via-transparent to-transparent"/><div className="scan-beam absolute inset-x-0 top-0 h-px bg-accent"/><div className="absolute left-4 top-4 flex gap-1"><span className="h-3 w-1 bg-accent"/><span className="h-3 w-1 bg-accent/50"/><span className="h-3 w-1 bg-accent/20"/></div><div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-primary-foreground"><div><p className="font-mono text-[10px] uppercase tracking-[.18em] opacity-70">{t.live}</p><p className="mt-1 font-display text-lg font-bold uppercase">{t.liveState}</p></div><Radio className="text-accent"/></div></div></motion.div>
</div><div className="relative mx-auto mt-10 grid max-w-7xl grid-cols-3 border-y border-border bg-background/70">{t.metrics.map((item,i)=><div key={item} className="flex min-h-20 items-center gap-3 border-r border-border px-3 last:border-r-0 sm:px-6"><span className="font-mono text-xs text-accent">0{i+1}</span><span className="text-xs font-semibold text-primary sm:text-sm">{item}</span></div>)}</div></section>;

const Capability = ({ t }: { t: Copy }) => <section className="bg-primary px-5 py-20 text-primary-foreground lg:px-8 lg:py-28"><motion.div {...reveal} className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.7fr_1.3fr]"><TechLabel>{t.masteryTag}</TechLabel><div><h2 className="max-w-4xl font-display text-3xl font-bold leading-tight sm:text-5xl">{t.masteryTitle}</h2><p className="mt-6 max-w-3xl text-base leading-7 text-primary-foreground/65 sm:text-lg">{t.masteryBody}</p></div></motion.div></section>;

const Arena = ({ t }: { t: Copy }) => { const icons = [Box, Smartphone, ScanLine, Bot]; return <section id="arena" className="px-5 py-20 lg:px-8 lg:py-28"><div className="mx-auto max-w-7xl"><motion.div {...reveal} className="mb-12 grid gap-6 lg:grid-cols-2"><div><TechLabel>{t.arenaTag}</TechLabel><h2 className="mt-4 max-w-xl font-display text-4xl font-bold leading-tight text-primary sm:text-5xl">{t.arenaTitle}</h2></div><p className="max-w-xl self-end text-base leading-7 text-muted-foreground lg:justify-self-end">{t.arenaBody}</p></motion.div><div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">{t.arenaCards.map(([title,body],i)=>{const Icon=icons[i];return <motion.article {...reveal} transition={{duration:.5,delay:i*.07}} key={title} className="group relative min-h-64 overflow-hidden border border-border bg-card p-6 transition-colors hover:border-accent"><span className="absolute right-4 top-3 font-mono text-[10px] text-muted-foreground">0{i+1}</span><Icon className="mb-12 text-accent" size={30}/><h3 className="font-display text-lg font-bold text-primary">{title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{body}</p><span className="absolute bottom-0 left-0 h-1 w-0 bg-accent transition-all duration-500 group-hover:w-full"/></motion.article>})}</div><motion.div {...reveal} className="mt-3 grid gap-3 lg:grid-cols-[1.5fr_1fr]"><figure className="relative overflow-hidden border border-border"><img src={sandtable1} alt="Visitors commanding combat robots across the battle sand table" width={1920} height={1080} loading="lazy" className="aspect-[16/10] w-full object-cover"/><figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/85 via-primary/30 to-transparent p-5 pt-12"><TechLabel>{t.sandtableTag}</TechLabel><p className="mt-2 max-w-md text-sm leading-6 text-primary-foreground">{t.sandtableCaption}</p></figcaption></figure><img src={sandtable2} alt="Technical line drawing of the battle sand table city diorama" width={1920} height={1080} loading="lazy" className="aspect-[16/10] w-full border border-border bg-background object-cover lg:aspect-auto lg:h-full"/></motion.div><motion.div {...reveal} className="mt-3"><div className="mb-3 flex items-center gap-2"><span className="h-2 w-2 bg-accent"/><TechLabel>{t.clipTag}</TechLabel></div><div className="grid gap-3 md:grid-cols-3">{t.clips.map(([tag, caption], i) => <figure key={tag} className="relative overflow-hidden border border-border bg-card"><video autoPlay muted loop playsInline preload="metadata" src={arenaClips[i]} poster={arenaPosters[i]} className="aspect-[16/10] w-full object-cover"/><figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/85 via-primary/30 to-transparent p-4 pt-10"><TechLabel>{tag}</TechLabel><p className="mt-1.5 text-xs leading-5 text-primary-foreground">{caption}</p></figcaption></figure>)}</div></motion.div></div></section>; };

const OEM = ({ t }: { t: Copy }) => <section id="oem" className="bg-secondary px-5 py-20 lg:px-8 lg:py-28"><div className="mx-auto max-w-7xl"><motion.div {...reveal} className="grid gap-10 lg:grid-cols-2 lg:items-end"><div><TechLabel>{t.oemTag}</TechLabel><h2 className="mt-4 max-w-2xl font-display text-4xl font-bold leading-tight text-primary sm:text-5xl">{t.oemTitle}</h2></div><p className="max-w-xl text-base leading-7 text-muted-foreground lg:justify-self-end">{t.oemBody}</p></motion.div><div className="mt-12 grid gap-4 lg:grid-cols-[1.35fr_.65fr]"><motion.div {...reveal} className="relative min-h-[390px] overflow-hidden bg-primary"><img src={oemImage} alt="Corporate Lab robot bay" width={1536} height={1024} loading="lazy" className="h-full min-h-[390px] w-full object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/10 to-transparent"/><div className="absolute bottom-0 p-7 text-primary-foreground sm:p-10"><TechLabel>{t.caseTag}</TechLabel><h3 className="mt-3 font-display text-3xl font-bold">{t.caseTitle}</h3><p className="mt-3 max-w-xl text-sm leading-6 text-primary-foreground/70">{t.caseBody}</p></div></motion.div><div className="grid gap-3">{t.oemCards.map(([number,title,body])=><motion.article {...reveal} key={title} className="border border-border bg-background p-6"><div className="flex items-start justify-between"><span className="font-mono text-xs text-accent">{number}</span><Wrench className="text-muted-foreground" size={18}/></div><h3 className="mt-8 font-display text-xl font-bold text-primary">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p></motion.article>)}</div></div><motion.div {...reveal} className="mt-4"><div className="mb-3 flex items-center gap-2"><span className="h-2 w-2 bg-accent"/><TechLabel>{t.productsTag}</TechLabel></div><div className="grid gap-3 md:grid-cols-3">{t.products.map(([name, caption], i) => <figure key={name} className="group border border-border bg-card p-4 transition-colors hover:border-accent"><div className="mb-4 flex items-center justify-between"><span className="font-mono text-[10px] text-muted-foreground">0{i+1}</span><span className="h-1.5 w-1.5 bg-accent"/></div><img src={oemProducts[i]} alt={`${name} OEM/ODM robotics example`} loading="lazy" className="mx-auto aspect-square w-full max-w-56 object-contain"/><figcaption className="mt-4 border-t border-border pt-4"><h3 className="font-display text-base font-bold text-primary">{name}</h3><p className="mt-1.5 text-xs leading-5 text-muted-foreground">{caption}</p></figcaption></figure>)}</div></motion.div></div></section>;

const Contact = ({ t }: { t: Copy }) => {
  const [form, setForm] = useState({ name: "", company: "", email: "", interest: "Robot Combat Arena" }); const [busy, setBusy] = useState(false); const [done, setDone] = useState(false);
  const submit = async (e: React.FormEvent) => { e.preventDefault(); setBusy(true); try { const message = `Company: ${form.company}`; const { error } = await supabase.from("enquiries").insert({ name: form.name, email: form.email, pillar_interest: form.interest, message }); if (error) throw error; supabase.functions.invoke("send-enquiry-email", { body: { name: form.name, email: form.email, pillar_interest: form.interest, message } }).catch(() => undefined); setDone(true); } catch { toast.error("Something went wrong. Please try again."); } finally { setBusy(false); } };
  const input = "w-full border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent";
  return <section id="contact" className="px-5 py-20 lg:px-8 lg:py-28"><motion.div {...reveal} className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2"><div><TechLabel>{t.contactTag}</TechLabel><h2 className="mt-4 max-w-xl font-display text-4xl font-bold leading-tight text-primary sm:text-5xl">{t.contactTitle}</h2><p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground">{t.contactBody}</p></div>{done ? <div className="flex min-h-64 items-center border border-accent bg-accent/5 p-8"><Check className="mr-4 text-accent"/><p className="text-lg font-medium text-primary">{t.success}</p></div> : <form onSubmit={submit} className="grid gap-4 border border-border bg-card p-6 sm:grid-cols-2 sm:p-8"><input required maxLength={100} aria-label={t.name} placeholder={t.name} className={input} value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/><input required maxLength={100} aria-label={t.company} placeholder={t.company} className={input} value={form.company} onChange={e=>setForm({...form,company:e.target.value})}/><input required type="email" maxLength={255} aria-label={t.email} placeholder={t.email} className={`${input} sm:col-span-2`} value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/><select className={`${input} sm:col-span-2`} value={form.interest} onChange={e=>setForm({...form,interest:e.target.value})}><option value="Robot Combat Arena">{t.arenaOption}</option><option value="OEM/ODM Services">{t.oemOption}</option></select><Button disabled={busy} size="lg" className="sm:col-span-2">{busy?t.sending:t.send}<ArrowRight/></Button></form>}</motion.div></section>;
};

const Footer = ({ t }: { t: Copy }) => (
  <footer className="bg-primary px-5 py-14 text-primary-foreground lg:px-8">
    <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
      <div>
        <p className="font-display text-xl font-bold">CORPORATE <span className="text-accent">LAB</span></p>
        <p className="mt-2 text-sm text-primary-foreground/60">{t.footer}</p>
      </div>
      <nav className="flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-xs text-primary-foreground/70">
        <button type="button" className="inline-flex items-center" onClick={()=>scrollTo("arena")}>{t.nav[0]}</button>
        <button type="button" className="inline-flex items-center" onClick={()=>scrollTo("oem")}>{t.nav[1]}</button>
        <a href="mailto:info@corporatelab.io" className="inline-flex items-center gap-1.5">info@corporatelab.io</a>
      </nav>
    </div>
    <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-2 justify-between border-t border-primary-foreground/15 pt-6 font-mono text-[10px] text-primary-foreground/45 sm:flex-row">
      <span>© {new Date().getFullYear()} CORPORATE LAB</span>
      <span>{t.rights}</span>
    </div>
  </footer>
);

const Index = () => { const { language } = useLanguage(); const t = copy[language]; return <div className="min-h-screen bg-background"><SEOHead title={language === "en" ? "Corporate Lab | AI Robotics & OEM/ODM Engineering" : "Corporate Lab｜人工智能機械人與 OEM／ODM 工程"} description={language === "en" ? "Interactive robot combat arenas and end-to-end AI robotics engineering, from rapid MVP to flexible production." : "互動機械人戰鬥競技場及一站式人工智能機械人工程服務，由快速原型至靈活生產。"} path="/"/><Navbar t={t}/><main><Hero t={t}/><Capability t={t}/><Arena t={t}/><OEM t={t}/><Contact t={t}/></main><Footer t={t}/></div>; };
export default Index;

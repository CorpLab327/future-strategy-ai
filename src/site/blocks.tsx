import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, Battery, Building2, Castle, Coins, Crosshair, Cpu, Gamepad2, GraduationCap, Landmark, MapPin,
  PartyPopper, Plus, RefreshCw, Rocket, ShoppingBag, Smartphone, Sparkles, Swords, Trophy, Wifi, Wrench, Equal, Ticket,
  Megaphone, TrendingDown, Hourglass, Hand, Bot, Globe2, Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useT } from "./i18n";
import sandtable1 from "@/assets/battle-sandtable-1.jpg.asset.json";
import sandtableSketch from "@/assets/battle-sandtable-sketch.jpg.asset.json";
import clip1 from "@/assets/battle-arena-01.mp4.asset.json";
import clip2 from "@/assets/battle-arena-02.mp4.asset.json";
import clip3 from "@/assets/battle-arena-03.mp4.asset.json";
import poster1 from "@/assets/battle-arena-01.jpg.asset.json";
import poster2 from "@/assets/battle-arena-02.jpg.asset.json";
import poster3 from "@/assets/battle-arena-03.jpg.asset.json";
import gankerImg from "@/assets/oem-ganker-ex.jpg.asset.json";
import gankerDxImg from "@/assets/oem-ganker-dx.jpg.asset.json";
import geioImg from "@/assets/oem-geio.jpg.asset.json";
import jennaImg from "@/assets/oem-jin-ride-on.png.asset.json";

export const reveal = { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.5 } };

export const Eyebrow = ({ children }: { children: ReactNode }) => (
  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">{children}</p>
);

export const Section = ({ id, eyebrow, title, children, alt = false }: { id?: string; eyebrow?: string; title: string; children: ReactNode; alt?: boolean }) => (
  <section id={id} className={`scroll-mt-20 px-5 py-20 lg:px-8 lg:py-28 ${alt ? "bg-card/60" : ""}`}>
    <div className="mx-auto max-w-7xl">
      <motion.div {...reveal} className="mb-12 max-w-3xl">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight sm:text-5xl">{title}</h2>
      </motion.div>
      {children}
    </div>
  </section>
);

export const Tile = ({ icon: Icon, title, sub, badge, accent = false }: { icon: React.ElementType; title: string; sub?: string; badge?: string; accent?: boolean }) => (
  <motion.div {...reveal} className="relative rounded-2xl border border-border bg-card p-6">
    {badge && <span className="absolute right-4 top-4 rounded-full bg-accent/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-accent">{badge}</span>}
    <span className={`mb-6 grid h-12 w-12 place-items-center rounded-xl ${accent ? "bg-accent/15 text-accent" : "bg-primary/15 text-primary"}`}><Icon size={22} /></span>
    <h3 className="font-display text-xl font-bold uppercase">{title}</h3>
    {sub && <p className="mt-2 text-sm text-muted-foreground">{sub}</p>}
  </motion.div>
);

/* ---------- Proof ---------- */
export const TrackRecord = () => {
  const t = useT();
  const stats: [string, string][] = [
    ["450+", t("stores running our robots", "間門店運行我們的機械人")],
    ["200+", t("granted patents & IP rights (CN · EU · US)", "項已授權專利及知識產權（中 · 歐 · 美）")],
    ["5B", t("global media impressions", "全球媒體曝光")],
    [t("1st", "首創"), t("millisecond human–robot motion sync for consumers", "毫秒級人機動作同步走進消費市場")],
  ];
  return (
    <div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(([n, l]) => (
          <motion.div {...reveal} key={l} className="rounded-2xl border border-border bg-card p-5">
            <p className="font-display text-4xl font-bold text-primary sm:text-5xl">{n}</p>
            <p className="mt-2 text-sm text-foreground">{l}</p>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{t("Founding team's robotics platform", "創辦團隊的機械人平台")}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export const AsSeenOn = () => {
  const t = useT();
  const media = ["Keep Running (Running Man China)", "Khan Flicks on YouTube", "BBC", "Forbes", "WIRED", "CCTV"];
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-border px-5 py-4">
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{t("As seen on", "媒體報道")}</span>
      {media.map((m) => <span key={m} className="font-display text-sm uppercase tracking-wide text-foreground/80">{m}</span>)}
    </div>
  );
};

/* ---------- Arena sections ---------- */
export const Problem = () => {
  const t = useT();
  return (
    <Section eyebrow={t("The problem", "問題所在")} title={t("Why venues need a new draw", "場地為何需要新亮點")}>
      <div className="grid gap-4 md:grid-cols-3">
        <Tile icon={Smartphone} title={t("Online wins", "線上搶走人流")} sub={t("Screens keep families at home.", "屏幕令家庭留在家中。")} accent />
        <Tile icon={Hourglass} title={t("Play goes stale", "玩法很快過時")} sub={t("Same rides, no reason to return.", "設施一成不變，難以回訪。")} accent />
        <Tile icon={Hand} title={t("Kids want control", "孩子想親手操控")} sub={t("They want to drive, not watch.", "他們想操控，而非旁觀。")} accent />
      </div>
    </Section>
  );
};

export const PackageSum = () => {
  const t = useT();
  const parts: [React.ElementType, string, string][] = [
    [MapPin, t("Battlefield", "戰場沙盤"), t("Themed terrain", "主題地形")],
    [Bot, t("Robots", "機械人"), "GANKER · GEIO"],
    [Cpu, t("Software", "軟件"), t("Play, score, credits", "對戰、計分、點數")],
  ];
  return (
    <Section eyebrow={t("The package", "完整方案")} title={t("One package. Ready to open.", "一站式方案，即可開業。")} alt>
      <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
        {parts.map(([Icon, title, sub], i) => (
          <div key={title} className="contents">
            <motion.div {...reveal} className="flex-1 rounded-2xl border border-border bg-card p-6 text-center">
              <Icon className="mx-auto text-primary" size={30} />
              <p className="mt-4 font-display text-2xl font-bold uppercase">{title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{sub}</p>
            </motion.div>
            {i < 2 ? <Plus className="mx-auto shrink-0 text-muted-foreground" /> : <Equal className="mx-auto shrink-0 text-muted-foreground" />}
          </div>
        ))}
        <motion.div {...reveal} className="flex-1 rounded-2xl bg-accent p-6 text-center text-accent-foreground">
          <Rocket className="mx-auto" size={30} />
          <p className="mt-4 font-display text-3xl font-bold uppercase">{t("Turnkey", "交鑰匙")}</p>
          <p className="mt-1 text-sm font-medium">{t("Ready to open", "即可開業")}</p>
        </motion.div>
      </div>
    </Section>
  );
};

export const RobotCard = ({ img, name, line, badge, features }: { img?: string; name: string; line: string; badge?: string; features?: string[] }) => {
  const t = useT();
  return (
    <motion.figure {...reveal} className="relative overflow-hidden rounded-2xl border border-border bg-card">
      {badge && <span className="absolute right-4 top-4 z-10 rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-bold uppercase text-accent-foreground">{badge}</span>}
      <div className="grid aspect-square place-items-center bg-foreground p-6">
        {img ? <img src={img} alt={name} loading="lazy" className="h-full w-full object-contain" /> : <span className="font-mono text-xs uppercase text-background/60">{t("Photo coming", "相片稍後提供")}</span>}
      </div>
      <figcaption className="p-5">
        <h3 className="font-display text-xl font-bold uppercase">{name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{line}</p>
        {features && <ul className="mt-4 space-y-2 border-t border-border pt-4 text-sm text-foreground">{features.map((feature) => <li key={feature} className="flex items-start gap-2"><span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />{feature}</li>)}</ul>}
      </figcaption>
    </motion.figure>
  );
};

export const ArenaRobots = () => {
  const t = useT();
  return (
    <Section eyebrow={t("The robots", "機械人")} title={t("Designed and mass-produced by our founding team", "由創辦團隊設計並量產")}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <RobotCard img={geioImg.url} name="GEIO" line={t("Shooting battles · vision AI", "射擊對戰 · 視覺 AI")} />
        <RobotCard img={gankerImg.url} name="GANKER EX" line={t("11-DOF bionic joints", "11 自由度仿生關節")} />
        <RobotCard img={gankerDxImg.url} name="GANKER DX" line={t("Full-metal · customisable shell · competition servos", "全金屬 · 可客製外殼 · 競技級伺服")} />
        <motion.div {...reveal} className="relative flex flex-col justify-between rounded-2xl border border-accent/50 bg-card p-6">
          <span className="absolute right-4 top-4 rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-bold uppercase text-accent-foreground">{t("Option", "選配")}</span>
          <Gamepad2 className="text-accent" size={40} />
          <div>
            <h3 className="font-display text-xl font-bold uppercase">{t("Exoskeleton control", "外骨骼操控")}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{t("Fight with your own body — patented.", "用身體親自作戰——已獲專利。")}</p>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};

export const Journey = () => {
  const t = useT();
  const steps: [React.ElementType, string][] = [
    [Coins, t("Buy credits", "購買點數")], [Bot, t("Pick a robot", "選擇機械人")], [Swords, t("Battle", "對戰")],
    [Trophy, t("Score", "計分")], [RefreshCw, t("Rematch", "再戰")],
  ];
  return (
    <Section eyebrow={t("Player journey", "玩家旅程")} title={t("A loop built for repeat play", "為重複遊玩而設的循環")} alt>
      <div className="grid gap-3 md:grid-cols-5">
        {steps.map(([Icon, label], i) => (
          <motion.div {...reveal} key={label} className="relative rounded-2xl border border-border bg-card p-5 text-center">
            <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
            <Icon className="mx-auto mt-3 text-primary" size={28} />
            <p className="mt-3 font-display text-lg font-bold uppercase">{label}</p>
            {i < 4 && <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-primary md:block" size={18} />}
            {i < 4 && <ArrowDown className="mx-auto mt-2 text-primary md:hidden" size={16} />}
          </motion.div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-accent/60 py-3 text-accent">
        <RefreshCw size={16} />
        <span className="font-mono text-xs uppercase tracking-wider">{t("Come back for a rematch", "回來再戰一場")}</span>
      </div>
    </Section>
  );
};

export const Uptime = () => {
  const t = useT();
  return (
    <Section eyebrow={t("Operations", "營運")} title={t("Built to run all day", "全日運作無間斷")}>
      <div className="grid gap-4 md:grid-cols-3">
        <Tile icon={Battery} title={t("Battery swap [__] min", "[__] 分鐘換電")} sub={t("Our own battery system.", "自家電池系統。")} />
        <Tile icon={Wrench} title={t("Servos & spares in-house", "伺服及零件自家供應")} sub={t("No waiting on third parties.", "毋須等待第三方。")} />
        <Tile icon={Wifi} title={t("Remote updates & support", "遠程更新及支援")} sub={t("New features over the air.", "空中下載新功能。")} />
      </div>
    </Section>
  );
};

export const Worlds = () => {
  const t = useT();
  return (
    <Section eyebrow={t("Tailor-made worlds", "度身訂造場景")} title={t("Pick a world — or build your own", "選擇場景，或打造你的專屬世界")} alt>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Tile icon={Building2} title={t("Sci-fi city", "科幻城市")} />
        <Tile icon={Castle} title={t("Castle siege", "攻城戰")} />
        <Tile icon={Globe2} title={t("Alien world", "外星世界")} />
        <Tile icon={Landmark} title={t("Your own landmark", "你的地標")} accent />
      </div>
      <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground"><Sparkles size={16} className="text-accent" />{t("Seasonal terrain swaps keep the arena fresh.", "季節性地形更換，令場地常玩常新。")}</p>
    </Section>
  );
};

export const Gallery = () => {
  const t = useT();
  const clips: [string, string, string][] = [
    [clip1.url, poster1.url, t("Live play · city diorama", "實時對戰 · 城市沙盤")],
    [clip2.url, poster2.url, t("Full-scale mech demo", "全尺寸機甲演示")],
    [clip3.url, poster3.url, t("Real battle table session", "真實戰鬥桌對戰")],
  ];
  return (
    <Section id="gallery" eyebrow={t("Gallery", "實景")} title={t("See it in action", "現場實況")}>
      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <figure className="relative overflow-hidden rounded-2xl">
          <img src={sandtable1.url} alt={t("Visitors playing on the Robot Arena Battlefield", "訪客於機械人戰鬥競技場遊玩")} loading="lazy" className="aspect-[16/10] h-full w-full object-cover" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent p-5 pt-12 text-sm">{t("Live arena · families at the battlefield", "實戰場地 · 家庭圍觀對戰")}</figcaption>
        </figure>
        <figure className="relative overflow-hidden rounded-2xl bg-foreground">
          <img src={sandtableSketch.url} alt={t("Line drawing of the battlefield diorama", "戰場沙盤線稿")} loading="lazy" className="aspect-[16/10] h-full w-full object-cover" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent p-5 pt-12 text-sm">{t("Battlefield design sketch", "戰場設計草圖")}</figcaption>
        </figure>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {clips.map(([src, poster, cap]) => (
          <figure key={src} className="relative overflow-hidden rounded-2xl">
            <video autoPlay muted loop playsInline preload="metadata" src={src} poster={poster} className="aspect-[16/10] w-full object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent p-4 pt-10 text-xs">{cap}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
};

export const Fits = () => {
  const t = useT();
  return (
    <Section eyebrow={t("Where it fits", "適用場地")} title={t("Made for venues that live on footfall", "專為依賴人流的場地而設")} alt>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Tile icon={ShoppingBag} title={t("Malls", "商場")} sub={t("Footfall", "帶動人流")} />
        <Tile icon={Ticket} title={t("Theme parks", "主題樂園")} sub={t("Per-play revenue", "按次收費")} />
        <Tile icon={PartyPopper} title={t("Kids' centres", "兒童中心")} sub={t("Parties", "生日派對")} />
        <Tile icon={GraduationCap} title={t("STEM centres", "STEM 中心")} sub={t("Classes", "課程")} />
      </div>
    </Section>
  );
};

export const Packages = () => {
  const t = useT();
  const pk = [
    { name: t("Standard", "標準版"), price: "USD [__]", items: [t("Theme from our library", "從場景庫選擇主題"), t("Fixed size [__] m²", "固定面積 [__] 平方米"), t("[__] robots, [__] stations", "[__] 部機械人，[__] 個操控台"), t("Ready in [__] weeks", "[__] 星期內完成")], type: "arena-standard" },
    { name: t("Tailor-made", "度身訂造"), price: t("from USD [__]", "USD [__] 起"), items: [t("Custom world or landmark", "自訂場景或地標"), t("Sized to your space", "按場地尺寸設計"), t("Your branding built in", "融入你的品牌"), t("Ready in [__] weeks", "[__] 星期內完成")], type: "arena-tailor", featured: true },
  ];
  return (
    <Section eyebrow={t("Packages", "方案")} title={t("One-time purchase. Yours to run.", "一次性購買，由你營運。")}>
      <div className="grid gap-4 md:grid-cols-2">
        {pk.map((p) => (
          <motion.div {...reveal} key={p.name} className={`rounded-3xl border p-8 ${p.featured ? "border-accent bg-accent/5" : "border-border bg-card"}`}>
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{p.name}</p>
            <p className="mt-2 font-display text-4xl font-bold">{p.price}</p>
            <ul className="mt-6 space-y-3 text-sm">{p.items.map((i) => <li key={i} className="flex gap-3"><Crosshair size={16} className="mt-0.5 shrink-0 text-primary" />{i}</li>)}</ul>
            <Button asChild className="mt-8 w-full rounded-full" variant={p.featured ? "default" : "outline"}>
              <Link to={`/contact?type=${p.type}`}>{t("Get an arena quote", "索取競技場報價")}<ArrowRight /></Link>
            </Button>
          </motion.div>
        ))}
      </div>
      <p className="mt-4 rounded-2xl border border-border px-5 py-4 text-center text-sm">
        <span className="text-muted-foreground">{t("Both include:", "兩者均包括：")}</span> {t("robots · software · installation · staff training", "機械人 · 軟件 · 安裝 · 員工培訓")}
      </p>
    </Section>
  );
};

export const EarnHub = () => {
  const t = useT();
  const items: [React.ElementType, string][] = [
    [Coins, t("Pay-per-play", "按次收費")], [PartyPopper, t("Parties", "派對")], [Trophy, t("Tournaments", "比賽")],
    [ShoppingBag, t("Merchandise", "周邊商品")], [Megaphone, t("Sponsorship", "贊助")], [GraduationCap, t("STEM classes", "STEM 課程")],
  ];
  const Node = ([Icon, label]: [React.ElementType, string]) => (
    <motion.div {...reveal} key={label} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4">
      <Icon className="text-primary" size={22} /><span className="font-display text-lg font-bold uppercase">{label}</span>
    </motion.div>
  );
  return (
    <Section eyebrow={t("How venues earn", "場地如何獲利")} title={t("Six revenue streams, one arena", "一個競技場，六種收入")} alt>
      <div className="grid items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
        <div className="grid gap-3">{items.slice(0, 3).map(Node)}</div>
        <div className="mx-auto grid h-44 w-44 place-items-center rounded-full border-4 border-primary bg-primary/10 text-center">
          <div><Swords className="mx-auto text-primary" size={28} /><p className="mt-2 font-display text-2xl font-bold uppercase">{t("Your arena", "你的競技場")}</p></div>
        </div>
        <div className="grid gap-3">{items.slice(3).map(Node)}</div>
      </div>
    </Section>
  );
};

export const Rollout = () => {
  const t = useT();
  const steps = [t("Site visit", "場地考察"), t("Design", "設計"), t("Build", "製作"), t("Install", "安裝"), t("Launch", "開業")];
  return (
    <Section eyebrow={t("Rollout", "落地流程")} title={t("From site visit to opening day", "由考察到開幕")}>
      <ol className="grid gap-3 md:grid-cols-5">
        {steps.map((s, i) => (
          <motion.li {...reveal} key={s} className="relative rounded-2xl border border-border bg-card p-5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-primary font-mono text-sm font-bold text-primary-foreground">{i + 1}</span>
            <p className="mt-4 font-display text-xl font-bold uppercase">{s}</p>
            <p className="mt-1 font-mono text-xs text-muted-foreground">{t("Week [__]", "第 [__] 週")}</p>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
};

export const OemTeaser = () => {
  const t = useT();
  return (
    <section className="px-5 py-12 lg:px-8">
      <motion.div {...reveal} className="theme-oem mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-3xl border border-border bg-card p-8 md:flex-row md:items-center">
        <div>
          <h2 className="font-display text-2xl font-bold uppercase sm:text-3xl">{t("Building your own robot?", "想打造自己的機械人？")}</h2>
          <p className="mt-2 text-muted-foreground">{t("The same team builds custom AI robots for startups and brands.", "同一團隊亦為初創及品牌打造客製化 AI 機械人。")}</p>
        </div>
        <Button asChild variant="outline" className="rounded-full border-primary text-primary"><Link to="/oem-odm">{t("Explore OEM & ODM", "了解 OEM 及 ODM")}<ArrowRight /></Link></Button>
      </motion.div>
    </section>
  );
};

export const ArenaFAQ = () => {
  const t = useT();
  const qs: [string, string][] = [
    [t("How much space do we need?", "需要多大場地？"), t("Standard arenas use a fixed footprint of [__] m². Tailor-made arenas are sized to your space.", "標準版佔地 [__] 平方米；度身訂造版按你的場地設計。")],
    [t("How many players at once?", "可同時容納多少玩家？"), t("[__] players per session on the standard layout; more stations can be added.", "標準佈局每場 [__] 位玩家，可加設操控台。")],
    [t("What happens if a robot breaks?", "機械人損壞怎麼辦？"), t("Servos and spares are made in-house, so parts swap fast. Remote diagnostics help your staff fix most issues on site.", "伺服及零件為自家生產，更換迅速；遠程診斷協助員工即場處理大部分問題。")],
    [t("Can we change the theme later?", "日後可以更換主題嗎？"), t("Yes. Terrain is modular, so seasonal or full theme swaps are possible.", "可以。地形為模組化設計，可作季節性或全面更換。")],
    [t("What's included in installation and training?", "安裝及培訓包括甚麼？"), t("On-site installation, setup of robots and software, and hands-on training for your operating staff.", "現場安裝、機械人及軟件設定，以及營運員工實務培訓。")],
    [t("Is there a maintenance plan?", "有保養計劃嗎？"), t("Maintenance plan details: [__]. Ask us for the current options.", "保養計劃詳情：[__]。歡迎查詢最新方案。")],
  ];
  return (
    <Section eyebrow="FAQ" title={t("Questions venues ask", "常見問題")} alt>
      <Accordion type="single" collapsible className="mx-auto max-w-3xl">
        {qs.map(([q, a]) => (
          <AccordionItem key={q} value={q}>
            <AccordionTrigger className="text-left font-display text-lg uppercase">{q}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  );
};

export const PageHero = ({ eyebrow, title, sub, children }: { eyebrow?: string; title: string; sub?: string; children?: ReactNode }) => (
  <section className="px-5 pb-12 pt-20 lg:px-8 lg:pt-28">
    <motion.div {...reveal} className="mx-auto max-w-7xl">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold uppercase leading-[1.02] sm:text-6xl lg:text-7xl">{title}</h1>
      {sub && <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{sub}</p>}
      {children}
    </motion.div>
  </section>
);

export const NdaBadge = () => {
  const t = useT();
  return <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/50 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-primary"><Lock size={11} />{t("NDA available", "可簽保密協議")}</span>;
};

export { jennaImg, gankerImg, gankerDxImg, geioImg, TrendingDown };

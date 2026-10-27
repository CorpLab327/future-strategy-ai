import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Lightbulb, Pencil, Bot, Factory, PackageCheck } from "lucide-react";
import Page from "@/site/Layout";
import { useT } from "@/site/i18n";
import { AsSeenOn, NdaBadge } from "@/site/blocks";
import QuoteForm from "@/site/QuoteForm";
import { Button } from "@/components/ui/button";
import { RobotsStoryVisual, StoryRobotArt } from "@/site/RobotsStoryVisual";
import { SEO_ROUTES } from "@/site/seoRoutes";
import { ROBOT_JOURNEY as journey } from "@/site/robotsStory";

export default function Robots() {
  const t = useT();
  const reduced = useReducedMotion();
  const [still, setStill] = useState(true);
  const [active, setActive] = useState(0);
  const [showCta, setShowCta] = useState(false);
  const [mobile, setMobile] = useState(false);
  const chaptersRef = useRef<(HTMLElement | null)[]>([]);
  const enquiryRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => {
      const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
      setStill(Boolean(reduced || connection?.saveData));
      setMobile(mq.matches);
    };
    update(); mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduced]);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const target = window.innerHeight * 0.48;
      let nearest = 0, distance = Infinity;
      chaptersRef.current.forEach((el, i) => {
        if (!el) return;
        const bounds = el.getBoundingClientRect();
        const d = Math.abs(bounds.top + bounds.height / 2 - target);
        if (d < distance) { distance = d; nearest = i; }
      });
      setActive(nearest);
      const second = chaptersRef.current[1]?.getBoundingClientRect();
      const enquiry = enquiryRef.current?.getBoundingClientRect();
      setShowCta(Boolean(second && second.bottom < target && enquiry && enquiry.top > window.innerHeight * 0.9));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update(); window.addEventListener("scroll", schedule, { passive: true }); window.addEventListener("resize", schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); };
  }, []);
  const reveal = { initial: reduced ? false as const : { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 }, transition: { duration: 0.5, ease: "easeOut" as const } };
  const scrollTo = (id: string) => (event: React.MouseEvent) => {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  };
  const chapters = [
    { name: t("The idea", "構想"), title: t("It starts with a spark.", "一切始於靈光一閃。"), text: t("You bring an idea — a napkin sketch, a reference, or just a sentence. We sign an NDA first, then come back within 5 days with a feasibility read and a quote.", "你帶來一個構想——一張草圖、一個參考，甚至只是一句話。我們先簽保密協議，並在 5 天內提供可行性評估及報價。"), stats: [t(`${journey.quoteDays} days to a quote`, `${journey.quoteDays} 天內報價`)] },
    { name: t("The sketch", "草圖"), title: t("Then the pencil comes out.", "然後，拿起畫筆。"), text: t("Industrial designers turn the idea into a character: proportions, personality, how it moves. Engineers mark where every joint, motor and board will live.", "工業設計師把構想變成角色：比例、性格、動作方式。工程師同步標示每個關節、馬達及電路板的位置。"), stats: [t(`Discover ${journey.discoveryWeeks} wks · Design ${journey.designWeeks} wks`, `探索 ${journey.discoveryWeeks} 週 · 設計 ${journey.designWeeks} 週`)] },
    { name: t("The prototype", "原型"), title: t("The drawing learns to move.", "草圖學會了動。"), text: t("We build a working prototype on our own core technology — integrated joints, skeletal frame, robot control and communication — so it moves for real, not just on screen.", "我們以自家核心技術——一體化關節、骨架結構、機械人控制及通訊——打造可運作的原型，讓它真正動起來。"), stats: [t(`Working prototype in ~${journey.prototypeWeeksApprox} weeks`, `約 ${journey.prototypeWeeksApprox} 週完成可運作原型`)] },
    { name: t("Mass production", "量產"), title: t("Then we make many.", "然後，大量生產。"), text: t("Validation and an 8-week pilot run prove the line before full production: tooling, assembly, quality control. First run from 50 units, then 200, then mass production quoted for your volumes.", "驗證及 8 週試產確保生產線穩定：模具、組裝、品質控制。首批 50 件起，其後 200 件，量產按你的需求另行報價。"), stats: [t(`Validate ${journey.validationWeeks} wks · Pilot run ${journey.pilotWeeks} wks`, `驗證 ${journey.validationWeeks} 週 · 試產 ${journey.pilotWeeks} 週`), t(`MOQ ${journey.firstRunMinimum} → ${journey.subsequentRunMinimum}`, `最低訂量 ${journey.firstRunMinimum} → ${journey.subsequentRunMinimum}`)] },
    { name: t("In the market", "推出市場"), title: t("And then it's out in the world.", "最後，它走進世界。"), text: t("Packed, shipped and on shelves. Robots our team took through this exact process are running in 450+ stores and have appeared on national TV.", "包裝、出貨、上架。我們團隊以同一流程推出的機械人，已在 450 多間店舖運作，並登上電視節目。"), stats: [t(`${journey.storesMinimum}+ stores`, `${journey.storesMinimum}+ 間店舖`)] },
  ];
  const icons = [Lightbulb, Pencil, Bot, Factory, PackageCheck];
  const timings = [t("Quote in 5 days", "5 天內報價"), t("2 + 3 weeks", "2 + 3 週"), t("~12 weeks", "約 12 週"), t("4 + 8 weeks", "4 + 8 週"), t("450+ stores", "450+ 間店舖")];
  return <Page title={t(SEO_ROUTES["/robots"].title, "由構想到市場｜Corporate Lab")} description={t(SEO_ROUTES["/robots"].description, "了解 Corporate Lab 如何把機械人構想變成草圖、原型，再到可量產並推出市場的產品。")} path="/robots" image={SEO_ROUTES["/robots"].image} className={`robots-story ${still ? "robots-story-still" : ""}`}>
    <section className="story-hero">
      <div className="story-hero-art" aria-hidden="true"><StoryRobotArt hero /></div>
      <div className="story-hero-inner">
        <p className="font-mono text-xs uppercase text-primary">{t("From idea to market", "由構想到市場")}</p>
        <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">{t("Every robot starts as an idea.", "每一個機械人，都始於一個構想。")}</h1>
        <p className="mt-6 max-w-lg text-base leading-relaxed sm:text-lg">{t("Here's how we turn yours into a product people can buy.", "看看我們如何把你的構想變成真正能買到的產品。")}</p>
        <a href="#robot-chapters" onClick={scrollTo("robot-chapters")} className="mt-10 inline-flex items-center gap-3 text-xs"><ArrowDown size={16} />{t("Scroll to watch it come to life", "向下捲動，見證它逐漸成形")}</a>
      </div>
    </section>
    <section id="robot-chapters" className="story-chapters mx-auto max-w-7xl px-5 md:px-8" aria-label={t("Five chapters from idea to market", "由構想到市場的五個章節")}>
      <nav className="story-progress" aria-label={t("Chapter progress", "章節進度")}>
        {chapters.map((chapter, i) => <a key={i} href={`#chapter-${i + 1}`} onClick={scrollTo(`chapter-${i + 1}`)} aria-label={`${t("Chapter", "章節")} 0${i + 1} · ${chapter.name}`} aria-current={active === i ? "step" : undefined} className={i <= active ? "is-reached" : ""}>0{i + 1}</a>)}
      </nav>
      <div className="story-chapter-copy">{chapters.map((chapter, i) => <article id={`chapter-${i + 1}`} key={i} ref={(el) => { chaptersRef.current[i] = el; }} className={`story-chapter ${active === i ? "is-active" : ""}`}>
        {mobile && <motion.div {...reveal}><RobotsStoryVisual stage={i} still={still} active={active === i} /></motion.div>}
        <motion.div {...reveal} className="story-chapter-text">
          <span className="story-chapter-number" aria-hidden="true">0{i + 1}</span>
          <p className="font-mono text-xs uppercase text-primary">{t("Chapter", "章節")} 0{i + 1} · {chapter.name}</p>
          <h2 className="mt-5 font-display text-4xl font-bold leading-tight lg:text-5xl">{chapter.title}</h2>
          <p className="mt-6 text-base leading-[1.85] text-muted-foreground">{chapter.text}</p>
          <div className="mt-7 flex flex-wrap gap-2">{chapter.stats.map(stat => <span key={stat} className="story-stat">{stat}</span>)}</div>
          {i === 4 && <><p className="mt-3 text-xs text-muted-foreground">{t("Founding team's robotics platform", "創辦團隊的機械人平台")}</p><AsSeenOn /></>}
        </motion.div>
      </article>)}</div>
      {!mobile && <div className="story-pinned"><div className="story-pinned-stage" data-stage={active + 1}>{chapters.map((_, i) => <div key={i} className={`story-visual-layer ${i === active ? "is-active" : ""}`} aria-hidden={i !== active}><RobotsStoryVisual stage={i} still={still} active={active === i} /></div>)}</div></div>}
    </section>
    <section className="border-t border-border bg-card px-5 py-10 md:px-8 md:py-12">
      <div className="mx-auto max-w-6xl text-center"><motion.h2 {...reveal} className="font-display text-3xl font-bold sm:text-4xl">{t("The whole journey at a glance.", "一眼看清整段旅程。")}</motion.h2>
        <motion.ol {...reveal} className="story-journey">{chapters.map((chapter, i) => { const Icon = icons[i]; return <li key={i}><span className="story-journey-icon"><Icon size={22} /></span><h3 className="mt-4 font-display text-xl">{t(["Idea", "Sketch", "Prototype", "Mass production", "Market"][i], ["構想", "草圖", "原型", "量產", "市場"][i])}</h3><p className="mt-2 text-xs text-muted-foreground">{timings[i]}</p></li>; })}</motion.ol>
      </div>
    </section>
    <section className="story-closing px-5 py-10 text-center md:py-12"><motion.div {...reveal} className="mx-auto max-w-3xl"><h2 className="font-display text-4xl font-bold sm:text-5xl">{t("Your idea could be chapter one.", "你的構想，可以成為第一章。")}</h2><p className="mt-5 text-base">{t("Tell us about it. NDA first, quote in 5 days.", "告訴我們吧。先簽保密協議，5 天內報價。")}</p><Button asChild size="lg" className="mt-8 rounded-full"><a href="#enquiry" onClick={scrollTo("enquiry")}>{t("Start your project", "開始你的項目")}<ArrowRight /></a></Button></motion.div></section>
    <section id="enquiry" ref={enquiryRef} className="scroll-mt-24 px-5 py-10 md:px-8 md:py-12"><div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]"><div><NdaBadge /><h2 className="mt-6 font-display text-4xl font-bold leading-tight sm:text-5xl">{t("Start with a discovery call.", "從初步洽談開始。")}</h2></div><QuoteForm full defaultType="odm" /></div></section>
    {showCta && <Button asChild className="story-sticky-cta rounded-full shadow-lg"><a href="#enquiry" onClick={scrollTo("enquiry")}>{t("Start your project", "開始你的項目")}<ArrowRight size={16} /></a></Button>}
  </Page>;
}

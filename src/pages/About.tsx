import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Page from "@/site/Layout";
import { BlueprintRobot, CircuitArt, DeltaMap, MissionArt, TimelineArt, ValueArt, VisionArt } from "@/site/AboutArt";
import { useT } from "@/site/i18n";

// The Arena is a separate project; never route this button to the OEM homepage.
const ARENA_URL = "https://id-preview--bd84e839-9e99-4a4d-997c-384ef9479ecb.lovable.app/robot-arena";

const About = () => {
  const t = useT();
  const reduced = useReducedMotion();
  const reveal = { initial: reduced ? false as const : { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 }, transition: { duration: reduced ? 0 : 0.65 } };
  const milestones = [t("Built our own robots", "打造自己的機械人"), t("Took them to mass production", "把機械人帶到量產"), t("Opened our platform to partners", "向合作團隊開放平台")];
  const values = [
    { kind: "build" as const, title: t("Build, don’t broker.", "親手打造，不做中介。"), copy: t("We make what we sell. No middlemen between you and the engineers.", "我們製造自己銷售的產品。你與工程師之間，沒有中間人。") },
    { kind: "proof" as const, title: t("Proven before promised.", "先驗證，再承諾。"), copy: t("Every stage ends in a go/no-go decision. You only move forward on what works.", "每個階段都以是否繼續的決策作結。只有經過驗證的成果，才會進入下一步。") },
    { kind: "ip" as const, title: t("Your idea stays yours.", "你的構想，始終屬於你。"), copy: t("NDA from day one. IP terms under Hong Kong law.", "第一天起簽署保密協議。知識產權條款受香港法律保障。") },
    { kind: "whole" as const, title: t("One partner, end to end.", "一個團隊，全程同行。"), copy: t("From first sketch to mass production, under one roof.", "從第一張草圖到量產，由同一團隊完成。") },
  ];
  return (
    <Page title={t("About Corporate Lab | Engineers first. Robots that ship.", "關於 Corporate Lab｜工程為本，機械人真正落地。")} description={t("Corporate Lab is a Hong Kong robotics company. We design, build and manufacture AI robots for venues and for brands that want a robot of their own.", "Corporate Lab 是一家香港機械人公司。我們設計、開發及製造 AI 機械人，服務場地及希望擁有自家機械人的品牌。")} path="/about">
      <div className="about-page bg-background text-foreground">
        <section className="about-hero relative isolate overflow-hidden border-b border-border">
          <div className="about-hero-drawing absolute inset-0 -z-10 text-primary"><BlueprintRobot /></div>
          <div className="about-hero-copy mx-auto w-full max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
            <motion.div {...reveal} className="max-w-2xl">
              <p className="about-eyebrow mb-7">Corporate Lab · {t("About us", "關於我們")}</p>
              <h1 className="font-display text-5xl font-medium leading-[1.1] sm:text-6xl lg:text-7xl">{t("Engineers first.", "工程為本。")}<br /><span className="text-primary">{t("Robots that ship.", "機械人真正落地。")}</span></h1>
              <p className="mt-7 max-w-lg text-base leading-8 text-muted-foreground sm:text-lg">{t("Corporate Lab is a Hong Kong robotics company. We design, build and manufacture AI robots for venues and for brands that want a robot of their own.", "Corporate Lab 是一家香港機械人公司。我們設計、開發及製造 AI 機械人，服務場地及希望擁有自家機械人的品牌。")}</p>
            </motion.div>
          </div>
        </section>

        <section className="about-section" aria-labelledby="story-heading">
          <div className="about-inner">
            <motion.div {...reveal} className="grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
              <div><p className="about-eyebrow">01 / {t("Our story", "我們的故事")}</p><h2 id="story-heading" className="about-heading mt-4">{t("Built from experience.", "由實戰經驗打造。")}</h2></div>
              <div className="space-y-6 text-base leading-8 text-muted-foreground">
                <p>{t("Our founding team spent years building combat robots for the consumer market, taking the GANKER line from first sketch to mass production. Along the way we developed our own robot control, communication, integrated joints and skeletal structure, because buying them off the shelf was never good enough.", "我們的創辦團隊多年來為消費市場打造格鬥機械人，將 GANKER 系列從第一張草圖推進至量產。過程中，我們自行研發機械人控制、通訊、一體化關節及骨架結構，因為現成的方案始終未能達到我們的要求。")}</p>
                <p>{t("Today we put that experience to work in two ways. Robot Arena Battlefield brings live robot combat to malls, theme parks and children’s centres. Our OEM & ODM service helps other companies turn their own robot ideas into real products.", "今天，我們將這些經驗應用於兩個方向。Robot Arena Battlefield 把現場機械人格鬥帶到商場、主題樂園及兒童中心。我們的 OEM 及 ODM 服務，則協助其他公司將自己的機械人構想變成真正的產品。")}</p>
                <Link to="/technology" className="inline-flex items-center gap-2 text-sm text-primary underline-offset-4 hover:underline">{t("Explore our technology", "探索核心技術")}<ArrowUpRight size={16} /></Link>
              </div>
            </motion.div>
            <ol className="about-timeline mt-16 grid gap-8 md:grid-cols-3 md:gap-10">
              {milestones.map((label, i) => <motion.li {...reveal} transition={{ duration: reduced ? 0 : 0.65, delay: reduced ? 0 : i * 0.12 }} key={label} className="relative"><TimelineArt index={i} /><div className="about-timeline-marker" /><p className="mt-7 font-display text-xl">{label}</p></motion.li>)}
            </ol>
          </div>
        </section>

        <section className="about-section border-y border-border" aria-labelledby="purpose-heading">
          <div className="about-inner">
            <motion.div {...reveal}><p className="about-eyebrow">02 / {t("Our purpose", "我們的方向")}</p><h2 id="purpose-heading" className="about-heading mt-4 mb-10">{t("A bigger future for robotics.", "讓機械人走向更大的未來。")}</h2></motion.div>
            <div className="grid gap-5 md:grid-cols-2">
              <motion.article {...reveal} className="rounded-lg border border-border bg-card p-7 sm:p-9"><MissionArt /><h3 className="mt-7 font-display text-3xl">{t("Our mission", "我們的使命")}</h3><p className="mt-4 leading-8 text-muted-foreground">{t("To make building a robot as achievable as building an app, so any team with a good idea can bring an intelligent machine to life.", "讓打造機械人如開發應用程式一樣可實現，讓每個擁有好構想的團隊，都能把智能機械帶到現實。")}</p></motion.article>
              <motion.article {...reveal} className="rounded-lg border border-border bg-card p-7 sm:p-9"><VisionArt /><h3 className="mt-7 font-display text-3xl">{t("Our vision", "我們的願景")}</h3><p className="mt-4 leading-8 text-muted-foreground">{t("A world where robots are part of everyday places, from playrooms and classrooms to shops and hotels, built by many brands on technology that’s proven at scale.", "讓機械人成為日常空間的一部分，從遊戲室、課室，到商店和酒店；由不同品牌，運用經過規模化驗證的技術共同打造。")}</p></motion.article>
            </div>
          </div>
        </section>

        <section className="about-section" aria-labelledby="values-heading"><div className="about-inner">
          <motion.div {...reveal}><p className="about-eyebrow">03 / {t("What we believe", "我們的信念")}</p><h2 id="values-heading" className="about-heading mt-4 mb-10">{t("Principles we build by.", "我們堅守的原則。")}</h2></motion.div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{values.map(({ kind, title, copy }) => <motion.article {...reveal} key={kind} className="about-value rounded-lg border border-border bg-card p-6"><ValueArt kind={kind} /><h3 className="mt-5 font-display text-2xl leading-tight">{title}</h3><p className="mt-4 text-sm leading-7 text-muted-foreground">{copy}</p></motion.article>)}</div>
        </div></section>

        <section className="about-section border-t border-border" aria-labelledby="locations-heading"><div className="about-inner grid items-center gap-8 lg:grid-cols-[1fr_1.3fr]">
          <motion.div {...reveal}><p className="about-eyebrow">04 / {t("Two cities. One team.", "兩座城市，一個團隊。")}</p><h2 id="locations-heading" className="about-heading mt-4">{t("Hong Kong trust, Shenzhen speed", "香港信譽，深圳速度")}</h2><p className="mt-6 leading-8 text-muted-foreground">{t("Contracts and IP protection under Hong Kong law. Engineering and production in Shenzhen. You get the best of both, an hour apart.", "合約及知識產權受香港法律保障。工程及生產於深圳進行。一小時之隔，讓你兼得兩地優勢。")}</p></motion.div>
          <motion.div {...reveal} role="img" aria-label={t("Pearl River Delta: Hong Kong for contracts and IP; Shenzhen for engineering and production", "珠江三角洲：香港負責合約及知識產權，深圳負責工程及生產")}><DeltaMap hk={t("Hong Kong", "香港")} sz={t("Shenzhen", "深圳")} /></motion.div>
        </div></section>

        <section className="relative isolate overflow-hidden border-t border-border px-6 py-20 text-center lg:py-24"><CircuitArt /><div className="relative mx-auto max-w-3xl"><p className="about-eyebrow mb-5">{t("What comes next", "下一步")}</p><h2 className="font-display text-4xl sm:text-5xl">{t("Have a robot in mind?", "有機械人的構想？")}</h2><div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
          <Button asChild variant="outline" size="lg" className="border-primary/50 bg-background"><a href={ARENA_URL} target="_blank" rel="noopener noreferrer">{t("Explore Robot Arena", "探索 Robot Arena")}<ArrowUpRight /></a></Button>
          <Button asChild size="lg"><Link to="/oem-odm">{t("Explore OEM & ODM", "探索 OEM 及 ODM")}<ArrowRight /></Link></Button>
        </div></div></section>
      </div>
    </Page>
  );
};
export default About;

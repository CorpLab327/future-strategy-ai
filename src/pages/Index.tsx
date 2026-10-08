import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import Page from "@/site/Layout";
import { useT } from "@/site/i18n";
import { ArenaRobots, AsSeenOn, EarnHub, Fits, Gallery, Journey, OemTeaser, PackageSum, Packages, Problem, Rollout, TrackRecord, Uptime, Worlds } from "@/site/blocks";
import QuoteForm from "@/site/QuoteForm";
import { useQuery } from "@tanstack/react-query";
import { latestPublished } from "@/blog/api";
import PostCard from "@/blog/PostCard";
import arenaHero from "@/assets/arena-event.jpg.asset.json";

export const arenaProductLd = [
  { "@type": "Product", name: "Robot Arena Battlefield – Standard", brand: { "@type": "Brand", name: "Corporate Lab" }, description: "Turnkey robot-combat arena: themed battlefield, GANKER and GEIO robots, software, installation and staff training." },
  { "@type": "Product", name: "Robot Arena Battlefield – Tailor-made", brand: { "@type": "Brand", name: "Corporate Lab" }, description: "Custom-world robot-combat arena sized to your space with your branding built in." },
];

export const FinalCTA = () => {
  const t = useT();
  return (
    <section id="quote" className="scroll-mt-20 px-5 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="font-display text-4xl font-bold uppercase leading-tight sm:text-6xl">{t("Let's build your battlefield", "一起打造你的戰場")}</h2>
          <a href="mailto:info@corporatelab.io" className="mt-6 inline-block text-lg text-primary">info@corporatelab.io</a>
        </div>
        <QuoteForm />
      </div>
    </section>
  );
};

const Insights = () => {
  const t = useT();
  const { data = [] } = useQuery({ queryKey: ["latest-posts"], queryFn: () => latestPublished(3) });
  if (data.length === 0) return null;
  return (
    <section className="px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-bold uppercase sm:text-5xl">{t("Insights", "洞察")}</h2>
          <Button asChild variant="outline" className="rounded-full"><Link to="/blog">{t("All posts", "所有文章")}<ArrowRight /></Link></Button>
        </div>
        <div className="grid gap-6 md:grid-cols-3">{data.map((p) => <PostCard key={p.id} p={p} />)}</div>
      </div>
    </section>
  );
};

const Index = () => {
  const t = useT();
  return (
    <Page
      title={t("Robot Arena Battlefield | Corporate Lab", "機械人戰鬥競技場｜Corporate Lab")}
      description={t("A turnkey robot-combat attraction for malls, theme parks and children's centres — by the team behind GANKER and GEIO.", "為商場、主題樂園及兒童中心而設的一站式機械人對戰景點——由 GANKER 及 GEIO 團隊打造。")}
      path="/"
      jsonLd={arenaProductLd}
    >
      <section className="relative -mt-16 flex min-h-[92vh] items-end overflow-hidden px-5 pb-16 pt-32 lg:px-8">
        <img src={arenaHero.url} alt={t("Families gathered around the Robot Arena Battlefield", "家庭圍觀機械人戰鬥競技場")} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/75 to-background/30" />
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative mx-auto w-full max-w-7xl">
          <h1 className="max-w-4xl font-display text-5xl font-bold uppercase leading-[0.95] sm:text-7xl lg:text-8xl">
            {t("Robot Arena", "機械人戰鬥")} <span className="text-primary">{t("Battlefield", "競技場")}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-foreground/85">{t("A turnkey robot-combat attraction for malls, theme parks and children's centres — battlefield, robots and software in one package.", "為商場、主題樂園及兒童中心而設的一站式機械人對戰景點——戰場、機械人及軟件，一套到位。")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full"><Link to="/contact?type=arena-standard">{t("Get an arena quote", "索取競技場報價")}<ArrowRight /></Link></Button>
            <Button size="lg" variant="outline" className="rounded-full bg-transparent" onClick={() => document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" })}><Play />{t("Watch it in action", "觀看實況")}</Button>
          </div>
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{t("By the team behind GANKER and GEIO", "由 GANKER 及 GEIO 團隊打造")}</p>
        </motion.div>
      </section>
      <section className="px-5 py-12 lg:px-8"><div className="mx-auto max-w-7xl"><TrackRecord /><AsSeenOn /></div></section>
      <Problem />
      <PackageSum />
      <ArenaRobots />
      <Journey />
      <Uptime />
      <Worlds />
      <Gallery />
      <Fits />
      <Packages />
      <EarnHub />
      <Rollout />
      <OemTeaser />
      <Insights />
      <FinalCTA />
    </Page>
  );
};

export default Index;

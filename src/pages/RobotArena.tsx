import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Page from "@/site/Layout";
import { useT } from "@/site/i18n";
import { ArenaFAQ, ArenaRobots, EarnHub, Fits, Gallery, Journey, PackageSum, Packages, PageHero, Problem, Rollout, Uptime, Worlds } from "@/site/blocks";
import { FinalCTA, arenaProductLd } from "./Index";

const RobotArena = () => {
  const t = useT();
  return (
    <Page title={t("Robot Arena Battlefield – Packages, Robots & FAQ | Corporate Lab", "機械人戰鬥競技場－方案、機械人及常見問題｜Corporate Lab")} description={t("Everything in the turnkey Robot Arena Battlefield: robots, player loop, themes, packages, revenue model, rollout and FAQ.", "一站式機械人戰鬥競技場全覽：機械人、玩法、主題、方案、收入模式、落地流程及常見問題。")} path="/robot-arena" jsonLd={arenaProductLd}>
      <PageHero eyebrow={t("Main product", "主打產品")} title={t("Robot Arena Battlefield", "機械人戰鬥競技場")} sub={t("Battlefield, robots and software in one package.", "戰場、機械人及軟件，一套到位。")}>
        <Button asChild size="lg" className="mt-8 rounded-full"><Link to="/contact?type=arena-standard">{t("Get an arena quote", "索取競技場報價")}<ArrowRight /></Link></Button>
      </PageHero>
      <Problem /><PackageSum /><ArenaRobots /><Journey /><Uptime /><Worlds /><Gallery /><Fits /><Packages /><EarnHub /><Rollout /><ArenaFAQ />
      <FinalCTA />
    </Page>
  );
};
export default RobotArena;

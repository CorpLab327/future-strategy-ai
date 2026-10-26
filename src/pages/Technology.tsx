import { motion } from "framer-motion";
import { Activity, Cog, Eye, Hand, Radio, ScanFace, Wrench, Zap } from "lucide-react";
import OemTechnologyMap from "@/site/OemTechnologyMap";
import { ServicesOverview, SERVICES_LD } from "@/site/ServicesOverview";
import Page from "@/site/Layout";
import { SEO_ROUTES } from "@/site/seoRoutes";
import { useT } from "@/site/i18n";
import { PageHero, Section, Tile, reveal } from "@/site/blocks";

const Technology = () => {
  const t = useT();
  return (
    <Page title={t(SEO_ROUTES["/technology"].title, "機械人工程及 AI 技術｜Corporate Lab")} description={t(SEO_ROUTES["/technology"].description, "Corporate Lab 的機械人工程及 AI：機器人控制、通訊、一體化關節及骨架結構——可委託單一模組或整台機械人。")} path="/technology" jsonLd={SERVICES_LD}>
      <PageHero eyebrow={t("Technology", "核心技術")} title={t("Core technology we own — not buy", "核心技術，自有而非外購")} />
      <Section eyebrow={t("Three technology pillars", "三大技術支柱")} title={t("Motion. Connection. Interaction.", "動作、連接、互動。") }>
        <div className="grid gap-4 md:grid-cols-3">
          <Tile icon={Cog} title={t("Robot motion systems", "機械人運動系統")} sub={t("In-house bionic joints, whole-body posture control and competition-grade servo drives.", "自家研發仿生關節、全身姿態控制及競技級伺服驅動。") } />
          <Tile icon={Zap} title={t("High-speed transmission", "高速數據傳輸")} sub={t("A millisecond-latency operator-to-robot link for robots that need fast, precise response.", "操控者與機械人之間的毫秒級低延遲連接，適合需要快速精準反應的機械人。") } />
          <Tile icon={Eye} title={t("Multimodal interaction", "多模態人機互動")} sub={t("Puppet, motion-capture and exoskeleton control, integrated with embedded vision and natural-language voice.", "結合體感操控台、動作捕捉及外骨骼操控，整合嵌入式視覺與自然語言語音。") } />
        </div>
      </Section>
      <Section eyebrow={t("Modular expertise", "模組化技術")} title={t("Four technologies. Your starting point.", "四大技術，由你選擇起點。") }>
        <OemTechnologyMap />
      </Section>
      <Section eyebrow={t("Control modes", "操控模式")} title={t("Three ways to drive", "三種操控方式")} alt>
        <div className="grid gap-4 md:grid-cols-3">
          <Tile icon={Radio} title={t("Puppet rig", "體感操控台")} sub={t("A bionic joint rig maps the operator's movement to the robot's arms, heading and travel.", "仿生關節操控台把操控者的動作映射至機械人的手臂、方向及移動。") } />
          <Tile icon={ScanFace} title={t("Motion capture", "動作捕捉")} sub={t("Wearable sensors capture spatial movement and translate it into robot motion in real time.", "穿戴式感應器捕捉空間動作，實時轉化為機械人動作。") } />
          <Tile icon={Hand} title={t("Exoskeleton", "外骨骼")} badge={t("Patented", "專利")} accent sub={t("Joint-angle sensing maps the operator's upper-limb posture directly to the robot.", "透過關節角度感應，把操控者的上肢姿態直接映射至機械人。") } />
        </div>
      </Section>
      <section className="px-5 py-20 lg:px-8">
        <motion.div {...reveal} className="mx-auto max-w-7xl rounded-3xl bg-primary p-10 text-primary-foreground sm:p-14">
          <p className="font-display text-7xl font-bold sm:text-9xl">40–60%</p>
          <p className="mt-4 max-w-2xl text-xl font-medium">{t("of a humanoid robot's parts cost sits in its joints. We make our own.", "人形機械人的零件成本集中於關節。我們自家製造。")}</p>
          <p className="mt-3 font-mono text-xs uppercase opacity-70">{t("Source: CCID Consulting", "資料來源：賽迪顧問")}</p>
        </motion.div>
      </section>
      <Section eyebrow={t("Why it matters", "為何重要")} title={t("One stack, two payoffs", "一套技術，雙重效益")} alt>
        <div className="grid gap-4 md:grid-cols-2">
          <Tile icon={Activity} title={t("Reliable robots in service", "穩定可靠的運作")} sub={t("Own parts mean fast swaps, fewer failures and remote fixes.", "自家零件：更換快、故障少、可遠程修復。")} />
          <Tile icon={Wrench} title={t("Custom robots for OEM/ODM", "OEM／ODM 客製機械人")} sub={t("The same modules power robots we build for clients.", "同一套模組亦驅動我們為客戶打造的機械人。")} accent />
        </div>
      </Section>
      <ServicesOverview />
    </Page>
  );
};
export default Technology;

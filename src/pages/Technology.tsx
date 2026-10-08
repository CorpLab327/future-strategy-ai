import { motion } from "framer-motion";
import { Activity, Battery, Cog, Cpu, Eye, Hand, Radio, ScanFace, Shield, Wrench, Zap } from "lucide-react";
import Page from "@/site/Layout";
import { useT } from "@/site/i18n";
import { PageHero, Section, Tile, reveal } from "@/site/blocks";

const Technology = () => {
  const t = useT();
  const mods: [React.ElementType, string, string][] = [
    [Hand, t("Exoskeleton control", "外骨骼操控"), t("Patented", "專利")],
    [Battery, t("Battery system", "電池系統"), t("In-house", "自家研發")],
    [Cog, t("Servos & joints", "伺服及關節"), t("Patented", "專利")],
    [Cpu, t("Joint-drive chip", "關節驅動晶片"), t("Registered IC", "已登記集成電路")],
    [Zap, t("Millisecond link", "毫秒級連接"), t("Proprietary", "專有技術")],
    [Eye, t("Vision & voice AI", "視覺及語音 AI"), t("Embedded", "嵌入式")],
  ];
  const Mod = ([Icon, name, badge]: [React.ElementType, string, string]) => (
    <motion.div {...reveal} key={name} className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4">
      <span className="flex items-center gap-3"><Icon className="text-primary" size={22} /><span className="font-display text-lg font-bold uppercase">{name}</span></span>
      <span className="shrink-0 rounded-full bg-accent/15 px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-accent">{badge}</span>
    </motion.div>
  );
  return (
    <Page title={t("Technology We Own | Corporate Lab", "自有核心技術｜Corporate Lab")} description={t("Exoskeleton control, batteries, servos, joint-drive chips, millisecond link and embedded AI — built in-house.", "外骨骼操控、電池、伺服、關節驅動晶片、毫秒級連接及嵌入式 AI——全部自家研發。")} path="/technology">
      <PageHero eyebrow={t("Technology", "核心技術")} title={t("Core technology we own — not buy", "核心技術，自有而非外購")} />
      <Section eyebrow={t("Three technology pillars", "三大技術支柱")} title={t("Motion. Connection. Interaction.", "動作、連接、互動。") }>
        <div className="grid gap-4 md:grid-cols-3">
          <Tile icon={Cog} title={t("Robot motion systems", "機械人運動系統")} sub={t("In-house bionic joints, whole-body posture control and competition-grade servo drives.", "自家研發仿生關節、全身姿態控制及競技級伺服驅動。") } />
          <Tile icon={Zap} title={t("High-speed transmission", "高速數據傳輸")} sub={t("A millisecond-latency operator-to-robot link, designed for fast-moving robot combat.", "操控者與機械人之間的毫秒級低延遲連接，專為高速對戰而設。") } />
          <Tile icon={Eye} title={t("Multimodal interaction", "多模態人機互動")} sub={t("Puppet, motion-capture and exoskeleton control, integrated with embedded vision and natural-language voice.", "結合體感操控台、動作捕捉及外骨骼操控，整合嵌入式視覺與自然語言語音。") } />
        </div>
      </Section>
      <section className="px-5 pb-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
          <div className="grid gap-3">{mods.slice(0, 3).map(Mod)}</div>
          <div className="mx-auto grid h-44 w-44 place-items-center rounded-full border-4 border-primary bg-primary/10 text-center">
            <div><Shield className="mx-auto text-primary" size={28} /><p className="mt-2 font-display text-xl font-bold uppercase">{t("Our stack", "自家技術棧")}</p></div>
          </div>
          <div className="grid gap-3">{mods.slice(3).map(Mod)}</div>
        </div>
      </section>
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
          <Tile icon={Activity} title={t("A reliable arena", "穩定可靠的競技場")} sub={t("Own parts mean fast swaps, fewer failures and remote fixes.", "自家零件：更換快、故障少、可遠程修復。")} />
          <Tile icon={Wrench} title={t("Custom robots for OEM/ODM", "OEM／ODM 客製機械人")} sub={t("The same modules power robots we build for clients.", "同一套模組亦驅動我們為客戶打造的機械人。")} accent />
        </div>
      </Section>
    </Page>
  );
};
export default Technology;

import Page from "@/site/Layout";
import { useT } from "@/site/i18n";
import { AsSeenOn, PageHero, RobotCard, gankerImg, gankerDxImg, geioImg, jennaImg } from "@/site/blocks";

const Robots = () => {
  const t = useT();
  return (
    <Page title={t("Robots – GEIO, GANKER EX, GANKER DX, Jenna AI | Corporate Lab", "機械人－GEIO、GANKER EX、GANKER DX、Jenna AI｜Corporate Lab")} description={t("The robots our founding team designed and took to mass production.", "創辦團隊設計並推向量產的機械人。")} path="/robots" image={gankerImg.url}>
      <PageHero eyebrow={t("Robots", "機械人")} title={t("Designed by us. Mass-produced by us.", "自家設計，自家量產。")} sub={t("Robots our founding team designed and took to mass production.", "由創辦團隊設計並推向量產的機械人。")} />
      <section className="px-5 pb-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <RobotCard img={geioImg.url} name="GEIO" line={t("Shooting battles · vision AI", "射擊對戰 · 視覺 AI")} features={[t("Graphical programming", "圖像化編程"), t("Vision recognition & first-person view", "視覺識別及第一人稱視角"), t("AI interaction", "AI 互動")]} />
            <RobotCard img={gankerImg.url} name="GANKER EX" line={t("11-DOF bionic joints", "11 自由度仿生關節")} features={[t("Human–robot posture synchronisation", "人機姿態同步"), t("Millisecond response for avatar combat", "毫秒級響應，化身機甲對戰")]} />
            <RobotCard img={gankerDxImg.url} name="GANKER DX" line={t("Full-metal, arena-grade", "全金屬 · 競技級")} features={[t("Customisable outer shell", "可客製化外殼"), t("Competition-grade servos", "競技級伺服系統")]} />
            <RobotCard img={jennaImg.url} name="Jenna AI" line={t("LLM ride-on companion · in mass production since 2025", "大語言模型乘騎伙伴 · 2025 年起量產")} features={[t("Conversational voice interaction", "對話式語音互動"), t("Movement and play for children", "結合動作及兒童遊玩體驗")]} />
          </div>
          <AsSeenOn />
        </div>
      </section>
    </Page>
  );
};
export default Robots;

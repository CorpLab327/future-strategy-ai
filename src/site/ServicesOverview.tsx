import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useT } from "@/site/i18n";
import { reveal } from "@/site/blocks";

/**
 * Plain-language service descriptions (OEM/ODM, robotics engineering, AI)
 * so search engines and visitors can read exactly what Corporate Lab does.
 */
export const SERVICE_ITEMS = [
  {
    en: ["ODM robot design", "You bring an idea; we deliver a finished robot. Our ODM service covers industrial design, mechanical and electronic engineering, AI software, prototyping and mass production under one team."],
    zh: ["ODM 機械人設計", "你帶來構想，我們交付完整機械人。ODM 服務涵蓋工業設計、機械及電子工程、AI 軟件、原型製作及量產，由同一團隊負責。"],
  },
  {
    en: ["OEM robot manufacturing", "You bring a design; we engineer it for production and build it on our own mass-production line, from a first run of 50 units to repeat runs of 200 units or more."],
    zh: ["OEM 機械人製造", "你提供設計，我們負責量產工程，並在自家量產線生產——首批 50 件起，後續批次 200 件起。"],
  },
  {
    en: ["Robotics engineering", "Robot control, communication, integrated joints and skeletal structure, developed in-house. Hire us for one module or for the complete robot."],
    zh: ["機械人工程", "機器人控制、通訊、一體化關節及骨架結構，全部自家研發。你可以只委託單一模組，亦可委託整台機械人。"],
  },
  {
    en: ["AI software for robots", "In-house AI software, embedded vision and natural-language voice interaction, integrated with the hardware so your robot can see, listen and respond."],
    zh: ["機械人 AI 軟件", "自家 AI 軟件、嵌入式視覺及自然語言語音互動，與硬件一體整合，讓你的機械人能看、能聽、能回應。"],
  },
] as const;

export const ServicesOverview = () => {
  const t = useT();
  return (
    <section aria-labelledby="services-overview" className="px-5 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div {...reveal} className="max-w-3xl">
          <h2 id="services-overview" className="font-display text-3xl font-bold uppercase leading-tight sm:text-5xl">
            {t("One partner for robot OEM/ODM, robotics engineering and AI.", "機械人 OEM／ODM、工程及 AI，一個伙伴全包。")}
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            {t(
              "Corporate Lab is an AI robot OEM and ODM manufacturer. We design, engineer and manufacture custom robots for startups, IP brands, corporates and service-robot companies — integrating hardware and software and building prototypes in-house to shorten your R&D cycle. Every project starts with an NDA, and contracts and IP terms are under Hong Kong law.",
              "Corporate Lab 是 AI 機械人 OEM 及 ODM 製造商，為初創企業、IP 品牌、企業及服務型機械人公司設計、工程開發並製造度身訂造的機械人——軟硬一體化開發，自家製作原型機，縮短你的研發週期。每個項目均由簽署保密協議開始，合約及知識產權條款受香港法律保障。",
            )}
          </p>
        </motion.div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {SERVICE_ITEMS.map((s) => {
            const [title, copy] = t(s.en.join("|"), s.zh.join("|")).split("|");
            return (
              <motion.article {...reveal} key={s.en[0]} className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-display text-xl font-bold uppercase">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{copy}</p>
              </motion.article>
            );
          })}
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          {t("Typical timeline: about 12 weeks from discovery to first prototype. ", "一般時間表：由探索到第一台原型機約 12 週。")}
          <Link to="/technology" className="font-medium text-primary underline-offset-4 hover:underline">{t("Explore our robotics technology", "了解我們的機械人技術")}</Link>
          {" · "}
          <Link to="/robots" className="font-medium text-primary underline-offset-4 hover:underline">{t("See how a robot goes from idea to market", "看看機械人如何由構想走向市場")}</Link>
        </p>
      </div>
    </section>
  );
};

/** Service structured data (no prices, ratings or addresses). */
export const SERVICES_LD = SERVICE_ITEMS.map((s) => ({
  "@type": "Service",
  name: s.en[0],
  description: s.en[1],
  serviceType: s.en[0],
  provider: { "@type": "Organization", name: "Corporate Lab", url: "https://www.corporatelab.io" },
}));

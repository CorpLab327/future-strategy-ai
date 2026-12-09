/**
 * Service descriptions (OEM/ODM, robotics engineering, AI) kept as data only,
 * so search structured data can state plainly what Corporate Lab does.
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
  {
    en: ["Physical AI device development", "Sensor, on-device AI and motion or feedback hardware integrated into working physical AI devices."],
    zh: ["實體 AI 裝置開發", "把感應器、裝置端 AI 及動作或回饋硬件，整合成可運作的實體 AI 裝置。"],
  },
  {
    en: ["Smart device development", "Wearables, smart home and connected products with AI built into the firmware."],
    zh: ["智能裝置開發", "把 AI 內嵌於韌體的穿戴式裝置、智能家居及聯網產品。"],
  },
  {
    en: ["Electronics and firmware development", "Custom control electronics, PCB design, connectivity, firmware and on-device AI."],
    zh: ["電子及韌體開發", "訂製控制電子、PCB 設計、連接、韌體及裝置端 AI。"],
  },
  {
    en: ["Hardware prototyping and validation", "Working hardware prototypes and validation before pilot runs and manufacturing."],
    zh: ["硬件原型製作及驗證", "製作可運作的硬件原型，並在試產及製造前進行驗證。"],
  },
] as const;

/** Service structured data (no prices, ratings or addresses). */
export const SERVICES_LD = SERVICE_ITEMS.map((s) => ({
  "@type": "Service",
  name: s.en[0],
  description: s.en[1],
  serviceType: s.en[0],
  provider: { "@type": "Organization", name: "Corporate Lab", url: "https://www.corporatelab.io" },
}));

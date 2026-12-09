import { Link } from "react-router-dom";
import { ArrowRight, Bot, CircuitBoard, ScanEye, Watch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "./blocks";
import { useT } from "./i18n";

export default function WhatWeBuild() {
  const t = useT();
  const items = [
    { icon: Bot, title: t("Robots", "機械人"), copy: t("Service, entertainment and companion robots, from a single joint to a full body. Robot control, integrated joints, skeletal structure and communication, all developed in-house.", "服務、娛樂及陪伴機械人，由單一關節到完整機身。機械人控制、一體化關節、骨架結構及通訊，全部自家研發。"), cta: t("Explore robot development", "了解機械人開發"), to: "/robot-odm-development" },
    { icon: ScanEye, title: t("Physical AI devices", "實體 AI 裝置"), copy: t("Products that sense, decide and act in the real world: camera- and voice-enabled devices, interactive companions and AI-assisted tools. We integrate sensors, on-device AI models and motion or feedback hardware into one working unit.", "在現實世界感知、判斷並採取行動的產品：具備鏡頭及語音功能的裝置、互動陪伴產品及 AI 輔助工具。我們把感應器、裝置端 AI 模型，以及動作或回饋硬件，整合成可運作的完整裝置。"), cta: t("Discuss a physical AI device", "洽談實體 AI 裝置"), to: "/contact" },
    { icon: Watch, title: t("Smart devices with embedded AI", "內嵌 AI 的智能裝置"), copy: t("Wearables, smart home and connected consumer products with AI built into the firmware. Custom electronics, wireless connectivity, low-power firmware and an enclosure designed for manufacturing.", "把 AI 內嵌於韌體的穿戴式裝置、智能家居及聯網消費產品。涵蓋訂製電子電路、無線連接、低功耗韌體，以及為製造而設計的外殼。"), cta: t("Discuss a smart device", "洽談智能裝置"), to: "/contact" },
    { icon: CircuitBoard, title: t("Hardware modules and components", "硬件模組及組件"), copy: t("Need one part of the stack, not the whole product? Engage us for a control board, a communication module, an integrated joint or actuator, or a mechanical sub-assembly.", "只需要其中一部分，而非整件產品？你可以委託我們開發控制板、通訊模組、一體化關節或致動器，或機械分組件。"), cta: t("Discuss a module", "洽談模組"), to: "/contact" },
  ];
  return <Section id="what-we-build" eyebrow={t("What we build", "我們打造甚麼")} title={t("Four kinds of product. One engineering team.", "四類產品，同一工程團隊。") }>
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{items.map(({ icon: Icon, title, copy, cta, to }) => <article key={title} className="flex min-w-0 flex-col rounded-xl border border-border bg-card p-6"><Icon size={38} strokeWidth={1.3} className="mb-6 text-primary" /><h3 className="font-display text-2xl leading-tight">{title}</h3><p className="mb-5 mt-4 text-sm leading-7 text-muted-foreground">{copy}</p><Button asChild variant="link" className="mt-auto h-auto justify-start whitespace-normal px-0 text-left"><Link to={to}>{cta}<ArrowRight className="shrink-0" /></Link></Button></article>)}</div>
    <p className="mt-5 text-xs leading-6 text-muted-foreground">{t("Examples are illustrative. Ask us under NDA about past projects in your category.", "以上例子僅作說明。歡迎在保密協議下，了解我們在你所屬產品類別的過往項目。")}</p>
    <div className="mt-8 border-y border-border py-6"><h3 className="font-display text-2xl">{t("Six disciplines under one roof", "六大專業，同一團隊")}</h3><p className="mt-4 text-sm leading-7">{t("Control electronics & PCB design · Communication & connectivity · Joints, actuators & motion · Mechanical structure & enclosures · Industrial design · Firmware & on-device AI", "控制電子與 PCB 設計 · 通訊與連接 · 關節、致動器與運動 · 機械結構與外殼 · 工業設計 · 韌體與裝置端 AI")}</p><p className="mt-3 text-sm leading-7 text-primary">{t("Prototyping · Validation · Pilot runs · Manufacturing from 50 units", "原型製作 · 驗證 · 試產 · 50 件起生產")}</p></div>
  </Section>;
}
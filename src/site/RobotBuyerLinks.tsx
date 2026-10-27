import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "./blocks";
import { useT } from "./i18n";

export default function RobotBuyerLinks() {
  const t = useT();
  return (
    <Section eyebrow={t("OEM & ODM services", "OEM 及 ODM 服務")} title={t("Your design, or your next idea.", "你的設計，或下一個構想。") }>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="border-t border-border pt-6">
          <h3 className="font-display text-2xl font-bold">{t("Robot OEM manufacturing", "機械人 OEM 製造")}</h3>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-muted-foreground">{t("Already have a robot design? Explore production engineering, validation, pilot runs and manufacturing on our own line.", "已有機械人設計？了解量產工程、驗證、試產，以及我們自家生產線的製造服務。")}</p>
          <Button asChild variant="link" className="mt-4 h-auto px-0"><Link to="/robot-oem-manufacturing">{t("Explore robot OEM manufacturing", "了解機械人 OEM 製造")}<ArrowRight /></Link></Button>
        </div>
        <div className="border-t border-border pt-6">
          <h3 className="font-display text-2xl font-bold">{t("Robot ODM development", "機械人 ODM 開發")}</h3>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-muted-foreground">{t("Starting with an idea? Bring industrial design, mechanical engineering, electronics and AI software together in a working prototype.", "由構想起步？把工業設計、機械工程、電子及 AI 軟件整合，打造可運作的原型機。")}</p>
          <Button asChild variant="link" className="mt-4 h-auto px-0"><Link to="/robot-odm-development">{t("Explore robot ODM development", "了解機械人 ODM 開發")}<ArrowRight /></Link></Button>
        </div>
      </div>
    </Section>
  );
}
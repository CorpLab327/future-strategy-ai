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
          <h3 className="font-display text-2xl font-bold">{t("Manufacturing (OEM)", "製造（OEM）")}</h3>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-muted-foreground">{t("Start from your existing design.", "由你現有的設計開始。")}</p>
          <Button asChild variant="link" className="mt-4 h-auto px-0"><Link to="/robot-oem-manufacturing">{t("Explore robot OEM manufacturing", "了解機械人 OEM 製造")}<ArrowRight /></Link></Button>
        </div>
        <div className="border-t border-border pt-6">
          <h3 className="font-display text-2xl font-bold">{t("Product development (ODM)", "產品開發（ODM）")}</h3>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-muted-foreground">{t("Start from an idea or a sketch.", "由構想或草圖開始。")}</p>
          <Button asChild variant="link" className="mt-4 h-auto px-0"><Link to="/robot-odm-development">{t("Explore robot ODM development", "了解機械人 ODM 開發")}<ArrowRight /></Link></Button>
        </div>
      </div>
    </Section>
  );
}
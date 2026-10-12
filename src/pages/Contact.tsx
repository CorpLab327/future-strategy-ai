import { MessageCircle } from "lucide-react";
import Page from "@/site/Layout";
import { useT } from "@/site/i18n";
import { NdaBadge, PageHero } from "@/site/blocks";
import QuoteForm from "@/site/QuoteForm";

const Contact = () => {
  const t = useT();
  return (
    <Page title={t("Contact – Start Your Robot Project | Corporate Lab", "聯絡我們－開展機械人項目｜Corporate Lab")} description={t("Start an OEM/ODM robot project with the team behind GANKER and GEIO.", "與 GANKER 及 GEIO 團隊開展 OEM／ODM 機械人項目。")} path="/contact">
      <PageHero eyebrow={t("Contact", "聯絡")} title={t("Tell us what you're building", "告訴我們你的計劃")} />
      <section className="px-5 pb-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div className="space-y-5">
            <a href="mailto:info@corporatelab.io" className="block font-display text-2xl text-primary">info@corporatelab.io</a>
            <p className="text-muted-foreground">www.corporatelab.io</p>
            <NdaBadge />
            {/* WhatsApp placeholder: replace [number] with the real number */}
            <a href="#" aria-label="WhatsApp" className="flex w-fit items-center gap-2 rounded-full border border-border px-5 py-3 text-sm hover:border-primary">
              <MessageCircle size={18} className="text-primary" />WhatsApp · +852 [number]
            </a>
          </div>
          <QuoteForm full />
        </div>
      </section>
    </Page>
  );
};
export default Contact;

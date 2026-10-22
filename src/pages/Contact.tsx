import Page from "@/site/Layout";
import { SEO_ROUTES } from "@/site/seoRoutes";
import { useT } from "@/site/i18n";
import { NdaBadge, PageHero } from "@/site/blocks";
import QuoteForm from "@/site/QuoteForm";

const Contact = () => {
  const t = useT();
  return (
    <Page title={t(SEO_ROUTES["/contact"].title, "聯絡我們－開展機械人項目｜Corporate Lab")} description={t(SEO_ROUTES["/contact"].description, "告訴我們你的機械人構想——Corporate Lab 作為你的 OEM／ODM 夥伴，負責設計、工程及製造。")} path="/contact">
      <PageHero eyebrow={t("Contact", "聯絡")} title={t("Tell us what you're building", "告訴我們你的計劃")} />
      <section className="px-5 pb-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div className="space-y-5">
            <a href="mailto:info@corporatelab.io" className="block font-display text-2xl text-primary">info@corporatelab.io</a>
            <p className="text-muted-foreground">www.corporatelab.io</p>
            <p className="text-sm text-muted-foreground">{t("Every enquiry reaches our engineering team directly.", "所有查詢均由工程團隊直接接收。")}</p>
            <NdaBadge />
          </div>
          <QuoteForm full />
        </div>
      </section>
    </Page>
  );
};
export default Contact;

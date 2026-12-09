import Page from "@/site/Layout";
import { SEO_ROUTES } from "@/site/seoRoutes";
import { useT } from "@/site/i18n";
import { NdaBadge, PageHero } from "@/site/blocks";
import QuoteForm from "@/site/QuoteForm";

const Contact = () => {
  const t = useT();
  return (
    <Page title={t(SEO_ROUTES["/contact"].title, "聯絡 Corporate Lab｜硬件項目查詢")} description={t(SEO_ROUTES["/contact"].description, "與 Corporate Lab 洽談機械人、實體 AI 裝置、智能產品及模組的硬件開發與製造項目。")} path="/contact">
      <PageHero eyebrow={t("Hardware development & manufacturing enquiries", "硬件開發及製造查詢")} title={t("Tell us what you want to build.", "告訴我們你想打造甚麼。")} />
      <section className="px-5 pb-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div className="space-y-5">
            <a href="mailto:info@corporatelab.io" className="block font-display text-2xl text-primary">info@corporatelab.io</a>
            <p className="text-muted-foreground">www.corporatelab.io</p>
            <p className="text-sm text-muted-foreground">{t("Contact us about robots, physical AI devices, smart products or individual modules: design, electronics and firmware, prototyping or OEM production.", "歡迎就機械人、實體 AI 裝置、智能產品或個別模組與我們聯絡：設計、電子及韌體、原型製作或 OEM 生產。")}</p>
            <p className="text-sm text-muted-foreground">{t("Our sales manager will review your project and reply to arrange an online meeting.", "我們的銷售經理將審閱你的項目，並回覆安排網上會議。")}</p>
            <NdaBadge />
          </div>
          <QuoteForm full />
        </div>
      </section>
    </Page>
  );
};
export default Contact;

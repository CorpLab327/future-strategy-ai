import Page from "@/site/Layout";
import { SEO_ROUTES } from "@/site/seoRoutes";
import { useT } from "@/site/i18n";
import { NdaBadge, PageHero } from "@/site/blocks";
import QuoteForm from "@/site/QuoteForm";

const Contact = () => {
  const t = useT();
  return (
    <Page title={t(SEO_ROUTES["/contact"].title, "聯絡 Corporate Lab｜機械人 OEM／ODM 項目查詢")} description={t(SEO_ROUTES["/contact"].description, "與 Corporate Lab 洽談你的訂製機械人項目。查詢 OEM／ODM 設計、機械人工程、原型製作及生產服務，並索取項目報價。")} path="/contact">
      <PageHero eyebrow={t("Robot OEM & ODM enquiries", "機械人 OEM 及 ODM 查詢")} title={t("Tell us about your robot project", "告訴我們你的機械人項目")} />
      <section className="px-5 pb-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div className="space-y-5">
            <a href="mailto:info@corporatelab.io" className="block font-display text-2xl text-primary">info@corporatelab.io</a>
            <p className="text-muted-foreground">www.corporatelab.io</p>
            <p className="text-sm text-muted-foreground">{t("Contact us for custom robot design, hardware and software development, prototyping or OEM production.", "歡迎查詢度身訂造機械人設計、軟硬件開發、原型製作或 OEM 生產。")}</p>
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

import Page from "@/site/Layout";
import { SEO_ROUTES } from "@/site/seoRoutes";
import { useT } from "@/site/i18n";
import { PageHero } from "@/site/blocks";

const Privacy = () => {
  const t = useT();
  const items = [
    t("We collect the details you submit in our forms (name, company, email, phone, enquiry details) only to answer your enquiry.", "我們只會使用你於表格提交的資料（姓名、公司、電郵、電話及查詢內容）以回覆你的查詢。"),
    t("We do not sell your data. We keep it only as long as needed, in line with Hong Kong's Personal Data (Privacy) Ordinance.", "我們不會出售你的資料，並按香港《個人資料（私隱）條例》只在需要期間保存。"),
    t("To access, correct or delete your data, email info@corporatelab.io.", "如需查閱、更正或刪除資料，請電郵 info@corporatelab.io。"),
  ];
  return (
    <Page title={t(SEO_ROUTES["/privacy"].title, "私隱政策｜Corporate Lab")} description={t(SEO_ROUTES["/privacy"].description, "閱讀 Corporate Lab 私隱政策，了解網站查詢資料的收集、使用及保存方式，以及如何聯絡我們申請查閱、更正或刪除個人資料。")} path="/privacy">
      <PageHero eyebrow={t("Legal", "法律")} title={t("Privacy policy", "私隱政策")} />
      <section className="px-5 pb-24 lg:px-8">
        <ul className="mx-auto max-w-3xl space-y-4 text-muted-foreground">{items.map((i) => <li key={i}>{i}</li>)}</ul>
        <p className="mx-auto mt-8 max-w-3xl text-sm text-muted-foreground">Corporate Lab · [address], Hong Kong</p>
      </section>
    </Page>
  );
};
export default Privacy;

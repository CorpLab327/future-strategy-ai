import Page from "@/site/Layout";
import { useT } from "@/site/i18n";
import { PageHero } from "@/site/blocks";

const Blog = () => {
  const t = useT();
  return (
    <Page title={t("Blog | Corporate Lab", "文章｜Corporate Lab")} description={t("News and stories from the Robot Arena Battlefield team.", "機械人戰鬥競技場團隊的最新消息與故事。")} path="/blog">
      <PageHero eyebrow={t("Blog", "文章")} title={t("Stories from the arena", "競技場故事")} sub={t("First posts coming soon.", "首批文章即將推出。")} />
      <div className="h-24" />
    </Page>
  );
};
export default Blog;

import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Page from "@/site/Layout";
import { Section, NdaBadge } from "@/site/blocks";
import { SEO_ROUTES, ORG_LD, SITE_ORIGIN } from "@/site/seoRoutes";
import { ROBOT_JOURNEY } from "@/site/robotsStory";
import { useT } from "@/site/i18n";
import QuoteForm from "@/site/QuoteForm";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import factory from "@/assets/oem/factory-p1661.jpg.asset.json";
import skeleton from "@/assets/oem/oem-skeletal-structure.jpg.asset.json";

export default function RobotBuyer({ type }: { type: "oem" | "odm" }) {
  const t = useT();
  const oem = type === "oem";
  const path = oem ? "/robot-oem-manufacturing" : "/robot-odm-development";
  const meta = SEO_ROUTES[path];
  const title = oem ? t("Robot OEM Manufacturing | Corporate Lab", "機械人 OEM 製造｜Corporate Lab") : t("Custom Robot ODM Design & Development | Corporate Lab", "訂製機械人 ODM 設計及開發｜Corporate Lab");
  const description = t(meta.description, oem
    ? "已有機械人設計？Corporate Lab 提供 OEM 量產工程、驗證、試產及製造服務。首批最低訂量 50 件，生產按項目另行報價。"
    : "與 Corporate Lab 把構想化為訂製 AI 機械人。ODM 服務整合工業設計、機械及電子工程、AI 軟件與原型製作，USD 78,000 起。");
  const scope = oem ? [
    [t("Production engineering", "量產工程"), t("Review how your design will be assembled, how parts fit together and which decisions need validation before a production run.", "檢視設計的組裝方式、零件配合，以及投產前需要驗證的決策。")],
    [t("Validation and pilot run", "驗證及試產"), t("Bring tooling, assembly and quality-control requirements into the pilot stage before committing to full production.", "在全面投產前，於試產階段落實模具、組裝及品質控制要求。")],
    [t("Robot manufacturing", "機械人製造"), t("Build on Corporate Lab’s own production line, with the first run, repeat volumes and unit pricing agreed for your project.", "在 Corporate Lab 自家生產線製造，按項目確認首批、後續產量及單價。")],
  ] : [
    [t("Industrial and mechanical design", "工業及機械設計"), t("Define the robot’s proportions, movement and mechanical layout. Plan the frame and joint arrangement around the intended use.", "定義機械人的比例、動作及機械佈局，按預期用途規劃骨架與關節配置。")],
    [t("Electronics and AI software", "電子及 AI 軟件"), t("Develop hardware and software together. Assess robot control, communication, embedded vision and natural-language voice against the project brief.", "同步開發硬件與軟件，按項目需求評估機械人控制、通訊、嵌入式視覺及自然語言語音。")],
    [t("Working prototype and production planning", "可運作原型及生產規劃"), t("Use in-house prototype production to turn the design into a physical robot, then scope validation, pilot production and manufacturing separately.", "透過自家原型機生產，把設計化為實體機械人，再分階段確認驗證、試產及製造範圍。")],
  ];
  const brief = oem ? [
    t("Current drawings, CAD files and parts list, if available", "現有圖紙、CAD 檔案及零件清單（如有）"),
    t("Prototype status and any testing already completed", "原型狀態及已完成的測試"),
    t("First-run quantity, repeat volumes and target launch date", "首批數量、後續需求及目標推出日期"),
    t("Target markets, quality expectations and certification requirements", "目標市場、品質期望及認證要求"),
  ] : [
    t("Who the robot is for and the task it should perform", "機械人的目標用戶及需要執行的任務"),
    t("Reference sketches, dimensions and movement requirements", "參考草圖、尺寸及動作要求"),
    t("Desired control, vision, voice or interaction functions", "所需的控制、視覺、語音或互動功能"),
    t("Budget, target prototype date and intended production volume", "預算、目標原型完成日期及預期產量"),
  ];
  const faqs = [
    [t("What is the difference between robot OEM and ODM?", "機械人 OEM 與 ODM 有何分別？"), t("OEM starts with your existing design and focuses on production engineering and manufacturing. ODM starts with your idea and includes design, engineering and prototype development before separately scoped production. If your design is incomplete, we can discuss which development work is still needed.", "OEM 由你現有的設計出發，重點是量產工程及製造。ODM 由你的構想出發，涵蓋設計、工程及原型開發，再另行確認生產範圍。若設計尚未完成，我們可先討論仍需進行的開發工作。")],
    oem ? [t("What is the minimum order for robot manufacturing?", "機械人生產的最低訂量是多少？"), t(`The first production run has a minimum of ${ROBOT_JOURNEY.firstRunMinimum} units. Subsequent runs have a minimum of ${ROBOT_JOURNEY.subsequentRunMinimum} units. Production unit pricing is quoted separately for the agreed specification and volumes.`, `首批生產最低訂量為 ${ROBOT_JOURNEY.firstRunMinimum} 件，後續批次為 ${ROBOT_JOURNEY.subsequentRunMinimum} 件。生產單價按雙方確認的規格及數量另行報價。`)]
      : [t("What does the USD 78,000 starting offer cover?", "USD 78,000 起的方案涵蓋甚麼？"), t("The entry offer takes a project from zero through completed design to the first working prototype shipped. Validation, pilot runs, production unit pricing, individual modules and other ODM scopes are quoted separately. The final scope is agreed during discovery.", "入門方案涵蓋由零開始、完成設計，直至寄出第一台可運作原型機。驗證、試產、生產單價、個別模組及其他 ODM 範圍另行報價，最終範圍於探索階段確認。")],
    oem ? [t("Can you manufacture a robot that still needs engineering?", "設計仍需工程完善的機械人可以生產嗎？"), t("Share the design and prototype status first. We assess the remaining engineering and validation work before agreeing a manufacturing scope; an existing concept alone is not the same as a production-ready design.", "請先提供設計及原型狀態。我們會評估尚需進行的工程及驗證工作，再確認製造範圍；已有概念並不等於設計已可投產。")]
      : [t("How long does robot prototype development take?", "機械人原型開發需要多久？"), t("The target is approximately 12 weeks. Discovery is 2 weeks, design is 3 weeks and prototyping is 8 weeks: 13 weeks if sequential. The actual schedule is agreed during discovery, rather than assuming the stages overlap.", "目標約為 12 週。探索 2 週、設計 3 週及原型製作 8 週，若順序進行共需 13 週。實際時間表於探索階段確認，不預設各階段可重疊進行。")],
    [t("Can we engage you for a single robot module?", "可以只委託單一機械人模組嗎？"), t("Yes. You can discuss robot control, communication, integrated joints or skeletal structure as an individual module, or engage Corporate Lab for a complete robot project. Individual modules are quoted separately.", "可以。你可就機器人控制、通訊、一體化關節或骨架結構委託單一模組，亦可委託 Corporate Lab 開發整台機械人。個別模組另行報價。")],
    [t("How are confidential designs and IP discussed?", "如何處理保密設計及知識產權？"), t("We sign an NDA first. Ownership, licensing, design files and other IP terms are defined in the project contract under Hong Kong law; they should be agreed before development or manufacturing begins.", "我們先簽保密協議。擁有權、授權、設計檔案及其他知識產權條款於受香港法律規管的項目合約中訂明，應在開發或製造開始前確認。")],
  ];
  return (
    <Page title={title} description={description} path={path} className="theme-oem" image={oem ? factory.url : skeleton.url} jsonLd={[{
      "@type": "Service", "@id": `${SITE_ORIGIN}${path}#service`, name: meta.title.split(" | ")[0], description: meta.description,
      serviceType: oem ? "Robot OEM manufacturing" : "Robot ODM design and development", url: `${SITE_ORIGIN}${path}`, provider: { "@id": ORG_LD["@id"] },
    }]}>
      <header className="px-5 pb-8 pt-10 lg:px-8 lg:pt-14">
        <div className="mx-auto max-w-7xl">
          <nav aria-label={t("Breadcrumb", "頁面路徑")} className="mb-6 text-sm text-muted-foreground"><Link to="/" className="hover:text-primary">{t("Home", "首頁")}</Link><span className="mx-3">/</span>{oem ? "OEM" : "ODM"}</nav>
          <p className="font-mono text-xs uppercase text-primary">Corporate Lab · {t("AI robotics", "AI 機械人")}</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold uppercase leading-tight sm:text-6xl">{oem ? t("Robot OEM manufacturing", "機械人 OEM 製造") : t("Custom robot ODM development", "訂製機械人 ODM 開發")}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">{oem ? t("Bring your robot design to production. Corporate Lab combines production engineering, validation and manufacturing on our own line, with in-house robotics expertise when your design needs more work.", "把你的機械人設計推向生產。Corporate Lab 結合量產工程、驗證及自家生產線製造；若設計仍需完善，可配合我們自家機械人工程能力。") : t("Turn your idea into a working AI robot. Corporate Lab brings industrial design, mechanical and electronic engineering, AI software and in-house prototype production into one development programme.", "把你的構想化為可運作的 AI 機械人。Corporate Lab 把工業設計、機械及電子工程、AI 軟件與自家原型機生產，整合於同一開發項目。")}</p>
          <Button asChild size="lg" className="mt-6 rounded-full"><a href="#buyer-enquiry">{oem ? t("Discuss your manufacturing project", "洽談你的製造項目") : t("Discuss your robot idea", "洽談你的機械人構想")}<ArrowRight /></a></Button>
          <figure className="mt-8 overflow-hidden rounded-xl border border-border"><img src={oem ? factory.url : skeleton.url} onError={(event) => { const img = event.currentTarget; const source = oem ? factory.url : skeleton.url; if (new URL(img.src).origin !== SITE_ORIGIN) img.src = `${SITE_ORIGIN}${source}`; }} alt={oem ? t("Robot assembly on the Corporate Lab production line", "Corporate Lab 生產線上的機械人組裝") : t("Robot skeletal structure and joint assembly", "機械人骨架結構及關節組裝")} className="h-56 w-full object-contain bg-card sm:h-72" /></figure>
        </div>
      </header>
      <Section title={oem ? t("A manufacturing partner for your existing design.", "為你的現有設計，提供製造支援。") : t("An engineering team for your robot idea.", "為你的機械人構想，整合工程團隊。") }>
        <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">{oem ? t("Robot OEM manufacturing suits buyers who have a design or prototype and need a route to repeatable production. Before a quote, the key question is readiness: what has been designed, what has been tested, and what still needs engineering? We use that starting point to define the next phase instead of treating every robot as production-ready.", "機械人 OEM 製造適合已有設計或原型、需要邁向穩定生產的買家。報價前，關鍵是確認準備程度：哪些部分已完成設計、已通過哪些測試，以及哪些仍需工程開發？我們以此界定下一階段，而非把每台機械人都視為已可投產。") : t("Robot ODM development suits buyers who know the product they want to create but do not yet have a finished engineering design. A useful brief starts with the user, the task and the environment—not just a list of features. Those requirements guide the mechanical structure, control system and AI interaction, with feasibility assessed before the project scope is agreed.", "機械人 ODM 開發適合已有產品構想、但尚未完成工程設計的買家。有效的需求簡介應由用戶、任務及使用環境出發，而不只是功能清單。這些需求引導機械結構、控制系統及 AI 互動設計，並在確認項目範圍前評估可行性。")}</p>
      </Section>
      <Section title={oem ? t("From production review to the assembly line.", "由投產檢視，走向組裝生產線。") : t("Design, hardware and software developed together.", "設計、硬件與軟件，一體開發。")} alt>
        <div className="grid gap-6 md:grid-cols-3">{scope.map(([heading, copy], i) => <article key={heading} className="border-t border-border pt-5"><span className="font-mono text-xs text-primary">0{i + 1}</span><h3 className="mt-3 font-display text-2xl font-bold">{heading}</h3><p className="mt-3 text-base leading-relaxed text-muted-foreground">{copy}</p></article>)}</div>
        <Button asChild variant="link" className="mt-5 h-auto px-0"><Link to="/technology">{t("Explore our robotics engineering and core technology", "了解我們的機械人工程及核心技術")}<ArrowRight /></Link></Button>
      </Section>
      <Section title={oem ? t("Volumes and costs, agreed before production.", "投產前，確認數量與成本。") : t("Your first working prototype — from USD 78,000.", "第一台可運作原型機——USD 78,000 起。") }>
        <div className="grid gap-8 md:grid-cols-2">
          <div><p className="font-display text-3xl font-bold text-primary">{oem ? t("First run: 50 units minimum", "首批最低訂量：50 件") : t("Design complete. First prototype shipped.", "完成設計，寄出第一台原型機。")}</p><p className="mt-4 text-base leading-relaxed text-muted-foreground">{oem ? t("Subsequent runs: 200 units minimum. Manufacturing and production unit prices are quoted separately. Share your specification and expected volumes so the quote reflects the actual work required.", "後續批次最低訂量：200 件。製造及生產單價另行報價。請提供規格與預期產量，讓報價反映實際所需工作。") : t("Integrated hardware and software development from zero to a working prototype. Validation, pilot runs, manufacturing and individual modules are quoted separately; the starting offer is not an all-in mass-production price.", "由零開始，透過軟硬一體化開發完成可運作原型機。驗證、試產、製造及個別模組另行報價；入門方案並非包含量產的全包價格。")}</p></div>
          <div className="border-l-2 border-primary pl-6"><h3 className="font-display text-2xl font-bold">{t("Plan the next stage", "規劃下一階段")}</h3><p className="mt-3 text-base leading-relaxed text-muted-foreground">{oem ? t("Validation is planned at 4 weeks, followed by an 8-week pilot run before mass production. The schedule depends on the design’s starting condition and the scope agreed for your project.", "驗證規劃為 4 週，再進行 8 週試產，然後量產。時間表取決於設計的起始狀態及項目確認的範圍。") : t("Discovery: 2 weeks. Design: 3 weeks. Prototype: 8 weeks. The prototype target is approximately 12 weeks; sequential stages total 13 weeks. We agree the final schedule during discovery. Validation takes 4 weeks and the pilot run 8 weeks before mass production.", "探索 2 週、設計 3 週、原型製作 8 週。原型目標約 12 週，順序進行共需 13 週；最終時間表於探索階段確認。量產前另有 4 週驗證及 8 週試產。")}</p></div>
        </div>
      </Section>
      <Section title={t("What to bring to the first conversation.", "初步洽談，需要準備甚麼。")} alt>
        <p className="mb-5 max-w-3xl text-base leading-relaxed text-muted-foreground">{t("An NDA comes first. Share what you have—even if some decisions are still open—so we can assess feasibility and prepare a quote within 5 days.", "先簽保密協議。即使部分決策仍未落實，也可提供現有資料，讓我們評估可行性，並於 5 天內準備報價。")}</p>
        <ul className="grid gap-4 md:grid-cols-2">{brief.map(item => <li key={item} className="flex gap-3 text-base"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" /><span>{item}</span></li>)}</ul>
      </Section>
      <Section title={oem ? t("Robot OEM manufacturing questions.", "機械人 OEM 製造常見問題。") : t("Robot ODM development questions.", "機械人 ODM 開發常見問題。") }>
        <Accordion type="single" collapsible className="max-w-4xl">{faqs.map(([question, answer], i) => <AccordionItem key={question} value={`faq-${i}`}><AccordionTrigger className="gap-4 text-left text-base">{question}</AccordionTrigger><AccordionContent className="text-base leading-relaxed text-muted-foreground">{answer}</AccordionContent></AccordionItem>)}</Accordion>
        <p className="mt-6 text-base text-muted-foreground">{oem ? t("Still developing the concept?", "仍在開發概念？") : t("Already have a complete design?", "已有完整設計？")} <Link to={oem ? "/robot-odm-development" : "/robot-oem-manufacturing"} className="text-primary underline underline-offset-4">{oem ? t("Explore robot ODM development", "了解機械人 ODM 開發") : t("Explore robot OEM manufacturing", "了解機械人 OEM 製造")}</Link></p>
      </Section>
      <section id="buyer-enquiry" className="scroll-mt-20 border-t border-border px-5 py-12 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-start"><div><h2 className="font-display text-4xl font-bold uppercase">{oem ? t("Tell us about your robot design.", "告訴我們你的機械人設計。") : t("Let’s scope your robot project.", "一起界定你的機械人項目。")}</h2><p className="my-5 max-w-lg text-base leading-relaxed text-muted-foreground">{t("Our sales manager will review your enquiry and reply personally to arrange an online meeting.", "我們的銷售經理會審閱你的查詢，並親自回覆以安排網上會議。")}</p><NdaBadge /></div><QuoteForm key={type} full defaultType={type} /></div>
      </section>
    </Page>
  );
}
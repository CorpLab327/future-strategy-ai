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
import factoryLineB from "@/assets/oem/factory-line-b.jpg.asset.json";
import factoryTesting from "@/assets/oem/factory-testing-line.jpg.asset.json";
import assemblyRows from "@/assets/oem/factory-assembly-rows.jpg.asset.json";
import jointsArt from "@/assets/oem/oem-integrated-joints.jpg.asset.json";
import explodedUrl from "@/assets/oem/oem-skeletal-structure-exploded.jpg";
import marketPoster from "@/assets/oem/market-launch-poster.jpg.asset.json";
import kitVideo from "@/assets/oem/odm-joint-controller-kit.mp4.asset.json";
import kitPoster from "@/assets/oem/odm-joint-controller-kit-poster.jpg.asset.json";

export default function RobotBuyer({ type }: { type: "oem" | "odm" }) {
  const t = useT();
  const oem = type === "oem";
  const path = oem ? "/robot-oem-manufacturing" : "/robot-odm-development";
  const meta = SEO_ROUTES[path];
  const title = t(meta.title, oem ? "機械人 OEM 供應商及 AI 機械人生產｜Corporate Lab" : "機械人 ODM 製造商及訂製 AI 機械人｜Corporate Lab");
  const description = t(meta.description, oem
    ? "Corporate Lab 是機械人 OEM 供應商，為現有設計提供 AI 機械人生產服務，涵蓋量產工程、驗證、試產及製造。首批最低訂量 50 件，生產另行報價。"
    : "Corporate Lab 是訂製 AI 機械人的 ODM 製造商，整合工業設計、硬件及 AI 軟件開發。由構想到寄出第一台可運作原型機，USD 78,000 起；生產另行報價。");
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
  const gallery = oem ? [
    { asset: factoryLineB, alt: t("Assembly workers fitting robot joint and frame sub-assemblies at a Corporate Lab workbench", "Corporate Lab 組裝工人在工作台安裝機械人關節及骨架組件"), photo: true, pos: "object-[center_48%]" },
    { asset: factoryTesting, alt: t("Finished robot units undergoing functional testing with a diagnostic tablet", "成品機械人單元以診斷平板進行功能測試"), photo: true, pos: "object-[center_55%]" },
    { asset: assemblyRows, alt: t("Robot bodies staged in rows across the Corporate Lab production floor", "機械人機身成排置於 Corporate Lab 生產工場"), photo: true, pos: "object-[center_62%]" },
  ] : [
    { asset: { url: explodedUrl }, alt: t("Exploded view of a custom AI robot showing its frame, drive base and exterior panels", "訂製 AI 機械人分解圖：骨架、驅動底盤及外殼面板"), photo: false, pos: "" },
    { asset: jointsArt, alt: t("Engineering drawing of an integrated robot joint module", "一體化機械人關節模組工程圖"), photo: false, pos: "" },
    { asset: marketPoster, alt: t("Finished robot unit standing in a test rig at Corporate Lab, used to check movement and control before production", "Corporate Lab 的成品機械人單元置於測試場景中，於投產前檢視動作及控制表現"), photo: true, pos: "object-[center_48%]" },
  ];
  const faqs = [
    oem ? [t("What should I look for in a robot OEM supplier?", "選擇機械人 OEM 供應商時，應考慮甚麼？"), t("Ask who will review the design, carry out production engineering and operate the assembly line. Agree the validation scope, quality-control requirements, pilot-run acceptance criteria, minimum orders and IP terms before production. Corporate Lab combines in-house robotics engineering with its own manufacturing line; the work required is assessed against your design and prototype status.", "先確認由誰檢視設計、負責量產工程及營運組裝線。投產前，應議定驗證範圍、品質控制要求、試產驗收標準、最低訂量及知識產權條款。Corporate Lab 結合自家機械人工程與生產線，按你的設計及原型狀態評估所需工作。")]
      : [t("What should I ask a robot ODM manufacturer?", "洽談機械人 ODM 製造商時，應問甚麼？"), t("Ask which design, mechanical, electronic and software tasks are included, what the working prototype will demonstrate, and which files or IP rights the contract provides. Separate prototype development from validation and production budgets. Corporate Lab develops hardware and AI software together, then agrees later manufacturing phases as a separate scope.", "先確認方案包含哪些設計、機械、電子及軟件工作，原型機會展示甚麼，以及合約訂明的檔案交付及知識產權。原型開發預算應與驗證及生產預算分開。Corporate Lab 同步開發硬件與 AI 軟件，後續製造階段再另行確認範圍。")],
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
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold uppercase leading-tight sm:text-6xl">{oem ? t("Robot OEM supplier for your design", "為你的設計提供機械人 OEM 製造") : t("Robot ODM manufacturer for custom AI robots", "訂製 AI 機械人的 ODM 製造商")}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">{oem ? t("Bring your existing robot design to production with Corporate Lab. As a robot OEM supplier, we combine production engineering, validation and manufacturing on our own line, with in-house robotics expertise when your design needs more work.", "與 Corporate Lab 把現有機械人設計推向生產。作為機械人 OEM 供應商，我們結合量產工程、驗證及自家生產線製造；若設計仍需完善，可配合自家機械人工程能力。") : t("Turn your idea into a working AI robot with Corporate Lab. Our robot ODM service brings industrial design, mechanical and electronic engineering, AI software and in-house prototype production into one development programme, with later manufacturing quoted separately.", "與 Corporate Lab 把構想化為可運作的 AI 機械人。我們的機械人 ODM 服務把工業設計、機械及電子工程、AI 軟件與自家原型機生產整合於同一開發項目，後續製造另行報價。")}</p>
          <Button asChild size="lg" className="mt-6 rounded-full"><a href="#buyer-enquiry">{oem ? t("Discuss your manufacturing project", "洽談你的製造項目") : t("Discuss your robot idea", "洽談你的機械人構想")}<ArrowRight /></a></Button>
          <div className="mt-8 grid gap-3 sm:grid-cols-3 sm:gap-4">
            {gallery.map((item) => <figure key={item.alt} className={`overflow-hidden rounded-xl border border-border shadow-card ${item.photo ? "bg-card" : "bg-background"}`}><img src={item.asset.url} onError={(event) => { const img = event.currentTarget; if (new URL(img.src).origin !== SITE_ORIGIN) img.src = `${SITE_ORIGIN}${item.asset.url}`; }} alt={item.alt} loading="lazy" className={item.photo ? `h-52 w-full object-cover sm:h-64 lg:h-72 ${item.pos}` : "mx-auto h-52 w-full object-contain p-3 sm:h-64 sm:p-4 lg:h-72"} /></figure>)}
          </div>
        </div>
      </header>
      {!oem && (
        <Section id="odm-kit" eyebrow={t("ODM supply package", "ODM 配套供應")} title={t("Motion joints + main controller + host software.", "運動關節＋主控＋上位機配套供應服務。")} alt>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
            <video controls playsInline preload="metadata" poster={kitPoster.url} aria-label={t("Video of the main controller board and motion joint supplied in the sample kit", "樣品套件的主控板及運動關節影片")} className="aspect-video w-full rounded-xl border border-border bg-foreground object-contain shadow-card">
              <source src={kitVideo.url} type="video/mp4" />
            </video>
            <div>
              <p className="text-base leading-relaxed text-muted-foreground">{t("We supply motion joints, the main controller and host-computer software as one matched package for your robot.", "我們為你的機械人提供運動關節、主控及上位機的配套供應服務。")}</p>
              <div className="mt-6 border-l-2 border-primary pl-6">
                <p className="font-mono text-xs uppercase text-primary">{t("Sample fee", "樣品費")}</p>
                <p className="mt-2 font-display text-4xl font-bold text-primary">USD 899</p>
                <p className="mt-2 text-base">{t("1 main controller + 4 joints. Shipping not included.", "主控＋4 顆關節，不含運費。")}</p>
              </div>
              <Button asChild className="mt-6 rounded-full"><a href="#buyer-enquiry">{t("Ask about the sample kit", "查詢樣品套件")}<ArrowRight /></a></Button>
            </div>
          </div>
        </Section>
      )}
      <Section title={oem ? t("A manufacturing partner for your existing design.", "為你的現有設計，提供製造支援。") : t("An engineering team for your robot idea.", "為你的機械人構想，整合工程團隊。") }>
        <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">{oem ? t("Robot OEM manufacturing suits buyers who have a design or prototype and need a route to repeatable production. Before a quote, the key question is readiness: what has been designed, what has been tested, and what still needs engineering? We use that starting point to define the next phase instead of treating every robot as production-ready.", "機械人 OEM 製造適合已有設計或原型、需要邁向穩定生產的買家。報價前，關鍵是確認準備程度：哪些部分已完成設計、已通過哪些測試，以及哪些仍需工程開發？我們以此界定下一階段，而非把每台機械人都視為已可投產。") : t("Robot ODM development suits buyers who know the product they want to create but do not yet have a finished engineering design. A useful brief starts with the user, the task and the environment—not just a list of features. Those requirements guide the mechanical structure, control system and AI interaction, with feasibility assessed before the project scope is agreed.", "機械人 ODM 開發適合已有產品構想、但尚未完成工程設計的買家。有效的需求簡介應由用戶、任務及使用環境出發，而不只是功能清單。這些需求引導機械結構、控制系統及 AI 互動設計，並在確認項目範圍前評估可行性。")}</p>
      </Section>
      <Section title={oem ? t("From production review to the assembly line.", "由投產檢視，走向組裝生產線。") : t("Design, hardware and software developed together.", "設計、硬件與軟件，一體開發。")} alt>
        <div className="grid gap-6 md:grid-cols-3">{scope.map(([heading, copy], i) => <article key={heading} className="border-t border-border pt-5"><span className="font-mono text-xs text-primary">0{i + 1}</span><h3 className="mt-3 font-display text-2xl font-bold">{heading}</h3><p className="mt-3 text-base leading-relaxed text-muted-foreground">{copy}</p></article>)}</div>
        <Button asChild variant="link" className="mt-5 h-auto max-w-full justify-start whitespace-normal px-0 text-left"><Link to="/technology">{t("Explore our robotics engineering and core technology", "了解我們的機械人工程及核心技術")}<ArrowRight /></Link></Button>
      </Section>
      <Section title={oem ? t("Robotics engineering and manufacturing in one team.", "機械人工程與製造，同一團隊負責。") : t("Robotics engineering built for manufacturing.", "以製造為目標的機械人工程。")}>
        <div className="grid gap-6 md:grid-cols-2">
          <p className="text-base leading-relaxed text-muted-foreground">{oem ? t("Many robot manufacturing problems start as engineering decisions: a joint that is hard to assemble, a frame that needs extra fixturing, or wiring that slows testing. Because Corporate Lab’s robotics engineers work alongside our own production line, design-for-manufacturing questions are reviewed by the people who will build the robot, before tooling and pilot-run decisions are made.", "不少機械人製造問題源於工程決策：難以組裝的關節、需要額外夾具的骨架，或拖慢測試的佈線。由於 Corporate Lab 的機械人工程師與自家生產線緊密合作，可製造性設計問題會在模具及試產決策前，由實際負責製造的團隊檢視。") : t("Robotics engineering for an ODM project is planned with manufacturing in mind from the first sketch. Our engineers design the robot control, communication, integrated joints and skeletal structure as modules, so the working prototype is built from parts that can later move into validation, pilot production and robot manufacturing on our own line.", "ODM 項目的機械人工程，由第一張草圖起已考慮製造需要。我們的工程師以模組方式設計機器人控制、通訊、一體化關節及骨架結構，讓可運作原型由日後可進入驗證、試產及自家生產線製造的零件組成。")}</p>
          <ul className="space-y-3 text-base">{[t("Robot control and communication systems", "機器人控制及通訊系統"), t("Integrated joint modules", "一體化關節模組"), t("Skeletal structure and frame engineering", "骨架結構及框架工程"), t("Prototype production, validation and pilot runs", "原型製作、驗證及試產"), t("Robot manufacturing on our own production line", "於自家生產線製造機械人")].map(item => <li key={item} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" /><span>{item}</span></li>)}</ul>
        </div>
      </Section>
      <Section title={oem ? t("AI robot production starts with engineering readiness.", "AI 機械人生產，先確認工程準備。") : t("From AI robot development to production.", "由 AI 機械人開發，走向生產。") }>
        <div className="grid gap-6 md:grid-cols-2">
          <div><h3 className="font-display text-2xl font-bold">{oem ? t("Review the hardware and software together", "一併檢視硬件及軟件") : t("Define the interaction before building it", "製作前，先定義互動需求")}</h3><p className="mt-3 text-base leading-relaxed text-muted-foreground">{oem ? t("AI robot production involves more than assembling mechanical parts. Your brief should identify the control and communication systems, required software functions and how the complete robot will be tested. Corporate Lab’s in-house capabilities include robot control, communication, integrated joints and skeletal structure, with embedded vision and natural-language voice assessed against the project requirements.", "AI 機械人生產不只是組裝機械零件。需求簡介應列明控制及通訊系統、所需軟件功能，以及整台機械人的測試方式。Corporate Lab 的自家能力涵蓋機器人控制、通訊、一體化關節及骨架結構，並按項目要求評估嵌入式視覺及自然語言語音。") : t("For a custom AI robot, define what it should see, hear and respond to, alongside its movement and operating environment. Our in-house AI software and robotics engineering are developed with the hardware, so the prototype can be evaluated against agreed functions rather than a broad promise of ‘AI’. Vision, voice and control features depend on the agreed project scope.", "訂製 AI 機械人時，除動作及使用環境外，亦應定義它需要看見、聽到及回應甚麼。我們的自家 AI 軟件及機械人工程與硬件同步開發，讓原型按雙方確認的功能評估，而非籠統承諾「AI」。視覺、語音及控制功能取決於確認的項目範圍。")}</p></div>
          <div><h3 className="font-display text-2xl font-bold">{oem ? t("Agree what the pilot run must prove", "確認試產需要驗證甚麼") : t("Separate prototype success from production readiness", "原型成功，不等於已可量產")}</h3><p className="mt-3 text-base leading-relaxed text-muted-foreground">{oem ? t("Before manufacturing, discuss assembly checks, functional testing, acceptance criteria and the expected first-run volume. The validation and pilot stages provide a place to resolve production questions before scaling. Certification needs should be identified for the intended market; the required work and any supporting evidence must be confirmed for your specific robot.", "製造前，應討論組裝檢查、功能測試、驗收標準及預期首批數量。驗證及試產階段讓團隊在擴大生產前處理投產問題。認證需要按目標市場界定；所需工作及相關佐證，須就你的機械人個別確認。") : t("A working prototype demonstrates the agreed concept. AI robot production also needs validation, tooling, assembly planning and quality control. We scope those later phases separately, so buyers can distinguish the first-prototype budget from pilot-run and production costs before deciding how to proceed.", "可運作原型展示雙方確認的概念。AI 機械人生產還需要驗證、模具、組裝規劃及品質控制。我們把後續階段另行界定，讓買家在決定下一步前，清楚區分首台原型預算、試產及生產成本。")}</p></div>
        </div>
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
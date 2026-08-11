import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { About, Education, Contact } from "@/components/site/sections";

const title = "公司｜关于元启创智 MetaXAI";
const description =
  "元启创智（MetaXAI）核心团队来自 NI，平均测试行业经验超 15 年，是 NI 公司 AI 领域战略合作伙伴，主营 MetaXTest 工业测试智能体，并推进 MetaEduAgent 教育辅助产品线。";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="公司"
        title="懂测试、懂 AI、可本地化落地的专业测试合作伙伴"
        lead="元启创智（MetaXAI）深耕工业测试领域，以 MetaXTest 为核心产品，将 AI 智能体技术与测试系统工程深度融合。"
      />
      
      <About />
      <Education />
      <Contact />

    </SiteLayout>
  );
}

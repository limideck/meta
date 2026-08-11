import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { TechArchitecture, TechStack } from "@/components/site/tech";
import { Capabilities, China, Contact } from "@/components/site/sections";

const title = "技术｜智能体平台架构与核心技术 · 元启创智 MetaXAI";
const description =
  "MetaXTest 技术架构：领域知识层贯穿、编排/能力/执行/底座四层结构、Harness 保障工程与本地化部署底座。";

export const Route = createFileRoute("/technology")({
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
  component: TechnologyPage,
});

function TechnologyPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="技术"
        title="自研测试专用智能体，测试全流程 AI 赋能"
        lead="不是把大模型接进测试软件，而是把测试专业知识、技能与安全边界做成一个完整系统。"
      />
      <Capabilities />
      <TechArchitecture />
      <TechStack />
      <China />
      <Contact />
    </SiteLayout>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Hero, PainPoints, HomeHighlights, Contact } from "@/components/site/sections";

const title = "MetaXTest｜元启创智 MetaXAI 工业测试 AI 智能体";
const description =
  "元启创智（MetaXAI）打造 MetaXTest：首个打通工业测试系统全流程的 AI 智能体，覆盖需求理解到报告生成七步 SOP，支持私有化部署与国产大模型。";

export const Route = createFileRoute("/")({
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
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <Hero />
      <PainPoints />
      <HomeHighlights />
      <Contact />
    </SiteLayout>
  );
}

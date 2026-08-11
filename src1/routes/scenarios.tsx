import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PainPoints, Scenarios, Contact } from "@/components/site/sections";

const title = "应用场景｜MetaXTest 工业测试智能体 · 元启创智 MetaXAI";
const description =
  "MetaXTest 四大应用场景：科研系统、实验室验证测试、产线量产测试、测试与检测报告，覆盖从需求理解到报告交付的完整测试链路。";

export const Route = createFileRoute("/scenarios")({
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
  component: ScenariosPage,
});

function ScenariosPage() {
  return (
    <SiteLayout>
      <Scenarios />
      <PainPoints />
      <Contact />
    </SiteLayout>
  );
}

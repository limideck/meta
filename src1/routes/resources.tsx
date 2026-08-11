import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Demos, Delivery, Contact } from "@/components/site/sections";

const title = "资源｜MetaXTest 实例演示与交付模式 · 元启创智 MetaXAI";
const description =
  "MetaXTest 实例演示：电机闭环控制、MOSFET IV 曲线、TestStand 序列生成与自动报告，并附三档交付模式说明。";

export const Route = createFileRoute("/resources")({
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
  component: ResourcesPage,
});

function ResourcesPage() {
  return (
    <SiteLayout>
      <Demos />
      <Delivery />
      <Contact />
    </SiteLayout>
  );
}

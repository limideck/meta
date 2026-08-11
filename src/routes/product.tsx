import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Product, Workflow, Contact } from "@/components/site/sections";
import { Button } from "@/components/ui/button";
import metaxtestLogo from "@/assets/metaxtest-logo.png";

const title = "MetaXTest 测试智能体｜元启创智 MetaXAI";
const description =
  "MetaXTest 是首个打通工业测试系统全流程的 AI 智能体：从需求理解到报告生成，四层核心能力支撑全流程自动化。";

export const Route = createFileRoute("/product")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/product" },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/product" }],
  }),
  component: ProductPage,
});

function ProductPage() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-gradient-hero pt-36 pb-20 lg:pt-44 lg:pb-24">
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <img
            src={metaxtestLogo}
            alt="MetaXTest 产品标志"
            className="animate-rise h-10 w-auto md:h-12"
          />
          <h1 className="animate-rise mt-8 max-w-4xl text-4xl leading-[1.12] font-semibold tracking-tight text-balance md:text-6xl">
            首个面向工业测试系统的
            <br />
            全流程&nbsp;<span className="text-gradient-brand">AI 智能体</span>
          </h1>
          <p className="animate-rise mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            从需求理解到报告生成，MetaXTest 把写代码、调 Bug、排报告交给智能体，让测试工程师专注测试任务本身。
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full px-7">
              <Link to="/contact">预约产品演示</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-foreground/15 px-7">
              <Link to="/technology">查看技术架构</Link>
            </Button>
          </div>
          <div className="rule-brand mt-12 h-1 w-28 rounded-full" />
        </div>
      </section>
      <Product />
      <Workflow />
      <Contact />
    </SiteLayout>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { Section } from "@/components/site/Section";

const title = "联系我们｜预约 MetaXTest 演示 · 元启创智 MetaXAI";
const description =
  "预约一次 MetaXTest 演示，我们将结合您的测试平台与 DUT，演示从一句话目标到专业报告的完整闭环。商务合作 contact@metaxai.com.cn。";

export const Route = createFileRoute("/contact")({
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
  component: ContactPage,
});

function ContactPage() {
  const cards = [
    {
      t: "商务合作",
      d: "产品演示、方案沟通、合作洽谈",
      mail: "contact@metaxai.com.cn",
    },
    {
      t: "技术咨询",
      d: "部署方案、平台适配、Skill 定制",
      mail: "support@metaxai.com.cn",
    },
  ];
  const steps = [
    { n: "01", t: "沟通测试场景", d: "了解您的 DUT、测试平台与当前流程瓶颈。" },
    { n: "02", t: "定制演示方案", d: "结合您的仪器平台准备针对性 Demo。" },
    { n: "03", t: "现场闭环演示", d: "从一句话目标到专业报告，完整跑通一次。" },
    { n: "04", t: "落地交付规划", d: "确定交付模式、部署方式与项目排期。" },
  ];

  return (
    <SiteLayout>
      <PageHero
        eyebrow="联系我们"
        title="让工程师专注测试任务本身"
        lead="告诉我们您的测试平台与 DUT，我们会准备一场针对性的 MetaXTest 演示。"
      />
      <Section eyebrow="联系方式" title="直接联系我们">
        <div className="grid gap-6 md:grid-cols-2">
          {cards.map((c) => (
            <a
              key={c.mail}
              href={`mailto:${c.mail}`}
              className="rounded-lg border border-border bg-background p-8 transition-shadow hover:shadow-lift lg:p-10"
            >
              <h3 className="text-2xl font-semibold">{c.t}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{c.d}</p>
              <p className="mt-6 font-display text-lg text-accent">{c.mail}</p>
            </a>
          ))}
        </div>
      </Section>
      <Section tone="surface" eyebrow="合作流程" title="从沟通到落地的四步">
        <div className="grid gap-px overflow-hidden rounded-lg bg-border md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.n} className="bg-background p-8">
              <span className="font-display text-sm font-semibold text-accent">{s.n}</span>
              <h3 className="mt-4 text-lg font-semibold">{s.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </Section>
    </SiteLayout>
  );
}

import { Section } from "@/components/site/Section";
import fourLayerDiagram from "@/assets/metaxtest-four-layer.png";

/* ---------------- 1. Platform architecture diagram ---------------- */

const layers = [
  {
    zh: "编排层",
    en: "AGENTS",
    d: "给目标即可，自主规划并编排测试 SOP。",
    sub: "覆盖测试 7 步 SOP",
    accent: "var(--brand-blue)",
  },
  {
    zh: "能力层",
    en: "SKILLS",
    d: "测试能力沉淀为可复用、可组合的 Skill。",
    sub: "一次开发 · 跨项目复用",
    accent: "var(--brand-teal)",
  },
  {
    zh: "执行层",
    en: "TOOLS",
    d: "驱动真实仪器完成采集、激励与数据落盘。",
    sub: "真正动得了手",
    accent: "var(--brand-amber)",
  },
  {
    zh: "底座层",
    en: "RUNTIME",
    d: "自研统一运行时，支撑上面三层稳定运转。",
    sub: "通用运行时 · 扩展点",
    accent: "var(--brand-violet)",
    solid: true,
  },
];

export function TechArchitecture() {
  return (
    <Section
      id="architecture"
      eyebrow="平台架构"
      title="智能体平台架构一图看懂"
      lead="领域知识贯穿每一层，Harness 工程对结果负责，四层结构共同跑在本地化部署底座之上。"
    >
      <div className="grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,3.4fr)_minmax(0,0.9fr)]">
        {/* Domain knowledge */}
        <aside className="flex flex-col justify-center rounded-3xl border border-border bg-surface p-7 text-center">
          <p className="text-[0.7rem] font-semibold tracking-[0.3em] text-muted-foreground">DOMAIN</p>
          <h3 className="mt-3 text-xl font-semibold">领域知识层</h3>
          <p className="mt-2 text-sm text-muted-foreground">专业的大脑</p>
          <div className="mx-auto mt-5 h-px w-10 bg-border" />
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            器件物理 · 测量方法
            <br />
            标准规范 · 安全禁忌
          </p>
          <p className="mt-6 text-xs font-semibold text-[var(--brand-blue)]">↳ 注入每一层</p>
        </aside>

        {/* Layers */}
        <div className="space-y-4">
          {layers.map((l) => (
            <div
              key={l.zh}
              className={`relative overflow-hidden rounded-2xl border p-6 lg:p-7 ${
                l.solid
                  ? "border-transparent text-primary-foreground"
                  : "border-border bg-background"
              }`}
              style={l.solid ? { background: `linear-gradient(100deg, var(--brand-blue), ${l.accent})` } : undefined}
            >
              {!l.solid && (
                <span
                  className="absolute inset-y-0 left-0 w-1.5"
                  style={{ background: l.accent }}
                  aria-hidden
                />
              )}
              <div className="grid gap-3 md:grid-cols-[10rem_1fr] md:items-center">
                <div>
                  <h3 className="text-xl font-semibold">{l.zh}</h3>
                  <p
                    className={`mt-1 font-display text-xs font-semibold tracking-[0.2em] ${
                      l.solid ? "text-primary-foreground/70" : ""
                    }`}
                    style={l.solid ? undefined : { color: l.accent }}
                  >
                    {l.en}
                  </p>
                </div>
                <div>
                  <p
                    className={`text-sm leading-relaxed ${
                      l.solid ? "text-primary-foreground/90" : "text-foreground/80"
                    }`}
                  >
                    {l.d}
                  </p>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      l.solid ? "text-primary-foreground/70" : "text-muted-foreground"
                    }`}
                  >
                    {l.sub}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Assurance */}
        <aside className="flex flex-col justify-center rounded-3xl border border-[var(--brand-coral)]/35 bg-[var(--brand-coral)]/[0.06] p-7 text-center">
          <p className="text-[0.7rem] font-semibold tracking-[0.3em] text-muted-foreground">ASSURANCE</p>
          <h3 className="mt-3 text-xl font-semibold text-[var(--brand-coral)]">Harness 工程</h3>
          <p className="mt-2 text-sm text-muted-foreground">对结果负责</p>
          <div className="mx-auto mt-5 h-px w-10 bg-border" />
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            输出验证 · 一致性校验
            <br />
            安全边界 · 人工确认
          </p>
          <p className="mt-6 text-xs font-semibold text-[var(--brand-coral)]">↳ 贯穿把关</p>
        </aside>
      </div>

      {/* Localized base */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-4 rounded-2xl bg-[var(--surface-deep)] px-8 py-6 text-primary-foreground">
        <span className="text-lg font-semibold">本地化部署底座</span>
        <div className="flex flex-wrap justify-center gap-3">
          {["私有化部署", "国产大模型适配", "数据不出厂"].map((t) => (
            <span
              key={t}
              className="rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-xs font-medium"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}


export function TechStack() {
  return (
    <Section
      tone="surface"
      eyebrow="体系架构图示"
      title="从测试硬件到用户终端的四层体系"
      lead="智能体不是浮在上层的助手，它向下连通仪器与采集硬件，向上承接工程师的目标输入。"
    >
      <div className="rounded-2xl border border-border bg-background p-4 md:p-6">
        <img
          src={fourLayerDiagram}
          alt="MetaXTest 四层体系架构：从测试硬件到用户终端"
          className="w-full rounded-xl"
          loading="lazy"
        />
      </div>
    </Section>
  );
}


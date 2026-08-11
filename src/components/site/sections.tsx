import { Link } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import demo01Hardware from "@/assets/demo01-hardware.png";
import demo02Hardware from "@/assets/demo02-hardware.png";
import demo03Teststand from "@/assets/demo03-teststand.png";
import demo04Report from "@/assets/demo04-report.png";

/* Accent rotation — tezign-style multi-color system on a blue lead */
const accents = [
  { text: "text-[var(--brand-blue)]", bg: "bg-[var(--brand-blue)]", soft: "bg-[var(--brand-blue)]/8" },
  { text: "text-[var(--brand-coral)]", bg: "bg-[var(--brand-coral)]", soft: "bg-[var(--brand-coral)]/10" },
  { text: "text-[var(--brand-violet)]", bg: "bg-[var(--brand-violet)]", soft: "bg-[var(--brand-violet)]/10" },
  { text: "text-[var(--brand-teal)]", bg: "bg-[var(--brand-teal)]", soft: "bg-[var(--brand-teal)]/12" },
];
const at = (i: number) => accents[i % accents.length];

/* ---------------- Hero ---------------- */

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-hero pt-40 pb-20 lg:pt-52 lg:pb-24">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="animate-rise mx-auto max-w-4xl text-center">
          <p className="eyebrow">MetaXAI · 元启创智</p>
          <h1 className="mt-8 text-[2.5rem] leading-[1.1] font-semibold tracking-tight text-balance md:text-6xl lg:text-[4.5rem]">
            元启创智是一家
            <br />
            <span className="text-gradient-brand">AI 赋能工业</span>
            的智能体公司
          </h1>

          <div className="mt-11 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="rounded-full px-8">
              <Link to="/contact">预约产品演示</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-foreground/15 px-8">
              <Link to="/product">了解 MetaXTest</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}



/* ---------------- Pain points ---------------- */

export function PainPoints() {
  const items = [
    {
      n: "01",
      t: "重复开发低效繁复",
      d: [
        "新 DUT 往往要重写测试配置、测试代码和流程，但开发工作本质类似",
        "版本迭代成本高，重复开发工作多，低效繁复",
        "开发与调试时间被反复消耗",
      ],
    },
    {
      n: "02",
      t: "专家经验难以规模化",
      d: [
        "软件开发、测试参数设置和异常诊断高度依赖资深工程师",
        "经验分散在个人实践中，难以维护和规模化",
        "新人学习周期长，人才稀缺",
      ],
    },
    {
      n: "03",
      t: "工具分散管理复杂",
      d: [
        "测试大纲、测试代码、数据分析和测试报告分布在不同工具和系统中",
        "数据传递依赖人工理解和操作",
        "工具和人工分散的复杂度，影响整体测试的效率和效能",
      ],
    },
    {
      n: "04",
      t: "数据处理维护繁琐",
      d: [
        "测试数据量大，数据和报表格式多，耗时且容易出错",
        "数据导入导出、格式转换、手动同步都靠人来做，对管理和维护要求高",
      ],
    },
  ];
  return (
    <Section
      id="challenge"
      tone="surface"
      eyebrow="行业痛点"
      title="工业测试系统的四大挑战"
      lead={`测试工程师的大量时间被"非核心"工作占用——写代码、调工具、排报告、找数据。`}
    >
      <div className="grid gap-5 lg:grid-cols-4">
        {items.map((i, idx) => (
          <div
            key={i.n}
            className="group relative overflow-hidden rounded-3xl border border-border bg-background p-7 transition-all hover:-translate-y-1 hover:shadow-lift lg:p-8"
          >
            <div className={`absolute inset-x-0 top-0 h-1 ${at(idx).bg}`} />
            <span className={`font-display text-3xl font-semibold ${at(idx).text}`}>{i.n}</span>
            <h3 className="mt-5 text-xl font-semibold lg:text-2xl">{i.t}</h3>
            <ul className="mt-4 space-y-2.5">
              {i.d.map((line) => (
                <li key={line} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                  <span className={`mt-2 size-1.5 shrink-0 rounded-full ${at(idx).bg}`} />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}


/* ---------------- Three stages ---------------- */

export function Stages() {
  const stages = [
    {
      year: "2024",
      t: "LLM 助手",
      s: "「AI 在旁边答疑」",
      p: ["对话式辅助，生成代码片段", "零散、无上下文、无编排", "能编译但不能上机"],
    },
    {
      year: "2025 – 2026",
      t: "嵌入式 AI 工具",
      s: "「AI 在工具里帮忙」",
      p: ["AI 嵌入专业软件与开发环境", "理解部分项目上下文", "跨工具仍需人工衔接"],
    },
    {
      year: "2026 +",
      t: "自主智能体编排",
      s: "「AI 编排流程，人做决策」",
      p: ["目标导向：给目标，自主规划", "自主调用仪器/工具，闭环反馈", "全流程编排，上下文不丢"],
      active: true,
    },
  ];
  return (
    <Section
      id="trend"
      eyebrow="技术发展路线"
      title="AI 赋能测试的三个阶段"
      lead={`需要的不是"更强的聊天机器人"，而是"能贯穿全流程、对结果负责的专业伙伴"。`}
    >
      <div className="grid gap-6 md:grid-cols-3">
        {stages.map((s, idx) => (
          <article
            key={s.year}
            className={`rounded-3xl border p-9 transition-all ${
              s.active
                ? "border-transparent bg-gradient-brand text-primary-foreground shadow-lift"
                : "border-border bg-background hover:-translate-y-1 hover:shadow-soft"
            }`}
          >
            <p
              className={`font-display text-xs font-semibold tracking-[0.2em] ${
                s.active ? "text-primary-foreground/75" : "text-muted-foreground"
              }`}
            >
              {s.year}
            </p>
            <h3 className="mt-5 text-2xl font-semibold">{s.t}</h3>
            <p className={`mt-2 text-sm ${s.active ? "text-primary-foreground/85" : at(idx).text}`}>
              {s.s}
            </p>
            <ul
              className={`mt-7 space-y-3 text-sm ${
                s.active ? "text-primary-foreground/80" : "text-muted-foreground"
              }`}
            >
              {s.p.map((x) => (
                <li key={x} className="flex gap-3">
                  <span
                    className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                      s.active ? "bg-primary-foreground/70" : at(idx).bg
                    }`}
                  />
                  {x}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Product ---------------- */

export function Product() {
  const points = [
    { n: "01", t: "测试专用自研底座", d: "为工业测试场景自研的智能体架构，内置测试领域知识与工程约束，不是通用模型的简单套壳。" },
    { n: "02", t: "测试全流程覆盖", d: "从需求理解、测试设计、程序开发、执行监控到报告生成，端到端覆盖测试七步 SOP。" },
    { n: "03", t: "可靠结果交付", d: "AI 生成 + Harness 验证 + 人工确认，输出可追溯、可判定、可交付的测试结果。" },
    { n: "04", t: "通用可扩展架构", d: "分层能力设计：大脑、手脚、中枢神经、免疫系统，可随新仪器、新 DUT 持续扩展。" },
    { n: "05", t: "国产大模型 + 私有化", d: "适配国产主流大模型，支持私有化部署，数据不出域，满足工业客户安全与合规要求。" },
    { n: "06", t: "本地化交付可落地", d: "深度适配 NI 等主流测试平台，具备本地实施与交付能力，真正跑进产线与实验室。" },
  ];
  const dot = [
    "bg-[var(--brand-teal-bright)]",
    "bg-[var(--brand-coral)]",
    "bg-[var(--brand-amber)]",
    "bg-[var(--brand-violet)]",
    "bg-[var(--brand-blue)]",
    "bg-[var(--brand-teal)]",
  ];
  return (
    <Section
      id="product"
      tone="deep"
      eyebrow="六大差异化价值"
      title="为什么工业测试团队选择 MetaXTest"
      lead="让工程师专注测试任务本身——把写代码、调 Bug、排报告交给智能体，把差异变成真正的交付力。"
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {points.map((p, idx) => (
          <div
            key={p.n}
            className="rounded-3xl border border-primary-foreground/12 bg-primary-foreground/[0.04] p-8 transition-colors hover:bg-primary-foreground/[0.08]"
          >
            <div className={`h-2 w-2 rounded-full ${dot[idx]}`} />
            <span className="mt-6 block font-display text-sm font-semibold text-primary-foreground/50">
              {p.n}
            </span>
            <h3 className="mt-2 text-lg font-semibold text-primary-foreground">{p.t}</h3>
            <p className="mt-3 text-sm leading-relaxed text-primary-foreground/65">{p.d}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Four capabilities ---------------- */

export function Capabilities() {
  const caps = [
    {
      role: "大脑",
      t: "测试专业知识封装",
      s: "专业的大脑",
      d: "把特定测量方式、方法背后的专业知识与行业经验封装进智能体，让 AI 像资深测试工程师一样懂边界、知道怎么测、哪些不能碰。",
    },
    {
      role: "手脚",
      t: "测试技能库 Skills",
      s: "专用的手脚",
      d: "可复用的测试技能与仪器调用沉淀为 Skills：读文档、调仪器、写代码、出报告，能真正动手做测试。",
    },
    {
      role: "中枢神经",
      t: "完整流程编排",
      s: "统筹的中枢神经",
      d: "理解测试系统流程，编排次序、按需调用技能、请人确认，跑通测试七步 SOP，上下文端到端不丢。",
    },
    {
      role: "免疫系统",
      t: "验证与安全 Harness",
      s: "可靠的免疫系统",
      d: "AI 负责生成，Harness 负责把关，人负责最终确认。输出验证、安全边界与可追溯记录贯穿全流程。",
    },
  ];
  return (
    <Section
      id="capability"
      tone="surface"
      eyebrow="四层核心能力"
      title="从「通用智能体」到「专业测试智能体」"
      lead="通用智能体只是底座；叠加四层测试能力，才从「能做事」走到「能交付测试」。"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {caps.map((c, idx) => (
          <article
            key={c.t}
            className="group relative overflow-hidden rounded-3xl border border-border bg-background p-9 transition-all hover:-translate-y-1 hover:shadow-lift lg:p-11"
          >
            <div className="rule-brand absolute inset-x-0 top-0 h-1 opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="flex items-center gap-3">
              <span
                className={`rounded-full ${at(idx).soft} px-3 py-1 text-xs font-semibold ${at(idx).text}`}
              >
                {c.role}
              </span>
              <span className="text-sm text-muted-foreground">{c.s}</span>
            </div>
            <h3 className="mt-6 text-2xl font-semibold">{c.t}</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{c.d}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- 7-step workflow ---------------- */

export function Workflow() {
  const steps = [
    { n: "01", t: "需求理解", pain: "逐页研读规格书，凭经验拆解，耗时易漏项", ai: "解析文档自动抽取需求、识别覆盖缺口" },
    { n: "02", t: "测试设计", pain: "人工学习仪器手册，跨 DUT 重复劳动", ai: "自动生成结构化用例与序列，覆盖多维指标" },
    { n: "03", t: "程序开发", pain: "手写 LabVIEW / Python，全流程编码依赖经验", ai: "依模板自动生成代码，人审阅确认，大幅提速" },
    { n: "04", t: "测试执行", pain: "人工盯测、手动记录，异常靠经验", ai: "自动化编排执行与监控，异常自动捕获" },
    { n: "05", t: "问题修复", pain: "全链路手工排查 Bug，连锁风险阻塞测试", ai: "辅助定位根因，硬件解耦降低连锁风险" },
    { n: "06", t: "数据分析", pain: "手工整理、套公式、判定，耗时易错", ai: "自动多维分析判定，结果可追溯、本地处理" },
    { n: "07", t: "报告生成", pain: "手工排版、复制表格，难追溯易错", ai: "一句话发起，模板匹配、高保真、一键交付" },
  ];
  return (
    <Section
      id="workflow"
      eyebrow="测试全流程"
      title="测试 7 步全流程：每一步都被 AI 重构"
      lead="从需求理解到报告生成，智能体在正确的时刻调用正确的技能，并在动硬件前主动停下来请人确认。"
    >
      <div className="overflow-hidden rounded-3xl border border-border">
        {steps.map((s, i) => (
          <div
            key={s.n}
            className={`grid gap-4 p-7 md:grid-cols-[auto_1fr_1fr] md:items-start md:gap-10 md:p-9 ${
              i % 2 ? "bg-surface" : "bg-background"
            }`}
          >
            <div className="flex items-center gap-4 md:w-48">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${at(i).soft} font-display text-sm font-semibold ${at(i).text}`}
              >
                {s.n}
              </span>
              <h3 className="text-lg font-semibold">{s.t}</h3>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              <span className="mr-2 font-medium text-foreground/70">传统痛点</span>
              {s.pain}
            </p>
            <p className="text-sm leading-relaxed text-foreground">
              <span className={`mr-2 font-medium ${at(i).text}`}>AI 赋能</span>
              {s.ai}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Scenarios ---------------- */

export function Scenarios() {
  const items = [
    {
      t: "科研系统",
      sub: "高校 / 科研院所",
      p: [
        "快速搭建基于 NI PXI 与 cDAQ 的科研测试环境",
        "新 DUT、新研究方法快速验证",
        "研究方法固化为可复用 Skills，应对人员流动",
      ],
    },
    {
      t: "实验室验证测试",
      sub: "研发实验室 / 型式试验",
      p: ["从需求到执行全流程自动化", "标准化报告、数据可追溯", "同平台支持多品类验证与快速扩展"],
    },
    {
      t: "产线量产测试",
      sub: "生产线终端 / 过程检验",
      p: ["AI 生成自动化测试序列，减少产线程序开发时间", "支持快速换型，减少停机时间"],
    },
    {
      t: "测试与检测报告",
      sub: "第三方检测 / 认证机构",
      p: ["精确生成工业报告模板", "原始测量到报告全链路可追溯", "PDF / Excel / HTML 多格式交付"],
    },
  ];
  return (
    <Section
      id="scenarios"
      tone="surface"
      eyebrow="场景概览"
      title="从科研到量产，覆盖测试全链路"
      lead="四类组织、四种测试目标，对应四套开箱可用的智能体工作方式。"
    >
      <div className="grid gap-6 md:grid-cols-2">
        {items.map((s, idx) => (
          <article
            key={s.t}
            className="relative overflow-hidden rounded-3xl border border-border bg-background p-9 transition-all hover:-translate-y-1 hover:shadow-lift lg:p-11"
          >
            <div className={`absolute top-0 right-0 h-28 w-28 rounded-bl-[6rem] ${at(idx).soft}`} />
            <h3 className="relative text-2xl font-semibold">{s.t}</h3>
            <p className={`relative mt-2 text-sm font-medium ${at(idx).text}`}>{s.sub}</p>
            <ul className="relative mt-7 space-y-3 text-sm text-muted-foreground">
              {s.p.map((x) => (
                <li key={x} className="flex gap-3">
                  <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${at(idx).bg}`} />
                  {x}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Demos ---------------- */

export function Demos() {
  const demos: {
    id: string;
    t: string;
    q: string;
    steps?: string[];
    flow?: { nodes: string[]; outcome?: string };
    d: string;
    img?: string;
    imgAlt?: string;
  }[] = [
    {
      id: "Demo 01",
      t: "科研系统快速原型数采验证与信号分析",
      q: "传统痛点：通道物理与调理配置繁琐、采集程序编写耗时、测试工程师编写算法门槛高。",
      flow: {
        nodes: ["自然语言目标", "自动配置硬件", "自动采集信号", "生成信号处理算法"],
        outcome: "验证数据采集系统原型",
      },
      d: "自动辨识硬件通道属性，免去底层 DAQmx 繁杂配置\n自动提取原始物理波形特征，自主生成信号调理算法与转速输出算法\n一句话口令自主跑通“物理采样 ➔ 算法处理 ➔ 闭环调速”完整链路",
      img: demo01Hardware,
      imgAlt: "科研系统快速原型数采验证：NI-9401 PWM 与 NI-9361 编码器硬件",
    },
    {
      id: "Demo 02",
      t: "测试用例生成：自动生成 MOSFET IV 曲线测试",
      q: "传统痛点：测试扫描流程设计复杂 · 参数不当测试极易烧毁核心器件与精密夹具 · 工艺数据面需要高度保密。",
      flow: {
        nodes: ["智能体接收输入", "生成嵌套扫描用例", "写入安全边界", "双 SMU 自动执行"],
        outcome: "输出 IV 曲线",
      },
      d: "深度理解半导体电学禁忌，自动展开 VGS×VDS 嵌套参数自建测试文件；\n把器件额定值与夹具上限写入安全边界，毫秒级监控电流并瞬间熔断；\n基于本地 GPU 离线运行大模型 (DeepSeek)，核心工艺数据 100% 本地流转。",
      img: demo02Hardware,
      imgAlt: "MOSFET IV 曲线测试 Demo 硬件：NI PXI 测试平台与 MOSFET SMU PIV 夹具",
    },
    {
      id: "Demo 03",
      t: "TestStand 序列生成：ECU 参考电压检测",
      q: "传统痛点：TestStand .seq 序列开发门槛高 · 物理 Pinmap 系统梳理痛苦 · 异常中止时通道状态易失控",
      flow: {
        nodes: ["理解测试需求", "识别仪器资源/pinmap", "TestStand 序列自动生成", "Setup/Cleanup"],
      },
      d: "从测试说明中自动识别测试需求、Pinmap 通道定义与限值边界\n自动调用仪器驱动代码并无缝生成序列，测试步骤通过 代码模块 调用\n自动注入 上电和断电 强制保护，不论测试 Pass、Fail 还是中断强制复位安全态",
      img: demo03Teststand,
      imgAlt: "TestStand 序列生成 Demo：自动生成的 Sensor5VREF_CHK 测试序列",
    },
    {
      id: "Demo 04",
      t: "报告生成：生成可交付的专业测试报告",
      q: "传统痛点：多源测量数据人工排版复制效率低、易出错 · 通用大模型易产生幻觉· 输出需严格匹配格式 · 多种形式输出",
      flow: {
        nodes: ["一句话发起", "解析并匹配模板", "自动校验修复", "一键交付"],
      },
      d: "高保真还原工业模板，对复杂表格进行精确处理，支持一键多格式合规交付\n数据通路直联真实物理测量库，确保原始测量到判定结论全链路可审计\n一句话发起报告任务，自动校验判定限值异常点，即时高亮标红并辅助根因分析",
      img: demo04Report,
      imgAlt: "专业测试报告生成 Demo：可交付 Word 文档，排版继承企业模板",
    },
  ];
  return (
    <Section
      id="demos"
      eyebrow="现场实证"
      title="实例演示"
      lead="从一句话目标到可追溯报告，每个 Demo 都跑在真实平台与真实 DUT 上。"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {demos.map((d, idx) => {
          const flow = d.flow;
          return (
          <article
            key={d.id}
            className="flex flex-col rounded-3xl border border-border bg-card p-9 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift lg:p-11"
          >
            <span
              className={`inline-flex w-fit rounded-full ${at(idx).soft} px-3 py-1 font-display text-xs font-semibold tracking-widest ${at(idx).text}`}
            >
              {d.id}
            </span>
            <h3 className="mt-5 text-2xl font-semibold">{d.t}</h3>
            <p
              className={`mt-6 rounded-2xl bg-surface px-5 py-4 text-sm leading-relaxed text-foreground/80 italic`}
            >
              「{d.q}」
            </p>
            {flow ? (
              <div className="mt-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-3">
                  {flow.nodes.map((node, i) => (
                    <div key={node} className="flex items-center gap-3">
                      <span className="rounded-xl border-2 border-border bg-background px-4 py-2 text-sm font-semibold text-foreground shadow-sm">
                        {node}
                      </span>
                      {i < flow.nodes.length - 1 ? (
                        <span className="text-lg leading-none text-[var(--brand-teal)]">→</span>
                      ) : flow.outcome ? (
                        <>
                          <span className="text-lg leading-none text-[var(--brand-teal)]">→</span>
                          <span className="rounded-xl border-2 border-border bg-background px-4 py-2 text-sm font-semibold text-foreground shadow-sm">
                            {flow.outcome}
                          </span>
                        </>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            ) : (

              <div className="mt-6 flex flex-wrap gap-2">
                {d.steps?.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>
            )}
            <p className="mt-6 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{d.d}</p>
            {d.img ? (
              <img
                src={d.img}
                alt={d.imgAlt ?? d.t}
                loading="lazy"
                className="mt-6 w-full rounded-2xl border border-border bg-surface object-contain p-2"
              />
            ) : null}
          </article>
        );
        })}
      </div>
    </Section>
  );
}

/* ---------------- Localization ---------------- */

export function China() {
  const items = [
    { t: "数据安全合规", d: "测试数据含 DUT 设计参数、良率、缺陷模式，属核心机密。", tag: "本地化部署要求" },
    { t: "软件与大模型本土化", d: "适配 DeepSeek、通义千问等国产大模型与信创生态。", tag: "支持国内大模型" },
    { t: "可落地要求高", d: "只交付标准软件容易停在 Demo，客户需要真正跑起来的系统。", tag: "项目可落地交付" },
  ];
  const tagColor = [
    "text-[var(--brand-teal-bright)]",
    "text-[var(--brand-coral)]",
    "text-[var(--brand-amber)]",
    "text-[var(--brand-violet)]",
  ];
  return (
    <Section
      id="china"
      tone="deep"
      eyebrow="中国的独特命题"
      title="面向中国工业测试系统的本地化答案"
      lead="三个独特挑战决定了本地化的必要性——这也是 MetaXTest 从架构起点就在解决的问题。"
    >
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((i, idx) => (
          <div
            key={i.t}
            className="rounded-3xl border border-primary-foreground/12 bg-primary-foreground/[0.04] p-8"
          >
            <h3 className="text-lg font-semibold text-primary-foreground">{i.t}</h3>
            <p className="mt-3 text-sm leading-relaxed text-primary-foreground/65">{i.d}</p>
            <p className={`mt-6 text-xs font-semibold tracking-wide ${tagColor[idx]}`}>{i.tag}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Delivery ---------------- */

export function Delivery() {
  const modes = [
    {
      t: "纯软件交付",
      s: "智能体软件",
      d: "智能体部署端软件 + 授权 License",
      fit: "适用：客户已有 NI 硬件平台，仅需 AI 智能体层",
    },
    {
      t: "开箱即用",
      s: "软硬件一体系统",
      d: "智能体软件 + NI 硬件平台预装",
      fit: "适用：希望最小成本快速验证完整测试闭环的团队",
      featured: true,
    },
    {
      t: "深度定制",
      s: "复杂系统定制交付",
      d: "智能体软件 + NI 硬件 + 定制 Skill/Tool + 现场部署",
      fit: "适用：大规模量产与复杂 DUT，深度融入客户工艺",
    },
  ];
  return (
    <Section
      id="delivery"
      tone="surface"
      eyebrow="交付模式"
      title="三档交付模式"
      lead="交付调试后的专用测试智能体，包含部署端运行环境与 License，本地化团队负责项目落地。"
    >
      <div className="grid gap-6 md:grid-cols-3">
        {modes.map((m, idx) => (
          <article
            key={m.t}
            className={`relative rounded-3xl p-9 lg:p-11 ${
              m.featured
                ? "bg-gradient-brand text-primary-foreground shadow-lift"
                : "border border-border bg-background"
            }`}
          >
            {m.featured && (
              <span className="absolute top-6 right-6 rounded-full bg-primary-foreground/15 px-3 py-1 text-xs font-semibold">
                推荐
              </span>
            )}
            <p
              className={`text-sm font-medium ${m.featured ? "text-primary-foreground/80" : at(idx).text}`}
            >
              {m.s}
            </p>
            <h3 className="mt-3 text-2xl font-semibold">{m.t}</h3>
            <p
              className={`mt-7 text-sm leading-relaxed ${
                m.featured ? "text-primary-foreground/90" : "text-foreground/80"
              }`}
            >
              {m.d}
            </p>
            <p
              className={`mt-4 text-sm ${
                m.featured ? "text-primary-foreground/70" : "text-muted-foreground"
              }`}
            >
              {m.fit}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- About + Education ---------------- */

export function About() {
  const items = [
    { n: "01", t: "专注 AI 赋能测试", d: "核心测试团队来自 NI，平均测试行业经验超过 15 年。" },
    { n: "02", t: "工业 AI Agent 架构", d: "面向工业场景设计智能体系统，懂测试流程、懂仪器驱动、懂安全边界。" },
    { n: "03", t: "NI 战略合作伙伴", d: "NI 公司 AI 领域战略合作伙伴，提升测试系统开发与升级效能。" },
    { n: "04", t: "本土场景落地", d: "私有化部署、适配国产大模型，本地化交付团队负责项目落地。" },
  ];
  return (
    <Section
      id="about"
      eyebrow="我们是谁"
      title="元启创智的核心能力"
      lead="团队、架构、生态与落地能力，共同支撑 MetaXTest 在真实产线与实验室里跑起来。"
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {items.map((i, idx) => (
          <div key={i.n} className="rounded-3xl border border-border bg-background p-8">
            <div className={`h-1 w-10 rounded-full ${at(idx).bg}`} />
            <span className="mt-6 block font-display text-sm font-semibold text-muted-foreground">
              {i.n}
            </span>
            <h3 className="mt-2 text-lg font-semibold">{i.t}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{i.d}</p>
          </div>
        ))}
      </div>

    </Section>
  );
}

/* ---------------- Education (auxiliary line, shown on company page) ---------------- */

export function Education() {
  const items = [
    {
      n: "01",
      t: "用 AI 做工程",
      d: "学生不再只把 AI 当搜索引擎，而是直接用它驱动真实仪器、完成实验与测试任务。",
    },
    {
      n: "02",
      t: "真实实验场景",
      d: "基于与工业测试同源的硬件平台与智能体 Skills，让课堂实验贴近产业现场。",
    },
    {
      n: "03",
      t: "课程自动生成",
      d: "AI 根据教学目标与实验设备，自动规划实验流程、生成测试用例与指导内容。",
    },
    {
      n: "04",
      t: "能力可评估",
      d: "实验过程、数据采集、代码与报告全程留痕，支持过程性评价与能力成长追踪。",
    },
  ];
  return (
    <Section
      id="education"
      tone="surface"
      eyebrow="工程教育"
      title="同样的 AI Agent 能力赋能工程教育"
      lead="让学生从「用 AI 学知识」走到「用 AI 做工程」，把真实实验、真实数据、真实工程能力带回课堂。"
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {items.map((i, idx) => (
          <div key={i.n} className="rounded-3xl border border-border bg-background p-8">
            <div className={`h-1 w-10 rounded-full ${at(idx).bg}`} />
            <span className="mt-6 block font-display text-sm font-semibold text-muted-foreground">
              {i.n}
            </span>
            <h3 className="mt-2 text-lg font-semibold">{i.t}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{i.d}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- CTA ---------------- */

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-background pb-24 lg:pb-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-brand px-8 py-16 lg:px-16 lg:py-24">
          <div className="grid items-end gap-10 lg:grid-cols-[1.3fr_auto]">
            <div>
              <p className="inline-flex rounded-full bg-primary-foreground/15 px-3 py-1.5 text-xs font-semibold tracking-widest text-primary-foreground">
                开始合作
              </p>
              <h2 className="mt-6 max-w-2xl text-3xl leading-tight font-semibold text-balance text-primary-foreground md:text-5xl">
                让工程师专注测试任务本身
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/80">
                预约一次 MetaXTest 演示，我们将结合您的测试平台与 DUT，演示从一句话目标到专业报告的完整闭环。
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-primary-foreground px-7 text-primary hover:bg-primary-foreground/90"
              >
                <Link to="/contact">预约演示</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-primary-foreground/40 bg-transparent px-7 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <a href="mailto:support@metaxai.com.cn">技术咨询</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Home highlights (teasers to sub pages) ---------------- */

export function HomeHighlights() {
  const cards = [
    {
      to: "/product" as const,
      eyebrow: "产品",
      t: "MetaXTest 测试智能体",
      d: "四层核心能力叠加通用智能体底座，覆盖测试 7 步 SOP，从需求理解到报告生成全流程自动化。",
    },
    {
      to: "/technology" as const,
      eyebrow: "技术",
      t: "智能体编排与本地化架构",
      d: "从 LLM 助手到自主智能体编排，测试七步 SOP 编排机制与私有化、国产大模型适配的技术路径。",
    },
    {
      to: "/scenarios" as const,
      eyebrow: "应用场景",
      t: "四大应用场景",
      d: "科研系统、实验室验证测试、产线量产测试、测试与检测报告，覆盖测试全链路的真实落地场景。",
    },
    {
      to: "/resources" as const,
      eyebrow: "资源",
      t: "实例演示与交付模式",
      d: "四个真实上机 Demo 与三档交付模式，直观看到智能体如何跑通一次完整测试。",
    },
  ];
  return (
    <Section
      tone="surface"
      eyebrow="我们做什么"
      title="以AI 智能体重构测试全流程 让工程师专注测试任务本身"
      lead=""
    >

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {cards.map((c, idx) => (
          <Link
            key={c.to}
            to={c.to}
            className="group relative overflow-hidden rounded-3xl border border-border bg-background p-9 transition-all hover:-translate-y-1 hover:shadow-lift"
          >
            <div className={`absolute inset-x-0 top-0 h-1 ${at(idx).bg}`} />
            <p className={`text-xs font-semibold tracking-[0.2em] ${at(idx).text}`}>{c.eyebrow}</p>
            <h3 className="mt-5 text-2xl font-semibold">{c.t}</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{c.d}</p>
            <span
              className={`mt-8 inline-flex items-center gap-2 text-sm font-medium ${at(idx).text}`}
            >
              了解更多
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </span>
          </Link>
        ))}
      </div>
    </Section>
  );
}

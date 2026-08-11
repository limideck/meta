import { Link } from "@tanstack/react-router";
import logo from "@/assets/metaxai-logo.png";
import productLogo from "@/assets/metaxtest-logo.png";

const columns = [
  {
    title: "产品与技术",
    items: [
      { to: "/product", label: "MetaXTest 测试智能体" },
      { to: "/technology", label: "技术与编排架构" },
      { to: "/resources", label: "Demo 与交付模式" },
    ],
  },
  {
    title: "公司介绍",
    items: [
      { to: "/about", label: "关于元启创智" },
      { to: "/about", label: "工程教育" },
      { to: "/contact", label: "联系我们" },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex flex-wrap items-center gap-4">
              <img src={logo} alt="元启创智 MetaXAI 标志" className="h-10 w-auto" />
              <span className="h-7 w-px bg-border" />
              <img src={productLogo} alt="MetaXTest 标志" className="h-6 w-auto" />
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              元启创智（MetaXAI）专注 AI 赋能工业测试，核心产品 MetaXTest 打通测试系统全流程，支持私有化部署与国产大模型适配。
            </p>
            <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
              <li>商务合作：contact@metaxai.com.cn</li>
              <li>技术咨询：support@metaxai.com.cn</li>
            </ul>
          </div>
          {columns.map((c) => (
            <div key={c.title}>
              <h3 className="text-sm font-semibold text-foreground">{c.title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                {c.items.map((i) => (
                  <li key={i.label}>
                    <Link to={i.to} className="transition-colors hover:text-accent">
                      {i.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} 元启创智 MetaXAI. 保留所有权利。</span>
          <span>私有化部署 · 数据不出厂 · 适配国产大模型</span>
        </div>
      </div>
    </footer>
  );
}

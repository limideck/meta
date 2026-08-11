import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import logo from "@/assets/metaxai-logo.png";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/product", label: "产品" },
  { to: "/technology", label: "技术" },
  { to: "/scenarios", label: "应用场景" },
  { to: "/resources", label: "资源" },
  { to: "/about", label: "公司" },
] as const;

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border bg-background/80 shadow-soft backdrop-blur-xl"
          : "border-b border-transparent bg-background/40 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex h-28 max-w-7xl items-center justify-between px-6 py-3 lg:px-10">
        <Link to="/" className="flex items-center">
          <img src={logo} alt="元启创智 MetaXAI 标志" className="h-20 w-auto" />
        </Link>


        <div className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="relative py-2 text-[0.95rem] font-medium text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button asChild size="lg" className="hidden rounded-full px-6 sm:inline-flex">
            <Link to="/contact">预约演示</Link>
          </Button>

          <button
            aria-label="打开菜单"
            className="rounded-full border border-border p-3 lg:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="block h-px w-5 bg-foreground" />
            <span className="mt-1.5 block h-px w-5 bg-foreground" />
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border bg-background px-6 pb-6 lg:hidden">
          {[...links, { to: "/contact", label: "联系我们" } as const].map((l) => (
            <Link
              key={l.label}
              to={l.to}
              onClick={() => setOpen(false)}
              className="block border-b border-border py-4 text-sm font-medium last:border-0"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

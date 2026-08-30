import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { normalizeLocale, PUBLIC_TOOLS } from "@/lib/tools";

export function generateStaticParams() {
  return [{ locale: "zh" }, { locale: "en" }];
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  if (!["zh", "en"].includes(localeParam)) notFound();
  const locale = normalizeLocale(localeParam);
  const copy = locale === "zh"
    ? { eyebrow: "TOOLKK · OPEN WIDGETS", title: "把小工具，做得简单而可靠。", intro: "第一阶段开放的工具全部在浏览器本地运行，不需要账户，也不会上传你的输入。", tools: "开放工具", source: "源码包含在当前仓库", language: "English" }
    : { eyebrow: "TOOLKK · OPEN WIDGETS", title: "Small tools, built simply and reliably.", intro: "Every tool in this first release runs locally in your browser. No account, no input uploads.", tools: "Open tools", source: "Source included in this repository", language: "中文" };

  return (
    <main id="main-content" lang={locale === "zh" ? "zh-CN" : "en"} className="mx-auto min-h-dvh w-full max-w-6xl px-5 py-8 sm:px-8 lg:py-14">
      <header className="flex items-center justify-between border-b border-border pb-5">
        <a href={`/${locale}`} className="inline-flex min-h-11 items-center gap-3 rounded-lg pr-3 font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <span className="grid size-9 place-items-center rounded-lg bg-primary font-mono text-sm font-black text-primary-foreground">TK</span>
          ToolKK Open
        </a>
        <a href={`/${locale === "zh" ? "en" : "zh"}`} className="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {copy.language}
        </a>
      </header>

      <section className="grid gap-10 py-16 md:grid-cols-[1.35fr_0.65fr] md:items-end lg:py-24">
        <div>
          <p className="mb-5 font-mono text-xs font-bold tracking-[0.22em] text-primary">{copy.eyebrow}</p>
          <h1 className="max-w-4xl text-4xl font-bold leading-[1.06] tracking-[-0.045em] sm:text-6xl lg:text-7xl">{copy.title}</h1>
        </div>
        <p className="max-w-md text-base leading-7 text-muted-foreground md:pb-1">{copy.intro}</p>
      </section>

      <section aria-labelledby="tools-heading">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <div className="mb-3 h-px w-12 bg-primary" />
            <h2 id="tools-heading" className="text-2xl font-semibold tracking-tight">{copy.tools}</h2>
          </div>
          <span className="font-mono text-sm text-muted-foreground">{String(PUBLIC_TOOLS.length).padStart(2, "0")}</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PUBLIC_TOOLS.map((tool, index) => (
            <a
              key={tool.slug}
              href={`/${locale}/tools/${tool.slug}`}
              className="group flex min-h-48 flex-col rounded-2xl border border-border bg-card/80 p-5 transition-[border-color,background-color] duration-200 hover:border-primary hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                <ArrowUpRight className="size-5 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden="true" />
              </div>
              <div className="mt-auto">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">{tool.category[locale]}</p>
                <h3 className="text-xl font-semibold tracking-tight">{tool.title[locale]}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{tool.description[locale]}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <footer className="mt-16 flex flex-col gap-4 border-t border-border py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>Apache-2.0 · ToolKK contributors</p>
        <p>{copy.source}</p>
      </footer>
    </main>
  );
}

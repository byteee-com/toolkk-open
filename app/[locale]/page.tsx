import { ArrowUpRight, Check, FileCode2, Scale } from "lucide-react";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { REPOSITORY_URL, SITE_COPY, SUPPORTED_LOCALES, isSupportedLocale, localeToLanguageTag } from "@/lib/site";
import { normalizeLocale, PUBLIC_TOOLS } from "@/lib/tools";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  if (!isSupportedLocale(localeParam)) notFound();
  const locale = normalizeLocale(localeParam);
  const copy = SITE_COPY[locale];

  return (
    <div lang={localeToLanguageTag(locale)} className="brand-wash min-h-dvh">
      <SiteHeader locale={locale} />
      <main id="main-content" className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-8">
        <section className="grid gap-8 py-16 md:grid-cols-[1.35fr_0.65fr] md:items-end lg:py-24">
          <div>
            <p className="mb-5 font-mono text-xs font-bold tracking-[0.22em] text-primary">{copy.eyebrow}</p>
            <h1 className="max-w-4xl text-4xl font-bold leading-[1.08] tracking-[-0.045em] sm:text-6xl lg:text-7xl">{copy.title}</h1>
          </div>
          <p className="max-w-md text-base leading-7 text-muted-foreground md:pb-1">{copy.intro}</p>
        </section>

        <section id="tools" aria-labelledby="tools-heading" className="scroll-mt-24">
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
              className="group flex min-h-48 flex-col rounded-2xl border border-border bg-card/90 p-5 shadow-sm transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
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

        <section id="about" className="scroll-mt-24 py-20" aria-labelledby="about-heading">
          <p className="mb-3 text-sm font-semibold text-primary">{copy.about.label}</p>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div>
              <h2 id="about-heading" className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">{copy.about.title}</h2>
              <p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground">{copy.about.body}</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <Scale className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-5 text-lg font-semibold">{copy.copyright.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{copy.copyright.body}</p>
            </div>
          </div>
        </section>

        <section id="contributing" className="scroll-mt-24 rounded-3xl border border-primary/15 bg-primary/[0.045] p-6 sm:p-8 lg:p-10" aria-labelledby="contributing-heading">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <FileCode2 className="size-7 text-primary" aria-hidden="true" />
              <p className="mt-5 text-sm font-semibold text-primary">{copy.contributing.label}</p>
              <h2 id="contributing-heading" className="mt-2 text-3xl font-semibold tracking-tight">{copy.contributing.title}</h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{copy.contributing.intro}</p>
            </div>
            <div>
              <ul className="space-y-4">
                {copy.contributing.rules.map((rule) => (
                  <li key={rule} className="flex gap-3 text-sm leading-7 text-foreground/90">
                    <span className="mt-1.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><Check className="size-3" aria-hidden="true" /></span>
                    {rule}
                  </li>
                ))}
              </ul>
              <a href={`${REPOSITORY_URL}/blob/main/CONTRIBUTING.md`} target="_blank" rel="noreferrer" className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                {copy.contributing.document}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}

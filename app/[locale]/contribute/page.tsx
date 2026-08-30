import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  GitFork,
  Github,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  REPOSITORY_URL,
  SITE_COPY,
  SUPPORTED_LOCALES,
  getMainSiteUrl,
  isSupportedLocale,
  localeToLanguageTag,
} from "@/lib/site";
import { normalizeLocale } from "@/lib/tools";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: localeParam } = await params;
  if (!isSupportedLocale(localeParam)) return {};
  const locale = normalizeLocale(localeParam);
  const copy = SITE_COPY[locale];
  return {
    title: `${copy.nav.contributing} · ${copy.brand} ${copy.editionBadge}`,
    description: copy.contribute.intro,
  };
}

export default async function ContributePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  if (!isSupportedLocale(localeParam)) notFound();
  const locale = normalizeLocale(localeParam);
  const copy = SITE_COPY[locale];
  const contribute = copy.contribute;
  const mainToolsUrl = getMainSiteUrl(locale, "/tools");

  return (
    <div lang={localeToLanguageTag(locale)} className="brand-wash min-h-dvh overflow-x-hidden">
      <SiteHeader locale={locale} current="contribute" />
      <main id="main-content">
        <section className="mx-auto grid w-full max-w-7xl gap-10 px-4 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1.05fr_0.75fr] lg:items-center lg:gap-16" aria-labelledby="contribute-title">
          <div className="animate-page-in">
            <p className="mb-6 font-mono text-xs font-bold tracking-[0.26em] text-primary">{contribute.eyebrow}</p>
            <h1 id="contribute-title" className="max-w-4xl text-balance text-4xl font-bold leading-[1.08] tracking-[-0.05em] sm:text-6xl">
              {contribute.title}
            </h1>
            <p className="mt-7 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">{contribute.intro}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={`${REPOSITORY_URL}/fork`} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[0_14px_36px_rgba(90,68,253,0.22)] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                <GitFork className="size-4" aria-hidden="true" />{contribute.forkAction}
              </a>
              <a href={`${REPOSITORY_URL}/blob/main/CONTRIBUTING.md`} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-background/80 px-6 text-sm font-semibold shadow-sm transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                {contribute.guideAction}<ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside className="animate-page-in-delayed rounded-3xl border border-primary/15 bg-card/90 p-7 shadow-[0_24px_70px_rgba(45,55,100,0.12)] sm:p-9">
            <span className="grid size-12 place-items-center rounded-2xl bg-primary/[0.09] text-primary"><Search className="size-6" strokeWidth={1.7} aria-hidden="true" /></span>
            <p className="mt-7 text-sm font-semibold text-primary">{contribute.firstLabel}</p>
            <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.03em]">{contribute.firstTitle}</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">{contribute.firstBody}</p>
            <a href={mainToolsUrl} target="_blank" rel="noreferrer" className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {contribute.mainToolsAction}<ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </aside>
        </section>

        <section className="border-y border-border/70 bg-card/55" aria-labelledby="flow-title">
          <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-8 sm:py-24">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-primary">{contribute.flowLabel}</p>
              <h2 id="flow-title" className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">{contribute.flowTitle}</h2>
              <p className="mt-5 text-base leading-8 text-muted-foreground">{contribute.flowIntro}</p>
            </div>

            <ol className="mt-12 grid gap-4 lg:grid-cols-2">
              {contribute.workflow.map((step, index) => {
                const stepHref = index === 0 ? mainToolsUrl : index === 1 ? `${REPOSITORY_URL}/fork` : undefined;
                const stepAction = index === 0 ? contribute.mainToolsAction : contribute.forkAction;

                return (
                  <li
                    key={step.title}
                    className={`${index === contribute.workflow.length - 1 ? "lg:col-span-2" : ""} relative grid gap-5 rounded-2xl border border-border/80 bg-background/90 p-6 shadow-sm sm:grid-cols-[3.5rem_1fr] sm:p-7 ${stepHref ? "group cursor-pointer transition-[transform,border-color,box-shadow,background-color] duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-background hover:shadow-[0_16px_38px_rgba(90,68,253,0.1)]" : ""}`}
                  >
                    {stepHref && (
                      <a
                        href={stepHref}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${stepAction}: ${step.title}`}
                        className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                      >
                        <span className="sr-only">{stepAction}</span>
                      </a>
                    )}
                    <span className="grid size-12 place-items-center rounded-xl bg-primary text-sm font-bold text-primary-foreground">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="flex items-center gap-2 text-lg font-semibold tracking-tight">
                        {step.title}
                        {stepHref && <ArrowUpRight className="size-4 text-primary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />}
                      </h3>
                      <p className="mt-2 max-w-3xl text-sm leading-7 text-muted-foreground">{step.body}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-8 sm:py-28" aria-labelledby="rules-title">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-primary">{contribute.rulesLabel}</p>
            <h2 id="rules-title" className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">{contribute.rulesTitle}</h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground">{contribute.rulesIntro}</p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-[1.12fr_0.88fr]">
            <article className="rounded-3xl border border-border bg-card/90 p-7 shadow-sm sm:p-9">
              <ShieldCheck className="size-7 text-primary" strokeWidth={1.7} aria-hidden="true" />
              <ul className="mt-7 grid gap-x-7 gap-y-5 sm:grid-cols-2">
                {contribute.rules.map((rule) => (
                  <li key={rule} className="flex gap-3 text-sm leading-7 text-foreground/90">
                    <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><Check className="size-3" aria-hidden="true" /></span>
                    {rule}
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-3xl border border-primary/15 bg-primary/[0.06] p-7 sm:p-9">
              <Code2 className="size-7 text-primary" strokeWidth={1.7} aria-hidden="true" />
              <h3 className="mt-7 text-2xl font-semibold tracking-tight">{contribute.prTitle}</h3>
              <ul className="mt-6 space-y-4">
                {contribute.prItems.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-7 text-muted-foreground">
                    <span className="mt-[0.65rem] size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <article className="mt-5 grid gap-8 rounded-3xl border border-primary/15 bg-[linear-gradient(135deg,color-mix(in_oklab,var(--primary)_9%,var(--card)),var(--card))] p-7 shadow-sm sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <Sparkles className="size-7 text-primary" strokeWidth={1.7} aria-hidden="true" />
              <h3 className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl">{contribute.inclusionTitle}</h3>
              <p className="mt-4 max-w-4xl text-sm leading-8 text-muted-foreground">{contribute.inclusionBody}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a href={REPOSITORY_URL} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <Github className="size-4" aria-hidden="true" />{contribute.repositoryAction}
              </a>
              <Link href={`/${locale}/project`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-background/75 px-5 text-sm font-semibold transition-colors hover:border-primary/40 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {contribute.projectAction}<ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  ExternalLink,
  Github,
  Globe2,
  Monitor,
  Network,
  ScanLine,
  Smartphone,
  Sparkles,
  Users,
} from "lucide-react";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  MINI_PROGRAM_URL,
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
  return { title: `${copy.nav.about} · ${copy.brand}`, description: copy.project.intro };
}

export default async function ProjectPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  if (!isSupportedLocale(localeParam)) notFound();
  const locale = normalizeLocale(localeParam);
  const copy = SITE_COPY[locale];
  const project = copy.project;
  const mainSiteUrl = getMainSiteUrl(locale);
  const downloadUrl = getMainSiteUrl(locale, "/download");
  const mainToolsUrl = getMainSiteUrl(locale, "/tools");

  return (
    <div lang={localeToLanguageTag(locale)} className="brand-wash min-h-dvh overflow-x-hidden">
      <SiteHeader locale={locale} current="project" />
      <main id="main-content">
        <section className="mx-auto grid w-full max-w-7xl gap-10 px-4 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1fr_0.72fr] lg:items-center lg:gap-16" aria-labelledby="project-title">
          <div className="animate-page-in">
            <p className="mb-6 font-mono text-xs font-bold tracking-[0.26em] text-primary">{project.eyebrow}</p>
            <h1 id="project-title" className="max-w-4xl text-balance text-4xl font-bold leading-[1.08] tracking-[-0.05em] sm:text-6xl">{project.title}</h1>
            <p className="mt-7 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">{project.intro}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={mainSiteUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[0_14px_36px_rgba(90,68,253,0.22)] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                {project.products.website.action}<ExternalLink className="size-4" aria-hidden="true" />
              </a>
              <a href={REPOSITORY_URL} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-background/80 px-6 text-sm font-semibold shadow-sm transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                <Github className="size-4" aria-hidden="true" />{project.repositoryAction}
              </a>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[430px] animate-page-in-delayed">
            <div className="hero-ecosystem-glow absolute inset-[8%] rounded-full" aria-hidden="true" />
            <div className="absolute left-0 top-[15%] z-10 w-[58%] overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-[0_22px_50px_rgba(35,47,84,0.15)] sm:p-3">
              <Image src="/project/toolkk-web.png" alt={project.products.website.label} width={640} height={360} className="h-auto w-full rounded-xl border border-border/70 object-cover" priority />
            </div>
            <div className="absolute bottom-[5%] right-[20%] z-20 w-[31%] overflow-hidden rounded-[1.8rem] border-[6px] border-foreground bg-foreground shadow-[0_22px_55px_rgba(35,47,84,0.2)]">
              <Image src="/project/toolkk-app-home.jpg" alt={project.products.app.label} width={250} height={542} className="h-auto w-full object-cover" priority />
            </div>
            <div className="absolute right-0 top-[10%] z-30 w-[29%] rounded-2xl border border-border bg-card p-3 shadow-[0_18px_42px_rgba(90,68,253,0.18)]">
              <Image src="/project/mini-program-qrcode.png" alt={project.products.miniProgram.qr} width={150} height={150} className="h-auto w-full rounded-lg" priority />
            </div>
          </div>
        </section>

        <section className="border-y border-border/70 bg-card/55">
          <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-8 sm:py-24">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-primary">{project.overviewLabel}</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">{project.overviewTitle}</h2>
              <p className="mt-5 text-base leading-8 text-muted-foreground">{project.overviewIntro}</p>
            </div>

            <div className="mt-12 grid gap-5 lg:grid-cols-12">
              <article className="overflow-hidden rounded-3xl border border-border bg-background shadow-sm lg:col-span-12 lg:grid lg:grid-cols-[0.75fr_1.25fr]">
                <div className="flex flex-col p-7 sm:p-9 lg:p-11">
                  <span className="grid size-12 place-items-center rounded-2xl bg-primary/[0.08] text-primary"><Monitor className="size-6" strokeWidth={1.7} aria-hidden="true" /></span>
                  <p className="mt-8 text-sm font-semibold text-primary">{project.products.website.label}</p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{project.products.website.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-muted-foreground">{project.products.website.body}</p>
                  <a href={mainSiteUrl} target="_blank" rel="noreferrer" className="mt-8 inline-flex min-h-11 w-fit items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">{project.products.website.action}<ArrowUpRight className="size-4" aria-hidden="true" /></a>
                </div>
                <div className="min-h-64 border-t border-border bg-primary/[0.035] p-5 sm:p-8 lg:border-l lg:border-t-0">
                  <div className="overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-[0_20px_50px_rgba(39,53,96,0.13)]">
                    <div className="mb-2 flex gap-1.5 px-2 py-1" aria-hidden="true"><span className="size-2 rounded-full bg-red-400" /><span className="size-2 rounded-full bg-amber-400" /><span className="size-2 rounded-full bg-emerald-400" /></div>
                    <Image src="/project/toolkk-web.png" alt={project.products.website.label} width={1280} height={720} className="h-auto w-full rounded-xl border border-border/60" />
                  </div>
                </div>
              </article>

              <article className="relative overflow-hidden rounded-3xl border border-border bg-background p-7 shadow-sm sm:p-9 lg:col-span-7">
                <div className="grid gap-8 sm:grid-cols-[1fr_0.7fr] sm:items-center">
                  <div>
                    <span className="grid size-12 place-items-center rounded-2xl bg-primary/[0.08] text-primary"><Smartphone className="size-6" strokeWidth={1.7} aria-hidden="true" /></span>
                    <p className="mt-7 text-sm font-semibold text-primary">{project.products.app.label}</p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight">{project.products.app.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-muted-foreground">{project.products.app.body}</p>
                    <a href={downloadUrl} target="_blank" rel="noreferrer" className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{project.products.app.action}<ArrowRight className="size-4" aria-hidden="true" /></a>
                  </div>
                  <div className="mx-auto flex items-end gap-3">
                    <div className="w-24 overflow-hidden rounded-[1.5rem] border-[5px] border-foreground bg-foreground shadow-lg sm:w-28"><Image src="/project/toolkk-app-home.jpg" alt={project.products.app.label} width={180} height={390} className="h-auto w-full" /></div>
                    <div className="w-24 rounded-2xl border border-border bg-card p-2 text-center shadow-sm"><Image src="/project/app-qrcode.png" alt={project.products.app.qr} width={96} height={96} className="h-auto w-full rounded-lg" /><p className="mt-2 text-[10px] leading-4 text-muted-foreground">{project.products.app.qr}</p></div>
                  </div>
                </div>
              </article>

              <article className="rounded-3xl border border-border bg-background p-7 shadow-sm sm:p-9 lg:col-span-5">
                <span className="grid size-12 place-items-center rounded-2xl bg-primary/[0.08] text-primary"><ScanLine className="size-6" strokeWidth={1.7} aria-hidden="true" /></span>
                <p className="mt-7 text-sm font-semibold text-primary">{project.products.miniProgram.label}</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">{project.products.miniProgram.title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">{project.products.miniProgram.body}</p>
                <div className="mt-7 flex items-center gap-4">
                  <Image src="/project/mini-program-qrcode.png" alt={project.products.miniProgram.qr} width={104} height={104} className="size-24 rounded-xl border border-border bg-white p-1.5 shadow-sm" />
                  <div>
                    <p className="text-xs leading-5 text-muted-foreground">{project.products.miniProgram.qr}</p>
                    <a href={MINI_PROGRAM_URL} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{project.products.miniProgram.action}<ArrowRight className="size-4" aria-hidden="true" /></a>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-8 sm:py-28" aria-labelledby="philosophy-title">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold text-primary">{project.philosophyLabel}</p>
            <h2 id="philosophy-title" className="mt-3 text-balance text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">{project.philosophyTitle}</h2>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <article className="rounded-3xl border border-border bg-card/85 p-7 shadow-sm sm:p-9">
              <Code2 className="size-7 text-primary" strokeWidth={1.7} aria-hidden="true" />
              <h3 className="mt-7 text-2xl font-semibold tracking-tight">{project.openSource.title}</h3>
              <p className="mt-4 text-sm leading-8 text-muted-foreground">{project.openSource.body}</p>
            </article>
            <article className="rounded-3xl border border-border bg-primary/[0.05] p-7 shadow-sm sm:p-9">
              <Users className="size-7 text-primary" strokeWidth={1.7} aria-hidden="true" />
              <h3 className="mt-7 text-2xl font-semibold tracking-tight">{project.coBuild.title}</h3>
              <p className="mt-4 text-sm leading-8 text-muted-foreground">{project.coBuild.body}</p>
            </article>
          </div>
        </section>

        <section id="contribute" className="scroll-mt-28 border-y border-border/70 bg-primary/[0.035]" aria-labelledby="contribute-title">
          <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-8 sm:py-28">
            <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
              <div>
                <p className="text-sm font-semibold text-primary">{project.contributeLabel}</p>
                <h2 id="contribute-title" className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">{project.contributeTitle}</h2>
                <p className="mt-5 text-base leading-8 text-muted-foreground">{project.contributeIntro}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                  <a href={mainToolsUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-primary/25 bg-background px-5 text-sm font-semibold text-primary transition-colors hover:border-primary/50 hover:bg-primary/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{project.mainToolsAction}<Globe2 className="size-4" aria-hidden="true" /></a>
                  <a href={`${REPOSITORY_URL}/fork`} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><Github className="size-4" aria-hidden="true" />Fork</a>
                </div>
              </div>

              <ol className="space-y-4">
                {project.workflow.map((step, index) => (
                  <li key={step.title} className="grid gap-4 rounded-2xl border border-border/80 bg-background/90 p-5 shadow-sm sm:grid-cols-[3.25rem_1fr] sm:p-6">
                    <span className="grid size-11 place-items-center rounded-xl bg-primary text-sm font-bold text-primary-foreground">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight">{step.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_0.62fr]">
              <article className="rounded-3xl border border-border bg-background p-7 shadow-sm sm:p-9">
                <Network className="size-7 text-primary" strokeWidth={1.7} aria-hidden="true" />
                <h3 className="mt-6 text-2xl font-semibold tracking-tight">{project.rulesTitle}</h3>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {project.rules.map((rule) => (
                    <li key={rule} className="flex gap-3 text-sm leading-7 text-foreground/90">
                      <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><Check className="size-3" aria-hidden="true" /></span>
                      {rule}
                    </li>
                  ))}
                </ul>
                <a href={`${REPOSITORY_URL}/blob/main/CONTRIBUTING.md`} target="_blank" rel="noreferrer" className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-xl border border-border px-4 text-sm font-semibold transition-colors hover:border-primary/40 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{project.guideAction}<ArrowUpRight className="size-4" aria-hidden="true" /></a>
              </article>

              <article className="rounded-3xl border border-primary/15 bg-primary/[0.075] p-7 sm:p-9">
                <Sparkles className="size-7 text-primary" strokeWidth={1.7} aria-hidden="true" />
                <h3 className="mt-6 text-2xl font-semibold tracking-tight">{project.licenseTitle}</h3>
                <p className="mt-4 text-sm leading-8 text-muted-foreground">{project.licenseBody}</p>
                <a href={REPOSITORY_URL} target="_blank" rel="noreferrer" className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><Github className="size-4" aria-hidden="true" />{project.repositoryAction}<ArrowRight className="size-4" aria-hidden="true" /></a>
              </article>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}

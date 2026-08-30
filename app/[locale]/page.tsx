import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Braces,
  Clock3,
  Code2,
  Globe2,
  Laptop2,
  Link2,
  LockOpen,
  Monitor,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TextCursorInput,
  Users,
} from "lucide-react";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE_COPY, SUPPORTED_LOCALES, isSupportedLocale, localeToLanguageTag } from "@/lib/site";
import { normalizeLocale, PUBLIC_TOOLS } from "@/lib/tools";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

const featureIcons = [Laptop2, Globe2, ShieldCheck, LockOpen];
const toolIcons = [Braces, Link2, Code2, TextCursorInput, BarChart3, TextCursorInput, Sparkles, Clock3];

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  if (!isSupportedLocale(localeParam)) notFound();
  const locale = normalizeLocale(localeParam);
  const copy = SITE_COPY[locale];
  const home = copy.home;

  return (
    <div lang={localeToLanguageTag(locale)} className="brand-wash min-h-dvh overflow-x-hidden">
      <SiteHeader locale={locale} current="home" />
      <main id="main-content" className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-8 sm:pb-28">
        <section className="grid min-h-[590px] items-center gap-12 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-16" aria-labelledby="home-title">
          <div className="max-w-2xl animate-page-in">
            <p className="mb-7 font-mono text-xs font-bold tracking-[0.28em] text-primary">{home.eyebrow}</p>
            <h1 id="home-title" className="text-balance text-5xl font-bold leading-[1.06] tracking-[-0.055em] sm:text-6xl lg:text-[5.25rem]">
              {home.title}
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">{home.intro}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href={`/${locale}#tools`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[0_14px_36px_color-mix(in_oklab,var(--primary)_24%,transparent)] transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-[0_18px_42px_color-mix(in_oklab,var(--primary)_30%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                {home.primary}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href={`/${locale}/project`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-background/80 px-6 text-sm font-semibold shadow-sm transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                {home.secondary}
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[620px] animate-page-in-delayed">
            <Image
              src="/project/open-collaboration.png"
              alt={home.collaborationAlt}
              width={1254}
              height={1254}
              priority
              className="h-auto w-full rounded-[2.5rem] object-contain dark:hidden"
              sizes="(max-width: 1023px) 92vw, 620px"
            />
            <Image
              src="/project/open-collaboration-dark.png"
              alt={home.collaborationAlt}
              width={1254}
              height={1254}
              priority
              className="hidden h-auto w-full rounded-[2.5rem] object-contain dark:block"
              sizes="(max-width: 1023px) 92vw, 620px"
            />
          </div>
        </section>

        <section aria-label="Open source edition features" className="grid overflow-hidden rounded-2xl border border-border/80 bg-card/85 shadow-[0_16px_50px_rgba(53,66,111,0.08)] backdrop-blur-sm sm:grid-cols-2 lg:grid-cols-4">
          {home.features.map((feature, index) => {
            const Icon = featureIcons[index];
            return (
              <div key={feature.title} className="flex min-h-28 items-center gap-4 border-b border-border/70 p-5 last:border-b-0 sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary/[0.08] text-primary"><Icon className="size-6" strokeWidth={1.8} aria-hidden="true" /></span>
                <div>
                  <h2 className="text-sm font-semibold">{feature.title}</h2>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </section>

        <section id="tools" aria-labelledby="tools-heading" className="scroll-mt-28 py-16 sm:py-20">
          <div className="mb-9 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-sm font-semibold text-primary">{home.toolsIntro}</p>
              <h2 id="tools-heading" className="text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">{home.toolsTitle}</h2>
            </div>
            <span className="font-mono text-sm text-muted-foreground">{String(PUBLIC_TOOLS.length).padStart(2, "0")}</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PUBLIC_TOOLS.map((tool, index) => {
              const Icon = toolIcons[index];
              return (
                <Link
                  key={tool.slug}
                  href={`/${locale}/tools/${tool.slug}`}
                  className="group flex min-h-52 flex-col rounded-2xl border border-border/80 bg-card/90 p-6 shadow-sm transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_18px_44px_rgba(90,68,253,0.11)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid size-11 place-items-center rounded-xl border border-primary/10 bg-primary/[0.065] text-primary"><Icon className="size-5" strokeWidth={1.8} aria-hidden="true" /></span>
                    <ArrowUpRight className="size-5 text-muted-foreground transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" aria-hidden="true" />
                  </div>
                  <div className="mt-auto pt-8">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">{tool.category[locale]}</p>
                    <h3 className="text-xl font-semibold tracking-tight">{tool.title[locale]}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{tool.description[locale]}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-2" aria-label={`${home.project.label} / ${home.contribute.label}`}>
          <Link href={`/${locale}/project`} className="group relative min-h-[340px] overflow-hidden rounded-3xl border border-primary/10 bg-[linear-gradient(145deg,color-mix(in_oklab,var(--primary)_8%,var(--card)),var(--card))] p-7 shadow-sm transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_20px_54px_rgba(90,68,253,0.13)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-9">
            <div className="relative z-10 max-w-md">
              <Monitor className="size-7 text-primary" strokeWidth={1.7} aria-hidden="true" />
              <p className="mt-6 text-sm font-semibold text-primary">{home.project.label}</p>
              <h2 className="mt-2 text-3xl font-semibold leading-tight tracking-[-0.035em]">{home.project.title}</h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{home.project.body}</p>
              <div className="mt-7 flex flex-wrap gap-2">
                {home.project.products.map((product, index) => {
                  const Icon = index === 0 ? Monitor : index === 1 ? Smartphone : Globe2;
                  return <span key={product} className="inline-flex items-center gap-2 rounded-full border border-border bg-background/75 px-3 py-2 text-xs font-medium"><Icon className="size-3.5 text-primary" aria-hidden="true" />{product}</span>;
                })}
              </div>
            </div>
            <span className="absolute bottom-8 left-7 inline-flex items-center gap-2 text-sm font-semibold text-primary sm:left-9">{home.project.action}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
            <Image src="/logo.jpg" alt="" width={240} height={240} className="absolute -bottom-10 -right-8 size-52 rounded-[2.5rem] opacity-[0.08] grayscale dark:opacity-[0.12]" aria-hidden="true" />
          </Link>

          <Link href={`/${locale}/project#contribute`} className="group min-h-[340px] rounded-3xl border border-primary/10 bg-[linear-gradient(145deg,color-mix(in_oklab,var(--primary)_5%,var(--card)),color-mix(in_oklab,var(--primary)_10%,var(--card)))] p-7 shadow-sm transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_20px_54px_rgba(90,68,253,0.13)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-9">
            <Users className="size-7 text-primary" strokeWidth={1.7} aria-hidden="true" />
            <p className="mt-6 text-sm font-semibold text-primary">{home.contribute.label}</p>
            <h2 className="mt-2 max-w-lg text-3xl font-semibold leading-tight tracking-[-0.035em]">{home.contribute.title}</h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-muted-foreground">{home.contribute.body}</p>
            <ol className="mt-8 grid grid-cols-4 gap-2">
              {home.contribute.steps.map((step, index) => (
                <li key={step} className="min-w-0">
                  <span className="mb-2 grid size-7 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{index + 1}</span>
                  <span className="block truncate text-xs font-semibold sm:text-sm">{step}</span>
                </li>
              ))}
            </ol>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">{home.contribute.action}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
          </Link>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}

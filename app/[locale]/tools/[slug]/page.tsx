import type { Metadata } from "next";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { ToolWidget } from "@/components/tool-widget";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getMessages } from "@/lib/messages";
import { SITE_COPY, SUPPORTED_LOCALES, getMainToolUrl, isSupportedLocale, localeToLanguageTag } from "@/lib/site";
import { getPublicTool, normalizeLocale, PUBLIC_TOOLS } from "@/lib/tools";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.flatMap((locale) => PUBLIC_TOOLS.map((tool) => ({ locale, slug: tool.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  const tool = getPublicTool(slug);
  if (!tool) return {};
  const locale = normalizeLocale(localeParam);
  return { title: `${tool.title[locale]} · ${SITE_COPY[locale].brand}`, description: tool.description[locale] };
}

export default async function ToolPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: localeParam, slug } = await params;
  if (!isSupportedLocale(localeParam)) notFound();
  const locale = normalizeLocale(localeParam);
  const tool = getPublicTool(slug);
  if (!tool) notFound();

  const copy = SITE_COPY[locale].toolPage;

  return (
    <NextIntlClientProvider locale={locale} messages={getMessages(locale, tool)}>
      <div lang={localeToLanguageTag(locale)} className="min-h-dvh bg-background">
        <SiteHeader locale={locale} compact />
        <main id="main-content" className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-8 lg:py-10">
          <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <a href={`/${locale}`} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <ArrowLeft className="size-4" aria-hidden="true" />
              {copy.back}
            </a>
            <div className="flex flex-wrap items-center justify-end gap-2">
              <span className="rounded-full border border-border bg-card px-3 py-1.5 font-mono text-xs text-muted-foreground">{copy.local}</span>
              <a
                href={getMainToolUrl(locale, slug)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/30 bg-primary/[0.06] px-4 text-sm font-medium text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {copy.openOriginal}
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            </div>
          </header>

          <section className="mb-7 border-b border-border pb-7">
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-primary">{tool.category[locale]}</p>
            <div>
              <h1 className="text-3xl font-bold tracking-[-0.035em] sm:text-5xl">{tool.title[locale]}</h1>
              <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">{tool.description[locale]}</p>
            </div>
          </section>

          <section aria-label={tool.title[locale]} className="rounded-3xl border border-border bg-card p-4 shadow-lg shadow-primary/5 sm:p-6 lg:p-8">
            <ToolWidget tool={tool} />
          </section>
        </main>
        <SiteFooter locale={locale} />
      </div>
    </NextIntlClientProvider>
  );
}

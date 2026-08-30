import Image from "next/image";
import Link from "next/link";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { ThemeToggle } from "@/components/theme-toggle";
import { SITE_COPY } from "@/lib/site";
import type { ToolLocale } from "@/lib/tools";

export function SiteHeader({ locale, compact = false }: { locale: ToolLocale; compact?: boolean }) {
  const copy = SITE_COPY[locale];

  return (
    <header className="border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex min-h-16 w-full max-w-7xl items-center gap-3 px-4 sm:px-8">
        <Link
          href={`/${locale}`}
          className="flex min-h-11 min-w-0 items-center gap-2.5 rounded-xl pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Image src="/logo.jpg" alt="工具匠 Logo" width={40} height={40} priority className="size-10 shrink-0 rounded-xl border border-border object-cover" />
          <span className="truncate text-base font-semibold tracking-tight sm:text-lg">{copy.brand}</span>
        </Link>

        {!compact && (
          <nav aria-label="Primary" className="ml-auto hidden items-center gap-1 lg:flex">
            <a href="#tools" className="inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">{copy.nav.tools}</a>
            <a href="#about" className="inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">{copy.nav.about}</a>
            <a href="#contributing" className="inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">{copy.nav.contributing}</a>
          </nav>
        )}

        <div className={`${compact ? "ml-auto" : "lg:ml-3"} flex shrink-0 items-center gap-2`}>
          <LocaleSwitcher locale={locale} label={copy.language} />
          <ThemeToggle label={copy.theme} />
        </div>
      </div>
    </header>
  );
}

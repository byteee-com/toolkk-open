import Image from "next/image";
import Link from "next/link";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { ThemeToggle } from "@/components/theme-toggle";
import { SITE_COPY } from "@/lib/site";
import type { ToolLocale } from "@/lib/tools";

export function SiteHeader({
  locale,
  compact = false,
  current = "home",
}: {
  locale: ToolLocale;
  compact?: boolean;
  current?: "home" | "project" | "contribute" | "tool";
}) {
  const copy = SITE_COPY[locale];
  const navClass = "relative inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[72px] w-full max-w-7xl items-center gap-3 px-4 sm:px-8">
        <Link
          href={`/${locale}`}
          className="flex min-h-11 min-w-0 items-center gap-2.5 rounded-xl pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Image src="/logo.jpg" alt="工具匠 Logo" width={40} height={40} priority className="size-10 shrink-0 rounded-xl border border-border/80 object-cover shadow-sm" />
          <span className="truncate text-base font-semibold tracking-tight sm:text-lg">{copy.brand}</span>
          <span className="inline-flex shrink-0 items-center rounded-full border border-primary/20 bg-primary/[0.08] px-2 py-1 text-[10px] font-bold leading-none tracking-wide text-primary sm:text-[11px]">
            {copy.editionBadge}
          </span>
        </Link>

        {!compact && (
          <nav aria-label="Primary" className="ml-auto hidden items-center gap-1 lg:flex">
            <Link href={`/${locale}#tools`} className={navClass} aria-current={current === "home" ? "page" : undefined}>
              {copy.nav.tools}
              {current === "home" && <span className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-primary" aria-hidden="true" />}
            </Link>
            <Link href={`/${locale}/project`} className={navClass} aria-current={current === "project" ? "page" : undefined}>
              {copy.nav.about}
              {current === "project" && <span className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-primary" aria-hidden="true" />}
            </Link>
            <Link href={`/${locale}/contribute`} className={navClass} aria-current={current === "contribute" ? "page" : undefined}>
              {copy.nav.contributing}
              {current === "contribute" && <span className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-primary" aria-hidden="true" />}
            </Link>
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

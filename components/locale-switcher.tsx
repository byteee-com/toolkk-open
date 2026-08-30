"use client";

import { usePathname, useRouter } from "next/navigation";
import { Globe2 } from "lucide-react";
import { LOCALE_LABELS, SUPPORTED_LOCALES } from "@/lib/site";
import type { ToolLocale } from "@/lib/tools";

export function LocaleSwitcher({ locale, label }: { locale: ToolLocale; label: string }) {
  const pathname = usePathname();
  const router = useRouter();

  function changeLocale(nextLocale: string) {
    const segments = pathname.split("/");
    segments[1] = nextLocale;
    router.push(`${segments.join("/")}${window.location.hash}`);
  }

  return (
    <label className="relative inline-flex h-11 items-center rounded-xl border border-border bg-background text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground focus-within:ring-2 focus-within:ring-ring">
      <span className="sr-only">{label}</span>
      <Globe2 className="pointer-events-none absolute left-3 size-4" aria-hidden="true" />
      <select
        value={locale}
        onChange={(event) => changeLocale(event.target.value)}
        aria-label={label}
        className="h-full cursor-pointer appearance-none bg-transparent pl-9 pr-8 text-sm font-medium outline-none"
      >
        {SUPPORTED_LOCALES.map((item) => (
          <option key={item} value={item}>{LOCALE_LABELS[item]}</option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-3 text-[10px]" aria-hidden="true">▾</span>
    </label>
  );
}

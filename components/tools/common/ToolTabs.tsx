"use client";

import { useLocale } from "next-intl";
import { PUBLIC_TOOL_SLUGS } from "@/lib/tools";
import { cn } from "@/lib/utils";

interface ToolTab {
  value: string;
  label?: string;
  toolSlug: string;
}

interface ToolTabsProps {
  currentValue?: string;
  currentSlug?: string;
  tabs?: ToolTab[];
  groupId?: string;
  className?: string;
  layout?: "grid" | "wrap";
}

/** A deliberately small tab switcher for the public widget collection. */
export function ToolTabs({ currentValue, currentSlug, tabs = [], className }: ToolTabsProps) {
  const locale = useLocale();
  const visibleTabs = tabs.filter((tab) => PUBLIC_TOOL_SLUGS.has(tab.toolSlug));

  if (visibleTabs.length < 2) return null;

  const active = currentValue || currentSlug;
  return (
    <nav aria-label="Related tools" className={cn("flex flex-wrap gap-2", className)}>
      {visibleTabs.map((tab) => {
        const selected = tab.value === active || tab.toolSlug === active;
        return (
          <a
            key={tab.value}
            href={`/${locale}/tools/${tab.toolSlug}`}
            aria-current={selected ? "page" : undefined}
            className={cn(
              "inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              selected
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:border-primary hover:text-foreground",
            )}
          >
            {tab.label || tab.value}
          </a>
        );
      })}
    </nav>
  );
}

export function RelatedToolTabs() {
  return null;
}

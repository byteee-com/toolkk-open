import { ExternalLink, Github } from "lucide-react";
import { MAIN_SITE_URL, REPOSITORY_URL, SITE_COPY } from "@/lib/site";
import type { ToolLocale } from "@/lib/tools";

export function SiteFooter({ locale }: { locale: ToolLocale }) {
  const copy = SITE_COPY[locale];

  return (
    <footer className="border-t border-border bg-card/50">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-8 text-sm text-muted-foreground sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <p>© {new Date().getFullYear()} {copy.footer.rights} · Apache-2.0</p>
        <div className="flex flex-wrap gap-x-5 gap-y-3">
          <a href={REPOSITORY_URL} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 font-medium transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <Github className="size-4" aria-hidden="true" />
            {copy.footer.repository}
          </a>
          <a href={MAIN_SITE_URL} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 font-medium transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            {copy.footer.mainSite}
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

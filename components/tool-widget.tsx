"use client";

import dynamic from "next/dynamic";
import type { PublicTool } from "@/lib/tools";

const components = {
  encoder: dynamic(() => import("@/components/tools/tools/common-encode-decode/current")),
  "text-reverse": dynamic(() => import("@/components/tools/tools/text-reverse/current")),
  "text-line-count": dynamic(() => import("@/components/tools/tools/text-line-count/current")),
  "word-count": dynamic(() => import("@/components/tools/tools/word-count/current")),
  "text-deduplication": dynamic(() => import("@/components/tools/tools/text-deduplication/current")),
  "unix-timestamp-converter": dynamic(() => import("@/components/tools/tools/unix-timestamp-converter/current")),
};

export function ToolWidget({ tool }: { tool: PublicTool }) {
  const Component = components[tool.component];
  const toolInfo = { id: tool.slug, slug: tool.slug, title: tool.title.zh };
  return <Component slug={tool.slug} toolInfo={toolInfo} />;
}

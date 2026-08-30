"use client";

import { useMemo, useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { ToolCard, ToolResult } from "@/components/tools/tool-ui";
import { ToolTextarea } from "@/components/tools/common/ToolTextarea";
import { Label } from "@/components/ui/label";
import { CopyButton } from "@/components/tools/common/CopyButton";
import { FileText } from "lucide-react";
import { useToolTracking } from "@/hooks/use-tool-tracking";
import { cn } from "@/lib/utils";

interface ToolInfo {
  id?: string | number;
  price?: number;
  title?: string;
  name?: string;
  icon?: string;
  slug?: string;
}

export default function WordCount({ toolInfo }: { toolInfo?: ToolInfo }) {
  const t = useTranslations("tools.word-count");
  
  // 工具埋点
  const { trackUsage } = useToolTracking({
    tool: toolInfo,
    debounceMs: 3000  // 3秒防抖，避免频繁上报
  });

  const [input, setInput] = useState("");

  const result = useMemo(() => {
    if (!input) return null;

    const chars = input.length;
    const charsNoSpace = input.replace(/\s/g, "").length;
    
    // Chinese characters
    const cnChars = (input.match(/[\u4e00-\u9fa5]/g) || []).length;
    
    // English words (approximate)
    // Strip Chinese chars to avoid counting them as "words" in simple split
    const enText = input.replace(/[\u4e00-\u9fa5]/g, " ");
    const words = enText.trim().split(/\s+/).filter(w => w.length > 0).length;
    
    // Lines
    const lines = input.split(/\r\n|\r|\n/).length;
    // Non-empty lines
    const linesNonEmpty = input.split(/\r\n|\r|\n/).filter(l => l.trim().length > 0).length;

    // Paragraphs (double newline)
    const paragraphs = input.split(/\n\s*\n/).filter(p => p.trim().length > 0).length;

    return {
        chars,
        charsNoSpace,
        cnChars,
        words,
        lines,
        linesNonEmpty,
        paragraphs
    };
  }, [input]);

  // 有结果时触发使用埋点
  useEffect(() => {
    if (result) {
      trackUsage();
    }
  }, [result, trackUsage]);

  return (
    <ToolCard tool={toolInfo}>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-2xl border bg-muted/30 p-6 space-y-6">
            <div className="space-y-2">
              <Label htmlFor="input">{t("labels.input")}</Label>
              <ToolTextarea
                value={input}
                onChange={setInput}
                placeholder={t("placeholder")}
                exampleText={t("exampleText")}
                showExampleButton={true}
                showPasteButton={true}
                showClearButton={true}
                showCharCount={true}
                className="min-h-[400px] text-base"
              />
            </div>
          </div>
        </div>

        <ToolResult
          isEmpty={!result}
          emptyMessage={t("emptyState")}
          emptyIcon={<FileText className="h-12 w-12" />}
          className="min-h-[400px]"
        >
          {result && (
            <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-muted/20 rounded-xl space-y-1 relative group">
                    <div className="text-xs text-muted-foreground">{t("stats.chars")}</div>
                    <div className="text-2xl font-bold flex items-center gap-2">
                      {result.chars}
                      <CopyButton
                        text={result.chars.toString()}
                        size="icon"
                        variant="ghost"
                        className={cn(
                          "h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                        )}
                        data-snapdom-ignore="true"
                      />
                    </div>
                </div>
                <div className="p-4 bg-muted/20 rounded-xl space-y-1 relative group">
                    <div className="text-xs text-muted-foreground">{t("stats.charsNoSpace")}</div>
                    <div className="text-2xl font-bold flex items-center gap-2">
                      {result.charsNoSpace}
                      <CopyButton
                        text={result.charsNoSpace.toString()}
                        size="icon"
                        variant="ghost"
                        className={cn(
                          "h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                        )}
                        data-snapdom-ignore="true"
                      />
                    </div>
                </div>
                <div className="p-4 bg-muted/20 rounded-xl space-y-1 relative group">
                    <div className="text-xs text-muted-foreground">{t("stats.words")}</div>
                    <div className="text-2xl font-bold flex items-center gap-2">
                      {result.words}
                      <CopyButton
                        text={result.words.toString()}
                        size="icon"
                        variant="ghost"
                        className={cn(
                          "h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                        )}
                        data-snapdom-ignore="true"
                      />
                    </div>
                </div>
                <div className="p-4 bg-muted/20 rounded-xl space-y-1 relative group">
                    <div className="text-xs text-muted-foreground">{t("stats.cnChars")}</div>
                    <div className="text-2xl font-bold flex items-center gap-2">
                      {result.cnChars}
                      <CopyButton
                        text={result.cnChars.toString()}
                        size="icon"
                        variant="ghost"
                        className={cn(
                          "h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                        )}
                        data-snapdom-ignore="true"
                      />
                    </div>
                </div>
                <div className="p-4 bg-muted/20 rounded-xl space-y-1 relative group">
                    <div className="text-xs text-muted-foreground">{t("stats.lines")}</div>
                    <div className="text-2xl font-bold flex items-center gap-2">
                      {result.lines}
                      <CopyButton
                        text={result.lines.toString()}
                        size="icon"
                        variant="ghost"
                        className={cn(
                          "h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                        )}
                        data-snapdom-ignore="true"
                      />
                    </div>
                </div>
                <div className="p-4 bg-muted/20 rounded-xl space-y-1 relative group">
                    <div className="text-xs text-muted-foreground">{t("stats.linesNonEmpty")}</div>
                    <div className="text-2xl font-bold flex items-center gap-2">
                      {result.linesNonEmpty}
                      <CopyButton
                        text={result.linesNonEmpty.toString()}
                        size="icon"
                        variant="ghost"
                        className={cn(
                          "h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                        )}
                        data-snapdom-ignore="true"
                      />
                    </div>
                </div>
                <div className="p-4 bg-muted/20 rounded-xl space-y-1 relative group col-span-2">
                    <div className="text-xs text-muted-foreground">{t("stats.paragraphs")}</div>
                    <div className="text-2xl font-bold flex items-center gap-2">
                      {result.paragraphs}
                      <CopyButton
                        text={result.paragraphs.toString()}
                        size="icon"
                        variant="ghost"
                        className={cn(
                          "h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                        )}
                        data-snapdom-ignore="true"
                      />
                    </div>
                </div>
            </div>
          )}
        </ToolResult>
      </div>
    </ToolCard>
  );
}

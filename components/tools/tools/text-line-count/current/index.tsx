"use client";

import { useMemo, useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { ToolCard, ToolResult } from "@/components/tools/tool-ui";
import { ToolTextarea } from "@/components/tools/common/ToolTextarea";
import { CopyButton } from "@/components/tools/common/CopyButton";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { RotateCcw, BarChart2 } from "lucide-react";
import { useToolTracking } from "@/hooks/use-tool-tracking";

interface ToolInfo {
  id?: string | number;
  price?: number;
  title?: string;
  name?: string;
  icon?: string;
  slug?: string;
}

export default function TextLineCount({ toolInfo }: { toolInfo?: ToolInfo }) {
  const t = useTranslations("tool");
  
  // 工具埋点
  const { trackUsage } = useToolTracking({
    tool: toolInfo,
    debounceMs: 3000
  });

  const [input, setInput] = useState("");

  const stats = useMemo(() => {
    if (!input) return null;

    const chars = input.length;
    const charsNoSpace = input.replace(/\s/g, "").length;
    // Word count is tricky for mixed languages. 
    // Simple split by whitespace for Latin, but for CJK each char is kinda a word?
    // Let's use a simple regex approach: split by whitespace.
    // Ideally we should use Intl.Segmenter but simplified regex is usually acceptable for basic stats.
    // Or match words:
    const words = input.trim() === "" ? 0 : input.trim().split(/\s+/).length;
    
    // Better word count handling CJK:
    // Remove CJK chars, count words, then add CJK char count?
    // Or just count whitespace segments. Most "Word Count" tools use whitespace split.
    // Let's stick to whitespace split for "Words" and provide "Chars (no space)" which is more useful for CJK.
    
    const lines = input.split(/\r\n|\r|\n/).length;
    const linesNonEmpty = input.split(/\r\n|\r|\n/).filter(l => l.trim().length > 0).length;
    
    // Byte count (UTF-8)
    const bytes = new Blob([input]).size;

    return {
      chars,
      charsNoSpace,
      words,
      lines,
      linesNonEmpty,
      bytes
    };
  }, [input]);

  // 有统计结果时上报使用事件
  useEffect(() => {
    if (stats) {
      trackUsage();
    }
  }, [stats, trackUsage]);

  return (
    <ToolCard tool={toolInfo}>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-2xl border bg-muted/30 p-6 space-y-6">
            <div className="space-y-2">
              <Label>{t("labels.input")}</Label>
              <ToolTextarea
                value={input}
                className="h-[300px] text-lg font-mono"
                exampleText={t("exampleText") || "Hello World\nThis is a test\nLine 3"}
                showExampleButton={true}
                showPasteButton={true}
                showClearButton={true}
                showCharCount={true}
                maxLength={100000}
                disabled={false}
                readOnly={false}
                onChange={(value) => setInput(value)}
              />
            </div>
          </div>
        </div>

        <ToolResult
          isEmpty={!stats}
          emptyMessage={t("emptyState")}
          emptyIcon={<BarChart2 className="h-12 w-12" />}
          className="min-h-[400px]"
        >
          {stats && (
            <div className="space-y-6">
                <h3 className="font-semibold text-lg border-b pb-2">{t("results.title")}</h3>
                <div className="grid grid-cols-2 gap-4">
                    <StatItem label={t("stats.chars")} value={stats.chars} />
                    <StatItem label={t("stats.charsNoSpace")} value={stats.charsNoSpace} />
                    <StatItem label={t("stats.words")} value={stats.words} />
                    <StatItem label={t("stats.bytes")} value={stats.bytes} unit="B" />
                    <StatItem label={t("stats.lines")} value={stats.lines} />
                    <StatItem label={t("stats.linesNonEmpty")} value={stats.linesNonEmpty} />
                </div>
            </div>
          )}
        </ToolResult>
      </div>
    </ToolCard>
  );
}

function StatItem({ label, value, unit }: { label: string, value: number, unit?: string }) {
    const displayValue = `${value.toLocaleString()}${unit ? ` ${unit}` : ''}`;
    
    return (
        <div className="p-4 bg-muted/20 rounded-xl relative group">
            <div className="text-xs text-muted-foreground mb-1">{label}</div>
            <div className="text-2xl font-bold flex items-center gap-2">
                <span>{value.toLocaleString()}</span>
                {unit && <span className="text-sm font-normal text-muted-foreground">{unit}</span>}
                <CopyButton
                  text={displayValue}
                  size="icon"
                  variant="ghost"
                  className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                  data-snapdom-ignore="true"
                />
            </div>
        </div>
    );
}

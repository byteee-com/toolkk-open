"use client";

import { useMemo, useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { ToolCard, ToolResult } from "@/components/tools/tool-ui";
import { ToolTabs } from "@/components/tools/common/ToolTabs";
import { ToolTextarea } from "@/components/tools/common/ToolTextarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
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

export default function TextDeduplication({ toolInfo }: { toolInfo?: ToolInfo }) {
  const t = useTranslations("tools.text-deduplication");
  
  // 工具埋点
  const { trackUsage } = useToolTracking({
    tool: toolInfo,
    debounceMs: 3000  // 3秒防抖，避免频繁上报
  });

  const [input, setInput] = useState("");
  const [ignoreCase, setIgnoreCase] = useState(false);
  const [trim, setTrim] = useState(true);
  const [ignoreEmpty, setIgnoreEmpty] = useState(true);

  const result = useMemo(() => {
    if (!input) return null;

    const lines = input.split("\n");
    const totalLines = lines.length;
    
    // Set for uniqueness
    // If ignoreCase is true, we store normalized strings in Set to check existence, 
    // but maybe we want to keep the original first occurrence?
    const seen = new Set<string>();
    const outputLines: string[] = [];

    lines.forEach(line => {
        let processLine = line;
        if (trim) processLine = processLine.trim();
        
        if (ignoreEmpty && !processLine) return;
        
        const checkKey = ignoreCase ? processLine.toLowerCase() : processLine;
        
        if (!seen.has(checkKey)) {
            seen.add(checkKey);
            outputLines.push(processLine);
        }
    });

    return {
        text: outputLines.join("\n"),
        stats: {
            original: totalLines,
            result: outputLines.length,
            removed: totalLines - outputLines.length
        }
    };
  }, [input, ignoreCase, trim, ignoreEmpty]);

  // 有结果时触发使用埋点
  useEffect(() => {
    if (result) {
      trackUsage();
    }
  }, [result, trackUsage]);

  return (
    <>
    <ToolTabs groupId="text-dedup" currentSlug="text-deduplication" className="mb-4" />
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
                className="min-h-[200px] text-lg font-mono"
              />
            </div>
            
            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <Label htmlFor="ignoreCase">{t("options.ignoreCase")}</Label>
                    <Switch 
                      id="ignoreCase" 
                      checked={ignoreCase} 
                      onCheckedChange={setIgnoreCase}
                      data-snapdom-ignore="true"
                    />
                </div>
                <div className="flex items-center justify-between">
                    <Label htmlFor="trim">{t("options.trim")}</Label>
                    <Switch 
                      id="trim" 
                      checked={trim} 
                      onCheckedChange={setTrim}
                      data-snapdom-ignore="true"
                    />
                </div>
                <div className="flex items-center justify-between">
                    <Label htmlFor="ignoreEmpty">{t("options.ignoreEmpty")}</Label>
                    <Switch 
                      id="ignoreEmpty" 
                      checked={ignoreEmpty} 
                      onCheckedChange={setIgnoreEmpty}
                      data-snapdom-ignore="true"
                    />
                </div>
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
            <div className="space-y-4">
               <div className="grid grid-cols-3 gap-2 text-center mb-4">
                  <div className="p-2 bg-muted/20 rounded-lg relative group">
                      <div className="text-xs text-muted-foreground">{t("stats.original")}</div>
                      <div className="font-bold flex items-center justify-center gap-2">
                        {result.stats.original}
                        <CopyButton
                          text={result.stats.original.toString()}
                          size="icon"
                          variant="ghost"
                          className={cn(
                            "h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                          )}
                          data-snapdom-ignore="true"
                        />
                      </div>
                  </div>
                  <div className="p-2 bg-muted/20 rounded-lg relative group">
                      <div className="text-xs text-muted-foreground">{t("stats.result")}</div>
                      <div className="font-bold text-primary flex items-center justify-center gap-2">
                        {result.stats.result}
                        <CopyButton
                          text={result.stats.result.toString()}
                          size="icon"
                          variant="ghost"
                          className={cn(
                            "h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                          )}
                          data-snapdom-ignore="true"
                        />
                      </div>
                  </div>
                  <div className="p-2 bg-muted/20 rounded-lg relative group">
                      <div className="text-xs text-muted-foreground">{t("stats.removed")}</div>
                      <div className="font-bold text-red-500 flex items-center justify-center gap-2">
                        {result.stats.removed}
                        <CopyButton
                          text={result.stats.removed.toString()}
                          size="icon"
                          variant="ghost"
                          className={cn(
                            "h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                          )}
                          data-snapdom-ignore="true"
                        />
                      </div>
                  </div>
               </div>
            
               <div className="flex items-center justify-between">
                  <Label>{t("output")}</Label> 
                </div>
                <div className="relative group">
                  <ToolTextarea
                    value={result.text}
                    onChange={() => {}}
                    readOnly={true}
                    className="min-h-[300px] font-mono bg-background"
                    showCopyButton={true}
                  />
                </div>
            </div>
          )}
        </ToolResult>
      </div>
    </ToolCard>
    </>
  );
}

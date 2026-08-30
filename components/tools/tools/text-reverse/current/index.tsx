"use client";

import { useMemo, useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { ToolCard, ToolResult } from "@/components/tools/tool-ui";
import { ToolTextarea } from "@/components/tools/common/ToolTextarea";
import { CopyButton } from "@/components/tools/common/CopyButton";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RotateCcw, ArrowRightLeft, FlipHorizontal, FlipVertical } from "lucide-react";
import { useToolTracking } from "@/hooks/use-tool-tracking";

interface ToolInfo {
  id?: string | number;
  price?: number;
  title?: string;
  name?: string;
  icon?: string;
  slug?: string;
}

export default function TextReverse({ toolInfo }: { toolInfo?: ToolInfo }) {
  const t = useTranslations("tool");
  
  // 工具埋点
  const { trackUsage } = useToolTracking({
    tool: toolInfo,
    debounceMs: 3000
  });

  const [input, setInput] = useState("");
  const [flipMode, setFlipMode] = useState<"horizontal" | "vertical">("horizontal");

  // 实时计算
  const result = useMemo(() => {
    if (!input) return "";
    
    if (flipMode === "horizontal") {
      // 水平翻转：保持行序，仅反转每一行的字符顺序
      return input
        .split("\n")
        .map(line => line.split("").reverse().join(""))
        .join("\n");
    } else {
      // 垂直翻转：行顺序反转
      return input.split("\n").reverse().join("\n");
    }
  }, [input, flipMode]);

  // 有结果时上报使用事件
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
            <div className="space-y-3">
              <Label>{t("labels.flipMode") || "翻转模式"}</Label>
              <Tabs value={flipMode} onValueChange={(v) => setFlipMode(v as "horizontal" | "vertical")}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="horizontal">
                    <FlipHorizontal className="w-4 h-4 mr-2" />
                    {t("labels.horizontal") || "水平翻转"}
                  </TabsTrigger>
                  <TabsTrigger value="vertical">
                    <FlipVertical className="w-4 h-4 mr-2" />
                    {t("labels.vertical") || "垂直翻转"}
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div className="space-y-2">
              <Label>{t("labels.input")}</Label>
              <ToolTextarea
                value={input}
                className="h-[200px]"
                exampleText={t("exampleText") || "Hello\nWorld\n123"}
                showExampleButton={true}
                showPasteButton={true}
                showClearButton={true}
                showCharCount={true}
                maxLength={10000}
                disabled={false}
                readOnly={false}
                onChange={(value) => setInput(value)}
              />
            </div>
          </div>
        </div>

        <ToolResult
          isEmpty={!input}
          emptyMessage={t("emptyState")}
          emptyIcon={<ArrowRightLeft className="h-12 w-12" />}
          className="min-h-[400px]"
        >
          <div className="space-y-4 h-full flex flex-col">
            <div className="flex justify-between items-center relative group">
              <Label>{t("results.output")}</Label>
              <CopyButton
                text={result}
                size="icon"
                variant="ghost"
                className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                data-snapdom-ignore="true"
              />
            </div>
            
            <div className="relative group flex-1">
              <ToolTextarea
                value={result}
                onChange={() => {}}
                className="h-full"
                readOnly={true}
                showCopyButton={false}
                showPasteButton={false}
                showClearButton={false}
                showCharCount={true}
              />
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <CopyButton
                  text={result}
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8"
                  data-snapdom-ignore="true"
                />
              </div>
            </div>
          </div>
        </ToolResult>
      </div>
    </ToolCard>
  );
}

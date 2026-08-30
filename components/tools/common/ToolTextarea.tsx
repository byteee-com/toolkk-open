"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { ClipboardPaste, FileText, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { forwardRef, useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { CopyButton } from "./CopyButton";

interface ToolTextareaProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
  hint?: string;
  minHeight?: string;
  disabled?: boolean;
  readOnly?: boolean;
  maxLength?: number;
  className?: string;

  // 功能开关
  showCharCount?: boolean;
  showCopyButton?: boolean;
  showPasteButton?: boolean;
  showClearButton?: boolean;
  showExampleButton?: boolean;

  // 数据
  exampleText?: string;

  // 回调
  onCopySuccess?: () => void;
  onPasteSuccess?: () => void;
  onClearSuccess?: () => void;
}

export const ToolTextarea = forwardRef<HTMLTextAreaElement, ToolTextareaProps>(
  (
    {
      value,
      onChange,
      label,
      placeholder,
      hint,
      minHeight = "min-h-[150px]",
      disabled = false,
      readOnly = false,
      showCharCount = true,
      maxLength,
      showCopyButton = false,
      showPasteButton = true,
      showClearButton = true,
      showExampleButton = true,
      exampleText,
      className,
      onCopySuccess,
      onPasteSuccess,
      onClearSuccess,
    },
    ref
  ) => {
    const t = useTranslations("tool");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
      setMounted(true);
    }, []);

    // 粘贴功能
    const handlePaste = useCallback(async () => {
      if (disabled || readOnly) return;

      try {
        const text = await navigator.clipboard.readText();
        onChange(text);
        toast.success(t("pasteSuccess") || "已粘贴");
        onPasteSuccess?.();
      } catch (error) {
        toast.error(t("pasteFailed"));
      }
    }, [disabled, readOnly, onChange, onPasteSuccess, t]);

    // 清空功能
    const handleClear = useCallback(() => {
      if (disabled || readOnly) return;
      onChange("");
      onClearSuccess?.();
    }, [disabled, readOnly, onChange, onClearSuccess]);

    // 加载示例
    const handleLoadExample = useCallback(() => {
      if (disabled || readOnly || !exampleText) return;
      onChange(exampleText);
    }, [disabled, readOnly, exampleText, onChange]);

    // 字符统计
    const charCount = value.length;
    const charCountText = maxLength
      ? `${charCount} / ${maxLength}`
      : `${charCount} ${t("chars")}`;

    // 渲染图标按钮
    const renderActionButton = (
      icon: React.ReactNode,
      onClick: () => void,
      tooltip: string,
      isDisabled: boolean,
      activeColorClass?: string
    ) => (
      <TooltipProvider delayDuration={300}>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClick}
              disabled={isDisabled}
              className={cn(
                "h-8 w-8 transition-colors hover:bg-muted", // 稍微调大一点，放在外部不那么拥挤
                activeColorClass
              )}
            >
              {icon}
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>{tooltip}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );

    return (
      <div className={cn("space-y-2 flex flex-col", className)}>
        {/* 顶部栏：标签（左） + 操作按钮（右） */}
        <div className="flex items-center justify-between min-h-[32px] shrink-0">
          {label ? <Label>{label}</Label> : <div />} {/* 占位符确保 justify-between 正常工作 */}

          <div className="flex items-center gap-1">
            {/* 粘贴 */}
            {showPasteButton && !readOnly && !disabled && (
              renderActionButton(
                <ClipboardPaste className="h-4 w-4" />,
                handlePaste,
                t("paste"),
                false
              )
            )}

            {/* 示例 */}
            {showExampleButton && exampleText && !readOnly && !disabled && (
              renderActionButton(
                <FileText className="h-4 w-4" />,
                handleLoadExample,
                t("example"),
                false
              )
            )}

            {/* 复制 - 使用 CopyButton 组件 */}
            {showCopyButton && (
              <CopyButton
                text={value}
                size="icon"
                variant="ghost"
                className="h-8 w-8"
                disabled={!value}
                onCopySuccess={onCopySuccess}
              />
            )}

            {/* 清空 */}
            {showClearButton && !readOnly && !disabled && (
              renderActionButton(
                <RotateCcw className="h-4 w-4" />,
                handleClear,
                t("actions.clear"),
                !value
              )
            )}
          </div>
        </div>

        <div className="relative group flex-1 flex flex-col min-h-0" suppressHydrationWarning>
          {mounted ? (
            <Textarea
              ref={ref}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={placeholder}
              disabled={disabled}
              readOnly={readOnly}
              maxLength={maxLength}
              className={cn(
                minHeight,
                "resize-none font-mono flex-1 h-full"
              )}
              suppressHydrationWarning
            />
          ) : (
            <div
              aria-hidden="true"
              className={cn(
                minHeight,
                "w-full rounded-md border border-input bg-background"
              )}
            />
          )}

          {/* 右下角字符统计 - 依然保留在内部右下角，因为这个位置通常是空的 */}
          {showCharCount && (
            <div className="absolute bottom-2 right-2 pointer-events-none">
              <span className="text-[10px] text-muted-foreground bg-background/80 backdrop-blur-sm px-1.5 py-0.5 rounded border shadow-sm">
                {charCountText}
              </span>
            </div>
          )}
        </div>

        {hint && <p className="text-xs text-muted-foreground shrink-0">{hint}</p>}
      </div>
    );
  }
);

ToolTextarea.displayName = "ToolTextarea";

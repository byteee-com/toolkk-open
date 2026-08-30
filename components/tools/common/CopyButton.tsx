"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import copy from "copy-to-clipboard";
import { Check, Copy } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCallback, useState } from "react";
import { toast } from "react-hot-toast";

interface CopyButtonProps {
  /**
   * 要复制的文本内容
   */
  text: string;
  /**
   * 按钮文本（可选，默认使用翻译）
   */
  label?: string;
  /**
   * 按钮大小
   */
  size?: "default" | "sm" | "lg" | "icon";
  /**
   * 按钮样式变体
   */
  variant?: "default" | "outline" | "ghost" | "destructive" | "secondary" | "link";
  /**
   * 自定义类名
   */
  className?: string;
  /**
   * 复制成功后的回调
   */
  onCopySuccess?: () => void;
  /**
   * 复制失败后的回调
   */
  onCopyError?: (error: Error) => void;
  /**
   * 是否禁用
   */
  disabled?: boolean;
  /**
   * 复制成功状态持续时间（毫秒），默认 2000ms
   */
  successDuration?: number;
  /**
   * 用于截图时忽略该元素
   */
  "data-snapdom-ignore"?: string;
}

/**
 * 通用复制按钮组件
 * 
 * 特点：
 * - 使用 copy-to-clipboard 库，兼容各种浏览器和 WebView 环境
 * - 复制成功后图标变为绿色勾号
 * - 显示 toast 提示
 * - 2秒后自动恢复原状态
 * - 支持自定义文本、样式和回调
 * - 支持图标模式（size="icon"）不显示文字
 * 
 * @example
 * ```tsx
 * <CopyButton text="要复制的内容" />
 * <CopyButton text="要复制的内容" label="复制" size="sm" variant="ghost" />
 * <CopyButton text="要复制的内容" size="icon" />
 * ```
 */
export function CopyButton({
  text,
  label,
  size = "sm",
  variant = "outline",
  className,
  onCopySuccess,
  onCopyError,
  disabled = false,
  successDuration = 2000,
  "data-snapdom-ignore": dataSnapdomIgnore,
}: CopyButtonProps) {
  const t = useTranslations("common.copyButton");
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    if (!text || disabled) return;

    try {
      // 使用 copy-to-clipboard 库进行复制
      const success = copy(text, {
        format: "text/plain",
      });

      if (success) {
        setCopied(true);
        toast.success(t("copied"));
        onCopySuccess?.();
        setTimeout(() => setCopied(false), successDuration);
      } else {
        throw new Error("复制失败");
      }
    } catch (error) {
      const err = error instanceof Error ? error : new Error("复制失败");
      toast.error(t("copyFailed"));
      onCopyError?.(err);
    }
  }, [text, disabled, onCopySuccess, onCopyError, successDuration, t]);

  const isIconOnly = size === "icon";

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      onClick={handleCopy}
      disabled={disabled || !text}
      className={cn(isIconOnly && "min-h-11 min-w-11", className)}
      data-snapdom-ignore={dataSnapdomIgnore}
    >
      {copied ? (
        <Check className={cn("h-4 w-4 text-green-500", !isIconOnly && "mr-2")} />
      ) : (
        <Copy className={cn("h-4 w-4", !isIconOnly && "mr-2")} />
      )}
      {!isIconOnly && (label || t("copy"))}
    </Button>
  );
}

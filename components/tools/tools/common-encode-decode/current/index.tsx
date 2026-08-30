"use client";

import { ToolTabs } from "@/components/tools/common/ToolTabs";
import EncoderDecoderTool from "@/components/tools/encoder-decoder-tool";
import { useToolTracking } from "@/hooks/use-tool-tracking";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";
import { getEncoderConfig, getSupportedEncoders } from "./encoder-configs";

interface ToolInfo {
  id?: string | number;
  price?: number;
  title?: string;
  name?: string;
  icon?: string;
  slug?: string;
}

interface CommonEncoderToolProps {
  slug?: string;
  toolInfo?: ToolInfo;
}

/**
 * 通用编码器工具组件
 * 根据 slug 动态加载对应的编码器配置
 * 支持 Tab 切换不同的编码器
 * 
 * 使用示例：
 * <CommonEncoderTool slug="base64-encode-decode" />
 */
export default function CommonEncoderTool({ slug, toolInfo }: CommonEncoderToolProps) {
  const t = useTranslations("tool");

  // 工具埋点：浏览事件自动上报，使用事件需手动调用 trackUsage
  const { trackUsage } = useToolTracking({
    tool: toolInfo,
    debounceMs: 3000  // 实时计算工具，3秒防抖
  });

  // 将 supportedEncoders 转换为 ToolTabs 需要的格式
  const encoderTabs = useMemo(() => getSupportedEncoders(), []);
  const currentEncoder = slug || 'base64-encode-decode';

  // 跟踪结果变化，用于上报使用事件
  const [hasResult, setHasResult] = useState(false);

  // 有结果时触发使用埋点
  useEffect(() => {
    if (hasResult) {
      trackUsage();
    }
  }, [hasResult, trackUsage]);

  if (!slug) {
    return (
      <div className="p-8 text-center border border-red-200 rounded-lg bg-red-50">
        <p className="text-red-600">错误: 未提供 slug 参数</p>
        <p className="text-sm text-red-500 mt-2">Error: No slug provided</p>
      </div>
    );
  }

  const config = getEncoderConfig(slug, t);

  if (!config) {
    return (
      <div className="p-8 text-center border border-red-200 rounded-lg bg-red-50">
        <p className="text-red-600">
          未找到编码器配置: {slug}
        </p>
        <p className="text-sm text-red-500 mt-2">
          Encoder configuration not found for: {slug}
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-4">
      {/* Encoder Selector - 使用 ToolTabs 组件，自动处理桌面端 Tabs / 移动端 Select */}
      <ToolTabs
        tabs={encoderTabs}
        currentValue={currentEncoder}
        layout="wrap"
      />

      {/* Encoder Tool */}
      <EncoderDecoderTool
        config={config}
        onResultChange={setHasResult}
      />
    </div>
  );
}

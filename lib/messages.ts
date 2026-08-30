import type { PublicTool, ToolLocale } from "@/lib/tools";

import zhCommonEncoder from "@/messages/zh/tools/common-encode-decode.json";
import zhLineCount from "@/messages/zh/tools/text-line-count.json";
import zhTextDeduplication from "@/messages/zh/tools/text-deduplication.json";
import zhTextReverse from "@/messages/zh/tools/text-reverse.json";
import zhTimestamp from "@/messages/zh/tools/unix-timestamp-converter.json";
import zhWordCount from "@/messages/zh/tools/word-count.json";
import enCommonEncoder from "@/messages/en/tools/common-encode-decode.json";
import enLineCount from "@/messages/en/tools/text-line-count.json";
import enTextDeduplication from "@/messages/en/tools/text-deduplication.json";
import enTextReverse from "@/messages/en/tools/text-reverse.json";
import enTimestamp from "@/messages/en/tools/unix-timestamp-converter.json";
import enWordCount from "@/messages/en/tools/word-count.json";
import zhTWCommonEncoder from "@/messages/zh-TW/tools/common-encode-decode.json";
import zhTWLineCount from "@/messages/zh-TW/tools/text-line-count.json";
import zhTWTextDeduplication from "@/messages/zh-TW/tools/text-deduplication.json";
import zhTWTextReverse from "@/messages/zh-TW/tools/text-reverse.json";
import zhTWTimestamp from "@/messages/zh-TW/tools/unix-timestamp-converter.json";
import zhTWWordCount from "@/messages/zh-TW/tools/word-count.json";

const base = {
  zh: {
    common: { copyButton: { copy: "复制", copied: "已复制到剪贴板", copyFailed: "复制失败" } },
    tool: {
      chars: "字符",
      encode: "编码",
      decode: "解码",
      input: "输入",
      inputPlaceholder: "输入或粘贴文本…",
      outputPlaceholder: "结果会显示在这里…",
      paste: "粘贴",
      pasteSuccess: "粘贴成功",
      pasteFailed: "无法读取剪贴板",
      example: "示例",
      actions: { clear: "清空", copy: "复制" },
    },
  },
  en: {
    common: { copyButton: { copy: "Copy", copied: "Copied to clipboard", copyFailed: "Copy failed" } },
    tool: {
      chars: "chars",
      encode: "Encode",
      decode: "Decode",
      input: "Input",
      inputPlaceholder: "Type or paste text…",
      outputPlaceholder: "The result will appear here…",
      paste: "Paste",
      pasteSuccess: "Pasted",
      pasteFailed: "Could not read the clipboard",
      example: "Example",
      actions: { clear: "Clear", copy: "Copy" },
    },
  },
  "zh-TW": {
    common: { copyButton: { copy: "複製", copied: "已複製到剪貼簿", copyFailed: "複製失敗" } },
    tool: {
      chars: "字元",
      encode: "編碼",
      decode: "解碼",
      input: "輸入",
      inputPlaceholder: "輸入或貼上文字…",
      outputPlaceholder: "結果會顯示在這裡…",
      paste: "貼上",
      pasteSuccess: "貼上成功",
      pasteFailed: "無法讀取剪貼簿",
      example: "範例",
      actions: { clear: "清除", copy: "複製" },
    },
  },
};

const toolMessages = {
  zh: {
    "common-encode-decode": zhCommonEncoder,
    "text-line-count": zhLineCount,
    "text-deduplication": zhTextDeduplication,
    "text-reverse": zhTextReverse,
    "unix-timestamp-converter": zhTimestamp,
    "word-count": zhWordCount,
  },
  en: {
    "common-encode-decode": enCommonEncoder,
    "text-line-count": enLineCount,
    "text-deduplication": enTextDeduplication,
    "text-reverse": enTextReverse,
    "unix-timestamp-converter": enTimestamp,
    "word-count": enWordCount,
  },
  "zh-TW": {
    "common-encode-decode": zhTWCommonEncoder,
    "text-line-count": zhTWLineCount,
    "text-deduplication": zhTWTextDeduplication,
    "text-reverse": zhTWTextReverse,
    "unix-timestamp-converter": zhTWTimestamp,
    "word-count": zhTWWordCount,
  },
};

export function getMessages(locale: ToolLocale, tool: PublicTool) {
  const localeMessages = toolMessages[locale] as Record<string, Record<string, unknown>>;
  const specific = localeMessages[tool.translation] ?? {};

  return {
    common: base[locale].common,
    tool: tool.namespace === "tool" ? { ...base[locale].tool, ...specific } : base[locale].tool,
    tools: tool.namespace === "tools" ? { [tool.slug]: specific } : {},
  };
}

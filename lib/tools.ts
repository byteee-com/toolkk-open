export type ToolLocale = "zh" | "en";

export type ToolComponentKey =
  | "encoder"
  | "text-reverse"
  | "text-line-count"
  | "word-count"
  | "text-deduplication"
  | "unix-timestamp-converter";

export interface PublicTool {
  slug: string;
  component: ToolComponentKey;
  translation: string;
  namespace: "tool" | "tools";
  title: Record<ToolLocale, string>;
  description: Record<ToolLocale, string>;
  category: Record<ToolLocale, string>;
}

export const PUBLIC_TOOLS: PublicTool[] = [
  {
    slug: "base64-encode-decode",
    component: "encoder",
    translation: "common-encode-decode",
    namespace: "tool",
    title: { zh: "Base64 编解码", en: "Base64 Encoder & Decoder" },
    description: { zh: "在浏览器中完成 Base64 编码和解码。", en: "Encode and decode Base64 entirely in your browser." },
    category: { zh: "编码", en: "Encoding" },
  },
  {
    slug: "url-encode-decode",
    component: "encoder",
    translation: "common-encode-decode",
    namespace: "tool",
    title: { zh: "URL 编解码", en: "URL Encoder & Decoder" },
    description: { zh: "安全处理 URL 和查询参数中的特殊字符。", en: "Safely transform special characters in URLs and query strings." },
    category: { zh: "编码", en: "Encoding" },
  },
  {
    slug: "html-encode-decode",
    component: "encoder",
    translation: "common-encode-decode",
    namespace: "tool",
    title: { zh: "HTML 实体编解码", en: "HTML Entity Encoder & Decoder" },
    description: { zh: "转换 HTML 特殊字符和实体。", en: "Convert HTML special characters and entities." },
    category: { zh: "编码", en: "Encoding" },
  },
  {
    slug: "text-reverse",
    component: "text-reverse",
    translation: "text-reverse",
    namespace: "tool",
    title: { zh: "文本翻转", en: "Text Reverser" },
    description: { zh: "按字符或按行反转文本。", en: "Reverse text by characters or by lines." },
    category: { zh: "文本", en: "Text" },
  },
  {
    slug: "word-count",
    component: "word-count",
    translation: "word-count",
    namespace: "tools",
    title: { zh: "字数统计", en: "Word Counter" },
    description: { zh: "统计字符、单词、行和段落。", en: "Count characters, words, lines, and paragraphs." },
    category: { zh: "文本", en: "Text" },
  },
  {
    slug: "text-line-count",
    component: "text-line-count",
    translation: "text-line-count",
    namespace: "tool",
    title: { zh: "文本行数统计", en: "Line Counter" },
    description: { zh: "统计文本总行数和非空行数。", en: "Count total and non-empty lines in text." },
    category: { zh: "文本", en: "Text" },
  },
  {
    slug: "text-deduplication",
    component: "text-deduplication",
    translation: "text-deduplication",
    namespace: "tools",
    title: { zh: "文本去重", en: "Text Deduplicator" },
    description: { zh: "按行去除重复文本并保留原始顺序。", en: "Remove duplicate lines while preserving their order." },
    category: { zh: "文本", en: "Text" },
  },
  {
    slug: "unix-timestamp-converter",
    component: "unix-timestamp-converter",
    translation: "unix-timestamp-converter",
    namespace: "tool",
    title: { zh: "Unix 时间戳转换", en: "Unix Timestamp Converter" },
    description: { zh: "在时间戳与日期时间之间转换。", en: "Convert between Unix timestamps and date-time values." },
    category: { zh: "时间", en: "Date & Time" },
  },
];

export const PUBLIC_TOOL_SLUGS = new Set(PUBLIC_TOOLS.map((tool) => tool.slug));

export function getPublicTool(slug: string) {
  return PUBLIC_TOOLS.find((tool) => tool.slug === slug);
}

export function normalizeLocale(value: string): ToolLocale {
  return value === "en" ? "en" : "zh";
}

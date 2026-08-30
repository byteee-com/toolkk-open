export type ToolLocale = "zh" | "zh-TW" | "en";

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
    title: { zh: "Base64 编解码", "zh-TW": "Base64 編解碼", en: "Base64 Encoder & Decoder" },
    description: { zh: "在浏览器中完成 Base64 编码和解码。", "zh-TW": "在瀏覽器中完成 Base64 編碼和解碼。", en: "Encode and decode Base64 entirely in your browser." },
    category: { zh: "编码", "zh-TW": "編碼", en: "Encoding" },
  },
  {
    slug: "url-encode-decode",
    component: "encoder",
    translation: "common-encode-decode",
    namespace: "tool",
    title: { zh: "URL 编解码", "zh-TW": "URL 編解碼", en: "URL Encoder & Decoder" },
    description: { zh: "安全处理 URL 和查询参数中的特殊字符。", "zh-TW": "安全處理 URL 和查詢參數中的特殊字元。", en: "Safely transform special characters in URLs and query strings." },
    category: { zh: "编码", "zh-TW": "編碼", en: "Encoding" },
  },
  {
    slug: "html-encode-decode",
    component: "encoder",
    translation: "common-encode-decode",
    namespace: "tool",
    title: { zh: "HTML 实体编解码", "zh-TW": "HTML 實體編解碼", en: "HTML Entity Encoder & Decoder" },
    description: { zh: "转换 HTML 特殊字符和实体。", "zh-TW": "轉換 HTML 特殊字元和實體。", en: "Convert HTML special characters and entities." },
    category: { zh: "编码", "zh-TW": "編碼", en: "Encoding" },
  },
  {
    slug: "text-reverse",
    component: "text-reverse",
    translation: "text-reverse",
    namespace: "tool",
    title: { zh: "文本翻转", "zh-TW": "文字翻轉", en: "Text Reverser" },
    description: { zh: "按字符或按行反转文本。", "zh-TW": "按字元或按行反轉文字。", en: "Reverse text by characters or by lines." },
    category: { zh: "文本", "zh-TW": "文字", en: "Text" },
  },
  {
    slug: "word-count",
    component: "word-count",
    translation: "word-count",
    namespace: "tools",
    title: { zh: "字数统计", "zh-TW": "字數統計", en: "Word Counter" },
    description: { zh: "统计字符、单词、行和段落。", "zh-TW": "統計字元、單字、行和段落。", en: "Count characters, words, lines, and paragraphs." },
    category: { zh: "文本", "zh-TW": "文字", en: "Text" },
  },
  {
    slug: "text-line-count",
    component: "text-line-count",
    translation: "text-line-count",
    namespace: "tool",
    title: { zh: "文本行数统计", "zh-TW": "文字行數統計", en: "Line Counter" },
    description: { zh: "统计文本总行数和非空行数。", "zh-TW": "統計文字總行數和非空行數。", en: "Count total and non-empty lines in text." },
    category: { zh: "文本", "zh-TW": "文字", en: "Text" },
  },
  {
    slug: "text-deduplication",
    component: "text-deduplication",
    translation: "text-deduplication",
    namespace: "tools",
    title: { zh: "文本去重", "zh-TW": "文字去重", en: "Text Deduplicator" },
    description: { zh: "按行去除重复文本并保留原始顺序。", "zh-TW": "按行移除重複文字並保留原始順序。", en: "Remove duplicate lines while preserving their order." },
    category: { zh: "文本", "zh-TW": "文字", en: "Text" },
  },
  {
    slug: "unix-timestamp-converter",
    component: "unix-timestamp-converter",
    translation: "unix-timestamp-converter",
    namespace: "tool",
    title: { zh: "Unix 时间戳转换", "zh-TW": "Unix 時間戳轉換", en: "Unix Timestamp Converter" },
    description: { zh: "在时间戳与日期时间之间转换。", "zh-TW": "在時間戳與日期時間之間轉換。", en: "Convert between Unix timestamps and date-time values." },
    category: { zh: "时间", "zh-TW": "時間", en: "Date & Time" },
  },
];

export const PUBLIC_TOOL_SLUGS = new Set(PUBLIC_TOOLS.map((tool) => tool.slug));

export function getPublicTool(slug: string) {
  return PUBLIC_TOOLS.find((tool) => tool.slug === slug);
}

export function normalizeLocale(value: string): ToolLocale {
  if (value === "en" || value === "zh-TW") return value;
  return "zh";
}

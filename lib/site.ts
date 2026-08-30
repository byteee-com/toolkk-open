import type { ToolLocale } from "@/lib/tools";

export const MAIN_SITE_URL = "https://www.toolkk.com";
export const REPOSITORY_URL =
  process.env.NEXT_PUBLIC_REPOSITORY_URL ?? "https://github.com/byteee-com/toolkk-open";

export const SUPPORTED_LOCALES: ToolLocale[] = ["zh", "zh-TW", "en"];

export function isSupportedLocale(value: string): value is ToolLocale {
  return SUPPORTED_LOCALES.some((locale) => locale === value);
}

export function getMainToolUrl(locale: ToolLocale, slug: string) {
  const localePrefix = locale === "zh" ? "" : `/${locale}`;
  return `${MAIN_SITE_URL}${localePrefix}/tools/${encodeURIComponent(slug)}`;
}

export const LOCALE_LABELS: Record<ToolLocale, string> = {
  zh: "简体中文",
  "zh-TW": "繁體中文",
  en: "English",
};

export const SITE_COPY = {
  zh: {
    brand: "工具匠开源版本",
    language: "切换语言",
    theme: "切换主题",
    lightTheme: "切换到浅色主题",
    darkTheme: "切换到深色主题",
    nav: { tools: "开放工具", about: "项目介绍", contributing: "参与共建" },
    eyebrow: "TOOLKK · OPEN WIDGETS",
    title: "把实用的小工具，开放给每一位开发者。",
    intro: "第一阶段只保留核心 Widget：无需登录、没有付费，也不依赖工具匠后端。所有输入都在浏览器本地处理。",
    tools: "开放工具",
    source: "源码包含在当前仓库",
    about: {
      label: "关于项目",
      title: "一个轻量、可共建的工具生态起点",
      body: "工具匠开源版本从主站拆分而来，专注于免费、纯前端、可独立运行的小工具。开发者可以阅读源码、改进现有工具，并通过代码贡献发布新的工具。账户、支付、搜索、私有接口和生产后端不在本阶段范围内。",
    },
    copyright: {
      title: "版权与许可",
      body: "仓库代码采用 Apache License 2.0。工具匠名称、Logo 与品牌资产不随代码许可证授权；第三方依赖仍遵循各自的许可证。",
    },
    contributing: {
      label: "参与共建",
      title: "代码提交规则",
      intro: "首阶段保持边界清晰。提交新的工具或改进前，请确认：",
      rules: [
        "工具必须能在浏览器中独立运行，不依赖私有 API、数据库或环境密钥。",
        "不加入登录、付费、用户追踪、广告或与核心 Widget 无关的功能。",
        "界面文案需要同时提供简体中文、繁體中文和 English。",
        "每个工具保持目录独立，提交前通过 typecheck、lint 和 build。",
        "一次 Pull Request 聚焦一个工具或一个明确改动，并说明测试方式。",
      ],
      document: "查看完整贡献指南",
    },
    footer: { repository: "开源仓库", mainSite: "工具匠主网站", rights: "工具匠贡献者" },
    toolPage: { back: "全部工具", local: "浏览器本地运行", openOriginal: "在工具匠打开" },
  },
  "zh-TW": {
    brand: "工具匠開源版本",
    language: "切換語言",
    theme: "切換主題",
    lightTheme: "切換到淺色主題",
    darkTheme: "切換到深色主題",
    nav: { tools: "開放工具", about: "專案介紹", contributing: "參與共建" },
    eyebrow: "TOOLKK · OPEN WIDGETS",
    title: "把實用的小工具，開放給每一位開發者。",
    intro: "第一階段只保留核心 Widget：無需登入、沒有付費，也不依賴工具匠後端。所有輸入都在瀏覽器本機處理。",
    tools: "開放工具",
    source: "原始碼包含在目前的儲存庫",
    about: {
      label: "關於專案",
      title: "一個輕量、可共建的工具生態起點",
      body: "工具匠開源版本從主站拆分而來，專注於免費、純前端、可獨立執行的小工具。開發者可以閱讀原始碼、改進現有工具，並透過程式碼貢獻發佈新工具。帳戶、付款、搜尋、私有介面和正式後端不在本階段範圍內。",
    },
    copyright: {
      title: "版權與授權",
      body: "儲存庫程式碼採用 Apache License 2.0。工具匠名稱、Logo 與品牌資產不隨程式碼授權；第三方相依套件仍遵循各自的授權條款。",
    },
    contributing: {
      label: "參與共建",
      title: "程式碼提交規則",
      intro: "首階段保持邊界清晰。提交新工具或改進前，請確認：",
      rules: [
        "工具必須能在瀏覽器中獨立執行，不依賴私有 API、資料庫或環境密鑰。",
        "不加入登入、付費、使用者追蹤、廣告或與核心 Widget 無關的功能。",
        "介面文案需要同時提供簡體中文、繁體中文和 English。",
        "每個工具保持目錄獨立，提交前通過 typecheck、lint 和 build。",
        "一次 Pull Request 聚焦一個工具或一項明確改動，並說明測試方式。",
      ],
      document: "查看完整貢獻指南",
    },
    footer: { repository: "開源儲存庫", mainSite: "工具匠主網站", rights: "工具匠貢獻者" },
    toolPage: { back: "全部工具", local: "瀏覽器本機執行", openOriginal: "在工具匠開啟" },
  },
  en: {
    brand: "ToolKK Open Source",
    language: "Change language",
    theme: "Change theme",
    lightTheme: "Switch to light theme",
    darkTheme: "Switch to dark theme",
    nav: { tools: "Open tools", about: "About", contributing: "Contribute" },
    eyebrow: "TOOLKK · OPEN WIDGETS",
    title: "Useful little tools, open to every developer.",
    intro: "Phase one contains only the core widgets: no account, payments, or ToolKK backend. Every input is processed locally in your browser.",
    tools: "Open tools",
    source: "Source included in this repository",
    about: {
      label: "About the project",
      title: "A lightweight starting point for an open tool ecosystem",
      body: "ToolKK Open Source is extracted from the main website and focuses on free, frontend-only tools that run independently. Developers can inspect the source, improve existing tools, and contribute new ones. Accounts, payments, search, private APIs, and the production backend are outside this phase.",
    },
    copyright: {
      title: "Copyright and license",
      body: "Repository code is licensed under Apache License 2.0. The ToolKK name, logo, and brand assets are not licensed with the code. Third-party dependencies remain subject to their own licenses.",
    },
    contributing: {
      label: "Contribute",
      title: "Code contribution rules",
      intro: "Phase one keeps a clear boundary. Before submitting a tool or improvement, confirm that:",
      rules: [
        "The tool runs independently in the browser without private APIs, databases, or environment secrets.",
        "It adds no login, payment, user tracking, advertising, or features unrelated to the core widget.",
        "Interface copy is provided in Simplified Chinese, Traditional Chinese, and English.",
        "Each tool stays self-contained and passes typecheck, lint, and build before submission.",
        "Each pull request focuses on one tool or one clear change and explains how it was tested.",
      ],
      document: "Read the full contribution guide",
    },
    footer: { repository: "Source repository", mainSite: "ToolKK main website", rights: "ToolKK contributors" },
    toolPage: { back: "All tools", local: "Runs locally in your browser", openOriginal: "Open on ToolKK" },
  },
} satisfies Record<ToolLocale, unknown>;

export function localeToLanguageTag(locale: ToolLocale) {
  if (locale === "zh-TW") return "zh-Hant";
  return locale === "zh" ? "zh-CN" : "en";
}

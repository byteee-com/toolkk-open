import type { ToolLocale } from "@/lib/tools";

export const MAIN_SITE_URL = "https://www.toolkk.com";
export const REPOSITORY_URL =
  process.env.NEXT_PUBLIC_REPOSITORY_URL ?? "https://github.com/byteee-com/toolkk-open";
export const MINI_PROGRAM_URL =
  "weixin://dl/business/?appid=wxfe4483d822caa696&path=pages/discover/index&env_version=release";

export const SUPPORTED_LOCALES: ToolLocale[] = ["zh", "zh-TW", "en"];

export function isSupportedLocale(value: string): value is ToolLocale {
  return SUPPORTED_LOCALES.some((locale) => locale === value);
}

export function getMainSiteUrl(locale: ToolLocale, pathname = "") {
  const localePrefix = locale === "zh" ? "" : `/${locale}`;
  const normalizedPath = pathname && !pathname.startsWith("/") ? `/${pathname}` : pathname;
  return `${MAIN_SITE_URL}${localePrefix}${normalizedPath}`;
}

export function getMainToolUrl(locale: ToolLocale, slug: string) {
  return getMainSiteUrl(locale, `/tools/${encodeURIComponent(slug)}`);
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
    home: {
      eyebrow: "TOOLKK · OPEN",
      title: "开放工具，共建生态",
      intro: "把实用的小工具开放给每一位开发者，一起让好用的工具持续生长。",
      collaborationAlt: "工具匠与开发者共同构建开放工具",
      primary: "浏览开放工具",
      secondary: "了解工具匠",
      features: [
        { title: "本地运行", description: "数据留在你的设备" },
        { title: "浏览器处理", description: "打开即可直接使用" },
        { title: "无广告", description: "保持纯净与专注" },
        { title: "无付费门槛", description: "开放工具免费使用" },
      ],
      toolsTitle: "开放工具",
      toolsIntro: "第一阶段开放的核心 Widget",
      project: {
        label: "认识工具匠",
        title: "从一个网站，到多端工具生态",
        body: "了解工具匠网站、APP 与小程序，以及我们为什么把一部分工具开放出来。",
        products: ["网站", "APP", "小程序"],
        action: "查看项目介绍",
      },
      contribute: {
        label: "参与共建",
        title: "让下一个好工具，由社区共同完成",
        body: "从检索主站、Fork 仓库到提交 Pull Request，每一步都有清晰说明。",
        steps: ["Fork", "开发", "提交", "合并"],
        action: "查看参与流程",
      },
    },
    project: {
      eyebrow: "ABOUT TOOLKK",
      title: "工具匠，把趁手的工具带到每个需要它的地方",
      intro: "工具匠是一站式效率工具生态，覆盖网站、APP 与小程序。开源版本从中开放一批适合浏览器本地运行的免费 Widget，让开发者能够阅读、改进并共同发布工具。",
      overviewLabel: "产品形态",
      overviewTitle: "一个工具生态，三种使用入口",
      overviewIntro: "无论在桌面浏览器还是移动设备，都可以选择最顺手的方式使用工具匠。",
      products: {
        website: { label: "工具匠网站", title: "1000+ 在线工具的一站式入口", body: "覆盖计算、换算、图片、PDF、二维码、开发与效率场景，打开网页即可使用。", action: "访问工具匠网站" },
        app: { label: "工具匠 APP", title: "把常用工具装进口袋", body: "在移动设备上浏览、收藏并使用工具，下载渠道与可用版本以官网为准。", action: "前往下载中心", qr: "扫码查看下载入口" },
        miniProgram: { label: "工具匠小程序", title: "在微信里即开即用", body: "无需额外安装，在微信小程序中快速找到日常需要的工具。", action: "打开微信小程序", qr: "微信扫码打开小程序" },
      },
      philosophyLabel: "开放理念",
      philosophyTitle: "开放不是复制主站，而是建立清晰的共建边界",
      openSource: { title: "开放可独立运行的核心工具", body: "开源仓库聚焦纯前端 Widget，不包含账号、付费、搜索、私有接口与工具匠生产后端。输入默认在浏览器本地处理。" },
      coBuild: { title: "让贡献可以被长期维护", body: "统一组件、主题与多语言规范，保持每个工具目录独立，让社区贡献能够清晰评审、稳定发布。" },
      contributeLabel: "参与共建",
      contributeTitle: "从想法到合并，按这条路径开始",
      contributeIntro: "提交前先确认工具边界与主站现状，能减少重复建设，也让评审更高效。",
      workflow: [
        { title: "检索工具匠主站", body: "先搜索主站是否已有相同或高度相似的工具；如已存在，优先考虑改进或提出差异化方案。" },
        { title: "Fork 开源仓库", body: "将仓库 Fork 到自己的账号，从最新 main 分支创建一个聚焦本次改动的分支。" },
        { title: "开发并自测", body: "复用公共组件，补齐简体中文、繁體中文和 English，并确保工具可在浏览器独立运行。" },
        { title: "提交 Pull Request", body: "一次 PR 聚焦一个工具或一项明确改动，说明功能、测试方式、界面变化与相关工具链接。" },
        { title: "评审、合并与收录", body: "维护者评审通过后合并到开源版本；优秀工具也可能被工具匠主站进一步收录。" },
      ],
      rulesTitle: "提交前检查",
      rules: ["不依赖工具匠私有 API、数据库或环境密钥", "不加入登录、付费、用户追踪或广告", "界面与 Widget 风格保持和工具匠官网一致", "补齐简体中文、繁體中文与 English 文案", "通过 typecheck、lint 与 build"],
      repositoryAction: "前往开源仓库",
      guideAction: "阅读完整贡献指南",
      mainToolsAction: "先检索主站工具",
      licenseTitle: "版权与许可",
      licenseBody: "仓库代码采用 Apache License 2.0。工具匠名称、Logo 与品牌资产不随代码许可证授权；第三方依赖仍遵循各自的许可证。",
    },
    footer: { repository: "开源仓库", mainSite: "工具匠主网站", rights: "工具匠贡献者" },
    toolPage: { back: "全部工具", openOriginal: "在工具匠打开" },
  },
  "zh-TW": {
    brand: "工具匠開源版本",
    language: "切換語言",
    theme: "切換主題",
    lightTheme: "切換到淺色主題",
    darkTheme: "切換到深色主題",
    nav: { tools: "開放工具", about: "專案介紹", contributing: "參與共建" },
    home: {
      eyebrow: "TOOLKK · OPEN",
      title: "開放工具，共建生態",
      intro: "把實用的小工具開放給每一位開發者，一起讓好用的工具持續成長。",
      collaborationAlt: "工具匠與開發者共同建構開放工具",
      primary: "瀏覽開放工具",
      secondary: "了解工具匠",
      features: [
        { title: "本機執行", description: "資料留在你的裝置" },
        { title: "瀏覽器處理", description: "開啟即可直接使用" },
        { title: "無廣告", description: "保持純淨與專注" },
        { title: "無付費門檻", description: "開放工具免費使用" },
      ],
      toolsTitle: "開放工具",
      toolsIntro: "第一階段開放的核心 Widget",
      project: { label: "認識工具匠", title: "從一個網站，到多端工具生態", body: "了解工具匠網站、APP 與小程式，以及我們為什麼把一部分工具開放出來。", products: ["網站", "APP", "小程式"], action: "查看專案介紹" },
      contribute: { label: "參與共建", title: "讓下一個好工具，由社群共同完成", body: "從檢索主站、Fork 儲存庫到提交 Pull Request，每一步都有清楚說明。", steps: ["Fork", "開發", "提交", "合併"], action: "查看參與流程" },
    },
    project: {
      eyebrow: "ABOUT TOOLKK",
      title: "工具匠，把順手的工具帶到每個需要它的地方",
      intro: "工具匠是一站式效率工具生態，涵蓋網站、APP 與小程式。開源版本從中開放一批適合在瀏覽器本機執行的免費 Widget，讓開發者能夠閱讀、改進並共同發佈工具。",
      overviewLabel: "產品形態",
      overviewTitle: "一個工具生態，三種使用入口",
      overviewIntro: "無論在桌面瀏覽器還是行動裝置，都可以選擇最順手的方式使用工具匠。",
      products: {
        website: { label: "工具匠網站", title: "1000+ 線上工具的一站式入口", body: "涵蓋計算、換算、圖片、PDF、二維碼、開發與效率場景，開啟網頁即可使用。", action: "造訪工具匠網站" },
        app: { label: "工具匠 APP", title: "把常用工具裝進口袋", body: "在行動裝置上瀏覽、收藏並使用工具，下載管道與可用版本以官網為準。", action: "前往下載中心", qr: "掃碼查看下載入口" },
        miniProgram: { label: "工具匠小程式", title: "在微信裡即開即用", body: "無需額外安裝，在微信小程式中快速找到日常需要的工具。", action: "開啟微信小程式", qr: "微信掃碼開啟小程式" },
      },
      philosophyLabel: "開放理念",
      philosophyTitle: "開放不是複製主站，而是建立清楚的共建邊界",
      openSource: { title: "開放可獨立執行的核心工具", body: "開源儲存庫聚焦純前端 Widget，不包含帳號、付費、搜尋、私有介面與工具匠正式後端。輸入預設在瀏覽器本機處理。" },
      coBuild: { title: "讓貢獻可以被長期維護", body: "統一元件、主題與多語言規範，保持每個工具目錄獨立，讓社群貢獻能夠清楚評審、穩定發佈。" },
      contributeLabel: "參與共建",
      contributeTitle: "從想法到合併，按這條路徑開始",
      contributeIntro: "提交前先確認工具邊界與主站現況，能減少重複建設，也讓評審更有效率。",
      workflow: [
        { title: "檢索工具匠主站", body: "先搜尋主站是否已有相同或高度相似的工具；如已存在，優先考慮改進或提出差異化方案。" },
        { title: "Fork 開源儲存庫", body: "將儲存庫 Fork 到自己的帳號，從最新 main 分支建立一個聚焦本次改動的分支。" },
        { title: "開發並自測", body: "複用公共元件，補齊簡體中文、繁體中文和 English，並確保工具可在瀏覽器獨立執行。" },
        { title: "提交 Pull Request", body: "一次 PR 聚焦一個工具或一項明確改動，說明功能、測試方式、介面變化與相關工具連結。" },
        { title: "評審、合併與收錄", body: "維護者評審通過後合併到開源版本；優秀工具也可能被工具匠主站進一步收錄。" },
      ],
      rulesTitle: "提交前檢查",
      rules: ["不依賴工具匠私有 API、資料庫或環境密鑰", "不加入登入、付費、使用者追蹤或廣告", "介面與 Widget 風格保持和工具匠官網一致", "補齊簡體中文、繁體中文與 English 文案", "通過 typecheck、lint 與 build"],
      repositoryAction: "前往開源儲存庫",
      guideAction: "閱讀完整貢獻指南",
      mainToolsAction: "先檢索主站工具",
      licenseTitle: "版權與授權",
      licenseBody: "儲存庫程式碼採用 Apache License 2.0。工具匠名稱、Logo 與品牌資產不隨程式碼授權；第三方相依套件仍遵循各自的授權條款。",
    },
    footer: { repository: "開源儲存庫", mainSite: "工具匠主網站", rights: "工具匠貢獻者" },
    toolPage: { back: "全部工具", openOriginal: "在工具匠開啟" },
  },
  en: {
    brand: "ToolKK Open Source",
    language: "Change language",
    theme: "Change theme",
    lightTheme: "Switch to light theme",
    darkTheme: "Switch to dark theme",
    nav: { tools: "Open tools", about: "About", contributing: "Contribute" },
    home: {
      eyebrow: "TOOLKK · OPEN",
      title: "Open tools. Build the ecosystem together.",
      intro: "Useful little tools, open to every developer—and made better by the community.",
      collaborationAlt: "ToolKK and a developer building open tools together",
      primary: "Browse open tools",
      secondary: "Meet ToolKK",
      features: [
        { title: "Runs locally", description: "Data stays on your device" },
        { title: "Browser based", description: "Open it and get to work" },
        { title: "No ads", description: "A clean, focused experience" },
        { title: "No paywall", description: "Open tools stay free" },
      ],
      toolsTitle: "Open tools",
      toolsIntro: "Core widgets available in phase one",
      project: { label: "Meet ToolKK", title: "From one website to a multi-platform tool ecosystem", body: "Explore ToolKK on the web, in the app, and as a Mini Program—and why part of it is now open.", products: ["Website", "APP", "Mini Program"], action: "About the project" },
      contribute: { label: "Contribute", title: "Let the community build the next useful tool", body: "From checking the main site and forking the repository to opening a pull request, every step is documented.", steps: ["Fork", "Build", "Submit", "Merge"], action: "See the contribution flow" },
    },
    project: {
      eyebrow: "ABOUT TOOLKK",
      title: "ToolKK brings the right tool wherever it is needed",
      intro: "ToolKK is an all-in-one productivity ecosystem spanning the web, a mobile app, and a Mini Program. The open-source edition releases a focused set of free, browser-local widgets so developers can inspect, improve, and publish tools together.",
      overviewLabel: "Product ecosystem",
      overviewTitle: "One toolbox, three ways to use it",
      overviewIntro: "Choose the ToolKK experience that fits best, from a desktop browser to a mobile device.",
      products: {
        website: { label: "ToolKK Website", title: "One place for 1,000+ online tools", body: "Calculators, converters, images, PDFs, QR codes, developer utilities, and everyday productivity tools—ready in the browser.", action: "Visit ToolKK" },
        app: { label: "ToolKK APP", title: "Keep useful tools in your pocket", body: "Browse, save, and use tools on mobile. Available versions and download channels are listed on the official site.", action: "Open the download center", qr: "Scan for download options" },
        miniProgram: { label: "ToolKK Mini Program", title: "Open instantly inside WeChat", body: "Use everyday tools from the ToolKK Mini Program without installing another app.", action: "Open the Mini Program", qr: "Scan in WeChat" },
      },
      philosophyLabel: "Open-source philosophy",
      philosophyTitle: "Opening the project means defining a healthy boundary—not cloning the main site",
      openSource: { title: "Open the tools that can stand alone", body: "The repository focuses on frontend-only widgets. Accounts, payments, search, private APIs, and the ToolKK production backend are not included. Inputs are processed locally by default." },
      coBuild: { title: "Make every contribution maintainable", body: "Shared components, themes, and localization rules keep tools self-contained, reviews clear, and community releases stable." },
      contributeLabel: "Contribute",
      contributeTitle: "Follow this path from idea to merge",
      contributeIntro: "Check the project boundary and the main site before coding to avoid duplication and make review faster.",
      workflow: [
        { title: "Search the ToolKK main site", body: "Check whether the same or a very similar tool already exists. If it does, consider an improvement or a clearly differentiated approach." },
        { title: "Fork the repository", body: "Fork the repository to your account and create a focused branch from the latest main branch." },
        { title: "Build and test", body: "Reuse shared components, add Simplified Chinese, Traditional Chinese, and English copy, and keep the tool independently runnable in the browser." },
        { title: "Open a pull request", body: "Keep one PR focused on one tool or clear change. Explain the feature, test method, UI changes, and any related ToolKK links." },
        { title: "Review, merge, and possible listing", body: "Approved contributions join the open edition. Excellent tools may also be considered for inclusion on the ToolKK main site." },
      ],
      rulesTitle: "Pre-submit checklist",
      rules: ["No private ToolKK APIs, databases, or environment secrets", "No login, payments, user tracking, or advertising", "Match ToolKK's interface and widget conventions", "Provide Simplified Chinese, Traditional Chinese, and English", "Pass typecheck, lint, and build"],
      repositoryAction: "Open the repository",
      guideAction: "Read the contribution guide",
      mainToolsAction: "Search the main site first",
      licenseTitle: "Copyright and license",
      licenseBody: "Repository code is licensed under Apache License 2.0. The ToolKK name, logo, and brand assets are not licensed with the code. Third-party dependencies remain subject to their own licenses.",
    },
    footer: { repository: "Source repository", mainSite: "ToolKK main website", rights: "ToolKK contributors" },
    toolPage: { back: "All tools", openOriginal: "Open on ToolKK" },
  },
} as const;

export function localeToLanguageTag(locale: ToolLocale) {
  if (locale === "zh-TW") return "zh-Hant";
  return locale === "zh" ? "zh-CN" : "en";
}

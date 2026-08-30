<p align="center">
  <a href="https://www.toolkk.com" target="_blank" rel="noreferrer">
    <img src="./public/logo.jpg" width="92" height="92" alt="工具匠 Logo" />
  </a>
</p>

<h1 align="center">工具匠开源版</h1>

<p align="center">开放工具 · 浏览器本地运行 · 开发者共同建设</p>

<p align="center">
  <strong>简体中文</strong> · <a href="./README_EN.md">English</a>
</p>

<p align="center">
  <a href="https://nextjs.org"><img alt="Next.js 16.1.1" src="https://img.shields.io/badge/Next.js-16.1.1-000000?logo=next.js&logoColor=white" /></a>
  <a href="https://react.dev"><img alt="React 19.2.3" src="https://img.shields.io/badge/React-19.2.3-149ECA?logo=react&logoColor=white" /></a>
  <a href="https://www.typescriptlang.org"><img alt="TypeScript 5" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" /></a>
  <a href="https://pnpm.io"><img alt="pnpm 10.23.0" src="https://img.shields.io/badge/pnpm-10.23.0-F69220?logo=pnpm&logoColor=white" /></a>
  <a href="./LICENSE"><img alt="Apache License 2.0" src="https://img.shields.io/badge/License-Apache--2.0-6A5ACD" /></a>
</p>

<p align="center">
  <a href="https://www.toolkk.com"><strong>工具匠官网</strong></a>
  · <a href="https://www.toolkk.com/tools">主站工具</a>
  · <a href="./CONTRIBUTING.md">参与共建</a>
  · <a href="https://github.com/byteee-com/toolkk-open">GitHub 仓库</a>
</p>

---

> [!IMPORTANT]
> 工具匠开源版并不是工具匠生产系统的完整开源副本。仓库只开放适合在浏览器独立运行的免费 Widget，不包含账号、登录、付费、搜索、私有 API、数据库、后台管理和生产部署代码。

## 导航

- [项目简介](#overview)
- [开源版特点](#features)
- [当前工具](#tools)
- [基础开发环境](#environment)
- [快速开始](#quick-start)
- [项目结构](#structure)
- [参与共建](#contributing)
- [开放边界](#scope)
- [工具匠链接](#toolkk-links)
- [版权与许可](#license)

<a id="overview"></a>

## 项目简介

[工具匠](https://www.toolkk.com) 是一站式效率工具生态，覆盖网站、APP 与小程序。工具匠开源版从中开放一批纯前端 Widget，让开发者能够阅读代码、改进体验、提交新工具，并与社区共同维护。

这个仓库的第一阶段只保留核心 Widget：无需登录、没有付费功能、不依赖工具匠后端。所有输入默认在用户自己的浏览器中处理。

<a id="features"></a>

## 开源版特点

| 特点 | 说明 |
| --- | --- |
| 浏览器本地运行 | 工具输入默认留在用户设备中处理 |
| 无账号依赖 | 无需注册或登录即可使用 |
| 无广告与付费门槛 | 开放工具保持免费、纯净 |
| 多语言 | 支持简体中文、繁體中文和 English |
| 主题一致 | 延续工具匠淡蓝色视觉体系，并支持深色主题 |
| 社区共建 | 开发者可以 Fork 仓库并通过 Pull Request 提交工具 |

> [!NOTE]
> 开源版中的工具应当可以独立运行。若一个功能需要工具匠私有接口、数据库、环境密钥或服务端任务，它不属于当前仓库的开放范围。

<a id="tools"></a>

## 当前工具

| 工具 | 功能 |
| --- | --- |
| Base64 编解码 | Base64 文本编码与解码 |
| URL 编解码 | URL 编码、解码与安全模式 |
| HTML 实体编解码 | HTML 实体与普通文本相互转换 |
| 文本翻转 | 按字符翻转文本 |
| 字数统计 | 统计字数、字符等文本信息 |
| 文本行数统计 | 统计输入文本的行数 |
| 文本去重 | 清理重复的文本行 |
| Unix 时间戳转换 | Unix 时间戳与日期时间相互转换 |

<a id="environment"></a>

## 基础开发环境

| 项目 | 要求 / 当前版本 | 说明 |
| --- | --- | --- |
| Node.js | `>= 20.9.0` | Next.js 16.1.1 的最低要求；推荐使用当前 Node.js LTS |
| pnpm | `10.23.0` | 由 `package.json#packageManager` 固定 |
| Next.js | `16.1.1` | App Router + Turbopack |
| React | `19.2.3` | 前端运行时 |
| TypeScript | `5.x` | 项目启用严格类型检查 |
| Tailwind CSS | `4.x` | 页面与组件样式 |
| 浏览器 | 最新稳定版 Chrome / Edge / Firefox / Safari | 用于开发和本地工具验证 |

项目不需要数据库、工具匠后端或私有环境变量即可启动。

<a id="quick-start"></a>

## 快速开始

### 1. Fork 或克隆仓库

```bash
git clone https://github.com/byteee-com/toolkk-open.git
cd toolkk-open
```

### 2. 启用 pnpm 并安装依赖

```bash
corepack enable
corepack prepare pnpm@10.23.0 --activate
pnpm install
```

### 3. 启动本地开发服务器

```bash
pnpm dev
```

打开以下任一地址：

| 语言 | 本地地址 |
| --- | --- |
| 简体中文 | [http://localhost:3000/zh](http://localhost:3000/zh) |
| 繁體中文 | [http://localhost:3000/zh-TW](http://localhost:3000/zh-TW) |
| English | [http://localhost:3000/en](http://localhost:3000/en) |

### 常用命令

| 命令 | 用途 |
| --- | --- |
| `pnpm dev` | 启动本地开发服务器 |
| `pnpm typecheck` | 运行 TypeScript 类型检查 |
| `pnpm lint` | 运行 ESLint |
| `pnpm build` | 创建生产构建并验证静态页面 |
| `pnpm start` | 启动已经构建的生产版本 |

<details>
<summary><strong>可选：修改页面显示的公开仓库地址</strong></summary>

如果你把项目发布到自己的公开仓库，可以在 `.env.local` 中覆盖默认地址：

```bash
NEXT_PUBLIC_REPOSITORY_URL=https://github.com/your-name/toolkk-open
```

该变量只影响网站中展示的仓库、Fork 和贡献指南链接，不包含任何密钥。

</details>

<a id="structure"></a>

## 项目结构

```text
toolkk-open/
├── app/
│   ├── [locale]/                 # 简中、繁中、英文页面
│   │   ├── contribute/           # 参与共建流程与规则
│   │   ├── project/              # 工具匠项目介绍
│   │   └── tools/[slug]/         # 工具详情页
│   └── globals.css               # 主题与全局样式
├── components/
│   ├── tools/common/             # 工具公共组件
│   ├── tools/tools/              # 独立 Widget 实现
│   └── ui/                       # 基础 UI 组件
├── lib/
│   ├── site.ts                   # 网站、多语言与外部链接文案
│   └── tools.ts                  # 开放工具注册表
├── public/                       # Logo、产品图与静态资源
├── CONTRIBUTING.md               # 贡献规则
└── LICENSE                       # Apache License 2.0
```

<details>
<summary><strong>新增工具时需要关注什么？</strong></summary>

- 将工具实现保持在独立目录中，并优先复用公共组件。
- 在 `lib/tools.ts` 中注册开放工具和路由信息。
- 同时补齐简体中文、繁體中文和 English 文案。
- 确保输入默认在浏览器本地处理。
- 提交前运行 `pnpm typecheck`、`pnpm lint` 和 `pnpm build`。

</details>

<a id="contributing"></a>

## 参与共建

欢迎修复问题、改进现有 Widget，或提交一个新的浏览器本地工具。

1. 先在[工具匠主站](https://www.toolkk.com/tools)检索是否已有相同或高度相似的工具。
2. [Fork 开源仓库](https://github.com/byteee-com/toolkk-open/fork)，从最新 `main` 分支创建聚焦本次改动的分支。
3. 开发并完成简体中文、繁體中文和 English 文案。
4. 运行类型检查、Lint 与生产构建。
5. 提交一个只聚焦单个工具或明确改动的 Pull Request。

完整要求请阅读 [CONTRIBUTING.md](./CONTRIBUTING.md)。优秀的社区工具在评审后，也可能被工具匠主站进一步收录。

<a id="scope"></a>

## 开放边界

| 仓库包含 | 仓库不包含 |
| --- | --- |
| 免费浏览器 Widget | 工具匠生产后端 |
| Widget 公共组件 | 账号、登录与用户数据 |
| 三语言界面文案 | 付费、额度与账单系统 |
| 工具页面与主题 | 私有 API、数据库和环境密钥 |
| 共建流程与提交规则 | 后台管理、SEO 运营与生产部署配置 |

<a id="toolkk-links"></a>

## 工具匠链接

- **工具匠官网：** [https://www.toolkk.com](https://www.toolkk.com)
- **工具匠主站工具：** [https://www.toolkk.com/tools](https://www.toolkk.com/tools)
- **工具匠下载中心：** [https://www.toolkk.com/download](https://www.toolkk.com/download)
- **开源仓库：** [https://github.com/byteee-com/toolkk-open](https://github.com/byteee-com/toolkk-open)
- **Fork 仓库：** [https://github.com/byteee-com/toolkk-open/fork](https://github.com/byteee-com/toolkk-open/fork)

<a id="license"></a>

## 版权与许可

仓库代码采用 [Apache License 2.0](./LICENSE)。工具匠名称、Logo 和品牌资产不随代码许可证授权；第三方依赖仍遵循各自的许可证。

---

<p align="center">
  由 <a href="https://www.toolkk.com"><strong>工具匠</strong></a> 与社区开发者共同建设。
</p>

<p align="center">
  <a href="https://www.toolkk.com" target="_blank" rel="noreferrer">
    <img src="./public/logo.jpg" width="92" height="92" alt="ToolKK Logo" />
  </a>
</p>

<h1 align="center">ToolKK Open Source</h1>

<p align="center">Open tools · Local browser processing · Built with developers</p>

<p align="center">
  <a href="./README.md">简体中文</a> · <strong>English</strong>
</p>

<p align="center">
  <a href="https://nextjs.org"><img alt="Next.js 16.1.1" src="https://img.shields.io/badge/Next.js-16.1.1-000000?logo=next.js&logoColor=white" /></a>
  <a href="https://react.dev"><img alt="React 19.2.3" src="https://img.shields.io/badge/React-19.2.3-149ECA?logo=react&logoColor=white" /></a>
  <a href="https://www.typescriptlang.org"><img alt="TypeScript 5" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" /></a>
  <a href="https://pnpm.io"><img alt="pnpm 10.23.0" src="https://img.shields.io/badge/pnpm-10.23.0-F69220?logo=pnpm&logoColor=white" /></a>
  <a href="./LICENSE"><img alt="Apache License 2.0" src="https://img.shields.io/badge/License-Apache--2.0-6A5ACD" /></a>
</p>

<p align="center">
  <a href="https://www.toolkk.com"><strong>ToolKK Website</strong></a>
  · <a href="https://www.toolkk.com/en/tools">Main-site Tools</a>
  · <a href="./CONTRIBUTING.md">Contribute</a>
  · <a href="https://github.com/byteee-com/toolkk-open">GitHub Repository</a>
</p>

---

> [!IMPORTANT]
> ToolKK Open Source is not a complete open-source copy of ToolKK's production system. This repository releases only free widgets that can run independently in the browser. Accounts, authentication, payments, search, private APIs, databases, admin systems, and production deployment code are intentionally excluded.

## Contents

- [Overview](#overview)
- [Key Features](#features)
- [Included Tools](#tools)
- [Development Environment](#environment)
- [Quick Start](#quick-start)
- [Project Structure](#structure)
- [Contributing](#contributing)
- [Repository Scope](#scope)
- [ToolKK Links](#toolkk-links)
- [Copyright and License](#license)

<a id="overview"></a>

## Overview

[ToolKK](https://www.toolkk.com) is an all-in-one productivity ecosystem available on the web, in a mobile app, and as a Mini Program. ToolKK Open Source releases a focused collection of frontend-only widgets so developers can inspect the code, improve existing tools, submit new ones, and maintain them with the community.

Phase one keeps only the core widgets: no login, no paid features, and no dependency on the ToolKK backend. Inputs are processed locally in the user's browser by default.

<a id="features"></a>

## Key Features

| Feature | Description |
| --- | --- |
| Local browser processing | Tool input stays on the user's device by default |
| No account dependency | Tools work without registration or login |
| No ads or paywall | Open widgets remain free and focused |
| Three locales | Simplified Chinese, Traditional Chinese, and English |
| ToolKK visual system | Uses the pale-blue ToolKK style with light and dark themes |
| Community collaboration | Developers can fork the repository and submit pull requests |

> [!NOTE]
> Every open widget should run independently. Features that require ToolKK private APIs, databases, environment secrets, or server-side jobs are outside the current repository scope.

<a id="tools"></a>

## Included Tools

| Tool | Purpose |
| --- | --- |
| Base64 Encoder & Decoder | Encode or decode Base64 text |
| URL Encoder & Decoder | Encode and decode URLs, including safe mode |
| HTML Entity Encoder & Decoder | Convert between HTML entities and plain text |
| Text Reverser | Reverse text by character |
| Word Counter | Count words, characters, and related text information |
| Line Counter | Count lines in the input text |
| Text Deduplicator | Remove duplicate text lines |
| Unix Timestamp Converter | Convert between Unix timestamps and date-time values |

<a id="environment"></a>

## Development Environment

| Item | Requirement / Pinned Version | Notes |
| --- | --- | --- |
| Node.js | `>= 20.9.0` | Minimum required by Next.js 16.1.1; the current Node.js LTS is recommended |
| pnpm | `10.23.0` | Pinned by `package.json#packageManager` |
| Next.js | `16.1.1` | App Router + Turbopack |
| React | `19.2.3` | Frontend runtime |
| TypeScript | `5.x` | Strict type checking is enabled |
| Tailwind CSS | `4.x` | Page and component styling |
| Browser | Latest stable Chrome / Edge / Firefox / Safari | Development and local widget verification |

No database, ToolKK backend, or private environment variables are required to start the project.

<a id="quick-start"></a>

## Quick Start

### 1. Fork or clone the repository

```bash
git clone https://github.com/byteee-com/toolkk-open.git
cd toolkk-open
```

### 2. Enable pnpm and install dependencies

```bash
corepack enable
corepack prepare pnpm@10.23.0 --activate
pnpm install
```

### 3. Start the development server

```bash
pnpm dev
```

Open one of these local routes:

| Locale | Local URL |
| --- | --- |
| Simplified Chinese | [http://localhost:3000/zh](http://localhost:3000/zh) |
| Traditional Chinese | [http://localhost:3000/zh-TW](http://localhost:3000/zh-TW) |
| English | [http://localhost:3000/en](http://localhost:3000/en) |

### Common Commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the local development server |
| `pnpm typecheck` | Run TypeScript type checking |
| `pnpm lint` | Run ESLint |
| `pnpm build` | Create a production build and validate static pages |
| `pnpm start` | Start the completed production build |

<details>
<summary><strong>Optional: change the public repository URL shown by the site</strong></summary>

When publishing a fork, override the default URL in `.env.local`:

```bash
NEXT_PUBLIC_REPOSITORY_URL=https://github.com/your-name/toolkk-open
```

This variable only changes the repository, Fork, and contribution-guide links displayed by the site. It contains no secret.

</details>

<a id="structure"></a>

## Project Structure

```text
toolkk-open/
├── app/
│   ├── [locale]/                 # Simplified Chinese, Traditional Chinese, English
│   │   ├── contribute/           # Contribution flow and rules
│   │   ├── project/              # ToolKK project introduction
│   │   └── tools/[slug]/         # Tool detail pages
│   └── globals.css               # Theme and global styles
├── components/
│   ├── tools/common/             # Shared tool components
│   ├── tools/tools/              # Standalone widget implementations
│   └── ui/                       # Base UI components
├── lib/
│   ├── site.ts                   # Site copy, locales, and external links
│   └── tools.ts                  # Open-tool registry
├── public/                       # Logo, product images, and static assets
├── CONTRIBUTING.md               # Contribution rules
└── LICENSE                       # Apache License 2.0
```

<details>
<summary><strong>What should I check when adding a tool?</strong></summary>

- Keep each tool in a standalone directory and reuse shared components where possible.
- Register the open tool and route in `lib/tools.ts`.
- Provide Simplified Chinese, Traditional Chinese, and English copy.
- Process input locally in the browser by default.
- Run `pnpm typecheck`, `pnpm lint`, and `pnpm build` before submitting.

</details>

<a id="contributing"></a>

## Contributing

Bug fixes, improvements to existing widgets, and new browser-local tools are welcome.

1. Search the [ToolKK main site](https://www.toolkk.com/en/tools) for the same or a very similar tool.
2. [Fork this repository](https://github.com/byteee-com/toolkk-open/fork) and create a focused branch from the latest `main`.
3. Build the change and complete Simplified Chinese, Traditional Chinese, and English copy.
4. Run type checking, linting, and a production build.
5. Open one pull request focused on one tool or one clear change.

Read [CONTRIBUTING.md](./CONTRIBUTING.md) for the complete rules. Strong community tools may also be considered for inclusion on the ToolKK main site after review.

<a id="scope"></a>

## Repository Scope

| Included | Not Included |
| --- | --- |
| Free browser widgets | ToolKK production backend |
| Shared widget components | Accounts, authentication, and user data |
| Copy for all three locales | Payments, quotas, and billing |
| Tool pages and themes | Private APIs, databases, and environment secrets |
| Contribution flow and rules | Admin tools, SEO operations, and production deployment configuration |

<a id="toolkk-links"></a>

## ToolKK Links

- **ToolKK Website:** [https://www.toolkk.com](https://www.toolkk.com)
- **ToolKK Main-site Tools:** [https://www.toolkk.com/en/tools](https://www.toolkk.com/en/tools)
- **ToolKK Download Center:** [https://www.toolkk.com/en/download](https://www.toolkk.com/en/download)
- **Open-source Repository:** [https://github.com/byteee-com/toolkk-open](https://github.com/byteee-com/toolkk-open)
- **Fork the Repository:** [https://github.com/byteee-com/toolkk-open/fork](https://github.com/byteee-com/toolkk-open/fork)

<a id="license"></a>

## Copyright and License

Repository code is licensed under the [Apache License 2.0](./LICENSE). The ToolKK name, logo, and brand assets are not licensed with the code. Third-party dependencies remain subject to their own licenses.

---

<p align="center">
  Built together by <a href="https://www.toolkk.com"><strong>ToolKK</strong></a> and community developers.
</p>

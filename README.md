# 工具匠开源版本 / ToolKK Open Source

ToolKK Open Source is a small collection of browser-only widgets extracted from the [ToolKK website](https://www.toolkk.com). It intentionally excludes accounts, payments, search, analytics, private APIs, databases, and production operations.

## Included tools

- Base64 encoder and decoder
- URL encoder and decoder
- HTML entity encoder and decoder
- Text reverser
- Word counter
- Line counter
- Text deduplicator
- Unix timestamp converter

All processing happens locally in the browser. The standalone project does not require a ToolKK backend or environment variables.

## Run locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`. The default locale is Simplified Chinese. Traditional Chinese is available at `/zh-TW` and English at `/en`. The interface follows the ToolKK light and dark themes.

The website repository link defaults to `https://github.com/byteee-com/toolkk-open`. Override it for a different public host with:

```bash
NEXT_PUBLIC_REPOSITORY_URL=https://your-public-repository.example
```

## Validate

```bash
pnpm typecheck
pnpm lint
pnpm build
```

## Repository scope

The initial extraction keeps the main ToolKK dependency versions for widget compatibility. Only dependencies and components used by the open widgets should be added going forward.

The ToolKK production backend, user system, payment system, admin tools, SEO operations, private datasets, and deployment configuration are not part of this repository.

## License

Code in this repository is licensed under the Apache License 2.0. ToolKK names, logos, and brand assets are not granted under that license.

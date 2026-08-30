# ToolKK Open

ToolKK Open is a small collection of browser-only widgets extracted from the ToolKK website. It intentionally excludes accounts, payments, search, analytics, private APIs, databases, and production operations.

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

Open `http://localhost:3000`. The default locale is Simplified Chinese; English is available at `/en`.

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

Code in this repository is licensed under the Apache License 2.0. ToolKK names and logos are not granted under that license.

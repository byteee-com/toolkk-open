# Contributing

The first phase is deliberately narrow: improve the included browser widgets or propose another tool that works completely in the browser.

Contributions must not require:

- ToolKK accounts, authentication, or user profiles
- paid features, quotas, or billing
- private APIs, databases, or environment secrets
- analytics or tracking
- server-side execution

Before opening a pull request, run `pnpm typecheck`, `pnpm lint`, and `pnpm build`. Keep each tool self-contained under `components/tools/tools/<slug>/current` and include both Chinese and English interface messages.

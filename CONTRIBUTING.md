# Contributing

The first phase is deliberately narrow: improve the included browser widgets or propose another tool that works completely in the browser.

Contributions must not require:

- ToolKK accounts, authentication, or user profiles
- paid features, quotas, or billing
- private APIs, databases, or environment secrets
- analytics or tracking
- server-side execution

Before opening a pull request:

- Keep one pull request focused on one tool or one clear change.
- Keep each tool self-contained under `components/tools/tools/<slug>/current`.
- Include Simplified Chinese, Traditional Chinese, and English interface messages.
- Explain how the change was tested.
- Run `pnpm typecheck`, `pnpm lint`, and `pnpm build`.

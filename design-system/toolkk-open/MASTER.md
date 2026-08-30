# ToolKK Open Design System

This file records the selected Product Design direction for the open-source edition. The approved visual target is `artifacts/home-selected-reference.png`.

## Direction

- Light, calm, editorial product page using ToolKK's existing identity.
- Pale blue-lavender atmosphere, white surfaces, black typography, and ToolKK purple as the only strong accent.
- Concise homepage hierarchy: hero, four product benefits, open tools, project and contribution entrances.
- The detailed product story lives on the project page; contribution workflow and rules live on a dedicated contribution page.

## Core tokens

- Primary: `#5A44FD`
- Light background: pale blue-lavender (`--background`)
- Surface: white (`--card`)
- Text: near-black blue (`--foreground`)
- Muted text: cool gray-blue (`--muted-foreground`)
- Border: cool lavender gray (`--border`)
- Radius: 12px controls, 16px cards, 24px feature panels
- Motion: 150–300ms interactions; one restrained 420ms page entrance; honor reduced motion

## Typography and layout

- Use the project's Avenir Next / Segoe UI / PingFang SC stack to stay aligned with ToolKK.
- Headings use bold optical weight, tight tracking, and short line lengths.
- Body copy remains at least 14px with generous line height; no long text blocks on the homepage.
- Maximum content width: 1280px. Responsive breakpoints must avoid horizontal overflow at 390px, 768px, 1024px, and 1440px.

## Interaction and accessibility

- All controls and links have visible hover and focus states.
- Icon-only controls require accessible labels.
- Minimum interactive height is 44px.
- Light and dark themes must both preserve readable contrast.
- Navigation, language switching, theme switching, tool links, product links, and contribution CTAs must remain functional.

## Avoid

- Unrelated product features, fake metrics, search, login, pricing, payment, testimonials, or backend claims.
- Generic glass dashboards, excessive pills, nested card clutter, and decorative animation.
- Copy that repeats the same local-processing or phase-one explanation in multiple sections.

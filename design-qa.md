# Design QA

## Evidence

- Selected site direction: `/Users/jasonz/Code/toolkk-open/artifacts/home-selected-reference.png`
- User header reference: `/var/folders/mc/_tt2bc6903931gjm49cfnh3h0000gn/T/codex-clipboard-48414d30-7d59-4086-bf33-52fe7f86ecc8.png`
- Desktop implementation viewport: `/Users/jasonz/Code/toolkk-open/artifacts/contribute-zh-desktop-viewport.png`
- Mobile implementation viewport: `/Users/jasonz/Code/toolkk-open/artifacts/contribute-zh-mobile-viewport.png`
- Dark-theme implementation viewport: `/Users/jasonz/Code/toolkk-open/artifacts/contribute-zh-dark.png`
- Linked workflow-step viewport: `/Users/jasonz/Code/toolkk-open/artifacts/contribute-linked-steps.png`
- Full-view style comparison: `/Users/jasonz/Code/toolkk-open/artifacts/contribute-style-comparison.png`
- Focused header comparison: `/Users/jasonz/Code/toolkk-open/artifacts/header-badge-comparison.png`

## Normalization

- State: Simplified Chinese, contribution page at the top, light theme unless noted.
- Desktop CSS viewport and implementation pixels: 1440 × 900 at device scale factor 1.
- Mobile CSS viewport and implementation pixels: 390 × 844 at device scale factor 1.
- Selected-direction source pixels: 1024 × 1536. Its top region and the desktop implementation were normalized to equal 720 × 450 panels for the full-view style comparison.
- Header source pixels: 482 × 174. The desktop implementation's 482 × 160 top-left crop was padded to 482 × 174 before the focused comparison; no density scaling was required.
- Responsive checks also ran at 375 × 812 and 844 × 390. Document width matched viewport width in both states.

## Required fidelity surfaces

- Fonts and typography: the existing ToolKK Avenir Next / Segoe UI / PingFang SC stack is preserved. The contribution page uses the approved bold display scale, tight heading tracking, restrained monospaced eyebrow, and readable body line-height.
- Spacing and layout rhythm: the page follows the existing 1280 px container, 4/8 px spacing rhythm, 72 px sticky header, pale hero, bordered content sections, and 24 px feature-card radius. The five-step flow collapses from two columns to a single readable mobile sequence.
- Colors and visual tokens: ToolKK purple remains the only strong accent. Background, surfaces, borders, focus states, and dark mode all use the existing semantic tokens; the page does not introduce a new visual theme.
- Image quality and asset fidelity: the official ToolKK logo is used without modification. No placeholder artwork, emoji, inline SVG, or CSS-drawn brand asset was introduced; interface icons use the project's existing Lucide set.
- Copy and content: the header now separates `工具匠` from an `开源版` badge. The project page contains product/open-source context plus a contribution entrance and copyright notice, while the dedicated contribution route contains search-first guidance, five workflow steps, submission rules, PR requirements, and main-site inclusion policy in all three locales.

## Findings

- No actionable P0, P1, or P2 visual, responsive, accessibility, or information-architecture issues remain.
- The focused header comparison intentionally differs from the old screenshot: `开源版本` is no longer part of the primary wordmark and is presented as a compact outlined edition badge, matching the user's requested hierarchy.
- P3: the compact badge is deliberately quieter than the brand name so it reads as edition metadata rather than a second logo.

## Interaction and browser checks

- `/zh`, `/zh-TW`, and `/en` contribution routes render localized titles and all five workflow steps.
- Header navigation and homepage contribution CTA resolve to `/{locale}/contribute`.
- Project page contribution CTA resolves to `/{locale}/contribute`; the full workflow is no longer embedded on the project page, while copyright/license content remains present.
- Workflow step 01 links to the locale-matched ToolKK tools page; step 02 links to the repository Fork page. Both cards expose full-card pointer and keyboard targets with external-link labels.
- Contribution navigation receives the active underline and `aria-current="page"` state.
- Theme toggle was clicked in the browser and verified in both light and dark states.
- Reduced-motion emulation disables both page entrance animations.
- 375 px portrait, 390 px portrait, and 844 px landscape states have zero horizontal overflow; the sticky header remains fully inside the viewport.
- Browser console: no warnings or errors on the inspected contribution states.

## Comparison history

1. Earlier finding — P1: the header presented `工具匠开源版本` as one undifferentiated brand title, contrary to the requested edition-badge hierarchy.
2. Fix: changed the brand lockup to the official logo, `工具匠` wordmark, and a compact `开源版` / `開源版` / `Open Source` badge.
3. Post-fix evidence: `header-badge-comparison.png` and the desktop/mobile viewport captures show the badge at both responsive sizes.
4. Earlier finding — P1: contribution workflow and rules were embedded inside the project introduction page, mixing product context with the contributor task flow.
5. Fix: added `/{locale}/contribute`, moved the five-step workflow and rules there, and replaced the project-page block with one concise entrance plus the separate license card.
6. Post-fix evidence: browser route checks confirmed the new localized routes, correct CTA destinations, absence of the old flow on `/zh/project`, and a clean standalone contribution page.
7. Earlier finding — P2: the first two workflow cards described external actions but were not themselves actionable.
8. Fix: made step 01 open the localized ToolKK tools page and step 02 open GitHub's Fork route, with full-card hit areas, visible external-link icons, hover feedback, and focus rings.
9. Post-fix evidence: `contribute-linked-steps.png` and browser DOM checks confirm two 598 × 148 px link targets, correct destinations, and no console errors.

## Implementation checklist

- [x] Open-source edition is represented as a badge in the header.
- [x] Contribution flow has its own deep-linkable page.
- [x] Project introduction contains only a concise contribution entrance.
- [x] Search-first rule, code boundaries, PR details, and possible main-site listing are explicit.
- [x] Search and Fork workflow cards open their corresponding external destinations.
- [x] Simplified Chinese, Traditional Chinese, and English are complete.
- [x] Light/dark themes, active navigation, keyboard focus, and reduced motion are supported.
- [x] Desktop, mobile portrait, and landscape layouts have no horizontal overflow.

final result: passed
